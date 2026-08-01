import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBW-9ZwM6m7Mo-e31z-7d6GOz11BWZOR_8",
  authDomain: "jouranlapp-6a96d.firebaseapp.com",
  projectId: "jouranlapp-6a96d",
  storageBucket: "jouranlapp-6a96d.firebasestorage.app",
  messagingSenderId: "278824082971",
  appId: "1:278824082971:web:d6ef13c10b6975afe962be",
  measurementId: "G-PDNLR3NY2K"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // Analytics is not supported in this environment
  });
}

