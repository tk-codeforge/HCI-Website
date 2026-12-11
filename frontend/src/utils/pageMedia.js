// // // Shared rules for Featured Image, Desktop/Mobile banner and device visibility.
// // // Used by the "Featured Image" CMS screen, the CMS-wide size hints and the public banner.

// // export const IMAGE_SPECS = Object.freeze({
// //     featured: {
// //         key: "featured",
// //         label: "Featured image",
// //         width: 1200,
// //         height: 630,
// //         shape: "landscape",
// //         maxKB: 300,
// //         types: ["image/webp", "image/jpeg", "image/png"],
// //         typesText: ".webp, .jpg or .png",
// //     },
// //     bannerDesktop: {
// //         key: "bannerDesktop",
// //         label: "Desktop banner",
// //         width: 1920,
// //         height: 600,
// //         shape: "wide",
// //         maxKB: 200,
// //         types: ["image/webp"],
// //         typesText: ".webp",
// //     },
// //     bannerMobile: {
// //         key: "bannerMobile",
// //         label: "Mobile banner",
// //         width: 768,
// //         height: 960,
// //         shape: "portrait",
// //         maxKB: 200,
// //         types: ["image/webp"],
// //         typesText: ".webp",
// //     },
// // });

// // export const specText = (spec) =>
// //     `Recommended size: ${spec.width} × ${spec.height} px (${spec.shape}) · ${spec.typesText} · max ${spec.maxKB} KB`;

// // export const readImageSize = (file) =>
// //     new Promise((resolve) => {
// //         try {
// //             const url = URL.createObjectURL(file);
// //             const img = new Image();
// //             img.onload = () => {
// //                 URL.revokeObjectURL(url);
// //                 resolve({ width: img.naturalWidth, height: img.naturalHeight });
// //             };
// //             img.onerror = () => {
// //                 URL.revokeObjectURL(url);
// //                 resolve(null);
// //             };
// //             img.src = url;
// //         } catch {
// //             resolve(null);
// //         }
// //     });

// // // Format / file-size problems are errors (the upload is refused); a wrong shape or size is only a warning.
// // export async function checkImageSpec(file, spec) {
// //     const result = { error: "", warning: "" };
// //     if (!file || !spec) return result;
// //     if (!spec.types.includes(file.type)) {
// //         result.error = `${spec.label}: use a ${spec.typesText} image.`;
// //         return result;
// //     }
// //     if (file.size > spec.maxKB * 1024) {
// //         result.error = `${spec.label} must be ${spec.maxKB} KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
// //         return result;
// //     }
// //     const size = await readImageSize(file);
// //     if (size) {
// //         const wanted = spec.width / spec.height;
// //         const actual = size.width / size.height;
// //         const shapeOff = Math.abs(actual - wanted) / wanted > 0.2;
// //         const tooSmall = size.width < spec.width * 0.6;
// //         if (shapeOff || tooSmall) {
// //             result.warning = `This image is ${size.width} × ${size.height} px. The recommended size is ${spec.width} × ${spec.height} px (${spec.shape}), so it may look cropped or blurry.`;
// //         }
// //     }
// //     return result;
// // }

// // // Same key the SEO Tag screen and the backend use: '/about-us/' -> '/about-us', '/home' -> '/'.
// // export const normalizePagePath = (input) => {
// //     let path = String(input || "").trim().split("#")[0].split("?")[0];
// //     path = path.replace(/^https?:\/\/[^/]+/i, "");
// //     if (!path.startsWith("/")) path = `/${path}`;
// //     if (path.length > 1) path = path.replace(/\/+$/, "");
// //     return path === "" || path === "/home" ? "/" : path;
// // };

// // // Pages that already have their own Desktop + Mobile banner upload (a slider of banners / a page builder),
// // // so this screen only points to them instead of adding a second banner.
// // export const BANNER_MANAGED_ELSEWHERE = Object.freeze({
// //     "/": { label: "Home Banner", href: "/cms/homepage-banner" },
// // });

// // // Public side: read the Featured Image / banner record of one page (cached per path, never throws).
// // const mediaCache = new Map();
// // export function fetchPageMedia(path) {
// //     if (mediaCache.has(path)) return mediaCache.get(path);
// //     const request = (async () => {
// //         try {
// //             const base =
// //                 process.env.NODE_ENV === "development"
// //                     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //                     : process.env.NEXT_PUBLIC_API_BASE_URL;
// //             if (!base) return null;
// //             const res = await fetch(`${base}/page-media/route?path=${encodeURIComponent(path)}`);
// //             if (!res.ok) return null;
// //             const data = await res.json();
// //             return data && data.id ? data : null;
// //         } catch {
// //             return null;
// //         }
// //     })();
// //     mediaCache.set(path, request);
// //     return request;
// // }



