import React, { useState, useEffect, useRef } from 'react';
import {
  Moon,
  Sun,
  Play,
  Mail,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  ExternalLink,
  Menu as MenuIcon,
  X as CloseIcon,
  Check,
  Quote,
  Send,
  MessageCircle,
  Settings as SettingsIcon,
  Globe,
  Eye,
} from 'lucide-react';
import {
  IMAGES as DEFAULT_IMAGES,
  THEME_COLORS as DEFAULT_THEME_COLORS,
  ROBIUL_DATA as DEFAULT_ROBIUL_DATA,
  CONTACTS as DEFAULT_CONTACTS,
  SOCIAL_CONNECTS as DEFAULT_SOCIAL_CONNECTS,
  PI_PHONE_DATA as DEFAULT_PI_PHONE,
  SETTINGS_DATA as DEFAULT_SETTINGS,
} from './constants';
import { translations as DEFAULT_TRANSLATIONS } from './translations';
import {
  AdminLogin,
  AdminDashboard,
  LANGUAGES,
  saveSiteContentToFirestore,
} from './components/AdminPanel';
import { PiPhonePage, type PiPhoneImageItem } from './components/PiPhonePage';
import {
  auth,
  db,
  ADMIN_EMAIL,
  SITE_CONTENT_COLLECTION,
  SITE_CONTENT_DOC_ID,
  PI_PHONE_IMAGES_COLLECTION,
  SITE_STATS_COLLECTION,
  SITE_STATS_DOC_ID,
  recordPageVisit,
  type VisitorStats,
  OperationType,
  handleFirestoreError,
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  where,
  limit,
  onAuthStateChanged,
} from './firebase';

const getDefaultSiteData = () => ({
  translations: DEFAULT_TRANSLATIONS,
  constants: {
    IMAGES: DEFAULT_IMAGES,
    THEME_COLORS: DEFAULT_THEME_COLORS,
    ROBIUL_DATA: DEFAULT_ROBIUL_DATA,
    CONTACTS: DEFAULT_CONTACTS,
    SOCIAL_CONNECTS: DEFAULT_SOCIAL_CONNECTS,
    PI_PHONE: DEFAULT_PI_PHONE,
    SETTINGS: DEFAULT_SETTINGS,
  },
});

const mergeWithDefaults = (remote: any) => {
  const defaults = getDefaultSiteData();
  if (!remote) return defaults;
  return {
    translations: {
      en: {
        ...defaults.translations.en,
        ...(remote.translations?.en || {}),
        nav: { ...defaults.translations.en.nav, ...(remote.translations?.en?.nav || {}) },
        hero: { ...defaults.translations.en.hero, ...(remote.translations?.en?.hero || {}) },
        about: { ...defaults.translations.en.about, ...(remote.translations?.en?.about || {}) },
        gallery: { ...defaults.translations.en.gallery, ...(remote.translations?.en?.gallery || {}) },
        connect: { ...defaults.translations.en.connect, ...(remote.translations?.en?.connect || {}) },
        contact: { ...defaults.translations.en.contact, ...(remote.translations?.en?.contact || {}) },
        footer: { ...defaults.translations.en.footer, ...(remote.translations?.en?.footer || {}) },
        menu: { ...defaults.translations.en.menu, ...(remote.translations?.en?.menu || {}) },
      },
      bn: {
        ...defaults.translations.bn,
        ...(remote.translations?.bn || {}),
        nav: { ...defaults.translations.bn.nav, ...(remote.translations?.bn?.nav || {}) },
        hero: { ...defaults.translations.bn.hero, ...(remote.translations?.bn?.hero || {}) },
        about: { ...defaults.translations.bn.about, ...(remote.translations?.bn?.about || {}) },
        gallery: { ...defaults.translations.bn.gallery, ...(remote.translations?.bn?.gallery || {}) },
        connect: { ...defaults.translations.bn.connect, ...(remote.translations?.bn?.connect || {}) },
        contact: { ...defaults.translations.bn.contact, ...(remote.translations?.bn?.contact || {}) },
        footer: { ...defaults.translations.bn.footer, ...(remote.translations?.bn?.footer || {}) },
        menu: { ...defaults.translations.bn.menu, ...(remote.translations?.bn?.menu || {}) },
      },
    },
    constants: {
      IMAGES: { ...defaults.constants.IMAGES, ...(remote.constants?.IMAGES || {}) },
      THEME_COLORS: remote.constants?.THEME_COLORS || defaults.constants.THEME_COLORS,
      ROBIUL_DATA: { ...defaults.constants.ROBIUL_DATA, ...(remote.constants?.ROBIUL_DATA || {}) },
      SOCIAL_CONNECTS: remote.constants?.SOCIAL_CONNECTS || defaults.constants.SOCIAL_CONNECTS,
      CONTACTS: remote.constants?.CONTACTS || defaults.constants.CONTACTS,
      PI_PHONE: { ...defaults.constants.PI_PHONE, ...(remote.constants?.PI_PHONE || {}) },
      SETTINGS: { ...defaults.constants.SETTINGS, ...(remote.constants?.SETTINGS || {}) },
    },
  };
};

