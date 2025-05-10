import sodium from 'libsodium-wrappers';

await sodium.ready;

/**
 * Derive a strong symmetric encryption key from the master secret
 */
const getSymmetricKey = (masterPasswordHash: string) => {
  // derive a 32-byte key from the master key
  return sodium.crypto_generichash(32, sodium.from_string(masterPasswordHash));
};

/**
 * Encrypt plain text password
 * @param {string} plainText
 * @param {string} masterPasswordHash
 * @returns {string} Encrypted base64 string
 */
export const encryptPassword =  (plainText: string, masterPasswordHash: string) => {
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
};

/**
 * Decrypt encrypted password
 * @param {string} encrypted
 * @param {string} masterPasswordHash
 * @returns {string} Decrypted plain text
 */
export const decryptPassword = (encrypted: string, masterPasswordHash: string) => {
  const key = getSymmetricKey(masterPasswordHash);

  const combined = sodium.from_base64(encrypted, sodium.base64_variants.ORIGINAL);

  const nonce = combined.slice(0, sodium.crypto_secretbox_NONCEBYTES);
  const cipher = combined.slice(sodium.crypto_secretbox_NONCEBYTES);

  const decrypted = sodium.crypto_secretbox_open_easy(cipher, nonce, key);

  if (!decrypted) {
    throw new Error('Failed to decrypt password: Invalid key or data');
  }

  return sodium.to_string(decrypted);
};
  
