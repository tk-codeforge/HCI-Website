// import { ForbiddenException } from '@nestjs/common';
// import { CmsStatus } from '../enums/cms-status.enum';
// import { Role } from '../enums/role.enum';


// // CMS roles. Writer and SEO are "locked": they can never publish or delete.
// export const CMS_ROLES: Role[] = [Role.Admin, Role.Editor, Role.Writer, Role.SEO];
// export const LOCKED_CMS_ROLES: Role[] = [Role.Writer, Role.SEO];

// export function normalizeCmsRole(role?: string): Role {
//   const wanted = String(role || '').trim().toLowerCase();
//   return CMS_ROLES.find((r) => r.toLowerCase() === wanted) ?? Role.Editor;
// }

// // Login length (hours) an admin can give each team member.
// export const SESSION_HOURS = [1, 2, 4, 8, 12, 24];
// export const DEFAULT_SESSION_HOURS = 8;

// export function normalizeSessionHours(hours?: any): number {
//   const parsed = Number(hours);
//   return SESSION_HOURS.includes(parsed) ? parsed : DEFAULT_SESSION_HOURS;
// }

// /**
//  * What the locked roles (Writer, SEO) may do on the API.
//  * Admin and Editor are NOT checked here - they keep working exactly as before.
//  *
//  * Paths are matched on the first segments of the URL, e.g. 'cms-blog' covers
//  * /cms-blog, /cms-blog/123, /cms-blog/auto-save ...
//  *
//  * Publish and delete are NOT decided here: they stay with canPublish / canDelete,
//  * which are always false for Writer and SEO (see normalizeCmsPermissions).
//  */

// // Areas a role may CHANGE (POST / PUT / PATCH / DELETE). Everything else is read-only for them.
// const WRITE_ALLOWED: Record<string, string[]> = {
//   [Role.Writer]: [
//     'cms-blog',                       // blog posts, drafts, auto-save, versions
//     'cms-parent-child/upload-image',  // image upload inside the editor
//     'cms-parent-child/media-library', // alt text / details of uploaded images
//     'auth',
//     'cms-cache',
//   ],
//   [Role.SEO]: [
//     'seo-tag',
//     'redirects',
//         'not-found-log',
//     'slug-edit',
//     'url-check',
//     'robots-txt',
//     'cms-blog/seo-content',           // SEO fields of a blog only
//     'cms-parent-child/media-library', // image alt text
//     'auth',
//     'cms-cache',
//     'cms-blog/bulk',  
//     'cms-pages/bulk',
//   ],
// };

// // Areas the locked roles may not even read.
// const READ_DENIED = ['cms-users', 'users', 'activity-log', 'trash'];

// function normalizePath(url: string): string {
//   return String(url || '')
//     .split('?')[0]
//     .replace(/^\/+|\/+$/g, '')
//     .toLowerCase();
// }

// function matches(path: string, prefix: string): boolean {
//   return path === prefix || path.startsWith(`${prefix}/`);
// }

// export function checkRoleAccess(
//   role: string | undefined,
//   method: string,
//   url: string,
// ): { allowed: boolean; message?: string } {
//   const allowedWrites = WRITE_ALLOWED[role as string];
//   if (!allowedWrites) return { allowed: true }; // not a locked role

//   const path = normalizePath(url);
//   const isRead = ['GET', 'HEAD', 'OPTIONS'].includes(String(method).toUpperCase());

//   if (isRead) {
//     if (READ_DENIED.some((p) => matches(path, p))) {
//       return { allowed: false, message: `Your ${role} role cannot open this section.` };
//     }
//     return { allowed: true };
//   }

//   if (allowedWrites.some((p) => matches(path, p))) return { allowed: true };

//   return {
//     allowed: false,
//     message: `Your ${role} role is not allowed to change this section. Please contact an administrator.`,
//   };
// }


// export type CmsPermissions = {
//   canPublish: boolean;
//   canDelete: boolean;
// };

// export const DEFAULT_EDITOR_CMS_PERMISSIONS: CmsPermissions = Object.freeze({
//   canPublish: false,
//   canDelete: false,
// });

// export const DEFAULT_ADMIN_CMS_PERMISSIONS: CmsPermissions = Object.freeze({
//   canPublish: true,
//   canDelete: true,
// });

// export function normalizeCmsPermissions(
//   permissions?: Partial<CmsPermissions> | null,
//   role?: string,
// ): CmsPermissions {
//   const normalizedRole = role?.toLowerCase();

//   if (normalizedRole === Role.Admin.toLowerCase()) {
//     return { ...DEFAULT_ADMIN_CMS_PERMISSIONS };
//   }

//   if (LOCKED_CMS_ROLES.some((r) => r.toLowerCase() === normalizedRole)) {
//     return { canPublish: false, canDelete: false };
//   }


//   return {
//     canPublish: Boolean(permissions?.canPublish),
//     canDelete: Boolean(permissions?.canDelete),
//   };
// }

// export function getDefaultCmsPermissions(role?: string): CmsPermissions {
//   return normalizeCmsPermissions(undefined, role);
// }

