// // src/utils/slugEdit.js  (server-side helpers for slug URLs)
// export const PRODUCT_GALLERY_TYPE = "product-gallery";
// export const PRODUCT_GALLERY_BASE = "/product/gallery";

// const getBaseUrl = () =>
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;

// const getJson = async (path, options = {}) => {
//   try {
//     const res = await fetch(`${getBaseUrl()}${path}`, options);
//     return res.ok ? await res.json() : null;
//   } catch {
//     return null;
//   }
// };

// // { "103": "modern-living-room", ... } for one slug type, e.g. "product-gallery"
// export const getSlugMap = async (type) =>
//   (await getJson(`/slug-edit/map?entityType=${encodeURIComponent(type)}`, {
//     next: { revalidate: 60 },
//   })) || {};

// // page   = folder name under src/app, e.g. "wallpaper"
// // folder = "gallery" (default) or "project-gallery"
// export const getGallerySlugMap = (page, folder = "gallery") =>
//   getSlugMap(`${page}-${folder}`);

// // slug URL if one exists, otherwise the old ?id= URL
// export const pageGalleryHref = (page, slugMap, id, folder = "gallery") =>
//   slugMap?.[id]
//     ? `/${page}/${folder}/${slugMap[id]}`
//     : `/${page}/${folder}?id=${id}`;

// // kept so product/page.jsx works unchanged
// export const galleryHref = (slugMap, id) => pageGalleryHref("product", slugMap, id);

// // per-center slug type for generated centers (URL: /experience-center/<center>/gallery)
// export const centerType = (center) => `${center}-gallery`;

// export const getCanonicalByType = async (type, id) => {
//   const data = await getJson(
//     `/slug-edit/by-entity?entityType=${encodeURIComponent(type)}&entityId=${encodeURIComponent(id)}`,
//     { cache: "no-store" }
//   );
//   return data?.canonical ?? null;
// };

// export const getCenterSlugMap = (center) => getSlugMap(centerType(center));

// export const centerGalleryHref = (center, slugMap, id) =>
//   slugMap?.[id]
//     ? `/${center}/gallery/${slugMap[id]}`
//     : `/${center}/gallery?id=${id}`;



// src/utils/slugEdit.js  (server-side helpers for slug URLs)
export const PRODUCT_GALLERY_TYPE = "product-gallery";
export const PRODUCT_GALLERY_BASE = "/product/gallery";

const getBaseUrl = () =>
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

const getJson = async (path, options = {}) => {
  try {
    const res = await fetch(`${getBaseUrl()}${path}`, options);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

// { "103": "modern-living-room", ... } for one slug type, e.g. "product-gallery"
export const getSlugMap = async (type) =>
  (await getJson(`/slug-edit/map?entityType=${encodeURIComponent(type)}`, {
    next: { revalidate: 60 },
  })) || {};

// page   = folder name under src/app, e.g. "wallpaper"
// folder = "gallery" (default) or "project-gallery"
export const getGallerySlugMap = (page, folder = "gallery") =>
  getSlugMap(`${page}-${folder}`);

// slug URL if one exists, otherwise the old ?id= URL
// Canonical gallery URLs intentionally omit the technical /gallery segment.
// Middleware rewrites /<parent>/<slug> to the existing /<parent>/gallery?id=...
export const pageGalleryHref = (page, slugMap, id, folder = "gallery") =>
  slugMap?.[id]
    ? `/${page}/${slugMap[id]}`
    : `/${page}/${folder}?id=${id}`;

// kept so product/page.jsx works unchanged
export const galleryHref = (slugMap, id) => pageGalleryHref("product", slugMap, id);

// per-center slug type for generated centers (URL: /experience-center/<center>/gallery)
export const centerType = (center) => `center~${center}`;

export const getCanonicalByType = async (type, id) => {
  const data = await getJson(
    `/slug-edit/by-entity?entityType=${encodeURIComponent(type)}&entityId=${encodeURIComponent(id)}`,
    // SPD-02: was no-store, which made every gallery page dynamic. 60 s, purged on slug saves ("slug-edit" tag).
    { next: { revalidate: 60, tags: ["slug-edit"] } }
  );
  return data?.canonical ?? null;
};

export const getCenterSlugMap = (center) => getSlugMap(centerType(center));

export const centerGalleryHref = (center, slugMap, id) =>
  slugMap?.[id]
    ? `/experience-center/${center}/${slugMap[id]}`
    : `/experience-center/${center}/gallery?id=${id}`;
