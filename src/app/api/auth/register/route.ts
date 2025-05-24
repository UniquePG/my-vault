import { connectDB } from "@/lib/mongoDb";
import User from "@/models/UserModel";
import { NextRequest } from "next/server";
import { hashMasterPassword } from "@/lib/auth";
import { sendResponse } from "@/lib/response";
import { generateOtpTemplate } from "@/lib/mailer/templates/otpEmail";
import { generateOtp } from "@/lib/helper";
import { sendEmail } from "@/lib/mailer/mailService";
import { ResponseCodes } from "@/utils/Constants";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password, firstName, lastName } = await req.json();

    console.log("Received data:", { email, password, firstName, lastName });

    // ✅ Basic validations
    if (!email || !password) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Email and password are required.', { success: false });
    }

    if (password.length < 8) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Password must be at least 8 characters.', { success: false });
    }

    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(400, ResponseCodes.RESOURCE_EXISTS, 'User already exists. Please login.', { success: false });
    }

    // ✅ Hash password and prepare OTP
    const hashedPassword = await hashMasterPassword(password);
    const otp = generateOtp();

    // ✅ Create user instance
    const newUser = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      otp,
    });

    // ✅ Send OTP email
    const { subject, html } = generateOtpTemplate({ name: firstName, otp });
    const success = await sendEmail({ to: email, subject, html });

    if (success) {
      await newUser.save();
      return sendResponse(200, ResponseCodes.SUCCESS, 'OTP sent successfully', { success: true, user: newUser  });
    }

    // ✅ Email sending failed
    return sendResponse(500, ResponseCodes.FORBIDDEN, 'Failed to send OTP', { success: false, });

  } catch (error) {
    console.error("Error in register API:", error);

    // ✅ Server crash or unknown issue
    return sendResponse(500, ResponseCodes.ERROR, 'Something went wrong.', { success: false });
  }
}
