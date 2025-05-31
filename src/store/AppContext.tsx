'use client';

import { getDataFromLocalStorage } from '@/utils/localStorageServices';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    otpVerified: boolean;
    encryptionSalt?: string;
    encryptionKey?: string; // Derived encryption key for client-side operations
    createdAt: string;
    updatedAt: string;
    password?: string; // Raw password needed for client-side encryption
}

export interface OtpData {
  email?: string;
  password?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const defaultContext: AppContextType = {
  user: null,
  setUser: () => {},
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  currentView: 'all',
  setCurrentView: () => {},
  sidebarOpen: false,
  setSidebarOpen: () => {},
  searchQuery: '',
  setSearchQuery: () => {},
};

export const AppContext = createContext<AppContextType>(defaultContext);

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => {
    async function initializePersistedData() {
      try {
        const storedUser =  getDataFromLocalStorage<User>('user');
        const storedToken =  getDataFromLocalStorage<string>('token');
        
        if (storedUser && storedToken) {
          setUser(storedUser);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }        

      } catch (error) {
        console.error('Error loading persisted data:', error);
        setUser(null);
        setIsAuthenticated(false);
      }
    }

    initializePersistedData();



  }, []);

  return (
    <AppContext.Provider 
      value={{
        user,
        setUser,
        isAuthenticated,
        setIsAuthenticated,
        currentView,
        setCurrentView,
        sidebarOpen,
        setSidebarOpen,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}