// export function getEffectiveCmsPermissions(user?: {
//   role?: string;
//   cms_permissions?: Partial<CmsPermissions> | null;
//   cmsPermissions?: Partial<CmsPermissions> | null;
// }): CmsPermissions {
//   return normalizeCmsPermissions(
//     user?.cms_permissions ?? user?.cmsPermissions,
//     user?.role,
//   );
// }

// export function canPublishCmsContent(user?: {
//   role?: string;
//   cms_permissions?: Partial<CmsPermissions> | null;
// }) {
//   return getEffectiveCmsPermissions(user).canPublish;
// }

// export function canDeleteCmsContent(user?: {
//   role?: string;
//   cms_permissions?: Partial<CmsPermissions> | null;
// }) {
//   return getEffectiveCmsPermissions(user).canDelete;
// }

// export function ensureCmsDeletePermission(user?: {
//   role?: string;
//   cms_permissions?: Partial<CmsPermissions> | null;
// }) {
//   if (!canDeleteCmsContent(user)) {
//     throw new ForbiddenException(
//       'You do not have permission to delete CMS records. Please contact an administrator.',
//     );
//   }
// }

// export function resolvePublishStatus(
//   status: string | undefined | null,
//   user?: {
//     role?: string;
//     cms_permissions?: Partial<CmsPermissions> | null;
//   },
//   options?: {
//     publishedStatus?: string;
//     fallbackStatus?: string;
//   },
// ) {
//   if (!status || canPublishCmsContent(user)) {
//     return status;
//   }

//   const publishedStatus = options?.publishedStatus || CmsStatus.Published;
//   const fallbackStatus = options?.fallbackStatus || CmsStatus.Pending;

//   return status === publishedStatus ? fallbackStatus : status;
// }

// export function resolveActiveStatus(
//   status: string | undefined | null,
//   user?: {
//     role?: string;
//     cms_permissions?: Partial<CmsPermissions> | null;
//   },
//   options?: {
//     activeStatus?: string;
//     inactiveStatus?: string;
//   },
// ) {
//   if (!status || canPublishCmsContent(user)) {
//     return status;
//   }

//   const activeStatus = (options?.activeStatus || 'active').toLowerCase();
//   const inactiveStatus = options?.inactiveStatus || 'inactive';

//   return status.toLowerCase() === activeStatus ? inactiveStatus : status;
// }

// export function resolveBooleanPublishState(
//   value: boolean | string | undefined | null,
//   user?: {
//     role?: string;
//     cms_permissions?: Partial<CmsPermissions> | null;
//   },
// ) {
//   if (value === undefined || value === null || canPublishCmsContent(user)) {
//     return value;
//   }

//   if (typeof value === 'boolean') {
//     return value ? false : value;
//   }

//   const normalizedValue = value.toLowerCase().trim();
//   if (normalizedValue === 'true' || normalizedValue === 'active') {
//     return false;
//   }

//   return value;
// }




import { ForbiddenException } from '@nestjs/common';
import { CmsStatus } from '../enums/cms-status.enum';
import { Role } from '../enums/role.enum';


// CMS roles. Writer and SEO are "locked": they can never publish or delete.
export const CMS_ROLES: Role[] = [Role.Admin, Role.Editor, Role.Writer, Role.SEO];
export const LOCKED_CMS_ROLES: Role[] = [Role.Writer, Role.SEO];

export function normalizeCmsRole(role?: string): Role {
  const wanted = String(role || '').trim().toLowerCase();
  return CMS_ROLES.find((r) => r.toLowerCase() === wanted) ?? Role.Editor;
}

// Login length (hours) an admin can give each team member.
export const SESSION_HOURS = [1, 2, 4, 8, 12, 24];
export const DEFAULT_SESSION_HOURS = 8;

export function normalizeSessionHours(hours?: any): number {
  const parsed = Number(hours);
  return SESSION_HOURS.includes(parsed) ? parsed : DEFAULT_SESSION_HOURS;
}

/**
 * What the locked roles (Writer, SEO) may do on the API.
 * Admin and Editor are NOT checked here - they keep working exactly as before.
 *
 * Paths are matched on the first segments of the URL, e.g. 'cms-blog' covers
 * /cms-blog, /cms-blog/123, /cms-blog/auto-save ...
 *
 * Publish and delete are NOT decided here: they stay with canPublish / canDelete,
 * which are always false for Writer and SEO (see normalizeCmsPermissions).
 */

// Areas a role may CHANGE (POST / PUT / PATCH / DELETE). Everything else is read-only for them.
const WRITE_ALLOWED: Record<string, string[]> = {
  [Role.Writer]: [
    'cms-blog',                       // blog posts, drafts, auto-save, versions
    'cms-parent-child/upload-image',  // image upload inside the editor
    'cms-parent-child/media-library', // alt text / details of uploaded images
    'auth',
    'cms-cache',
  ],
  [Role.SEO]: [
    'seo-tag',
    'redirects',
        'not-found-log',
    'slug-edit',
    'url-check',
    'robots-txt',
    'cms-blog/seo-content',           // SEO fields of a blog only
    'cms-parent-child/media-library', // image alt text
    'auth',
    'cms-cache',
    'cms-blog/bulk',  
    'cms-pages/bulk',
    'cms-city/bulk',
  ],
};

