import { connectDB } from '@/lib/mongoDb';
import User from '@/models/UserModel';
import { authenticator } from 'otplib';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { sendResponse } from '@/lib/response'; // <-- added this import

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { userId, token } = await req.json();

    if (!userId || !token) {
      return sendResponse(400, 'User ID and Token are required', { success: false });
    }

    const user = await User.findById(userId);

    if (!user || !user.is2FAEnabled || !user.twoFASecret) {
      return sendResponse(400, 'Invalid 2FA request', { success: false });
    }

    const isValid = authenticator.verify({
      token,
      secret: user.twoFASecret,
    });

    if (!isValid) {
      return sendResponse(401, 'Invalid 2FA Code', { success: false });
    }

    // 2FA Passed, create JWT Token
    const jwtToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.NEXTAUTH_SECRET as string,
      { expiresIn: '7d' }
    );

    return sendResponse(200, '2FA Verified Successfully', {
      success: true,
      token: jwtToken,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('2FA Error:', error);
    return sendResponse(500, 'Internal Server Error', { success: false });
  }
}
