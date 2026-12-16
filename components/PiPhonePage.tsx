import React, { useState, useEffect, useId } from 'react';
import {
  Sun,
  Moon,
  Download,
  Phone,
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  Pause,
  CircleDot,
  Video,
  ArrowRightLeft,
  ShieldCheck,
  Lock,
  KeyRound,
  UserCheck,
  Radio,
  AudioLines,
  Disc,
  Wallet,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Delete,
  Wifi,
  Signal,
  Smartphone,
  FileCheck2,
  Globe,
  MessageCircle,
  Send,
  Facebook,
  ZoomIn,
  PlayCircle,
  Eye,
} from 'lucide-react';

export interface PiPhoneFeature {
  title: string;
  description: string;
}

export interface PiPhoneSecurityPillar {
  title: string;
  detail: string;
}

export interface PiPhoneFaq {
  q: string;
  a: string;
}

export interface PiPhoneSupportLink {
  platform: string;
  label: string;
  url: string;
}

export interface PiPhoneImageItem {
  id: string;
  url: string;
  caption?: string;
  order: number;
  isPublished?: boolean;
}

export interface PiPhoneData {
  title: string;
  subtitle: string;
  heroTitle?: string;
  heroHighlight?: string;
  description: string;
  version: string;
  androidSupport: string;
  fileType: string;
  releaseDate: string;
  specExtra?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  mockupStatus?: string;
  mockupCarrier?: string;
  mockupBalance?: string;
  sha256: string;
  downloadUrl: string;
  downloadButtonLabel?: string;
  githubUrl: string;
  githubButtonLabel?: string;
  playStoreBadge?: string;
  image?: string;
  screenshotsLabel?: string;
  screenshotsTitle?: string;
  screenshotsSubtitle?: string;
  featuresLabel?: string;
  featuresHeading?: string;
  featuresSubheading?: string;
  features: PiPhoneFeature[];
  securityLabel?: string;
  securityHeading?: string;
  securitySubheading?: string;
  securityPillars?: PiPhoneSecurityPillar[];
  downloadLabel?: string;
  downloadHeading?: string;
  downloadSubheading?: string;
  installGuideTitle?: string;
  installSteps?: string[];
  tutorialVideoLabel?: string;
  tutorialVideoTitle?: string;
  tutorialVideoSubtitle?: string;
  tutorialVideoUrl?: string;
  faqLabel?: string;
  faqHeading?: string;
  faqs?: PiPhoneFaq[];
  footerDescription?: string;
  supportHeading?: string;
  supportLinks?: PiPhoneSupportLink[];
  privacyPolicyText?: string;
  termsText?: string;
  footerCopyright?: string;
}

interface PiPhonePageProps {
  piPhoneData: PiPhoneData;
  piPhoneImages?: PiPhoneImageItem[];
  totalVisits?: number;
  showVisitorCount?: boolean;
  onBackToPortfolio: () => void;
  onOpenGlobalMenu?: () => void;
}

const PiPhoneIconSvg: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 40,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `pi-bg-${uid}`;
  const waveId = `pi-wave-${uid}`;
  const handsetId = `pi-handset-${uid}`;
  const glowId = `pi-glow-${uid}`;
  const ambientId = `pi-ambient-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      fill="none"
      className={className}
      role="img"
      aria-label="Pi Phone Icon"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E1A33" />
          <stop offset="55%" stopColor="#0B1324" />
          <stop offset="100%" stopColor="#060B16" />
        </linearGradient>
        <linearGradient id={waveId} x1="160" y1="340" x2="410" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id={handsetId} x1="115" y1="120" x2="365" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={ambientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="16" y="16" width="480" height="480" rx="112" fill={`url(#${bgId})`} />
      <rect
        x="17.5"
        y="17.5"
        width="477"
        height="477"
        rx="110.5"
        stroke="#22D3EE"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <circle cx="256" cy="256" r="190" fill={`url(#${ambientId})`} />

      <g filter={`url(#${glowId})`} strokeLinecap="round">
        <path d="M262 214C282 214 298 230 298 250" stroke={`url(#${waveId})`} strokeWidth="14" opacity="0.95" />
        <path d="M262 168C307 168 344 205 344 250" stroke={`url(#${waveId})`} strokeWidth="14" opacity="0.88" />
        <path d="M262 122C333 122 390 179 390 250" stroke={`url(#${waveId})`} strokeWidth="14" opacity="0.78" />
      </g>

      <g filter={`url(#${glowId})`} stroke={`url(#${handsetId})`} strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M142 130 L192 122 L226 178 L194 212 C214 252 246 284 286 304 L320 272 L376 306 L368 356 C352 378 320 390 288 384 C202 366 132 296 114 210 C108 178 120 146 142 130 Z"
          fill="#06B6D4"
          fillOpacity="0.12"
          strokeWidth="10"
        />
        <path d="M142 130 L176 176 L192 122" strokeWidth="4.5" opacity="0.85" />
        <path d="M176 176 L226 178" strokeWidth="4.5" opacity="0.85" />
        <path d="M176 176 L194 212" strokeWidth="4.5" opacity="0.85" />
        <path d="M114 210 L176 176 L154 258 L194 212" strokeWidth="4.5" opacity="0.85" />
        <path d="M154 258 L206 312 L238 266 L194 212" strokeWidth="4.5" opacity="0.85" />
        <path d="M154 258 L238 266" strokeWidth="4.5" opacity="0.85" />
        <path d="M206 312 L252 344 L286 304 L238 266" strokeWidth="4.5" opacity="0.85" />
        <path d="M252 344 L288 384" strokeWidth="4.5" opacity="0.85" />
        <path d="M286 304 L326 332 L320 272" strokeWidth="4.5" opacity="0.85" />
        <path d="M288 384 L326 332 L368 356" strokeWidth="4.5" opacity="0.85" />
        <path d="M326 332 L376 306" strokeWidth="4.5" opacity="0.85" />
      </g>
    </svg>
  );
};

