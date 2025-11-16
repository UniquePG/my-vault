'use client';

import { useApp } from '@/store/AppContext';
// components/dashboard/Sidebar.tsx
import { Folder, FolderPlus, Home, LogOut, Settings, Star } from 'lucide-react';
import React from 'react';

interface SidebarProps {
  onLogout: () => void;
  onSettings: () => void;
  onCreateCategory: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  onLogout,
  onSettings,
  onCreateCategory
}) => {
  const { currentView, setCurrentView,  sidebarOpen, setSidebarOpen, categories } = useApp();

  // const menuItems = categories.map((category) => ({
  //   id: category.id,
  //   label: category.categoryName,
  //   icon: <Folder className="w-5 h-5" />
  // }));
  
  const menuItems = [
    { id: 'all', label: 'All Items', icon: <Home className="w-5 h-5" /> },
    { id: 'favorites', label: 'Favorites', icon: <Star className="w-5 h-5" /> },
    ...categories.map((category) => ({
      id: category.id.toString(),
      label: category.categoryName,
      icon: <Folder className="w-5 h-5" />
    }))
    
  ];

  const HandleMenuItemClick = (id: string) => {
    console.log("iddd", id)
    setCurrentView(id);
    setSidebarOpen(!sidebarOpen); // Close sidebar on item click
  }

  return (
    <aside 
      className={`fixed inset-y-0 left-0 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 z-40 w-64 bg-black/40 backdrop-blur-xl transition-transform duration-300 ease-in-out`}
    >
      <div className="h-full flex flex-col">
        <nav className="flex-1 px-2 py-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => HandleMenuItemClick(item.id)}
              className={`w-full flex items-center px-4 py-2 text-sm rounded-lg transition-colors ${
                currentView === item.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700 space-y-2">
          <button
            onClick={onCreateCategory}
            className="w-full flex items-center px-4 py-2 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
          >
            <FolderPlus className="w-5 h-5 mr-3" />
            Create Category
          </button>
          <button
            onClick={onSettings}
            className="w-full flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
          >
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-2 text-sm text-red-400 hover:bg-gray-700 rounded-lg"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
