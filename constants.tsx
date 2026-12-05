
import { ThemeOption, ContactInfo } from './types';

// Convert GitHub blob links to raw links for correct image rendering
export const IMAGES = {
  profile: "https://lh3.googleusercontent.com/d/1POEHHioV_B2a11h-R_bJtXP_m6N9MMzh",
  gallery: [
    "https://lh3.googleusercontent.com/d/1Ow62W3ZEeobmWXxasDEjxwFuAiiiBN4G",
    "https://lh3.googleusercontent.com/d/1ALv0mNyqCuL5ZsySKXKCoyoMZRMFPK_d",
    "https://lh3.googleusercontent.com/d/1VXfqWsVvPf8dyoaRW8P2zkn6uKPiVaz1",
    "https://lh3.googleusercontent.com/d/1o2-n66eCgueLsZ0J6vGGiDMrHOKTKc_i"
  ],
  audio: "/audio.mp3"
};

export const THEME_COLORS: ThemeOption[] = [
  { name: 'Blue', color: '#3b82f6' },
  { name: 'Emerald', color: '#10b981' },
  { name: 'Purple', color: '#8b5cf6' },
  { name: 'Rose', color: '#f43f5e' },
  { name: 'Amber', color: '#f59e0b' },
  { name: 'Indigo', color: '#6366f1' }
];

export const ROBIUL_DATA = {
  name: "Md. Robiul Islam",
  title: "Aspiring Digital Marketer & AI Enthusiast",
  education: "B.A. Degree Pass Course, National University of Bangladesh",

  skills: [
    "Google Ads",
    "Digital Marketing"
  ],

  learning: [
    "Artificial Intelligence",
    "Emerging Technologies"
  ],

  values: [
    "Humanity",
    "Kindness",
    "Helping Others"
  ],

  mindset: "Learn, Grow, and Make a Positive Difference",

  mission: "To develop my skills in digital marketing and AI while using my knowledge to help people and make a positive impact on society."
};

export interface EnhancedContactInfo extends ContactInfo {
  number: number;
  subtitle: string;
}

export const SOCIAL_CONNECTS: EnhancedContactInfo[] = [
  { number: 1, platform: "Facebook", value: "Robiul Islam", link: "https://www.facebook.com/robiul.scale", subtitle: "Social updates" },
  { number: 2, platform: "Instagram", value: "@robiul.scale", link: "https://www.instagram.com/robiul.scale", subtitle: "Daily moments" },
  { number: 3, platform: "X", value: "@robiulscale", link: "https://x.com/robiulscale", subtitle: "Quick thoughts" },
  { number: 4, platform: "LinkedIn", value: "Robiul Islam", link: "https://www.linkedin.com/in/md-robiul-islam-1b1001391/", subtitle: "Professional network" }
];

export const CONTACTS: ContactInfo[] = [
  { platform: "Email", value: "robiul.islam@example.com", link: "mailto:robiul.islam@example.com" },
  { platform: "Facebook", value: "Robiul Islam", link: "https://www.facebook.com/robiul.scale" },
  { platform: "LinkedIn", value: "Robiul Islam", link: "https://www.linkedin.com/in/md-robiul-islam-1b1001391/" }
];

