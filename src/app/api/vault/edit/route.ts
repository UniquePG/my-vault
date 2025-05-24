import { connectDB } from '@/lib/mongoDb';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';
import { encryptPassword } from '@/lib/encryption'; // Assuming encryption function is here
import { getUserByIdWithPass, getUserVaultItemById, verifyUserToken } from '@/lib/helper';
import { ResponseCodes } from '@/utils/Constants';

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const user = await verifyUserToken(req);

    const { id, title, emailOrUsername, password, description } = await req.json();

    if (!id || !title || !emailOrUsername) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'ID, Name, and Email/Username are required');
    }

    const vaultItem = await getUserVaultItemById(id, user._id);

    if (!vaultItem) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, 'Vault Item Not Found');
    }

    const userDetails = await getUserByIdWithPass(user._id);

    let encryptedPassword = vaultItem.password;
    if (password) {
      encryptedPassword = await encryptPassword(password, userDetails?.password || '');
    }

    vaultItem.title = title;
    vaultItem.username = emailOrUsername;
    vaultItem.password = encryptedPassword;
    vaultItem.description = description || vaultItem.description;

    await vaultItem.save();

    return sendResponse(200, ResponseCodes.SUCCESS, 'Vault Item Updated Successfully');
  } catch (error) {
    console.error('Error updating vault item:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error');
  }
}
