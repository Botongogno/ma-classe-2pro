
'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';

// This is a placeholder for Firebase User object
type FirebaseUser = {
    uid: string;
    email: string | null;
    displayName: string | null;
}

interface AuthState {
  user: FirebaseUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

// This is a mock implementation for now.
// We will replace this with real Firebase logic.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock functions
  const login = async (email: string, pass: string) => {
    setLoading(true);
    console.log("Mock login with", email, pass);
    await new Promise(res => setTimeout(res, 1000));
    setUser({ uid: 'mock-uid', email, displayName: 'Mock User' });
    setLoading(false);
  };

  const register = async (email: string, pass: string, name: string) => {
    setLoading(true);
    console.log("Mock register with", email, name);
    await new Promise(res => setTimeout(res, 1000));
    setUser({ uid: 'mock-uid', email, displayName: name });
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    console.log("Mock logout");
    await new Promise(res => setTimeout(res, 500));
    setUser(null);
    setLoading(false);
  };
  
  // Simulate initial auth state check
  React.useEffect(() => {
    const checkUser = async () => {
      await new Promise(res => setTimeout(res, 500));
      // In a real app, you would check for a Firebase session here.
      // For now, we'll start as logged out.
      setUser(null);
      setLoading(false);
    }
    checkUser();
  }, [])


  const value = {
    user,
    loading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
