// src/firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB7XoTsFCW6tycK6kyx0qv4A8X70lVaIHs",
  authDomain: "expensetracker-2dd71.firebaseapp.com",
  projectId: "expensetracker-2dd71",
  storageBucket: "expensetracker-2dd71.firebasestorage.app",
  messagingSenderId: "11822830565",
  appId: "1:11822830565:web:4fc47914c6d7c9d731d50c",
  measurementId: "G-5PWT87CYQM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);