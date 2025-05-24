// components/VaultItems.tsx
'use client';

import { decryptVaultPassword } from '@/app/actions/decryptPassword';
import { useApp } from '@/store/AppContext';
import { formatDistance } from 'date-fns';
import { Copy, Eye, EyeOff, Link, Star } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { VaultItemType } from '../../../types/Types';
import VerifyPasswordDialog from './VerifyPasswordDialog';

interface VaultItemsProps {
  items: VaultItemType[];
  onCopy: (text: string) => void;
}

const VaultItems: React.FC<VaultItemsProps> = ({
  items,
  onCopy,
}) => {
  const { currentView, searchQuery } = useApp();
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean | string>>({});
  const [pendingPasswordId, setPendingPasswordId] = useState<Record<string, string | null>>({});
  const [decryptedPasswords, setDecryptedPasswords] = useState<Record<string, string | null>>({});

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Filter by category/view
      if (currentView !== 'all') {
        if (currentView === 'favorites' && !item.isFavourite) {
          return false;
        } else if (currentView !== 'favorites' && item.category !== currentView) {
          return false;
        }
      }

      // Filter by search query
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
    if (!showPasswordMap[id]) {
      setShowPasswordMap(prev => ({
        ...prev,
        [id]: true // Show the password
      }));  
      
      setPendingPasswordId({ itemId: id, password: password });
    } else {
      // Clear the decrypted password when hiding it
      setDecryptedPasswords(prev => {
        const newPasswords = { ...prev };
        delete newPasswords[id];
        return newPasswords;
      });
      setShowPasswordMap(prev => ({
        ...prev,
        [id]: false // Hide the password
      }));
      setPendingPasswordId({}); // Reset pending password ID
    }
  };

  const handleDecryptPassword = async (masterPassword: string) => {
    if (!pendingPasswordId.itemId || !pendingPasswordId.password) {
      console.error("Missing required decryption parameters");
      return;
    }

    const decryptedPassword = await decryptVaultPassword(
      pendingPasswordId.itemId, 
      pendingPasswordId.password, 
      masterPassword
    );

    console.log("Decrypted password result:", decryptedPassword);
    
    if (decryptedPassword.success) {
      // Update the decrypted passwords state
      setDecryptedPasswords(prev => ({
        ...prev,
        [String(pendingPasswordId.itemId)]: decryptedPassword.decryptedPassword
      }));
      
      // Toggle the visibility and pass the decrypted password
      
      // Reset the pending password state
      setPendingPasswordId({});
    } else {
      console.error("Failed to decrypt password:", decryptedPassword.error);
    }
  }


  if (filteredItems.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No vault items found
      </div>
    );
  }

  console.log("filteredItems", filteredItems);
  console.log("decryptedPasswords", decryptedPasswords, showPasswordMap);
  

  return (
    <>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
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
                      onClick={() => onCopy(
                        showPasswordMap[item._id] 
                          ? (decryptedPasswords[item._id] || item.password)
                          : item.password
                      )}
                      className="text-indigo-400 hover:text-indigo-300 p-1"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handlePasswordClick(item._id, item.password)}
                      className="text-gray-400 hover:text-gray-300 p-1"
                    >
                      {showPasswordMap[item._id] ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-sm text-white font-mono">
                  {showPasswordMap[item._id] 
                    ? (decryptedPasswords[item._id] || '••••••••')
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
        ))}
      </div>

      <VerifyPasswordDialog
        isOpen={!!pendingPasswordId.itemId}
        onClose={() => setPendingPasswordId({})}
        onVerified={handleDecryptPassword}
      />
    </>
  );
};

export default VaultItems;