const KEYPAD_KEYS = [
  { digit: '1', sub: '' },
  { digit: '2', sub: 'ABC' },
  { digit: '3', sub: 'DEF' },
  { digit: '4', sub: 'GHI' },
  { digit: '5', sub: 'JKL' },
  { digit: '6', sub: 'MNO' },
  { digit: '7', sub: 'PQRS' },
  { digit: '8', sub: 'TUV' },
  { digit: '9', sub: 'WXYZ' },
  { digit: '*', sub: '' },
  { digit: '0', sub: '+' },
  { digit: '#', sub: '' },
];

const SAMPLE_CONTACTS = [
  { name: 'SIP Support', number: '09612000100', route: 'SIP' },
  { name: 'Robiul Islam', number: '+8801862278763', route: 'SIM 1' },
  { name: 'Office PBX Ext 104', number: '104', route: 'SIP' },
];

const FEATURE_ICONS = [PhoneCall, Radio, AudioLines, Disc, Search, Wallet];
const SECURITY_ICONS = [KeyRound, ShieldCheck, Lock, UserCheck];

const DEFAULT_SECURITY_PILLARS: PiPhoneSecurityPillar[] = [
  {
    title: 'Android Keystore Hardware Encryption',
    detail:
      'SIP passwords and TURN relay secrets are sealed with hardware-backed keys inside the device Trusted Execution Environment.',
  },
  {
    title: 'allowBackup="false" Enforced',
    detail:
      'Manifest-level backup blocking prevents ADB extraction or unencrypted cloud snapshots of your VoIP configuration, credentials, and call logs.',
  },
  {
    title: 'Zero Plaintext Password Storage',
    detail:
      'Secrets are encrypted before hitting SharedPreferences or Room storage and decrypted ephemerally in memory strictly for SIP REGISTER.',
  },
  {
    title: 'User-Controlled Runtime Permissions',
    detail:
      'Phone, Contacts, Microphone, and Camera permissions are requested contextually only when you initiate a feature—never silently harvested.',
  },
];

const DEFAULT_INSTALL_STEPS: string[] = [
  'Tap Download APK above to save the signed installer to your Android device.',
  'When prompted, allow "Install unknown apps" in your browser or Files settings.',
  'Open Pi Phone, add your SIP account (or skip), and optionally set it as Default Dialer.',
];

const DEFAULT_FAQS: PiPhoneFaq[] = [
  {
    q: 'What SIP providers are supported?',
    a: 'Pi Phone works with any standards-compliant RFC 3261 server or VoIP carrier—including Asterisk, FreePBX, AmarIP, Twilio Elastic SIP, Linphone, FusionPBX, and custom enterprise PBXs over UDP, TCP, or TLS.',
  },
  {
    q: 'Can I use it as my main phone dialer?',
    a: 'Yes. Pi Phone implements Android ConnectionService and InCallService so you can set it as your Default Phone App to manage Dual-SIM cellular calls and SIP VoIP calls from one unified T9 dialer and call log.',
  },
  {
    q: 'Can I record both SIM and SIP calls?',
    a: 'Yes. Pi Phone supports automatic and on-demand call recording with a built-in recordings manager so you can play back or delete recordings directly on your device.',
  },
  {
    q: 'Is my SIP password safe?',
    a: 'Yes. All SIP passwords and TURN credentials are encrypted using Android Keystore hardware-backed keys, zero plaintext passwords are written to disk, and android:allowBackup="false" is enabled.',
  },
];

const DEFAULT_SUPPORT_LINKS: PiPhoneSupportLink[] = [
  { platform: 'Facebook', label: 'Facebook', url: 'https://www.facebook.com/robiul.scale' },
  { platform: 'WhatsApp', label: 'WhatsApp', url: 'https://wa.me/8801862278763' },
  { platform: 'Telegram', label: 'Telegram', url: 'https://t.me/robiulscale' },
];

export interface ParsedVideoInfo {
  videoId: string | null;
  embedUrl: string | null;
  watchUrl: string;
  thumbnailUrl: string | null;
  fallbackThumbnailUrl: string | null;
}

export function parseYouTubeVideoUrl(rawUrl?: string): ParsedVideoInfo | null {
  let trimmed = (rawUrl || '').trim();
  if (!trimmed) return null;

  // Support pasting full <iframe src="..."> embed snippet
  const iframeMatch = trimmed.match(/src=["']([^"']+)["']/i);
  if (iframeMatch?.[1]) {
    trimmed = iframeMatch[1].trim();
  }

  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  let videoId: string | null = null;

  if (host === 'youtu.be') {
    const seg = parsed.pathname.split('/').filter(Boolean)[0];
    if (seg && /^[a-zA-Z0-9_-]{6,20}$/.test(seg)) {
      videoId = seg;
    }
  } else if (
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'music.youtube.com' ||
    host === 'youtube-nocookie.com'
  ) {
    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{6,20}$/.test(vParam)) {
      videoId = vParam;
    } else {
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
        if (/^[a-zA-Z0-9_-]{6,20}$/.test(parts[1])) {
          videoId = parts[1];
        }
      }
    }
  }

  if (videoId) {
    return {
      videoId,
      embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&autoplay=1`,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      fallbackThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  return {
    videoId: null,
    embedUrl: null,
    watchUrl: parsed.toString(),
    thumbnailUrl: null,
    fallbackThumbnailUrl: null,
  };
}

const GOOGLE_DRIVE_PROXY_HOSTS = new Set([
  'drive.google.com',
  'drive.usercontent.google.com',
  'docs.google.com',
]);

export function getApkFilename(title?: string, version?: string): string {
  const base = (title || 'PiPhone')
    .replace(/[^a-zA-Z0-9]+/g, '')
    .slice(0, 32) || 'PiPhone';
  const ver = (version || '')
    .replace(/[^a-zA-Z0-9._-]+/g, '')
    .slice(0, 16);
  return ver ? `${base}-v${ver}.apk` : `${base}.apk`;
}

export function buildDirectApkDownloadHref(
  rawUrl?: string,
  title?: string,
  version?: string
): string | null {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const apkFilename = getApkFilename(title, version);
  const host = parsed.hostname.toLowerCase();

  // Google Drive links need confirmation bypass + clean Content-Disposition via /api/download-apk
  if (GOOGLE_DRIVE_PROXY_HOSTS.has(host)) {
    return `/api/download-apk?url=${encodeURIComponent(
      parsed.toString()
    )}&filename=${encodeURIComponent(apkFilename)}`;
  }

  // Convert GitHub blob preview URLs to direct raw file downloads
  if (host === 'github.com') {
    const blobMatch = parsed.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
    if (blobMatch) {
      return `https://raw.githubusercontent.com/${blobMatch[1]}/${blobMatch[2]}/${blobMatch[3]}`;
    }
    return parsed.toString();
  }

  // Force direct binary download for Dropbox share links
  if (host === 'dropbox.com' || host === 'www.dropbox.com') {
    parsed.searchParams.set('dl', '1');
    return parsed.toString();
  }

  return parsed.toString();
}

