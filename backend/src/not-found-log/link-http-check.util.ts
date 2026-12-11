import * as dns from 'node:dns';
import * as http from 'node:http';
import * as https from 'node:https';
import * as net from 'node:net';
import { INTERNAL_HOSTS, SITE_ORIGIN } from './link-extractor.util';

export type LinkCheckState = 'ok' | 'broken' | 'redirect' | 'error';

export interface LinkCheckResult {
  state: LinkCheckState;
  status: number | null;
  /** where the link ends up after redirects (only when it redirects or the final page is broken) */
  finalUrl: string | null;
  message: string | null;
}

const TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 5;
const USER_AGENT = 'HCI-CMS-LinkChecker/1.0 (+https://hcinterior.in)';

/* ---------- never let the server be used to reach private networks ---------- */

export function isPrivateIp(ip: string): boolean {
  const value = String(ip || '').toLowerCase().replace(/^\[|\]$/g, '');
  const mapped = value.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return isPrivateIp(mapped[1]);

  if (net.isIPv4(value)) {
    const [a, b] = value.split('.').map(Number);
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0)
    );
  }
  if (net.isIPv6(value)) {
    return (
      value === '::' || value === '::1' ||
      value.startsWith('fc') || value.startsWith('fd') ||
      /^fe[89ab]/.test(value)
    );
  }
  return false;
}

// Checked again at connect time, so a DNS answer that changes cannot sneak past.
const safeLookup: any = (hostname: string, options: any, callback: any) => {
  dns.lookup(hostname, options, (err: any, address: any, family: any) => {
    if (err) return callback(err, address, family);
    const list: Array<{ address: string }> = Array.isArray(address) ? address : [{ address }];
    if (list.some((entry) => isPrivateIp(entry.address))) {
      return callback(new Error('Blocked: address is on a private network'), undefined, undefined);
    }
    return callback(null, address, family);
  });
};

/* ---------- one request, never follows redirects by itself ---------- */

interface Hop {
  status: number;
  location: string | null;
}

function requestOnce(url: URL, method: 'HEAD' | 'GET', external: boolean): Promise<Hop> {
  return new Promise((resolve, reject) => {
    const host = url.hostname.replace(/^\[|\]$/g, '');
    if (external && net.isIP(host) && isPrivateIp(host)) {
      return reject(new Error('Blocked: address is on a private network'));
    }

    const lib = url.protocol === 'https:' ? https : http;
    const req = lib.request(
      {
        protocol: url.protocol,
        hostname: host,
        port: url.port || undefined,
        path: `${url.pathname}${url.search}`,
        method,
        timeout: TIMEOUT_MS,
        ...(external ? { lookup: safeLookup } : {}),
        headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
      },
      (res) => {
        const location = typeof res.headers.location === 'string' ? res.headers.location : null;
        const status = res.statusCode || 0;
        res.destroy(); // headers are enough, do not download the page
        resolve({ status, location });
      },
    );
    req.on('timeout', () => req.destroy(new Error('Timed out')));
    req.on('error', reject);
    req.end();
  });
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const describeError = (error: any): string => {
  const code = error?.code;
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN') return 'Domain not found';
  if (code === 'ECONNREFUSED') return 'Connection refused';
  if (code === 'ECONNRESET') return 'Connection reset';
  if (code === 'CERT_HAS_EXPIRED' || String(code).startsWith('ERR_TLS') || /certificate/i.test(error?.message || '')) {
    return 'SSL certificate problem';
  }
  return String(error?.message || 'Could not connect').slice(0, 200);
};

/** HEAD first (light). Servers that dislike HEAD, or answer 4xx/5xx, are asked again with GET. */
async function fetchStatus(url: URL, external: boolean): Promise<Hop> {
  let headError: any = null;
  try {
    const head = await requestOnce(url, 'HEAD', external);
    if (head.status > 0 && head.status < 400) return head;
  } catch (error) {
    headError = error;
    if (/Blocked:/.test(String((error as any)?.message))) throw error;
  }

  try {
    return await requestOnce(url, 'GET', external);
  } catch (error) {
    if (/Blocked:/.test(String((error as any)?.message))) throw error;
    await wait(1500); // one more try for a temporary network hiccup
    try {
      return await requestOnce(url, 'GET', external);
    } catch (second) {
      throw second || headError;
    }
  }
}

// http->https, www and a trailing slash are not worth reporting as "redirects".
const bare = (value: string) =>
  value.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');

/**
 * Checks one link. `target` is "/path?query" (internal) or a full URL (external).
 * Only 404 / 410 count as broken: 401/403/429 etc. usually mean "bot blocked", not "page gone".
 */
export async function checkLink(target: string, kind: 'internal' | 'external'): Promise<LinkCheckResult> {
  let current: URL;
  try {
    current = new URL(kind === 'internal' ? `${SITE_ORIGIN}${target}` : target);
  } catch {
    return { state: 'error', status: null, finalUrl: null, message: 'Invalid URL' };
  }

  const start = current.href;
  const visited = new Set<string>([start]);
  let firstRedirectStatus: number | null = null;
  let hops = 0;

  try {
    for (let i = 0; i <= MAX_REDIRECTS; i += 1) {
      const external = !INTERNAL_HOSTS.has(current.hostname.toLowerCase());
      const hop = await fetchStatus(current, external);

      if ([301, 302, 303, 307, 308].includes(hop.status) && hop.location) {
        let next: URL;
        try {
          next = new URL(hop.location, current);
        } catch {
          return { state: 'error', status: hop.status, finalUrl: null, message: 'Redirects to an invalid URL' };
        }
        if (!/^https?:$/.test(next.protocol)) break;
        if (visited.has(next.href)) {
          return { state: 'error', status: hop.status, finalUrl: next.href, message: 'Redirect loop' };
        }
        if (firstRedirectStatus === null) firstRedirectStatus = hop.status;
        visited.add(next.href);
        current = next;
        hops += 1;
        if (i === MAX_REDIRECTS) {
          return { state: 'error', status: hop.status, finalUrl: next.href, message: 'Too many redirects' };
        }
        continue;
      }

      const finalUrl = hops > 0 ? current.href : null;

      if (hop.status === 404 || hop.status === 410) {
        return { state: 'broken', status: hop.status, finalUrl, message: hop.status === 410 ? 'Page gone (410)' : 'Page not found (404)' };
      }
      if (hop.status >= 500) {
        return { state: 'error', status: hop.status, finalUrl, message: `Server error (${hop.status})` };
      }
      if (hops > 0 && bare(current.href) !== bare(start)) {
        return { state: 'redirect', status: firstRedirectStatus, finalUrl: current.href, message: null };
      }
      return { state: 'ok', status: hop.status, finalUrl: null, message: null };
    }
  } catch (error: any) {
    return { state: 'error', status: null, finalUrl: hops > 0 ? current.href : null, message: describeError(error) };
  }

  return { state: 'ok', status: null, finalUrl: null, message: null };
}