// // Shared rules for Featured Image, Desktop/Mobile banner and device visibility.
// // Used by the "Featured Image" CMS screen, the CMS-wide size hints and the public banner.

// export const IMAGE_SPECS = Object.freeze({
//     featured: {
//         key: "featured",
//         label: "Featured image",
//         width: 1200,
//         height: 630,
//         shape: "landscape",
//         maxKB: 300,
//         types: ["image/webp", "image/jpeg", "image/png"],
//         typesText: ".webp, .jpg or .png",
//     },
//     bannerDesktop: {
//         key: "bannerDesktop",
//         label: "Desktop banner",
//         width: 1920,
//         height: 600,
//         shape: "wide",
//         maxKB: 200,
//         types: ["image/webp"],
//         typesText: ".webp",
//     },
//     bannerMobile: {
//         key: "bannerMobile",
//         label: "Mobile banner",
//         width: 768,
//         height: 960,
//         shape: "portrait",
//         maxKB: 200,
//         types: ["image/webp"],
//         typesText: ".webp",
//     },
// });

// export const specText = (spec) =>
//     `Recommended size: ${spec.width} × ${spec.height} px (${spec.shape}) · ${spec.typesText} · max ${spec.maxKB} KB`;

// export const readImageSize = (file) =>
//     new Promise((resolve) => {
//         try {
//             const url = URL.createObjectURL(file);
//             const img = new Image();
//             img.onload = () => {
//                 URL.revokeObjectURL(url);
//                 resolve({ width: img.naturalWidth, height: img.naturalHeight });
//             };
//             img.onerror = () => {
//                 URL.revokeObjectURL(url);
//                 resolve(null);
//             };
//             img.src = url;
//         } catch {
//             resolve(null);
//         }
//     });

// // Format / file-size problems are errors (the upload is refused); a wrong shape or size is only a warning.
// export async function checkImageSpec(file, spec) {
//     const result = { error: "", warning: "" };
//     if (!file || !spec) return result;
//     if (!spec.types.includes(file.type)) {
//         result.error = `${spec.label}: use a ${spec.typesText} image.`;
//         return result;
//     }
//     if (file.size > spec.maxKB * 1024) {
//         result.error = `${spec.label} must be ${spec.maxKB} KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
//         return result;
//     }
//     const size = await readImageSize(file);
//     if (size) {
//         const wanted = spec.width / spec.height;
//         const actual = size.width / size.height;
//         const shapeOff = Math.abs(actual - wanted) / wanted > 0.2;
//         const tooSmall = size.width < spec.width * 0.6;
//         if (shapeOff || tooSmall) {
//             result.warning = `This image is ${size.width} × ${size.height} px. The recommended size is ${spec.width} × ${spec.height} px (${spec.shape}), so it may look cropped or blurry.`;
//         }
//     }
//     return result;
// }

// // Same key the SEO Tag screen and the backend use: '/about-us/' -> '/about-us', '/home' -> '/'.
// export const normalizePagePath = (input) => {
//     let path = String(input || "").trim().split("#")[0].split("?")[0];
//     path = path.replace(/^https?:\/\/[^/]+/i, "");
//     if (!path.startsWith("/")) path = `/${path}`;
//     if (path.length > 1) path = path.replace(/\/+$/, "");
//     return path === "" || path === "/home" ? "/" : path;
// };

// // Pages that already have their own Desktop + Mobile banner upload (a slider of banners / a page builder),
// // so this screen only points to them instead of adding a second banner.
// export const BANNER_MANAGED_ELSEWHERE = Object.freeze({
//     "/": { label: "Home Banner", href: "/cms/homepage-banner" },
// });

