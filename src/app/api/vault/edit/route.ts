import { connectDB } from '@/lib/mongoDb';
import { getUserFromToken } from '@/lib/auth';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';
import {  encryptPassword } from '@/lib/encryption';  // Assuming encryption function is here
import {  getUserByIdWithPass, getUserVaultItemById } from '@/lib/helper';

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return sendResponse(401, 'Unauthorized');
    }

    const user = await getUserFromToken(token);
    if (!user) {
      return sendResponse(401, 'Invalid Token');
    }

    // Extracting the body for editing
    const { id, title, emailOrUsername, password, description } = await req.json();

    if (!id || !title || !emailOrUsername) {
      return sendResponse(400, 'ID, Name, and Email/Username are required');
    }

    // Check if the vault item exists and belongs to the user
    const vaultItem = await getUserVaultItemById(id, user._id);

    if (!vaultItem) {
      return sendResponse(404, 'Vault Item Not Found');
    }

    // Get the user details by id
    const userDetails = await getUserByIdWithPass(user._id);

    let encryptedPassword = vaultItem.password;
    // Encrypt password if provided
    if (password) {
      encryptedPassword = await encryptPassword(password, userDetails?.password || '');
    }

    // Update vault item
    vaultItem.title = title;
    vaultItem.username = emailOrUsername;
    vaultItem.password = encryptedPassword;
    vaultItem.description = description || vaultItem.description;

    await vaultItem.save();
    
    return sendResponse(200, 'Vault Item Updated Successfully');
  } catch (error) {
    console.error('Error updating vault item:', error);
    return sendResponse(500, 'Internal Server Error');
  }
}
