import {  verifyMasterPassword } from "@/lib/auth";
import { getUserByIdWithPass, verifyUserToken } from "@/lib/helper";
import { sendResponse } from "@/lib/response";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { password } = await req.json();
    if (!password) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Password is required");
    }

    const userWithPass = await getUserByIdWithPass(user.id);
    if (!userWithPass) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    const isValid = await verifyMasterPassword(userWithPass.password, password);
    if (!isValid) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Invalid password");
    }

    return sendResponse(200, ResponseCodes.SUCCESS, "Password verified", { verified: true, userEncPassword: userWithPass.password });
  } catch (error) {
    console.error("Error verifying password:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal server error");
  }
}