export const PI_PHONE_DATA = {
  title: "Pi Phone",
  subtitle: "Hybrid SIM & SIP VoIP Smart Dialer",
  heroTitle: "One Dialer. Every Call —",
  heroHighlight: "SIM & SIP VoIP Unified.",
  description: "Pi Phone combines native Android Dual-SIM calling with multi-account RFC 3261 SIP VoIP, HD Opus voice and video calls, automatic call recording, and Android Keystore encryption inside a sleek Liquid Glass interface.",
  version: "1.0",
  androidSupport: "Android 7.0+ (API 24+)",
  fileType: "Signed APK",
  releaseDate: "December 2026",
  specExtra: "RFC 3261 + Opus HD · Android Keystore Encrypted",
  primaryCtaLabel: "Download Pi Phone APK",
  secondaryCtaLabel: "Explore Features",
  mockupStatus: "Registered",
  mockupCarrier: "TLS :5061 · VoIP Active",
  mockupBalance: "HD Opus",
  sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  downloadUrl: "https://github.com/robiulscale/pi-phone/releases/latest/download/PiPhone-v1.0-signed.apk",
  downloadButtonLabel: "Download APK (Direct)",
  githubUrl: "https://github.com/robiulscale/pi-phone/releases",
  githubButtonLabel: "GitHub Releases",
  playStoreBadge: "Google Play — Coming Soon",
  image: "",
  screenshotsLabel: "App Preview",
  screenshotsTitle: "Inside Pi Phone",
  screenshotsSubtitle: "Explore the Liquid Glass dialer, active call HUD, and multi-account SIP screens.",
  featuresLabel: "Core Capabilities",
  featuresHeading: "Built for carrier-grade SIP VoIP and everyday Dual-SIM calling.",
  featuresSubheading: "No clunky legacy softphone menus. Every calling protocol, codec, and account tool lives inside a fast Liquid Glass dialer engineered specifically for modern Android.",
  features: [
    {
      title: "Hybrid SIM + SIP Calling",
      description: "Seamless Dual-SIM native calling (ConnectionService / InCallService) alongside multiple simultaneous SIP accounts (UDP, TCP, TLS)."
    },
    {
      title: "RFC 3261 SIP Engine & NAT Traversal",
      description: "Built-in Kotlin SIP stack with Outbound Proxy, custom Keep-Alive/Expiry, STUN & TURN support, and real-time per-account diagnostic logs."
    },
    {
      title: "Crystal-Clear HD Audio & Video",
      description: "Opus, PCMU, and PCMA codecs, hardware Echo Cancellation, Noise Suppression, DTMF tones, Bluetooth routing, Call Hold/Transfer, and CameraX video."
    },
    {
      title: "Automatic & On-Demand Recording",
      description: "Auto-record SIP & SIM calls with a built-in recordings manager to listen or delete anytime."
    },
    {
      title: "Smart T9 Keypad & Call History",
      description: "Fast T9 contact search, per-contact call timeline, and smart missed-call notifications across SIM and SIP routes."
    },
    {
      title: "Android Keystore Hardware Encryption",
      description: "Encrypted SIP passwords and TURN credentials with allowBackup=\"false\", zero plaintext storage, and user-controlled permissions."
    }
  ],
  securityLabel: "Security & Privacy Architecture",
  securityHeading: "Hardware-backed encryption for every credential you store.",
  securitySubheading: "VoIP accounts and call recordings belong strictly on your device. Pi Phone is built from the manifest up to keep secrets out of plaintext files and cloud backups.",
  securityPillars: [
    {
      title: "Android Keystore Hardware Encryption",
      detail: "SIP passwords and TURN relay secrets are sealed with hardware-backed keys inside the device Trusted Execution Environment."
    },
    {
      title: "allowBackup=\"false\" Enforced",
      detail: "Manifest-level backup blocking prevents ADB extraction or unencrypted cloud snapshots of your VoIP configuration, credentials, and call logs."
    },
    {
      title: "Zero Plaintext Password Storage",
      detail: "Secrets are encrypted before hitting SharedPreferences or Room storage and decrypted ephemerally in memory strictly for SIP REGISTER."
    },
    {
      title: "User-Controlled Runtime Permissions",
      detail: "Phone, Contacts, Microphone, and Camera permissions are requested contextually only when you initiate a feature—never silently harvested."
    }
  ],
  downloadLabel: "Official Android Release",
  downloadHeading: "Download Pi Phone for Android",
  downloadSubheading: "Install the signed APK directly on any Android 7.0+ smartphone. Verified SHA-256 checksum included below for integrity checks.",
  installGuideTitle: "How to Install on Android",
  installSteps: [
    "Tap Download APK above to save the signed installer to your Android device.",
    "When prompted, allow \"Install unknown apps\" in your browser or Files settings.",
    "Open Pi Phone, add your SIP account (or skip), and optionally set it as Default Dialer."
  ],
  tutorialVideoLabel: "Video Guide",
  tutorialVideoTitle: "How to Download & Use Pi Phone",
  tutorialVideoSubtitle: "Watch this step-by-step video tutorial to download, install the APK, and configure your SIM + SIP VoIP calls.",
  tutorialVideoUrl: "",
  faqLabel: "Frequently Asked Questions",
  faqHeading: "Common questions about Pi Phone",
  faqs: [
    {
      q: "What SIP providers are supported?",
      a: "Pi Phone works with any standards-compliant RFC 3261 server or VoIP carrier—including Asterisk, FreePBX, AmarIP, Twilio Elastic SIP, Linphone, FusionPBX, and custom enterprise PBXs over UDP, TCP, or TLS."
    },
    {
      q: "Can I use it as my main phone dialer?",
      a: "Yes. Pi Phone implements Android ConnectionService and InCallService so you can set it as your Default Phone App to manage Dual-SIM cellular calls and SIP VoIP calls from one unified T9 dialer and call log."
    },
    {
      q: "Can I record both SIM and SIP calls?",
      a: "Yes. Pi Phone supports automatic and on-demand call recording with a built-in recordings manager so you can play back or delete recordings directly on your device."
    },
    {
      q: "Is my SIP password safe?",
      a: "Yes. All SIP passwords and TURN credentials are encrypted using Android Keystore hardware-backed keys, zero plaintext passwords are written to disk, and android:allowBackup=\"false\" is enabled."
    }
  ],
  footerDescription: "Hybrid SIM & SIP VoIP Smart Dialer for Android. Built for unified Dual-SIM calling, encrypted RFC 3261 SIP accounts, Opus HD audio, and call recording.",
  supportHeading: "Developer & Support",
  supportLinks: [
    { platform: "Facebook", label: "Facebook", url: "https://www.facebook.com/robiul.scale" },
    { platform: "WhatsApp", label: "WhatsApp", url: "https://wa.me/8801862278763" },
    { platform: "Telegram", label: "Telegram", url: "https://t.me/robiulscale" }
  ],
  privacyPolicyText: "Pi Phone processes all Dual-SIM calls, SIP VoIP registrations, call recordings, and contact lookups directly on your Android device.\n\nYour SIP passwords and TURN credentials are encrypted locally using Android Keystore hardware-backed keys, with android:allowBackup=\"false\" enforced. Pi Phone never uploads your credentials or call recordings to third-party servers.\n\nRuntime permissions (Phone, Contacts, Microphone, Camera) are requested strictly when you use the corresponding calling feature.",
  termsText: "Pi Phone is provided for lawful personal and business telecommunications over native cellular networks and user-configured RFC 3261 SIP providers.\n\nYou are responsible for compliance with local call recording consent laws and the terms of service of your mobile carrier or VoIP provider (such as AmarIP, Twilio, or private Asterisk/FreePBX instances).",
  footerCopyright: "Pi Phone by Robiul Islam. All rights reserved."
};

export const SETTINGS_DATA = {
  greetingBubble: "السلام عليكم",
  whatsappUrl: "https://wa.me/8801862278763",
  heroImage: ""
};

