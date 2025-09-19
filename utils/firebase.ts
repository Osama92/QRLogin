// File: firebaseConfig.ts

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// IMPORTANT: Paste your Firebase config object here
const firebaseConfig = {
  apiKey: "AIzaSyAKyL3CMlO8PEkiyr6vhTilfrkqB0nOcmk",
  authDomain: "qrlogin-8e99a.firebaseapp.com",
  projectId: "qrlogin-8e99a",
  storageBucket: "qrlogin-8e99a.firebasestorage.app",
  messagingSenderId: "564299356329",
  appId: "1:564299356329:web:7e75bdb6a50e6fee8071b8",
  measurementId: "G-6J0H4LR55L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);