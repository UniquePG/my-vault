import crypto from 'crypto';

export interface EncryptedData {
  data: string;
  iv: string;
}

export class ServerCrypto {
  private static keyLength = 32; // 256 bits
  private static ivLength = 16; // 128 bits

  static generateSalt(): string {
    return crypto.randomBytes(16).toString('hex');
  }

  static async deriveKey(password: string, salt: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      crypto.pbkdf2(
        password,
        Buffer.from(salt, 'hex'),
        100000, // iterations
        this.keyLength,
        'sha256',
        (err, key) => {
          if (err) reject(err);
          else resolve(key);
        }
      );
    });
  }

  static async encryptData(plaintext: string, password: string, salt: string): Promise<EncryptedData> {
    const key = await this.deriveKey(password, salt);
    const iv = crypto.randomBytes(this.ivLength);
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    return {
      data: encrypted,
      iv: iv.toString('hex')
    };
  }

  static async decryptData(encryptedData: EncryptedData, password: string, salt: string): Promise<string> {
    const key = await this.deriveKey(password, salt);
    const decipher = crypto.createDecipheriv(
      'aes-256-cbc',
      key,
      Buffer.from(encryptedData.iv, 'hex')
    );

    let decrypted = decipher.update(encryptedData.data, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  }

  static async reEncryptData(
    encryptedData: EncryptedData,
    oldPassword: string,
    oldSalt: string,
    newPassword: string,
    newSalt: string
  ): Promise<EncryptedData> {
    const decrypted = await this.decryptData(encryptedData, oldPassword, oldSalt);
    return await this.encryptData(decrypted, newPassword, newSalt);
  }
}
