import { encryptPassword } from '@/lib/encryption'; // Assuming encryption function is here
import { getUserByIdWithPass, getUserVaultItemById, verifyUserToken } from '@/lib/helper';
import { connectDB } from '@/lib/mongoDb';
import { sendResponse } from '@/lib/response';
import { ResponseCodes } from '@/utils/Constants';
import { NextRequest } from 'next/server';

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const user = await verifyUserToken(req);    
    const { id, title, username, password, url, notes, category, isFavourite } = await req.json();

    if (!id) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Vault Item ID is required');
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

    // Update only the provided fields
    if (title !== undefined) vaultItem.title = title;
    if (username !== undefined) vaultItem.username = username;
    if (password !== undefined) vaultItem.password = encryptedPassword;
    if (url !== undefined) vaultItem.url = url;
    if (notes !== undefined) vaultItem.notes = notes;
    if (category !== undefined) vaultItem.category = category;
    if (isFavourite !== undefined) vaultItem.isFavourite = isFavourite;
    
    vaultItem.updatedAt = new Date();    
    const savedItem = await vaultItem.save();

    return sendResponse(200, ResponseCodes.SUCCESS, 'Vault Item Updated Successfully', {
      id: savedItem._id,
      title: savedItem.title,
      username: savedItem.username,
      url: savedItem.url,
      notes: savedItem.notes,
      category: savedItem.category,
      isFavourite: savedItem.isFavourite,
      createdAt: savedItem.createdAt,
      updatedAt: savedItem.updatedAt
    });
  } catch (error) {
    console.error('Error updating vault item:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error');
  }
}
