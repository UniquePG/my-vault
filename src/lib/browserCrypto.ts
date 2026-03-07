'use client';

export interface EncryptedData {
  data: string;
  iv: string;
}

export interface DecryptedData {
  success: boolean;
  decryptedPassword: string;
}

export class BrowserCrypto {
  private static encoder = new TextEncoder();
  private static decoder = new TextDecoder();

  private static async deriveKey(password: string, salt: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const passwordBuffer = encoder.encode(password);
  const saltBuffer = new Uint8Array(Buffer.from(salt, 'hex'));

  // Create a base key from the password
  const baseKey = await crypto.subtle.importKey(
    'raw',
    passwordBuffer,
    'PBKDF2',
    false,
    ['deriveBits']
  );

  // Derive 256 bits (32 bytes) from the base key
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBuffer,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    256 // bits
  );

  // Import the derived bits as an AES-CBC key
  return await crypto.subtle.importKey(
    'raw',
    derivedBits,
    'AES-CBC',
    true,
    ['encrypt', 'decrypt']
  );
  }


  static generateSalt(): string {
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return Buffer.from(array).toString('hex');
  }

  static async encryptData(plaintext: string, password: string, salt: string): Promise<EncryptedData> {
    const key = await this.deriveKey(password, salt);
    
    // Generate random IV
    const iv = crypto.getRandomValues(new Uint8Array(16));
    
    // Encrypt the data
    const encrypted = await crypto.subtle.encrypt(
      {
        name: 'AES-CBC',
        iv
      },
      key,
      this.encoder.encode(plaintext)
    );

    // Convert to hex strings for storage
    return {
      data: Buffer.from(encrypted).toString('hex'),
      iv: Buffer.from(iv).toString('hex')
    };
  }

  static async decryptData(encryptedData: EncryptedData, password: string, salt: string): Promise<DecryptedData> {
    try {
      const key = await this.deriveKey(password, salt);
      
      // Convert hex strings back to buffers
      const encryptedBuffer = Buffer.from(encryptedData.data, 'hex');
      const iv = Buffer.from(encryptedData.iv, 'hex');
  
      // Decrypt the data
      const decrypted = await crypto.subtle.decrypt(
        {
          name: 'AES-CBC',
          iv
        },
        key,
        encryptedBuffer
      );
  
      return {
        success: true,
        decryptedPassword: this.decoder.decode(decrypted)
      };
      
    } catch (error) {
      console.error('Decryption failed:', error);
      return {
        success: false,
        decryptedPassword: ''
      };
    }
  }

  static async reEncryptData(
    encryptedData: EncryptedData,
    oldPassword: string,
    oldSalt: string,
    newPassword: string,
    newSalt: string
  ): Promise<EncryptedData> {
    const decrypted = await this.decryptData(encryptedData, oldPassword, oldSalt);
    return await this.encryptData(decrypted?.decryptedPassword, newPassword, newSalt);
  }

  static async generateEncryptionKey(password: string, salt: string): Promise<string> {
    // // console.log("whileencryptedKeyy", password, salt);
    
    const key = await this.deriveKey(password, salt);
    const rawKey = await crypto.subtle.exportKey('raw', key);
    return Buffer.from(rawKey).toString('hex');
  }

  static async importEncryptionKey(keyHex: string): Promise<CryptoKey> {
    const keyBuffer = Buffer.from(keyHex, 'hex');
    return await crypto.subtle.importKey(
      'raw',
      keyBuffer,
      { name: 'AES-CBC', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }
}
