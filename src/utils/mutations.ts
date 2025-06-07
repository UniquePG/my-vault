import axiosClient from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { UpdateVaultItemType, VaultItemType } from "../../types/Types";
import { LoginCredentials, LoginResponse, SignupCredentials, SignupResponse, UpdateProfileResponse, VaultItemInput } from "./interfaces";
import { setDataToLocalStorage } from "./localStorageServices";

// Authentication Mutations
export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const response = await axiosClient.post('/auth/login', credentials);

      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Login failed');
      }

      return { ...response.data.data, password: credentials.password };
    }
  });
};

export const useSignupMutation = () => {
  const router = useRouter();
  // const {setEmail} = useApp();
  
  return useMutation({
    mutationFn: async (credentials: SignupCredentials): Promise<SignupResponse> => {
      const response = await axiosClient.post('/auth/register', credentials);
      return {...response.data.data, password: credentials.password};
    },
    onSuccess: (data) => {
      // console.log("signupsuccess", data);
      
      // setEmail(data.user.email);
      setDataToLocalStorage('otpData', {email: data.user.email, password: data.password});
      router.push('/verify-otp');
    },
  });
};

// Vault Item Mutations
export const useAddVaultItemMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: VaultItemInput): Promise<VaultItemType> => {
      const response = await axiosClient.post('/vault/add', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    },
  });
};

export const useUpdateVaultItemMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ data }: {data: Partial<UpdateVaultItemType> }) => {
      const response = await axiosClient.put(`/vault/edit/`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    },
  });
};

export const useDeleteVaultItemMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosClient.delete(`/vault/delete/`, {
        data: { id }
      } );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    },
  });
};

export const useToggleFavoriteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, isFavourite }: { id: string; isFavourite: boolean }): Promise<VaultItemType> => {
      const response = await axiosClient.put(`/vault/edit/`, { 
        id, 
        isFavourite: !isFavourite 
      });
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    },
  });
};

export const useVerifyPasswordMutation = () => {
  return useMutation({
    mutationFn: async (password: string) => {
      const response = await axiosClient.post('/auth/verify-password', { password });
      return response.data;
    }
  });
};

interface UpdatePasswordInput {
  oldPassword: string;
  newPassword: string;
}

export const useUpdatePasswordMutation = () => {
  return useMutation({
    mutationFn: async (data: UpdatePasswordInput) => {
      const response = await axiosClient.post('/auth/update-password', data);
      return response.data;
    }
  });
};

interface UpdateMasterPasswordResponse {
  success: boolean;
  message: string;
}

interface UpdateMasterPasswordPayload {
  oldPassword: string;
  newPassword: string;
  newEncryptionSalt: string;
  reEncryptedItems: Array<{
    _id: string;
    password: {
      data: string;
      iv: string;
    };
  }>;
}

export const useUpdateMasterPasswordMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (payload: UpdateMasterPasswordPayload): Promise<UpdateMasterPasswordResponse> => {
      const response = await axiosClient.post('/vault/update-user-password', payload);
      
      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Failed to update master password');
      }

      return response.data.data;
    },
    onSuccess: () => {
      // Invalidate and refetch vault items after password update
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
    },
  });
};

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData): Promise<UpdateProfileResponse> => {
      const response = await axiosClient.put('/profile/update', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Profile update failed');
      }

      return {...response.data.data};
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};

// Profile Stats Mutation
export const useUserStatsMutation = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await axiosClient.get('/profile/stats');
      return response.data;
    },
  });
};


