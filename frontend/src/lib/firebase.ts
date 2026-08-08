import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyZ_QGQJ6GsjYZWvghM0h_RFZe6i8xCE4",
  authDomain: "indlanai.firebaseapp.com",
  projectId: "indlanai",
  storageBucket: "indlanai.firebasestorage.app",
  messagingSenderId: "746820668692",
  appId: "1:746820668692:web:86bd8a0368ae4b7555c601",
  measurementId: "G-8P88RFY4W4"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
export default app;
