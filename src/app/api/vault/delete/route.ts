import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';
import { ResponseCodes } from '@/utils/Constants';
import { verifyUserToken } from '@/lib/helper';

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();

    const user = await verifyUserToken(req);

    const { id } = await req.json();
    if (!id) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Vault Item ID is required');
    }

    const vaultItem = await VaultItem.findOne({ _id: id, userId: user._id });
    if (!vaultItem) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, 'Vault Item Not Found');
    }

    await VaultItem.deleteOne({ _id: id });

    return sendResponse(200, ResponseCodes.SUCCESS, 'Vault Item Deleted Successfully');
  } catch (error) {
    console.error('Error deleting vault item:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error');
  }
}
