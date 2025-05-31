'use client';

import CryptoJS from 'crypto-js';

const ENC_KEY_STRING = process.env.NEXT_PUBLIC_LOCAL_STORAGE_ENC_KEY || '';
const ENC_KEY = CryptoJS.SHA256(ENC_KEY_STRING); // 256-bit key from secret
const IV = CryptoJS.SHA256(ENC_KEY_STRING).toString().slice(0, 16); // 16 bytes for AES IV
const ENC_IV = CryptoJS.enc.Utf8.parse(IV);

export const encrypt = (data: string): string => {
  const encrypted = CryptoJS.AES.encrypt(data, ENC_KEY, {
    iv: ENC_IV,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString(); // base64 encoded
};

export const decrypt = (ciphertext: string): string => {
  const decrypted = CryptoJS.AES.decrypt(ciphertext, ENC_KEY, {
    iv: ENC_IV,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};

// ✅ Set data to localStorage (any type)
export const setDataToLocalStorage = (key: string, value: unknown): void => {
  if (typeof window === 'undefined') return;

  try {
    const stringifiedValue = JSON.stringify(value);
    const encryptedKey = encrypt(key);
    const encryptedValue = encrypt(stringifiedValue);
    
    localStorage.setItem(encryptedKey, encryptedValue);
  } catch (error) {
    console.error('Error encrypting and storing item:', error);
  }
};

// ✅ Get data from localStorage
export const getDataFromLocalStorage = <T = unknown>(key: string): T | null => {
  if (typeof window === 'undefined') return null;

  try {
    const encryptedKey = encrypt(key);
    
    const encryptedValue = localStorage.getItem(encryptedKey);
    if (!encryptedValue) return null;

    const decryptedValue = decrypt(encryptedValue);
    return JSON.parse(decryptedValue) as T;
  } catch (error) {
    console.error('Error decrypting item:', error);
    return null;
  }
};

// ✅ Remove encrypted item
export const removeDataFromLocalStorage = (key: string): void => {
  if (typeof window === 'undefined') return;

  try {
    const encryptedKey = encrypt(key);
    localStorage.removeItem(encryptedKey);
  } catch (error) {
    console.error('Error removing item:', error);
  }
};
