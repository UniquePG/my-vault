import axiosClient from '@/lib/axios';
import { useApp } from '@/store/AppContext';
import { useQuery } from '@tanstack/react-query';
import { VaultItemType } from '../../types/Types';

interface VaultResponse {
  items: VaultItemType[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const vaultItems: VaultItemType[] = [
    {
      _id: '1',
      title: 'Gmail',
      username: 'user@gmail.com',
      password: {data: 'pass123', iv: 'iv123'},
      url: 'https://mail.google.com',
      notes: 'Personal email',
      category: 'email',
      isFavourite: true,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      _id: '2',
      title: 'GitHub',
      username: 'developer_username',
      password: {data: 'pass123', iv: 'iv123'},
      url: 'https://github.com',
      notes: 'Work GitHub account',
      category: 'developer',
      isFavourite: true,
      updatedAt: '2025-04-10T09:15:00Z',
      createdAt: new Date().toISOString(),
    },
    {
      _id: '3',
      title: 'Netflix',
      username: 'movie_lover',
      password: {data: 'pass123', iv: 'iv123'},
      url: 'https://netflix.com',
      notes: 'Personal subscription, renews on the 15th',
      category: 'entertainment',
      isFavourite: false,
      updatedAt: '2025-03-25T18:20:00Z',
      createdAt: new Date().toISOString(),
    },
    {
      _id: '4',
      title: 'Bank of America',
      username: 'secure_user',
      password: {data: 'pass123', iv: 'iv123'},
      url: 'https://bankofamerica.com',
      notes: 'Primary checking account',
      category: 'financial',
      isFavourite: true,
      updatedAt: '2025-05-02T11:45:00Z',
      createdAt: new Date().toISOString(),
    },
    {
      _id: '5',
      title: 'Twitter',
      username: 'tweet_handle',
      password: {data: 'pass123', iv: 'iv123'},
      url: 'https://twitter.com',
      notes: 'Personal account',
      category: 'social',
      isFavourite: false,
      updatedAt: '2025-04-28T16:10:00Z',
      createdAt: new Date().toISOString(),
    },
    // ...add more items as needed
  ];

export function useVaultItems() {
  const { currentView, searchQuery } = useApp();

  return useQuery<VaultResponse>({
    queryKey: ['vaultItems', currentView, searchQuery],
    queryFn: async () => {
      const response = await axiosClient.post('/vault/list', {
        page: 1,
        limit: 50,
        // category: currentView === 'all' || currentView === 'isFavourites' ? undefined : currentView,
        // isisFavourite: currentView === 'isFavourites' ? true : undefined,
        // search: searchQuery || undefined,
      });
      return response.data.data || vaultItems;
    },
  });
}