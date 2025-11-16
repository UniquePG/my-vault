/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosClient from '@/lib/axios';
import { useApp } from '@/store/AppContext';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';

interface CreateCategoryInput {
  categoryName: string;
  icon?: string;
}

export const useCreateCategoryMutation = () => {
  const { fetchCategories } = useApp();

  return useMutation({
    mutationFn: async (data: CreateCategoryInput) => {
      const response = await axiosClient.post('/category/add', data);
      
      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Failed to create category');
      }

      return response.data.data;
    },
    onSuccess: () => {
      toast.success('Category created successfully!');
      // Refresh categories list
      fetchCategories();
    },
    onError: (error: AxiosError<any> ) =>{ 
      // add the correct tpye of this error varibale
      toast.error(error?.response?.data?.message || error?.message || 'Failed to create category');
    },
  });
};

