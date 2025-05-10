// types.ts
export interface VaultItemType {
    id: string;
    title: string;
    username: string;
    password: string;
    url: string;
    notes?: string;
    category: 'email' | 'developer' | 'entertainment' | 'financial' | 'social' | 'other';
    favorite: boolean;
    updatedAt: string;
  }
  