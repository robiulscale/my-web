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
  RefreshCw,
  QrCode,
  Delete,
  Wifi,
  Signal,
  Smartphone,
  FileCheck2,
  Globe,
  MessageCircle,
  Send,
  Facebook,
} from 'lucide-react';

export interface PiPhoneFeature {
  title: string;
  description: string;
}

export interface PiPhoneData {
  title: string;
  subtitle: string;
  description: string;
  version: string;
  androidSupport: string;
  fileType: string;
  releaseDate: string;
  sha256: string;
  downloadUrl: string;
  githubUrl: string;
  image?: string;
  features: PiPhoneFeature[];
}

interface PiPhonePageProps {
  piPhoneData: PiPhoneData;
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
  { name: 'AmarIP Support', number: '09612000100', route: 'SIP' },
  { name: 'Robiul Islam', number: '+8801862278763', route: 'SIM 1' },
  { name: 'Office PBX Ext 104', number: '104', route: 'SIP' },
];

const QR_MATRIX: number[][] = [
  [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,1,0,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,1,1,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
  [1,1,0,1,0,1,1,1,0,0,1,0,1,1,0,1,1,0,1,0,1],
  [0,1,1,0,1,0,0,0,1,1,0,1,0,0,1,0,0,1,0,1,0],
  [1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1],
  [0,1,0,0,1,0,0,1,1,0,0,1,0,1,0,0,1,0,0,1,0],
  [1,1,0,1,1,0,1,0,0,1,1,0,1,1,1,0,1,1,0,1,1],
  [0,0,0,0,0,0,0,0,1,0,1,1,0,0,1,0,0,1,0,0,1],
  [1,1,1,1,1,1,1,0,0,1,0,0,1,0,1,1,0,0,1,1,0],
  [1,0,0,0,0,0,1,0,1,0,1,1,0,1,0,0,1,1,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,1,0,1,1,0,0,1,0,0,1,0],
  [1,0,1,1,1,0,1,0,1,0,0,1,0,0,1,1,0,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,1,0,0,1,0],
  [1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,0,1,1,1,0,1],
];

const FEATURE_ICONS = [PhoneCall, Radio, AudioLines, Disc, Wallet, Search];

export const PiPhonePage: React.FC<PiPhonePageProps> = ({
  piPhoneData,
  onBackToPortfolio,
  onOpenGlobalMenu,
}) => {
  const [darkMode, setDarkMode] = useState(true);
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

  // Balance Portal Interactive Preview State
  const [portalMode, setPortalMode] = useState<'webview' | 'json'>('webview');
  const [balanceAmount, setBalanceAmount] = useState('482.50');
  const [syncingBalance, setSyncingBalance] = useState(false);
  const [lastSynced, setLastSynced] = useState('Just now');

  const [copiedSha, setCopiedSha] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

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

  const handleSyncBalance = () => {
    setSyncingBalance(true);
    setTimeout(() => {
      setSyncingBalance(false);
      setLastSynced('Synced 1s ago');
      setBalanceAmount((prev) => (prev === '482.50' ? '485.00' : '482.50'));
    }, 550);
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
    : 'bg-white/85 backdrop-blur-2xl border border-slate-200/90 shadow-[0_16px_40px_-15px_rgba(15,23,42,0.08)]';
  const subtleSurface = darkMode
    ? 'bg-white/[0.04] border border-white/[0.10]'
    : 'bg-slate-100/80 border border-slate-200/80';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const headingText = darkMode ? 'text-white' : 'text-slate-950';

  const securityPillars = [
    {
      icon: KeyRound,
      title: 'Android Keystore Hardware Encryption',
      detail:
        'SIP passwords, TURN relay secrets, and Balance Portal credentials are sealed with hardware-backed keys inside the device Trusted Execution Environment.',
    },
    {
      icon: ShieldCheck,
      title: 'allowBackup="false" Enforced',
      detail:
        'Manifest-level backup blocking prevents ADB extraction or unencrypted cloud snapshots of your VoIP configuration, credentials, and call logs.',
    },
    {
      icon: Lock,
      title: 'Zero Plaintext Password Storage',
      detail:
        'Secrets are encrypted before hitting SharedPreferences or Room storage and decrypted ephemerally in memory strictly for SIP REGISTER and portal auth.',
    },
    {
      icon: UserCheck,
      title: 'User-Controlled Runtime Permissions',
      detail:
        'Phone, Contacts, Microphone, and Camera permissions are requested contextually only when you initiate a feature—never silently harvested.',
    },
  ];

  const faqs = [
    {
      q: 'What SIP providers are supported?',
      a: 'Pi Phone works with any standards-compliant RFC 3261 server or VoIP carrier—including Asterisk, FreePBX, AmarIP, Twilio Elastic SIP, Linphone, FusionPBX, and custom enterprise PBXs over UDP, TCP, or TLS.',
    },
    {
      q: 'Can I use it as my main phone dialer?',
      a: 'Yes. Pi Phone implements Android ConnectionService and InCallService so you can set it as your Default Phone App to manage Dual-SIM cellular calls and SIP VoIP calls from one unified T9 dialer and call log.',
    },
    {
      q: 'How does Balance Auto-Sync work?',
      a: 'Configure either your VoIP provider’s WebView Portal (such as AmarIP) or a JSON Balance API endpoint once. Pi Phone stores your portal login inside Android Keystore and fetches your latest BDT/credit balance directly onto your Dialer and Accounts cards.',
    },
    {
      q: 'Is my SIP password safe?',
      a: 'Yes. All SIP passwords, TURN credentials, and portal logins are encrypted using Android Keystore hardware-backed keys, zero plaintext passwords are written to disk, and android:allowBackup="false" is enabled.',
    },
  ];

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
              <PiPhoneIconSvg size={34} className="rounded-lg shadow-md transition-transform duration-200 group-hover:scale-105" />
              <span className={`text-lg font-bold tracking-tight ${headingText}`}>
                {piPhoneData.title || 'Pi Phone'}
              </span>
            </a>
          </div>

          {/* Center: Web Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {[
              { id: 'features', label: 'Features' },
              { id: 'security', label: 'Security' },
              { id: 'balance-portal', label: 'Balance Portal' },
              { id: 'download', label: 'Download' },
              { id: 'faq', label: 'FAQ' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-cyan-400 transition-colors cursor-pointer ${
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

            <button
              onClick={() => scrollToId('download')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_0_24px_-4px_rgba(6,182,212,0.55)] transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download APK</span>
            </button>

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
            {[
              { id: 'features', label: 'Features' },
              { id: 'security', label: 'Security' },
              { id: 'balance-portal', label: 'Balance Portal' },
              { id: 'download', label: 'Download' },
              { id: 'faq', label: 'FAQ' },
            ].map((item) => (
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
              <button
                onClick={() => scrollToId('download')}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download APK
              </button>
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
              One Dialer. Every Call —{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                SIM &amp; SIP VoIP Unified.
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
              <span aria-hidden="true">·</span>
              <span>RFC 3261 + Opus HD</span>
              <span aria-hidden="true">·</span>
              <span>Android Keystore Encrypted</span>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToId('download')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_12px_32px_-8px_rgba(6,182,212,0.55)] transition-all cursor-pointer active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>Download Pi Phone APK</span>
              </button>
              <button
                onClick={() => scrollToId('features')}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  darkMode
                    ? 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                    : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>Explore Features</span>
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

              <div className="relative rounded-[42px] p-2.5 bg-[#0A101E] border border-white/15 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)]">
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
                      <PiPhoneIconSvg size={26} className="rounded-md shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          <span className="text-[11px] font-semibold text-emerald-300 truncate">Registered</span>
                        </div>
                        <p className="text-[10px] font-jetbrains text-slate-400 truncate">TLS :5061 · AmarIP</p>
                      </div>
                    </div>

                    <button
                      onClick={handleSyncBalance}
                      className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-jetbrains font-medium text-cyan-200 flex items-center gap-1.5 shrink-0 hover:bg-cyan-500/25 transition-colors cursor-pointer tabular-nums"
                      title="Tap to refresh synced balance"
                    >
                      <span>BDT {balanceAmount}</span>
                      <RefreshCw className={`w-2.5 h-2.5 ${syncingBalance ? 'animate-spin' : ''}`} />
                    </button>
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
                          {matchedContact ? matchedContact.name : dialInput || 'AmarIP Support'}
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

        {/* FEATURES GRID (#features) — Dynamic from Firebase */}
        <section id="features" className="py-16 md:py-24 scroll-mt-20">
          <div className="max-w-2xl mb-12 space-y-3">
            <span
              className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                darkMode ? 'text-cyan-400' : 'text-cyan-700'
              }`}
            >
              Core Capabilities
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}
              style={{ textWrap: 'balance' }}
            >
              Built for carrier-grade SIP VoIP and everyday Dual-SIM calling.
            </h2>
            <p className={`text-base leading-relaxed ${mutedText}`}>
              No clunky legacy softphone menus. Every calling protocol, codec, and account tool lives inside a fast
              Liquid Glass dialer engineered specifically for modern Android.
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
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 text-cyan-400 border border-white/10 flex items-center justify-center">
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

        {/* EMBEDDED BALANCE PORTAL & AUTO-SYNC (#balance-portal) */}
        <section id="balance-portal" className="py-16 md:py-20 scroll-mt-20">
          <div className={`rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center ${glassCard}`}>
            <div className="lg:col-span-6 space-y-5">
              <span
                className={`text-xs font-jetbrains font-semibold tracking-wider uppercase ${
                  darkMode ? 'text-emerald-400' : 'text-emerald-700'
                }`}
              >
                Balance Portal &amp; Auto-Sync
              </span>
              <h2
                className={`text-2xl sm:text-3xl font-bold tracking-tight ${headingText}`}
                style={{ textWrap: 'balance' }}
              >
                Check VoIP minutes and BDT balance without leaving your dialer.
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                Connect AmarIP or any custom VoIP billing portal through Pi Phone’s embedded WebView Portal or direct
                JSON Balance API. Your encrypted login refreshes your live balance onto both the Dialer header and
                SIP Accounts cards automatically.
              </p>

              <div className={`inline-flex p-1 rounded-xl ${subtleSurface}`}>
                <button
                  onClick={() => setPortalMode('webview')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    portalMode === 'webview'
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950'
                      : mutedText
                  }`}
                >
                  WebView Portal (AmarIP)
                </button>
                <button
                  onClick={() => setPortalMode('json')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    portalMode === 'json'
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950'
                      : mutedText
                  }`}
                >
                  JSON Balance API
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className={`rounded-2xl p-5 sm:p-6 space-y-4 ${subtleSurface}`}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className={`text-xs font-jetbrains ${mutedText}`}>
                      {portalMode === 'webview'
                        ? 'Embedded WebView · portal.amarip.example'
                        : 'GET /api/v1/balance · Bearer Token'}
                    </p>
                    <p className={`text-2xl sm:text-3xl font-jetbrains font-bold tabular-nums mt-1 ${headingText}`}>
                      BDT {balanceAmount}
                    </p>
                  </div>
                  <button
                    onClick={handleSyncBalance}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                      darkMode
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-500/25'
                        : 'bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-100'
                    }`}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncingBalance ? 'animate-spin' : ''}`} />
                    <span>Sync Now</span>
                  </button>
                </div>

                {portalMode === 'webview' ? (
                  <div
                    className={`rounded-xl p-4 font-jetbrains text-xs space-y-2 ${
                      darkMode ? 'bg-[#060B16]/80 text-slate-300' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>Account Status</span>
                      <span className="text-emerald-400 font-semibold">Active · Auto-Login Encrypted</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>SIP Trunk</span>
                      <span>AmarIP TLS (:5061)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Last Sync</span>
                      <span className="tabular-nums">{lastSynced}</span>
                    </div>
                  </div>
                ) : (
                  <pre
                    className={`rounded-xl p-4 font-jetbrains text-xs overflow-x-auto leading-relaxed ${
                      darkMode ? 'bg-[#060B16]/90 text-cyan-300' : 'bg-slate-900 text-cyan-300'
                    }`}
                  >
{`{
  "account": "sip:robiul@amarip.net",
  "currency": "BDT",
  "balance": ${balanceAmount},
  "status": "registered",
  "synced": "${lastSynced}"
}`}
                  </pre>
                )}
              </div>
            </div>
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
              Security &amp; Privacy Architecture
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}
              style={{ textWrap: 'balance' }}
            >
              Hardware-backed encryption for every credential you store.
            </h2>
            <p className={`text-base leading-relaxed ${mutedText}`}>
              VoIP accounts and call recordings belong strictly on your device. Pi Phone is built from the manifest up
              to keep secrets out of plaintext files and cloud backups.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {securityPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`rounded-2xl p-6 flex items-start gap-4 ${glassCard}`}>
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-400 flex items-center justify-center shrink-0">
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
                    Official Android Release
                  </span>
                  <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
                    Download {piPhoneData.title || 'Pi Phone'} for Android
                  </h2>
                  <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                    Install the signed APK directly on any Android 7.0+ smartphone. Verified SHA-256 checksum included
                    below for integrity checks.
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
                      <FileCheck2 className="w-4 h-4 text-emerald-400" />
                      {piPhoneData.fileType || 'Signed APK'}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-wider ${mutedText}`}>Release Date</span>
                    <span className={`text-sm font-bold ${headingText}`}>
                      {piPhoneData.releaseDate || 'December 2026'}
                    </span>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-[11px] uppercase tracking-wider ${mutedText}`}>SHA-256 Checksum</span>
                      <button
                        onClick={handleCopySha}
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer ${
                          darkMode ? 'text-cyan-300 hover:text-cyan-200' : 'text-cyan-700 hover:text-cyan-900'
                        }`}
                      >
                        {copiedSha ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedSha ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <code className={`block break-all text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {piPhoneData.sha256}
                    </code>
                  </div>
                </div>

                {/* Download Buttons */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={piPhoneData.downloadUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_12px_32px_-8px_rgba(6,182,212,0.55)] transition-all active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download APK (Direct)</span>
                  </a>

                  <a
                    href={piPhoneData.githubUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-4 rounded-xl text-sm font-semibold border transition-colors ${
                      darkMode
                        ? 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                        : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span>GitHub Releases</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <span className={`inline-flex items-center gap-1.5 text-xs font-jetbrains px-3 py-2 ${mutedText}`}>
                    <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    Google Play — Coming Soon
                  </span>
                </div>
              </div>

              {/* QR Code Card + 3-Step Install Guide */}
              <div className="lg:col-span-5 space-y-6">
                <div className={`rounded-2xl p-6 flex items-center gap-5 ${subtleSurface}`}>
                  <div className="p-2.5 rounded-xl bg-white shrink-0 shadow-sm">
                    <svg
                      viewBox="0 0 21 21"
                      width="92"
                      height="92"
                      shapeRendering="crispEdges"
                      role="img"
                      aria-label="QR Code to download Pi Phone APK"
                    >
                      <rect width="21" height="21" fill="#FFFFFF" />
                      {QR_MATRIX.map((row, r) =>
                        row.map((cell, c) =>
                          cell === 1 ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#060B16" /> : null
                        )
                      )}
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-jetbrains font-semibold text-cyan-400">
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Scan to Download</span>
                    </div>
                    <p className={`text-sm font-semibold ${headingText}`}>Get Pi Phone on your phone</p>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      Point your Android camera at this QR code to open the direct APK download on mobile.
                    </p>
                  </div>
                </div>

                <div className={`rounded-2xl p-6 space-y-4 ${subtleSurface}`}>
                  <h3 className={`text-sm font-bold tracking-tight ${headingText}`}>How to Install on Android</h3>
                  <ol className="space-y-3 text-sm">
                    {[
                      {
                        step: '01',
                        text: 'Tap Download APK above to save the signed installer to your Android device.',
                      },
                      {
                        step: '02',
                        text: 'When prompted, allow "Install unknown apps" in your browser or Files settings.',
                      },
                      {
                        step: '03',
                        text: 'Open Pi Phone, add your SIP account (or skip), and optionally set it as Default Dialer.',
                      },
                    ].map((s) => (
                      <li key={s.step} className="flex items-start gap-3">
                        <span className="font-jetbrains text-xs font-bold text-cyan-400 pt-0.5 shrink-0">{s.step}.</span>
                        <span className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{s.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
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
              Frequently Asked Questions
            </span>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
              Common questions about Pi Phone
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`rounded-2xl overflow-hidden ${glassCard}`}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm sm:text-base font-semibold ${headingText}`}>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${mutedText} ${
                        isOpen ? 'rotate-180 text-cyan-400' : ''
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
                <PiPhoneIconSvg size={32} className="rounded-lg" />
                <span className={`text-lg font-bold ${headingText}`}>{piPhoneData.title || 'Pi Phone'}</span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed max-w-sm ${mutedText}`}>
                Hybrid SIM &amp; SIP VoIP Smart Dialer for Android. Built for unified Dual-SIM calling, encrypted RFC
                3261 SIP accounts, Opus HD audio, and live balance tracking.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className={`text-xs font-jetbrains font-semibold uppercase tracking-wider ${headingText}`}>
                Developer &amp; Support
              </h4>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://www.facebook.com/robiul.scale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${subtleSurface} ${mutedText} hover:text-cyan-400`}
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://wa.me/8801862278763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${subtleSurface} ${mutedText} hover:text-emerald-400`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://t.me/robiulscale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${subtleSurface} ${mutedText} hover:text-cyan-400`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>
                <button
                  onClick={onBackToPortfolio}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${subtleSurface} ${mutedText} hover:text-cyan-400`}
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
                  className={`hover:text-cyan-400 transition-colors cursor-pointer ${mutedText}`}
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setLegalModal('terms')}
                  className={`hover:text-cyan-400 transition-colors cursor-pointer ${mutedText}`}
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
            <span>© {new Date().getFullYear()} Pi Phone by Robiul Islam. All rights reserved.</span>
            <span className="font-jetbrains">v{piPhoneData.version || '1.0'} · Android 7.0+</span>
          </div>
        </div>
      </footer>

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
                className={`p-1.5 rounded-lg cursor-pointer ${mutedText} hover:text-cyan-400`}
                aria-label="Close modal"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className={`text-sm leading-relaxed space-y-3 ${mutedText}`}>
                <p>
                  Pi Phone processes all Dual-SIM calls, SIP VoIP registrations, call recordings, and contact lookups
                  directly on your Android device.
                </p>
                <p>
                  Your SIP passwords, TURN credentials, and Balance Portal logins are encrypted locally using Android
                  Keystore hardware-backed keys, with <code>android:allowBackup=&quot;false&quot;</code> enforced. Pi
                  Phone never uploads your credentials or call recordings to third-party servers.
                </p>
                <p>
                  Runtime permissions (Phone, Contacts, Microphone, Camera) are requested strictly when you use the
                  corresponding calling feature.
                </p>
              </div>
            ) : (
              <div className={`text-sm leading-relaxed space-y-3 ${mutedText}`}>
                <p>
                  Pi Phone is provided for lawful personal and business telecommunications over native cellular networks
                  and user-configured RFC 3261 SIP providers.
                </p>
                <p>
                  You are responsible for compliance with local call recording consent laws and the terms of service of
                  your mobile carrier or VoIP provider (such as AmarIP, Twilio, or private Asterisk/FreePBX instances).
                </p>
              </div>
            )}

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
