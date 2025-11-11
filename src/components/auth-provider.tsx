'use client';

import React, { createContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { users as mockUsers } from '@/lib/data';
import type { User } from '@/lib/types';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (username: string, email: string) => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('quiztime-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // This is a mock login. In a real app, you'd verify the password hash.
    const foundUser = mockUsers.find((u) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('quiztime-user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = async (username: string, email: string): Promise<boolean> => {
    const existingUser = mockUsers.find((u) => u.email === email);
    if (existingUser) {
      return false; // User already exists
    }
    const newUser: User = {
      id: String(mockUsers.length + 1),
      username,
      email,
      avatar: String(mockUsers.length + 1),
      totalScore: 0,
      badges: [],
      role: 'player',
    };
    // In a real app, you would save this to the database.
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('quiztime-user', JSON.stringify(newUser));
    return true;
  };


  const logout = () => {
    setUser(null);
    localStorage.removeItem('quiztime-user');
    router.push('/');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    register,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
