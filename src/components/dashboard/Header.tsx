// components/Header.tsx
'use client';
import { KeyRound, Menu } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface HeaderProps {
  profileName: string;
  profileImage?: string;
  onToggleSidebar: () => void;
  onAddNewPassword: () => void;
}

const Header: React.FC<HeaderProps> = ({
  profileName,
  profileImage,
  onToggleSidebar,
  onAddNewPassword,
}) => (
  <>
    {/* Fixed Header */}
    <header className="fixed top-0 left-0 right-0 h-16 bg-gray-800 flex items-center px-4 z-30 border-b border-gray-700">
      {/* Mobile Menu Toggle */}
      <button
        onClick={onToggleSidebar}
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
        {/* Add New Password Button - desktop only */}
        <button
          onClick={onAddNewPassword}
          className="hidden md:flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors"
        >
          <span className="mr-2">+</span>
          Add Password
        </button>

        {/* Profile Section */}
        <div className="hidden sm:flex items-center space-x-3">
          <span className="text-sm text-white">{profileName}</span>
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-600">
            {profileImage ? (
              <Image
                src={profileImage}
                alt={profileName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white text-sm">
                {profileName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>

    {/* ✅ Mobile Add Password FAB - separate from header, positioned absolutely */}
    <button
      onClick={onAddNewPassword}
      className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white text-2xl rounded-full shadow-lg z-40"
    >
      +
    </button>
  </>
);

export default Header;
