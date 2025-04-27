import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { getUserFromToken } from '@/lib/auth';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';
import { encrypt } from '@/lib/encryption';  // Assuming encryption function is here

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
    const { id, name, emailOrUsername, password, description } = await req.json();

    if (!id || !name || !emailOrUsername) {
      return sendResponse(400, 'ID, Name, and Email/Username are required');
    }

    const vaultItem = await VaultItem.findOne({ _id: id, userId: user._id });

    if (!vaultItem) {
      return sendResponse(404, 'Vault Item Not Found');
    }

    // Encrypt password if provided
    let encryptedPassword = vaultItem.password;
    if (password) {
      encryptedPassword = await encrypt(password);
    }

    // Update vault item
    vaultItem.name = name;
    vaultItem.emailOrUsername = emailOrUsername;
    vaultItem.password = encryptedPassword;
    vaultItem.description = description || vaultItem.description;

    await vaultItem.save();
    
    return sendResponse(200, 'Vault Item Updated Successfully');
  } catch (error) {
    console.error('Error updating vault item:', error);
    return sendResponse(500, 'Internal Server Error');
  }
}
