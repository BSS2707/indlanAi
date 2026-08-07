'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { getMe, login, register, removeAuthToken, getAuthToken, setAuthToken } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginUser: (email: string, pass: string) => Promise<void>;
  registerUser: (username: string, email: string, pass: string) => Promise<void>;
  logoutUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const token = getAuthToken();
      if (token) {
        try {
          const currentUser = await getMe();
          setUser(currentUser);
        } catch {
          removeAuthToken();
          setUser(null);
        }
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  const loginUser = async (email: string, pass: string) => {
    // Check for admin credentials (hardcoded as requested)
    const ADMIN_EMAIL = 'bhavya@indlan.me';
    const ADMIN_PASS = 'bhavya6696';
    
    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      // Admin login - create admin user object
      const adminUser: User = {
        id: 'admin',
        username: 'Admin',
        email: ADMIN_EMAIL,
        is_admin: true,
        created_at: new Date().toISOString(),
      };
      setUser(adminUser);
      // Store a special admin token
      setAuthToken('admin_token_' + Date.now());
      return;
    }
    
    // Normal user login via API
    const res = await login(email, pass);
    setUser(res.user);
  };

  const registerUser = async (username: string, email: string, pass: string) => {
    const res = await register(username, email, pass);
    setUser(res.user);
  };

  const logoutUser = () => {
    removeAuthToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, registerUser, logoutUser }}>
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
