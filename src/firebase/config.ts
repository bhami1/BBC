import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDJn9aJT9LCnKec9hAXAYMhjrPcmyU-qZI",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bbc-website-8719f.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bbc-website-8719f",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bbc-website-8719f.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "649415647435",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:649415647435:web:47b480459a56a043d5fb4e",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-V1HMEB5QQW",
};

// Initialize Firebase (singleton pattern)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
