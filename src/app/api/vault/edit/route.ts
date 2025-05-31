import { verifyUserToken } from '@/lib/helper';
import { connectDB } from '@/lib/mongoDb';
import { sendResponse } from '@/lib/response';
import VaultItem from '@/models/VaultItemModel';
import { ResponseCodes } from '@/utils/Constants';
import { NextRequest } from 'next/server';

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { 
      id, 
      title, 
      username, 
      password, // This should be already encrypted on the client side
      url, 
      notes, 
      category, 
      isFavourite 
    } = await req.json();

    if (!id) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Vault Item ID is required');
    }

    // Find and verify ownership of the vault item
    const vaultItem = await VaultItem.findOne({
      _id: id,
      userId: user._id
    });

    if (!vaultItem) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, 'Vault Item Not Found');
    }

    // Update only the provided fields
    if (title !== undefined) vaultItem.title = title;
    if (username !== undefined) vaultItem.username = username;
    if (password !== undefined) {
      // Validate the encrypted password structure
      if (!password.data || !password.iv) {
        return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Invalid password format');
      }
      vaultItem.password = password;
    }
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
      password: savedItem.password, // Return the encrypted password object
      url: savedItem.url,
      notes: savedItem.notes,
      category: savedItem.category,
      isFavourite: savedItem.isFavourite,
      createdAt: savedItem.createdAt,
      updatedAt: savedItem.updatedAt
    });
  } catch (error) {
    console.error('Error updating vault item:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Failed to update vault item');
  }
}
