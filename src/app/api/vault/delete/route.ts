import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { getUserFromToken } from '@/lib/auth';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';

export async function DELETE(req: NextRequest) {
  try {
    // Connect to the database
    await connectDB();

    // Get the token from headers and validate it
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return sendResponse(401, 'Unauthorized');
    }

    const user = await getUserFromToken(token);
    if (!user) {
      return sendResponse(401, 'Invalid Token');
    }

    // Extract ID from request body
    const { id } = await req.json();
    if (!id) {
      return sendResponse(400, 'Vault Item ID is required');
    }

    // Find the vault item that needs to be deleted
    const vaultItem = await VaultItem.findOne({ _id: id, userId: user._id });
    if (!vaultItem) {
      return sendResponse(404, 'Vault Item Not Found');
    }

    // Delete the vault item
    await VaultItem.deleteOne({ _id: id });

    return sendResponse(200, 'Vault Item Deleted Successfully');
  } catch (error) {
    console.error('Error deleting vault item:', error);
    return sendResponse(500, 'Internal Server Error');
  }
}
