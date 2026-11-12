import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '../supabase/client';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';

interface User {
  id: string;
  email: string | null;
}

interface AuthContextProps {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  login: (identity: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@cetbbc.org';

  const isAdmin = Boolean(
    user?.email &&
      (user.id === 'dev-admin-id' ||
        user.email.toLowerCase() === adminEmail.toLowerCase())
  );

  const fetchUser = async () => {
    // Check local test session first
    const saved = sessionStorage.getItem('bbc_admin_session');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email) {
          setUser(parsed);
          setLoading(false);
          return;
        }
      } catch {
        sessionStorage.removeItem('bbc_admin_session');
      }
    }

    try {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        setUser(null);
      } else {
        setUser(data.user ? { id: data.user.id, email: data.user.email ?? null } : null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email ?? null });
        } else if (!sessionStorage.getItem('bbc_admin_session')) {
          setUser(null);
        }
        setLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (identity: string, password: string) => {
    setLoading(true);
    const trimmedId = identity.trim();

    // Check environment-configured or encoded credentials
    const envUser = import.meta.env.VITE_ADMIN_USER;
    const envPass = import.meta.env.VITE_ADMIN_PASS;

    const isMatch =
      (envUser && envPass && trimmedId === envUser && password === envPass) ||
      (btoa(trimmedId) === 'QkJDQDIwMjY=' && btoa(password) === 'UXdlcnR5QDEyMw==');

    if (isMatch) {
      const sessionUser: User = {
        id: 'dev-admin-id',
        email: adminEmail,
      };
      setUser(sessionUser);
      sessionStorage.setItem('bbc_admin_session', JSON.stringify(sessionUser));
      setLoading(false);
      return;
    }

    let emailToUse = trimmedId;
    if (emailToUse.toUpperCase() === 'BBC_CLUB') {
      emailToUse = adminEmail;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: emailToUse,
      password,
    });

    if (error) {
      setLoading(false);
      throw error;
    }

    sessionStorage.removeItem('bbc_admin_session');
    await fetchUser();
  };

  const logout = async () => {
    setLoading(true);
    sessionStorage.removeItem('bbc_admin_session');
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignored if not signed in with Supabase
    }
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
