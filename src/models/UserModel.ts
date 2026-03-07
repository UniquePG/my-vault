import { Document, model, models, Schema } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  encryptionSalt: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  otpVerified?: boolean;
  otp?: string;
  phoneNumber?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  profilePicture?: string;
  location?: string;
  bio?: string;
  socialLinks?: {
    instagram?: string;
    linkedin?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  encryptionSalt: { type: String, required: true },
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: { type: String },
  otp: { type: String, required: true },
  otpVerified: { type: Boolean, default: false },
  phoneNumber: { type: String },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  profilePicture: { type: String },
  location: { type: String },
  bio: { type: String },
  socialLinks: {
    instagram: { type: String },
    linkedin: { type: String }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = models.User || model<IUser>('User', UserSchema);
export default User;
