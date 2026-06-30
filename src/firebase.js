// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // Added for saving profile details

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8DrKeP_ae77B-r50ttXmmGrSudHkgJKw",
  authDomain: "vectaacare.firebaseapp.com",
  projectId: "vectaacare",
  storageBucket: "vectaacare.firebasestorage.app",
  messagingSenderId: "554509339757",
  appId: "1:554509339757:web:e34d33bd694869fde2c364"
};

// Initialize Firebase services
const app = initializeApp(firebaseConfig);

// Export modules so your authentication and profile pages can use them
export const auth = getAuth(app);
export const db = getFirestore(app); // Added for database profile communication