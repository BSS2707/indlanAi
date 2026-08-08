import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqv1qpIp2bObqGlo91IzBuOEm7wtGvFys",
  authDomain: "indlan-ai.firebaseapp.com",
  projectId: "indlan-ai",
  storageBucket: "indlan-ai.firebasestorage.app",
  messagingSenderId: "442617805547",
  appId: "1:442617805547:web:3d2f20647e068a2c1b5cae",
  measurementId: "G-4NB8WJBYK1"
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
