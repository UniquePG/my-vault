import { hashMasterPassword, verifyMasterPassword } from "@/lib/auth";
import { getUserByIdWithPass, verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import User from "@/models/UserModel";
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

    const { 
      oldPassword, 
      newPassword, 
      newEncryptionSalt,
      reEncryptedItems 
    } = await req.json();

    // console.log("bodydataa ",oldPassword, newPassword, newEncryptionSalt, reEncryptedItems);

    if (!oldPassword || !newPassword || !newEncryptionSalt || !reEncryptedItems) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Missing required data");
    }

    // Get user with password
    const userWithPass = await getUserByIdWithPass(user._id);
    if (!userWithPass) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    // Verify old password
    const isValid = await verifyMasterPassword(userWithPass.password, oldPassword);
    if (!isValid) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Current password is incorrect");
    }

    // hash the new password
    const hashedPassword = await hashMasterPassword(newPassword);

    // Start a session for the transaction
    const session = await User.startSession();
    try {
      await session.withTransaction(async () => {
        // Update user's password and encryption salt
        await User.findByIdAndUpdate(
          user._id,
          {
            $set: {
              password: hashedPassword,
              encryptionSalt: newEncryptionSalt
            }
          },
          { session }
        );

        // Update all vault items with their re-encrypted passwords
        for (const item of reEncryptedItems) {
          await VaultItem.findByIdAndUpdate(
            item._id,
            {
              $set: {
                password: item.password
              }
            },
            { session }
          );
        }
      });

      await session.endSession();
      return sendResponse(200, ResponseCodes.SUCCESS, "Password updated and vault items re-encrypted successfully");
    } catch (error) {
      await session.endSession();
      throw error;
    }
  } catch (error) {
    console.error("Error updating password:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal server error");
  }
}
