import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

import { getAnalytics } from 'firebase/analytics';

// Initialize the core Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Analytics
export const analytics = getAnalytics(app);

// Initialize Auth Services
export const auth = getAuth(app);

// Determine database dynamically based on hostname
const isDevEnvironment = 
  typeof window !== 'undefined' && 
  (window.location.hostname.includes('dev') || 
   window.location.hostname.includes('localhost') || 
   window.location.hostname.includes('127.0.0.1'));

export const firestoreDbId = isDevEnvironment ? 'dev-db' : undefined;

// Initialize Firestore DB
export const db = firestoreDbId 
  ? getFirestore(app, firestoreDbId) 
  : getFirestore(app);

// Export standard OAuth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Admin verification checker
export const ADMIN_EMAIL = 'manjuoffi@gmail.com';

export function isUserAdmin(email: string | null | undefined, emailVerified: boolean | undefined): boolean {
  return !!(email === ADMIN_EMAIL && emailVerified);
}

// ----------------------------------------------------------------------------
// Centralized Error Handling compliance for Firestore operations
// ----------------------------------------------------------------------------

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

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test on start up
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test-connection-doc', 'test'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration or network status.", error);
    }
  }
}
testConnection();
