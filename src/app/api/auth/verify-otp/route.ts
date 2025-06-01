import { connectDB } from "@/lib/mongoDb";
import User from "@/models/UserModel";
import { NextRequest } from "next/server";
import { sendResponse } from "@/lib/response";
import { ResponseCodes } from "@/utils/Constants";
import { generateJwtToken } from "@/lib/helper";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, otp } = await req.json();

    if (!email || !otp) {
      return sendResponse(
        400,
        ResponseCodes.VALIDATION_ERROR,
        "Email and OTP are required.",
        { success: false }
      );
    }

    // Find the user
    const user = await User.findOne({ email });

    if (!user) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found.", {
        success: false,
      });
    }

    // Check if user is already verified
    if (user.isVerified) {
      return sendResponse(
        400,
        ResponseCodes.ALREADY_EXISTS,
        "User is already verified.",
        { success: false }
      );
    }

    // Compare OTPs
    if (user.otp !== otp) {
      return sendResponse(401, ResponseCodes.AUTH_FAILED, "Invalid OTP.", {
        success: false,
      });
    }

    // Mark user as verified
    user.otpVerified = true;
    // Optional: user.otp = undefined;

    await user.save();

    const token = generateJwtToken(user._id, user.email);

    return sendResponse(
      200,
      ResponseCodes.SUCCESS,
      "OTP verified successfully.",
      {
        success: true,
        token,
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phoneNumber: user.phoneNumber,
          dateOfBirth: user.dateOfBirth ? user.dateOfBirth.toISOString() : undefined,
          location: user.location,
          bio: user.bio,
          profilePicture: user.profilePicture,
          socialLinks: user.socialLinks,
          is2FAEnabled: user.is2FAEnabled,
          otpVerified: user.otpVerified,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          encryptionSalt: user.encryptionSalt,
        },
      }
    );
  } catch (error) {
    console.error("Error in OTP verification:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal server error.", {
      success: false,
    });
  }
}
