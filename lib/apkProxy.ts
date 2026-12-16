import type { Request, Response } from "express";
import dns from "node:dns/promises";
import net from "node:net";

const ALLOWED_APK_HOSTS = new Set([
  "drive.google.com",
  "drive.usercontent.google.com",
  "docs.google.com",
  "github.com",
  "objects.githubusercontent.com",
  "github-releases.githubusercontent.com",
  "release-assets.githubusercontent.com",
  "raw.githubusercontent.com",
  "codeload.github.com",
  "firebasestorage.googleapis.com",
  "storage.googleapis.com",
  "dropbox.com",
  "www.dropbox.com",
  "dl.dropboxusercontent.com",
]);

const DEFAULT_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a >= 224) return true; // multicast & reserved
  return false;
}

function isPrivateOrReservedIp(ip: string): boolean {
  const normalized = ip.trim().toLowerCase();
  if (net.isIPv4(normalized)) {
    return isPrivateOrReservedIpv4(normalized);
  }
  if (net.isIPv6(normalized)) {
    if (normalized === "::1" || normalized === "::") return true;
    if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true; // ULA
    if (normalized.startsWith("fe8") || normalized.startsWith("fe9") || normalized.startsWith("fea") || normalized.startsWith("feb")) {
      return true; // link-local fe80::/10
    }
    if (normalized.startsWith("::ffff:")) {
      const v4 = normalized.slice(7);
      if (net.isIPv4(v4)) return isPrivateOrReservedIpv4(v4);
    }
    return false;
  }
  return true;
}

export function isAllowedApkHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return (
    ALLOWED_APK_HOSTS.has(host) ||
    host.endsWith(".googleusercontent.com") ||
    host.endsWith(".githubusercontent.com")
  );
}

async function assertSafeTargetUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Invalid download URL.");
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Only HTTP/HTTPS URLs are supported.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs with embedded credentials are not allowed.");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    !isAllowedApkHost(host)
  ) {
    throw new Error("This download host is not in the supported APK host allowlist.");
  }

  if (net.isIP(host)) {
    if (isPrivateOrReservedIp(host)) {
      throw new Error("Private or loopback addresses are not allowed.");
    }
    return parsed;
  }

  try {
    const records = await dns.lookup(host, { all: true });
    if (!records || records.length === 0) {
      throw new Error("Unable to resolve download host.");
    }
    for (const rec of records) {
      if (isPrivateOrReservedIp(rec.address)) {
        throw new Error("Resolved address is restricted.");
      }
    }
  } catch (err: any) {
    if (err?.message?.includes("restricted") || err?.message?.includes("Unable to resolve")) {
      throw err;
    }
    throw new Error("DNS resolution failed for download host.");
  }

  return parsed;
}

