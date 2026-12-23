// // import { NextResponse } from "next/server";
// // import { revalidatePath, revalidateTag } from "next/cache";
// // import { authorizeCmsCacheAction } from "../../../utils/cmsCacheAuth.server";

// // // SPD-02: public pages are now statically generated (ISR). Besides revalidatePath, the CMS also purges
// // // the tagged data caches used by those pages. Cache tags used by the pages' fetch() calls:
// // //   "cms-content" (CMS page / blog / experience-center data), "seo-tag" (SEO records), "slug-edit" (gallery slugs)
// // const CONTENT_CACHE_TAGS = ["cms-content", "seo-tag"];
// // const SLUG_CACHE_TAGS = ["slug-edit"];
// // const SLUG_CMS_PAGES = new Set(["slug-settings", "url-changes", "all-urls"]);

// // // Cacheable twin routes of the query-string pages (see middleware.js).
// // const paged = (...bases) => bases.map((b) => [`${b}/pagination/[n]`, "page"]);
// // const galleryItems = (...bases) => bases.map((b) => [`${b}/[id]`, "page"]);
// // // Experience-center galleries keep their original dynamic pages, so there is nothing extra to revalidate.
// // const EXPERIENCE_CENTER_ITEMS = [];
// // const PROJECT_ITEMS = [
// //   ...galleryItems("/residential-projects/project-gallery", "/luxury-projects/project-gallery"),
// //   ...paged("/residential-projects", "/luxury-projects"),
// // ];
// // const EXCLUSIVE_DESIGN_ITEMS = galleryItems(
// //   "/rattan/gallery", "/reclaimed-wood/gallery", "/spacesaving-furniture/gallery", "/wallpaper/gallery", "/ready-togo-design/gallery"
// // );
// // // Every cacheable gallery / listing twin: refreshed when slugs or URLs change.
// // const ALL_TWIN_ROUTES = [
// //   ...EXPERIENCE_CENTER_ITEMS,
// //   ...PROJECT_ITEMS,
// //   ...EXCLUSIVE_DESIGN_ITEMS,
// //   ...galleryItems("/design-idea/gallery", "/designer-choice/gallery", "/furniture/gallery", "/product/gallery"),
// //   ...paged("/blog"),
// //   ["/blog/category/[slug]/pagination/[n]", "page"],
// //   ["/p/[slug]", "page"],
// // ];

// // export const dynamic = "force-dynamic";
// // export const runtime = "nodejs";

