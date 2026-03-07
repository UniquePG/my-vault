'use client';

import axiosClient from '@/lib/axios';
import { getDataFromLocalStorage, removeDataFromLocalStorage, setDataToLocalStorage } from '@/utils/localStorageServices';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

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

export interface Category {
  id: string;
  categoryName: string;
  icon?: string;
  status: number;
  createdAt: string;
  updatedAt: string;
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
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  fetchCategories: () => Promise<void>;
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
  categories: [],
  setCategories: () => {},
  fetchCategories: async () => {},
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
  const [categories, setCategories] = useState<Category[]>([]);
  const router = useRouter();
    const handleLogout = () => {
      // Clear all user data
      removeDataFromLocalStorage("token");
      removeDataFromLocalStorage("user");
      setUser(null);
      setIsAuthenticated(false);
      setCategories([]);
      router.push("/login");
    };
  
    const [showSettings, setShowSettings] = useState(false);
  
    const handleSettings = () => {
      setShowSettings(true);
    };

    const fetchCategories = useCallback(async () => {
      try {
        const token = getDataFromLocalStorage<string>('token');
        if (!token) return;

        const response = await axiosClient.get('/category/list');
        if (response.data.code === 1 && response.data.data?.categories) {
          setCategories(response.data.data.categories);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }, []);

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
          // Fetch categories when user is authenticated
          await fetchCategories();
        } else {
          setUser(null);
          setIsAuthenticated(false);
          setCategories([]);
        }        

      } catch (error) {
        console.error('Error loading persisted data:', error);
        setUser(null);
        setIsAuthenticated(false);
        setCategories([]);
      }
    }

    initializePersistedData();



  }, [fetchCategories]);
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
        setShowSettings,
        categories,
        setCategories,
        fetchCategories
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