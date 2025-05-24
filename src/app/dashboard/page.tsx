// pages/dashboard.tsx
'use client';

import AddPasswordForm from '@/components/dashboard/AddPasswordForm';
import Header from '@/components/dashboard/Header';
import MobileNav from '@/components/dashboard/MobileNav';
import SearchBar from '@/components/dashboard/SearchBar';
import Sidebar from '@/components/dashboard/Sidebar';
import VaultList from '@/components/dashboard/VaultItems';
import CommonLoader from '@/components/loaders/CommonLoader';
import { useVaultItems } from '@/hooks/useVaultItems';
import { useApp } from '@/store/AppContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DashboardPage() {
  const [showAddPassword, setShowAddPassword] = useState(false);
  const router = useRouter();
  const { setUser, setIsAuthenticated } = useApp();
  const { data: vaultData, isLoading, error } = useVaultItems();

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
    <div className="min-h-screen bg-gray-900">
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
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <SearchBar />
              <div className="mt-4">
                {isLoading ? (
                  <CommonLoader />
                ) : error ? (
                  <div className="text-center text-red-400 py-8">
                    Failed to load vault items
                  </div>
                ) : (                  
                  <VaultList
                    items={vaultData?.items || []}
                    // showPasswordMap={showPasswordMap}
                    // onToggle={(id, decryptedPassword) => {
                    //   setShowPasswordMap(prev => ({
                    //     ...prev,
                    //     [id]: !prev[id] ? decryptedPassword || true : false
                    //   }));
                    // }}
                    onCopy={handleCopyText}
                  />
                )}
              </div>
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
