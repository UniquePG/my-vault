/* eslint-disable @typescript-eslint/no-explicit-any */
'use server'
// import dynamic from 'next/dynamic';

// Dynamically import argon2 only on the server side
// const argon2 = dynamic(() => import('argon2'), { ssr: false });
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User, { IUser } from '@/models/UserModel';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

export const hashMasterPassword = async (plainPassword: string) => {
  try {
    const hash = await argon2.hash(plainPassword, {
      type: argon2.argon2id,  
      memoryCost: 2 ** 16,
      timeCost: 5,  
      parallelism: 1,
      hashLength: 32,
    });
    return hash;
  } catch (error) {
    console.log("err", error);
    
    throw new Error('Failed to hash password');
  }
};

export const verifyMasterPassword = async (hash: string, plainPassword: string) => {
  try {
    const isValid = await argon2.verify(hash, plainPassword);
    return isValid;
  } catch (error) {
    console.log("err", error);
    throw new Error('Failed to verify password');
  }
};

export async function generateToken(user: IUser): Promise<string> {
  return jwt.sign(
    { userId: user._id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export async function verifyToken(token: string): Promise<any> {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.log("error", error);
    return null;
  }
}

export const getUserFromToken = async (token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string };
    const user = await User.findById(decoded.userId);
    return user;
  } catch (error) {
    console.log("Error decoding token:", error);
    return null;
  }
};

export const getToken = async ()=> {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
}

export const saveToken = async (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
  return null;
}