// // Pages that have their own banner (Manage Banner / Manage Heading, Description and Banner) but are not
// // in SITE_PAGES. Listed here, and not in SITE_PAGES, so the All Pages & Blogs screen stays exactly as it is.
// export const EXTRA_BANNER_PAGES = Object.freeze([
//     { title: "Awards Gallery", url: "/award-gallery", editHref: "/cms/award-gallery" },
//     { title: "Design Gallery", url: "/design-idea", editHref: "/cms/design-gallery" },
//     { title: "Designer's Choice", url: "/designer-choice", editHref: "/cms/designer-choice" },
//     { title: "Main Products", url: "/product", editHref: "/cms/product" },
//     { title: "Residential Projects", url: "/residential-projects", editHref: "/cms/portfolio-project/residential_projects" },
//     { title: "Luxury Projects", url: "/luxury-projects", editHref: "/cms/portfolio-project/luxury_projects" },
//     { title: "Real Life Portfolio", url: "/reallife-portfolio", editHref: "/cms/reallife-portfolio" },
//     { title: "Furniture", url: "/furniture", editHref: "/cms/exclusive-design/furniture" },
//     { title: "Space Saving Furniture", url: "/spacesaving-furniture", editHref: "/cms/exclusive-design/space_saving_furniture" },
//     { title: "Rattan", url: "/rattan", editHref: "/cms/exclusive-design/sustainable_furniture_rattan" },
//     { title: "Reclaimed Wood", url: "/reclaimed-wood", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood" },
//     { title: "Wallpapers", url: "/wallpaper", editHref: "/cms/exclusive-design/wallpaper" },
//     { title: "Ready To Go Design", url: "/ready-togo-design", editHref: "/cms/exclusive-design/ready_to_go_design" },
// ]);

// // Public side: read the Featured Image / banner record of one page (never throws).
// // Cached for one minute per path (a longer cache kept showing "no banner" after the CMS had saved one).
// const MEDIA_CACHE_MS = 60 * 1000;
// const mediaCache = new Map(); // path -> { at, request }
// export const clearPageMediaCache = () => mediaCache.clear();
// export function fetchPageMedia(path) {
//     const hit = mediaCache.get(path);
//     if (hit && Date.now() - hit.at < MEDIA_CACHE_MS) return hit.request;
//     const request = (async () => {
//         try {
//             const base =
//                 process.env.NODE_ENV === "development"
//                     ? process.env.NEXT_PUBLIC_API_DEV_URL
//                     : process.env.NEXT_PUBLIC_API_BASE_URL;
//             if (!base) return null;
//             const res = await fetch(`${base}/page-media/route?path=${encodeURIComponent(path)}`, { cache: "no-store" });
//             if (!res.ok) return null;
//             const data = await res.json();
//             return data && data.id ? data : null;
//         } catch {
//             return null;
//         }
//     })();
//     mediaCache.set(path, { at: Date.now(), request });
//     return request;
// }




// // Shared rules for Featured Image, Desktop/Mobile banner and device visibility.
// // Used by the "Featured Image" CMS screen, the CMS-wide size hints and the public banner.

// export const IMAGE_SPECS = Object.freeze({
//     featured: {
//         key: "featured",
//         label: "Featured image",
//         width: 1200,
//         height: 630,
//         shape: "landscape",
//         maxKB: 300,
//         types: ["image/webp", "image/jpeg", "image/png"],
//         typesText: ".webp, .jpg or .png",
//     },
//     bannerDesktop: {
//         key: "bannerDesktop",
//         label: "Desktop banner",
//         width: 1920,
//         height: 600,
//         shape: "wide",
//         maxKB: 200,
//         types: ["image/webp"],
//         typesText: ".webp",
//     },
//     bannerMobile: {
//         key: "bannerMobile",
//         label: "Mobile banner",
//         width: 768,
//         height: 960,
//         shape: "portrait",
//         maxKB: 200,
//         types: ["image/webp"],
//         typesText: ".webp",
//     },
// });

// export const specText = (spec) =>
//     `Recommended size: ${spec.width} × ${spec.height} px (${spec.shape}) · ${spec.typesText} · max ${spec.maxKB >= 1024 ? `${spec.maxKB / 1024} MB` : `${spec.maxKB} KB`} (auto-converted to WebP)`;

// export const readImageSize = (file) =>
//     new Promise((resolve) => {
//         try {
//             const url = URL.createObjectURL(file);
//             const img = new Image();
//             img.onload = () => {
//                 URL.revokeObjectURL(url);
//                 resolve({ width: img.naturalWidth, height: img.naturalHeight });
//             };
//             img.onerror = () => {
//                 URL.revokeObjectURL(url);
//                 resolve(null);
//             };
//             img.src = url;
//         } catch {
//             resolve(null);
//         }
//     });

