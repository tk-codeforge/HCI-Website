import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, from } from 'rxjs';
import { mergeMap, tap } from 'rxjs/operators';
import { DataSource } from 'typeorm';
import { ActivityLogService } from './activity-log.service';

/** First URL segment -> what the change is about. */
const RESOURCE_TYPES: Record<string, string> = {
  'cms-pages': 'Page',
  'cms-basic-pages': 'Page',
  'cms-blog': 'Blog',
  blogs: 'Blog',
  'experience-center-assets': 'Image',
  'site-settings': 'Setting',
  'robots-txt': 'Setting',
  'seo-tag': 'SEO',
  redirects: 'Redirect',
  'slug-edit': 'URL Setting',
  'popup-rules': 'Popup',
  'cms-users': 'User',
  users: 'User',
  'cms-city': 'City',
  'cms-content': 'Content',
  'cms-landing-page': 'Content',
  'home-about-video': 'Content',
  'estimator-home-page': 'Content',
  'content-manager': 'Content',
  'brand-partners': 'Brand Partner',
  'cms-gallery-design': 'Gallery',
  'cms-reallife-portfolio': 'Gallery',
  'portfolio-project': 'Gallery',
  'cms-product': 'Product',
  'cms-experience-center': 'Experience Center',
  'look-menu': 'Menu',
  'footer-link': 'Menu',
  'layout-templates': 'Template',
  'manage-job': 'Career',
  'job-application': 'Career',
  // Enquiry / lead forms (only logged when a logged-in CMS user changes them)
  'contact-us': 'Form',
  contact: 'Form',
  queries: 'Form',
  'lets-connect': 'Form',
  'reach-out': 'Form',
  experience: 'Form',
  'product-form': 'Form',
  'user-queries': 'Form',
  estimater: 'Estimator',
  estimatercalculation: 'Estimator',
  'size-type': 'Estimator',
  category: 'Estimator',
  package: 'Estimator',
  'property-sub-type': 'Estimator',
  // handled specially below
  'cms-parent-child': 'Content',
  trash: 'Trash',
  'page-media': 'Image'
};

/** Never logged (no user change, or too noisy). */
const IGNORED_SEGMENTS = new Set(['auth', 'otp', 'activity-log', 'url-check', 'auto-save']);

/** Tables used to read the title + previous status BEFORE the handler runs. */
const TABLES: Record<string, string> = {
  'cms-pages': 'cms_pages',
  'cms-basic-pages': 'cms_basic_pages',
  'cms-blog': 'cms_blog',
};

const SENSITIVE_KEYS = new Set(['password', 'token', 'accesstoken', 'authorization']);
const NAME_KEYS = ['title', 'name', 'heading', 'page_title', 'filename', 'first_name', 'username', 'email', 'page_path'];

@Injectable()
export class ActivityLogInterceptor implements NestInterceptor {
  constructor(
    private readonly activityLog: ActivityLogService,
    private readonly dataSource: DataSource,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') return next.handle();

    const req = context.switchToHttp().getRequest();
    const method = String(req?.method || '').toUpperCase();
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) return next.handle();

    // Guards have already run: no req.user means a public visitor (form submit, login...) -> not logged.
    const user = req.user;
    if (!user) return next.handle();

    const path = String(req.originalUrl || req.url || '').split('?')[0];
    const segments = path.split('/').filter(Boolean);
    if (segments.some((s) => IGNORED_SEGMENTS.has(s))) return next.handle();

    const resourceIndex = segments.findIndex((s) => RESOURCE_TYPES[s] !== undefined);
    if (resourceIndex === -1) return next.handle();
    const resource = segments[resourceIndex];
    const rest = segments.slice(resourceIndex + 1);

