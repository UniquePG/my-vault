import { connectDB } from "@/lib/mongoDb";
import User from "@/models/UserModel";
import { NextRequest } from "next/server";
import { sendResponse } from "@/lib/response";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, otp } = await req.json();

    if (!email || !otp) {
      return sendResponse(400, "Email and OTP are required.", { success: false });
    }

    // Find the user
    const user = await User.findOne({ email });

    if (!user) {
      return sendResponse(404, "User not found.", { success: false });
    }

    // Check if user is already verified
    if (user.isVerified) {
      return sendResponse(400, "User is already verified.", { success: false });
    }

    // Compare OTPs
    if (user.otp !== otp) {
      return sendResponse(401, "Invalid OTP.", { success: false });
    }

    // Mark user as verified
    user.otpVerified = true;
    // user.otp = undefined; // Optional: remove OTP after use

    await user.save();

    return sendResponse(200, "OTP verified successfully.", { success: true });
  } catch (error) {
    console.error("Error in OTP verification:", error);
    return sendResponse(500, "Internal server error.", { success: false });
  }
}
