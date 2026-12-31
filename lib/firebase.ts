import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "mig33-chat.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "mig33-chat",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "mig33-chat.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "59870275737",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:59870275737:web:cc7fdc84b26773079cb008",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-6ZBDLESQ9B",
};

export function firebaseReady() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.messagingSenderId);
}

export function getFirebase() {
  if (!firebaseReady()) throw new Error("Konfigurasi Firebase belum lengkap. Isi file .env.local.");
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return { app, auth: getAuth(app), db: getFirestore(app) };
}
