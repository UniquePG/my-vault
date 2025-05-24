import { verifyMasterPassword } from "@/lib/auth";
import { decryptPassword } from "@/lib/encryption";
import { getUserByIdWithPass, getUserVaultItemById, verifyUserToken } from "@/lib/helper";
import { sendResponse } from "@/lib/response";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { password, itemId } = await req.json();
    if (!password || !itemId) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Password and item ID are required");
    }

    // Get the user with their master password hash
    const userWithPass = await getUserByIdWithPass(user.id);
    if (!userWithPass) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    // Verify the provided password matches the user's master password
    const isValid = await verifyMasterPassword(userWithPass.password, password);
    if (!isValid) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Invalid password");
    }

    // Get the vault item and verify ownership
    const vaultItem = await getUserVaultItemById(itemId, user.id);
    if (!vaultItem) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "Vault item not found");
    }

    // Decrypt the password using the user's master password hash as the key
    const decryptedPassword = decryptPassword(vaultItem.password, userWithPass.password);
    console.log("Decrypted password:", decryptedPassword);
    

    return sendResponse(200, ResponseCodes.SUCCESS, "Password decrypted successfully", { 
      password: decryptedPassword 
    });
  } catch (error) {
    console.error("Error decrypting password:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Failed to decrypt password");
  }
}
