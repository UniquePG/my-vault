import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { getUserFromToken } from '@/lib/auth';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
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

    const vaultItems = await VaultItem.find({ userId: user._id }).select('-password'); // Exclude password from response
    return sendResponse(200, 'Vault Items Fetched Successfully', vaultItems);

  } catch (error) {
    console.error('Error fetching vault items:', error);
    return sendResponse(500, 'Internal Server Error');
  }
}
