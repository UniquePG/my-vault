import axiosClient from "@/lib/axios";
import { useApp } from "@/store/AppContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { UpdateVaultItemType, VaultItemType } from "../../types/Types";
import { LoginCredentials, LoginResponse, SignupCredentials, SignupResponse, VaultItemInput } from "./interfaces";

// Authentication Mutations
export const useLoginMutation = () => {
  const router = useRouter();
  const {setUser,setIsAuthenticated} = useApp();
  
  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const response = await axiosClient.post('/auth/login', credentials);

      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Login failed');
      }

      return response.data.data;
    },
    onSuccess: (data) => {
      console.log("loginsuccess", data);
      if(data.user.otpVerified){
        setIsAuthenticated(true)
        localStorage.setItem('token', data.token);
        setUser(data.user)
        localStorage.setItem('user', JSON.stringify(data.user));
        router.replace('/dashboard');
      }else{
        router.replace('/verify-otp');
      }
    },
  });
};

export const useSignupMutation = () => {
  const router = useRouter();
  const {setEmail} = useApp();
  
  return useMutation({
    mutationFn: async (credentials: SignupCredentials): Promise<SignupResponse> => {
      const response = await axiosClient.post('/auth/register', credentials);
      return response.data.data;
    },
    onSuccess: (data) => {
      console.log("signupsuccess", data);
      
      setEmail(data.user.email);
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
    mutationFn: async ({ id, favorite }: { id: string; favorite: boolean }): Promise<VaultItemType> => {
      const response = await axiosClient.put(`/vault/edit/${id}`, { favorite });
      return response.data;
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


