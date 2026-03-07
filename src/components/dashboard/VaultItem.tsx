// components/VaultItem.tsx
'use client';
import { BrowserCrypto } from '@/lib/browserCrypto';
import { AppContext } from '@/store/AppContext';
import { Copy, Edit, Eye, EyeOff, Globe, Star, Trash2, User } from 'lucide-react';
import React, { useContext, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { VaultItemType } from '../../../types/Types';
import { getCategoryIcon, KeyIcon } from './Icons';

interface VaultItemProps {
  item: VaultItemType;
  showPassword: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
}

const VaultItem: React.FC<VaultItemProps> = ({ item, showPassword, onToggle, onCopy }) => {
  const [decryptedPassword, setDecryptedPassword] = useState<string>("");
  const { user } = useContext(AppContext);
    useEffect(() => {
    const decryptData = async () => {
      if (showPassword && user?.encryptionKey && user?.encryptionSalt) {
        try {
          const password = await BrowserCrypto.decryptData(
            item.password,
            user.encryptionKey,
            user.encryptionSalt
          );
          setDecryptedPassword(password.decryptedPassword);
        } catch (error) {
          toast.error("Failed to decrypt password");
          console.error("Decryption error:", error);
        }
      } else {
        setDecryptedPassword("");
      }
    };

    decryptData();
  }, [showPassword, item, user]);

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
        <div className="flex items-center mb-2">
          <User className="h-4 w-4 text-gray-400 mr-2" />
          <span className="text-sm text-gray-300">{item.username}</span>
          <button onClick={() => onCopy(item.username)} className="ml-2">
            <Copy className="h-4 w-4 text-gray-400 hover:text-white" />
          </button>
        </div>
        <div className="flex items-center mb-2">
          <KeyIcon className="h-4 w-4 text-gray-400 mr-2" />
          <span className="text-sm text-gray-300">
            {showPassword ? decryptedPassword : '••••••••'}
          </span>
          <button onClick={() => onCopy(decryptedPassword)} className="ml-2">
            <Copy className="h-4 w-4 text-gray-400 hover:text-white" />
          </button>
          <button onClick={onToggle} className="ml-2">
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-400 hover:text-white" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400 hover:text-white" />
            )}
          </button>
        </div>
      </div>
    </li>
  );
};

export default VaultItem;
