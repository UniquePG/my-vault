import User from '@/models/UserModel';
import VaultItem from '@/models/VaultItemModel';
import { ResponseCodes } from '@/utils/Constants';
import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';
import { NextRequest } from 'next/server';
import { getUserFromToken } from './auth';
import { reEncryptPasswords } from './encryption';
import { sendResponse } from './response';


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

export const generateJwtToken = (userId: string | Types.ObjectId, email: string) => {
  return jwt.sign({ userId, email }, process.env.JWT_SECRET as string, { expiresIn: '1d' });
}

export const verifyUserToken = async (req: NextRequest) => {
      const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Unauthorized");
    }

    const user = await getUserFromToken(token);

    // console.log("user from token-------->", user);
    
    if (!user) {
      return sendResponse(401, ResponseCodes.AUTH_FAILED, "Invalid Token");
    }

    return user;
}

/**
 * Update master password and re-encrypt all vault items
 * @param {string} userId User ID
 * @param {string} oldMasterPasswordHash Old master password hash
 * @param {string} newMasterPasswordHash New master password hash
 */
export async function updateMasterPasswordAndReEncryptVault(
  userId: string | Types.ObjectId,
  oldMasterPasswordHash: string,
  newMasterPasswordHash: string
) {
  const session = await VaultItem.startSession();
  session.startTransaction();

  try {
    // 1. Get all user's vault items
    const vaultItems = await VaultItem.find({ userId }).session(session);

    if (!vaultItems || vaultItems.length === 0) {
      // If no vault items, just update the master password
      await User.findByIdAndUpdate(userId, {
        password: newMasterPasswordHash,
        updatedAt: new Date(),
      }).session(session);

      await session.commitTransaction();
      return;
    }

    // 2. Extract all encrypted passwords
    const encryptedPasswords = vaultItems.map(item => item.password);

    // 3. Re-encrypt all passwords with new master password
    const reEncryptedPasswords = await reEncryptPasswords(
      encryptedPasswords,
      oldMasterPasswordHash,
      newMasterPasswordHash
    );

    // 4. Update all vault items with new encrypted passwords using bulk operations
    const bulkOps = vaultItems.map((item, index) => ({
      updateOne: {
        filter: { _id: item._id },
        update: {
          $set: {
            password: reEncryptedPasswords[index],
            updatedAt: new Date()
          }
        }
      }
    }));

    // 5. Update user's master password and vault items in a transaction
    await Promise.all([
      User.findByIdAndUpdate(userId, {
        password: newMasterPasswordHash,
        updatedAt: new Date(),
      }).session(session),
      VaultItem.bulkWrite(bulkOps, { session })
    ]);    await session.commitTransaction();
  } catch (error) {
    await session.abortTransaction();
    console.error('Error updating master password and re-encrypting vault:', error);
    throw new Error('Failed to update master password and re-encrypt vault items');
  } finally {
    session.endSession();
  }
}
