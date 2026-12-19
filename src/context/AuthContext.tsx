'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import api from '@/lib/api';

export type User = { name: string; email?: string };

type AuthContextType = {
  user: User | null;
  token: string | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

type AuthResponse = {
  access_token?: string;
  accessToken?: string;
  token?: string;
  user?: { name?: string; fullName?: string; username?: string; email?: string };
};

const STORAGE_KEY = 'yow_auth';
const DEMO = process.env.NEXT_PUBLIC_AUTH_MODE === 'demo';
const LOGIN_PATH = process.env.NEXT_PUBLIC_AUTH_LOGIN_PATH ?? '/auth/login';
const REGISTER_PATH = process.env.NEXT_PUBLIC_AUTH_REGISTER_PATH ?? '/auth/register';

const AuthContext = createContext<AuthContextType | null>(null);

function parseResponse(data: AuthResponse, fallbackName: string, email: string) {
  const token = data.access_token ?? data.accessToken ?? data.token ?? null;
  const u = data.user ?? {};
  const user: User = {
    name: u.name ?? u.fullName ?? u.username ?? fallbackName,
    email: u.email ?? email,
  };
  return { token, user };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // Recharge la session au démarrage (localStorage n'existe pas côté serveur)
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { token: string; user: User };
        api.defaults.headers.common.Authorization = `Bearer ${saved.token}`;
        setToken(saved.token);
        setUser(saved.user);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const startSession = (newToken: string, newUser: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: newToken, user: newUser }));
    api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
    setToken(newToken);
    setUser(newUser);
  };

  const login = async (email: string, password: string) => {
    if (DEMO) return startSession('demo-token', { name: 'Utilisateur Démo', email });
    const { data } = await api.post<AuthResponse>(LOGIN_PATH, { email, password });
    const { token: t, user: u } = parseResponse(data, email, email);
    if (!t) throw new Error('Réponse inattendue du serveur d’authentification');
    startSession(t, u);
  };

  const register = async (name: string, email: string, password: string) => {
    if (DEMO) return startSession('demo-token', { name, email });
    const { data } = await api.post<AuthResponse>(REGISTER_PATH, { name, email, password });
    const { token: t, user: u } = parseResponse(data, name, email);
    if (t) return startSession(t, u);
    // Si l'inscription ne renvoie pas de token, on connecte juste après
    await login(email, password);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    delete api.defaults.headers.common.Authorization;
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un AuthProvider');
  return ctx;
}
