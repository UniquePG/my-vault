// pages/dashboard.tsx
"use client";

import AddPasswordForm from "@/components/dashboard/AddPasswordForm";
import Header from "@/components/dashboard/Header";
import MobileNav from "@/components/dashboard/MobileNav";
import SearchBar from "@/components/dashboard/SearchBar";
import Sidebar from "@/components/dashboard/Sidebar";
import UpdatePasswordDialog from "@/components/dashboard/UpdatePasswordDialog";
import VaultItems from "@/components/dashboard/VaultItems";
import { useVaultItems } from "@/hooks/useVaultItems";
import { useApp } from "@/store/AppContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { VaultItemType } from "../../../types/Types";
import { removeDataFromLocalStorage } from "@/utils/localStorageServices";

export default function DashboardPage() {
  const [showAddPassword, setShowAddPassword] = useState(false);
  const router = useRouter();
  const { setUser, setIsAuthenticated } = useApp();
  const { data: vaultData, error } = useVaultItems();
    const [itemToEdit, setItemToEdit] = useState<VaultItemType | null>(null);
  

  const handleLogout = () => {
    // Clear all user data
    removeDataFromLocalStorage("token");
    removeDataFromLocalStorage("user");
    setUser(null);
    setIsAuthenticated(false);
    router.push("/login");
  };

  const [showSettings, setShowSettings] = useState(false);

  const handleSettings = () => {
    setShowSettings(true);
  };

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy text:", err);
      toast.error("Failed to copy text");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 5000,
          style: {
            background: "#1F2937",
            color: "#fff",
          },
          success: {
            iconTheme: {
              primary: "#10B981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <Header onAddNewPassword={() => setShowAddPassword(true)} />
      <MobileNav currentPath="dashboard" />
      <div className="flex h-[100vh] pt-16">
        <Sidebar onLogout={handleLogout} onSettings={handleSettings} />

        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="bg-black-20 backdrop-blur-sm rounded-lg shadow-lg p-4 md:p-6">
              <SearchBar />
            </div>

            <div className="bg-black/20 backdrop-blur-sm rounded-lg shadow-lg p-4 md:p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white">
                  Your Vault
                </h2>
                <p className="text-gray-400 mt-1">
                  Securely manage your passwords and sensitive information
                </p>
              </div>

              {error ? (
                <div className="text-center text-red-400 py-8 bg-red-400/10 rounded-lg">
                  <p className="text-lg font-medium">
                    Failed to load vault items
                  </p>
                  <p className="text-sm mt-2">Please try refreshing the page</p>
                </div>
              ) : (
                <VaultItems
                  items={vaultData?.items || []}
                  onCopy={handleCopyText}
                  setItemToEdit={setItemToEdit}
                />
              )}
            </div>
          </div>
        </main>
      </div>{" "}
            {/* Mobile Add Password FAB */}
      <button 
        onClick={() => setShowAddPassword(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center shadow-lg transition-colors"
      >
        <span className="text-white text-2xl">+</span>
      </button>
      {showAddPassword && (
        <AddPasswordForm onClose={() => setShowAddPassword(false)} />
      )}

      {itemToEdit && (
        <AddPasswordForm
          itemToEdit={itemToEdit}
          onClose={() => setItemToEdit(null)}
        />
      )}

      <UpdatePasswordDialog
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}