// // Format / file-size problems are errors (the upload is refused); a wrong shape or size is only a warning.
// export async function checkImageSpec(file, spec) {
//     const result = { error: "", warning: "" };
//     if (!file || !spec) return result;
//     if (!spec.types.includes(file.type)) {
//         result.error = `${spec.label}: use a ${spec.typesText} image.`;
//         return result;
//     }
//     if (file.size > spec.maxKB * 1024) {
//         result.error = `${spec.label} must be ${spec.maxKB >= 1024 ? `${spec.maxKB / 1024} MB` : `${spec.maxKB} KB`} or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
//         return result;
//     }
//     const size = await readImageSize(file);
//     if (size) {
//         const wanted = spec.width / spec.height;
//         const actual = size.width / size.height;
//         const shapeOff = Math.abs(actual - wanted) / wanted > 0.2;
//         const tooSmall = size.width < spec.width * 0.6;
//         if (shapeOff || tooSmall) {
//             result.warning = `This image is ${size.width} × ${size.height} px. The recommended size is ${spec.width} × ${spec.height} px (${spec.shape}), so it may look cropped or blurry.`;
//         }
//     }
//     return result;
// }

// // Same key the SEO Tag screen and the backend use: '/about-us/' -> '/about-us', '/home' -> '/'.
// export const normalizePagePath = (input) => {
//     let path = String(input || "").trim().split("#")[0].split("?")[0];
//     path = path.replace(/^https?:\/\/[^/]+/i, "");
//     if (!path.startsWith("/")) path = `/${path}`;
//     if (path.length > 1) path = path.replace(/\/+$/, "");
//     return path === "" || path === "/home" ? "/" : path;
// };

// // Pages that already have their own Desktop + Mobile banner upload (a slider of banners / a page builder),
// // so this screen only points to them instead of adding a second banner.
// export const BANNER_MANAGED_ELSEWHERE = Object.freeze({
//     "/": { label: "Home Banner", href: "/cms/homepage-banner" },
// });

// // Public side: read the Featured Image / banner record of one page (cached per path, never throws).
// const mediaCache = new Map();
// export function fetchPageMedia(path) {
//     if (mediaCache.has(path)) return mediaCache.get(path);
//     const request = (async () => {
//         try {
//             const base =
//                 process.env.NODE_ENV === "development"
//                     ? process.env.NEXT_PUBLIC_API_DEV_URL
//                     : process.env.NEXT_PUBLIC_API_BASE_URL;
//             if (!base) return null;
//             const res = await fetch(`${base}/page-media/route?path=${encodeURIComponent(path)}`);
//             if (!res.ok) return null;
//             const data = await res.json();
//             return data && data.id ? data : null;
//         } catch {
//             return null;
//         }
//     })();
//     mediaCache.set(path, request);
//     return request;
// }



// Shared rules for Featured Image, Desktop/Mobile banner and device visibility.
// Used by the "Featured Image" CMS screen, the CMS-wide size hints and the public banner.

export const IMAGE_SPECS = Object.freeze({
    featured: {
        key: "featured",
        label: "Featured image",
        width: 1200,
        height: 630,
        shape: "landscape",
        maxKB: 1024,
        types: ["image/webp", "image/jpeg", "image/png", "image/avif"],
        typesText: ".jpg, .png, .webp or .avif",
    },
    bannerDesktop: {
        key: "bannerDesktop",
        label: "Desktop banner",
        width: 1920,
        height: 600,
        shape: "wide",
        maxKB: 1024,
        types: ["image/webp", "image/jpeg", "image/png", "image/avif"],
        typesText: ".jpg, .png, .webp or .avif",
    },
    bannerMobile: {
        key: "bannerMobile",
        label: "Mobile banner",
        width: 768,
        height: 960,
        shape: "portrait",
        maxKB: 1024,
        types: ["image/webp", "image/jpeg", "image/png", "image/avif"],
        typesText: ".jpg, .png, .webp or .avif",
    },
});

export const specText = (spec) =>
    `Recommended size: ${spec.width} × ${spec.height} px (${spec.shape}) · ${spec.typesText} · max ${spec.maxKB >= 1024 ? `${spec.maxKB / 1024} MB` : `${spec.maxKB} KB`} (auto-converted to WebP)`;

export const readImageSize = (file) =>
    new Promise((resolve) => {
        try {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve({ width: img.naturalWidth, height: img.naturalHeight });
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                resolve(null);
            };
            img.src = url;
        } catch {
            resolve(null);
        }
    });

