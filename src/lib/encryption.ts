import sodium from 'libsodium-wrappers';

const secretKey = process.env.ENCRYPTION_SECRET_KEY || 'default_secret_key_32_chars'; // Must be 32 bytes
const ivLength = 16; // AES block size, usually 16 bytes

export async function encrypt(text: string): Promise<string> {
  // Initialize libsodium
  await sodium.ready;

  // Convert the secret key and text to Buffers
  const key = Buffer.from(secretKey, 'utf-8');
  const message = Buffer.from(text, 'utf-8');

  // Generate a random nonce (similar to IV)
  const nonce = sodium.randombytes_buf(ivLength);

  // Encrypt the message using secret key and nonce
  const encrypted = sodium.crypto_secretbox_easy(message, nonce, key);

  // Return the nonce + encrypted message as a string (base64 encoded)
  return nonce.toString() + ':' + encrypted.toString();
}

export async function decrypt(encryptedText: string): Promise<string> {
  // Initialize libsodium
  await sodium.ready;

  // Split the input into nonce and encrypted message
  const [nonceHex, encryptedHex] = encryptedText.split(':');
  const nonce = Buffer.from(nonceHex, 'hex');
  const encrypted = Buffer.from(encryptedHex, 'hex');

  // Convert the secret key to a Buffer
  const key = Buffer.from(secretKey, 'utf-8');

  // Decrypt the message using secret key and nonce
  const decrypted = sodium.crypto_secretbox_open_easy(encrypted, nonce, key);

  // Check if decryption was successful
  if (!decrypted) {
    throw new Error('Failed to decrypt the message');
  }

  // Use TextDecoder to decode the decrypted message (Uint8Array) into a string
  const text = new TextDecoder('utf-8').decode(decrypted);

  return text;
}
