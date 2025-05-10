// components/VaultItems.tsx
'use client';
import { formatDistance } from 'date-fns';
import { Copy, Eye, EyeOff, Link, Star } from 'lucide-react';
import React from 'react';
import { VaultItemType } from '../../../types/Types';

interface VaultItemsProps {
  items: VaultItemType[];
  showPasswordMap: Record<string, boolean>;
  onToggle: (id: string) => void;
  onCopy: (text: string) => void;
}

const VaultItems: React.FC<VaultItemsProps> = ({
  items,
  showPasswordMap,
  onToggle,
  onCopy,
}) => {
  if (items.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No vault items found
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-gray-800 rounded-lg p-4 shadow-lg hover:bg-gray-750 transition-colors"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-semibold text-white truncate">
                  {item.title}
                </h3>
                {item.favorite && (
                  <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                )}
              </div>
              <p className="text-sm text-gray-400 truncate">{item.category}</p>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 ml-2 flex-shrink-0"
            >
              <Link className="w-5 h-5" />
            </a>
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
                    onClick={() => onCopy(item.password)}
                    className="text-indigo-400 hover:text-indigo-300 p-1"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onToggle(item.id)}
                    className="text-gray-400 hover:text-gray-300 p-1"
                  >
                    {showPasswordMap[item.id] ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-sm text-white font-mono">
                {showPasswordMap[item.id]
                  ? item.password
                  : '••••••••'}
              </p>
            </div>

            {item.notes && (
              <div className="flex flex-col space-y-1">
                <span className="text-sm text-gray-400">Notes</span>
                <p className="text-sm text-white break-words">
                  {item.notes}
                </p>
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
  );
};

export default VaultItems;