// Format / file-size problems are errors (the upload is refused); a wrong shape or size is only a warning.
export async function checkImageSpec(file, spec) {
    const result = { error: "", warning: "" };
    if (!file || !spec) return result;
    if (!spec.types.includes(file.type)) {
        result.error = `${spec.label}: use a ${spec.typesText} image.`;
        return result;
    }
    if (file.size > spec.maxKB * 1024) {
        result.error = `${spec.label} must be ${spec.maxKB >= 1024 ? `${spec.maxKB / 1024} MB` : `${spec.maxKB} KB`} or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
        return result;
    }
    const size = await readImageSize(file);
    if (size) {
        const wanted = spec.width / spec.height;
        const actual = size.width / size.height;
        const shapeOff = Math.abs(actual - wanted) / wanted > 0.2;
        const tooSmall = size.width < spec.width * 0.6;
        if (shapeOff || tooSmall) {
            result.warning = `This image is ${size.width} × ${size.height} px. The recommended size is ${spec.width} × ${spec.height} px (${spec.shape}), so it may look cropped or blurry.`;
        }
    }
    return result;
}

// Same key the SEO Tag screen and the backend use: '/about-us/' -> '/about-us', '/home' -> '/'.
export const normalizePagePath = (input) => {
    let path = String(input || "").trim().split("#")[0].split("?")[0];
    path = path.replace(/^https?:\/\/[^/]+/i, "");
    if (!path.startsWith("/")) path = `/${path}`;
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return path === "" || path === "/home" ? "/" : path;
};

// Pages that already have their own Desktop + Mobile banner upload (a slider of banners / a page builder),
// so this screen only points to them instead of adding a second banner.
export const BANNER_MANAGED_ELSEWHERE = Object.freeze({
    "/": { label: "Home Banner", href: "/cms/homepage-banner" },
});

// Pages that have their own banner (Manage Banner / Manage Heading, Description and Banner) but are not
// in SITE_PAGES. Listed here, and not in SITE_PAGES, so the All Pages & Blogs screen stays exactly as it is.
export const EXTRA_BANNER_PAGES = Object.freeze([
    { title: "Awards Gallery", url: "/award-gallery", editHref: "/cms/award-gallery" },
    { title: "Design Gallery", url: "/design-idea", editHref: "/cms/design-gallery" },
    { title: "Designer's Choice", url: "/designer-choice", editHref: "/cms/designer-choice" },
    { title: "Main Products", url: "/product", editHref: "/cms/product" },
    { title: "Residential Projects", url: "/residential-projects", editHref: "/cms/portfolio-project/residential_projects" },
    { title: "Luxury Projects", url: "/luxury-projects", editHref: "/cms/portfolio-project/luxury_projects" },
    { title: "Real Life Portfolio", url: "/reallife-portfolio", editHref: "/cms/reallife-portfolio" },
    { title: "Furniture", url: "/furniture", editHref: "/cms/exclusive-design/furniture" },
    { title: "Space Saving Furniture", url: "/spacesaving-furniture", editHref: "/cms/exclusive-design/space_saving_furniture" },
    { title: "Rattan", url: "/rattan", editHref: "/cms/exclusive-design/sustainable_furniture_rattan" },
    { title: "Reclaimed Wood", url: "/reclaimed-wood", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood" },
    { title: "Wallpapers", url: "/wallpaper", editHref: "/cms/exclusive-design/wallpaper" },
    { title: "Ready To Go Design", url: "/ready-togo-design", editHref: "/cms/exclusive-design/ready_to_go_design" },
]);

// Public side: read the Featured Image / banner record of one page (never throws).
// Cached for one minute per path (a longer cache kept showing "no banner" after the CMS had saved one).
const MEDIA_CACHE_MS = 60 * 1000;
const mediaCache = new Map(); // path -> { at, request }
export const clearPageMediaCache = () => mediaCache.clear();
export function fetchPageMedia(path) {
    const hit = mediaCache.get(path);
    if (hit && Date.now() - hit.at < MEDIA_CACHE_MS) return hit.request;
    const request = (async () => {
        try {
            const base =
                process.env.NODE_ENV === "development"
                    ? process.env.NEXT_PUBLIC_API_DEV_URL
                    : process.env.NEXT_PUBLIC_API_BASE_URL;
            if (!base) return null;
            const res = await fetch(`${base}/page-media/route?path=${encodeURIComponent(path)}`, { cache: "no-store" });
            if (!res.ok) return null;
            const data = await res.json();
            return data && data.id ? data : null;
        } catch {
            return null;
        }
    })();
    mediaCache.set(path, { at: Date.now(), request });
    return request;
}
