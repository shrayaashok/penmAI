// This file is intentionally left blank. It will be populated with your Firebase configuration.
// The configuration will be requested and added in a subsequent step.
import { initializeApp, getApps, getApp } from 'firebase/app';

const firebaseConfig = {
  projectId: 'studio-3182264126-cfaf7',
  appId: '1:375237053661:web:6a15a76f422efeee79df34',
  apiKey: 'AIzaSyCW6TkxD3QdF_QecuXVTRcbtja1QmOU4J8',
  authDomain: 'studio-3182264126-cfaf7.firebaseapp.com',
  messagingSenderId: '375237053661',
};

// Initialize Firebase
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
