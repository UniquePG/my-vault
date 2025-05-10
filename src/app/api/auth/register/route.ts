import { connectDB } from "@/lib/mongoDb"; // We'll create this in next step
import User from "@/models/UserModel";
import { NextRequest } from "next/server";
import { hashMasterPassword } from "@/lib/auth";
import { log } from "console";
import { sendResponse } from "@/lib/response";
import { generateOtpTemplate } from "@/lib/mailer/templates/otpEmail";
import { generateOtp } from "@/lib/helper";
import { sendEmail } from "@/lib/mailer/mailService";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password, firstName, lastName } = await req.json();

    log("Received data:", { email, password, firstName, lastName });

    // Basic validations
    if (!email || !password) {
      return sendResponse(400, 'Email and password are required.', { success: false });
    }

    if (password.length < 8) {
      return sendResponse(400, 'Password must be at least 8 characters.', { success: false });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(400, 'User already exists. Please login.', { success: false });
    }

    // Hash password
    const hashedPassword = await hashMasterPassword(password);
    
    const otp = generateOtp()
    // Create new user
    const newUser = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      otp: otp,
    });

    log("New user created:", newUser);
    
    // Send Otp email
    const { subject, html } = generateOtpTemplate({ name: firstName, otp });
    
    const success = await sendEmail({ to: email, subject, html });
    
    if (success) {
      await newUser.save();
      return sendResponse(200, 'OTP sent successfully', { success: true }); 
    }
    
    return sendResponse(200, 'Failed to send OTP', { success: false }); 
  } catch (error) {
    console.error("Error in register API:", error);
    return sendResponse(500, 'Something went wrong.', { success: false });
  }
}
