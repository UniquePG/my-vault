import { hashMasterPassword } from "@/lib/auth";
import { generateOtp } from "@/lib/helper";
import { sendEmail } from "@/lib/mailer/mailService";
import { generateOtpTemplate } from "@/lib/mailer/templates/otpEmail";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import User from "@/models/UserModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password, firstName, lastName, encryptionSalt } = await req.json();

    // console.log("Received data:", { email, firstName, lastName });

    //  Basic validations
    if (!email || !password || !encryptionSalt) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Email, password, and encryption credentials are required.', { success: false });
    }

    if (password.length < 8) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Password must be at least 8 characters.', { success: false });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(400, ResponseCodes.RESOURCE_EXISTS, 'User already exists. Please login.', { success: false });
    }

    //  Hash password and prepare OTP
    const hashedPassword = await hashMasterPassword(password);
    const otp = generateOtp();

    //  Create user instance with client-generated encryption salt
    const newUser = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      otp,
      encryptionSalt // Store the client-generated encryption salt
    });

    //  Send OTP email
    const { subject, html } = generateOtpTemplate({ name: firstName, otp });
    const success = await sendEmail({ to: email, subject, html });

    if (success) {
      await newUser.save();
      return sendResponse(200, ResponseCodes.SUCCESS, 'Registration successful', {
        success: true,
        user: {
          id: newUser._id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          otpVerified: newUser.otpVerified,
          encryptionSalt: newUser.encryptionSalt // Send back the salt for client-side encryption
        }
      });
    } else {
      return sendResponse(500, ResponseCodes.ERROR, 'Failed to send OTP email');
    }
  } catch (error) {
    console.error('Registration error:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Registration failed');
  }
}
