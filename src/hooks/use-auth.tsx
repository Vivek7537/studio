
'use client';

import type { User, UserRole } from '@/lib/types';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { users } from '@/lib/data';
import { useRouter } from 'next/navigation';

// For demonstration, we'll use the first user from our mock data as the logged-in user.
// In a real app, this would be null until the user logs in.
const defaultUser = users[0]; // Alex Johnson (OWNER)

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(defaultUser);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  // Mock login function
  const login = async (email: string, pass: string) => {
    setLoading(true);
    console.log(`Attempting login with email: ${email}`); // Don't log passwords
    // In a real app, you'd call Firebase auth here.
    // For this mock, we'll find a user with the matching email.
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    const foundUser = users.find(u => u.email === email);
    
    if (foundUser) {
      setUser(foundUser);
      setLoading(false);
      router.push('/dashboard');
      return true;
    }
    
    setLoading(false);
    return false;
  };

  // Mock logout function
  const logout = () => {
    setUser(null);
    router.push('/login');
  };

  const value = {
    user,
    role: user?.role ?? null,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
