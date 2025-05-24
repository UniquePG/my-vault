//--------------------------------------Register Form--------------------------------------
export interface SignupCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  }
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
    createdAt: string;
    updatedAt: string;


  };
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
  name: string;
  emailOrUsername: string;
  password: string;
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