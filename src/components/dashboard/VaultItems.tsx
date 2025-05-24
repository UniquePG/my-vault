// components/VaultItems.tsx
'use client';

import { decryptVaultPassword } from '@/app/actions/decryptPassword';
import { useApp } from '@/store/AppContext';
import { formatDistance } from 'date-fns';
import { Copy, Eye, EyeOff, Link, Star } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { VaultItemType } from '../../../types/Types';
import VerifyPasswordDialog from './VerifyPasswordDialog';

interface PasswordState {
  [key: string]: {
    isVisible: boolean;
    decryptedValue: string | null;
  };
}

interface VaultItemsProps {
  items: VaultItemType[];
  onCopy: (text: string) => void;
}

const VaultItems: React.FC<VaultItemsProps> = ({ items, onCopy }) => {
  const { currentView, searchQuery } = useApp();
  const [passwordStates, setPasswordStates] = useState<PasswordState>({});
  const [pendingDecrypt, setPendingDecrypt] = useState<{ itemId: string; password: string } | null>(null);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      if (currentView !== 'all') {
        if (currentView === 'favorites' && !item.isFavourite) {
          return false;
        } else if (currentView !== 'favorites' && item.category !== currentView) {
          return false;
        }
      }

      if (searchQuery) {
        const search = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(search) ||
          item.username.toLowerCase().includes(search) ||
          (item.notes && item.notes.toLowerCase().includes(search))
        );
      }

      return true;
    });
  }, [items, currentView, searchQuery]);

  const handlePasswordClick = (id: string, password: string) => {
    if (!passwordStates[id]?.isVisible) {
      setPasswordStates(prev => ({
        ...prev,
        [id]: {
          isVisible: true,
          decryptedValue: prev[id]?.decryptedValue || null
        }
      }));
      setPendingDecrypt({ itemId: id, password });
    } else {
      setPasswordStates(prev => ({
        ...prev,
        [id]: {
          isVisible: false,
          decryptedValue: null // Clear decrypted value when hiding
        }
      }));
    }
  };

  const handleVerifyPassword = async (masterPassword: string) => {
    if (!pendingDecrypt) return;
    
    try {
      const result = await decryptVaultPassword(
        pendingDecrypt.itemId,
        pendingDecrypt.password,
        masterPassword
      );

      if (result.success && result.decryptedPassword) {
        setPasswordStates(prev => ({
          ...prev,
          [pendingDecrypt.itemId]: {
            isVisible: true,
            decryptedValue: result.decryptedPassword
          }
        }));
      }
    } finally {
      setPendingDecrypt(null);
    }
  };

  if (filteredItems.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No vault items found
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const passwordState = passwordStates[item._id] || { isVisible: false, decryptedValue: null };
          
          return (
            <div
              key={item._id}
              className="bg-gray-800 rounded-lg p-4 shadow-lg hover:bg-gray-750 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-white truncate">
                      {item.title}
                    </h3>
                    {item.isFavourite && (
                      <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-gray-400 truncate">{item.category}</p>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 ml-2 flex-shrink-0"
                  >
                    <Link className="w-5 h-5" />
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Username</span>
                    <button
                      onClick={() => onCopy(item.username)}
                      className="text-indigo-400 hover:text-indigo-300 p-1"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-white truncate">{item.username}</p>
                </div>

                <div className="flex flex-col space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Password</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onCopy(passwordState.decryptedValue || item.password)}
                        className="text-indigo-400 hover:text-indigo-300 p-1"
                        title="Copy password"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handlePasswordClick(item._id, item.password)}
                        className="text-gray-400 hover:text-gray-300 p-1"
                        title={passwordState.isVisible ? "Hide password" : "Show password"}
                      >
                        {passwordState.isVisible ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-white font-mono">
                    {passwordState.isVisible 
                      ? (passwordState.decryptedValue || '••••••••')
                      : '••••••••'
                    }
                  </p>
                </div>

                {item.notes && (
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-gray-400">Notes</span>
                    <p className="text-sm text-white break-words">{item.notes}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-700">
                <p className="text-xs text-gray-500">
                  Updated {formatDistance(new Date(item.updatedAt), new Date(), { addSuffix: true })}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <VerifyPasswordDialog
        isOpen={!!pendingDecrypt}
        onClose={() => {setPendingDecrypt(null); setPasswordStates(prev => {
          const newStates = { ...prev };
          if (pendingDecrypt) {
            newStates[pendingDecrypt.itemId] = {
              isVisible: false,
              decryptedValue: null
            };
          }
          return newStates;
        })}
        }
        onVerified={handleVerifyPassword}
      />
    </>
  );
};

export default VaultItems;
