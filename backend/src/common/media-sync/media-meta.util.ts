import { basename, extname } from 'node:path';

export interface MediaMeta {
  alt?: string;
  title?: string;
  description?: string;
}
/** key = "folder/filename" */
export type MetaMap = Map<string, MediaMeta>;

export interface AltPair {
  image: string;
  alt: string;
}

const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)(\?[^"'\s]*)?$/i;
const ALT_KEY_RE = /^(.*?)(_alt_text|_alt|Alt|AltText|^alt|^alt_text|^altText)$/;

/** Name generated from the file name is not a real alt text. */
export const fallbackAlt = (filename: string) =>
  basename(filename, extname(filename)).replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Website image';

export function parseImageRef(value: unknown): { folder: string | null; filename: string } | null {
  if (typeof value !== 'string' || value.length > 2000 || !IMAGE_RE.test(value)) return null;
  let clean = value.split('?')[0].replace(/\\/g, '/');
  try { clean = decodeURIComponent(clean); } catch { /* keep as is */ }
  const match = clean.match(/(?:^|\/)uploads\/([\w-]+)\/([^/]+)$/);
  if (match) return { folder: match[1], filename: match[2] };
  // bare file names are how most tables store images; other paths are static assets
  return clean.includes('/') ? null : { folder: null, filename: clean };
}

export function findMeta(map: MetaMap, value: unknown): MediaMeta | null {
  const ref = parseImageRef(value);
  if (!ref) return null;
  if (ref.folder) return map.get(`${ref.folder}/${ref.filename}`) || null;
  const hits = [...map.keys()].filter((key) => key.endsWith(`/${ref.filename}`));
  return hits.length === 1 ? map.get(hits[0]) : null; // never guess between folders
}

/** Which keys of the same object hold the image described by an alt key. */
function imageKeysFor(altKey: string): string[] {
  const match = altKey.match(ALT_KEY_RE);
  if (!match) return [];
  const base = match[1];
  if (!base) return ['image', 'src', 'url', 'image_url', 'imageUrl'];
  return [base, `${base}_image`, `${base}Url`, `${base}_url`, `${base}_desktop`, `${base}_mobile`];
}

const isWalkable = (value: any) =>
  value !== null && typeof value === 'object' && !(value instanceof Date) &&
  !Buffer.isBuffer(value) && typeof value.pipe !== 'function' && !value.getStream;

const parseJson = (text: string) => {
  const trimmed = text.trim();
  if (!/^[[{]/.test(trimmed)) return undefined;
  try { return JSON.parse(trimmed); } catch { return undefined; }
};

const IMG_RE = /<img\b[^>]*>/gi;
const attr = (tag: string, name: string) => {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return match ? match[1] ?? match[2] ?? '' : null;
};
const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unescapeAttr = (value: string) =>
  value.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function setAttr(tag: string, name: string, value: string | null) {
  const stripped = tag.replace(new RegExp(`\\s${name}(\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?(?=[\\s/>])`, 'gi'), '');
  if (value === null) return stripped;
  return stripped.replace(/\s*(\/?)>$/, (_all, slash) => ` ${name}="${escapeAttr(value)}"${slash ? ' /' : ''}>`);
}

export function applyToHtml(html: string, map: MetaMap): string {
  return html.replace(IMG_RE, (tag) => {
    const meta = findMeta(map, attr(tag, 'src'));
    let next = tag;
    if (meta?.alt) next = setAttr(next, 'alt', meta.alt);
    for (const [field, name] of [['title', 'title'], ['description', 'data-description']] as const) {
      const marker = `data-library-${field}`;
      if (meta?.[field]) next = setAttr(setAttr(next, name, meta[field]), marker, '1');
      else if (attr(next, marker) !== null) next = setAttr(setAttr(next, name, null), marker, null);
    }
    return next;
  });
}

/** Returns a copy with Media Library values applied; unchanged branches are returned as they are. */
export function applyMeta(value: any, map: MetaMap, depth = 0): any {
  if (depth > 8) return value;
  if (typeof value === 'string') {
    if (value.includes('<img')) {
      const parsed = parseJson(value);
      if (parsed === undefined) return applyToHtml(value, map);
    }
    const parsed = parseJson(value);
    if (parsed === undefined) return value;
    const next = applyMeta(parsed, map, depth + 1);
    return next === parsed ? value : JSON.stringify(next);
  }
  if (!isWalkable(value)) return value;

  let copy: any = null;
  const write = (key: string, next: unknown) => {
    copy ||= Array.isArray(value) ? [...value] : Object.assign(Object.create(Object.getPrototypeOf(value)), value);
    copy[key] = next;
  };
  for (const key of Object.keys(value)) {
    const next = applyMeta(value[key], map, depth + 1);
    if (next !== value[key]) write(key, next);
  }
  if (!Array.isArray(value)) {
    for (const key of Object.keys(value)) {
      for (const imageKey of imageKeysFor(key)) {
        const meta = findMeta(map, value[imageKey]);
        if (meta?.alt) {
          if (value[key] !== meta.alt) write(key, meta.alt);
          break;
        }
      }
    }
  }
  return copy || value;
}

/** Every (image, alt) pair found in a payload, database row or HTML string. */
export function collectPairs(value: any, out: AltPair[] = [], depth = 0): AltPair[] {
  if (depth > 8) return out;
  if (typeof value === 'string') {
    const parsed = parseJson(value);
    if (parsed !== undefined) return collectPairs(parsed, out, depth + 1);
    if (value.includes('<img')) {
      for (const tag of value.match(IMG_RE) || []) {
        const image = attr(tag, 'src');
        const alt = unescapeAttr(attr(tag, 'alt') || '').trim();
        if (image && alt) out.push({ image, alt });
      }
    }
    return out;
  }
  if (!isWalkable(value)) return out;
  for (const key of Object.keys(value)) {
    collectPairs(value[key], out, depth + 1);
    const alt = typeof value[key] === 'string' ? value[key].trim() : '';
    if (!alt || Array.isArray(value)) continue;
    for (const imageKey of imageKeysFor(key)) {
      if (parseImageRef(value[imageKey])) out.push({ image: value[imageKey], alt });
    }
  }
  return out;
}

/** All plain strings the user submitted, used to tell which alt texts were just typed. */
export function collectStrings(value: any, out = new Set<string>(), depth = 0): Set<string> {
  if (depth > 8) return out;
  if (typeof value === 'string') {
    const parsed = parseJson(value);
    if (parsed !== undefined) return collectStrings(parsed, out, depth + 1);
    out.add(value.trim());
  } else if (isWalkable(value)) {
    Object.values(value).forEach((item) => collectStrings(item, out, depth + 1));
  }
  return out;
}
