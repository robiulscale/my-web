import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  limit,
  increment,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const ADMIN_EMAIL = 'mdrobiulislamy75@gmail.com';
export const SITE_CONTENT_COLLECTION = 'site_content';
export const SITE_CONTENT_DOC_ID = 'main';
export const PI_PHONE_IMAGES_COLLECTION = 'pi_phone_images';
export const SITE_STATS_COLLECTION = 'site_stats';
export const SITE_STATS_DOC_ID = 'visitors';

export interface VisitorStats {
  totalVisits: number;
  portfolioVisits: number;
  piPhoneVisits: number;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export async function recordPageVisit(page: 'portfolio' | 'pi-phone'): Promise<void> {
  if (typeof window === 'undefined') return;
  const sessionKey = `visited_${page}_v1`;
  try {
    if (window.sessionStorage.getItem(sessionKey)) return;
    window.sessionStorage.setItem(sessionKey, '1');
  } catch {
    // ignore sessionStorage restrictions
  }

  const statsPath = `${SITE_STATS_COLLECTION}/${SITE_STATS_DOC_ID}`;
  const statsRef = doc(db, SITE_STATS_COLLECTION, SITE_STATS_DOC_ID);
  const pageField = page === 'pi-phone' ? 'piPhoneVisits' : 'portfolioVisits';

  try {
    await updateDoc(statsRef, {
      totalVisits: increment(1),
      [pageField]: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error: any) {
    if (error?.code === 'not-found') {
      try {
        await setDoc(statsRef, {
          totalVisits: 1,
          portfolioVisits: page === 'portfolio' ? 1 : 0,
          piPhoneVisits: page === 'pi-phone' ? 1 : 0,
          updatedAt: serverTimestamp(),
        });
      } catch (createErr: any) {
        if (createErr?.code === 'already-exists' || createErr?.code === 'permission-denied') {
          try {
            await updateDoc(statsRef, {
              totalVisits: increment(1),
              [pageField]: increment(1),
              updatedAt: serverTimestamp(),
            });
          } catch (retryErr) {
            handleFirestoreError(retryErr, OperationType.UPDATE, statsPath);
          }
        } else {
          handleFirestoreError(createErr, OperationType.CREATE, statsPath);
        }
      }
    } else {
      handleFirestoreError(error, OperationType.UPDATE, statsPath);
    }
  }
}

export {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  limit,
  increment,
  serverTimestamp,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
};
export type { FirebaseUser };