// // // The CMS screen that performed the successful write identifies the public
// // // route family to refresh. This keeps ordinary edits page-scoped; only truly
// // // global content (header/footer) and the manual action invalidate the layout.
// // const CMS_ROUTE_REVALIDATION = {
// //   "about-us": ["/about-us"],
// //   "about-us-slider": ["/about-us"],
// //   "3d-gallery": ["/project", "/portfolio", "/residential-projects", "/luxury-projects", "/experience-center", ["/experience-center/[experience-center]", "page"], "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension", ...PROJECT_ITEMS, ...EXPERIENCE_CENTER_ITEMS],
// //   "award-gallery": ["/award-gallery", "/award-gallery/gallery", "/sitemap.xml"],
// //   "blog": ["/blog", ["/blog/[slug]", "page"], ["/blog/category/[slug]", "page"], ["/[blog]", "page"], ...paged("/blog"), ["/blog/category/[slug]/pagination/[n]", "page"], "/sitemap.xml"],
// //   "brand-partners": ["/", "/about-us"],
// //   "cancellation-policy": ["/cancelletion-policy"],
// //   "career": ["/career"],
// //   "career-form": ["/career/career-form"],
// //   "city": ["/", "/services", ["/services-detail/[city]", "page"], ["/[blog]", "page"], "/sitemap.xml"],
// //   "contact-us": ["/contact", "/contact-us-form"],
// //   "custom-experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], ...EXPERIENCE_CENTER_ITEMS, "/sitemap.xml"],
// //   "creating-the-home-of-your-dreams": ["/creating-the-home-of-your-dreams"],
// //   "design-gallery": ["/design-idea", "/design-idea/gallery", "/gallery", "/gallery-inner", ...galleryItems("/design-idea/gallery")],
// //   "design-your-dream-space": ["/design-your-dream-space", "/design-your-dream-space/estimator-for-home"],
// //   "designer-choice": ["/designer-choice", "/designer-choice/gallery", ...galleryItems("/designer-choice/gallery")],
// //   "experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], "/experience-center/gallery", ...EXPERIENCE_CENTER_ITEMS],
// //   "experience-center-faridabad": ["/experience-center-faridabad", "/experience-center-faridabad/gallery"],
// //   "experience-center-gurugram": ["/experience-center-gurugram", "/experience-center-gurugram/gallery"],
// //   "experience-center-new-delhi": ["/experience-center-new-delhi", "/experience-center-new-delhi/gallery"],
// //   "experience-center-noida-extension": ["/experience-center-noida-extension", "/experience-center-noida-extension/gallery"],
// //   "experience-center-video": ["/experience-center", "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension"],
// //   "experience-center-form": ["/experience-form"],
// //   "faq": ["/faq"],
// //   "faqs": ["/faq"],
// //   "form-settings": ["/contact-us-form", "/career/career-form", "/experience-form", "/product-form"],
// //   "how-its-works": ["/how-its-works"],
// //   "home-about-video": ["/"],
// //   "home-page-content": ["/"],
// //   "home-page-estimate-cards": ["/"],
// //   "home-page-estimate-section": ["/"],
// //   "homepage-banner": ["/"],
// //   "homePage-furniture-factory": ["/furniture", "/furniture/gallery", ...galleryItems("/furniture/gallery")],
// //   "homePage-heading-management": ["/"],
// //   "headings": ["/", "/how-its-works"],
// //   "estimator-home-page": ["/estimator-for-home", "/design-your-dream-space/estimator-for-home", "/"],
// //   "look_menu": [["/", "layout"]],
// //   "footer_link": [["/", "layout"]],
// //   "manage-footer": [["/", "layout"]],
// //   "manage-header": [["/", "layout"]],
// //   "manage-navbar-serving-area": ["/services", ["/services-detail/[city]", "page"]],
// //   "manage-services": ["/services", ["/services-detail/[city]", "page"]],
// //   "manage-what-we-offer": ["/what-we-offer"],
// //   "manage-the-way-we-work": ["/how-its-works"],
// //   "manage-why-choose-us": ["/", "/about-us"],
// //   "manage-heading-and-description": ["/"],
// //   "manage-banner": ["/"],
// //   "manage-faicons": [["/", "layout"]],
// //   "pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
// //   "basic-pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
// //   "page-media": [["/[blog]", "page"]],
// //   "media-library": [["/[blog]", "page"]],
// //   "landing-replicas": [["/landing-replica/[slug]", "page"], "/sitemap.xml"],
// //   "popup-manager": [["/", "layout"]],
// //   "privacy-policy": ["/privacy-policy"],
// //   "product": ["/product", "/product/gallery", ...galleryItems("/product/gallery")],
// //   "reallife-portfolio": ["/reallife-portfolio", "/residential-projects", "/luxury-projects", "/project", "/portfolio", ...PROJECT_ITEMS],
// //   "exclusive-design": ["/rattan", "/reclaimed-wood", "/spacesaving-furniture", "/wallpaper", "/ready-togo-design", ...EXCLUSIVE_DESIGN_ITEMS],
// //   "refer-and-earn": ["/refer-and-earn"],
// //   "seo_tag": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
// //   "site-setting": [["/", "layout"]],
// //   "sustainable-furniture": ["/sustainable-furniture"],
// //   "team": ["/team"],
// //   "team-management": ["/team"],
// //   "trash": [["/[blog]", "page"], ["/blog/[slug]", "page"], "/blog", "/sitemap.xml"],
// //   "url-changes": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
// //   "all-urls": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
// //   "term-and-condition": ["/term-and-condition"],
// //   "thank-you": ["/thank-you", "/thankyou"],
// //   "what-we-offer": ["/what-we-offer"],
// //   "warranty": ["/warranty-assurance"],
// //   "slug-settings": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
// //   "redirects": ["/"],
// //   "robots-txt": ["/robots.txt"],
// //   "global-sitemap": ["/sitemap.xml"],
// // };

// // function normalizeCmsPagePath(value) {
// //   if (typeof value !== "string") return null;
// //   const pathname = value.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
// //   if (!pathname.startsWith("/cms/")) return null;
// //   const firstSegment = pathname.slice("/cms/".length).split("/")[0];
// //   return firstSegment || null;
// // }

// // function normalizeRouteHint(value, requestHost) {
// //   if (typeof value !== "string") return null;
// //   let candidate = value.trim();
// //   if (!candidate || candidate.length > 500) return null;

// //   try {
// //     if (/^https?:\/\//i.test(candidate)) {
// //       const parsedUrl = new URL(candidate);
// //       // Canonical URLs may point to another domain; never revalidate them on this app.
// //       if (requestHost && parsedUrl.host !== requestHost) return null;
// //       candidate = parsedUrl.pathname;
// //     }
// //   } catch {
// //     return null;
// //   }

// //   if (!candidate.startsWith("/")) candidate = `/${candidate}`;
// //   candidate = candidate.split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
// //   if (
// //     /\s/.test(candidate) ||
// //     candidate.startsWith("/cms") ||
// //     candidate.startsWith("/api") ||
// //     candidate.startsWith("/_next") ||
// //     candidate.includes("..") ||
// //     candidate.includes("\\")
// //   ) return null;

// //   return candidate;
// // }

