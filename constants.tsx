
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
  description: "Pi Phone combines native Android Dual-SIM calling with multi-account RFC 3261 SIP VoIP, HD Opus voice and video calls, automatic call recording, Android Keystore encryption, and live balance tracking inside a sleek Liquid Glass interface.",
  version: "1.0",
  androidSupport: "Android 7.0+ (API 24+)",
  fileType: "Signed APK",
  releaseDate: "December 2026",
  sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  downloadUrl: "https://github.com/robiulscale/pi-phone/releases/latest/download/PiPhone-v1.0-signed.apk",
  githubUrl: "https://github.com/robiulscale/pi-phone/releases",
  image: "",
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
      title: "Embedded Balance Portal & Auto-Sync",
      description: "Integrated WebView Balance Portal (AmarIP & custom VoIP portals) plus JSON Balance API with encrypted auto-login and live Dialer sync."
    },
    {
      title: "Android Keystore Hardware Encryption",
      description: "Encrypted SIP passwords, TURN credentials, and portal logins with allowBackup=\"false\", zero plaintext storage, and user-controlled permissions."
    }
  ]
};

export const SETTINGS_DATA = {
  greetingBubble: "السلام عليكم",
  whatsappUrl: "https://wa.me/8801862278763",
  heroImage: ""
};

