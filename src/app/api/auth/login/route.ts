import { verifyMasterPassword } from '@/lib/auth';
import { generateJwtToken } from '@/lib/helper';
import { connectDB } from '@/lib/mongoDb';
import { sendResponse } from '@/lib/response';
import User from '@/models/UserModel';
import { ResponseCodes } from '@/utils/Constants';
import { NextRequest } from 'next/server';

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

    // Include encryption credentials in response for client-side encryption
    const userData = {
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
      encryptionSalt: user.encryptionSalt, // Send back the salt for client-side encryption
      otpVerified: user.otpVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      twoFactorEnabled: user.twoFactorEnabled,

    };

    return sendResponse(200, ResponseCodes.SUCCESS, 'Login successful.', {
      success: true,
      token,
      user: userData,
    });
  } catch (error) {
    console.error('Login Error:', error);

    // Internal server error
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error.', { success: false });
  }
}