// // function addPath(paths, seen, path, type) {
// //   const key = `${path}:${type || ""}`;
// //   if (!seen.has(key)) {
// //     seen.add(key);
// //     paths.push({ path, type });
// //   }
// // }

// // export async function POST(request) {
// //   const origin = request.headers.get("origin");
// //   // Prefer the forwarded public host when Next.js is behind a reverse proxy.
// //   const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
// //     .split(",")[0]
// //     .trim()
// //     .toLowerCase();
// //   if (origin && host) {
// //     try {
// //       if (new URL(origin).host.toLowerCase() !== host) {
// //         return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
// //       }
// //     } catch {
// //       return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
// //     }
// //   }

// //   let body;
// //   try {
// //     body = await request.json();
// //   } catch {
// //     return NextResponse.json({ ok: false, message: "A valid JSON body is required." }, { status: 400 });
// //   }

// //   const clearWholeSite = body?.action === "clear-site";
// //   if (!clearWholeSite && body?.action !== "content-update") {
// //     return NextResponse.json({ ok: false, message: "Unsupported cache action." }, { status: 400 });
// //   }

// //   const authorization = await authorizeCmsCacheAction(request, clearWholeSite ? "site" : "content");
// //   if (!authorization.ok) {
// //     return NextResponse.json({ ok: false, message: authorization.message }, { status: authorization.status });
// //   }

// //   if (clearWholeSite) {
// //     try {
// //       revalidateTag("site-settings");
// //       revalidatePath("/", "layout");
// //       return NextResponse.json({ ok: true, action: "clear-site", message: "The Next.js site cache has been invalidated." });
// //     } catch (error) {
// //       console.error("Full-site cache invalidation failed:", error);
// //       return NextResponse.json({ ok: false, message: "Could not clear the site cache." }, { status: 500 });
// //     }
// //   }

// //   const cmsPage = normalizeCmsPagePath(body?.adminPath);
// //   if (!cmsPage) {
// //     return NextResponse.json({ ok: false, message: "The CMS page could not be identified." }, { status: 400 });
// //   }

// //   const routeEntries = CMS_ROUTE_REVALIDATION[cmsPage] || [];
// //   const paths = [];
// //   const seen = new Set();

// //   for (const entry of routeEntries) {
// //     if (Array.isArray(entry)) addPath(paths, seen, entry[0], entry[1]);
// //     else addPath(paths, seen, entry);
// //   }

// //   // Editors that work through generic page/SEO/media managers can provide the
// //   // exact changed URL. Revalidate it in addition to the dynamic route fallback.
// //   const routeHint = normalizeRouteHint(body?.routeHint, host);
// //   if (routeHint) addPath(paths, seen, routeHint);

// //   if (paths.length === 0 && ["pages", "basic-pages", "page-media", "media-library"].includes(cmsPage)) {
// //     addPath(paths, seen, "/[blog]", "page");
// //   }

// //   try {
// //     for (const tag of CONTENT_CACHE_TAGS) revalidateTag(tag);
// //     if (SLUG_CMS_PAGES.has(cmsPage)) for (const tag of SLUG_CACHE_TAGS) revalidateTag(tag);

// //     for (const entry of paths) {
// //       if (entry.type) revalidatePath(entry.path, entry.type);
// //       else revalidatePath(entry.path);
// //     }

// //     return NextResponse.json({
// //       ok: true,
// //       action: "content-update",
// //       revalidated: paths.map(({ path, type }) => type ? `${path} (${type})` : path),
// //     });
// //   } catch (error) {
// //     console.error("Content cache invalidation failed:", error);
// //     return NextResponse.json({ ok: false, message: "Could not refresh the affected page cache." }, { status: 500 });
// //   }
// // }




// import { NextResponse } from "next/server";
// import { revalidatePath, revalidateTag } from "next/cache";
// import { authorizeCmsCacheAction } from "../../../utils/cmsCacheAuth.server";

// // SPD-02: public pages are now statically generated (ISR). Besides revalidatePath, the CMS also purges
// // the tagged data caches used by those pages. Cache tags used by the pages' fetch() calls:
// //   "cms-content" (CMS page / blog / experience-center data), "seo-tag" (SEO records), "slug-edit" (gallery slugs)
// const CONTENT_CACHE_TAGS = ["cms-content", "seo-tag"];
// const SLUG_CACHE_TAGS = ["slug-edit"];
// const SLUG_CMS_PAGES = new Set(["slug-settings", "url-changes", "all-urls"]);

// // Cacheable twin routes of the query-string pages (see middleware.js).
// const paged = (...bases) => bases.map((b) => [`${b}/pagination/[n]`, "page"]);
// const galleryItems = (...bases) => bases.map((b) => [`${b}/[id]`, "page"]);
// // Experience-center galleries keep their original dynamic pages, so there is nothing extra to revalidate.
// const EXPERIENCE_CENTER_ITEMS = [];
// const PROJECT_ITEMS = [
//   ...galleryItems("/residential-projects/project-gallery", "/luxury-projects/project-gallery"),
//   ...paged("/residential-projects", "/luxury-projects"),
// ];
// const EXCLUSIVE_DESIGN_ITEMS = galleryItems(
//   "/rattan/gallery", "/reclaimed-wood/gallery", "/spacesaving-furniture/gallery", "/wallpaper/gallery", "/ready-togo-design/gallery"
// );
// // Every cacheable gallery / listing twin: refreshed when slugs or URLs change.
// const ALL_TWIN_ROUTES = [
//   ...EXPERIENCE_CENTER_ITEMS,
//   ...PROJECT_ITEMS,
//   ...EXCLUSIVE_DESIGN_ITEMS,
//   ...galleryItems("/design-idea/gallery", "/designer-choice/gallery", "/furniture/gallery", "/product/gallery"),
//   ...paged("/blog"),
//   ["/blog/category/[slug]/pagination/[n]", "page"],
//   ["/p/[slug]", "page"],
// ];

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// // The CMS screen that performed the successful write identifies the public
// // route family to refresh. This keeps ordinary edits page-scoped; only truly
// // global content (header/footer) and the manual action invalidate the layout.
// const CMS_ROUTE_REVALIDATION = {
//   "about-us": ["/about-us"],
//   "about-us-slider": ["/about-us"],
//   "3d-gallery": ["/project", "/portfolio", "/residential-projects", "/luxury-projects", "/experience-center", ["/experience-center/[experience-center]", "page"], "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension", ...PROJECT_ITEMS, ...EXPERIENCE_CENTER_ITEMS],
//   "award-gallery": ["/award-gallery", "/award-gallery/gallery", "/sitemap.xml"],
//   "blog": ["/blog", ["/blog/[slug]", "page"], ["/blog/category/[slug]", "page"], ["/[blog]", "page"], ...paged("/blog"), ["/blog/category/[slug]/pagination/[n]", "page"], "/sitemap.xml"],
//   "brand-partners": ["/", "/about-us"],
//   "cancellation-policy": ["/cancelletion-policy"],
//   "career": ["/career"],
//   "career-form": ["/career/career-form"],
//   "city": ["/", "/services", ["/services-detail/[city]", "page"], ["/[blog]", "page"], "/sitemap.xml"],
//   "contact-us": ["/contact", "/contact-us-form"],
//   "custom-experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], ...EXPERIENCE_CENTER_ITEMS, "/sitemap.xml"],
//   "creating-the-home-of-your-dreams": ["/creating-the-home-of-your-dreams"],
//   "design-gallery": ["/design-idea", "/design-idea/gallery", "/gallery", "/gallery-inner", ...galleryItems("/design-idea/gallery")],
//   "design-your-dream-space": ["/design-your-dream-space", "/design-your-dream-space/estimator-for-home"],
//   "designer-choice": ["/designer-choice", "/designer-choice/gallery", ...galleryItems("/designer-choice/gallery")],
//   "experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], "/experience-center/gallery", ...EXPERIENCE_CENTER_ITEMS],
//   "experience-center-faridabad": ["/experience-center-faridabad", "/experience-center-faridabad/gallery"],
//   "experience-center-gurugram": ["/experience-center-gurugram", "/experience-center-gurugram/gallery"],
//   "experience-center-new-delhi": ["/experience-center-new-delhi", "/experience-center-new-delhi/gallery"],
//   "experience-center-noida-extension": ["/experience-center-noida-extension", "/experience-center-noida-extension/gallery"],
//   "experience-center-video": ["/experience-center", "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension"],
//   "experience-center-form": ["/experience-form"],
//   "faq": ["/faq"],
//   "faqs": ["/faq"],
//   "form-settings": ["/contact-us-form", "/career/career-form", "/experience-form", "/product-form"],
//   "how-its-works": ["/how-its-works"],
//   "home-about-video": ["/"],
//   "home-page-content": ["/"],
//   "home-page-estimate-cards": ["/"],
//   "home-page-estimate-section": ["/"],
//   "homepage-banner": ["/"],
//   "homePage-furniture-factory": ["/furniture", "/furniture/gallery", ...galleryItems("/furniture/gallery")],
//   "homePage-heading-management": ["/"],
//   "headings": ["/", "/how-its-works"],
//   "estimator-home-page": ["/estimator-for-home", "/design-your-dream-space/estimator-for-home", "/"],
//   "look_menu": [["/", "layout"]],
//   "footer_link": [["/", "layout"]],
//   "manage-footer": [["/", "layout"]],
//   "manage-header": [["/", "layout"]],
//   "manage-navbar-serving-area": ["/services", ["/services-detail/[city]", "page"]],
//   "manage-services": ["/services", ["/services-detail/[city]", "page"]],
//   "manage-what-we-offer": ["/what-we-offer"],
//   "manage-the-way-we-work": ["/how-its-works"],
//   "manage-why-choose-us": ["/", "/about-us"],
//   "manage-heading-and-description": ["/"],
//   "manage-banner": ["/"],
//   "manage-faicons": [["/", "layout"]],
//   "pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
//   "basic-pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
//   "page-media": [["/[blog]", "page"]],
//   "media-library": [["/[blog]", "page"]],
//   "landing-replicas": [["/landing-replica/[slug]", "page"], "/sitemap.xml"],
//   "popup-manager": [["/", "layout"]],
//   "privacy-policy": ["/privacy-policy"],
//   "product": ["/product", "/product/gallery", ...galleryItems("/product/gallery")],
//   "reallife-portfolio": ["/reallife-portfolio", "/residential-projects", "/luxury-projects", "/project", "/portfolio", ...PROJECT_ITEMS],
//   "exclusive-design": ["/rattan", "/reclaimed-wood", "/spacesaving-furniture", "/wallpaper", "/ready-togo-design", ...EXCLUSIVE_DESIGN_ITEMS],
//   "refer-and-earn": ["/refer-and-earn"],
//   "seo_tag": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
//   "site-setting": [["/", "layout"]],
//   "sustainable-furniture": ["/sustainable-furniture"],
//   "team": ["/team"],
//   "team-management": ["/team"],
//   "trash": [["/[blog]", "page"], ["/blog/[slug]", "page"], "/blog", "/sitemap.xml"],
//   "url-changes": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
//   "all-urls": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
//   "term-and-condition": ["/term-and-condition"],
//   "thank-you": ["/thank-you", "/thankyou"],
//   "what-we-offer": ["/what-we-offer"],
//   "warranty": ["/warranty-assurance"],
//   "slug-settings": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
//   "redirects": ["/"],
//   "robots-txt": ["/robots.txt"],
//   "global-sitemap": ["/sitemap.xml"],
// };

