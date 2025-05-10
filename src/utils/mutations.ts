import axiosClient from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { LoginCredentials, LoginResponse, SignupCredentials, SignupResponse, VaultItemInput, VaultItemResponse } from "./interfaces";

// Reusable API function for login
export const useLoginMutation = () => {
  const router = useRouter();
  
  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      // Store auth token in localStorage or secure HTTP-only cookie via a separate API call
      localStorage.setItem('authToken', data.token);
      
      // Redirect to dashboard
      router.push('/dashboard');
    },
  });
};

// Reusable API function for signup
export const useSignupMutation = () => {
  const router = useRouter();
  
  return useMutation({
    mutationFn: async (credentials: SignupCredentials): Promise<SignupResponse> => {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signup failed');
      }
      
      return response.json();
    },
    onSuccess: () => {
      // Redirect to OTP verification page
      router.push('/verify-otp');
    },
  });
};

export const useAddVaultItemMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: VaultItemInput): Promise<VaultItemResponse> => {
      const response = await axiosClient.post('/api/vault/add', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate both the vault items list and any individual item queries
      queryClient.invalidateQueries({ queryKey: ['vaultItems'] });
      queryClient.invalidateQueries({ queryKey: ['vault'] });
    },
  });
};

