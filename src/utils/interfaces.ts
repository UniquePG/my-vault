import { EncryptedData } from "../../types/Types";

//--------------------------------------Register Form--------------------------------------
export interface SignupCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  encryptionSalt: string;
}

export interface SignupResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  },
  password: string; // This is the plaintext password used for encryption
}


//--------------------------------------Login Form--------------------------------------
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    otpVerified: boolean;
    encryptionSalt?: string;
    createdAt: string;
    updatedAt: string;
  };
  password: string; // This is the plaintext password used for encryption
}

//--------------------------------------OTP Form--------------------------------------
export interface VerifyOtpProps {
  email?: string;
}

// API types
export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  verified: boolean;
  token?: string;
}

//--------------------------------------Vault Items--------------------------------------
export interface VaultItemInput {
  title: string;
  emailOrUsername: string;
  password: EncryptedData | string;
  url?: string;
  notes?: string;
  category: string;
}

export interface VaultItemResponse {
  id: string;
  title: string;
  username: string;
  url?: string;
  notes?: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  isFavourite: boolean;
}

export interface VaultApiResponse {
  status: number;
  message: string;
  data?: VaultItemResponse;
}

//--------------------------------------Update Profile--------------------------------------
export interface UpdateProfileResponse {
  code: number;
  message: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    otpVerified: boolean;
    encryptionSalt: string;
    profilePicture?: string;
    phoneNumber?: string;
    dateOfBirth?: string;
    gender?: string;
    bio?: string;
    location?: string;
    socialLinks?: {
      instagram?: string;
      linkedin?: string;
    };
    createdAt: string;
    updatedAt: string;
  };
};