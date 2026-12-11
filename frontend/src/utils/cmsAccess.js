// export const DEFAULT_CMS_PERMISSIONS = Object.freeze({
//     canPublish: false,
//     canDelete: false,
// });

// export function getCmsAccess(user) {
//     const role = user?.role?.toLowerCase?.() || "";
//     const isAdmin = role === "admin";
//     const permissions = user?.cms_permissions || user?.cmsPermissions || DEFAULT_CMS_PERMISSIONS;

//     return {
//         role,
//         isAdmin,
//         isEditor: role === "editor",
//         canPublish: isAdmin || Boolean(permissions?.canPublish),
//         canDelete: isAdmin || Boolean(permissions?.canDelete),
//     };
// }

// export function getPublishWorkflowMessage(itemLabel = "This content") {
//     return `${itemLabel} will be saved for admin approval because your account cannot publish directly.`;
// }

// export function getDeletePermissionMessage(itemLabel = "this item") {
//     return `You do not have permission to delete ${itemLabel}. Please contact an administrator.`;
// }





export const DEFAULT_CMS_PERMISSIONS = Object.freeze({
    canPublish: false,
    canDelete: false,
});

// Roles that only see a small, fixed part of the CMS.
// Keep this in sync with the backend role-access rules (be/src/auth/utils/role-access.util.ts).
const RESTRICTED_ROLE_MENUS = {
    writer: [
        { href: "/cms/blog", label: "Blogs" },
        { href: "/cms/media-library", label: "Media Library" },
    ],
    seo: [
        { href: "/cms/seo_tag", label: "Global SEO Tags" },
        { href: "/cms/redirects", label: "Redirects" },
                { href: "/cms/redirects/404-log", label: "404 Log" },
        { href: "/cms/global-sitemap", label: "Global Sitemap" },
        { href: "/cms/robots-txt", label: "Robots.txt Editor" },
        { href: "/cms/slug-settings", label: "Slug Setting" },
        { href: "/cms/blog", label: "Blogs (SEO fields)" },
        { href: "/cms/media-library", label: "Media Library" },
    ],
};

// Pages every restricted role may open.
const RESTRICTED_COMMON_PATHS = ["/dashboard", "/cms/all-urls"];

const ROLE_LABELS = { admin: "Admin", editor: "Editor", writer: "Writer", seo: "SEO" };

export function getCmsAccess(user) {
    const role = user?.role?.toLowerCase?.() || "";
    const isAdmin = role === "admin";
    const isWriter = role === "writer";
    const isSeo = role === "seo";
    const isRestricted = isWriter || isSeo;
    const permissions = user?.cms_permissions || user?.cmsPermissions || DEFAULT_CMS_PERMISSIONS;

    const menu = RESTRICTED_ROLE_MENUS[role] || [];
    const allowedPaths = [...RESTRICTED_COMMON_PATHS, ...menu.map((m) => m.href)];
    const canAccessPath = (pathname = "") => {
        if (!isRestricted) return true;
        const clean = String(pathname).split("?")[0].replace(/\/+$/, "") || "/";
        return allowedPaths.some((p) => clean === p || clean.startsWith(`${p}/`));
    };

    return {
        role,
        roleLabel: ROLE_LABELS[role] || "",
        isAdmin,
        isEditor: role === "editor",
        isWriter,
        isSeo,
        isRestricted,
        restrictedMenu: menu,
        canAccessPath,
        // Writer and SEO can never publish or delete, whatever is stored on their account.
        canPublish: isAdmin || (!isRestricted && Boolean(permissions?.canPublish)),
        canDelete: isAdmin || (!isRestricted && Boolean(permissions?.canDelete)),
    };
}

export function getPublishWorkflowMessage(itemLabel = "This content") {
    return `${itemLabel} will be saved for admin approval because your account cannot publish directly.`;
}

export function getDeletePermissionMessage(itemLabel = "this item") {
    return `You do not have permission to delete ${itemLabel}. Please contact an administrator.`;
}