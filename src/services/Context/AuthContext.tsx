import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import storage from '../../handler/Storage';
import { clearToken, getToken, saveToken } from '../../handler/Token';
import { STORAGE_KEYS } from '../../preference/StaticVariables';
import type { AuthUser } from '../Api/types';

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (token: string, user: AuthUser) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const restoreLogin = async () => {
      try {
        const token = await getToken();
        const savedUser = storage.getString(STORAGE_KEYS.USER);
        if (token && savedUser && active) {
          const parsedUser: AuthUser = JSON.parse(savedUser);
          if (typeof parsedUser.id === 'number' && typeof parsedUser.username === 'string') {
            setUser(parsedUser);
          }
        }
      } catch (error) {
        console.log('Could not restore login:', error);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };
    restoreLogin();
    return () => { active = false; };
  }, []);

  const signIn = async (token: string, nextUser: AuthUser) => {
    await saveToken(token);
    try {
      storage.set(STORAGE_KEYS.USER, JSON.stringify(nextUser));
      setUser(nextUser);
    } catch (error) {
      await clearToken();
      throw error;
    }
  };

  const signOut = async () => {
    await clearToken();
    storage.remove(STORAGE_KEYS.USER);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('AuthProvider is missing');
  }
  return context;
};
