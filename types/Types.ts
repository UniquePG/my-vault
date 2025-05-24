// types.ts
export interface VaultItemType {
  _id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: 'email' | 'financial' | 'social' | 'developer' | 'entertainment';
  // favorite: boolean;
  createdAt: string;
  updatedAt: string;
}
