import { hashMasterPassword, verifyMasterPassword } from "@/lib/auth";
import { getUserByIdWithPass, updateMasterPasswordAndReEncryptVault, verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { oldPassword, newPassword } = await req.json();
    if (!oldPassword || !newPassword) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Both old and new passwords are required");
    }

    // console.log("tokenuserrrr", user);
    // Get user with password
    const userWithPass = await getUserByIdWithPass(user._id);
    // console.log("User with password fetched:", userWithPass);
    if (!userWithPass) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    // Verify old password
    const isValid = await verifyMasterPassword(userWithPass.password, oldPassword);
    if (!isValid) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Current password is incorrect");
    }    // Hash new password
    const hashedNewPassword = await hashMasterPassword(newPassword);

    // Update master password and re-encrypt all vault items
    await updateMasterPasswordAndReEncryptVault(
      user._id,
      userWithPass.password, // Old master password hash
      hashedNewPassword // New master password hash
    );

    return sendResponse(200, ResponseCodes.SUCCESS, "Password updated and vault items re-encrypted successfully");
  } catch (error) {
    console.error("Error updating password:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal server error");
  }
}
