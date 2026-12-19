'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { getMe, login, register, removeAuthToken, getAuthToken, setAuthToken } from '@/lib/api';
import { auth, googleProvider } from '@/lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginUser: (email: string, pass: string) => Promise<void>;
  registerUser: (username: string, email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logoutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let didReceiveAuthState = false;

    // Listen for Firebase Auth changes
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      didReceiveAuthState = true;
      if (fbUser) {
        const formattedUser: User = {
          id: fbUser.uid,
          username: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email || '',
          photoURL: fbUser.photoURL || undefined,
          is_admin: fbUser.email === 'bhavya@indlan.me',
          created_at: new Date().toISOString(),
        };
        setUser(formattedUser);
        setLoading(false);
        return;
      }

      // If no Firebase user, check local backend API token
      const token = getAuthToken();
      if (token) {
        try {
          const currentUser = await getMe();
          setUser(currentUser);
        } catch {
          removeAuthToken();
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    const authFallbackTimer = window.setTimeout(() => {
      if (!didReceiveAuthState) {
        setLoading(false);
      }
    }, 5000);

    return () => {
      window.clearTimeout(authFallbackTimer);
      unsubscribe();
    };
  }, []);

  const loginUser = async (email: string, pass: string) => {
    // Check for admin credentials
    const ADMIN_EMAIL = 'bhavya@indlan.me';
    const ADMIN_PASS = 'bhavya6696';
    
    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      const adminUser: User = {
        id: 'admin',
        username: 'Admin',
        displayName: 'Admin',
        email: ADMIN_EMAIL,
        is_admin: true,
        created_at: new Date().toISOString(),
      };
      setUser(adminUser);
      setAuthToken('admin_token_' + Date.now());
      return;
    }
    
    // Normal user login via backend API
    const res = await login(email, pass);
    setUser(res.user);
  };

  const registerUser = async (username: string, email: string, pass: string) => {
    const res = await register(username, email, pass);
    setUser(res.user);
  };

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      if (fbUser) {
        const formattedUser: User = {
          id: fbUser.uid,
          username: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email || '',
          photoURL: fbUser.photoURL || undefined,
          is_admin: fbUser.email === 'bhavya@indlan.me',
          created_at: new Date().toISOString(),
        };
        setUser(formattedUser);
        setAuthToken('firebase_token_' + (await fbUser.getIdToken()));
      }
    } catch (err: any) {
      console.error('Firebase Google Auth error:', err);
      throw err;
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Error signing out of Firebase:', err);
    }
    removeAuthToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, registerUser, signInWithGoogle, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

