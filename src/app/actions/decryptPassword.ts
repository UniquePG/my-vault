'use server'

import { decryptPassword } from "@/lib/encryption";


export async function decryptVaultPassword(itemId: string | null, encryptedPassword: string | null, masterPassword: string) {
  try {
    // validate inputs
    if (!itemId || !encryptedPassword || !masterPassword) {
      return {
        success: false,
        message: "Invalid input parameters",
        decryptedPassword: null
      };
    }

    // Decrypt the password using the provided master password
    const decryptedPassword = await decryptPassword(encryptedPassword, masterPassword);
    // console.log("Decrypted password:", decryptedPassword);
    return {
      success: true,
      message: "Password decrypted successfully",
      decryptedPassword: decryptedPassword
    };

  } catch (error) {
    console.error("Error decrypting password:", error);
    return {
      success: false,
      message: "Failed to decrypt password",
      decryptedPassword: null
    };
  }
}
