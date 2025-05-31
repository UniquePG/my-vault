'use client';

import { usePWA } from '@/hooks/usePWA';
import { useApp } from '@/store/AppContext';
import { Download, KeyRound, Menu } from 'lucide-react';
import React from 'react';

interface HeaderProps {
  onAddNewPassword: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddNewPassword }) => {
  const { user, sidebarOpen, setSidebarOpen } = useApp();
  const { canInstall, install } = usePWA();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-black/20 backdrop-blur-lg flex items-center px-4 z-30 border-b border-gray-700">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden p-2 hover:bg-gray-700 rounded-md mr-2"
      >
        <Menu className="h-5 w-5 text-gray-300" />
      </button>

      {/* Brand */}
      <div className="flex items-center flex-1">
        <KeyRound className="h-6 w-6 text-indigo-500 mr-2" />
        <span className="text-white text-lg font-semibold">My Vault</span>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        {canInstall && (
          <button
            onClick={install}
            className="flex items-center px-3 py-1.5 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
          >
            <Download className="h-4 w-4 mr-1.5" />
            Install App
          </button>
        )}

        {/* Add New Password Button - Hidden on mobile, shown as FAB instead */}
        <button 
          onClick={onAddNewPassword}
          className="hidden md:flex cursor-pointer items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors"
        >
          <span className="mr-2">+</span>
          Add Password
        </button>

        {/* <button onClick={onSettings} className="p-2 hover:bg-gray-700 rounded-md">
          <Settings className="h-5 w-5 text-gray-300" />
        </button> */}

        {/* Profile Section */}
        <div className="hidden sm:flex items-center space-x-3">
          <span className="text-sm text-white">
            {user ? `${user.firstName} ${user.lastName}` : 'John Doe'}
          </span>
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-600">
            {user && user.firstName ? (
              <div className="w-full h-full flex items-center justify-center text-white text-sm">
                {user.firstName.charAt(0).toUpperCase()}
              </div>
            ) : null}
          </div>
        </div>

        {/* <button onClick={onLogout} className="p-2 hover:bg-gray-700 rounded-md">
          <LogOut className="h-5 w-5 text-red-500" />
        </button> */}
      </div>

      {/* Mobile Add Password FAB */}
      <button 
        onClick={onAddNewPassword}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center shadow-lg transition-colors"
      >
        <span className="text-white text-2xl">+</span>
      </button>
    </header>
  );
};

export default Header;