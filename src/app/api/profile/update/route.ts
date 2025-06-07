import { uploadToCloudinary } from '@/lib/cloudinary';
import { connectDB } from '@/lib/mongoDb';
import User from '@/models/UserModel';
import { sendResponse } from '@/lib/response';
import { ResponseCodes } from '@/utils/Constants';
import { NextRequest } from 'next/server';
import { verifyUserToken } from '@/lib/helper';

export async function PUT(request: NextRequest) {
  try {
    await connectDB();

    // Validate token
    const user = await verifyUserToken(request);
    // console.log("userrr", user);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }


    const formData = await request.formData();
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const phoneNumber = formData.get('phoneNumber') as string;
    const dateOfBirth = formData.get('dateOfBirth') as string;
    const gender = formData.get('gender') as string;
    const instagram = formData.get('instagram') as string;
    const linkedin = formData.get('linkedin') as string;
    const location = formData.get('location') as string;
    const bio = formData.get('bio') as string;
    const profilePicture = formData.get('profilePicture') as File;

    let profilePictureUrl = '';
    if (profilePicture) {
      profilePictureUrl = await uploadToCloudinary(profilePicture);
    }

    interface UpdateData {
      firstName?: string;
      lastName?: string;
      phoneNumber?: string;
      dateOfBirth?: Date;
      gender?: string;
      bio?: string;
      location?: string;
      socialLinks?: {
        instagram?: string;
        linkedin?: string;
      };
      profilePicture?: string;
    }

    const updateData: UpdateData = {
      firstName,
      lastName,
      phoneNumber,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      gender,
      location,
      bio,
      socialLinks: {
        instagram,
        linkedin,
      },
    };

    if (profilePictureUrl) {
      updateData.profilePicture = profilePictureUrl;
    }

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $set: updateData },
      { new: true }
    ).select('-password -otp');

    if (!updatedUser) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, 'User not found');
    }

    return sendResponse(200, ResponseCodes.SUCCESS, 'Profile updated successfully', {
      success: true,
      user: updatedUser,
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Failed to update profile');
  }
}
