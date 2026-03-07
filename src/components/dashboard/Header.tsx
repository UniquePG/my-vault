'use client';

import { usePWA } from '@/hooks/usePWA';
import { useApp } from '@/store/AppContext';
import { Download, KeyRound, LogOut, Menu, Settings, User } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onAddNewPassword?: () => void;
  isAddPassShow?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onAddNewPassword, isAddPassShow = true }) => {
  const { user, sidebarOpen, setSidebarOpen,handleSettings, handleLogout} = useApp();
  const { canInstall, install } = usePWA();

  const router = useRouter();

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
      <div className="flex items-center flex-1 cursor-pointer" onClick={() => router.push('/')}>
        <KeyRound className="h-6 w-6 text-indigo-500 mr-2 " />
        <span className="text-white text-lg font-semibold">My Vault</span>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        {canInstall && (
          <>
            {/* Desktop: full button */}
            <button
              onClick={install}
              className="hidden md:flex items-center px-3 py-1.5 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
            >
              <Download className="h-4 w-4 mr-1.5" />
              Install App
            </button>

            {/* Mobile: icon-only button */}
            <button
              onClick={install}
              className="flex md:hidden p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors"
            >
              <Download className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Add New Password Button - Hidden on mobile, shown as FAB instead */}
        {
          isAddPassShow &&
            <button 
              onClick={onAddNewPassword}
              className="hidden md:flex cursor-pointer items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors"
            >
              <span className="mr-2">+</span>
              Add Password
            </button>

        }

        {/* <button onClick={onSettings} className="p-2 hover:bg-gray-700 rounded-md">
          <Settings className="h-5 w-5 text-gray-300" />
        </button> */}        {/* Profile Section */}
        <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none">
            <div className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <span className="text-sm text-white">
                {user ? `${user.firstName} ${user.lastName}` : 'John Doe'}
              </span>
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-600">                {user?.profilePicture ? (
                  <Image 
                    src={user.profilePicture} 
                    alt="Profile" 
                    width={32} 
                    height={32} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-sm">
                    {user?.firstName?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48 bg-gray-800 border-gray-700">
            <DropdownMenuItem onClick={() => router.push('/profile')} className="text-white hover:bg-gray-700 cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleSettings} className="text-white hover:bg-gray-700 cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-gray-700" />
            <DropdownMenuItem onClick={() => { handleLogout() }} className="text-red-400 hover:bg-gray-700 hover:text-red-400 cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>


    </header>
  );
};

export default Header;