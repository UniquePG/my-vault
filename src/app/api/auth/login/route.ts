import { connectDB } from '@/lib/mongoDb';
import User from '@/models/UserModel';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { sendResponse } from '@/lib/response'; // <-- added this import
import { verifyMasterPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    if (!email || !password) {
      return sendResponse(400, 'Email and password are required.', { success: false });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return sendResponse(401, 'Invalid email or password.', { success: false });
    }

    const isPasswordCorrect = await verifyMasterPassword( user.password, password);

    if (!isPasswordCorrect) {
      return sendResponse(401, 'Invalid email or password.', { success: false });
    }

    // Check if 2FA is enabled
    if (user.is2FAEnabled) {
      return sendResponse(206, '2FA Required.', { twoFA: true, userId: user._id });
    }

    // If no 2FA required, generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' } // Session for 7 days
    );

    console.log('user', user);

    return sendResponse(200, 'Login successful.', {
    success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return sendResponse(500, 'Internal Server Error.', { success: false });
  }
}
