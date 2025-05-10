import User from '@/models/UserModel';
import { Types } from 'mongoose';
import VaultItem from '@/models/VaultItemModel';

export async function getUserById(userId: string | Types.ObjectId) {
  try {
    const user = await User.findById(userId).select('-password -twoFactorSecret');
    return user;
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    return null;
  }
}

export async function getUserByIdWithPass(userId: string | Types.ObjectId) {
  try {
    const user = await User.findById(userId);
    return user;
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    return null;
  }
}

export async function isTwoFactorEnabled(userId: string | Types.ObjectId) {
    const user = await getUserById(userId);
    return user?.isTwoFactorEnabled || false;
}

export async function getVaultItemById(itemId: string | Types.ObjectId) {
    try {
      const vaultItem = await VaultItem.findById(itemId);
      return vaultItem;
    } catch (error) {
      console.error('Error fetching vault item by ID:', error);
      return null;
    }
}

export async function getUserVaultItemById(itemId: string | Types.ObjectId, userId: string | Types.ObjectId) {
    try {
      const vaultItem = await VaultItem.findOne({_id: itemId, userId: userId});
      return vaultItem;
    } catch (error) {
      console.error('Error fetching vault item by ID:', error);
      return null;
    }
}

  export async function validateVaultOwnership(itemId: string, userId: string) {
    const vaultItem = await getVaultItemById(itemId);
    if (!vaultItem) return false;
    return vaultItem.userId.toString() === userId.toString();
  }

  export const generateOtp = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };