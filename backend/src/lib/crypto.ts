/**
 * AES-256-GCM authenticated encryption for storing user API keys.
 *
 * Security properties:
 * - AES-256-GCM provides both confidentiality AND integrity (auth tag prevents tampering)
 * - Each encryption generates a random 16-byte IV — identical plaintexts produce different ciphertexts
 * - The key is derived from ENCRYPTION_SECRET using scrypt (memory-hard, GPU-resistant)
 * - Derived key is cached after first call — scrypt is intentionally slow; don't repeat it per request
 * - NEVER log the output of encrypt() or decrypt() — it contains or decrypts to an API key
 *
 * Storage format: `<iv_hex>:<authTag_hex>:<ciphertext_hex>`
 */

import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'crypto';

const ALGORITHM  = 'aes-256-gcm';
const KEY_LEN    = 32;   // 256-bit key
const IV_LEN     = 16;   // 128-bit IV (GCM standard)
const SCRYPT_N   = 16384;
const SCRYPT_R   = 8;
const SCRYPT_P   = 1;
const SALT       = 'deutschflow:v1:key-encryption';  // domain-specific, non-secret

let _cachedKey: Buffer | null = null;

function getDerivedKey(): Buffer {
  if (_cachedKey) return _cachedKey;

  const secret = process.env.ENCRYPTION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      'ENCRYPTION_SECRET env var is required and must be at least 32 characters. ' +
      'Generate one with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"',
    );
  }

  _cachedKey = scryptSync(secret, SALT, KEY_LEN, { N: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P });
  return _cachedKey;
}

/** Encrypt a plaintext string. Returns `iv:authTag:ciphertext` (hex). */
export function encrypt(plaintext: string): string {
  const key = getDerivedKey();
  const iv  = randomBytes(IV_LEN);

  const cipher    = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag   = cipher.getAuthTag();

  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

/** Decrypt a value produced by `encrypt()`. Throws on tampered or malformed input. */
export function decrypt(encryptedData: string): string {
  const key   = getDerivedKey();
  const parts = encryptedData.split(':');

  if (parts.length !== 3) throw new Error('Invalid encrypted payload format');

  const iv         = Buffer.from(parts[0], 'hex');
  const authTag    = Buffer.from(parts[1], 'hex');
  const ciphertext = Buffer.from(parts[2], 'hex');

  const decipher = createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);

  return decipher.update(ciphertext).toString('utf8') + decipher.final('utf8');
}

/**
 * Returns a masked preview safe to display in the UI.
 * "AIzaSyD1qlSmBvtMA-NYkZ7RpuSVxE8Q4zX2a64" → "AIzaSyD***a64"
 */
export function maskApiKey(key: string): string {
  if (key.length <= 10) return '***';
  const prefix = key.slice(0, 7);
  const suffix = key.slice(-3);
  const masked = '*'.repeat(Math.max(3, key.length - 10));
  return `${prefix}${masked}${suffix}`;
}

/** Validate the encryption key is available at startup — fail fast, not mid-request. */
export function validateEncryptionSecret(): void {
  getDerivedKey();  // throws if ENCRYPTION_SECRET is missing or too short
}
