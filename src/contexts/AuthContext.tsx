import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const userData: User = {
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata?.name || session.user.email!.split('@')[0],
          preferences: {
            theme: 'light',
            language: 'en',
            notifications: true,
            chatStyle: 'casual',
            voiceEnabled: false,
          },
          stats: {
            sessionsCompleted: 0,
            currentStreak: 0,
            longestStreak: 0,
            totalMinutes: 0,
            achievements: [],
          },
        };
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        const userData: User = {
          id: data.user.id,
          email: data.user.email!,
          name: data.user.user_metadata?.name || email.split('@')[0],
          preferences: {
            theme: 'light',
            language: 'en',
            notifications: true,
            chatStyle: 'casual',
            voiceEnabled: false,
          },
          stats: {
            sessionsCompleted: 0,
            currentStreak: 0,
            longestStreak: 0,
            totalMinutes: 0,
            achievements: [],
          },
        };
        setUser(userData);
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });
      if (error) throw error;
      if (data.user) {
        const userData: User = {
          id: data.user.id,
          email: data.user.email!,
          name,
          preferences: {
            theme: 'light',
            language: 'en',
            notifications: true,
            chatStyle: 'casual',
            voiceEnabled: false,
          },
          stats: {
            sessionsCompleted: 0,
            currentStreak: 0,
            longestStreak: 0,
            totalMinutes: 0,
            achievements: [],
          },
        };
        setUser(userData);
      }
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/chat`,
      },
    });
    if (error) throw error;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, signInWithGoogle, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
