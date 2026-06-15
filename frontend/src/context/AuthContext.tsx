import React, { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../services/api';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  updateUser: (name: string, password?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Restore user session on startup
  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem('leadpilot_token');
      const cachedUser = localStorage.getItem('leadpilot_user');
      
      if (token && cachedUser) {
        try {
          setUser(JSON.parse(cachedUser));
          // Validate token by calling /me
          const freshUser = await authApi.getMe();
          setUser(freshUser);
          localStorage.setItem('leadpilot_user', JSON.stringify(freshUser));
        } catch (error) {
          console.error('Failed to validate session token', error);
          logout();
        }
      }
      setLoading(false);
    };

    fetchMe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('username', email);
      formData.append('password', password);
      
      const data = await authApi.login(formData);
      localStorage.setItem('leadpilot_token', data.access_token);
      localStorage.setItem('leadpilot_user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (error) {
      setLoading(false);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: string) => {
    setLoading(true);
    try {
      await authApi.signup({ name, email, password, role });
      // Log in immediately after sign up
      await login(email, password);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('leadpilot_token');
    localStorage.removeItem('leadpilot_user');
    setUser(null);
  };

  const updateUser = async (name: string, password?: string) => {
    try {
      const updated = await authApi.updateMe({ name, password });
      setUser(updated);
      localStorage.setItem('leadpilot_user', JSON.stringify(updated));
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
