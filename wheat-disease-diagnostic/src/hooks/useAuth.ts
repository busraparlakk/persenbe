'use client';

import { useState, useCallback, useEffect } from 'react';
import { User } from '@/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Local storage'dan kullanıcı bilgisini yükle
  useEffect(() => {
    const savedUser = localStorage.getItem('wheat_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Kullanıcı yükleme hatası:', e);
      }
    }

    const savedGuest = localStorage.getItem('wheat_guest');
    if (savedGuest === 'true') {
      setIsGuest(true);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // Backend'e gönder (şimdilik mock)
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        createdAt: new Date(),
      };
      setUser(newUser);
      localStorage.setItem('wheat_user', JSON.stringify(newUser));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Giriş başarısız';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        createdAt: new Date(),
      };
      setUser(newUser);
      localStorage.setItem('wheat_user', JSON.stringify(newUser));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Kayıt başarısız';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginAsGuest = useCallback(() => {
    setIsGuest(true);
    localStorage.setItem('wheat_guest', 'true');
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('wheat_user');
    localStorage.removeItem('wheat_guest');
  }, []);

  return {
    user,
    isGuest,
    isLoading,
    error,
    login,
    register,
    loginAsGuest,
    logout,
  };
}