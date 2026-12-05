// // Site-wide duplicate URL guard for the URL Change screens (/cms/all-urls and /cms/url-changes).
// // It never writes anything. It only answers: "is this NEW URL already used on the website?"
// //
// // Layers (any one can block):
// //   1. Local list of every known URL (pages, blogs, city, sub-city, experience centers, gallery pages)
// //   2. Existing URL changes / redirects (an old URL is taken, a rewrite target is taken)
// //   3. Backend GET /redirects/check   (existing endpoint)
// //   4. Backend GET /url-check         (existing endpoint used by the page and blog forms)

// import { cityUrlMap } from "@/utils/cityRoutes";

// const ORIGIN = "https://hcinterior.in";

// const isOn = (value) => value === true || value === 1 || value === "1";

// // "/About-Us/?x=1" -> "/about-us?x=1"  (lowercase, no trailing slash, no double slashes)
// export const urlKey = (value) => {
//     if (!value || typeof value !== "string") return "";
//     try {
//         const parsed = new URL(value.trim(), ORIGIN);
//         const path = (parsed.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/").toLowerCase();
//         return `${path}${parsed.search}`.toLowerCase();
//     } catch {
//         return "";
//     }
// };

// const pathOfKey = (key) => key.split("?")[0];

// const typeLabel = (type) =>
//     ({
//         City: "city page",
//         "Sub-city": "sub-city page",
//         Blog: "blog",
//         "Custom page": "custom page",
//         "Basic page": "basic page",
//         "Experience Center": "experience center",
//         "Gallery page": "gallery page",
//     }[type] || String(type || "page").toLowerCase());

// const exists = (key, what) => `This URL already exists: ${pathOfKey(key)} is already used by ${what}.`;

// // ---------------------------------------------------------------------------
// // Registry = Map<urlKey, "the custom page \"Title\"">
// // ---------------------------------------------------------------------------

// // Used by /cms/all-urls, which already holds every row.
// export const registryFromRows = (rows) => {
//     const registry = new Map();
//     (rows || []).forEach((row) => {
//         const name = `the ${typeLabel(row.type)}${row.title ? ` "${row.title}"` : ""}`;
//         const current = urlKey(row.currentUrl || row.url);
//         const original = urlKey(row.url);
//         if (current && !registry.has(current)) registry.set(current, name);
//         if (original && original !== current && !registry.has(original)) {
//             registry.set(original, `a URL change (the original URL of ${name})`);
//         }
//     });
//     return registry;
// };

// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150", "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74", "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143", "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50", "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128", "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road", "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5", "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65", "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54", "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar", "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension", "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony", "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh", "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// const STATIC_CENTER_URLS = [
//     "/experience-center", "/experience-center-noida", "/experience-center-gurugram",
//     "/experience-center-faridabad", "/experience-center-new-delhi", "/experience-center-noida-extension",
// ];

// const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// const centerSlugify = (text = "") =>
//     String(text).toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

// const listOf = (result) => {
//     if (result?.status !== "fulfilled") return [];
//     const data = result.value?.data;
//     if (Array.isArray(data)) return data;
//     return Array.isArray(data?.data) ? data.data : [];
// };

// // Used by /cms/url-changes, which does not hold the full page list. Gallery pages are covered by the backend check.
// export async function loadSiteUrlRegistry({ api, headers }) {
//     const config = { headers };
//     const results = await Promise.allSettled([
//         api.get("/cms-pages/all", config),
//         api.get("/cms-basic-pages/all", config),
//         api.get("/cms-blog/all", config),
//         api.get("/cms-city", config),
//         api.get("/cms-experience-center", config),
//     ]);

//     const registry = new Map();
//     const add = (url, name) => {
//         const key = urlKey(url);
//         if (key && !registry.has(key)) registry.set(key, name);
//     };

//     listOf(results[0]).forEach((item) => {
//         const slug = cleanSlug(item?.seo_content?.slug);
//         if (slug) add(`/${slug}`, `the custom page${item.title ? ` "${item.title}"` : ""}`);
//     });
//     listOf(results[1]).forEach((item) => {
//         const slug = cleanSlug(item?.seo_content?.slug);
//         if (slug) add(`/p/${slug}`, `the basic page${item.title ? ` "${item.title}"` : ""}`);
//     });
//     listOf(results[2]).forEach((item) => {
//         const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
//         if (slug) add(`/blog/${slug}`, `the blog${item.title ? ` "${item.title}"` : ""}`);
//     });
//     listOf(results[3]).forEach((item) => {
//         const cityType = String(item?.city_type || "").trim();
//         if (!cityType) return;
//         const lower = cityType.toLowerCase();
//         const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
//         add(path, `the city page${item.main_title ? ` "${item.main_title}"` : ""}`);
//     });
//     SUBCITY_PAGE_URLS.forEach((path) => add(path, "a sub-city page"));
//     STATIC_CENTER_URLS.forEach((path) => add(path, "an experience center page"));
//     listOf(results[4]).forEach((center) => {
//         const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
//         if (slug && slug !== "experience-center-") add(`/${slug}`, `the experience center${center.title ? ` "${center.title}"` : ""}`);
//     });
//     return registry;
// }

