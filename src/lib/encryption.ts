import sodium from 'libsodium-wrappers-sumo';

// Initialize sodium
let isInitialized = false;
const initSodium = async () => {
  if (!isInitialized) {
    await sodium.ready;
    isInitialized = true;
  }
};

/**
 * Derive a strong symmetric encryption key from the master secret
 */
const getSymmetricKey = (masterPasswordHash: string) => {
  return sodium.crypto_generichash(
    sodium.crypto_secretbox_KEYBYTES,
    sodium.from_string(masterPasswordHash),
    null,
  );
};

/**
 * Encrypt plain text password
 * @param {string} plainText
 * @param {string} masterPasswordHash
 * @returns {string} Encrypted base64 string
 */
export const encryptPassword = async (plainText: string, masterPasswordHash: string) => {
  try {
    await initSodium();
    const key = getSymmetricKey(masterPasswordHash);

    const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
    const cipher = sodium.crypto_secretbox_easy(
      sodium.from_string(plainText),
      nonce,
      key
    );

    // Combine nonce + cipher into one Uint8Array
    const combined = new Uint8Array(nonce.length + cipher.length);
    combined.set(nonce);
    combined.set(cipher, nonce.length);

    // Encode to base64 for easy storage
    return sodium.to_base64(combined, sodium.base64_variants.ORIGINAL);
  } catch (error) {
    console.error('Error encrypting password:', error);
    throw new Error('Failed to encrypt password');
  }
};

/**
 * Decrypt encrypted password
 * @param {string} encrypted
 * @param {string} masterPasswordHash
 * @returns {string} Decrypted plain text
 */
export const decryptPassword = async (encrypted: string, masterPasswordHash: string) => {
  try {
    await initSodium();
    const key = getSymmetricKey(masterPasswordHash);

    const combined = sodium.from_base64(encrypted, sodium.base64_variants.ORIGINAL);

    const nonce = combined.slice(0, sodium.crypto_secretbox_NONCEBYTES);
    const cipher = combined.slice(sodium.crypto_secretbox_NONCEBYTES);

    const decrypted = sodium.crypto_secretbox_open_easy(cipher, nonce, key);

    if (!decrypted) {
      throw new Error('Failed to decrypt password: Invalid key or data');
    }

    return sodium.to_string(decrypted);
  } catch (error) {
    console.error('Error decrypting password:', error);
    throw new Error('Failed to decrypt password');
  }
};

/**
 * Re-encrypt all vault items when master password changes
 * @param {string[]} encryptedPasswords Array of encrypted passwords
 * @param {string} oldMasterPasswordHash Old master password hash
 * @param {string} newMasterPasswordHash New master password hash
 * @returns {string[]} Array of re-encrypted passwords
 */
export const reEncryptPasswords = async (
  encryptedPasswords: string[],
  oldMasterPasswordHash: string,
  newMasterPasswordHash: string
): Promise<string[]> => {
  try {
    await initSodium();

    // Decrypt all passwords with old master password
    const decryptedPasswords = await Promise.all(
      encryptedPasswords.map(encryptedPass => 
        decryptPassword(encryptedPass, oldMasterPasswordHash)
      )
    );

    // Re-encrypt all passwords with new master password
    const reEncryptedPasswords = await Promise.all(
      decryptedPasswords.map(plainPass => 
        encryptPassword(plainPass, newMasterPasswordHash)
      )
    );

    return reEncryptedPasswords;
  } catch (error) {
    console.error('Error re-encrypting passwords:', error);
    throw new Error('Failed to re-encrypt passwords');
  }
};