export function extractGoogleDriveFileId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    if (
      host !== "drive.google.com" &&
      host !== "drive.usercontent.google.com" &&
      host !== "docs.google.com"
    ) {
      return null;
    }

    const idParam = parsed.searchParams.get("id");
    if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) {
      return idParam;
    }

    const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
    if (fileMatch?.[1]) {
      return fileMatch[1];
    }

    const dMatch = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
    if (dMatch?.[1]) {
      return dMatch[1];
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeInitialApkUrl(rawUrl: string): string {
  const driveId = extractGoogleDriveFileId(rawUrl);
  if (driveId) {
    return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(
      driveId
    )}&export=download&confirm=t`;
  }

  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    if (host === "dropbox.com" || host === "www.dropbox.com") {
      parsed.searchParams.set("dl", "1");
      return parsed.toString();
    }
  } catch {
    // ignore
  }

  return rawUrl;
}

function sanitizeApkFilename(rawName?: string): string {
  const cleaned = (rawName || "PiPhone.apk")
    .replace(/[/\\?%*:|"<>]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 80);

  if (!cleaned) return "PiPhone.apk";
  return cleaned.toLowerCase().endsWith(".apk") ? cleaned : `${cleaned}.apk`;
}

function extractDriveConfirmUrlFromHtml(html: string, baseUrl: string): string | null {
  // Match Google Drive virus scan confirmation form (<form id="download-form" action="...">)
  const formMatch = html.match(/<form[^>]*id=["']download-form["'][^>]*action=["']([^"']+)["'][^>]*>([\s\S]*?)<\/form>/i);
  if (formMatch) {
    const actionRaw = formMatch[1].replace(/&amp;/g, "&");
    const formBody = formMatch[2];
    const target = new URL(actionRaw, baseUrl);
    const inputRegex = /<input[^>]*type=["']hidden["'][^>]*>/gi;
    const inputs = formBody.match(inputRegex) || [];
    for (const tag of inputs) {
      const nameMatch = tag.match(/name=["']([^"']+)["']/i);
      const valMatch = tag.match(/value=["']([^"']*)["']/i);
      if (nameMatch?.[1]) {
        target.searchParams.set(nameMatch[1], (valMatch?.[1] || "").replace(/&amp;/g, "&"));
      }
    }
    return target.toString();
  }

  // Fallback: match confirm link
  const hrefMatch = html.match(/href=["']([^"']*confirm=[^"']+)["']/i);
  if (hrefMatch?.[1]) {
    return new URL(hrefMatch[1].replace(/&amp;/g, "&"), baseUrl).toString();
  }

  return null;
}

function extractSetCookies(headers: Headers): string[] {
  const anyHeaders = headers as any;
  if (typeof anyHeaders.getSetCookie === "function") {
    return anyHeaders.getSetCookie();
  }
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}

function mergeCookies(jar: Map<string, string>, setCookies: string[]) {
  for (const cookieStr of setCookies) {
    const firstPart = cookieStr.split(";")[0];
    const eqIdx = firstPart.indexOf("=");
    if (eqIdx > 0) {
      const k = firstPart.slice(0, eqIdx).trim();
      const v = firstPart.slice(eqIdx + 1).trim();
      jar.set(k, v);
    }
  }
}

function serializeCookies(jar: Map<string, string>): string {
  return Array.from(jar.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");
}

async function fetchWithSafeRedirects(
  initialUrl: string,
  cookieJar: Map<string, string>,
  signal?: AbortSignal
): Promise<{ response: globalThis.Response; finalUrl: string }> {
  let currentUrl = initialUrl;

  for (let hop = 0; hop < 7; hop++) {
    const parsed = await assertSafeTargetUrl(currentUrl);
    const headers: Record<string, string> = {
      "User-Agent": DEFAULT_USER_AGENT,
      Accept: "*/*",
    };
    const cookieHeader = serializeCookies(cookieJar);
    if (cookieHeader) {
      headers["Cookie"] = cookieHeader;
    }

    const res = await fetch(parsed.toString(), {
      method: "GET",
      headers,
      redirect: "manual",
      signal,
    });

    mergeCookies(cookieJar, extractSetCookies(res.headers));

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      await res.body?.cancel().catch(() => {});
      if (!location) {
        throw new Error("Upstream returned an empty redirect.");
      }
      currentUrl = new URL(location, parsed).toString();
      continue;
    }

    return { response: res, finalUrl: parsed.toString() };
  }

  throw new Error("Too many redirects while fetching APK.");
}

function renderFriendlyErrorPage(title: string, message: string): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #060B16; color: #E2E8F0; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 24px; }
    .card { max-width: 440px; width: 100%; background: #0B1324; border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 28px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,0.5); }
    h1 { font-size: 20px; margin: 0 0 12px; color: #FFFFFF; }
    p { font-size: 14px; line-height: 1.6; color: #94A3B8; margin: 0 0 20px; }
    a { display: inline-block; padding: 10px 20px; border-radius: 12px; background: linear-gradient(90deg, #22D3EE, #34D399); color: #020617; font-weight: 700; font-size: 13px; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${esc(title)}</h1>
    <p>${esc(message)}</p>
    <a href="/pi-phone">Back to Pi Phone</a>
  </div>
</body>
</html>`;
}

export async function handleDownloadApk(req: Request, res: Response) {
  const rawUrl = typeof req.query.url === "string" ? req.query.url.trim() : "";
  const isCheckMode = req.query.mode === "check";
  const requestedFilename =
    typeof req.query.filename === "string" ? req.query.filename : "PiPhone.apk";
  const safeFilename = sanitizeApkFilename(requestedFilename);

  if (!rawUrl) {
    return res.status(400).json({ ok: false, error: "Download URL is required." });
  }

  const abortController = new AbortController();
  const onClientClose = () => {
    abortController.abort();
  };
  req.on("close", onClientClose);

  try {
    const normalizedUrl = normalizeInitialApkUrl(rawUrl);
    const cookieJar = new Map<string, string>();

    let { response: upstream, finalUrl } = await fetchWithSafeRedirects(
      normalizedUrl,
      cookieJar,
      abortController.signal
    );

    let contentType = (upstream.headers.get("content-type") || "").toLowerCase();

    // Handle Google Drive HTML confirmation / virus-scan bypass page
    if (contentType.includes("text/html")) {
      const htmlText = await upstream.text();
      const confirmUrl = extractDriveConfirmUrlFromHtml(htmlText, finalUrl);

      if (confirmUrl) {
        const confirmed = await fetchWithSafeRedirects(
          confirmUrl,
          cookieJar,
          abortController.signal
        );
        upstream = confirmed.response;
        finalUrl = confirmed.finalUrl;
        contentType = (upstream.headers.get("content-type") || "").toLowerCase();
      } else {
        const isDrive =
          rawUrl.includes("drive.google.com") || rawUrl.includes("docs.google.com");
        const errMsg = isDrive
          ? "Google Drive returned a webpage instead of the APK file. Make sure the file's Share setting is set to 'Anyone with the link' (Viewer)."
          : "The download URL returned a webpage instead of an APK file.";

        if (isCheckMode) {
          return res.status(403).json({ ok: false, error: errMsg });
        }
        return res.status(403).type("text/html").send(renderFriendlyErrorPage("APK Download Unavailable", errMsg));
      }
    }

    if (contentType.includes("text/html")) {
      await upstream.body?.cancel().catch(() => {});
      const errMsg =
        "Google Drive still requires permission or verification. Check that the file is shared publicly ('Anyone with the link').";
      if (isCheckMode) {
        return res.status(403).json({ ok: false, error: errMsg });
      }
      return res.status(403).type("text/html").send(renderFriendlyErrorPage("APK Download Unavailable", errMsg));
    }

    if (!upstream.ok) {
      await upstream.body?.cancel().catch(() => {});
      const errMsg = `Upstream server responded with status ${upstream.status}.`;
      if (isCheckMode) {
        return res.status(upstream.status).json({ ok: false, error: errMsg });
      }
      return res.status(upstream.status).type("text/html").send(renderFriendlyErrorPage("Download Failed", errMsg));
    }

    const contentLength = upstream.headers.get("content-length");

    if (isCheckMode) {
      await upstream.body?.cancel().catch(() => {});
      return res.json({
        ok: true,
        filename: safeFilename,
        contentType: contentType || "application/vnd.android.package-archive",
        contentLength: contentLength ? Number(contentLength) : null,
      });
    }

    // Vercel serverless functions cap response payloads at 4.5 MB; for larger APKs,
    // redirect to the already-verified, confirmation-bypassed direct CDN URL.
    const contentLengthNum = contentLength ? Number(contentLength) : 0;
    if (process.env.VERCEL && (contentLengthNum === 0 || contentLengthNum > 4 * 1024 * 1024)) {
      await upstream.body?.cancel().catch(() => {});
      return res.redirect(302, finalUrl);
    }

    res.status(200);
    res.setHeader(
      "Content-Type",
      contentType && !contentType.includes("octet-stream")
        ? contentType
        : "application/vnd.android.package-archive"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${safeFilename}"; filename*=UTF-8''${encodeURIComponent(safeFilename)}`
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "no-store");
    if (contentLength) {
      res.setHeader("Content-Length", contentLength);
    }

    if (!upstream.body) {
      return res.end();
    }

    const reader = upstream.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        res.end();
        break;
      }
      if (res.destroyed || res.writableEnded) {
        await reader.cancel().catch(() => {});
        break;
      }
      const okToContinue = res.write(Buffer.from(value));
      if (!okToContinue) {
        await new Promise<void>((resolve) => res.once("drain", resolve));
      }
    }
  } catch (err: any) {
    if (abortController.signal.aborted) {
      if (!res.headersSent) res.end();
      return;
    }
    const message = err?.message || "Failed to download APK.";
    if (!res.headersSent) {
      if (isCheckMode) {
        return res.status(400).json({ ok: false, error: message });
      }
      return res.status(400).type("text/html").send(renderFriendlyErrorPage("Download Error", message));
    } else {
      res.destroy();
    }
  } finally {
    req.off("close", onClientClose);
  }
}
