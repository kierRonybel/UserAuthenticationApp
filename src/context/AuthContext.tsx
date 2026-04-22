import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthContextType } from '../types';

const USERS_KEY = '@auth_users';
const CURRENT_USER_KEY = '@auth_current_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface StoredUser extends User {
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    restoreSession();
  }, []);

  async function restoreSession() {
    try {
      const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch {
      // Storage unavailable, start without a session
    }
  }

  async function login(email: string, password: string): Promise<void> {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    const users: StoredUser[] = raw ? JSON.parse(raw) : [];

    const match = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );

    if (!match) {
      throw new Error('Incorrect email or password.');
    }

    const session: User = { name: match.name, email: match.email };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
    setUser(session);
  }

  async function signup(name: string, email: string, password: string): Promise<void> {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    const users: StoredUser[] = raw ? JSON.parse(raw) : [];

    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
    if (exists) {
      throw new Error('An account with this email already exists.');
    }

    users.push({ name, email, password });
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

    const session: User = { name, email };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
    setUser(session);
  }

  async function logout(): Promise<void> {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
