// types.ts
export interface VaultItemType {
  _id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: string;
  isFavourite: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface UpdateVaultItemType {
  id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: string;
  isFavourite: boolean;
  createdAt: string;
  updatedAt: string;
}
