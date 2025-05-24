// pages/dashboard.tsx
'use client';

import AddPasswordForm from '@/components/dashboard/AddPasswordForm';
import Header from '@/components/dashboard/Header';
import MobileNav from '@/components/dashboard/MobileNav';
import SearchBar from '@/components/dashboard/SearchBar';
import Sidebar from '@/components/dashboard/Sidebar';
import VaultList from '@/components/dashboard/VaultItems';
import { useVaultItems, } from '@/hooks/useVaultItems';
import { useApp } from '@/store/AppContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DashboardPage() {
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});
  const [showAddPassword, setShowAddPassword] = useState(false);
  const router = useRouter();
  const { setUser, setIsAuthenticated } = useApp();
  const { data: vaultData, isLoading, error } = useVaultItems();
  // const { data: vaultData, isLoading, error } = {data: {items :vaultItems}, isLoading: false, error: null}; // Placeholder for actual data fetching

  const handleLogout = () => {
    // Clear all user data
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
    router.push('/login');
  };

  const handleSettings = () => {
    // Implement settings logic
    console.log('Settings clicked');
  };

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header
        // onLogout={handleLogout}
        // onSettings={handleSettings}
        onAddNewPassword={() => setShowAddPassword(true)}
      />
      
      <MobileNav currentPath="dashboard" />
      
      <div className="flex h-[calc(100vh-4rem)] pt-16">
        <Sidebar
          onLogout={handleLogout}
          onSettings={handleSettings}
        />
        
        <main className="flex-1 p-4 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <SearchBar />
            <div className="mt-4">
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
                </div>
              ) : error ? (
                <div className="text-center text-red-400 py-8">
                  Failed to load vault items
                </div>
              ) : (
                <VaultList
                  items={vaultData?.items || []}
                  showPasswordMap={showPasswordMap}
                  onToggle={(id) => setShowPasswordMap(prev => ({ ...prev, [id]: !prev[id] }))}
                  onCopy={handleCopyText}
                />
              )}
            </div>
          </div>
        </main>
      </div>

      {showAddPassword && (
        <AddPasswordForm onClose={() => setShowAddPassword(false)} />
      )}
    </div>
  );
}