// function normalizeCmsPagePath(value) {
//   if (typeof value !== "string") return null;
//   const pathname = value.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
//   if (!pathname.startsWith("/cms/")) return null;
//   const firstSegment = pathname.slice("/cms/".length).split("/")[0];
//   return firstSegment || null;
// }

// function normalizeRouteHint(value, requestHost) {
//   if (typeof value !== "string") return null;
//   let candidate = value.trim();
//   if (!candidate || candidate.length > 500) return null;

//   try {
//     if (/^https?:\/\//i.test(candidate)) {
//       const parsedUrl = new URL(candidate);
//       // Canonical URLs may point to another domain; never revalidate them on this app.
//       if (requestHost && parsedUrl.host !== requestHost) return null;
//       candidate = parsedUrl.pathname;
//     }
//   } catch {
//     return null;
//   }

//   if (!candidate.startsWith("/")) candidate = `/${candidate}`;
//   candidate = candidate.split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
//   if (
//     /\s/.test(candidate) ||
//     candidate.startsWith("/cms") ||
//     candidate.startsWith("/api") ||
//     candidate.startsWith("/_next") ||
//     candidate.includes("..") ||
//     candidate.includes("\\")
//   ) return null;

//   return candidate;
// }

// function addPath(paths, seen, path, type) {
//   const key = `${path}:${type || ""}`;
//   if (!seen.has(key)) {
//     seen.add(key);
//     paths.push({ path, type });
//   }
// }

// export async function POST(request) {
//   const origin = request.headers.get("origin");
//   // Prefer the forwarded public host when Next.js is behind a reverse proxy.
//   const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
//     .split(",")[0]
//     .trim()
//     .toLowerCase();
//   if (origin && host) {
//     try {
//       if (new URL(origin).host.toLowerCase() !== host) {
//         return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
//       }
//     } catch {
//       return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
//     }
//   }

//   let body;
//   try {
//     body = await request.json();
//   } catch {
//     return NextResponse.json({ ok: false, message: "A valid JSON body is required." }, { status: 400 });
//   }

//   const clearWholeSite = body?.action === "clear-site";
//   if (!clearWholeSite && body?.action !== "content-update") {
//     return NextResponse.json({ ok: false, message: "Unsupported cache action." }, { status: 400 });
//   }

//   const authorization = await authorizeCmsCacheAction(request, clearWholeSite ? "site" : "content");
//   if (!authorization.ok) {
//     return NextResponse.json({ ok: false, message: authorization.message }, { status: authorization.status });
//   }

//   if (clearWholeSite) {
//     try {
//       revalidateTag("site-settings");
//       revalidatePath("/", "layout");
//       return NextResponse.json({ ok: true, action: "clear-site", message: "The Next.js site cache has been invalidated." });
//     } catch (error) {
//       console.error("Full-site cache invalidation failed:", error);
//       return NextResponse.json({ ok: false, message: "Could not clear the site cache." }, { status: 500 });
//     }
//   }

