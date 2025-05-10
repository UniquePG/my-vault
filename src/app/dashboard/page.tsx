// pages/dashboard.tsx
'use client';
import AddPasswordForm from '@/components/dashboard/AddPasswordForm';
import Header from '@/components/dashboard/Header';
import MobileNav from '@/components/dashboard/MobileNav';
import SearchBar from '@/components/dashboard/SearchBar';
import Sidebar from '@/components/dashboard/Sidebar';
import VaultList from '@/components/dashboard/VaultItems';
import { useCallback, useState } from 'react';
import { VaultItemType } from '../../../types/Types';

const vaultItems: VaultItemType[] = [
  {
    id: '1',
    title: 'Gmail',
    username: 'user@gmail.com',
    password: 'pass123',
    url: 'https://mail.google.com',
    notes: 'Personal email',
    category: 'email',
    favorite: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'GitHub',
    username: 'developer_username',
    password: 'devP@ssw0rd!',
    url: 'https://github.com',
    notes: 'Work GitHub account',
    category: 'developer',
    favorite: true,
    updatedAt: '2025-04-10T09:15:00Z'
  },
  {
    id: '3',
    title: 'Netflix',
    username: 'movie_lover',
    password: 'netflixAndChill2025',
    url: 'https://netflix.com',
    notes: 'Personal subscription, renews on the 15th',
    category: 'entertainment',
    favorite: false,
    updatedAt: '2025-03-25T18:20:00Z'
  },
  {
    id: '4',
    title: 'Bank of America',
    username: 'secure_user',
    password: 'B@nk!ngS3cure',
    url: 'https://bankofamerica.com',
    notes: 'Primary checking account',
    category: 'financial',
    favorite: true,
    updatedAt: '2025-05-02T11:45:00Z'
  },
  {
    id: '5',
    title: 'Twitter',
    username: 'tweet_handle',
    password: 'Tw33tTw33t!',
    url: 'https://twitter.com',
    notes: 'Personal account',
    category: 'social',
    favorite: false,
    updatedAt: '2025-04-28T16:10:00Z'
  },
  // ...add more items as needed
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<string>('all');
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddPassword, setShowAddPassword] = useState(false);

  const onToggle = useCallback((id: string) => {
    setShowPasswordMap(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const onCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
  }, []);

  const handleLogout = useCallback(() => {
    // your logout logic here
  }, []);

  const handleSettings = useCallback(() => {
    // your settings logic here
  }, []);

  const filtered = vaultItems.filter(item => {
    const matchView =
      currentView === 'all'
        ? true
        : currentView === 'favorites'
        ? item.favorite
        : item.category === currentView;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.username.toLowerCase().includes(searchQuery.toLowerCase());
    return matchView && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header
        profileName="John Doe"
        profileImage={undefined}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onAddNewPassword={() => setShowAddPassword(true)}
      />
      <MobileNav 
        open={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentPath="dashboard"
      />
      
      <div className="flex h-[calc(100vh-4rem)] pt-16">
        <Sidebar
          open={sidebarOpen}
          currentView={currentView}
          onSetView={setCurrentView}
          profileName="John Doe"
          onLogout={handleLogout}
          onSettings={handleSettings}
        />
        
        <main className="flex-1 p-4 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
            <div className="mt-4">
              <VaultList
                items={filtered}
                showPasswordMap={showPasswordMap}
                onToggle={onToggle}
                onCopy={onCopy}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Add Password Modal */}
      {showAddPassword && (
        <AddPasswordForm onClose={() => setShowAddPassword(false)} />
      )}
    </div>
  );
}
