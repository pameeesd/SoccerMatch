import React, { createContext, useContext, useState } from 'react';
import { User, Role } from '../types/user';
import { Session } from './Session';

interface AuthContextType {
  user: User | null;
  role: Role;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setGuestMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(Session.user);
  const [role, setRole] = useState<Role>(Session.role);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!Session.token);

  const login = (userData: User, token: string) => {
    Session.token = token;
    Session.user = userData;
    Session.role = userData.role;
    setUser(userData);
    setRole(userData.role);
    setIsAuthenticated(true);
  };

  const logout = () => {
    Session.token = null;
    Session.user = null;
    Session.role = 'guest';
    setUser(null);
    setRole('guest');
    setIsAuthenticated(false);
  };

  const setGuestMode = () => {
    Session.token = null;
    Session.user = null;
    Session.role = 'guest';
    setUser(null);
    setRole('guest');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, role, isAuthenticated, login, logout, setGuestMode }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};
