// components/VaultItem.tsx
'use client';
import { Copy, Edit, Eye, EyeOff, FileText, Globe, Star, Trash2, User } from 'lucide-react';
import React from 'react';
// import { VaultItem as VaultItemType } from '../types';
import { VaultItemType } from '../../../types/Types';
import { getCategoryIcon, KeyIcon } from './Icons';

interface VaultItemProps {
  item: VaultItemType;
  showPassword: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
}

const VaultItem: React.FC<VaultItemProps> = ({ item, showPassword, onToggle, onCopy }) => {
  const formatDate = (dateString: string) =>
    new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(dateString));

  return (
    <li className="py-4 hover:bg-gray-800 rounded-lg px-4 group">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center">
            {getCategoryIcon(item.category)}
          </div>
          <div className="ml-4">
            <div className="flex items-center">
              <h2 className="text-sm font-medium text-white">{item.title}</h2>
              {item.isFavourite && <Star className="ml-2 h-4 w-4 text-yellow-400" />}
            </div>
            <div className="flex items-center text-sm text-gray-400">
              <Globe className="mr-1.5 h-4 w-4" />
              <span className="truncate">{item.url}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-400">Updated {formatDate(item.updatedAt)}</span>
          <div className="md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center space-x-2">
            <button>
              <Edit className="h-4 w-4 text-gray-400 hover:text-white" />
            </button>
            <button>
              <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 ml-14 bg-gray-900 rounded-md p-3">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center">
            <User className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-sm text-gray-300">{item.username}</span>
          </div>
          <button onClick={() => onCopy(item.username)} className="md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <Copy className="h-4 w-4 text-gray-400 hover:text-white" />
          </button>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <KeyIcon className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-sm text-gray-300">
              {showPassword ? item.password : '••••••••••••'}
            </span>
          </div>
          <div className="flex space-x-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <button onClick={onToggle}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button onClick={() => onCopy(item.password)}>
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>
        {item.notes && (
          <div className="mt-2 pt-2 border-t border-gray-700 flex items-start">
            <FileText className="h-4 w-4 text-gray-400 mr-2 mt-0.5" />
            <span className="text-xs text-gray-400">{item.notes}</span>
          </div>
        )}
      </div>
    </li>
  );
};

export default VaultItem;