// // ---------------------------------------------------------------------------
// // Checks
// // ---------------------------------------------------------------------------

// export function findLocalConflict({ registry, redirects, newUrl, oldUrl, excludeId }) {
//     const newKey = urlKey(newUrl);
//     if (!newKey) return null;
//     const oldKey = urlKey(oldUrl);

//     if (newKey !== oldKey && registry?.has(newKey)) {
//         return exists(newKey, registry.get(newKey));
//     }

//     for (const redirect of redirects || []) {
//         if (excludeId !== undefined && excludeId !== null && Number(redirect.id) === Number(excludeId)) continue;
//         if (!isOn(redirect.is_active)) continue;
//         if (urlKey(redirect.old_url) === newKey) {
//             return exists(newKey, "a URL change (redirect) that already starts from it");
//         }
//         if (isOn(redirect.is_url_rewrite) && urlKey(redirect.new_url) === newKey) {
//             return exists(newKey, `another URL change (${redirect.old_url} is already moved to it)`);
//         }
//     }
//     return null;
// }

// const serverMessage = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message) ? message.join(", ") : message || fallback;
// };

// // Returns { status: "available" | "taken" | "error", message }
// export async function verifyNewUrl({ api, headers, oldUrl, newUrl, excludeId, registry, redirects }) {
//     const oldKey = urlKey(oldUrl);
//     const newKey = urlKey(newUrl);
//     if (!newKey) return { status: "error", message: "Enter a valid internal URL beginning with /." };
//     if (oldKey === newKey) return { status: "taken", message: "Old URL and new URL cannot be the same." };

//     const local = findLocalConflict({ registry, redirects, newUrl, oldUrl, excludeId });
//     if (local) return { status: "taken", message: local };

//     try {
//         const params = { old_url: oldUrl.trim(), new_url: newUrl.trim() };
//         if (excludeId) params.excludeId = excludeId;
//         const { data } = await api.get("/redirects/check", { headers, params });
//         if (!data?.available) {
//             return { status: "taken", message: data?.message || "This URL already exists on the website." };
//         }
//     } catch (error) {
//         return { status: "error", message: serverMessage(error, "Could not verify this URL. Check the path and try again.") };
//     }

//     // Whole-site check used by the page and blog forms (reserved routes, pages, blogs, centers, galleries).
//     // Only for top-level page URLs (/my-page) and blog URLs (/blog/my-post). Nested paths such as gallery
//     // pages (/design-idea/my-slug) and basic pages (/p/...) are covered by the checks above.
//     if (newKey === pathOfKey(newKey)) {
//         const segments = pathOfKey(newKey).split("/").filter(Boolean);
//         const isBlog = segments[0] === "blog" && segments.length === 2;
//         if (isBlog || segments.length === 1) {
//             try {
//                 const { data } = await api.get("/url-check", {
//                     headers,
//                     params: { type: isBlog ? "blog" : "page", slug: isBlog ? segments[1] : segments[0] },
//                 });
//                 if (data && data.available === false) {
//                     return { status: "taken", message: data.message || "This URL already exists on the website." };
//                 }
//             } catch {
//                 // The earlier checks passed. The server still refuses a duplicate when saving.
//             }
//         }
//     }

//     return { status: "available", message: "This URL is available." };
// }



// Site-wide duplicate URL guard for the URL Change screens (/cms/all-urls and /cms/url-changes).
// It never writes anything. It only answers: "is this NEW URL already used on the website?"
//
// Layers (any one can block):
//   1. Local list of every known URL (pages, blogs, city, sub-city, experience centers, gallery pages)
//   2. Existing URL changes / redirects (an old URL is taken, a rewrite target is taken)
//   3. Backend GET /redirects/check   (existing endpoint)
//   4. Backend GET /url-check         (existing endpoint used by the page and blog forms)

import { cityUrlMap } from "@/utils/cityRoutes";
import { SITE_PAGES } from "@/utils/sitePages";

const ORIGIN = "https://hcinterior.in";

const isOn = (value) => value === true || value === 1 || value === "1";

