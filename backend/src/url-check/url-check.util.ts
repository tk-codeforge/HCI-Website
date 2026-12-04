import { ConflictException, Logger } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { canonicalSlugPath } from '../slug-edit/slug-edit.constants';

export type UrlCheckType = 'page' | 'blog';

export interface UrlConflict {
  path: string;
  source: string;
  title?: string;
  message: string;
}

const logger = new Logger('UrlCheck');

/**
 * Normalises whatever the editor typed into a bare slug:
 * "/About-Us/" -> "about-us", "https://hcinterior.in/blog/my-post" (blog) -> "my-post"
 */
export const normalizeSlug = (value: any, type: UrlCheckType = 'page'): string => {
  let s = String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?hcinterior\.in/, '')
    .split(/[?#]/)[0]
    .replace(/^\/+|\/+$/g, '');
  if (type === 'blog') s = s.replace(/^blog\//, '');
  return s;
};

const pathOf = (url: any): string =>
  (String(url ?? '').trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, '').split(/[?#]/)[0].replace(/\/{2,}/g, '/').replace(/\/+$/, '')) || '/';

const centerSlugify = (text = ''): string =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Top-level routes that already exist in the Next.js app (src/app/*) or are system routes. */
const RESERVED_FIRST_SEGMENTS = new Set([
  'about-us', 'api', '_next', 'award-gallery', 'awards', 'blog', 'blog-detail', 'blogs',
  'cancelletion-policy', 'career', 'cms', 'contact', 'contact-us-form', 'content',
  'creating-the-home-of-your-dreams', 'dashboard', 'design-idea', 'design-your-dream-space',
  'designer-choice', 'estimator-for-home', 'exclusive-design', 'experience-center',
  'experience-center-faridabad', 'experience-center-gurugram', 'experience-center-new-delhi',
  'experience-center-noida', 'experience-center-noida-extension', 'experience-form', 'faq',
  'favicon.ico', 'fullimage', 'furniture', 'gallery', 'gallery-inner', 'home', 'home-interior',
  'how-its-works', 'interior-designs-from-the-future', 'interior-inner', 'job-application',
  'leads', 'letest-video-project', 'living-room', 'login', 'luxury-projects', 'manage-job',
  'p', 'portfolio', 'privacy-policy', 'product', 'product-form', 'productss-old', 'profile',
  'project', 'queries', 'queries-form', 'rattan', 'ready-togo-design', 'reallife-portfolio',
  'reclaimed-wood', 'refer-and-earn', 'register', 'residential-projects', 'robots.txt',
  'services', 'services-detail', 'sitemap.xml', 'slider', 'suhail', 'sustainable-furniture',
  'team', 'term-and-condition', 'thank-you', 'thankyou', 'user-queries', 'useraddress',
  'useref', 'users', 'videos', 'wallpaper', 'warranty-assurance', 'what-we-offer',
]);

/** Fixed city / sub-city routes that are real pages in the website code. */
const RESERVED_PATHS = new Set([
  '/interior-designers-in-noida', '/interior-designers-in-greater-noida', '/interior-designers-in-delhi',
  '/interior-designers-in-gurgaon', '/best-interior-designers-in-faridabad', '/interior-designers-in-faridabad',
  '/interior-designers-in-ghaziabad', '/interior-designers-in-manesar', '/interior-designers-in-dwarka',
  '/interior-designers-in-noida-sector-150', '/interior-designers-in-noida-sector-137',
  '/interior-designers-in-noida-sector-74', '/interior-designers-in-noida-sector-75',
  '/interior-designers-in-noida-sector-143', '/interior-designers-in-noida-sector-104',
  '/interior-designers-in-noida-sector-50', '/interior-designers-in-noida-sector-93a',
  '/interior-designers-in-noida-sector-128', '/interior-designers-in-noida-sector-44',
  '/interior-designers-in-gurgaon-golf-course-road', '/interior-designers-in-gurgaon-dlf-phase-1',
  '/interior-designers-in-gurgaon-dlf-phase-5', '/interior-designers-in-gurgaon-sector-56',
  '/interior-designers-in-gurgaon-sector-65', '/interior-designers-in-gurgaon-sohna-road',
  '/interior-designers-in-gurgaon-sector-54', '/interior-designers-in-gurgaon-sector-57',
  '/interior-designers-in-delhi-vasant-vihar', '/interior-designers-in-delhi-south-extension',
  '/interior-designers-in-delhi-greater-kailash', '/interior-designers-in-delhi-defence-colony',
  '/interior-designers-in-delhi-hauz-khas', '/interior-designers-in-delhi-punjabi-bagh',
  '/interior-designers-in-delhi-rohini', '/interior-designers-in-delhi-janakpuri',
]);

const readRows = async (manager: EntityManager, sql: string): Promise<any[]> => {
  try {
    const rows = await manager.query(sql);
    return Array.isArray(rows) ? rows : [];
  } catch (error: any) {
    logger.warn(`URL check query failed (${sql.slice(0, 40)}...): ${error?.message}`);
    return [];
  }
};

const slugOfSeo = (seo: any): string => {
  try {
    const value = typeof seo === 'string' ? JSON.parse(seo) : seo;
    return value?.slug ?? '';
  } catch {
    return '';
  }
};

const exists = (path: string, source: string, title?: string): UrlConflict => ({
  path,
  source,
  title,
  message: title
    ? `This URL already exists: ${path} is already used by ${source} "${title}".`
    : `This URL already exists: ${path} is already used by ${source}.`,
});

/**
 * Returns the first existing URL that clashes with the slug, or null when it is free.
 * `excludeId` is the id of the record being edited, so it never clashes with itself.
 */
export async function findUrlConflict(
  manager: EntityManager,
  type: UrlCheckType,
  rawSlug: any,
  excludeId?: number,
): Promise<UrlConflict | null> {
  const slug = normalizeSlug(rawSlug, type);
  if (!slug) return null;
  const path = type === 'blog' ? `/blog/${slug}` : `/${slug}`;
  const sameRecord = (id: any) => excludeId !== undefined && Number(id) === Number(excludeId);

  if (type === 'page') {
    if (RESERVED_FIRST_SEGMENTS.has(slug.split('/')[0]) || RESERVED_PATHS.has(path)) {
      return exists(path, 'an existing website page or system route');
    }
  }

  // Custom pages (/<slug>) and blogs (/blog/<slug>) keep their slug in seo_content.slug
  const table = type === 'blog' ? 'cms_blog' : 'cms_pages';
  for (const row of await readRows(manager, `SELECT id, title, seo_content FROM ${table}`)) {
    if (sameRecord(row.id)) continue;
    if (normalizeSlug(slugOfSeo(row.seo_content), type) === slug) {
      return exists(path, type === 'blog' ? 'the blog' : 'the page', row.title);
    }
  }

  if (type === 'page') {
    // Experience centers created in the CMS live at /experience-center-<title>
    for (const row of await readRows(manager, 'SELECT id, title FROM cms_experience_center')) {
      if (`experience-center-${centerSlugify(row.title)}` === slug) {
        return exists(path, 'the experience center', row.title);
      }
    }
  }

  // An active URL change (redirect) already starts from this URL
  for (const row of await readRows(manager, 'SELECT id, old_url, is_active FROM redirects')) {
    if ((row.is_active === 0 || row.is_active === false) ) continue;
    if (pathOf(row.old_url) === path.toLowerCase()) {
      return exists(path, 'a URL change (redirect)');
    }
  }

  // Gallery pages with a custom slug
  for (const row of await readRows(manager, 'SELECT entityType, slug, isActive FROM slug_settings')) {
    if (row.isActive === 0 || row.isActive === false) continue;
    const canonical = canonicalSlugPath(row.entityType, row.slug);
    if (canonical && pathOf(canonical) === path.toLowerCase()) {
      return exists(path, 'a gallery page');
    }
  }

  return null;
}

export async function assertUrlAvailable(
  manager: EntityManager,
  type: UrlCheckType,
  rawSlug: any,
  excludeId?: number,
): Promise<void> {
  const conflict = await findUrlConflict(manager, type, rawSlug, excludeId);
  if (conflict) throw new ConflictException(conflict.message);
}


export async function findNewUrlConflict(
  manager: EntityManager,
  rawNewUrl: any,
  excludeRedirectId?: number,
): Promise<UrlConflict | null> {
  const path = pathOf(rawNewUrl);
  const segments = path.split('/').filter(Boolean);
  if (!segments.length) return exists('/', 'the home page');

  let conflict: UrlConflict | null = null;

  if (segments[0] === 'blog' && segments.length === 2) {
    conflict = await findUrlConflict(manager, 'blog', segments[1]);
  } else if (segments.length === 1) {
    conflict = await findUrlConflict(manager, 'page', segments[0]);
  } else {
    // Nested URLs (gallery pages, /p/<slug>): reserved first-segment rule skipped on purpose
    if (RESERVED_PATHS.has(path)) {
      conflict = exists(path, 'an existing website page or system route');
    }
    if (!conflict && segments[0] === 'p' && segments.length === 2) {
      for (const row of await readRows(manager, 'SELECT id, title, seo_content FROM cms_basic_pages')) {
        if (normalizeSlug(slugOfSeo(row.seo_content)) === segments[1]) {
          conflict = exists(path, 'the basic page', row.title);
          break;
        }
      }
    }
    if (!conflict) {
      for (const row of await readRows(manager, 'SELECT id, title, seo_content FROM cms_pages')) {
        if (normalizeSlug(slugOfSeo(row.seo_content)) === segments.join('/')) {
          conflict = exists(path, 'the page', row.title);
          break;
        }
      }
    }
    if (!conflict) {
      for (const row of await readRows(manager, 'SELECT entityType, slug, isActive FROM slug_settings')) {
        if (row.isActive === 0 || row.isActive === false) continue;
        const canonical = canonicalSlugPath(row.entityType, row.slug);
        if (canonical && pathOf(canonical) === path) {
          conflict = exists(path, 'a gallery page');
          break;
        }
      }
    }
  }
  if (conflict) return conflict;

  for (const row of await readRows(manager, 'SELECT id, old_url, new_url, is_active, is_url_rewrite FROM redirects')) {
    if (excludeRedirectId !== undefined && Number(row.id) === Number(excludeRedirectId)) continue;
    if (row.is_active === 0 || row.is_active === false) continue;
    if (pathOf(row.old_url) === path) return exists(path, 'a URL change (redirect) that already starts from it');
    if ((row.is_url_rewrite === 1 || row.is_url_rewrite === true) && pathOf(row.new_url) === path) {
      return exists(path, `another URL change (${row.old_url} is already moved to it)`);
    }
  }
  return null;
}