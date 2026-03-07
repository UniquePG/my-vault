import { BrowserCrypto } from "@/lib/browserCrypto";
import { AppContext } from "@/store/AppContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { VaultItemType } from "../../types/Types";
import axiosClient from "@/lib/axios";
import { useVaultItems } from "./useVaultItems";

interface UpdatePasswordPayload {
  oldPassword: string;
  newPassword: string;
  newEncryptionKey: string;
  newEncryptionSalt: string;
}

export const useUpdateMasterPassword = () => {
  const queryClient = useQueryClient();
  const { user, setUser } = useContext(AppContext);
  const { data } = useVaultItems();
    return useMutation({
    mutationFn: async ({ oldPassword, newPassword, newEncryptionKey, newEncryptionSalt }: UpdatePasswordPayload) => {      
      // Get all vault items that need re-encryption
      const vaultItems: VaultItemType[] = data?.items || [];

      // console.log("vaultItems_passwordUpdating", vaultItems);
      
      // Re-encrypt all vault items with the new encryption key
      const reEncryptedItems = await Promise.all(
        vaultItems.map(async (item) => {
          if (!user?.encryptionKey || !user?.encryptionSalt) {
            throw new Error("Missing current encryption salt");
          }          
          const reEncryptedPassword = await BrowserCrypto.reEncryptData(
            item.password,
            user.encryptionKey,
            user.encryptionSalt,
            newEncryptionKey,
            newEncryptionSalt
          );

          return {
            _id: item._id,
            password: reEncryptedPassword
          };
        })
      );

      // console.log("reEncryptedItems", reEncryptedItems);

      // Send the update to the server
      const response = await axiosClient.post('/vault/update-user-password', {
        oldPassword,
        newPassword,
        newEncryptionSalt,
        reEncryptedItems
      });      // Update the user context with new encryption credentials
      if (user) {
        setUser({
          ...user,
          password: newPassword,
          encryptionKey: newEncryptionKey,
          encryptionSalt: newEncryptionSalt
        });
      }

      return response.data;
    },
    onSuccess: () => {
      // Invalidate vault items query to refetch with new encryption
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    }
  });
};