//   const cmsPage = normalizeCmsPagePath(body?.adminPath);
//   if (!cmsPage) {
//     return NextResponse.json({ ok: false, message: "The CMS page could not be identified." }, { status: 400 });
//   }

//   const routeEntries = CMS_ROUTE_REVALIDATION[cmsPage] || [];
//   const paths = [];
//   const seen = new Set();

//   for (const entry of routeEntries) {
//     if (Array.isArray(entry)) addPath(paths, seen, entry[0], entry[1]);
//     else addPath(paths, seen, entry);
//   }

//   // Editors that work through generic page/SEO/media managers can provide the
//   // exact changed URL. Revalidate it in addition to the dynamic route fallback.
//   const routeHint = normalizeRouteHint(body?.routeHint, host);
//   if (routeHint) addPath(paths, seen, routeHint);

//   if (paths.length === 0 && ["pages", "basic-pages", "page-media", "media-library"].includes(cmsPage)) {
//     addPath(paths, seen, "/[blog]", "page");
//   }

//   try {
//     for (const tag of CONTENT_CACHE_TAGS) revalidateTag(tag);
//     // image alt / title / description are rendered on every page
//     if (cmsPage === "media-library") revalidatePath("/", "layout");
//     if (SLUG_CMS_PAGES.has(cmsPage)) for (const tag of SLUG_CACHE_TAGS) revalidateTag(tag);

//     for (const entry of paths) {
//       if (entry.type) revalidatePath(entry.path, entry.type);
//       else revalidatePath(entry.path);
//     }

//     return NextResponse.json({
//       ok: true,
//       action: "content-update",
//       revalidated: paths.map(({ path, type }) => type ? `${path} (${type})` : path),
//     });
//   } catch (error) {
//     console.error("Content cache invalidation failed:", error);
//     return NextResponse.json({ ok: false, message: "Could not refresh the affected page cache." }, { status: 500 });
//   }
// }




import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { authorizeCmsCacheAction } from "../../../utils/cmsCacheAuth.server";

// SPD-02: public pages are now statically generated (ISR). Besides revalidatePath, the CMS also purges
// the tagged data caches used by those pages. Cache tags used by the pages' fetch() calls:
//   "cms-content" (CMS page / blog / experience-center data), "seo-tag" (SEO records), "slug-edit" (gallery slugs)
const CONTENT_CACHE_TAGS = ["cms-content", "seo-tag"];
const SLUG_CACHE_TAGS = ["slug-edit"];
const SLUG_CMS_PAGES = new Set(["slug-settings", "url-changes", "all-urls"]);