export const PiPhonePage: React.FC<PiPhonePageProps> = ({
  piPhoneData,
  piPhoneImages = [],
  totalVisits = 0,
  showVisitorCount = true,
  onBackToPortfolio,
  onOpenGlobalMenu,
}) => {
  // Default theme for Pi Phone page is Light Mode
  const [darkMode, setDarkMode] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Interactive Web Console / Dialer Preview State
  const [dialInput, setDialInput] = useState('09612');
  const [callMode, setCallMode] = useState<'SIP' | 'SIM 1' | 'SIM 2'>('SIP');
  const [phoneScreen, setPhoneScreen] = useState<'dialer' | 'incall'>('dialer');
  const [callSeconds, setCallSeconds] = useState(42);
  const [controls, setControls] = useState({
    mute: false,
    speaker: false,
    hold: false,
    record: true,
    video: false,
    transfer: false,
  });

  const [copiedSha, setCopiedSha] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [lightboxImage, setLightboxImage] = useState<PiPhoneImageItem | null>(null);
  const [isPlayingTutorial, setIsPlayingTutorial] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    setIsPlayingTutorial(false);
  }, [piPhoneData.tutorialVideoUrl]);

  useEffect(() => {
    if (phoneScreen !== 'incall' || controls.hold) return;
    const timer = setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phoneScreen, controls.hold]);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const scrollToId = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDialDigit = (digit: string) => {
    setDialInput((prev) => (prev.length < 15 ? prev + digit : prev));
  };

  const handleBackspace = () => {
    setDialInput((prev) => prev.slice(0, -1));
  };

  const handleToggleControl = (key: keyof typeof controls) => {
    setControls((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(piPhoneData.sha256 || '');
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      setCopiedSha(false);
    }
  };

  const matchedContact = SAMPLE_CONTACTS.find(
    (c) => dialInput && (c.number.includes(dialInput) || c.name.toLowerCase().includes(dialInput.toLowerCase()))
  );

  const pageBg = darkMode ? 'bg-[#060B16] text-slate-100' : 'bg-[#F4F7FB] text-slate-900';
  const glassCard = darkMode
    ? 'bg-[#0B1324]/75 backdrop-blur-2xl border border-white/[0.12] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]'
    : 'bg-white/90 backdrop-blur-2xl border border-slate-200/90 shadow-[0_16px_40px_-15px_rgba(15,23,42,0.08)]';
  const subtleSurface = darkMode
    ? 'bg-white/[0.04] border border-white/[0.10]'
    : 'bg-slate-100/80 border border-slate-200/80';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const headingText = darkMode ? 'text-white' : 'text-slate-950';

  const securityPillars = piPhoneData.securityPillars ?? DEFAULT_SECURITY_PILLARS;

  const installSteps = piPhoneData.installSteps ?? DEFAULT_INSTALL_STEPS;

  const faqs = piPhoneData.faqs ?? DEFAULT_FAQS;

  const supportLinks =
    piPhoneData.supportLinks !== undefined
      ? piPhoneData.supportLinks
      : DEFAULT_SUPPORT_LINKS;

  const renderSupportIcon = (platform: string) => {
    const p = (platform || '').toLowerCase();
    if (p.includes('facebook')) return <Facebook className="w-3.5 h-3.5" />;
    if (p.includes('whatsapp')) return <MessageCircle className="w-3.5 h-3.5" />;
    if (p.includes('telegram')) return <Send className="w-3.5 h-3.5" />;
    return <Globe className="w-3.5 h-3.5" />;
  };

  const videoGuideInfo = parseYouTubeVideoUrl(piPhoneData.tutorialVideoUrl);
  const apkFilename = getApkFilename(piPhoneData.title, piPhoneData.version);
  const directDownloadHref = buildDirectApkDownloadHref(
    piPhoneData.downloadUrl,
    piPhoneData.title,
    piPhoneData.version
  );

  const handleDownloadStarted = () => {
    setMobileNavOpen(false);
    setDownloadStarted(true);
    setTimeout(() => setDownloadStarted(false), 3200);
  };

  const navLinks = [
    ...(piPhoneImages.length > 0 ? [{ id: 'screenshots', label: 'Screenshots' }] : []),
    { id: 'features', label: 'Features' },
    { id: 'security', label: 'Security' },
    { id: 'download', label: 'Download' },
    { id: 'faq', label: 'FAQ' },
  ];

  const privacyText =
    piPhoneData.privacyPolicyText ||
    'Pi Phone processes all Dual-SIM calls, SIP VoIP registrations, call recordings, and contact lookups directly on your Android device.\n\nYour SIP passwords and TURN credentials are encrypted locally using Android Keystore hardware-backed keys, with android:allowBackup="false" enforced. Pi Phone never uploads your credentials or call recordings to third-party servers.\n\nRuntime permissions (Phone, Contacts, Microphone, Camera) are requested strictly when you use the corresponding calling feature.';

  const termsText =
    piPhoneData.termsText ||
    'Pi Phone is provided for lawful personal and business telecommunications over native cellular networks and user-configured RFC 3261 SIP providers.\n\nYou are responsible for compliance with local call recording consent laws and the terms of service of your mobile carrier or VoIP provider (such as AmarIP, Twilio, or private Asterisk/FreePBX instances).';

  return (
    <div
      className={`min-h-screen font-jakarta transition-colors duration-300 relative overflow-x-hidden ${pageBg} ${
        darkMode ? 'dark' : ''
      }`}
    >
      {/* Ambient Obsidian-Navy + Cyan/Emerald Web Backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div
          className={`absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[140px] ${
            darkMode ? 'bg-cyan-500/12' : 'bg-cyan-400/15'
          }`}
        />
        <div
          className={`absolute top-[38%] -right-32 w-[520px] h-[520px] rounded-full blur-[150px] ${
            darkMode ? 'bg-emerald-500/10' : 'bg-emerald-400/15'
          }`}
        />
      </div>

      {/* STICKY WEB NAVBAR */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
          darkMode ? 'bg-[#060B16]/85 border-white/[0.08]' : 'bg-white/85 border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Back to Portfolio + Pi Phone Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onBackToPortfolio}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                darkMode
                  ? 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title="Back to Portfolio"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </button>

            <span className={`h-5 w-px ${darkMode ? 'bg-white/10' : 'bg-slate-200'}`} aria-hidden="true" />

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            >
              {piPhoneData.image ? (
                <img
                  src={piPhoneData.image}
                  alt={piPhoneData.title || 'Pi Phone'}
                  referrerPolicy="no-referrer"
                  className="w-[34px] h-[34px] rounded-lg object-cover shadow-md transition-transform duration-200 group-hover:scale-105"
                />
              ) : (
                <PiPhoneIconSvg
                  size={34}
                  className="rounded-lg shadow-md transition-transform duration-200 group-hover:scale-105"
                />
              )}
              <span className={`text-lg font-bold tracking-tight ${headingText}`}>
                {piPhoneData.title || 'Pi Phone'}
              </span>
            </a>
          </div>

          {/* Center: Web Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-cyan-500 transition-colors cursor-pointer ${
                  darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Theme Toggle + Download CTA + Global 3-Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-white/[0.06] border border-white/[0.10] text-cyan-300 hover:bg-white/[0.12]'
                  : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {directDownloadHref ? (
              <a
                href={directDownloadHref}
                download={apkFilename}
                onClick={handleDownloadStarted}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_0_24px_-4px_rgba(6,182,212,0.55)] transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download APK</span>
              </a>
            ) : (
              <button
                onClick={() => scrollToId('download')}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_0_24px_-4px_rgba(6,182,212,0.55)] transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download APK</span>
              </button>
            )}

            {onOpenGlobalMenu && (
              <button
                onClick={onOpenGlobalMenu}
                className={`hidden lg:inline-flex w-10 h-10 rounded-xl items-center justify-center transition-colors cursor-pointer ${
                  darkMode
                    ? 'bg-white/[0.06] border border-white/[0.10] text-slate-300 hover:text-white hover:bg-white/[0.12]'
                    : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
                title="Open Site Menu"
                aria-label="Open Site Menu"
              >
                <MenuIcon className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-white/[0.06] border border-white/[0.10] text-white'
                  : 'bg-slate-100 border border-slate-200 text-slate-900'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            className={`lg:hidden border-t px-4 py-4 space-y-2 ${
              darkMode ? 'bg-[#0B1324]/95 border-white/10' : 'bg-white/95 border-slate-200'
            }`}
          >
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  darkMode ? 'text-slate-200 hover:bg-white/[0.06]' : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              {directDownloadHref ? (
                <a
                  href={directDownloadHref}
                  download={apkFilename}
                  onClick={handleDownloadStarted}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download APK
                </a>
              ) : (
                <button
                  onClick={() => scrollToId('download')}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download APK
                </button>
              )}
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onBackToPortfolio();
                }}
                className={`w-full py-2.5 px-4 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 ${
                  darkMode ? 'border-white/10 text-slate-300' : 'border-slate-200 text-slate-700'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO SECTION (Desktop 2-Column Web Layout) */}
        <section className="py-12 md:py-20 lg:py-24 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3.5">
              {piPhoneData.image ? (
                <img
                  src={piPhoneData.image}
                  alt={piPhoneData.title || 'Pi Phone'}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover shadow-lg shrink-0"
                />
              ) : (
                <PiPhoneIconSvg size={48} className="rounded-xl shadow-lg shrink-0" />
              )}
              <div className={`text-sm font-medium ${mutedText}`}>
                <span className={darkMode ? 'text-cyan-300 font-semibold' : 'text-cyan-700 font-semibold'}>
                  {piPhoneData.title || 'Pi Phone'}
                </span>
                <span className="mx-2 opacity-40" aria-hidden="true">·</span>
                <span>{piPhoneData.subtitle || 'Hybrid SIM & SIP VoIP Smart Dialer'}</span>
              </div>
            </div>

            <h1
              className={`font-bold tracking-tight leading-[1.08] max-w-2xl ${headingText}`}
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
            >
              {piPhoneData.heroTitle ?? 'One Dialer. Every Call —'}{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
                {piPhoneData.heroHighlight ?? 'SIM & SIP VoIP Unified.'}
              </span>
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${mutedText}`}>
              {piPhoneData.description}
            </p>

            {/* Technical Spec Line */}
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-jetbrains ${mutedText}`}>
              <span className={darkMode ? 'text-cyan-300' : 'text-cyan-700'}>
                v{piPhoneData.version || '1.0'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{piPhoneData.androidSupport || 'Android 7.0+ (API 24+)'}</span>
              {(piPhoneData.specExtra ?? 'RFC 3261 + Opus HD · Android Keystore Encrypted') && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{piPhoneData.specExtra ?? 'RFC 3261 + Opus HD · Android Keystore Encrypted'}</span>
                </>
              )}
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {directDownloadHref ? (
                <a
                  href={directDownloadHref}
                  download={apkFilename}
                  onClick={handleDownloadStarted}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_12px_32px_-8px_rgba(6,182,212,0.55)] transition-all cursor-pointer active:scale-[0.98]"
                >
                  {downloadStarted ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                  <span>
                    {downloadStarted
                      ? 'Downloading APK...'
                      : piPhoneData.primaryCtaLabel || 'Download Pi Phone APK'}
                  </span>
                </a>
              ) : (
                <button
                  onClick={() => scrollToId('download')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_12px_32px_-8px_rgba(6,182,212,0.55)] transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  <span>{piPhoneData.primaryCtaLabel || 'Download Pi Phone APK'}</span>
                </button>
              )}
              <button
                onClick={() => scrollToId('features')}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  darkMode
                    ? 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                    : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>{piPhoneData.secondaryCtaLabel || 'Explore Features'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Web Liquid Glass Dialer Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <div
                className="absolute -inset-4 rounded-[48px] bg-gradient-to-tr from-cyan-500/25 via-transparent to-emerald-500/25 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-[42px] p-2.5 bg-[#0A101E] border border-white/15 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)]">
                <div className="rounded-[34px] bg-gradient-to-b from-[#0D172B] via-[#091020] to-[#060B16] text-white overflow-hidden border border-white/10">
                  {/* Status Bar */}
                  <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-jetbrains text-slate-300">
                    <span>12:40</span>
                    <div className="w-3 h-3 rounded-full bg-black border border-white/15" aria-hidden="true" />
                    <div className="flex items-center gap-1.5">
                      <Wifi className="w-3 h-3 text-cyan-400" />
                      <Signal className="w-3 h-3 text-emerald-400" />
                      <span>94%</span>
                    </div>
                  </div>

                  {/* App Header inside Mockup */}
                  <div className="px-4 pt-2 pb-3 flex items-center justify-between gap-2 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2 min-w-0">
                      {piPhoneData.image ? (
                        <img
                          src={piPhoneData.image}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-[26px] h-[26px] rounded-md object-cover shrink-0"
                        />
                      ) : (
                        <PiPhoneIconSvg size={26} className="rounded-md shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          <span className="text-[11px] font-semibold text-emerald-300 truncate">
                            {piPhoneData.mockupStatus || 'Registered'}
                          </span>
                        </div>
                        <p className="text-[10px] font-jetbrains text-slate-400 truncate">
                          {piPhoneData.mockupCarrier || 'TLS :5061 · VoIP Active'}
                        </p>
                      </div>
                    </div>

                    {(piPhoneData.mockupBalance ?? 'HD Opus') && (
                      <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-jetbrains font-medium text-cyan-200 shrink-0">
                        {piPhoneData.mockupBalance ?? 'HD Opus'}
                      </span>
                    )}
                  </div>

                  {/* Mode Switcher */}
                  <div className="px-4 pt-3">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium">
                      <button
                        onClick={() => setPhoneScreen('dialer')}
                        className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                          phoneScreen === 'dialer' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        T9 Dialer
                      </button>
                      <button
                        onClick={() => setPhoneScreen('incall')}
                        className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                          phoneScreen === 'incall' ? 'bg-emerald-500/20 text-emerald-200' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Active Call HUD
                      </button>
                    </div>
                  </div>

                  {phoneScreen === 'dialer' ? (
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-3 gap-1.5 text-[10px] font-jetbrains">
                        {(['SIM 1', 'SIM 2', 'SIP'] as const).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setCallMode(mode)}
                            className={`py-1.5 rounded-lg border transition-colors cursor-pointer ${
                              callMode === mode
                                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200 font-semibold'
                                : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>

                      <div className="py-2 px-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-center min-h-[62px] flex flex-col justify-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-xl font-jetbrains font-semibold tracking-wider text-white tabular-nums truncate">
                            {dialInput || 'Enter number'}
                          </span>
                          {dialInput && (
                            <button
                              onClick={handleBackspace}
                              className="p-1 text-slate-400 hover:text-white cursor-pointer"
                              aria-label="Delete digit"
                            >
                              <Delete className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <p className="text-[10px] text-cyan-300/80 mt-0.5 truncate">
                          {matchedContact
                            ? `${matchedContact.name} · ${matchedContact.route}`
                            : `Ready via ${callMode} (${callMode === 'SIP' ? 'Opus HD' : 'VoLTE'})`}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {KEYPAD_KEYS.map((k) => (
                          <button
                            key={k.digit}
                            onClick={() => handleDialDigit(k.digit)}
                            className="py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.08] flex flex-col items-center justify-center transition-colors cursor-pointer active:scale-95"
                          >
                            <span className="text-base font-semibold leading-none text-white">{k.digit}</span>
                            <span className="text-[8px] font-jetbrains tracking-widest text-slate-400 mt-1 h-2">
                              {k.sub}
                            </span>
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => setPhoneScreen('incall')}
                        className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:brightness-105 transition-all"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call via {callMode}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 space-y-4">
                      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-center space-y-1.5">
                        <span className="text-[10px] font-jetbrains text-emerald-300">
                          {controls.hold ? 'CALL ON HOLD' : 'ENCRYPTED TLS · OPUS 48kHz'}
                        </span>
                        <h3 className="text-base font-bold text-white">
                          {matchedContact ? matchedContact.name : dialInput || 'SIP Support'}
                        </h3>
                        <p className="text-xs font-jetbrains text-slate-300 tabular-nums">
                          {formatDuration(callSeconds)} · {callMode}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { key: 'mute' as const, label: 'Mute', icon: controls.mute ? MicOff : Mic },
                          { key: 'speaker' as const, label: 'Speaker', icon: Volume2 },
                          { key: 'hold' as const, label: 'Hold', icon: Pause },
                          { key: 'record' as const, label: 'Record', icon: CircleDot },
                          { key: 'video' as const, label: 'Video', icon: Video },
                          { key: 'transfer' as const, label: 'Transfer', icon: ArrowRightLeft },
                        ].map((ctrl) => {
                          const Icon = ctrl.icon;
                          const isActive = controls[ctrl.key];
                          return (
                            <button
                              key={ctrl.key}
                              onClick={() => handleToggleControl(ctrl.key)}
                              className={`py-3 px-2 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                                isActive
                                  ? ctrl.key === 'record'
                                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                                    : 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                                  : 'bg-white/[0.04] border-white/[0.08] text-slate-300 hover:bg-white/[0.09]'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                              <span className="text-[10px] font-medium">{ctrl.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => setPhoneScreen('dialer')}
                        className="w-full py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <PhoneOff className="w-4 h-4" />
                        <span>End Demo Call</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APP SCREENSHOTS GALLERY (#screenshots) — Unlimited Live Uploads from Firebase */}
        {piPhoneImages.length > 0 && (
          <section id="screenshots" className="py-16 md:py-20 scroll-mt-20">
            <div className="max-w-2xl mb-10 space-y-2.5">
              <span
                className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-700'
                }`}
              >
                {piPhoneData.screenshotsLabel || 'App Preview'}
              </span>
              <h2
                className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}
                style={{ textWrap: 'balance' }}
              >
                {piPhoneData.screenshotsTitle || 'Inside Pi Phone'}
              </h2>
              <p className={`text-base leading-relaxed ${mutedText}`}>
                {piPhoneData.screenshotsSubtitle ||
                  'Explore the Liquid Glass dialer, active call HUD, and multi-account SIP screens.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {piPhoneImages.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setLightboxImage(img)}
                  className={`group rounded-2xl overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${glassCard}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden relative bg-slate-950/10">
                    <img
                      src={img.url}
                      alt={img.caption || piPhoneData.title || 'Pi Phone Screenshot'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-2.5 rounded-full bg-white/90 text-slate-900 shadow-lg">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  {img.caption && (
                    <div className="px-5 py-3.5">
                      <p className={`text-sm font-medium ${headingText}`}>{img.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FEATURES GRID (#features) — Dynamic from Firebase */}
        <section id="features" className="py-16 md:py-24 scroll-mt-20">
          <div className="max-w-2xl mb-12 space-y-3">
            <span
              className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                darkMode ? 'text-cyan-400' : 'text-cyan-700'
              }`}
            >
              {piPhoneData.featuresLabel || 'Core Capabilities'}
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}
              style={{ textWrap: 'balance' }}
            >
              {piPhoneData.featuresHeading || 'Built for carrier-grade SIP VoIP and everyday Dual-SIM calling.'}
            </h2>
            <p className={`text-base leading-relaxed ${mutedText}`}>
              {piPhoneData.featuresSubheading ||
                'No clunky legacy softphone menus. Every calling protocol, codec, and account tool lives inside a fast Liquid Glass dialer engineered specifically for modern Android.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(piPhoneData.features || []).map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <article
                  key={`${feat.title}-${idx}`}
                  className={`rounded-2xl p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between gap-5 ${glassCard}`}
                >
                  <div className="space-y-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        darkMode
                          ? 'bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 text-cyan-400 border border-white/10'
                          : 'bg-cyan-50 text-cyan-700 border border-cyan-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-lg font-bold tracking-tight ${headingText}`}>{feat.title}</h3>
                    <p className={`text-sm leading-relaxed ${mutedText}`}>{feat.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECURITY & PRIVACY SECTION (#security) */}
        <section id="security" className="py-16 md:py-24 scroll-mt-20">
          <div className="max-w-2xl mb-12 space-y-3">
            <span
              className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                darkMode ? 'text-cyan-400' : 'text-cyan-700'
              }`}
            >
              {piPhoneData.securityLabel || 'Security & Privacy Architecture'}
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}
              style={{ textWrap: 'balance' }}
            >
              {piPhoneData.securityHeading || 'Hardware-backed encryption for every credential you store.'}
            </h2>
            <p className={`text-base leading-relaxed ${mutedText}`}>
              {piPhoneData.securitySubheading ||
                'VoIP accounts and call recordings belong strictly on your device. Pi Phone is built from the manifest up to keep secrets out of plaintext files and cloud backups.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {securityPillars.map((item, idx) => {
              const Icon = SECURITY_ICONS[idx % SECURITY_ICONS.length];
              return (
                <div key={`${item.title}-${idx}`} className={`rounded-2xl p-6 flex items-start gap-4 ${glassCard}`}>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      darkMode
                        ? 'bg-emerald-500/15 border border-emerald-400/25 text-emerald-400'
                        : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className={`text-base font-bold ${headingText}`}>{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${mutedText}`}>{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* APP DOWNLOAD SECTION (#download) */}
        <section id="download" className="py-16 md:py-24 scroll-mt-20">
          <div className={`rounded-3xl p-6 sm:p-10 lg:p-12 ${glassCard}`}>
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <span
                    className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-700'
                    }`}
                  >
                    {piPhoneData.downloadLabel || 'Official Android Release'}
                  </span>
                  <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
                    {piPhoneData.downloadHeading || `Download ${piPhoneData.title || 'Pi Phone'} for Android`}
                  </h2>
                  <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                    {piPhoneData.downloadSubheading ||
                      'Install the signed APK directly on any Android 7.0+ smartphone. Verified SHA-256 checksum included below for integrity checks.'}
                  </p>
                </div>

                {/* Version & Build Info Card */}
                <div className={`rounded-2xl p-5 grid sm:grid-cols-2 gap-4 text-xs font-jetbrains ${subtleSurface}`}>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-wider ${mutedText}`}>Version</span>
                    <span className={`text-sm font-bold tabular-nums ${headingText}`}>
                      v{piPhoneData.version || '1.0'}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-wider ${mutedText}`}>Compatibility</span>
                    <span className={`text-sm font-bold ${headingText}`}>
                      {piPhoneData.androidSupport || 'Android 7.0+ (API 24+)'}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-wider ${mutedText}`}>Package Type</span>
                    <span className={`text-sm font-bold flex items-center gap-1.5 ${headingText}`}>
                      <FileCheck2 className="w-4 h-4 text-emerald-500" />
                      {piPhoneData.fileType || 'Signed APK'}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-wider ${mutedText}`}>Release Date</span>
                    <span className={`text-sm font-bold ${headingText}`}>
                      {piPhoneData.releaseDate || 'December 2026'}
                    </span>
                  </div>
                  {piPhoneData.sha256 && (
                    <div
                      className={`sm:col-span-2 pt-3 border-t ${
                        darkMode ? 'border-white/10' : 'border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className={`text-[11px] uppercase tracking-wider ${mutedText}`}>SHA-256 Checksum</span>
                        <button
                          onClick={handleCopySha}
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer ${
                            darkMode ? 'text-cyan-300 hover:text-cyan-200' : 'text-cyan-700 hover:text-cyan-900'
                          }`}
                        >
                          {copiedSha ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedSha ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <code className={`block break-all text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {piPhoneData.sha256}
                      </code>
                    </div>
                  )}
                </div>

                {/* Download Buttons */}
                <div className="flex flex-wrap items-center gap-3.5">
                  {directDownloadHref && (
                    <a
                      href={directDownloadHref}
                      download={apkFilename}
                      onClick={handleDownloadStarted}
                      className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_12px_32px_-8px_rgba(6,182,212,0.55)] transition-all active:scale-[0.98]"
                    >
                      {downloadStarted ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                      <span>
                        {downloadStarted
                          ? 'Downloading APK...'
                          : piPhoneData.downloadButtonLabel || 'Download APK (Direct)'}
                      </span>
                    </a>
                  )}

                  {piPhoneData.githubUrl && (
                    <a
                      href={piPhoneData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-4 rounded-xl text-sm font-semibold border transition-colors ${
                        darkMode
                          ? 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                          : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span>{piPhoneData.githubButtonLabel || 'GitHub Releases'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {(piPhoneData.playStoreBadge ?? 'Google Play — Coming Soon') && (
                    <span className={`inline-flex items-center gap-1.5 text-xs font-jetbrains px-3 py-2 ${mutedText}`}>
                      <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                      {piPhoneData.playStoreBadge ?? 'Google Play — Coming Soon'}
                    </span>
                  )}
                </div>
              </div>

              {/* 3-Step Install Guide */}
              <div className="lg:col-span-5">
                <div className={`rounded-2xl p-6 sm:p-7 space-y-5 ${subtleSurface}`}>
                  <h3 className={`text-base font-bold tracking-tight ${headingText}`}>
                    {piPhoneData.installGuideTitle || 'How to Install on Android'}
                  </h3>
                  <ol className="space-y-4 text-sm">
                    {installSteps.map((stepText, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className={`font-jetbrains text-xs font-bold pt-0.5 shrink-0 ${
                            darkMode ? 'text-cyan-400' : 'text-cyan-700'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{stepText}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Embedded Video Guide directly below Download & Install Options */}
            {videoGuideInfo && (
              <div
                id="video-guide"
                className={`mt-10 pt-8 border-t scroll-mt-24 ${
                  darkMode ? 'border-white/10' : 'border-slate-200/80'
                }`}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                        darkMode ? 'text-cyan-400' : 'text-cyan-700'
                      }`}
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      {piPhoneData.tutorialVideoLabel || 'Video Guide'}
                    </span>
                    <h3
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${headingText}`}
                      style={{ textWrap: 'balance' }}
                    >
                      {piPhoneData.tutorialVideoTitle || 'How to Download & Use Pi Phone'}
                    </h3>
                    {(piPhoneData.tutorialVideoSubtitle ??
                      'Watch this step-by-step video tutorial to download, install the APK, and configure your SIM + SIP VoIP calls.') && (
                      <p className={`text-sm leading-relaxed ${mutedText}`}>
                        {piPhoneData.tutorialVideoSubtitle ??
                          'Watch this step-by-step video tutorial to download, install the APK, and configure your SIM + SIP VoIP calls.'}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {videoGuideInfo.embedUrl && !isPlayingTutorial && (
                        <button
                          type="button"
                          onClick={() => setIsPlayingTutorial(true)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-lg transition-all cursor-pointer"
                        >
                          <PlayCircle className="w-4 h-4" />
                          <span>Play Tutorial</span>
                        </button>
                      )}
                      <a
                        href={videoGuideInfo.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          darkMode
                            ? 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                            : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    {videoGuideInfo.embedUrl ? (
                      <div
                        className={`relative aspect-video w-full rounded-2xl overflow-hidden border shadow-xl ${
                          darkMode ? 'border-white/15 bg-black' : 'border-slate-200 bg-slate-950'
                        }`}
                      >
                        {isPlayingTutorial ? (
                          <iframe
                            src={videoGuideInfo.embedUrl}
                            title={piPhoneData.tutorialVideoTitle || 'How to Download & Use Pi Phone'}
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setIsPlayingTutorial(true)}
                            className="group relative w-full h-full block cursor-pointer text-left"
                            aria-label="Play YouTube Tutorial Video"
                          >
                            <img
                              src={videoGuideInfo.thumbnailUrl || videoGuideInfo.fallbackThumbnailUrl || ''}
                              onError={(e) => {
                                const img = e.currentTarget;
                                if (videoGuideInfo.fallbackThumbnailUrl && img.src !== videoGuideInfo.fallbackThumbnailUrl) {
                                  img.src = videoGuideInfo.fallbackThumbnailUrl;
                                }
                              }}
                              alt={piPhoneData.tutorialVideoTitle || 'Pi Phone Video Tutorial'}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10 group-hover:bg-black/35 transition-colors flex flex-col items-center justify-center gap-3">
                              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 text-white shadow-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                                <PlayCircle className="w-9 h-9 sm:w-10 sm:h-10 fill-white/15" />
                              </span>
                              <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-medium border border-white/15">
                                Click to Play Video Tutorial
                              </span>
                            </div>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className={`rounded-2xl p-8 text-center space-y-4 ${subtleSurface}`}>
                        <p className={`text-sm ${mutedText}`}>
                          Click below to watch the download &amp; usage tutorial video.
                        </p>
                        <a
                          href={videoGuideInfo.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-lg"
                        >
                          <PlayCircle className="w-4 h-4" />
                          <span>Open Video Tutorial</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* FAQ ACCORDION (#faq) */}
        <section id="faq" className="py-16 md:py-24 scroll-mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <span
              className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                darkMode ? 'text-cyan-400' : 'text-cyan-700'
              }`}
            >
              {piPhoneData.faqLabel || 'Frequently Asked Questions'}
            </span>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
              {piPhoneData.faqHeading || 'Common questions about Pi Phone'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={`${faq.q}-${idx}`} className={`rounded-2xl overflow-hidden ${glassCard}`}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm sm:text-base font-semibold ${headingText}`}>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${mutedText} ${
                        isOpen ? 'rotate-180 text-cyan-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      className={`px-6 pb-5 text-sm leading-relaxed border-t pt-4 ${mutedText} ${
                        darkMode ? 'border-white/[0.06]' : 'border-slate-200/80'
                      }`}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className={`relative z-10 border-t mt-8 ${
          darkMode ? 'border-white/[0.08] bg-[#060B16]/90' : 'border-slate-200 bg-white/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                {piPhoneData.image ? (
                  <img
                    src={piPhoneData.image}
                    alt={piPhoneData.title || 'Pi Phone'}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-lg object-cover"
                  />
                ) : (
                  <PiPhoneIconSvg size={32} className="rounded-lg" />
                )}
                <span className={`text-lg font-bold ${headingText}`}>{piPhoneData.title || 'Pi Phone'}</span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed max-w-sm ${mutedText}`}>
                {piPhoneData.footerDescription ||
                  'Hybrid SIM & SIP VoIP Smart Dialer for Android. Built for unified Dual-SIM calling, encrypted RFC 3261 SIP accounts, Opus HD audio, and call recording.'}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className={`text-xs font-jetbrains font-semibold uppercase tracking-wider ${headingText}`}>
                {piPhoneData.supportHeading || 'Developer & Support'}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {supportLinks.map((item, idx) => (
                  <a
                    key={`${item.label}-${idx}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${subtleSurface} ${mutedText} hover:text-cyan-500`}
                  >
                    {renderSupportIcon(item.platform)}
                    <span>{item.label}</span>
                  </a>
                ))}
                <button
                  onClick={onBackToPortfolio}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${subtleSurface} ${mutedText} hover:text-cyan-500`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Developer Site</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className={`text-xs font-jetbrains font-semibold uppercase tracking-wider ${headingText}`}>
                Legal
              </h4>
              <div className="flex flex-col items-start gap-2 text-xs">
                <button
                  onClick={() => setLegalModal('privacy')}
                  className={`hover:text-cyan-500 transition-colors cursor-pointer ${mutedText}`}
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setLegalModal('terms')}
                  className={`hover:text-cyan-500 transition-colors cursor-pointer ${mutedText}`}
                >
                  Terms of Use
                </button>
              </div>
            </div>
          </div>

          <div
            className={`mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
              darkMode ? 'border-white/[0.06] text-slate-500' : 'border-slate-200 text-slate-500'
            }`}
          >
            <span>
              © {new Date().getFullYear()} {piPhoneData.footerCopyright || 'Pi Phone by Robiul Islam. All rights reserved.'}
            </span>
            <div className="flex items-center gap-4">
              {showVisitorCount && totalVisits > 0 && (
                <span className="inline-flex items-center gap-1.5 font-jetbrains">
                  <Eye className="w-3.5 h-3.5 text-cyan-500" />
                  <span>{totalVisits.toLocaleString()} Visitors</span>
                </span>
              )}
              <span className="font-jetbrains">
                v{piPhoneData.version || '1.0'} · {piPhoneData.androidSupport || 'Android 7.0+'}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Screenshot Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[260] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 text-white/70 hover:text-white transition-colors cursor-pointer"
            onClick={() => setLightboxImage(null)}
            aria-label="Close preview"
          >
            <CloseIcon className="w-7 h-7" />
          </button>
          <div className="max-w-5xl max-h-full flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.caption || 'Pi Phone Preview'}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl"
            />
            {lightboxImage.caption && (
              <p className="text-sm font-medium text-white/90 text-center">{lightboxImage.caption}</p>
            )}
          </div>
        </div>
      )}

      {/* Privacy Policy & Terms Modals */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[250] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className={`w-full max-w-lg rounded-2xl p-6 sm:p-8 space-y-4 ${
              darkMode
                ? 'bg-[#0B1324] border border-white/15 text-slate-200'
                : 'bg-white border border-slate-200 text-slate-800'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-lg font-bold ${headingText}`}>
                {legalModal === 'privacy' ? 'Pi Phone Privacy Policy' : 'Pi Phone Terms of Use'}
              </h3>
              <button
                onClick={() => setLegalModal(null)}
                className={`p-1.5 rounded-lg cursor-pointer ${mutedText} hover:text-cyan-500`}
                aria-label="Close modal"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className={`text-sm leading-relaxed space-y-3 whitespace-pre-line ${mutedText}`}>
              {legalModal === 'privacy' ? privacyText : termsText}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
