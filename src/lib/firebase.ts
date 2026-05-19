import {  getApps, initializeApp } from "firebase/app";
import {  getFirestore } from "firebase/firestore";
import type {FirebaseApp} from "firebase/app";
import type {Firestore} from "firebase/firestore";

const REQUIRED = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_APP_ID",
] as const;

let cached: Firestore | undefined;

export function getDb(): Firestore {
  if (cached) return cached;
  for (const key of REQUIRED) {
    if (!import.meta.env[key]) {
      throw new Error(`Missing required Firebase env var: ${key}`);
    }
  }
  const app: FirebaseApp =
    getApps()[0] ??
    initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    });
  cached = getFirestore(app);
  return cached;
}
