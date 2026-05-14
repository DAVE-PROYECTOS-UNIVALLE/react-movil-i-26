// src/core/context/AuthContext.tsx
import React, { createContext, useState, useContext } from 'react';
import { User } from '../types';

interface AuthContextData {
  user: User | null;
  signIn: (email: string, photo: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const signIn = (email: string, photo: string) => {
    setUser({ email, photoUri: photo });
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);