    // Read what the record looked like before this request changes it (best effort, never throws).
    return from(this.snapshotBefore(resource, rest)).pipe(
      mergeMap((before) =>
        next.handle().pipe(
          tap((responseBody) => {
            try {
              this.write({ req, user, method, path, resource, rest, before, responseBody });
            } catch {
              /* logging must never affect the request */
            }
          }),
        ),
      ),
    );
  }

  private async snapshotBefore(resource: string, rest: string[]): Promise<{ title?: string; status?: string } | null> {
    try {
      let table: string | undefined = TABLES[resource];
      let id = rest.find((s) => /^\d+$/.test(s));
      if (resource === 'trash') {
        const type = rest[0];
        table = type === 'blog' ? 'cms_blog' : type === 'page' ? 'cms_pages' : undefined;
        id = rest[1];
      }
      if (!table || !id || !/^\d+$/.test(id)) return null;
      const rows = await this.dataSource.query(`SELECT title, status FROM \`${table}\` WHERE id = ? LIMIT 1`, [Number(id)]);
      return rows?.[0] || null;
    } catch {
      return null;
    }
  }

  private write(ctx: {
    req: any; user: any; method: string; path: string; resource: string; rest: string[];
    before: { title?: string; status?: string } | null; responseBody: any;
  }) {
    const { req, user, method, path, resource, rest, before, responseBody } = ctx;
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const res = responseBody && typeof responseBody === 'object' ? responseBody : {};
    const lowerPath = path.toLowerCase();

    // ---- what was changed -------------------------------------------------
    let entityType = RESOURCE_TYPES[resource];
    if (resource === 'cms-parent-child') {
      entityType = /media-library|upload-image|replace-image|update-child-image/.test(lowerPath) ? 'Image' : 'Content';
    } else if (resource === 'site-settings' && body.form_settings !== undefined) {
      entityType = 'Form';
    } else if (resource === 'trash') {
      entityType = rest[0] === 'blog' ? 'Blog' : rest[0] === 'page' ? 'Page' : 'Trash';
    }

    // ---- which action -----------------------------------------------------
    let action = 'edited';
    const details: any = { resource };
    const newStatus = body.status ?? res.status;

    if (resource === 'trash') {
      if (method === 'POST' && lowerPath.endsWith('/restore')) action = 'restored';
      else if (method === 'DELETE') action = 'permanently_deleted';
    } else if (method === 'DELETE') {
      action = 'deleted';
      if (resource === 'cms-pages' || resource === 'cms-blog') details.note = 'Moved to Trash';
    } else if (method === 'POST') {
      action = /replace-image|\/restore\//.test(lowerPath) ? 'edited' : 'created';
      if (lowerPath.endsWith('/duplicate')) details.note = 'Duplicated';
      if (/\/restore\//.test(lowerPath)) details.note = 'Restored an earlier saved version';
    } else if (
      before?.status !== undefined &&
      newStatus !== undefined &&
      String(newStatus).toLowerCase() === 'published' &&
      String(before.status).toLowerCase() !== 'published'
    ) {
      action = 'published';
    }

    if (before?.status !== undefined && newStatus !== undefined && String(before.status) !== String(newStatus)) {
      details.status_from = before.status;
      details.status_to = newStatus;
    } else if (newStatus !== undefined && method !== 'DELETE') {
      details.status = newStatus;
    }

    // Names of changed fields only - never values.
    const fields = Object.keys(body).filter((k) => !SENSITIVE_KEYS.has(k.toLowerCase()));
    if (fields.length && method !== 'DELETE') details.changed_fields = fields.slice(0, 30);
    if (req.file?.originalname) details.file = String(req.file.originalname).slice(0, 200);

    // ---- which record -----------------------------------------------------
    const idSegment =
      resource === 'trash' ? rest[1] : rest.find((s) => /^\d+$/.test(s)) ?? (res.id !== undefined ? String(res.id) : undefined);
    const filename = req.params?.filename || (rest.find((s) => /\.[a-z0-9]{2,5}$/i.test(s)) ?? undefined);
    const pick = (obj: any) => NAME_KEYS.map((k) => obj?.[k]).find((v) => typeof v === 'string' && v.trim());
    const entityName = before?.title || pick(res) || pick(body) || filename || null;
    if (resource === 'trash' && method === 'DELETE' && !idSegment) details.note = 'Emptied the Trash';

    const forwarded = String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim();

    void this.activityLog.record({
      user_id: user.userId ?? user.id ?? null,
      user_name: user.username ?? user.email ?? null,
      user_role: user.role ?? null,
      action,
      entity_type: entityType,
      entity_id: idSegment ?? null,
      entity_name: entityName,
      method,
      path,
      details,
      ip_address: forwarded || req.ip || null,
    });
  }
}
