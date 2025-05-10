// components/MobileNav.tsx
'use client';
import { ChevronRight, X } from 'lucide-react';
import React from 'react';

interface MobileNavProps {
  open: boolean;
  onToggle: () => void;
  currentPath?: string;
}

const MobileNav: React.FC<MobileNavProps> = ({ open, onToggle, currentPath }) => {
  // Convert path to breadcrumb segments
  const breadcrumbs = currentPath?.split('/').filter(Boolean) || [];

  return (
    <div className={`fixed inset-0 bg-gray-800/50 backdrop-blur-sm z-40 transition-opacity md:hidden ${
      open ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}>
      {/* Close button */}
      <div className="absolute right-4 top-4">
        <button 
          onClick={onToggle}
          className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Breadcrumb navigation */}
      <div className="fixed top-16 left-0 right-0 px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center text-sm text-gray-300">
          <span className="text-indigo-400">My Vault</span>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              <ChevronRight className="h-4 w-4 mx-2 text-gray-500" />
              <span className={index === breadcrumbs.length - 1 ? 'text-white' : ''}>
                {crumb.charAt(0).toUpperCase() + crumb.slice(1)}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
