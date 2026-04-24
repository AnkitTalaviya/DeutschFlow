import { initializeApp } from 'firebase/app';
import {
  getAuth, GoogleAuthProvider,
  signInWithPopup, signInWithRedirect, getRedirectResult,
  signInWithCredential,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.();

export const signInWithGoogle = async () => {
  if (isNative()) {
    // Native Google Sign-In via @capacitor-firebase/authentication
    // No browser popup or redirect — uses the native Android account picker
    const { FirebaseAuthentication } = await import('@capacitor-firebase/authentication');
    const { credential: nativeCred } = await FirebaseAuthentication.signInWithGoogle();
    if (!nativeCred?.idToken) throw new Error('No ID token received from Google Sign-In');
    const credential = GoogleAuthProvider.credential(nativeCred.idToken);
    const result = await signInWithCredential(auth, credential);
    return result.user;
  }
  // Web: try popup, fall back to redirect
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    if (
      error.code === 'auth/popup-blocked' ||
      error.code === 'auth/popup-closed-by-user' ||
      error.code === 'auth/internal-error'
    ) {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    console.error('Error signing in with Google', error);
    throw error;
  }
};

export const checkRedirectResult = () => getRedirectResult(auth);

export const signOut = () => firebaseSignOut(auth);

// Connection test as required by instructions
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();
