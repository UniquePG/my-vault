import { verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import VaultItem from "@/models/VaultItemModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { itemId } = await req.json();
    if (!itemId) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Item ID is required");
    }

    // Get the vault item and verify ownership
    const vaultItem = await VaultItem.findOne({
      _id: itemId,
      userId: user._id
    });

    if (!vaultItem) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "Vault item not found");
    }

    // Return only the encrypted data - decryption happens on client side
    return sendResponse(200, ResponseCodes.SUCCESS, "Success", { 
      password: vaultItem.password // Contains encrypted data and IV
    });
  } catch (error) {
    console.error("Error fetching encrypted data:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Failed to fetch encrypted data");
  }
}