// Areas the locked roles may not even read.
const READ_DENIED = ['cms-users', 'users', 'activity-log', 'trash'];

function normalizePath(url: string): string {
  return String(url || '')
    .split('?')[0]
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
}

function matches(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

export function checkRoleAccess(
  role: string | undefined,
  method: string,
  url: string,
): { allowed: boolean; message?: string } {
  const allowedWrites = WRITE_ALLOWED[role as string];
  if (!allowedWrites) return { allowed: true }; // not a locked role

  const path = normalizePath(url);
  const isRead = ['GET', 'HEAD', 'OPTIONS'].includes(String(method).toUpperCase());

  if (isRead) {
    if (READ_DENIED.some((p) => matches(path, p))) {
      return { allowed: false, message: `Your ${role} role cannot open this section.` };
    }
    return { allowed: true };
  }

  if (allowedWrites.some((p) => matches(path, p))) return { allowed: true };

  return {
    allowed: false,
    message: `Your ${role} role is not allowed to change this section. Please contact an administrator.`,
  };
}


export type CmsPermissions = {
  canPublish: boolean;
  canDelete: boolean;
};

export const DEFAULT_EDITOR_CMS_PERMISSIONS: CmsPermissions = Object.freeze({
  canPublish: false,
  canDelete: false,
});

export const DEFAULT_ADMIN_CMS_PERMISSIONS: CmsPermissions = Object.freeze({
  canPublish: true,
  canDelete: true,
});

export function normalizeCmsPermissions(
  permissions?: Partial<CmsPermissions> | null,
  role?: string,
): CmsPermissions {
  const normalizedRole = role?.toLowerCase();

  if (normalizedRole === Role.Admin.toLowerCase()) {
    return { ...DEFAULT_ADMIN_CMS_PERMISSIONS };
  }

  if (LOCKED_CMS_ROLES.some((r) => r.toLowerCase() === normalizedRole)) {
    return { canPublish: false, canDelete: false };
  }


  return {
    canPublish: Boolean(permissions?.canPublish),
    canDelete: Boolean(permissions?.canDelete),
  };
}

export function getDefaultCmsPermissions(role?: string): CmsPermissions {
  return normalizeCmsPermissions(undefined, role);
}

export function getEffectiveCmsPermissions(user?: {
  role?: string;
  cms_permissions?: Partial<CmsPermissions> | null;
  cmsPermissions?: Partial<CmsPermissions> | null;
}): CmsPermissions {
  return normalizeCmsPermissions(
    user?.cms_permissions ?? user?.cmsPermissions,
    user?.role,
  );
}

export function canPublishCmsContent(user?: {
  role?: string;
  cms_permissions?: Partial<CmsPermissions> | null;
}) {
  return getEffectiveCmsPermissions(user).canPublish;
}

export function canDeleteCmsContent(user?: {
  role?: string;
  cms_permissions?: Partial<CmsPermissions> | null;
}) {
  return getEffectiveCmsPermissions(user).canDelete;
}

export function ensureCmsDeletePermission(user?: {
  role?: string;
  cms_permissions?: Partial<CmsPermissions> | null;
}) {
  if (!canDeleteCmsContent(user)) {
    throw new ForbiddenException(
      'You do not have permission to delete CMS records. Please contact an administrator.',
    );
  }
}

export function resolvePublishStatus(
  status: string | undefined | null,
  user?: {
    role?: string;
    cms_permissions?: Partial<CmsPermissions> | null;
  },
  options?: {
    publishedStatus?: string;
    fallbackStatus?: string;
  },
) {
  if (!status || canPublishCmsContent(user)) {
    return status;
  }

  const publishedStatus = options?.publishedStatus || CmsStatus.Published;
  const fallbackStatus = options?.fallbackStatus || CmsStatus.Pending;

  return status === publishedStatus ? fallbackStatus : status;
}

export function resolveActiveStatus(
  status: string | undefined | null,
  user?: {
    role?: string;
    cms_permissions?: Partial<CmsPermissions> | null;
  },
  options?: {
    activeStatus?: string;
    inactiveStatus?: string;
  },
) {
  if (!status || canPublishCmsContent(user)) {
    return status;
  }

  const activeStatus = (options?.activeStatus || 'active').toLowerCase();
  const inactiveStatus = options?.inactiveStatus || 'inactive';

  return status.toLowerCase() === activeStatus ? inactiveStatus : status;
}

export function resolveBooleanPublishState(
  value: boolean | string | undefined | null,
  user?: {
    role?: string;
    cms_permissions?: Partial<CmsPermissions> | null;
  },
) {
  if (value === undefined || value === null || canPublishCmsContent(user)) {
    return value;
  }

  if (typeof value === 'boolean') {
    return value ? false : value;
  }

  const normalizedValue = value.toLowerCase().trim();
  if (normalizedValue === 'true' || normalizedValue === 'active') {
    return false;
  }

  return value;
}