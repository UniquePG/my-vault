import { connectDB } from '@/lib/mongoDb';
import { sendResponse } from '@/lib/response'; // <-- added this import
import User from '@/models/UserModel';
import { ResponseCodes } from '@/utils/Constants';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { authenticator } from 'otplib';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { userId, token } = await req.json();

    if (!userId || !token) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
    }

    const user = await User.findById(userId);

    if (!user || !user.is2FAEnabled || !user.twoFASecret) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
    }

    const isValid = authenticator.verify({
      token,
      secret: user.twoFASecret,
    });

    if (!isValid) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
    }

    // 2FA Passed, create JWT Token
    const jwtToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.NEXTAUTH_SECRET as string,
      { expiresIn: '7d' }
    );
// console.log("jwtToken", jwtToken);
    return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
  } catch (error) {
    console.error('2FA Error:', error);
    return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
  }
}