// Cacheable twin routes of the query-string pages (see middleware.js).
const paged = (...bases) => bases.map((b) => [`${b}/pagination/[n]`, "page"]);
const galleryItems = (...bases) => bases.map((b) => [`${b}/[id]`, "page"]);
// Experience-center galleries keep their original dynamic pages, so there is nothing extra to revalidate.
const EXPERIENCE_CENTER_ITEMS = [];
const PROJECT_ITEMS = [
  ...galleryItems("/residential-projects/project-gallery", "/luxury-projects/project-gallery"),
  ...paged("/residential-projects", "/luxury-projects"),
];
const EXCLUSIVE_DESIGN_ITEMS = galleryItems(
  "/rattan/gallery", "/reclaimed-wood/gallery", "/spacesaving-furniture/gallery", "/wallpaper/gallery", "/ready-togo-design/gallery"
);
// Every cacheable gallery / listing twin: refreshed when slugs or URLs change.
const ALL_TWIN_ROUTES = [
  ...EXPERIENCE_CENTER_ITEMS,
  ...PROJECT_ITEMS,
  ...EXCLUSIVE_DESIGN_ITEMS,
  ...galleryItems("/design-idea/gallery", "/designer-choice/gallery", "/furniture/gallery", "/product/gallery"),
  ...paged("/blog"),
  ["/blog/category/[slug]/pagination/[n]", "page"],
  ["/p/[slug]", "page"],
];

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// The CMS screen that performed the successful write identifies the public
// route family to refresh. This keeps ordinary edits page-scoped; only truly
// global content (header/footer) and the manual action invalidate the layout.
const CMS_ROUTE_REVALIDATION = {
  "about-us": ["/about-us"],
  "about-us-slider": ["/about-us"],
  "3d-gallery": ["/project", "/portfolio", "/residential-projects", "/luxury-projects", "/experience-center", ["/experience-center/[experience-center]", "page"], "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension", ...PROJECT_ITEMS, ...EXPERIENCE_CENTER_ITEMS],
  "award-gallery": ["/award-gallery", "/award-gallery/gallery", "/sitemap.xml"],
  "blog": ["/blog", ["/blog/[slug]", "page"], ["/blog/category/[slug]", "page"], ["/[blog]", "page"], ...paged("/blog"), ["/blog/category/[slug]/pagination/[n]", "page"], "/sitemap.xml"],
  "brand-partners": ["/", "/about-us"],
  "cancellation-policy": ["/cancelletion-policy"],
  "career": ["/career"],
  "career-form": ["/career/career-form"],
  "city": ["/", "/services", ["/services-detail/[city]", "page"], ["/[blog]", "page"], "/sitemap.xml"],
  "contact-us": ["/contact", "/contact-us-form"],
  "custom-experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], ...EXPERIENCE_CENTER_ITEMS, "/sitemap.xml"],
  "creating-the-home-of-your-dreams": ["/creating-the-home-of-your-dreams"],
  "design-gallery": ["/design-idea", "/design-idea/gallery", "/gallery", "/gallery-inner", ...galleryItems("/design-idea/gallery")],
  "design-your-dream-space": ["/design-your-dream-space", "/design-your-dream-space/estimator-for-home"],
  "designer-choice": ["/designer-choice", "/designer-choice/gallery", ...galleryItems("/designer-choice/gallery")],
  "experience-center": ["/experience-center", ["/experience-center/[experience-center]", "page"], ["/experience-center/[experience-center]/gallery", "page"], "/experience-center/gallery", ...EXPERIENCE_CENTER_ITEMS],
  "experience-center-faridabad": ["/experience-center-faridabad", "/experience-center-faridabad/gallery"],
  "experience-center-gurugram": ["/experience-center-gurugram", "/experience-center-gurugram/gallery"],
  "experience-center-new-delhi": ["/experience-center-new-delhi", "/experience-center-new-delhi/gallery"],
  "experience-center-noida-extension": ["/experience-center-noida-extension", "/experience-center-noida-extension/gallery"],
  "experience-center-video": ["/experience-center", "/experience-center-faridabad", "/experience-center-gurugram", "/experience-center-new-delhi", "/experience-center-noida-extension"],
  "experience-center-form": ["/experience-form"],
  "faq": ["/faq"],
  "faqs": ["/faq"],
  "form-settings": ["/contact-us-form", "/career/career-form", "/experience-form", "/product-form"],
  "how-its-works": ["/how-its-works"],
  "home-about-video": ["/"],
  "home-page-content": ["/"],
  "home-page-estimate-cards": ["/"],
  "home-page-estimate-section": ["/"],
  "homepage-banner": ["/"],
  "homePage-furniture-factory": ["/furniture", "/furniture/gallery", ...galleryItems("/furniture/gallery")],
  "homePage-heading-management": ["/"],
  "headings": ["/", "/how-its-works"],
  "estimator-home-page": ["/estimator-for-home", "/design-your-dream-space/estimator-for-home", "/"],
  "look_menu": [["/", "layout"]],
  "footer_link": [["/", "layout"]],
  "manage-footer": [["/", "layout"]],
  "manage-header": [["/", "layout"]],
  "manage-navbar-serving-area": ["/services", ["/services-detail/[city]", "page"]],
  "manage-services": ["/services", ["/services-detail/[city]", "page"]],
  "manage-what-we-offer": ["/what-we-offer"],
  "manage-the-way-we-work": ["/how-its-works"],
  "manage-why-choose-us": ["/", "/about-us"],
  "manage-heading-and-description": ["/"],
  "manage-banner": ["/"],
  "manage-faicons": [["/", "layout"]],
  "pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
  "basic-pages": [["/[blog]", "page"], ["/p/[slug]", "page"], "/sitemap.xml"],
  "page-media": [["/[blog]", "page"]],
  "media-library": [["/[blog]", "page"]],
  "landing-replicas": [["/landing-replica/[slug]", "page"], "/sitemap.xml"],
  "popup-manager": [["/", "layout"]],
  "privacy-policy": ["/privacy-policy"],
  "product": ["/product", "/product/gallery", ...galleryItems("/product/gallery")],
  "reallife-portfolio": ["/reallife-portfolio", "/residential-projects", "/luxury-projects", "/project", "/portfolio", ...PROJECT_ITEMS],
  "exclusive-design": ["/rattan", "/reclaimed-wood", "/spacesaving-furniture", "/wallpaper", "/ready-togo-design", ...EXCLUSIVE_DESIGN_ITEMS],
  "refer-and-earn": ["/refer-and-earn"],
  "seo_tag": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
  "site-setting": [["/", "layout"]],
  "sustainable-furniture": ["/sustainable-furniture"],
  "team": ["/team"],
  "team-management": ["/team"],
  "trash": [["/[blog]", "page"], ["/blog/[slug]", "page"], "/blog", "/sitemap.xml"],
  "url-changes": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
  "all-urls": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
  "term-and-condition": ["/term-and-condition"],
  "thank-you": ["/thank-you", "/thankyou"],
  "what-we-offer": ["/what-we-offer"],
  "warranty": ["/warranty-assurance"],
  "not-found-page": ["/404"],
  "slug-settings": [["/[blog]", "page"], ["/blog/[slug]", "page"], ...ALL_TWIN_ROUTES, "/sitemap.xml"],
  "redirects": ["/"],
  "robots-txt": ["/robots.txt"],
  "global-sitemap": ["/sitemap.xml"],
};

