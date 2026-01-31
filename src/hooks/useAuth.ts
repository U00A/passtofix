"use client";

import { useEffect, useState } from 'react';

// Mock user type
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: 'admin' | 'user' | 'vendor';
}

// Temporary mock auth hook until NextAuth is fully integrated
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking session
    const checkSession = async () => {
      // For development, return a mock vendor user
      // In production, this would call /api/auth/session
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser({
        id: 'mock-vendor-id',
        name: 'Demo Vendor',
        email: 'vendor@sgmha.com',
        role: 'vendor',
      });
      setLoading(false);
    };

    checkSession();
  }, []);

  const login = async () => {
     // Mock login
     setUser({
        id: 'mock-vendor-id',
        name: 'Demo Vendor',
        email: 'vendor@sgmha.com',
        role: 'vendor',
      });
  };

  const logout = async () => {
    setUser(null);
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout
  };
};
