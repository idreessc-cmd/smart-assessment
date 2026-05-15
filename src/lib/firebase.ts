import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "mock-key-for-build",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "mock-domain.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "mock-project-id",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "mock-bucket.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:123:web:123"
};

// Only initialize if we have a real API key (not empty or mock)
const hasValidConfig = typeof window !== 'undefined' 
  ? !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY 
  : !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== "mock-key-for-build";

let app, auth: any, db: any;

if (hasValidConfig) {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
} else {
  // Console warning for the developer
  if (typeof window !== 'undefined') {
    console.warn("⚠️ Firebase configuration is missing! Authentication and database will not work. Please add your keys to .env.local");
  }
  // Export dummy objects to prevent crashing
  auth = { currentUser: null, onAuthStateChanged: () => () => {} } as any;
  db = {} as any;
}

export { app, auth, db };
