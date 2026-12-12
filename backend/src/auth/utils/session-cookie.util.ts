import { CookieOptions, Request } from 'express';

/**
 * Protected session cookie.
 *  - HttpOnly  : JavaScript (and therefore XSS) cannot read it
 *  - Secure    : only sent over HTTPS (automatic in production, override with COOKIE_SECURE)
 *  - SameSite  : 'lax' by default (blocks cross-site POST/PUT/DELETE); override with COOKIE_SAMESITE
 * Optional: COOKIE_DOMAIN (e.g. .hcinterior.in) when the API and CMS live on different sub-domains.
 */
export const SESSION_COOKIE_NAME = 'hci_session';

export function sessionCookieOptions(maxAgeMs?: number): CookieOptions {
  const sameSiteEnv = String(process.env.COOKIE_SAMESITE || 'lax').toLowerCase();
  const sameSite = (['lax', 'strict', 'none'].includes(sameSiteEnv) ? sameSiteEnv : 'lax') as 'lax' | 'strict' | 'none';
  const secureEnv = process.env.COOKIE_SECURE;
  let secure = secureEnv ? secureEnv === 'true' : process.env.NODE_ENV === 'production';
  if (sameSite === 'none') secure = true; // browsers reject SameSite=None without Secure
  const opts: CookieOptions = { httpOnly: true, secure, sameSite, path: '/' };
  if (process.env.COOKIE_DOMAIN) opts.domain = process.env.COOKIE_DOMAIN;
  if (maxAgeMs) opts.maxAge = maxAgeMs;
  return opts;
}

export function readCookie(req: Request, name: string): string | null {
  const header = req?.headers?.cookie;
  if (!header) return null;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) {
      try {
        return decodeURIComponent(part.slice(idx + 1).trim());
      } catch {
        return null;
      }
    }
  }
  return null;
}

export const cookieJwtExtractor = (req: Request): string | null => readCookie(req, SESSION_COOKIE_NAME);
