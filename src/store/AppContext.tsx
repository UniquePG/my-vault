'use client';

import { getDataFromLocalStorage, removeDataFromLocalStorage, setDataToLocalStorage } from '@/utils/localStorageServices';
import { useRouter } from 'next/navigation';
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
    phoneNumber?: string;
    dateOfBirth?: string;
    gender?: string;
    profilePicture?: string;
    bio?: string;
    location?: string;
    socialLinks?: {
        instagram?: string;
        linkedin?: string;
        twitter?: string;
        github?: string;
    };
}

export interface OtpData {
  email?: string;
  password?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (userData: Partial<User>) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  showSettings: boolean;
  currentView: string;
  setCurrentView: (view: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleLogout: () => void;
  handleSettings: () => void;
  setShowSettings: (show: boolean) => void;
}

const defaultContext: AppContextType = {
  user: null,
  setUser: () => {},
  updateUser: () => {},
  isAuthenticated: false,
  showSettings: false,
  setIsAuthenticated: () => {},
  currentView: 'all',
  setCurrentView: () => {},
  sidebarOpen: false,
  setSidebarOpen: () => {},
  searchQuery: '',
  setSearchQuery: () => {},
  handleLogout: () => {},
  handleSettings: () => {},
  setShowSettings: () => {},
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
  const router = useRouter();
    const handleLogout = () => {
      // Clear all user data
      removeDataFromLocalStorage("token");
      removeDataFromLocalStorage("user");
      setUser(null);
      setIsAuthenticated(false);
      router.push("/login");
    };
  
    const [showSettings, setShowSettings] = useState(false);
  
    const handleSettings = () => {
      setShowSettings(true);
    };

  useEffect(() => {
  async function initializePersistedData() {
      try {
        const storedUser = getDataFromLocalStorage<User | string>('user');
        const storedToken = getDataFromLocalStorage<string>('token');
        
        if (storedUser && storedToken) {
          // Parse user data if it's a string
          const userData = typeof storedUser === 'string' ? JSON.parse(storedUser) : storedUser;
          setUser(userData);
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
  const updateUser = (userData: Partial<User>) => {
    if (user) {      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      // Update localStorage - store as object
      setDataToLocalStorage('user', updatedUser);
    }
  };

  return (
    <AppContext.Provider 
      value={{
        user,
        setUser,
        updateUser,
        isAuthenticated,
        setIsAuthenticated,
        currentView,
        setCurrentView,
        sidebarOpen,
        setSidebarOpen,
        searchQuery,
        setSearchQuery,
        handleLogout,
        handleSettings,
        showSettings,
        setShowSettings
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