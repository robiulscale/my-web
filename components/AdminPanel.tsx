import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal as TerminalIcon,
  X as CloseIcon,
  Download,
  Image as ImageIcon,
  Check,
  RefreshCw,
  LogIn,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  ADMIN_EMAIL,
  SITE_CONTENT_COLLECTION,
  SITE_CONTENT_DOC_ID,
  PI_PHONE_IMAGES_COLLECTION,
  type VisitorStats,
  OperationType,
  handleFirestoreError,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  signInWithPopup,
  signOut,
} from '../firebase';
import { PI_PHONE_DATA as DEFAULT_PI_PHONE } from '../constants';
import { parseYouTubeVideoUrl, type PiPhoneImageItem } from './PiPhonePage';

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'bn', label: 'বাংলা' },
];

// Compress uploaded image via canvas so it stays lightweight inside Firestore
const compressImageFile = (file: File, maxWidth = 960, quality = 0.76): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        let compressed = canvas.toDataURL('image/jpeg', quality);
        if (compressed.length > 650000) {
          compressed = canvas.toDataURL('image/jpeg', 0.56);
        }
        resolve(compressed);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
};

// Sanitize & bound payload before writing to Firestore to match firestore.rules
export async function saveSiteContentToFirestore(siteData: any): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('You must be signed in as admin to save changes.');
  }

  const docPath = `${SITE_CONTENT_COLLECTION}/${SITE_CONTENT_DOC_ID}`;
  const docRef = doc(db, SITE_CONTENT_COLLECTION, SITE_CONTENT_DOC_ID);

  try {
    const existingSnap = await getDoc(docRef);
    const existingData = existingSnap.exists() ? existingSnap.data() : null;

    const rawPiPhone = siteData?.constants?.PI_PHONE || {};
    const sanitizedPiPhone = {
      ...DEFAULT_PI_PHONE,
      ...rawPiPhone,
      image: String(rawPiPhone.image ?? '').slice(0, 290000),
      tutorialVideoUrl: String(rawPiPhone.tutorialVideoUrl ?? '').trim().slice(0, 2048),
      tutorialVideoLabel: String(rawPiPhone.tutorialVideoLabel ?? DEFAULT_PI_PHONE.tutorialVideoLabel ?? 'Video Guide').slice(0, 100),
      tutorialVideoTitle: String(rawPiPhone.tutorialVideoTitle ?? DEFAULT_PI_PHONE.tutorialVideoTitle ?? 'How to Download & Use Pi Phone').slice(0, 200),
      tutorialVideoSubtitle: String(rawPiPhone.tutorialVideoSubtitle ?? DEFAULT_PI_PHONE.tutorialVideoSubtitle ?? '').slice(0, 600),
      features: Array.isArray(rawPiPhone.features)
        ? rawPiPhone.features.slice(0, 20).map((f: any) => ({
            title: String(f?.title ?? ''),
            description: String(f?.description ?? ''),
          }))
        : DEFAULT_PI_PHONE.features,
      securityPillars: Array.isArray(rawPiPhone.securityPillars)
        ? rawPiPhone.securityPillars.slice(0, 20).map((p: any) => ({
            title: String(p?.title ?? ''),
            detail: String(p?.detail ?? ''),
          }))
        : DEFAULT_PI_PHONE.securityPillars,
      faqs: Array.isArray(rawPiPhone.faqs)
        ? rawPiPhone.faqs.slice(0, 30).map((item: any) => ({
            q: String(item?.q ?? ''),
            a: String(item?.a ?? ''),
          }))
        : DEFAULT_PI_PHONE.faqs,
      installSteps: Array.isArray(rawPiPhone.installSteps)
        ? rawPiPhone.installSteps.slice(0, 15).map((s: any) => String(s ?? ''))
        : DEFAULT_PI_PHONE.installSteps,
      supportLinks: Array.isArray(rawPiPhone.supportLinks)
        ? rawPiPhone.supportLinks.slice(0, 15).map((l: any) => ({
            platform: String(l?.platform ?? 'Website'),
            label: String(l?.label ?? ''),
            url: String(l?.url ?? ''),
          }))
        : DEFAULT_PI_PHONE.supportLinks,
    };

    const sanitizedConstants = {
      IMAGES: {
        profile: String(siteData?.constants?.IMAGES?.profile ?? '').slice(0, 390000),
        audio: String(siteData?.constants?.IMAGES?.audio ?? '/audio.mp3').slice(0, 2000),
        gallery: Array.isArray(siteData?.constants?.IMAGES?.gallery)
          ? siteData.constants.IMAGES.gallery.slice(0, 24).map((x: any) => String(x ?? ''))
          : [],
      },
      THEME_COLORS: Array.isArray(siteData?.constants?.THEME_COLORS)
        ? siteData.constants.THEME_COLORS.slice(0, 20)
        : [],
      ROBIUL_DATA: {
        ...(siteData?.constants?.ROBIUL_DATA || {}),
        name: String(siteData?.constants?.ROBIUL_DATA?.name ?? 'Md. Robiul Islam').slice(0, 200),
      },
      SOCIAL_CONNECTS: Array.isArray(siteData?.constants?.SOCIAL_CONNECTS)
        ? siteData.constants.SOCIAL_CONNECTS.slice(0, 20)
        : [],
      CONTACTS: Array.isArray(siteData?.constants?.CONTACTS)
        ? siteData.constants.CONTACTS.slice(0, 20)
        : [],
      PI_PHONE: sanitizedPiPhone,
      SETTINGS: siteData?.constants?.SETTINGS || {
        greetingBubble: 'السلام عليكم',
        whatsappUrl: 'https://wa.me/8801862278763',
      },
    };

    const payload = {
      translations: {
        en: siteData?.translations?.en || {},
        bn: siteData?.translations?.bn || {},
      },
      constants: sanitizedConstants,
      updatedBy: user.uid,
      createdAt: existingData?.createdAt ?? serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(docRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function addPiPhoneImagesToFirestore(
  items: { url: string; caption?: string }[],
  startOrder = 0
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in as admin to upload images.');

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item.url) continue;
    const imageId = `img_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 7)}`;
    const docPath = `${PI_PHONE_IMAGES_COLLECTION}/${imageId}`;
    const docRef = doc(db, PI_PHONE_IMAGES_COLLECTION, imageId);
    try {
      await setDoc(docRef, {
        url: String(item.url).slice(0, 740000),
        caption: String(item.caption ?? '').slice(0, 200),
        order: startOrder + i,
        isPublished: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
  }
}

export async function updatePiPhoneImageInFirestore(
  imageId: string,
  updates: { url?: string; caption?: string; order?: number }
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in as admin to update images.');

  const docPath = `${PI_PHONE_IMAGES_COLLECTION}/${imageId}`;
  const docRef = doc(db, PI_PHONE_IMAGES_COLLECTION, imageId);
  try {
    const snap = await getDoc(docRef);
    if (!snap.exists()) return;
    const existingData = snap.data();
    await setDoc(docRef, {
      url: String(updates.url ?? existingData.url ?? '').slice(0, 740000),
      caption: String(updates.caption ?? existingData.caption ?? '').slice(0, 200),
      order: typeof updates.order === 'number' ? updates.order : Number(existingData.order ?? 0),
      isPublished: existingData.isPublished !== false,
      createdBy: existingData.createdBy,
      createdAt: existingData.createdAt,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deletePiPhoneImageFromFirestore(imageId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in as admin to delete images.');

  const docPath = `${PI_PHONE_IMAGES_COLLECTION}/${imageId}`;
  try {
    await deleteDoc(doc(db, PI_PHONE_IMAGES_COLLECTION, imageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export const AdminLogin: React.FC<{
  onLogin: () => void;
  onClose: () => void;
  isDarkMode: boolean;
}> = ({ onLogin, onClose, isDarkMode }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      let isAuthorized = user.emailVerified && user.email === ADMIN_EMAIL;
      if (!isAuthorized) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          isAuthorized = adminDoc.exists();
        } catch {
          isAuthorized = false;
        }
      }

      if (!isAuthorized) {
        await signOut(auth);
        setError(`Access denied for ${user.email || 'this account'}. Please sign in with ${ADMIN_EMAIL}.`);
        return;
      }

      onLogin();
    } catch (err: any) {
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Sign-in popup was closed.');
      } else {
        setError(err?.message || 'Google Sign-In failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[300] ${
        isDarkMode ? 'bg-black/90' : 'bg-slate-900/80'
      } backdrop-blur-md flex items-center justify-center p-4`}
    >
      <div
        className={`${
          isDarkMode ? 'bg-[#1a1d21] border-white/10' : 'bg-white border-slate-200'
        } border rounded-2xl p-8 w-full max-w-md shadow-2xl relative`}
      >
        <button
          onClick={onClose}
          className={`${
            isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-400 hover:text-slate-900'
          } absolute top-4 right-4 transition-colors cursor-pointer`}
          aria-label="Close"
        >
          <CloseIcon size={20} />
        </button>

        <h2
          className={`text-2xl font-bold mb-2 flex items-center gap-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          <TerminalIcon className="text-green-500" /> Admin Access
        </h2>
        <p className={`text-xs mb-6 leading-relaxed ${isDarkMode ? 'text-white/60' : 'text-slate-600'}`}>
          Sign in with your Google account ({ADMIN_EMAIL}) to edit all website sections, Pi Phone details, images,
          and links directly in Firebase Firestore.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 px-4 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogIn size={18} />
          <span>{loading ? 'Signing in with Google...' : 'Continue with Google'}</span>
        </button>
      </div>
    </div>
  );
};

type AdminTab = 'hero' | 'quotes' | 'about' | 'piPhone' | 'gallery' | 'social' | 'theme';

export const AdminDashboard: React.FC<{
  siteData: any;
  piPhoneImages?: PiPhoneImageItem[];
  visitorStats?: VisitorStats;
  onSave: (data: any) => void;
  onClose: () => void;
  isDarkMode: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
  setIsAdminMode: (val: boolean) => void;
}> = ({
  siteData,
  piPhoneImages = [],
  visitorStats = { totalVisits: 0, portfolioVisits: 0, piPhoneVisits: 0 },
  onSave,
  onClose,
  isDarkMode,
  setIsAdminLoggedIn,
  setIsAdminMode,
}) => {
  const [data, setData] = useState<any>(() => JSON.parse(JSON.stringify(siteData)));
  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [autoSync, setAutoSync] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [syncError, setSyncError] = useState('');
  const [uploadingShots, setUploadingShots] = useState(false);
  const [newShotUrl, setNewShotUrl] = useState('');
  const [newShotCaption, setNewShotCaption] = useState('');
  const [apkCheckStatus, setApkCheckStatus] = useState<{
    state: 'idle' | 'checking' | 'ok' | 'error';
    message: string;
  }>({ state: 'idle', message: '' });
  const isInitialMount = useRef(true);

  // Instant preview in parent state
  useEffect(() => {
    onSave(data);
  }, [data, onSave]);

  // Real-time debounced auto-save to Firebase Firestore
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (!autoSync) return;

    setSyncStatus('saving');
    setSyncError('');
    const timer = setTimeout(async () => {
      try {
        await saveSiteContentToFirestore(data);
        setSyncStatus('saved');
      } catch (err: any) {
        setSyncStatus('error');
        setSyncError(err?.message || 'Failed to save to Firebase');
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [data, autoSync]);

  const handleManualSave = async () => {
    setSyncStatus('saving');
    setSyncError('');
    try {
      await saveSiteContentToFirestore(data);
      setSyncStatus('saved');
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(err?.message || 'Failed to save to Firebase');
    }
  };

  const handleDoneAndFlush = async () => {
    if (syncStatus === 'saving') {
      try {
        await saveSiteContentToFirestore(data);
      } catch (err) {
        console.error('Flush on close failed:', err);
      }
    }
    onClose();
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsAdminLoggedIn(false);
      setIsAdminMode(false);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const updateTranslation = (lang: string, section: string, field: string, value: any) => {
    setData((prev: any) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: {
          ...prev.translations[lang],
          [section]: {
            ...prev.translations[lang][section],
            [field]: value,
          },
        },
      },
    }));
  };

  const updateNestedTranslation = (
    lang: string,
    section: string,
    subSection: string,
    field: string,
    value: any
  ) => {
    setData((prev: any) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: {
          ...prev.translations[lang],
          [section]: {
            ...prev.translations[lang][section],
            [subSection]: {
              ...prev.translations[lang][section][subSection],
              [field]: value,
            },
          },
        },
      },
    }));
  };

  const updateList = (path: string[], index: number, field: string | null, value: any) => {
    setData((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev));
      let cur = next;
      for (let i = 0; i < path.length; i++) cur = cur[path[i]];
      if (field) cur[index][field] = value;
      else cur[index] = value;
      return next;
    });
  };

  const addToList = (path: string[], defaultValue: any) => {
    setData((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev));
      let cur = next;
      for (let i = 0; i < path.length; i++) cur = cur[path[i]];
      cur.push(defaultValue);
      return next;
    });
  };

  const removeFromList = (path: string[], index: number) => {
    setData((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev));
      let cur = next;
      for (let i = 0; i < path.length; i++) cur = cur[path[i]];
      cur.splice(index, 1);
      return next;
    });
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    path: string[],
    index?: number,
    field?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await compressImageFile(file);
      if (index !== undefined) {
        updateList(path, index, field || null, base64);
      } else {
        setData((prev: any) => {
          const next = JSON.parse(JSON.stringify(prev));
          let cur = next;
          for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
          cur[path[path.length - 1]] = base64;
          return next;
        });
      }
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(err?.message || 'Image upload failed');
    }
  };

  const handleBulkPiPhoneImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    setUploadingShots(true);
    setSyncStatus('saving');
    setSyncError('');
    try {
      const files = Array.from(fileList) as File[];
      const compressedItems: { url: string; caption: string }[] = [];
      for (const file of files) {
        const base64 = await compressImageFile(file, 1080, 0.78);
        compressedItems.push({ url: base64, caption: '' });
      }
      await addPiPhoneImagesToFirestore(compressedItems, piPhoneImages.length);
      setSyncStatus('saved');
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(err?.message || 'Multi-image upload failed');
    } finally {
      setUploadingShots(false);
      e.target.value = '';
    }
  };

  const handleAddPiPhoneImageUrl = async () => {
    const trimmed = newShotUrl.trim();
    if (!trimmed) return;
    setUploadingShots(true);
    setSyncStatus('saving');
    setSyncError('');
    try {
      await addPiPhoneImagesToFirestore(
        [{ url: trimmed, caption: newShotCaption.trim() }],
        piPhoneImages.length
      );
      setNewShotUrl('');
      setNewShotCaption('');
      setSyncStatus('saved');
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(err?.message || 'Failed to add image URL');
    } finally {
      setUploadingShots(false);
    }
  };

  const handleBulkGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    try {
      const files = Array.from(fileList) as File[];
      const compressed: string[] = [];
      for (const file of files) {
        const base64 = await compressImageFile(file, 880, 0.74);
        compressed.push(base64);
      }
      setData((prev: any) => ({
        ...prev,
        constants: {
          ...prev.constants,
          IMAGES: {
            ...prev.constants.IMAGES,
            gallery: [...(prev.constants.IMAGES.gallery || []), ...compressed].slice(0, 24),
          },
        },
      }));
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(err?.message || 'Bulk gallery upload failed');
    } finally {
      e.target.value = '';
    }
  };

  const downloadConfig = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const inputClass = `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 ${
    isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'
  }`;
  const labelClass = `block text-[10px] font-bold uppercase mb-1 ${
    isDarkMode ? 'text-white/40' : 'text-slate-500'
  }`;

  const piPhone = {
    ...DEFAULT_PI_PHONE,
    ...(data.constants?.PI_PHONE || {}),
  };

  const updatePiPhoneField = (field: string, value: any) => {
    setData((prev: any) => ({
      ...prev,
      constants: {
        ...prev.constants,
        PI_PHONE: {
          ...DEFAULT_PI_PHONE,
          ...(prev.constants?.PI_PHONE || {}),
          [field]: value,
        },
      },
    }));
  };

  const ensurePiPhoneList = (listKey: 'features' | 'securityPillars' | 'faqs' | 'installSteps' | 'supportLinks', defaultList: any[]) => {
    return Array.isArray(data.constants?.PI_PHONE?.[listKey])
      ? data.constants.PI_PHONE[listKey]
      : defaultList;
  };

  const settingsData = data.constants?.SETTINGS || {
    greetingBubble: 'السلام عليكم',
    whatsappUrl: 'https://wa.me/8801862278763',
  };

  const languages = Object.keys(data.translations || { en: {}, bn: {} });

  return (
    <div
      className={`fixed inset-0 z-[300] ${
        isDarkMode ? 'bg-black/95' : 'bg-slate-50/95'
      } backdrop-blur-xl flex flex-col transition-colors duration-300`}
    >
      <header
        className={`border-b p-4 flex flex-wrap items-center justify-between gap-3 ${
          isDarkMode ? 'bg-[#1a1d21] border-white/10' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-center gap-4 flex-wrap">
          <h2
            className={`text-lg font-bold flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            <TerminalIcon className="text-green-500" size={20} /> Firebase Live Editor
          </h2>
          <nav className="flex gap-1 overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'hero', label: 'Hero & Media' },
                { id: 'quotes', label: 'Quotes' },
                { id: 'about', label: 'About' },
                { id: 'piPhone', label: 'Pi Phone' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'social', label: 'Social & Contact' },
                { id: 'theme', label: 'Theme & Nav' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? isDarkMode
                      ? 'bg-white/10 text-white'
                      : 'bg-slate-200 text-slate-900'
                    : isDarkMode
                    ? 'text-white/50 hover:text-white'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <label
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border cursor-pointer ${
              isDarkMode ? 'border-white/10 text-white/70' : 'border-slate-200 text-slate-700'
            }`}
          >
            <input
              type="checkbox"
              checked={autoSync}
              onChange={(e) => setAutoSync(e.target.checked)}
              className="accent-green-500"
            />
            <span>Auto-Sync</span>
          </label>

          {syncStatus === 'saving' && (
            <span className="text-xs text-amber-400 flex items-center gap-1">
              <RefreshCw size={12} className="animate-spin" /> Syncing...
            </span>
          )}
          {syncStatus === 'saved' && (
            <span className="text-xs text-green-500 flex items-center gap-1">
              <Check size={12} /> Saved to Firebase
            </span>
          )}
          {syncStatus === 'error' && (
            <span className="text-xs text-red-500 max-w-[200px] truncate" title={syncError}>
              {syncError || 'Sync failed'}
            </span>
          )}

          <button
            onClick={handleManualSave}
            className="bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer"
          >
            Save Now
          </button>
          <button
            onClick={downloadConfig}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              isDarkMode
                ? 'bg-white/5 text-white/70 border-white/10 hover:text-white'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <Download size={13} /> JSON
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 text-red-500 border border-red-500/20 cursor-pointer"
          >
            <LogOut size={13} /> Logout
          </button>
          <button
            onClick={handleDoneAndFlush}
            className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              isDarkMode ? 'text-white/60 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Done
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Live Visitor Counter Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div
              className={`p-3.5 rounded-xl border ${
                isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <span className={labelClass}>Total Visitors</span>
              <p className={`text-xl font-bold tabular-nums ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {visitorStats.totalVisits.toLocaleString()}
              </p>
            </div>
            <div
              className={`p-3.5 rounded-xl border ${
                isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <span className={labelClass}>Portfolio Visits</span>
              <p className={`text-xl font-bold tabular-nums text-green-500`}>
                {visitorStats.portfolioVisits.toLocaleString()}
              </p>
            </div>
            <div
              className={`p-3.5 rounded-xl border ${
                isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <span className={labelClass}>Pi Phone Visits</span>
              <p className={`text-xl font-bold tabular-nums text-cyan-500`}>
                {visitorStats.piPhoneVisits.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Language Switcher */}
          {(activeTab === 'hero' || activeTab === 'quotes' || activeTab === 'about' || activeTab === 'social' || activeTab === 'theme' || activeTab === 'gallery') && (
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>
                Language:
              </span>
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLang(lang)}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    selectedLang === lang
                      ? 'bg-green-600 border-green-600 text-white'
                      : isDarkMode
                      ? 'bg-white/5 border-white/10 text-white/60'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          )}

          {/* HERO & MEDIA TAB */}
          {activeTab === 'hero' && (
            <div className="space-y-8">
              <section className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  Hero Content ({selectedLang.toUpperCase()})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Badge Greeting</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].hero.greeting}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'greeting', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Speech Bubble Text</label>
                    <input
                      type="text"
                      value={settingsData.greetingBubble || ''}
                      onChange={(e) =>
                        setData((prev: any) => ({
                          ...prev,
                          constants: {
                            ...prev.constants,
                            SETTINGS: { ...settingsData, greetingBubble: e.target.value },
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].hero.name}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'name', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Surname</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].hero.surname}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'surname', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Primary Button Text</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].hero.sayHello}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'sayHello', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Secondary Button Text</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].hero.aboutMe}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'aboutMe', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Hero Description</label>
                    <textarea
                      rows={4}
                      value={data.translations[selectedLang].hero.description}
                      onChange={(e) => updateTranslation(selectedLang, 'hero', 'description', e.target.value)}
                      className={`${inputClass} resize-y`}
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  Profile Photo &amp; Background Audio
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  {data.constants.IMAGES.profile && (
                    <img
                      src={data.constants.IMAGES.profile}
                      alt="Profile preview"
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-full object-cover border border-white/15 shrink-0"
                    />
                  )}
                  <div className="flex-1 w-full space-y-2">
                    <label className={labelClass}>Profile Image URL</label>
                    <input
                      type="text"
                      value={data.constants.IMAGES.profile}
                      onChange={(e) =>
                        setData((prev: any) => ({
                          ...prev,
                          constants: {
                            ...prev.constants,
                            IMAGES: { ...prev.constants.IMAGES, profile: e.target.value },
                          },
                        }))
                      }
                      className={inputClass}
                    />
                    <div className="relative inline-block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, ['constants', 'IMAGES', 'profile'])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold border border-dashed border-green-500/50 text-green-500">
                        Upload New Profile Photo
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Audio URL (Quran Recitation)</label>
                  <input
                    type="text"
                    value={data.constants.IMAGES.audio}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          IMAGES: { ...prev.constants.IMAGES, audio: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </section>
            </div>
          )}

          {/* QUOTES TAB */}
          {activeTab === 'quotes' && (
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h3 className="text-base font-bold text-green-500">Quotes ({selectedLang.toUpperCase()})</h3>
                <button
                  onClick={() =>
                    addToList(['translations', selectedLang, 'quotes'], { text: 'New quote...', author: 'Author' })
                  }
                  className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                >
                  <Plus size={14} /> Add Quote
                </button>
              </div>
              <div className="space-y-4">
                {data.translations[selectedLang].quotes.map((quote: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border relative ${
                      isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => removeFromList(['translations', selectedLang, 'quotes'], idx)}
                      className="absolute top-3 right-3 text-red-500 hover:text-red-400 cursor-pointer"
                      title="Remove quote"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="grid gap-3 pr-8">
                      <textarea
                        rows={2}
                        value={quote.text}
                        onChange={(e) => updateList(['translations', selectedLang, 'quotes'], idx, 'text', e.target.value)}
                        className={inputClass}
                        placeholder="Quote text"
                      />
                      <input
                        type="text"
                        value={quote.author}
                        onChange={(e) => updateList(['translations', selectedLang, 'quotes'], idx, 'author', e.target.value)}
                        className={inputClass}
                        placeholder="Author"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ABOUT TAB */}
          {activeTab === 'about' && (
            <section className="space-y-6">
              <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                About (&quot;Who Am I?&quot;) Section
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Section Title ({selectedLang.toUpperCase()})</label>
                  <input
                    type="text"
                    value={data.translations[selectedLang].about.title}
                    onChange={(e) => updateTranslation(selectedLang, 'about', 'title', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Terminal Filename ({selectedLang.toUpperCase()})</label>
                  <input
                    type="text"
                    value={data.translations[selectedLang].about.terminalHeader}
                    onChange={(e) => updateTranslation(selectedLang, 'about', 'terminalHeader', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    value={data.constants.ROBIUL_DATA.name || ''}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          ROBIUL_DATA: { ...prev.constants.ROBIUL_DATA, name: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role / Title</label>
                  <input
                    type="text"
                    value={data.constants.ROBIUL_DATA.title || ''}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          ROBIUL_DATA: { ...prev.constants.ROBIUL_DATA, title: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Education</label>
                  <input
                    type="text"
                    value={data.constants.ROBIUL_DATA.education || ''}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          ROBIUL_DATA: { ...prev.constants.ROBIUL_DATA, education: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Mindset</label>
                  <input
                    type="text"
                    value={data.constants.ROBIUL_DATA.mindset || ''}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          ROBIUL_DATA: { ...prev.constants.ROBIUL_DATA, mindset: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Mission</label>
                  <textarea
                    rows={2}
                    value={data.constants.ROBIUL_DATA.mission || ''}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          ROBIUL_DATA: { ...prev.constants.ROBIUL_DATA, mission: e.target.value },
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Arrays: skills, learning, values */}
              {(['skills', 'learning', 'values'] as const).map((fieldKey) => (
                <div key={fieldKey} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className={labelClass}>{fieldKey}</label>
                    <button
                      onClick={() => addToList(['constants', 'ROBIUL_DATA', fieldKey], 'New Item')}
                      className="text-xs px-2.5 py-1 rounded bg-green-600 text-white cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(data.constants.ROBIUL_DATA[fieldKey] || []).map((val: string, idx: number) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-1.5 border rounded-lg px-2 py-1 ${
                          isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <input
                          type="text"
                          value={val}
                          onChange={(e) =>
                            updateList(['constants', 'ROBIUL_DATA', fieldKey], idx, null, e.target.value)
                          }
                          className="bg-transparent text-xs focus:outline-none w-36"
                        />
                        <button
                          onClick={() => removeFromList(['constants', 'ROBIUL_DATA', fieldKey], idx)}
                          className="text-red-500 cursor-pointer"
                        >
                          <CloseIcon size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* PI PHONE TAB — Full Page & Unlimited Multi-Image Control */}
          {activeTab === 'piPhone' && (
            <section className="space-y-8">
              {/* 1. Identity, Hero & Dialer Mockup */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  1. App Identity, Hero &amp; Dialer Mockup
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>App Name</label>
                    <input
                      type="text"
                      value={piPhone.title || ''}
                      onChange={(e) => updatePiPhoneField('title', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Subtitle / Tagline</label>
                    <input
                      type="text"
                      value={piPhone.subtitle || ''}
                      onChange={(e) => updatePiPhoneField('subtitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Hero Headline</label>
                    <input
                      type="text"
                      value={piPhone.heroTitle ?? ''}
                      onChange={(e) => updatePiPhoneField('heroTitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Hero Gradient Highlight</label>
                    <input
                      type="text"
                      value={piPhone.heroHighlight ?? ''}
                      onChange={(e) => updatePiPhoneField('heroHighlight', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Hero Description</label>
                    <textarea
                      rows={3}
                      value={piPhone.description || ''}
                      onChange={(e) => updatePiPhoneField('description', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Primary CTA Button Label</label>
                    <input
                      type="text"
                      value={piPhone.primaryCtaLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('primaryCtaLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Secondary CTA Button Label</label>
                    <input
                      type="text"
                      value={piPhone.secondaryCtaLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('secondaryCtaLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tech Spec Line Extra</label>
                    <input
                      type="text"
                      value={piPhone.specExtra ?? ''}
                      onChange={(e) => updatePiPhoneField('specExtra', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Mockup Status</label>
                    <input
                      type="text"
                      value={piPhone.mockupStatus ?? ''}
                      onChange={(e) => updatePiPhoneField('mockupStatus', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Mockup Carrier / SIP Info</label>
                    <input
                      type="text"
                      value={piPhone.mockupCarrier ?? ''}
                      onChange={(e) => updatePiPhoneField('mockupCarrier', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Mockup Top Pill Badge</label>
                    <input
                      type="text"
                      value={piPhone.mockupBalance ?? ''}
                      onChange={(e) => updatePiPhoneField('mockupBalance', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className={labelClass}>Custom App Icon / Logo (Leave blank for default vector icon)</label>
                    <div className="flex flex-wrap gap-3 items-center">
                      {piPhone.image && (
                        <img
                          src={piPhone.image}
                          alt="Pi Phone"
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-white/10"
                        />
                      )}
                      <input
                        type="text"
                        value={piPhone.image || ''}
                        onChange={(e) => updatePiPhoneField('image', e.target.value)}
                        placeholder="Paste icon image URL or upload"
                        className={`${inputClass} flex-1 min-w-[200px]`}
                      />
                      <div className="relative shrink-0">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, ['constants', 'PI_PHONE', 'image'])}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <span className="inline-block px-3 py-2 rounded-lg text-xs font-semibold border border-dashed border-green-500/50 text-green-500">
                          Upload Icon
                        </span>
                      </div>
                      {piPhone.image && (
                        <button
                          type="button"
                          onClick={() => updatePiPhoneField('image', '')}
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-red-500/15 text-red-500 cursor-pointer"
                        >
                          Reset Icon
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Unlimited Multi-Image App Screenshots Showcase */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <div>
                    <h3 className="text-base font-bold text-green-500">
                      2. App Screenshots &amp; Pictures ({piPhoneImages.length} Uploaded)
                    </h3>
                    <p className={`text-xs ${isDarkMode ? 'text-white/50' : 'text-slate-500'}`}>
                      Upload multiple photos at once or paste image URLs — stored individually in Firebase with no count cap.
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploadingShots}
                      onChange={handleBulkPiPhoneImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 text-white shadow cursor-pointer">
                      <Plus size={14} />
                      {uploadingShots ? 'Uploading...' : 'Upload Multiple Pictures'}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Section Eyebrow Label</label>
                    <input
                      type="text"
                      value={piPhone.screenshotsLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('screenshotsLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Section Title</label>
                    <input
                      type="text"
                      value={piPhone.screenshotsTitle ?? ''}
                      onChange={(e) => updatePiPhoneField('screenshotsTitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Section Subtitle</label>
                    <input
                      type="text"
                      value={piPhone.screenshotsSubtitle ?? ''}
                      onChange={(e) => updatePiPhoneField('screenshotsSubtitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Quick Add by URL */}
                <div
                  className={`p-4 rounded-xl border grid md:grid-cols-12 gap-3 items-end ${
                    isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="md:col-span-6">
                    <label className={labelClass}>Add Screenshot via URL</label>
                    <input
                      type="text"
                      value={newShotUrl}
                      onChange={(e) => setNewShotUrl(e.target.value)}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className={labelClass}>Optional Caption</label>
                    <input
                      type="text"
                      value={newShotCaption}
                      onChange={(e) => setNewShotCaption(e.target.value)}
                      placeholder="e.g. T9 Dialer & Call Screen"
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="button"
                      disabled={uploadingShots || !newShotUrl.trim()}
                      onClick={handleAddPiPhoneImageUrl}
                      className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 disabled:opacity-40 text-white cursor-pointer"
                    >
                      Add URL
                    </button>
                  </div>
                </div>

                {/* Live Uploaded Screenshots Grid */}
                {piPhoneImages.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {piPhoneImages.map((img) => (
                      <div
                        key={img.id}
                        className={`rounded-xl border p-3 space-y-2.5 ${
                          isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="aspect-[16/10] rounded-lg overflow-hidden bg-black/20 flex items-center justify-center">
                          <img
                            src={img.url}
                            alt={img.caption || 'Screenshot'}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <input
                          type="text"
                          defaultValue={img.caption || ''}
                          onBlur={(e) => {
                            if (e.target.value !== (img.caption || '')) {
                              updatePiPhoneImageInFirestore(img.id, { caption: e.target.value });
                            }
                          }}
                          placeholder="Add caption & click outside to save"
                          className={inputClass}
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-mono ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
                            Order #{img.order + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => deletePiPhoneImageFromFirestore(img.id)}
                            className="px-3 py-1 rounded-lg bg-red-500/15 text-red-500 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Features Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">3. Features Section</h3>
                  <button
                    onClick={() =>
                      updatePiPhoneField('features', [
                        ...ensurePiPhoneList('features', DEFAULT_PI_PHONE.features),
                        { title: 'New Feature', description: 'Feature description' },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add Feature
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Features Eyebrow Label</label>
                    <input
                      type="text"
                      value={piPhone.featuresLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('featuresLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Features Heading</label>
                    <input
                      type="text"
                      value={piPhone.featuresHeading ?? ''}
                      onChange={(e) => updatePiPhoneField('featuresHeading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Features Subheading</label>
                    <textarea
                      rows={2}
                      value={piPhone.featuresSubheading ?? ''}
                      onChange={(e) => updatePiPhoneField('featuresSubheading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {ensurePiPhoneList('features', DEFAULT_PI_PHONE.features).map((feat: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border relative space-y-2 ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <button
                        onClick={() => {
                          const next = [...ensurePiPhoneList('features', DEFAULT_PI_PHONE.features)];
                          next.splice(idx, 1);
                          updatePiPhoneField('features', next);
                        }}
                        className="absolute top-3 right-3 text-red-500 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                      <input
                        type="text"
                        value={feat.title}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('features', DEFAULT_PI_PHONE.features)];
                          next[idx] = { ...next[idx], title: e.target.value };
                          updatePiPhoneField('features', next);
                        }}
                        className={`${inputClass} pr-8`}
                        placeholder="Feature title"
                      />
                      <textarea
                        rows={2}
                        value={feat.description}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('features', DEFAULT_PI_PHONE.features)];
                          next[idx] = { ...next[idx], description: e.target.value };
                          updatePiPhoneField('features', next);
                        }}
                        className={inputClass}
                        placeholder="Feature description"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Security Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">4. Security &amp; Privacy Section</h3>
                  <button
                    onClick={() =>
                      updatePiPhoneField('securityPillars', [
                        ...ensurePiPhoneList('securityPillars', DEFAULT_PI_PHONE.securityPillars),
                        { title: 'New Security Pillar', detail: 'Security detail...' },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add Security Card
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Security Label</label>
                    <input
                      type="text"
                      value={piPhone.securityLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('securityLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Security Heading</label>
                    <input
                      type="text"
                      value={piPhone.securityHeading ?? ''}
                      onChange={(e) => updatePiPhoneField('securityHeading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Security Subheading</label>
                    <textarea
                      rows={2}
                      value={piPhone.securitySubheading ?? ''}
                      onChange={(e) => updatePiPhoneField('securitySubheading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {ensurePiPhoneList('securityPillars', DEFAULT_PI_PHONE.securityPillars).map((pillar: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border relative space-y-2 ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <button
                        onClick={() => {
                          const next = [...ensurePiPhoneList('securityPillars', DEFAULT_PI_PHONE.securityPillars)];
                          next.splice(idx, 1);
                          updatePiPhoneField('securityPillars', next);
                        }}
                        className="absolute top-3 right-3 text-red-500 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                      <input
                        type="text"
                        value={pillar.title}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('securityPillars', DEFAULT_PI_PHONE.securityPillars)];
                          next[idx] = { ...next[idx], title: e.target.value };
                          updatePiPhoneField('securityPillars', next);
                        }}
                        className={`${inputClass} pr-8`}
                        placeholder="Title"
                      />
                      <textarea
                        rows={2}
                        value={pillar.detail}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('securityPillars', DEFAULT_PI_PHONE.securityPillars)];
                          next[idx] = { ...next[idx], detail: e.target.value };
                          updatePiPhoneField('securityPillars', next);
                        }}
                        className={inputClass}
                        placeholder="Detail"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Download APK, Build Info & Install Steps */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  5. Download APK, Build Info &amp; Install Guide
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Download Eyebrow Label</label>
                    <input
                      type="text"
                      value={piPhone.downloadLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('downloadLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Download Section Heading</label>
                    <input
                      type="text"
                      value={piPhone.downloadHeading ?? ''}
                      onChange={(e) => updatePiPhoneField('downloadHeading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Download Section Subheading</label>
                    <textarea
                      rows={2}
                      value={piPhone.downloadSubheading ?? ''}
                      onChange={(e) => updatePiPhoneField('downloadSubheading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Version</label>
                    <input
                      type="text"
                      value={piPhone.version || ''}
                      onChange={(e) => updatePiPhoneField('version', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Android Compatibility</label>
                    <input
                      type="text"
                      value={piPhone.androidSupport || ''}
                      onChange={(e) => updatePiPhoneField('androidSupport', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Package Type</label>
                    <input
                      type="text"
                      value={piPhone.fileType || ''}
                      onChange={(e) => updatePiPhoneField('fileType', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Release Date</label>
                    <input
                      type="text"
                      value={piPhone.releaseDate || ''}
                      onChange={(e) => updatePiPhoneField('releaseDate', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>SHA-256 Checksum</label>
                    <input
                      type="text"
                      value={piPhone.sha256 || ''}
                      onChange={(e) => updatePiPhoneField('sha256', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Download APK URL (Google Drive or Direct Link)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={piPhone.downloadUrl || ''}
                        onChange={(e) => {
                          setApkCheckStatus({ state: 'idle', message: '' });
                          updatePiPhoneField('downloadUrl', e.target.value);
                        }}
                        placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
                        className={inputClass}
                      />
                      <button
                        type="button"
                        disabled={!piPhone.downloadUrl?.trim() || apkCheckStatus.state === 'checking'}
                        onClick={async () => {
                          const url = (piPhone.downloadUrl || '').trim();
                          if (!url) return;
                          if (
                            url.includes('github.com') &&
                            url.includes('/releases') &&
                            !url.includes('/releases/download/')
                          ) {
                            setApkCheckStatus({
                              state: 'error',
                              message:
                                'Use the direct .apk asset URL (.../releases/download/tag/file.apk), not the GitHub Release page link.',
                            });
                            return;
                          }
                          setApkCheckStatus({ state: 'checking', message: 'Verifying...' });
                          try {
                            const res = await fetch(
                              `/api/download-apk?mode=check&url=${encodeURIComponent(url)}`
                            );
                            const rawText = await res.text();
                            let json: any = null;
                            try {
                              json = JSON.parse(rawText);
                            } catch {
                              json = null;
                            }
                            if (res.ok && json?.ok) {
                              const mb = json.contentLength
                                ? ` (${(json.contentLength / (1024 * 1024)).toFixed(1)} MB)`
                                : '';
                              setApkCheckStatus({
                                state: 'ok',
                                message: `Direct APK download ready${mb}`,
                              });
                            } else {
                              const isVercelCrash = rawText.includes('FUNCTION_INVOCATION_FAILED');
                              setApkCheckStatus({
                                state: 'error',
                                message: isVercelCrash
                                  ? 'Server API returned 500 (outdated deployment). Push the latest code to GitHub so Vercel updates /api/download-apk.'
                                  : json?.error ||
                                    `Server error (${res.status}): ${rawText.slice(0, 120) || 'Could not verify direct download'}`,
                              });
                            }
                          } catch (err: any) {
                            setApkCheckStatus({
                              state: 'error',
                              message: err?.message || 'Verification failed',
                            });
                          }
                        }}
                        className="px-3 py-2 rounded-lg text-xs font-semibold border border-green-500/40 text-green-500 hover:bg-green-500/10 disabled:opacity-40 whitespace-nowrap cursor-pointer"
                      >
                        {apkCheckStatus.state === 'checking' ? 'Testing...' : 'Test Link'}
                      </button>
                    </div>
                    <p className={`text-[11px] mt-1 ${isDarkMode ? 'text-white/45' : 'text-slate-500'}`}>
                      {(piPhone.downloadUrl || '').includes('drive.google.com')
                        ? 'Google Drive link detected — pressing Download will stream the APK directly without opening Drive (make sure Drive share is set to "Anyone with the link").'
                        : 'Supports Google Drive share links, GitHub Release direct .apk links (.../releases/download/.../app.apk), Firebase Storage, or Dropbox links.'}
                    </p>
                    {apkCheckStatus.state !== 'idle' && (
                      <p
                        className={`text-[11px] mt-1 font-medium ${
                          apkCheckStatus.state === 'ok'
                            ? 'text-green-500'
                            : apkCheckStatus.state === 'error'
                            ? 'text-red-500'
                            : 'text-amber-400'
                        }`}
                      >
                        {apkCheckStatus.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Download Button Label</label>
                    <input
                      type="text"
                      value={piPhone.downloadButtonLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('downloadButtonLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub Releases / More Info URL</label>
                    <input
                      type="text"
                      value={piPhone.githubUrl || ''}
                      onChange={(e) => updatePiPhoneField('githubUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Secondary Release Button Label</label>
                    <input
                      type="text"
                      value={piPhone.githubButtonLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('githubButtonLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Play Store Badge Text (Leave blank to hide)</label>
                    <input
                      type="text"
                      value={piPhone.playStoreBadge ?? ''}
                      onChange={(e) => updatePiPhoneField('playStoreBadge', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Install Guide Title</label>
                    <input
                      type="text"
                      value={piPhone.installGuideTitle ?? ''}
                      onChange={(e) => updatePiPhoneField('installGuideTitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className={labelClass}>How to Install Steps</label>
                    <button
                      type="button"
                      onClick={() =>
                        updatePiPhoneField('installSteps', [
                          ...ensurePiPhoneList('installSteps', DEFAULT_PI_PHONE.installSteps),
                          'New installation step...',
                        ])
                      }
                      className="text-xs px-2.5 py-1 rounded bg-green-600 text-white cursor-pointer"
                    >
                      + Add Step
                    </button>
                  </div>
                  <div className="space-y-2">
                    {ensurePiPhoneList('installSteps', DEFAULT_PI_PHONE.installSteps).map((step: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="text-xs font-mono text-green-500 w-6 shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <input
                          type="text"
                          value={step}
                          onChange={(e) => {
                            const next = [...ensurePiPhoneList('installSteps', DEFAULT_PI_PHONE.installSteps)];
                            next[idx] = e.target.value;
                            updatePiPhoneField('installSteps', next);
                          }}
                          className={inputClass}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...ensurePiPhoneList('installSteps', DEFAULT_PI_PHONE.installSteps)];
                            next.splice(idx, 1);
                            updatePiPhoneField('installSteps', next);
                          }}
                          className="text-red-500 p-1.5 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6. YouTube Tutorial Video (How to Download & Use) */}
              {(() => {
                const previewVideo = parseYouTubeVideoUrl(piPhone.tutorialVideoUrl);
                return (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <div>
                        <h3 className="text-base font-bold text-green-500">
                          6. YouTube Tutorial Video (Shows Right Below Download &amp; Install)
                        </h3>
                        <p className={`text-xs ${isDarkMode ? 'text-white/50' : 'text-slate-500'}`}>
                          Paste any YouTube link (watch, youtu.be, shorts, or embed) — displays with its YouTube thumbnail right below the Download &amp; How to Install options.
                        </p>
                      </div>
                      {piPhone.tutorialVideoUrl && (
                        <button
                          type="button"
                          onClick={() => updatePiPhoneField('tutorialVideoUrl', '')}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/15 text-red-500 cursor-pointer"
                        >
                          Remove Video Link
                        </button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className={labelClass}>YouTube Video Link (How to Download &amp; Use)</label>
                        <input
                          type="url"
                          value={piPhone.tutorialVideoUrl ?? ''}
                          onChange={(e) => updatePiPhoneField('tutorialVideoUrl', e.target.value)}
                          placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                          className={inputClass}
                        />
                        {piPhone.tutorialVideoUrl && !previewVideo && (
                          <p className="text-xs text-red-500 mt-1">
                            Please enter a valid http/https YouTube link.
                          </p>
                        )}
                      </div>
                      <div>
                        <label className={labelClass}>Video Section Label</label>
                        <input
                          type="text"
                          value={piPhone.tutorialVideoLabel ?? ''}
                          onChange={(e) => updatePiPhoneField('tutorialVideoLabel', e.target.value)}
                          placeholder="Video Guide"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Video Section Title</label>
                        <input
                          type="text"
                          value={piPhone.tutorialVideoTitle ?? ''}
                          onChange={(e) => updatePiPhoneField('tutorialVideoTitle', e.target.value)}
                          placeholder="How to Download & Use Pi Phone"
                          className={inputClass}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className={labelClass}>Video Description / Subtitle</label>
                        <textarea
                          rows={2}
                          value={piPhone.tutorialVideoSubtitle ?? ''}
                          onChange={(e) => updatePiPhoneField('tutorialVideoSubtitle', e.target.value)}
                          placeholder="Watch this step-by-step video tutorial..."
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {previewVideo?.thumbnailUrl && (
                      <div className="space-y-1.5">
                        <span className="text-xs font-semibold text-green-500">
                          YouTube Thumbnail Preview (Ready — click &quot;Save Now&quot; or Done):
                        </span>
                        <div className="relative aspect-video w-full max-w-md rounded-xl overflow-hidden border border-white/10 bg-black">
                          <img
                            src={previewVideo.thumbnailUrl}
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (previewVideo.fallbackThumbnailUrl && img.src !== previewVideo.fallbackThumbnailUrl) {
                                img.src = previewVideo.fallbackThumbnailUrl;
                              }
                            }}
                            alt="YouTube Tutorial Thumbnail"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* 7. FAQ Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">7. FAQ Section</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updatePiPhoneField('faqs', [
                        ...ensurePiPhoneList('faqs', DEFAULT_PI_PHONE.faqs),
                        { q: 'New question?', a: 'Answer...' },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add FAQ
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>FAQ Label</label>
                    <input
                      type="text"
                      value={piPhone.faqLabel ?? ''}
                      onChange={(e) => updatePiPhoneField('faqLabel', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>FAQ Heading</label>
                    <input
                      type="text"
                      value={piPhone.faqHeading ?? ''}
                      onChange={(e) => updatePiPhoneField('faqHeading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  {ensurePiPhoneList('faqs', DEFAULT_PI_PHONE.faqs).map((faq: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border relative space-y-2 ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...ensurePiPhoneList('faqs', DEFAULT_PI_PHONE.faqs)];
                          next.splice(idx, 1);
                          updatePiPhoneField('faqs', next);
                        }}
                        className="absolute top-3 right-3 text-red-500 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                      <input
                        type="text"
                        value={faq.q}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('faqs', DEFAULT_PI_PHONE.faqs)];
                          next[idx] = { ...next[idx], q: e.target.value };
                          updatePiPhoneField('faqs', next);
                        }}
                        className={`${inputClass} pr-8`}
                        placeholder="Question"
                      />
                      <textarea
                        rows={2}
                        value={faq.a}
                        onChange={(e) => {
                          const next = [...ensurePiPhoneList('faqs', DEFAULT_PI_PHONE.faqs)];
                          next[idx] = { ...next[idx], a: e.target.value };
                          updatePiPhoneField('faqs', next);
                        }}
                        className={inputClass}
                        placeholder="Answer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 8. Footer, Support Links & Legal Modals */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">8. Footer, Support Links &amp; Legal Modals</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updatePiPhoneField('supportLinks', [
                        ...ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks),
                        { platform: 'Website', label: 'Website', url: 'https://' },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add Link
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Footer App Summary</label>
                    <textarea
                      rows={2}
                      value={piPhone.footerDescription ?? ''}
                      onChange={(e) => updatePiPhoneField('footerDescription', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Support Heading</label>
                    <input
                      type="text"
                      value={piPhone.supportHeading ?? ''}
                      onChange={(e) => updatePiPhoneField('supportHeading', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Footer Copyright</label>
                    <input
                      type="text"
                      value={piPhone.footerCopyright ?? ''}
                      onChange={(e) => updatePiPhoneField('footerCopyright', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  {ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks).map((link: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border grid md:grid-cols-12 gap-2 items-center ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          value={link.platform}
                          onChange={(e) => {
                            const next = [...ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks)];
                            next[idx] = { ...next[idx], platform: e.target.value };
                            updatePiPhoneField('supportLinks', next);
                          }}
                          placeholder="Platform (Facebook/WhatsApp/Telegram)"
                          className={inputClass}
                        />
                      </div>
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => {
                            const next = [...ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks)];
                            next[idx] = { ...next[idx], label: e.target.value };
                            updatePiPhoneField('supportLinks', next);
                          }}
                          placeholder="Button Label"
                          className={inputClass}
                        />
                      </div>
                      <div className="md:col-span-5">
                        <input
                          type="text"
                          value={link.url}
                          onChange={(e) => {
                            const next = [...ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks)];
                            next[idx] = { ...next[idx], url: e.target.value };
                            updatePiPhoneField('supportLinks', next);
                          }}
                          placeholder="https://..."
                          className={inputClass}
                        />
                      </div>
                      <div className="md:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...ensurePiPhoneList('supportLinks', DEFAULT_PI_PHONE.supportLinks)];
                            next.splice(idx, 1);
                            updatePiPhoneField('supportLinks', next);
                          }}
                          className="text-red-500 p-1.5 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Privacy Policy Text</label>
                    <textarea
                      rows={4}
                      value={piPhone.privacyPolicyText ?? ''}
                      onChange={(e) => updatePiPhoneField('privacyPolicyText', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Terms of Use Text</label>
                    <textarea
                      rows={4}
                      value={piPhone.termsText ?? ''}
                      onChange={(e) => updatePiPhoneField('termsText', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* GALLERY TAB */}
          {activeTab === 'gallery' && (
            <section className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Gallery Heading ({selectedLang.toUpperCase()})</label>
                  <input
                    type="text"
                    value={data.translations[selectedLang].gallery.title}
                    onChange={(e) => updateTranslation(selectedLang, 'gallery', 'title', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Hover Badge Text ({selectedLang.toUpperCase()})</label>
                  <input
                    type="text"
                    value={data.translations[selectedLang].gallery.projectView}
                    onChange={(e) => updateTranslation(selectedLang, 'gallery', 'projectView', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                <h3 className="text-base font-bold text-green-500">Gallery Images</h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleBulkGalleryUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <span className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-green-500/40 text-green-500 font-semibold">
                      <Plus size={14} /> Upload Multiple
                    </span>
                  </div>
                  <button
                    onClick={() => addToList(['constants', 'IMAGES', 'gallery'], '')}
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add Image URL
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {data.constants.IMAGES.gallery.map((url: string, idx: number) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3 space-y-2 ${
                      isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="aspect-video rounded-lg overflow-hidden bg-black/20 flex items-center justify-center">
                      {url ? (
                        <img src={url} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="text-slate-500" size={28} />
                      )}
                    </div>
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => updateList(['constants', 'IMAGES', 'gallery'], idx, null, e.target.value)}
                      placeholder="Paste Image URL..."
                      className={inputClass}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="relative flex-1">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, ['constants', 'IMAGES', 'gallery'], idx)}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <span className="block text-center py-1.5 rounded-lg text-xs border border-dashed border-white/20">
                          Upload File
                        </span>
                      </div>
                      <button
                        onClick={() => removeFromList(['constants', 'IMAGES', 'gallery'], idx)}
                        className="px-3 py-1.5 rounded-lg bg-red-500/15 text-red-500 text-xs font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SOCIAL & CONTACT TAB */}
          {activeTab === 'social' && (
            <div className="space-y-8">
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">Social Links</h3>
                  <button
                    onClick={() =>
                      addToList(['constants', 'SOCIAL_CONNECTS'], {
                        number: (data.constants.SOCIAL_CONNECTS?.length || 0) + 1,
                        platform: 'GitHub',
                        value: 'username',
                        link: 'https://github.com/',
                        subtitle: 'Open source',
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold cursor-pointer"
                  >
                    <Plus size={14} /> Add Social
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Connect Title ({selectedLang.toUpperCase()})</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].connect.title}
                      onChange={(e) => updateTranslation(selectedLang, 'connect', 'title', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Connect Subtitle ({selectedLang.toUpperCase()})</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].connect.subtitle}
                      onChange={(e) => updateTranslation(selectedLang, 'connect', 'subtitle', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {data.constants.SOCIAL_CONNECTS.map((social: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border relative grid md:grid-cols-4 gap-3 ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <button
                        onClick={() => removeFromList(['constants', 'SOCIAL_CONNECTS'], idx)}
                        className="absolute top-3 right-3 text-red-500 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                      <div>
                        <label className={labelClass}>Platform</label>
                        <input
                          type="text"
                          value={social.platform}
                          onChange={(e) => updateList(['constants', 'SOCIAL_CONNECTS'], idx, 'platform', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Display Value</label>
                        <input
                          type="text"
                          value={social.value}
                          onChange={(e) => updateList(['constants', 'SOCIAL_CONNECTS'], idx, 'value', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>URL</label>
                        <input
                          type="text"
                          value={social.link}
                          onChange={(e) => updateList(['constants', 'SOCIAL_CONNECTS'], idx, 'link', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div className="pr-6">
                        <label className={labelClass}>Subtitle</label>
                        <input
                          type="text"
                          value={social.subtitle || ''}
                          onChange={(e) => updateList(['constants', 'SOCIAL_CONNECTS'], idx, 'subtitle', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  Get In Touch Section ({selectedLang.toUpperCase()})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Heading</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].contact.title}
                      onChange={(e) => updateTranslation(selectedLang, 'contact', 'title', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Button Label</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].contact.button}
                      onChange={(e) => updateTranslation(selectedLang, 'contact', 'button', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Description</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].contact.description}
                      onChange={(e) => updateTranslation(selectedLang, 'contact', 'description', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>WhatsApp / Contact URL</label>
                    <input
                      type="text"
                      value={settingsData.whatsappUrl || ''}
                      onChange={(e) =>
                        setData((prev: any) => ({
                          ...prev,
                          constants: {
                            ...prev.constants,
                            SETTINGS: { ...settingsData, whatsappUrl: e.target.value },
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* THEME & NAV TAB */}
          {activeTab === 'theme' && (
            <div className="space-y-8">
              <section className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  Navigation Labels ({selectedLang.toUpperCase()})
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {Object.keys(data.translations[selectedLang].nav).map((key) => (
                    <div key={key}>
                      <label className={labelClass}>{key}</label>
                      <input
                        type="text"
                        value={data.translations[selectedLang].nav[key]}
                        onChange={(e) => updateTranslation(selectedLang, 'nav', key, e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-base font-bold text-green-500 border-b border-white/10 pb-2">
                  Footer ({selectedLang.toUpperCase()})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Copyright Text (supports &#123;year&#125;)</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].footer.rights}
                      onChange={(e) => updateTranslation(selectedLang, 'footer', 'rights', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Made With Text</label>
                    <input
                      type="text"
                      value={data.translations[selectedLang].footer.madeWith}
                      onChange={(e) => updateTranslation(selectedLang, 'footer', 'madeWith', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <label
                  className={`inline-flex items-center gap-2.5 text-xs font-medium px-3.5 py-2.5 rounded-xl border cursor-pointer ${
                    isDarkMode ? 'bg-white/5 border-white/10 text-white/80' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={settingsData.showVisitorCount !== false}
                    onChange={(e) =>
                      setData((prev: any) => ({
                        ...prev,
                        constants: {
                          ...prev.constants,
                          SETTINGS: { ...settingsData, showVisitorCount: e.target.checked },
                        },
                      }))
                    }
                    className="accent-green-500"
                  />
                  <span>Show Visitor Counter in Website Footer</span>
                </label>
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-base font-bold text-green-500">Theme Accent Colors</h3>
                  <button
                    onClick={() => addToList(['constants', 'THEME_COLORS'], { name: 'Teal', color: '#14b8a6' })}
                    className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-lg bg-green-600 text-white cursor-pointer"
                  >
                    <Plus size={14} /> Add Color
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {data.constants.THEME_COLORS.map((theme: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex items-center gap-3 relative ${
                        isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <input
                        type="color"
                        value={theme.color}
                        onChange={(e) => updateList(['constants', 'THEME_COLORS'], idx, 'color', e.target.value)}
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={theme.name}
                        onChange={(e) => updateList(['constants', 'THEME_COLORS'], idx, 'name', e.target.value)}
                        className="flex-1 bg-transparent text-xs font-bold focus:outline-none"
                      />
                      <button
                        onClick={() => removeFromList(['constants', 'THEME_COLORS'], idx)}
                        className="text-red-500 cursor-pointer"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