// "/About-Us/?x=1" -> "/about-us?x=1"  (lowercase, no trailing slash, no double slashes)
export const urlKey = (value) => {
    if (!value || typeof value !== "string") return "";
    try {
        const parsed = new URL(value.trim(), ORIGIN);
        const path = (parsed.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/").toLowerCase();
        return `${path}${parsed.search}`.toLowerCase();
    } catch {
        return "";
    }
};

const pathOfKey = (key) => key.split("?")[0];

const typeLabel = (type) =>
    ({
        City: "city page",
        "Sub-city": "sub-city page",
        Blog: "blog",
        "Custom page": "custom page",
        "Basic page": "basic page",
        "Experience Center": "experience center",
        "Gallery page": "gallery page",
        "Site page": "site page",
        "Gallery parent": "gallery parent page",
    }[type] || String(type || "page").toLowerCase());

const exists = (key, what) => `This URL already exists: ${pathOfKey(key)} is already used by ${what}.`;

// ---------------------------------------------------------------------------
// Registry = Map<urlKey, "the custom page \"Title\"">
// ---------------------------------------------------------------------------

// Used by /cms/all-urls, which already holds every row.
export const registryFromRows = (rows) => {
    const registry = new Map();
    (rows || []).forEach((row) => {
        const name = `the ${typeLabel(row.type)}${row.title ? ` "${row.title}"` : ""}`;
        const current = urlKey(row.currentUrl || row.url);
        const original = urlKey(row.url);
        if (current && !registry.has(current)) registry.set(current, name);
        if (original && original !== current && !registry.has(original)) {
            registry.set(original, `a URL change (the original URL of ${name})`);
        }
    });
    return registry;
};

const SUBCITY_PAGE_URLS = [
    "/interior-designers-in-noida-sector-150", "/interior-designers-in-noida-sector-137",
    "/interior-designers-in-noida-sector-74", "/interior-designers-in-noida-sector-75",
    "/interior-designers-in-noida-sector-143", "/interior-designers-in-noida-sector-104",
    "/interior-designers-in-noida-sector-50", "/interior-designers-in-noida-sector-93a",
    "/interior-designers-in-noida-sector-128", "/interior-designers-in-noida-sector-44",
    "/interior-designers-in-gurgaon-golf-course-road", "/interior-designers-in-gurgaon-dlf-phase-1",
    "/interior-designers-in-gurgaon-dlf-phase-5", "/interior-designers-in-gurgaon-sector-56",
    "/interior-designers-in-gurgaon-sector-65", "/interior-designers-in-gurgaon-sohna-road",
    "/interior-designers-in-gurgaon-sector-54", "/interior-designers-in-gurgaon-sector-57",
    "/interior-designers-in-delhi-vasant-vihar", "/interior-designers-in-dwarka",
    "/interior-designers-in-delhi-south-extension", "/interior-designers-in-delhi-greater-kailash",
    "/interior-designers-in-delhi-defence-colony", "/interior-designers-in-delhi-hauz-khas",
    "/interior-designers-in-delhi-punjabi-bagh", "/interior-designers-in-delhi-rohini",
    "/interior-designers-in-delhi-janakpuri",
];

const STATIC_CENTER_URLS = [
    "/experience-center", "/experience-center-noida", "/experience-center-gurugram",
    "/experience-center-faridabad", "/experience-center-new-delhi", "/experience-center-noida-extension",
];

const GALLERY_PARENT_URLS = [
    "/design-idea", "/designer-choice", "/award-gallery", "/furniture", "/product", "/ready-togo-design",
    "/rattan", "/reclaimed-wood", "/spacesaving-furniture", "/wallpaper", "/residential-projects", "/luxury-projects",
];

const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

const centerSlugify = (text = "") =>
    String(text).toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

const listOf = (result) => {
    if (result?.status !== "fulfilled") return [];
    const data = result.value?.data;
    if (Array.isArray(data)) return data;
    return Array.isArray(data?.data) ? data.data : [];
};

// Used by /cms/url-changes, which does not hold the full page list. Gallery pages are covered by the backend check.
export async function loadSiteUrlRegistry({ api, headers }) {
    const config = { headers };
    const results = await Promise.allSettled([
        api.get("/cms-pages/all", config),
        api.get("/cms-basic-pages/all", config),
        api.get("/cms-blog/all", config),
        api.get("/cms-city", config),
        api.get("/cms-experience-center", config),
    ]);

    const registry = new Map();
    const add = (url, name) => {
        const key = urlKey(url);
        if (key && !registry.has(key)) registry.set(key, name);
    };

    listOf(results[0]).forEach((item) => {
        const slug = cleanSlug(item?.seo_content?.slug);
        if (slug) add(`/${slug}`, `the custom page${item.title ? ` "${item.title}"` : ""}`);
    });
    listOf(results[1]).forEach((item) => {
        const slug = cleanSlug(item?.seo_content?.slug);
        if (slug) add(`/p/${slug}`, `the basic page${item.title ? ` "${item.title}"` : ""}`);
    });
    listOf(results[2]).forEach((item) => {
        const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
        if (slug) add(`/blog/${slug}`, `the blog${item.title ? ` "${item.title}"` : ""}`);
    });
    listOf(results[3]).forEach((item) => {
        const cityType = String(item?.city_type || "").trim();
        if (!cityType) return;
        const lower = cityType.toLowerCase();
        const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
        add(path, `the city page${item.main_title ? ` "${item.main_title}"` : ""}`);
    });
    SUBCITY_PAGE_URLS.forEach((path) => add(path, "a sub-city page"));
    STATIC_CENTER_URLS.forEach((path) => add(path, "an experience center page"));
    SITE_PAGES.forEach((page) => add(page.url, `the site page "${page.title}"`));
    GALLERY_PARENT_URLS.forEach((path) => add(path, "a gallery parent page"));
    listOf(results[4]).forEach((center) => {
        const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
        if (slug && slug !== "experience-center-") add(`/${slug}`, `the experience center${center.title ? ` "${center.title}"` : ""}`);
    });
    return registry;
}

// ---------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------

export function findLocalConflict({ registry, redirects, newUrl, oldUrl, excludeId }) {
    const newKey = urlKey(newUrl);
    if (!newKey) return null;
    const oldKey = urlKey(oldUrl);

    if (newKey !== oldKey && registry?.has(newKey)) {
        return exists(newKey, registry.get(newKey));
    }

    for (const redirect of redirects || []) {
        if (excludeId !== undefined && excludeId !== null && Number(redirect.id) === Number(excludeId)) continue;
        if (!isOn(redirect.is_active)) continue;
        if (urlKey(redirect.old_url) === newKey) {
            return exists(newKey, "a URL change (redirect) that already starts from it");
        }
        if (isOn(redirect.is_url_rewrite) && urlKey(redirect.new_url) === newKey) {
            return exists(newKey, `another URL change (${redirect.old_url} is already moved to it)`);
        }
    }
    return null;
}

const serverMessage = (error, fallback) => {
    const message = error?.response?.data?.message;
    return Array.isArray(message) ? message.join(", ") : message || fallback;
};

// Returns { status: "available" | "taken" | "error", message }
export async function verifyNewUrl({ api, headers, oldUrl, newUrl, excludeId, registry, redirects }) {
    const oldKey = urlKey(oldUrl);
    const newKey = urlKey(newUrl);
    if (!newKey) return { status: "error", message: "Enter a valid internal URL beginning with /." };
    if (oldKey === newKey) return { status: "taken", message: "Old URL and new URL cannot be the same." };

    const local = findLocalConflict({ registry, redirects, newUrl, oldUrl, excludeId });
    if (local) return { status: "taken", message: local };

    try {
        const params = { old_url: oldUrl.trim(), new_url: newUrl.trim() };
        if (excludeId) params.excludeId = excludeId;
        const { data } = await api.get("/redirects/check", { headers, params });
        if (!data?.available) {
            return { status: "taken", message: data?.message || "This URL already exists on the website." };
        }
    } catch (error) {
        return { status: "error", message: serverMessage(error, "Could not verify this URL. Check the path and try again.") };
    }

    // Whole-site check used by the page and blog forms (reserved routes, pages, blogs, centers, galleries).
    // Only for top-level page URLs (/my-page) and blog URLs (/blog/my-post). Nested paths such as gallery
    // pages (/design-idea/my-slug) and basic pages (/p/...) are covered by the checks above.
    if (newKey === pathOfKey(newKey)) {
        const segments = pathOfKey(newKey).split("/").filter(Boolean);
        const isBlog = segments[0] === "blog" && segments.length === 2;
        if (isBlog || segments.length === 1) {
            try {
                const { data } = await api.get("/url-check", {
                    headers,
                    params: { type: isBlog ? "blog" : "page", slug: isBlog ? segments[1] : segments[0] },
                });
                if (data && data.available === false) {
                    return { status: "taken", message: data.message || "This URL already exists on the website." };
                }
            } catch {
                // The earlier checks passed. The server still refuses a duplicate when saving.
            }
        }
    }

    return { status: "available", message: "This URL is available." };
}
