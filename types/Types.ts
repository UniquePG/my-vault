// types.ts
export interface EncryptedData {
  data: string;
  iv: string;
}

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  encryptionSalt: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  otpVerified?: boolean;
  otp?: string;
}

export interface VaultItemType {
  _id: string;
  title: string;
  username: string;
  password: EncryptedData; 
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
  password: EncryptedData | string;
  url?: string;
  notes?: string;
  category?: string;
  isFavourite: boolean;
  createdAt: string;
  updatedAt: string;
}