const App: React.FC = () => {
  const [siteData, setSiteData] = useState<any>(() => getDefaultSiteData());
  const [piPhoneImages, setPiPhoneImages] = useState<PiPhoneImageItem[]>([]);
  const [currentPage, setCurrentPage] = useState<'portfolio' | 'pi-phone'>(() => {
    if (typeof window === 'undefined') return 'portfolio';
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return path === '/pi-phone' || path === '/pi-phone/' || hash === '#pi-phone'
      ? 'pi-phone'
      : 'portfolio';
  });
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1' || window.location.hash.toLowerCase() === '#admin';
  });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const adminTapRef = useRef<{ count: number; timer: ReturnType<typeof setTimeout> | null }>({
    count: 0,
    timer: null,
  });

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeColor, setActiveColor] = useState(DEFAULT_THEME_COLORS[1].color);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visitorStats, setVisitorStats] = useState<VisitorStats>({
    totalVisits: 0,
    portfolioVisits: 0,
    piPhoneVisits: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const siteDataRef = useRef(siteData);
  useEffect(() => {
    siteDataRef.current = siteData;
  }, [siteData]);

  // Real-time Firestore listener for live site content updates
  useEffect(() => {
    const docPath = `${SITE_CONTENT_COLLECTION}/${SITE_CONTENT_DOC_ID}`;
    const docRef = doc(db, SITE_CONTENT_COLLECTION, SITE_CONTENT_DOC_ID);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setSiteData(mergeWithDefaults(snapshot.data()));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, docPath);
      }
    );

    return () => unsubscribe();
  }, []);

  // Real-time Firestore listener for unlimited Pi Phone screenshots/pictures
  useEffect(() => {
    const q = query(
      collection(db, PI_PHONE_IMAGES_COLLECTION),
      where('isPublished', '==', true),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: PiPhoneImageItem[] = snapshot.docs
          .map((d) => {
            const raw = d.data() as any;
            return {
              id: d.id,
              url: String(raw.url ?? ''),
              caption: String(raw.caption ?? ''),
              order: Number(raw.order ?? 0),
              isPublished: raw.isPublished !== false,
            };
          })
          .filter((item) => Boolean(item.url))
          .sort((a, b) => a.order - b.order);
        setPiPhoneImages(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, PI_PHONE_IMAGES_COLLECTION);
      }
    );

    return () => unsubscribe();
  }, []);

  // Real-time Firestore listener for live website visitor count
  useEffect(() => {
    const statsPath = `${SITE_STATS_COLLECTION}/${SITE_STATS_DOC_ID}`;
    const statsRef = doc(db, SITE_STATS_COLLECTION, SITE_STATS_DOC_ID);

    const unsubscribe = onSnapshot(
      statsRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const d = snapshot.data() as any;
          setVisitorStats({
            totalVisits: Number(d.totalVisits ?? 0),
            portfolioVisits: Number(d.portfolioVisits ?? 0),
            piPhoneVisits: Number(d.piPhoneVisits ?? 0),
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, statsPath);
      }
    );

    return () => unsubscribe();
  }, []);

  // Record a unique session visit when viewing Portfolio or Pi Phone
  useEffect(() => {
    recordPageVisit(currentPage).catch((err) => {
      console.warn('Visitor count update skipped:', err);
    });
  }, [currentPage]);

  // Track Firebase Auth state & auto-seed Firestore on first admin sign-in if empty
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsAdminLoggedIn(false);
        return;
      }

      let authorized = Boolean(user.emailVerified && user.email === ADMIN_EMAIL);
      if (!authorized) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', user.uid));
          authorized = adminSnap.exists();
        } catch {
          authorized = false;
        }
      }

      setIsAdminLoggedIn(authorized);

      if (authorized) {
        try {
          const contentRef = doc(db, SITE_CONTENT_COLLECTION, SITE_CONTENT_DOC_ID);
          const contentSnap = await getDoc(contentRef);
          if (!contentSnap.exists()) {
            await saveSiteContentToFirestore(siteDataRef.current);
          }
        } catch (err) {
          console.error('Initial Firestore seed check failed:', err);
        }
      }
    });

    return () => unsubAuth();
  }, []);

  const t = siteData.translations[language] || siteData.translations.en;
  const ROBIUL_DATA = siteData.constants.ROBIUL_DATA || DEFAULT_ROBIUL_DATA;
  const PI_PHONE = siteData.constants.PI_PHONE || DEFAULT_PI_PHONE;
  const SETTINGS = siteData.constants.SETTINGS || DEFAULT_SETTINGS;
  const SOCIAL_CONNECTS = siteData.constants.SOCIAL_CONNECTS || [];
  const GALLERY_IMAGES = siteData.constants.IMAGES?.gallery || [];

  // Determine audio source
  const rawAudio = siteData?.constants?.IMAGES?.audio;
  const audioSrc =
    !rawAudio || rawAudio === '/audio.mp3'
      ? '/audio.mp3'
      : rawAudio.includes('docs.google.com') || rawAudio.includes('drive.google.com')
      ? `/api/audio?url=${encodeURIComponent(rawAudio)}`
      : rawAudio;

  useEffect(() => {
    if (isMenuOpen || isSettingsOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, isSettingsOpen]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const timer = setTimeout(() => setShowGreeting(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', activeColor);
  }, [activeColor]);

  // Sync URL navigation & page title (supports /pi-phone direct route & Vercel SPA fallback)
  useEffect(() => {
    const syncFromUrl = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/pi-phone' || path === '/pi-phone/' || hash === '#pi-phone') {
        setCurrentPage('pi-phone');
      } else {
        setCurrentPage('portfolio');
      }
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1' || hash === '#admin') {
        setIsAdminMode(true);
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    if (currentPage === 'pi-phone') {
      document.title = 'Pi Phone — Hybrid SIM & SIP VoIP Smart Dialer';
    } else {
      document.title = 'Robiul Islam | Portfolio';
    }
  }, [currentPage]);

  // Active Section Tracking on Scroll (Home Portfolio View Only)
  useEffect(() => {
    if (currentPage !== 'portfolio') return;

    const handleScroll = () => {
      const sections = ['home', 'about', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const toggleTheme = () => setIsDarkMode((d) => !d);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((e) => {
            console.error('Audio playback error:', e);
            setIsPlaying(false);
          });
      }
    }
  };

  const openPiPhonePage = () => {
    setCurrentPage('pi-phone');
    setIsMenuOpen(false);
    setIsSettingsOpen(false);
    if (typeof window !== 'undefined' && window.location.pathname.toLowerCase() !== '/pi-phone') {
      window.history.pushState({}, '', '/pi-phone');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (id === 'pi-phone') {
      openPiPhonePage();
      return;
    }

    setIsMenuOpen(false);

    if (currentPage !== 'portfolio') {
      setCurrentPage('portfolio');
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
      setActiveSection(id);
      setTimeout(() => {
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 60);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(id);
  };

  const renderSocialIcon = (platform: string) => {
    switch (platform) {
      case 'Facebook':
        return <Facebook className="w-4 h-4" />;
      case 'Instagram':
        return <Instagram className="w-4 h-4" />;
      case 'X':
        return <Twitter className="w-4 h-4" />;
      case 'LinkedIn':
        return <Linkedin className="w-4 h-4" />;
      case 'GitHub':
        return <Github className="w-4 h-4" />;
      case 'Email':
        return <Mail className="w-4 h-4" />;
      default:
        return <Send className="w-4 h-4" />;
    }
  };

  const handleAdminSave = React.useCallback((data: any) => {
    setSiteData(data);
  }, []);

  const triggerAdmin = () => {
    const tap = adminTapRef.current;
    if (tap.timer) clearTimeout(tap.timer);
    tap.count += 1;
    if (tap.count >= 5) {
      tap.count = 0;
      tap.timer = null;
      setIsAdminMode(true);
      return;
    }
    tap.timer = setTimeout(() => {
      tap.count = 0;
      tap.timer = null;
    }, 2500);
  };

  const navItems = [
    { id: 'home', label: t.nav?.home || 'Home' },
    { id: 'about', label: t.nav?.about || 'About' },
    { id: 'pi-phone', label: t.nav?.piPhone || 'Pi Phone' },
    { id: 'gallery', label: t.nav?.gallery || 'Gallery' },
    { id: 'contact', label: t.nav?.contact || 'Contact' },
  ];

  const adminModals = (
    <>
      {isAdminMode && !isAdminLoggedIn && (
        <AdminLogin
          onLogin={() => setIsAdminLoggedIn(true)}
          onClose={() => setIsAdminMode(false)}
          isDarkMode={isDarkMode}
        />
      )}

      {isAdminMode && isAdminLoggedIn && (
        <AdminDashboard
          siteData={siteData}
          piPhoneImages={piPhoneImages}
          visitorStats={visitorStats}
          onSave={handleAdminSave}
          onClose={() => setIsAdminMode(false)}
          isDarkMode={isDarkMode}
          setIsAdminLoggedIn={setIsAdminLoggedIn}
          setIsAdminMode={setIsAdminMode}
        />
      )}
    </>
  );

  const globalMenuOverlay = (
    <div
      className={`fixed inset-0 z-[100] transition-all duration-700 overflow-y-auto ${
        isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`fixed inset-0 ${
          isDarkMode ? 'bg-black/95' : 'bg-white/95'
        } backdrop-blur-xl transition-opacity duration-700 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      <button
        onClick={() => setIsMenuOpen(false)}
        className={`fixed top-8 right-8 p-4 ${
          isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-400 hover:text-slate-900'
        } transition-all z-[110] hover:rotate-90 cursor-pointer`}
        aria-label="Close Menu"
      >
        <CloseIcon className="w-7 h-7" />
      </button>

      <div
        className={`relative min-h-full flex flex-col items-center justify-center p-10 transition-all duration-700 transform ${
          isMenuOpen ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'
        }`}
      >
        <div className="flex flex-col items-center gap-4 mb-8">
          {navItems.map((item, index) => {
            const isItemActive =
              item.id === 'pi-phone'
                ? currentPage === 'pi-phone'
                : currentPage === 'portfolio' && activeSection === item.id;

            return (
              <div key={item.id} className="relative group overflow-hidden">
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`menu-text-animated text-3xl md:text-5xl font-serif-elegant transition-all duration-500 transform cursor-pointer ${
                    isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    color: isItemActive
                      ? isDarkMode
                        ? 'white'
                        : '#0f172a'
                      : isDarkMode
                      ? 'rgba(255,255,255,0.3)'
                      : 'rgba(15,23,42,0.3)',
                  }}
                >
                  {item.label}
                </button>
                {isItemActive && (
                  <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full primary-bg shadow-[0_0_15px_rgba(34,197,94,0.6)]"></div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className={`mt-8 flex flex-col items-center gap-1 transition-all duration-700 delay-300 transform ${
            isMenuOpen ? 'translate-y-0 opacity-30 hover:opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <span className={`text-[9px] uppercase tracking-widest ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
            Robiul Islam Portfolio
          </span>
        </div>
      </div>
    </div>
  );

  if (currentPage === 'pi-phone') {
    return (
      <>
        {adminModals}
        {globalMenuOverlay}
        <PiPhonePage
          piPhoneData={PI_PHONE}
          piPhoneImages={piPhoneImages}
          totalVisits={visitorStats.totalVisits}
          showVisitorCount={SETTINGS.showVisitorCount !== false}
          onBackToPortfolio={() => scrollToSection('home')}
          onOpenGlobalMenu={() => setIsMenuOpen(true)}
        />
      </>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDarkMode ? 'bg-[#0a0c10] text-slate-100' : 'bg-slate-50 text-slate-900'
      } selection:bg-primary-color/30 text-xs md:text-sm animate-in fade-in duration-1000 hero-gradient`}
      style={{ '--primary-color': activeColor } as React.CSSProperties}
    >
      {adminModals}

      {/* Settings Modal */}
      <div
        className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-500 ${
          isSettingsOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsSettingsOpen(false)}
        ></div>
        <div
          className={`relative w-full max-w-[360px] sm:max-w-[400px] ${
            isDarkMode ? 'bg-[#16181d] border-white/10' : 'bg-white border-black/10'
          } border rounded-[32px] p-6 sm:p-7 shadow-2xl transform transition-all duration-500 max-h-[90vh] overflow-y-auto ${
            isSettingsOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
          }`}
        >
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/5">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg"
                style={{ backgroundColor: activeColor }}
              >
                <SettingsIcon size={18} />
              </div>
              <div>
                <h3
                  className={`text-base font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  } tracking-tight uppercase`}
                >
                  Settings
                </h3>
                <p className={`text-[10px] ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
                  Language &amp; Preferences
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsSettingsOpen(false)}
              className={`p-2 rounded-full ${
                isDarkMode
                  ? 'text-white/40 hover:text-white hover:bg-white/10'
                  : 'text-slate-400 hover:text-slate-900 hover:bg-slate-100'
              } transition-all cursor-pointer`}
              title="Close"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {/* Language Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[11px] font-bold ${
                    isDarkMode ? 'text-white/40' : 'text-slate-400'
                  } uppercase tracking-[0.2em] flex items-center gap-1.5`}
                >
                  <Globe size={13} className="primary-text" />
                  {t.menu?.language || 'Language'}
                </span>
                <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full primary-bg/20 primary-text">
                  {LANGUAGES.find((l) => l.code === language)?.label || 'English'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {LANGUAGES.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code as 'en' | 'bn')}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all duration-200 flex items-center justify-between gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'text-white shadow-md font-bold'
                          : isDarkMode
                          ? 'bg-[#22252b] text-white/70 border-white/5 hover:text-white hover:bg-[#2a2e36]'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:text-slate-900 hover:bg-slate-200'
                      }`}
                      style={isSelected ? { backgroundColor: activeColor, borderColor: activeColor } : {}}
                    >
                      <span className="truncate">{lang.label}</span>
                      {isSelected && <Check size={13} className="shrink-0 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Theme Toggle */}
            <div
              className={`${
                isDarkMode ? 'bg-[#22252b] border-white/5' : 'bg-slate-100 border-black/5'
              } rounded-2xl p-4 flex items-center justify-between border`}
            >
              <div className="flex flex-col">
                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {t.menu?.mode || 'Theme'}
                </span>
                <span className={`text-[11px] ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>
                  {isDarkMode ? t.menu?.dark || 'Dark' : t.menu?.light || 'Light'} Mode
                </span>
              </div>
              <button
                onClick={toggleTheme}
                className={`w-10 h-10 rounded-xl ${
                  isDarkMode
                    ? 'bg-white/10 text-white hover:bg-white/20'
                    : 'bg-white text-slate-800 hover:bg-slate-200 shadow-sm'
                } flex items-center justify-center transition-all cursor-pointer`}
                title="Toggle Theme"
              >
                {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
              </button>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <span
                className={`text-[11px] font-bold ${
                  isDarkMode ? 'text-white/40' : 'text-slate-400'
                } uppercase tracking-[0.2em]`}
              >
                {t.menu?.color || 'Accent Color'}
              </span>
              <div className="flex flex-wrap gap-3">
                {siteData?.constants?.THEME_COLORS?.map((theme: any) => (
                  <button
                    key={theme.name}
                    onClick={() => setActiveColor(theme.color)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center relative transition-transform hover:scale-110 shadow-lg cursor-pointer ${
                      activeColor === theme.color ? 'ring-2 ring-offset-2 ring-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: theme.color }}
                    title={theme.name}
                  >
                    {activeColor === theme.color && <Check className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Top Floating iPhone Glass Rounded Menu Bar */}
      <header className="fixed top-1.5 sm:top-2 md:top-2.5 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 flex justify-center pointer-events-none transition-all duration-500">
        <div
          className={`w-full max-w-5xl h-14 md:h-16 px-5 sm:px-7 md:px-8 rounded-2xl md:rounded-full ios-glass-nav border flex items-center justify-between pointer-events-auto transition-all duration-500 ${
            isDarkMode
              ? 'bg-[#0a0c10]/60 border-white/[0.12] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)]'
              : 'bg-white/60 border-white/80 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)]'
          }`}
        >
          {/* Brand Logo (Clean Robiul.) */}
          <div
            className="flex items-center cursor-pointer group select-none"
            onClick={() => {
              scrollToSection('home');
              triggerAdmin();
            }}
          >
            <span
              className={`text-xl md:text-2xl font-bold font-playfair tracking-tight transition-transform duration-300 group-hover:scale-105 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Robiul<span className="primary-text group-hover:animate-pulse">.</span>
            </span>
          </div>

          {/* Desktop Horizontal Menu Links (Plain Text Only, No Logos) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => {
              const isActive =
                item.id === 'pi-phone'
                  ? currentPage === 'pi-phone'
                  : currentPage === 'portfolio' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`menu-text-animated relative py-2 px-1 text-sm font-semibold tracking-wide cursor-pointer transition-colors duration-200 group flex items-center whitespace-nowrap ${
                    isActive
                      ? 'primary-text font-bold'
                      : isDarkMode
                      ? 'text-white/75 hover:text-white hover:primary-text'
                      : 'text-slate-700 hover:text-slate-950 hover:primary-text'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full primary-bg transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={toggleAudio}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isPlaying
                  ? 'primary-bg text-white shadow-md'
                  : isDarkMode
                  ? 'bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10'
                  : 'bg-black/5 border border-black/10 text-slate-700 hover:text-slate-900 hover:bg-black/10'
              }`}
              title={isPlaying ? 'Pause Audio' : 'Play Audio'}
            >
              {isPlaying ? (
                <div className="flex gap-0.5 items-end h-3">
                  {[0.1, 0.4, 0.2].map((delay, i) => (
                    <div
                      key={i}
                      className="w-0.5 bg-white rounded-full animate-sound-wave"
                      style={{ animationDelay: `${delay}s`, opacity: 0.95 }}
                    />
                  ))}
                </div>
              ) : (
                <Play size={15} className="ml-0.5" />
              )}
            </button>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isDarkMode
                  ? 'bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10'
                  : 'bg-black/5 border border-black/10 text-slate-700 hover:text-slate-900 hover:bg-black/10'
              }`}
              title="Settings"
            >
              <SettingsIcon size={16} className="hover:rotate-90 transition-transform duration-500" />
            </button>

            {/* 3-Line Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                isDarkMode ? 'text-white hover:bg-white/10' : 'text-slate-900 hover:bg-black/5'
              }`}
              title="Open Menu"
              aria-label="Open Menu"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Preloaded Background Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        loop
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={(e) => {
          console.error('Audio playback error:', e);
          setIsPlaying(false);
        }}
      />

      {/* Full-Screen Centered 3-Menu Overlay (Plain Text Only, No Logos) */}
      {globalMenuOverlay}

      <main className="max-w-5xl mx-auto px-6">
        {/* HERO SECTION */}
        <section
          id="home"
          className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 pt-20 md:pt-40 pb-12 relative"
        >
          <div className="relative w-48 h-48 md:w-[340px] md:h-[340px] group">
            {/* Greeting Bubble */}
            <div
              className={`absolute -top-6 right-0 px-5 py-2.5 rounded-2xl rounded-bl-none shadow-2xl transition-all duration-700 ease-out z-20 border ${
                isDarkMode ? 'bg-[#16181d] border-white/10' : 'bg-white border-slate-200'
              } animate-float-greeting ${
                showGreeting ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
              }`}
              style={{ animationDelay: '0.5s' }}
            >
              <span className="text-lg font-[900] primary-text tracking-widest drop-shadow-xl">
                {SETTINGS.greetingBubble || 'السلام عليكم'}
              </span>
            </div>

            {/* Profile Image */}
            <div
              className={`w-full h-full rounded-full overflow-hidden border ${
                isDarkMode ? 'border-white/10' : 'border-slate-200'
              } relative z-10`}
            >
              <div className="profile-halo-container">
                <div
                  className="profile-halo-gradient"
                  style={{ '--primary-color': activeColor } as React.CSSProperties}
                ></div>
              </div>
              {siteData.constants.IMAGES.profile && (
                <img
                  src={siteData.constants.IMAGES.profile}
                  alt="Robiul Islam"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
              )}
            </div>

            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-500/5 via-purple-500/5 to-green-500/5 blur-xl -z-10 animate-pulse"></div>
          </div>

          <div className="flex-1 space-y-3 md:space-y-5 text-center md:text-left">
            <div
              className="inline-block px-4 py-1.5 rounded-full primary-bg border primary-border shadow-lg transition-all active:scale-95 bold-hover cursor-pointer"
              style={{ boxShadow: `0 8px 24px -6px ${activeColor}70` }}
            >
              <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] font-playfair">
                {t.hero.greeting}
              </span>
            </div>

            <h1 className={`text-4xl md:text-7xl font-playfair leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              <span className="font-bold">{t.hero.name}</span> <br className="hidden md:block" />
              <span className="font-light">{t.hero.surname}</span>
            </h1>

            <div
              className={`text-sm md:text-base max-w-xl md:max-w-2xl leading-relaxed ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              } space-y-3`}
            >
              {(t.hero.description || '').split('\n\n').map((paragraph: string, idx: number) => {
                const isMotto = paragraph.includes('•') || paragraph.includes('·');
                if (isMotto) {
                  return (
                    <div key={idx} className="pt-1 flex items-center justify-center md:justify-start">
                      <span
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full primary-bg/10 primary-text font-semibold text-xs md:text-sm tracking-wide border primary-border/30 shadow-sm transition-all active:scale-95 bold-hover cursor-pointer"
                        style={{ boxShadow: `0 4px 18px -4px ${activeColor}40` }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full primary-bg animate-pulse"></span>
                        <span>{paragraph}</span>
                      </span>
                    </div>
                  );
                }
                return (
                  <p key={idx} className="font-light leading-relaxed whitespace-pre-line">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-1">
              <button
                onClick={() => scrollToSection('contact')}
                className="primary-bg text-white px-5 py-2.5 md:px-7 md:py-3 rounded-full font-black shadow-xl transition-all active:scale-95 bold-hover text-xs md:text-sm inline-flex items-center gap-2.5 group cursor-pointer"
                style={{ boxShadow: `0 10px 30px -8px ${activeColor}80` }}
              >
                {siteData?.constants?.IMAGES?.profile ? (
                  <img
                    src={siteData.constants.IMAGES.profile}
                    alt="Robiul"
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 md:w-6 md:h-6 rounded-full object-cover border border-white/50 group-hover:scale-105 transition-transform shrink-0"
                  />
                ) : (
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] shrink-0">
                    RI
                  </div>
                )}
                <span>{t.hero.sayHello}</span>
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`px-6 py-2.5 md:px-8 md:py-3 rounded-full border font-bold transition-all active:scale-95 bold-hover text-xs md:text-sm cursor-pointer ${
                  isDarkMode ? 'border-white/20 hover:bg-white/5' : 'border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.hero.aboutMe}
              </button>
            </div>
          </div>
        </section>

        {/* QUOTES SECTION */}
        <section className="pb-12 pt-12 grid md:grid-cols-3 gap-4">
          {t.quotes.map((quote: any, i: number) => (
            <div
              key={i}
              className={`p-6 rounded-[28px] border transition-all duration-500 group transform hover:-translate-y-1 ${
                isDarkMode
                  ? 'bg-[#121418] border-white/5 hover:border-white/10'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="mb-3 opacity-30 group-hover:opacity-100 group-hover:primary-text transition-all">
                <Quote className="w-5 h-5" />
              </div>
              <p
                className={`text-sm md:text-base font-playfair italic mb-4 leading-relaxed group-hover:primary-text transition-colors ${
                  isDarkMode ? '' : 'text-slate-700'
                }`}
              >
                &quot;{quote.text}&quot;
              </p>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">— {quote.author}</p>
            </div>
          ))}
        </section>

        {/* WHO AM I? SECTION (Live-Editable via ROBIUL_DATA) */}
        <section id="about" className="py-20 scroll-mt-20">
          <div className="flex items-center justify-center gap-6 mb-12">
            <div
              className={`h-[1px] flex-1 bg-gradient-to-r from-transparent ${
                isDarkMode ? 'to-white/20' : 'to-slate-300'
              }`}
            ></div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-center">{t.about.title}</h2>
            <div
              className={`h-[1px] flex-1 bg-gradient-to-l from-transparent ${
                isDarkMode ? 'to-white/20' : 'to-slate-300'
              }`}
            ></div>
          </div>

          <div
            className={`max-w-3xl mx-auto rounded-[16px] overflow-hidden border group/terminal transition-all duration-500 ${
              isDarkMode
                ? 'bg-[#1a1b1e] border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                : 'bg-slate-100 border-slate-200 shadow-xl'
            }`}
          >
            <div
              className={`px-5 py-3 flex items-center justify-between border-b ${
                isDarkMode ? 'bg-[#2d2e32] border-white/5' : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              </div>
              <div
                className={`text-[10px] font-mono flex items-center gap-2 tracking-wider ${
                  isDarkMode ? 'text-white/40' : 'text-slate-500'
                }`}
              >
                <span>&gt;_ {t.about.terminalHeader}</span>
              </div>
              <div className="w-8"></div>
            </div>

            <div
              className={`p-6 sm:p-8 md:p-10 font-mono text-xs sm:text-sm md:text-base leading-relaxed overflow-x-auto transition-all duration-300 group-hover/terminal:font-medium ${
                isDarkMode ? 'bg-[#121316] text-slate-300' : 'bg-[#fafafa] text-slate-800'
              }`}
            >
              <div className="flex">
                <p>
                  <span className="text-[#c678dd] font-semibold">const</span>{' '}
                  <span className="text-[#e5c07b] font-semibold">robiul</span> = &#123;
                </p>
              </div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">name</span>: <span className="text-[#98c379]">&quot;{ROBIUL_DATA.name}&quot;</span>,
                </p>
              </div>
              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">title</span>: <span className="text-[#98c379]">&quot;{ROBIUL_DATA.title}&quot;</span>,
                </p>
              </div>
              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">education</span>: <span className="text-[#98c379]">&quot;{ROBIUL_DATA.education}&quot;</span>,
                </p>
              </div>

              <div className="h-3 md:h-4"></div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">skills</span>: [
                </p>
              </div>
              {(ROBIUL_DATA.skills || []).map((skill: string, idx: number) => (
                <div key={idx} className="flex mt-1">
                  <p className="pl-12 md:pl-16">
                    <span className="text-[#98c379]">&quot;{skill}&quot;</span>
                    {idx < (ROBIUL_DATA.skills?.length || 0) - 1 ? ',' : ''}
                  </p>
                </div>
              ))}
              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">],</p>
              </div>

              <div className="h-3 md:h-4"></div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">learning</span>: [
                </p>
              </div>
              {(ROBIUL_DATA.learning || []).map((item: string, idx: number) => (
                <div key={idx} className="flex mt-1">
                  <p className="pl-12 md:pl-16">
                    <span className="text-[#98c379]">&quot;{item}&quot;</span>
                    {idx < (ROBIUL_DATA.learning?.length || 0) - 1 ? ',' : ''}
                  </p>
                </div>
              ))}
              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">],</p>
              </div>

              <div className="h-3 md:h-4"></div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">values</span>: [
                </p>
              </div>
              {(ROBIUL_DATA.values || []).map((val: string, idx: number) => (
                <div key={idx} className="flex mt-1">
                  <p className="pl-12 md:pl-16">
                    <span className="text-[#98c379]">&quot;{val}&quot;</span>
                    {idx < (ROBIUL_DATA.values?.length || 0) - 1 ? ',' : ''}
                  </p>
                </div>
              ))}
              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">],</p>
              </div>

              <div className="h-3 md:h-4"></div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">mindset</span>: <span className="text-[#98c379]">&quot;{ROBIUL_DATA.mindset}&quot;</span>,
                </p>
              </div>

              <div className="h-3 md:h-4"></div>

              <div className="flex mt-1">
                <p className="pl-6 md:pl-8">
                  <span className="text-[#61afef]">mission</span>: <span className="text-[#98c379]">&quot;{ROBIUL_DATA.mission}&quot;</span>
                </p>
              </div>

              <div className="flex mt-1">
                <p>&#125;;</p>
              </div>
            </div>
          </div>
        </section>


        {/* SOME WORK VIEW SECTION */}
        <section id="gallery" className="py-20 scroll-mt-20">
          <div className="text-center mb-12">
            <h2
              className={`text-4xl md:text-5xl font-playfair font-bold uppercase tracking-widest ${
                isDarkMode ? 'text-white/90' : 'text-slate-800'
              }`}
            >
              {t.gallery.title}
            </h2>
          </div>

          <div className="perspective-container max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-6 px-4 py-6">
            {GALLERY_IMAGES.map((img: string, idx: number) => {
              if (!img) return null;
              let rotation = 0;
              const zIndex = 10;

              if (idx === 0) rotation = 10;
              else if (idx === 1) rotation = -5;
              else if (idx === 2) rotation = 5;
              else rotation = idx % 2 === 0 ? 2 : -2;

              return (
                <div
                  key={idx}
                  className={`gallery-card relative w-full md:w-[280px] max-w-[320px] aspect-square rounded-[20px] overflow-hidden border shadow-xl flex-shrink-0 cursor-pointer ${
                    isDarkMode ? 'border-white/10' : 'border-slate-200'
                  }`}
                  style={{
                    transform: typeof window !== 'undefined' && window.innerWidth > 768 ? `rotateY(${rotation}deg)` : 'none',
                    zIndex: zIndex + idx,
                  }}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`Work ${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-5">
                    <span className="text-[10px] font-bold tracking-widest text-white uppercase">
                      {t.gallery.projectView}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONNECT WITH ME SECTION */}
        <section className="py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-3">{t.connect.title}</h2>
            <p className="text-slate-500 font-medium tracking-wide text-xs">{t.connect.subtitle}</p>
          </div>

          <div className="max-w-3xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SOCIAL_CONNECTS.map((social: any, idx: number) => (
                <div key={`${social.platform}-${idx}`} className="group">
                  <a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-5 rounded-[20px] flex items-center justify-between transition-all group-hover:-translate-y-1 group-hover:shadow-2xl border ${
                      isDarkMode
                        ? 'bg-[#161b22] border-white/5 hover:bg-[#1c2128]'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-color/5 flex items-center justify-center primary-text group-hover:scale-110 transition-transform">
                        {renderSocialIcon(social.platform)}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">{social.platform}</h4>
                        <p className={`text-[10px] group-hover:opacity-100 transition-opacity ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>
                          {social.subtitle ||
                            t.connect.socialSubtitles?.[social.platform?.toLowerCase()] ||
                            social.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-20 group-hover:opacity-100 primary-text transition-colors" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GET IN TOUCH SECTION */}
        <section id="contact" className="py-20 scroll-mt-20">
          <div
            className={`max-w-3xl mx-auto border rounded-[32px] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden group ${
              isDarkMode ? 'bg-[#161b22]/40 border-white/5' : 'bg-white border-slate-200'
            }`}
          >
            <div className="absolute -inset-20 primary-bg opacity-[0.02] blur-[100px] rounded-full group-hover:opacity-[0.04] transition-opacity"></div>

            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-4 relative z-10">{t.contact.title}</h2>
            <p className={`text-sm md:text-base font-medium mb-10 relative z-10 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {t.contact.description}
            </p>

            <div className="relative z-10 flex justify-center">
              <a
                href={SETTINGS.whatsappUrl || 'https://wa.me/8801862278763'}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl border transition-all transform hover:scale-[1.03] hover:shadow-2xl group/btn ${
                  isDarkMode
                    ? 'bg-[#1e252e] border-white/10 hover:bg-[#252d38]'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
                style={{ boxShadow: `0 10px 40px -10px ${activeColor}40` }}
              >
                <div className="p-2.5 bg-[#25D366]/10 rounded-lg group-hover/btn:bg-[#25D366]/20 transition-colors">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <span className="text-base font-bold tracking-wide">{t.contact.button}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-16 text-center px-6">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-3">
          <p
            className="font-mono text-[10px] md:text-xs tracking-widest flex items-center gap-2 cursor-default"
            onClick={triggerAdmin}
          >
            {t.footer.rights.replace('{year}', new Date().getFullYear().toString())}
          </p>
          <p className="text-slate-600 text-[9px] md:text-[10px] flex items-center gap-1">
            {t.footer.madeWith} <span className="text-red-500 animate-pulse">❤️</span>
          </p>
          {SETTINGS.showVisitorCount !== false && visitorStats.totalVisits > 0 && (
            <div
              className={`mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono ${
                isDarkMode
                  ? 'bg-white/5 border-white/10 text-slate-400'
                  : 'bg-white border-slate-200 text-slate-500 shadow-xs'
              }`}
            >
              <Eye className="w-3 h-3 primary-text" />
              <span>{visitorStats.totalVisits.toLocaleString()} Visitors</span>
            </div>
          )}
        </div>
      </footer>

      {/* Floating Volume Indicator */}
      {isPlaying && (
        <div className="fixed bottom-6 left-6 z-50 primary-bg bg-opacity-10 backdrop-blur-xl px-4 py-3 rounded-full border border-primary-color/20 flex items-center gap-3 animate-bounce shadow-2xl">
          <div className="flex gap-1 items-end h-3">
            <div className="w-0.5 primary-bg rounded-full animate-sound-wave" style={{ animationDelay: '0s' }}></div>
            <div className="w-0.5 primary-bg rounded-full animate-sound-wave" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-0.5 primary-bg rounded-full animate-sound-wave" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-0.5 primary-bg rounded-full animate-sound-wave" style={{ animationDelay: '0.3s' }}></div>
          </div>
          <span className="text-xs font-bold text-white uppercase tracking-widest">Quran Recitation</span>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-in fade-in zoom-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 text-white/60 hover:text-white transition-colors cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <CloseIcon className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Work Preview"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default App;
