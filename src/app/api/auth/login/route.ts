import { connectDB } from '@/lib/mongoDb';
import User from '@/models/UserModel';
import { NextRequest } from 'next/server';
import { sendResponse } from '@/lib/response';
import { verifyMasterPassword } from '@/lib/auth';
import { ResponseCodes } from '@/utils/Constants';
import { generateJwtToken } from '@/lib/helper';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // Validation error
    if (!email || !password) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, 'Email and password are required.', { success: false });
    }

    const user = await User.findOne({ email });

    // Authentication failed (invalid email)
    if (!user) {
      return sendResponse(401, ResponseCodes.AUTH_FAILED, 'Invalid email or password.', { success: false });
    }

    const isPasswordCorrect = await verifyMasterPassword(user.password, password);

    // Authentication failed (wrong password)
    if (!isPasswordCorrect) {
      return sendResponse(401, ResponseCodes.AUTH_FAILED, 'Invalid email or password.', { success: false });
    }

    // Action required (2FA flow)
    if (user.is2FAEnabled) {
      return sendResponse(206, ResponseCodes.ACTION_REQUIRED, '2FA Required.', {
        twoFA: true,
        userId: user._id,
      });
    }

    // Successful login
    const token = generateJwtToken(user._id, user.email);

    return sendResponse(200, ResponseCodes.SUCCESS, 'Login successful.', {
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        is2FAEnabled: user.is2FAEnabled,
        otpVerified: user.otpVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,

      },
    });
  } catch (error) {
    console.error('Login Error:', error);

    // Internal server error
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error.', { success: false });
  }
}
