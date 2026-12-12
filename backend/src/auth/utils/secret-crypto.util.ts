import * as crypto from 'crypto';
import { jwtConstants } from 'src/jwt/jwt.constants';

/**
 * Encrypts the authenticator secret before it is saved in the database (AES-256-GCM),
 * so a database leak alone does not give away the second factor.
 * Set TWO_FACTOR_ENCRYPTION_KEY in .env (any long random string). If it is missing the
 * JWT secret is used instead, so nothing breaks - but a dedicated key is better.
 */
function key(): Buffer {
  const raw = process.env.TWO_FACTOR_ENCRYPTION_KEY || jwtConstants.secret;
  return crypto.createHash('sha256').update(String(raw)).digest();
}

export function encryptSecret(plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ['v1', iv.toString('base64'), tag.toString('base64'), enc.toString('base64')].join(':');
}

export function decryptSecret(stored: string): string {
  const [v, iv, tag, data] = String(stored || '').split(':');
  if (v !== 'v1' || !iv || !tag || !data) throw new Error('Invalid stored secret');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key(), Buffer.from(iv, 'base64'));
  decipher.setAuthTag(Buffer.from(tag, 'base64'));
  return Buffer.concat([decipher.update(Buffer.from(data, 'base64')), decipher.final()]).toString('utf8');
}