function normalizeCmsPagePath(value) {
  if (typeof value !== "string") return null;
  const pathname = value.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  if (!pathname.startsWith("/cms/")) return null;
  const firstSegment = pathname.slice("/cms/".length).split("/")[0];
  return firstSegment || null;
}

function normalizeRouteHint(value, requestHost) {
  if (typeof value !== "string") return null;
  let candidate = value.trim();
  if (!candidate || candidate.length > 500) return null;

  try {
    if (/^https?:\/\//i.test(candidate)) {
      const parsedUrl = new URL(candidate);
      // Canonical URLs may point to another domain; never revalidate them on this app.
      if (requestHost && parsedUrl.host !== requestHost) return null;
      candidate = parsedUrl.pathname;
    }
  } catch {
    return null;
  }

  if (!candidate.startsWith("/")) candidate = `/${candidate}`;
  candidate = candidate.split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
  if (
    /\s/.test(candidate) ||
    candidate.startsWith("/cms") ||
    candidate.startsWith("/api") ||
    candidate.startsWith("/_next") ||
    candidate.includes("..") ||
    candidate.includes("\\")
  ) return null;

  return candidate;
}

function addPath(paths, seen, path, type) {
  const key = `${path}:${type || ""}`;
  if (!seen.has(key)) {
    seen.add(key);
    paths.push({ path, type });
  }
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  // Prefer the forwarded public host when Next.js is behind a reverse proxy.
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (origin && host) {
    try {
      if (new URL(origin).host.toLowerCase() !== host) {
        return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
    }
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "A valid JSON body is required." }, { status: 400 });
  }

  const clearWholeSite = body?.action === "clear-site";
  if (!clearWholeSite && body?.action !== "content-update") {
    return NextResponse.json({ ok: false, message: "Unsupported cache action." }, { status: 400 });
  }

  const authorization = await authorizeCmsCacheAction(request, clearWholeSite ? "site" : "content");
  if (!authorization.ok) {
    return NextResponse.json({ ok: false, message: authorization.message }, { status: authorization.status });
  }

  if (clearWholeSite) {
    try {
      revalidateTag("site-settings");
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, action: "clear-site", message: "The Next.js site cache has been invalidated." });
    } catch (error) {
      console.error("Full-site cache invalidation failed:", error);
      return NextResponse.json({ ok: false, message: "Could not clear the site cache." }, { status: 500 });
    }
  }

  const cmsPage = normalizeCmsPagePath(body?.adminPath);
  if (!cmsPage) {
    return NextResponse.json({ ok: false, message: "The CMS page could not be identified." }, { status: 400 });
  }

  const routeEntries = CMS_ROUTE_REVALIDATION[cmsPage] || [];
  const paths = [];
  const seen = new Set();

  for (const entry of routeEntries) {
    if (Array.isArray(entry)) addPath(paths, seen, entry[0], entry[1]);
    else addPath(paths, seen, entry);
  }

  // Editors that work through generic page/SEO/media managers can provide the
  // exact changed URL. Revalidate it in addition to the dynamic route fallback.
  const routeHint = normalizeRouteHint(body?.routeHint, host);
  if (routeHint) addPath(paths, seen, routeHint);

  if (paths.length === 0 && ["pages", "basic-pages", "page-media", "media-library"].includes(cmsPage)) {
    addPath(paths, seen, "/[blog]", "page");
  }

  try {
    for (const tag of CONTENT_CACHE_TAGS) revalidateTag(tag);
    // The 404 screen is part of every route, so refresh it only when it actually changed
    // (its CMS screen, or its "/404" record edited in Global SEO Tags).
    if (cmsPage === "not-found-page" || routeHint === "/404") revalidateTag("not-found-page");
    // image alt / title / description are rendered on every page
    if (cmsPage === "media-library") revalidatePath("/", "layout");
    if (SLUG_CMS_PAGES.has(cmsPage)) for (const tag of SLUG_CACHE_TAGS) revalidateTag(tag);

    for (const entry of paths) {
      if (entry.type) revalidatePath(entry.path, entry.type);
      else revalidatePath(entry.path);
    }

    return NextResponse.json({
      ok: true,
      action: "content-update",
      revalidated: paths.map(({ path, type }) => type ? `${path} (${type})` : path),
    });
  } catch (error) {
    console.error("Content cache invalidation failed:", error);
    return NextResponse.json({ ok: false, message: "Could not refresh the affected page cache." }, { status: 500 });
  }
}
