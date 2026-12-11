import { createHash } from 'crypto';

/** Website the internal links are checked against. Set LINK_CHECK_SITE_ORIGIN in .env to test on staging. */
export const SITE_ORIGIN = String(process.env.LINK_CHECK_SITE_ORIGIN || 'https://hcinterior.in').replace(/\/+$/, '');

const originHost = (() => {
  try {
    return new URL(SITE_ORIGIN).hostname.toLowerCase();
  } catch {
    return 'hcinterior.in';
  }
})();

/** Hosts that mean "this website" (same list the 404 log uses). */
export const INTERNAL_HOSTS = new Set([
  'hcinterior.in',
  'www.hcinterior.in',
  'staging.hcinterior.in',
  'localhost',
  originHost,
]);

// CMS / system paths are never public content links.
const IGNORED_PREFIXES = ['/cms', '/dashboard', '/login', '/api', '/_next'];

export type LinkKind = 'internal' | 'external';

export interface RawLink {
  href: string;
  text: string;
}

export interface FoundLink {
  /** exactly as the editor typed it (entities decoded, #fragment removed) */
  display: string;
  /** internal: "/path?query"   external: full URL */
  target: string;
  kind: LinkKind;
  text: string;
  hash: string;
}

const decodeEntities = (value: string): string =>
  value
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#0*38;|&amp;/gi, '&');

const cleanText = (html: string): string =>
  decodeEntities(String(html || '').replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);

/* ------------------------------------------------------------------ */
/* 1. Pull raw hrefs out of stored content                            */
/* ------------------------------------------------------------------ */

// Blog layout settings travel inside the description as ONE hidden comment (see utils/blogSettings.js).
const BLOG_SETTINGS_RE = /<!--hc-blog-settings:([\s\S]*?)-->/g;

// Keys that hold a link in the JSON blocks (FAQ / accordion / content blocks / buttons).
const LINK_KEYS = new Set([
  'href', 'link', 'link_url', 'linkurl', 'button_link', 'buttonlink', 'button_url', 'buttonurl',
  'cta_link', 'ctalink', 'cta_url', 'ctaurl', 'btn_link', 'btnlink', 'btn_url', 'read_more_link',
]);

const A_TAG_RE = /<a\b([^>]*)>([\s\S]*?)(?:<\/a\s*>|$)/gi;
const HREF_RE = /\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;

export function extractLinksFromHtml(html: string, out: RawLink[] = []): RawLink[] {
  if (typeof html !== 'string' || !html) return out;

  // Hidden blog-settings comment: its FAQ/sidebar text can contain links too.
  let body = html.replace(BLOG_SETTINGS_RE, (_m, json) => {
    try {
      extractLinksFromValue(JSON.parse(json), out);
    } catch {
      /* a damaged comment is simply ignored */
    }
    return ' ';
  });
  body = body.replace(/<!--[\s\S]*?-->/g, ' ');

  A_TAG_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = A_TAG_RE.exec(body))) {
    const href = HREF_RE.exec(` ${match[1]}`);
    if (!href) continue;
    out.push({ href: href[1] ?? href[2] ?? href[3] ?? '', text: cleanText(match[2]) });
  }
  return out;
}

/** Accepts HTML strings, JSON strings, objects and arrays (the shapes the CMS columns use). */
export function extractLinksFromValue(value: any, out: RawLink[] = [], depth = 0): RawLink[] {
  if (value == null || depth > 12) return out;

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if ((trimmed.startsWith('{') || trimmed.startsWith('[')) && trimmed.length > 1) {
      try {
        return extractLinksFromValue(JSON.parse(trimmed), out, depth + 1);
      } catch {
        /* not JSON - treat as HTML below */
      }
    }
    if (/<a\b/i.test(value) || value.includes('hc-blog-settings')) extractLinksFromHtml(value, out);
    return out;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => extractLinksFromValue(item, out, depth + 1));
    return out;
  }

  if (typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      if (typeof item === 'string' && LINK_KEYS.has(key.toLowerCase())) {
        out.push({ href: item, text: '' });
      } else {
        extractLinksFromValue(item, out, depth + 1);
      }
    });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* 2. Decide what is checkable and how                                 */
/* ------------------------------------------------------------------ */

const sha1 = (value: string) => createHash('sha1').update(value).digest('hex');

export function classifyLink(raw: string): Omit<FoundLink, 'text'> | null {
  let value = decodeEntities(String(raw ?? '')).replace(/[\r\n\t]/g, '').trim();
  if (!value || value.length > 1000) return null;
  if (value.startsWith('#')) return null;
  if (/\{\{|\}\}|\$\{|%7B%7B/i.test(value)) return null; // template placeholder
  if (/^(mailto|tel|sms|whatsapp|javascript|data|blob|file|ftp|skype|intent|callto):/i.test(value)) return null;

  if (value.startsWith('//')) value = `https:${value}`;
  const absolute = /^https?:\/\//i.test(value);
  if (!absolute && !value.startsWith('/')) return null; // bare words / relative text: cannot be checked reliably

  value = value.replace(/ /g, '%20');
  let parsed: URL;
  try {
    parsed = new URL(value, SITE_ORIGIN);
  } catch {
    return null;
  }
  parsed.hash = '';
  const display = value.split('#')[0];
  const host = parsed.hostname.toLowerCase();

  if (absolute && !INTERNAL_HOSTS.has(host)) {
    return { display, target: parsed.toString(), kind: 'external', hash: sha1(parsed.toString()) };
  }

  let path = parsed.pathname.replace(/\/{2,}/g, '/');
  if (path.length > 1) path = path.replace(/\/+$/, '');
  if (!path) path = '/';
  const lower = path.toLowerCase();
  if (IGNORED_PREFIXES.some((p) => lower === p || lower.startsWith(`${p}/`))) return null;

  const target = `${path}${parsed.search}`;
  return { display, target, kind: 'internal', hash: sha1(target.toLowerCase()) };
}

/** Raw hrefs -> unique, checkable links (one entry per distinct target). */
export function toFoundLinks(raw: RawLink[]): FoundLink[] {
  const seen = new Map<string, FoundLink>();
  for (const item of raw) {
    const info = classifyLink(item.href);
    if (!info) continue;
    const existing = seen.get(info.hash);
    if (existing) {
      if (!existing.text && item.text) existing.text = item.text;
      continue;
    }
    seen.set(info.hash, { ...info, text: item.text || '' });
  }
  return Array.from(seen.values());
}
