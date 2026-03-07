/* eslint-disable @typescript-eslint/no-explicit-any */
// components/VaultItems.tsx
"use client";

// import { decryptVaultPassword } from "@/app/actions/decryptPassword";
import { Shimmer } from "@/components/ui/shimmer";
import { BrowserCrypto, EncryptedData } from "@/lib/browserCrypto";
import { AppContext, useApp } from "@/store/AppContext";
import { useDeleteVaultItemMutation, useToggleFavoriteMutation } from "@/utils/mutations";
import { formatDistance } from "date-fns";
import { Copy, Eye, EyeOff, Link, Pencil, Star, Trash2 } from "lucide-react";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { VaultItemType } from "../../../types/Types";
import DeleteVaultItemDialog from "./DeleteVaultItemDialog";
import VaultItemSkeleton from "./VaultItemSkeleton";
import VerifyPasswordDialog from "./VerifyPasswordDialog";

interface PasswordState {
  [key: string]: {
    isVisible: boolean;
    decryptedValue: string | null;
  };
}

interface VaultItemsProps {
  items: VaultItemType[];
  onCopy: (text: string) => void;
  setItemToEdit: React.Dispatch<React.SetStateAction<VaultItemType | null>>;

}

const VaultItems: React.FC<VaultItemsProps> = ({ items, onCopy, setItemToEdit }) => {
  const { currentView, searchQuery } = useApp();
  const [passwordStates, setPasswordStates] = useState<PasswordState>({});
  const [pendingDecrypt, setPendingDecrypt] = useState<{
    itemId: string;
    password: EncryptedData;
  } | null>(null);
  const [itemToDelete, setItemToDelete] = useState<VaultItemType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const deleteVaultItemMutation = useDeleteVaultItemMutation();
  const toggleFavoriteMutation = useToggleFavoriteMutation();
  const { user } = useContext(AppContext);

  // Simulate loading state for demonstration
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (currentView !== "all") {
        if (currentView === "favorites" && !item.isFavourite) {
          return false;
        } else if (
          currentView !== "favorites" &&
          item.category !== currentView
        ) {
          return false;
        }
      }

      if (searchQuery) {
        const search = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(search) ||
          item.username.toLowerCase().includes(search) ||
          (item.notes && item.notes.toLowerCase().includes(search)) ||
          (item.categoryName  && item.categoryName.toLowerCase().includes(search))
        );
      }

      return true;
    });
  }, [items, currentView, searchQuery]);

  const handlePasswordClick = (id: string, password: EncryptedData) => {
    if (!passwordStates[id]?.isVisible) {
      setPasswordStates((prev) => ({
        ...prev,
        [id]: {
          isVisible: true,
          decryptedValue: prev[id]?.decryptedValue || null,
        },
      }));
      setPendingDecrypt({ itemId: id, password });
    } else {
      setPasswordStates((prev) => ({
        ...prev,
        [id]: {
          isVisible: false,
          decryptedValue: null, // Clear decrypted value when hiding
        },
      }));
    }
  };

  const handleVerifyPassword = async (masterPassword: string) => {
    if (!pendingDecrypt) return;

    try {      // First, generate encryption key from master password

      const encryptionKey = await BrowserCrypto.generateEncryptionKey(
        masterPassword,
        user?.encryptionSalt || ""
      );

      // console.log("deccckeyss ", pendingDecrypt.password, encryptionKey, user);
      const result = await BrowserCrypto.decryptData(
        pendingDecrypt.password,
        encryptionKey,
        user?.encryptionSalt || "",
      );

      // console.log("resulttt", result);
      

      if (result.success && result.decryptedPassword) {
        setPasswordStates((prev) => ({
          ...prev,
          [pendingDecrypt.itemId]: {
            isVisible: true,
            decryptedValue: result.decryptedPassword,
          },
        }));

      }else{
        toast.error("Failed to decrypt password");
      }
    } finally {
      setPendingDecrypt(null);
    }
  };

  const handleEdit = (item: VaultItemType) => {
    setItemToEdit(item);
  };

  const handleDelete = (item: VaultItemType) => {
    setItemToDelete(item);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;

    try {
      await deleteVaultItemMutation.mutateAsync(itemToDelete._id);
      toast.success("Item deleted successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete item");
    }
  };

  const handleToggleFavorite = async (item: VaultItemType) => {
    try {
      await toggleFavoriteMutation.mutateAsync({ 
        id: item._id, 
        isFavourite: item.isFavourite 
      });
      toast.success(item.isFavourite ? 'Removed from favorites' : 'Added to favorites');
    } catch (e) {
      console.log("err", e);
      toast.error('Failed to update favorite status');
    }
  };

  if (isLoading) {
    return (
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, index) => (
          <VaultItemSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="bg-gray-500/30 rounded-full p-4 mb-4">
          <svg
            className="w-12 h-12 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">
          No vault items found
        </h3>
        <p className="text-gray-400 text-center">
          Add your first password or try a different search
        </p>
      </div>
    );
  }
  // console.log("filteredItems", filteredItems);
  

  return (
    <>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const passwordState = passwordStates[item._id] || {
            isVisible: false,
            decryptedValue: null,
          };

          return (
            <div
              key={item._id}
              className="group relative bg-gray-800/40 backdrop-blur-sm rounded-xl overflow-hidden transition-all duration-300 hover:bg-gray-700/40 hover:shadow-lg hover:shadow-indigo-500/10 border border-gray-700/50 flex flex-col"
            >
              <Shimmer />
              {/* Header Section */}
              <div className="p-4 border-b border-gray-700/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0 mr-4">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium text-white truncate group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </h3>
                      {/* Favorite Button */}
                      <button
                        onClick={() => handleToggleFavorite(item)}
                        className="group-hover:opacity-100 transition-opacity"
                        title={item.isFavourite ? "Remove from favorites" : "Add to favorites"}
                      >
                        <Star 
                          className={`w-4 h-4 ${
                            item.isFavourite 
                              ? "text-yellow-400 fill-yellow-400" 
                              : "text-gray-400 hover:text-yellow-400"
                          }`} 
                        />
                      </button>
                    </div>
                    <p className="text-sm text-gray-400 truncate mt-0.5">
                      {item.categoryName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 p-2 rounded-lg bg-gray-700/30 text-indigo-400 hover:text-indigo-300 hover:bg-gray-700/50 transition-all group-hover:bg-gray-700/50"
                      >
                        <Link className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-shrink-0 p-2 rounded-lg bg-gray-700/30 text-indigo-400 hover:text-indigo-300 hover:bg-gray-700/50 transition-all"
                      title="Edit item"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item)}
                      className="flex-shrink-0 p-2 rounded-lg bg-gray-700/30 text-red-400 hover:text-red-300 hover:bg-gray-700/50 transition-all"
                      title="Delete item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>{" "}
              {/* Content Section */}
              <div className="p-4 space-y-4 flex-1">
                {/* Username Field */}
                <div className="group/field relative">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-400">
                      Username
                    </span>
                    <button
                      onClick={() => onCopy(item.username)}
                      className="md:opacity-0 group-hover/field:opacity-100 p-1.5 rounded-lg bg-gray-700/30 text-indigo-400 hover:text-indigo-300 hover:bg-gray-700/50 transition-all"
                      title="Copy username"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="relative bg-gray-700/20 rounded-lg px-3 py-2 overflow-hidden group-hover:bg-gray-700/30 transition-colors">
                    <p className="text-sm text-white/90 font-medium truncate">
                      {item.username}
                    </p>
                    <Shimmer className="group-hover/field:translate-x-0" />
                  </div>
                </div>

                {/* Password Field */}
                <div className="group/field relative">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-400">
                      Password
                    </span>
                    <div className="flex items-center space-x-1 opacity-100 md:opacity-0 md:group-hover/field:opacity-100 transition-opacity">
                      <button
                        onClick={() =>
                          onCopy(passwordState.decryptedValue || item.password.data)
                        }
                        className="p-1.5 rounded-lg bg-gray-700/30 text-indigo-400 hover:text-indigo-300 hover:bg-gray-700/50 transition-all"
                        title="Copy password"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          handlePasswordClick(item._id, item.password)
                        }
                        className="p-1.5 rounded-lg bg-gray-700/30 text-indigo-400 hover:text-indigo-300 hover:bg-gray-700/50 transition-all"
                        title={
                          passwordState.isVisible
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {passwordState.isVisible ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="relative bg-gray-700/20 rounded-lg px-3 py-2 overflow-hidden group-hover:bg-gray-700/30 transition-colors">
                    <p className="text-sm text-white/90 font-medium font-mono tracking-wider">
                      {passwordState.isVisible
                        ? passwordState.decryptedValue || "••••••••"
                        : "••••••••"}
                    </p>
                    <Shimmer className="group-hover/field:translate-x-0" />
                  </div>
                </div>

                {/* Notes Field */}
                {item.notes && (
                  <div className="group/field relative">
                    <span className="block text-sm font-medium text-gray-400 mb-1.5">
                      Notes
                    </span>
                    <div className="relative bg-gray-700/20 rounded-lg px-3 py-2 overflow-hidden group-hover:bg-gray-700/30 transition-colors">
                      <p className="text-sm text-white/80 break-words max-h-24 overflow-y-auto">
                        {item.notes}
                      </p>
                      <Shimmer className="group-hover/field:translate-x-0" />
                    </div>
                  </div>
                )}
              </div>
              {/* Footer Section */}
              <div className="mt-auto px-4 py-3 bg-gray-700/20 text-xs text-gray-400">
                Updated{" "}
                {formatDistance(new Date(item.updatedAt), new Date(), {
                  addSuffix: true,
                })}
              </div>
            </div>
          );
        })}
      </div>

      <VerifyPasswordDialog
        isOpen={!!pendingDecrypt}
        onClose={() => {
          setPendingDecrypt(null);
          setPasswordStates((prev) => {
            const newStates = { ...prev };
            if (pendingDecrypt) {
              newStates[pendingDecrypt.itemId] = {
                isVisible: false,
                decryptedValue: null,
              };
            }
            return newStates;
          });
        }}
        onVerified={handleVerifyPassword}
      />

      <DeleteVaultItemDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirmDelete={handleConfirmDelete}
        itemTitle={itemToDelete?.title || ""}
      />


    </>
  );
};

export default VaultItems;
