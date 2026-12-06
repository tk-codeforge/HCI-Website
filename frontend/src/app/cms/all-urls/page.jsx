// "use client";

// import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { cityUrlMap } from "@/utils/cityRoutes";
// import { downloadXlsx } from "@/utils/simpleXlsx";
// import { registryFromRows, verifyNewUrl } from "@/utils/urlChangeGuard";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// // ---------------------------------------------------------------------------
// // All Pages & Blogs  (route: /cms/all-urls)
// //
// // One screen listing every public URL of hcinterior.in:
// //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// //   Blogs tab        -> every blog
// //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// //                       existing URL Changes screen uses, is_url_rewrite = true)
// //
// // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // ---------------------------------------------------------------------------

// import { SITE_PAGES } from "@/utils/sitePages";

// const SITE_URL = "https://hcinterior.in";

// // Where "View" links open: localhost / LAN while developing, live site otherwise.
// const LIVE_SITE_URL = "https://hcinterior.in";
// const getViewBase = () => {
//     if (typeof window === "undefined") return LIVE_SITE_URL;
//     const host = window.location.hostname;
//     const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
//     return isLocal ? window.location.origin : LIVE_SITE_URL;
// };

// // "Edit" / "Edit content" / "Edit SEO" -> target CMS page + ?highlight=<title> (handled by SearchHighlighter)
// const editLink = (row) => {
//     const base = row?.editHref || "#";
//     const sep = base.includes("?") ? "&" : "?";
//     return `${base}${sep}highlight=${encodeURIComponent(row?.title || "")}`;
// };

// // Same sub-city route list as the public Services Detail page / URL Changes screen.
// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150",
//     "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74",
//     "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143",
//     "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50",
//     "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128",
//     "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road",
//     "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5",
//     "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65",
//     "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54",
//     "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar",
//     "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension",
//     "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony",
//     "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh",
//     "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// // Fixed experience-center routes that exist as real folders in src/app.
// const STATIC_CENTERS = [
//     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
//     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
//     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
//     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
//     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
//     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// ];

// // Every gallery collection. `base` is the same list the website middleware and
// // /slug-edit use, so URLs built here match the live site.
// //   source.kind "pc"        -> GET /cms-parent-child/<type>
// //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// const GALLERY_SOURCES = [
//     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
//     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
//     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
//     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
//     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
//     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
//     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
//     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
//     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
//     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
//     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
//     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
//     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
//     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
//     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
//     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
//     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// ].map((g) => ({
//     ...g,
//     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
//     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// }));

// const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Site page", "Experience Center", "Gallery parent", "Gallery page"];
// const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// const DATE_PRESETS = [
//     { value: "", label: "Any time" },
//     { value: "7", label: "Last 7 days" },
//     { value: "30", label: "Last 30 days" },
//     { value: "90", label: "Last 90 days" },
//     { value: "custom", label: "Custom range" },
// ];
// const TYPE_BADGE = {
//     City: "au-pill-city",
//     "Sub-city": "au-pill-sub",
//     "Custom page": "au-pill-custom",
//     "Basic page": "au-pill-basic",
//     "Experience Center": "au-pill-exp",
//     "Gallery page": "au-pill-gallery",
//     "Site page": "au-pill-site",
//     "Gallery parent": "au-pill-gparent",
// };

// // ------------------------------- helpers -----------------------------------

// const labelFromPath = (path) => {
//     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
//     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// };

// // Appends rows to a list without ever adding the same row (same key) twice.
// const mergeRowsByKey = (previous, incoming) => {
//     const known = new Set(previous.map((row) => row.key));
//     const fresh = [];
//     incoming.forEach((row) => {
//         if (known.has(row.key)) return;
//         known.add(row.key);
//         fresh.push(row);
//     });
//     return fresh.length ? [...previous, ...fresh] : previous;
// };

// const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// const centerSlugify = (text = "") =>
//     String(text)
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const normalizeStatus = (value) => {
//     const raw = String(value ?? "").trim();
//     const lower = raw.toLowerCase();
//     if (!raw) return "Published";
//     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
//     if (["draft", "0", "false"].includes(lower)) return "Draft";
//     if (lower.includes("pending")) return "Pending Approval";
//     if (lower === "inactive") return "Inactive";
//     return raw;
// };

// const isEnabled = (value) => value === true || value === 1 || value === "1";

// const toDate = (value) => {
//     if (!value) return null;
//     const date = new Date(value);
//     return Number.isNaN(date.getTime()) ? null : date;
// };

// const formatDate = (date) =>
//     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// const toList = (response) => {
//     const data = response?.data;
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.data)) return data.data;
//     return [];
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message) ? message.join(", ") : message || fallback;
// };

// // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// const parsePath = (value) => {
//     if (!value || typeof value !== "string") return null;
//     try {
//         const parsed = new URL(value.trim(), SITE_URL);
//         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
//         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
//     } catch {
//         return null;
//     }
// };

// const keyOf = (value) => {
//     const parsed = parsePath(value);
//     return parsed ? `${parsed.path}${parsed.search}` : "";
// };

// // Same alias semantics as the website middleware / URL Changes screen:
// //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// //   must match those query values exactly.
// const prepareRules = (redirects) =>
//     redirects
//         .filter((r) => isEnabled(r.is_url_rewrite))
//         .map((r) => ({
//             id: r.id,
//             active: isEnabled(r.is_active),
//             old: parsePath(r.old_url),
//             next: parsePath(r.new_url),
//             raw: r,
//         }))
//         .filter((r) => r.old && r.next);

// const resolveCurrentUrl = (url, rules) => {
//     let current = parsePath(url);
//     if (!current) return url;
//     const active = rules
//         .filter((r) => r.active)
//         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
//     const seen = new Set([`${current.path}${current.search}`]);

//     for (let hop = 0; hop < 10; hop += 1) {
//         const params = new URLSearchParams(current.search);
//         const match = active.find((r) => {
//             if (r.old.search) {
//                 if (current.path !== r.old.path) return false;
//                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
//                     if (params.get(k) !== v) return false;
//                 }
//                 return true;
//             }
//             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
//         });
//         if (!match) break;

//         let nextPath;
//         let nextSearch;
//         if (match.old.search) {
//             nextPath = match.next.path;
//             nextSearch = match.next.search;
//         } else {
//             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
//             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
//             const merged = new URLSearchParams(match.next.search);
//             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
//             const qs = merged.toString();
//             nextSearch = qs ? `?${qs}` : "";
//         }
//         const nextKey = `${nextPath}${nextSearch}`;
//         if (seen.has(nextKey)) break;
//         seen.add(nextKey);
//         current = { path: nextPath, search: nextSearch };
//     }
//     return `${current.path}${current.search}`;
// };

// // ------------------------------- component ---------------------------------

// const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// const AllUrlsPage = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // raw data (original URLs, before any URL-change is applied)
//     const [basePages, setBasePages] = useState([]);
//     const [galleryRows, setGalleryRows] = useState([]);
//     const galleryRunRef = useRef(0);
//     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
//     const [redirects, setRedirects] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

//     // view state
//     const [tab, setTab] = useState("pages");
//     const [search, setSearch] = useState("");
//     const [typeFilter, setTypeFilter] = useState("");
//     const [galleryFilter, setGalleryFilter] = useState("");
//     const [statusFilter, setStatusFilter] = useState("");
//     const [datePreset, setDatePreset] = useState("");
//     const [dateFrom, setDateFrom] = useState("");
//     const [dateTo, setDateTo] = useState("");
//     const [perPage, setPerPage] = useState(25);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
//     const [viewBase, setViewBase] = useState(LIVE_SITE_URL);
//     useEffect(() => { setViewBase(getViewBase()); }, []);
//     const [exportOpen, setExportOpen] = useState(false);
//     const exportRef = useRef(null);

//     // URL-change modal
//     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
//     const [form, setForm] = useState(emptyForm);
//     const [checkState, setCheckState] = useState("idle"); // idle | same | checking | available | taken | error
//     const [checkText, setCheckText] = useState(""); // message from the duplicate check
//     const [saving, setSaving] = useState(false);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
//         },
//         [authToken]
//     );

//     // ----------------------------- data loading -----------------------------

//     const fetchRedirects = useCallback(async () => {
//         try {
//             const response = await api.get("/redirects", authConfig());
//             setRedirects(toList(response));
//         } catch (error) {
//             toast.error(errMsg(error, "Could not load URL changes."));
//         }
//     }, [authConfig]);

//     const loadAll = useCallback(async () => {
//         setLoading(true);
//         const results = await Promise.allSettled([
//             api.get("/cms-pages/all", authConfig()), // 0
//             api.get("/cms-basic-pages/all", authConfig()), // 1
//             api.get("/cms-city", authConfig()), // 2
//             api.get("/cms-blog/all", authConfig()), // 3
//             api.get("/redirects", authConfig()), // 4
//             api.get("/cms-experience-center", authConfig()), // 5
//             api.get("/slug-edit", authConfig()), // 6
//         ]);
//         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
//         const failed = [];
//         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
//             (label, index) => {
//                 if (results[index].status === "rejected") failed.push(label);
//             }
//         );
//         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

//         const pages = [];
//         const seen = new Set();
//         const addPage = (row) => {
//             const dedupeKey = `${row.type}:${row.url}`;
//             if (row.url && seen.has(dedupeKey)) return;
//             if (row.url) seen.add(dedupeKey);
//             pages.push(row);
//         };

//         // Custom pages -> /<slug>   (/cms/pages)
//         at(0).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `custom-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/${slug}` : "",
//                 type: "Custom page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/pages",
//             });
//         });

//         // Basic pages -> /p/<slug>   (/cms/basic-pages)
//         at(1).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `basic-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/p/${slug}` : "",
//                 type: "Basic page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/basic-pages",
//             });
//         });

//         // City pages -> cityUrlMap   (/cms/city)
//         at(2).forEach((item) => {
//             const cityType = String(item?.city_type || "").trim();
//             if (!cityType) return;
//             const lower = cityType.toLowerCase();
//             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
//             addPage({
//                 key: `city-${item.id}`,
//                 title: item.main_title || labelFromPath(path),
//                 url: path,
//                 type: "City",
//                 status: "Published",
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/city",
//             });
//         });

//         // Sub-city pages (fixed route list)   (/cms/city)
//         SUBCITY_PAGE_URLS.forEach((path) => {
//             addPage({
//                 key: `sub-${path}`,
//                 title: labelFromPath(path),
//                 url: path,
//                 type: "Sub-city",
//                 status: "Published",
//                 updated: null,
//                 editHref: "/cms/city",
//             });
//         });

//         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
//         STATIC_CENTERS.forEach((center) => {
//             addPage({
//                 key: `exp-static-${center.url}`,
//                 title: center.title,
//                 url: center.url,
//                 type: "Experience Center",
//                 status: "Published",
//                 updated: null,
//                 editHref: center.editHref,
//             });
//         });
//         at(5).forEach((center) => {
//             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
//             if (!slug || slug === "experience-center-") return;
//             addPage({
//                 key: `exp-${center.id}`,
//                 title: center.title || labelFromPath(slug),
//                 url: `/${slug}`,
//                 type: "Experience Center",
//                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
//                 updated: toDate(center.updated_at || center.created_at),
//                 editHref: "/cms/custom-experience-center",
//             });
//         });

//         // Fixed site pages (term-and-condition, privacy-policy, warranty, about-us ...)
//         SITE_PAGES.forEach((page) => {
//             addPage({
//                 key: `site-${page.url}`,
//                 title: page.title,
//                 url: page.url,
//                 type: "Site page",
//                 status: "Published",
//                 updated: null,
//                 editHref: page.editHref,
//             });
//         });

//         // Parent page of every gallery (/design-idea, /product, /rattan, /residential-projects ...).
//         // Experience-center parents are already listed above as fixed experience-center routes.
//         const knownUrls = new Set(pages.map((row) => row.url));
//         GALLERY_SOURCES.forEach((gallery) => {
//             if (knownUrls.has(gallery.parent)) return;
//             addPage({
//                 key: `gal-parent-${gallery.parent}`,
//                 title: `${gallery.label.replace(/\s*Gallery$/i, "")} (gallery parent page)`,
//                 url: gallery.parent,
//                 type: "Gallery parent",
//                 status: "Published",
//                 updated: null,
//                 editHref: gallery.editHref,
//             });
//         });

//         // Blogs -> /blog/<slug>   (/cms/blog)
//         const blogs = at(3).map((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
//             return {
//                 key: `blog-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/blog/${slug}` : "",
//                 type: "Blog",
//                 writer: item.writer_name || "",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/blog",
//             };
//         });

//         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
//         setBasePages(pages.sort(byUpdated));
//         setBlogRowsRaw(blogs.sort(byUpdated));
//         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
//         setLoading(false);

//         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
//         const slugRows = at(6);
//         const slugByItem = new Map();
//         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

//         // Only the newest load may write gallery rows (a second load must not add the same rows again).
//         const runId = ++galleryRunRef.current;
//         const isStale = () => runId !== galleryRunRef.current;

//         setGalleryRows([]);
//         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
//         const galleryFailed = [];
//         let done = 0;

//         const buildGalleryRows = (gallery, items) =>
//             items
//                 .filter((item) => item?.id !== undefined && item?.id !== null)
//                 .map((item) => {
//                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
//                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
//                     const title =
//                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
//                     const inactive = item?.status === false || item?.status === 0;
//                     return {
//                         key: `gal-${gallery.entityType}-${item.id}`,
//                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
//                         group: gallery.label,
//                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
//                         type: "Gallery page",
//                         status: inactive ? "Inactive" : "Published",
//                         updated: toDate(slugRow?.updatedAt),
//                         editHref: gallery.editHref,
//                     };
//                 });

//         await Promise.all(
//             GALLERY_SOURCES.map(async (gallery) => {
//                 try {
//                     const url =
//                         gallery.source.kind === "portfolio"
//                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
//                             : `/cms-parent-child/${gallery.source.type}`;
//                     const response = await api.get(url, authConfig());
//                     const rows = buildGalleryRows(gallery, toList(response));
//                     if (isStale()) return;
//                     setGalleryRows((previous) => mergeRowsByKey(previous, rows));
//                 } catch {
//                     galleryFailed.push(gallery.label);
//                 } finally {
//                     done += 1;
//                     if (!isStale())
//                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
//                 }
//             })
//         );

//         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
//         const dynamicRows = slugRows
//             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
//             .map((row) => {
//                 const center = row.entityType.slice("center~".length);
//                 return {
//                     key: `gal-${row.entityType}-${row.entityId}`,
//                     title: `Gallery item #${row.entityId}`,
//                     group: `${labelFromPath(center)} Gallery`,
//                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
//                     type: "Gallery page",
//                     status: "Published",
//                     updated: toDate(row.updatedAt),
//                     editHref: "/cms/custom-experience-center",
//                 };
//             });
//         if (dynamicRows.length && !isStale()) setGalleryRows((previous) => mergeRowsByKey(previous, dynamicRows));

//         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
//     }, [authConfig]);

//     useEffect(() => {
//         loadAll();
//     }, [loadAll]);

//     // ------------------------ derived rows (URL changes applied) ------------

//     const rules = useMemo(() => prepareRules(redirects), [redirects]);

//     const decorate = useCallback(
//         (row) => {
//             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
//             const currentUrl = resolveCurrentUrl(row.url, rules);
//             const ownKey = keyOf(row.url);
//             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
//             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
//         },
//         [rules]
//     );

//     const pageRows = useMemo(
//         () =>
//             mergeRowsByKey([], [...basePages, ...galleryRows])
//                 .map(decorate)
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [basePages, galleryRows, decorate]
//     );
//     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

//     const changeRows = useMemo(
//         () =>
//             redirects
//                 .filter((r) => isEnabled(r.is_url_rewrite))
//                 .map((r) => ({
//                     key: `chg-${r.id}`,
//                     id: r.id,
//                     oldUrl: r.old_url,
//                     newUrl: r.new_url,
//                     code: Number(r.status_code) === 302 ? 302 : 301,
//                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
//                     updated: toDate(r.updated_at || r.created_at),
//                     raw: r,
//                 }))
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [redirects]
//     );

//     // ------------------------------ UI effects ------------------------------

//     useEffect(() => {
//         const close = () => setRowMenu(null);
//         const onDown = (event) => {
//             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
//             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
//         };
//         window.addEventListener("scroll", close, true);
//         window.addEventListener("resize", close);
//         document.addEventListener("mousedown", onDown);
//         return () => {
//             window.removeEventListener("scroll", close, true);
//             window.removeEventListener("resize", close);
//             document.removeEventListener("mousedown", onDown);
//         };
//     }, []);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

//     useEffect(() => {
//         if (!modal) return undefined;
//         const onKey = (event) => {
//             if (event.key === "Escape" && !saving) setModal(null);
//         };
//         document.addEventListener("keydown", onKey);
//         return () => document.removeEventListener("keydown", onKey);
//     }, [modal, saving]);

//     const switchTab = (next) => {
//         setTab(next);
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setRowMenu(null);
//     };

//     // --------------------------- filtering / paging -------------------------

//     const writerOptions = useMemo(
//         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
//         [blogRows]
//     );
//     const galleryOptions = useMemo(
//         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
//         [galleryRows]
//     );

//     const filterRows = useCallback(
//         (rows, isBlogs) => {
//             const query = search.trim().toLowerCase();
//             let from = null;
//             let to = null;
//             if (datePreset === "custom") {
//                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
//                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
//             } else if (datePreset) {
//                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
//             }
//             return rows.filter((row) => {
//                 if (query) {
//                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
//                     if (!haystack.includes(query)) return false;
//                 }
//                 if (typeFilter) {
//                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
//                 }
//                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
//                 if (statusFilter && row.status !== statusFilter) return false;
//                 if (from || to) {
//                     if (!row.updated) return false;
//                     if (from && row.updated < from) return false;
//                     if (to && row.updated > to) return false;
//                 }
//                 return true;
//             });
//         },
//         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
//     );

//     const filteredChanges = useMemo(() => {
//         const query = search.trim().toLowerCase();
//         return changeRows.filter((row) => {
//             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
//             if (statusFilter && row.status !== statusFilter) return false;
//             return true;
//         });
//     }, [changeRows, search, statusFilter]);

//     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
//     const filtered = useMemo(() => {
//         if (tab === "changes") return filteredChanges;
//         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
//     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
//     const safePage = Math.min(currentPage, totalPages);
//     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

//     const pageNumbers = useMemo(() => {
//         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
//         const end = Math.min(totalPages, start + 4);
//         const list = [];
//         for (let n = start; n <= end; n += 1) list.push(n);
//         return list;
//     }, [safePage, totalPages]);

//     const stats = useMemo(() => {
//         const all = [...pageRows, ...blogRows];
//         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
//         return {
//             total: all.length,
//             published: all.filter((r) => r.status === "Published").length,
//             draft: all.filter((r) => r.status !== "Published").length,
//             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
//         };
//     }, [pageRows, blogRows]);

//     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
//     const clearFilters = () => {
//         setSearch("");
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setDatePreset("");
//         setDateFrom("");
//         setDateTo("");
//     };

//     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

//     // ------------------------------ row actions -----------------------------

//     const copyUrl = async (url) => {
//         setRowMenu(null);
//         try {
//             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
//             toast.success("URL copied.");
//         } catch {
//             toast.error("Could not copy the URL.");
//         }
//     };

//     const openMenu = (event, key) => {
//         const rect = event.currentTarget.getBoundingClientRect();
//         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
//     };

//     // ---------------------------- URL-change modal --------------------------

//     // Every modal opens through here so "Reset form" can restore what was loaded.
//     const openModal = (modalState, formState, check) => {
//         setModal({ ...modalState, initial: formState });
//         setForm(formState);
//         setCheckState(check);
//         setCheckText("");
//     };

//     const openChangeForRow = (row) => {
//         setRowMenu(null);
//         if (!row?.url) {
//             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
//             return;
//         }
//         if (row.mapping) {
//             // This URL already has a change: edit it instead of creating a second one.
//             // The old URL is always the page's ORIGINAL URL, so a later edit replaces the
//             // new URL of the same rule and never builds a chain (old -> new -> newer).
//             const r = row.mapping.raw;
//             openModal(
//                 { mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, currentUrl: row.currentUrl, original: { old_url: r.old_url, new_url: r.new_url } },
//                 {
//                     old_url: String(r.old_url || ""),
//                     new_url: String(r.new_url || ""),
//                     status_code: Number(r.status_code) === 302 ? 302 : 301,
//                     is_active: canPublish ? isEnabled(r.is_active) : false,
//                 },
//                 "available"
//             );
//             return;
//         }
//         openModal(
//             { mode: "create", title: row.title, lockedOld: true, mappingId: null, currentUrl: row.currentUrl || row.url, original: null },
//             // Old URL = the page's initial URL (never an already-redirected one); New URL starts as what is live now.
//             { ...emptyForm, old_url: row.url, new_url: row.currentUrl || row.url, is_active: canPublish },
//             "idle"
//         );
//     };

//     const openChangeManual = () => {
//         openModal(
//             { mode: "create", title: "", lockedOld: false, mappingId: null, original: null },
//             { ...emptyForm, is_active: canPublish },
//             "idle"
//         );
//     };

//     const openChangeEdit = (row) => {
//         const r = row.raw;
//         openModal(
//             { mode: "edit", title: "", lockedOld: true, lockedLabel: "Old URL", mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } },
//             {
//                 old_url: String(r.old_url || ""),
//                 new_url: String(r.new_url || ""),
//                 status_code: Number(r.status_code) === 302 ? 302 : 301,
//                 is_active: canPublish ? isEnabled(r.is_active) : false,
//             },
//             "available"
//         );
//     };

//     // Puts the form back to what it was when the window opened (does not touch saved data).
//     const resetForm = () => {
//         if (!modal?.initial) return;
//         setForm(modal.initial);
//         setCheckState(modal.mappingId ? "available" : "idle");
//         setCheckText("");
//     };

//     // Deletes the saved URL change: the page goes back to its original URL.
//     const resetToOriginalUrl = async () => {
//         if (!modal?.mappingId) return;
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         const message = modal.lockedOld
//             ? `Reset this page to its original URL?\n\nThe URL change is deleted. ${modal.original?.old_url || "The old URL"} serves the page again and ${modal.original?.new_url || "the new URL"} stops working.`
//             : "Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.";
//         if (!window.confirm(message)) return;
//         setSaving(true);
//         try {
//             await api.delete(`/redirects/${modal.mappingId}`, authConfig());
//             await fetchRedirects();
//             toast.success(modal.lockedOld ? "Page reset to its original URL." : "URL change deleted.");
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const onFormInput = (event) => {
//         const { name, value, checked, type } = event.target;
//         setForm((previous) => ({
//             ...previous,
//             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
//         }));
//     };

//     // Every URL already used on the website (all pages, blogs, centers, gallery pages and their original URLs).
//     const siteRegistry = useMemo(() => registryFromRows([...pageRows, ...blogRows]), [pageRows, blogRows]);

//     // Live duplicate / conflict check of the NEW URL against the whole website.
//     useEffect(() => {
//         if (!modal) return undefined;
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();
//         if (!oldUrl || !newUrl) {
//             setCheckState("idle");
//             setCheckText("");
//             return undefined;
//         }
//         if (oldUrl === newUrl || (modal.currentUrl && keyOf(newUrl) === keyOf(modal.currentUrl) && !modal.original)) {
//             setCheckState("same");
//             setCheckText("");
//             return undefined;
//         }
//         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
//             setCheckState("available");
//             setCheckText("");
//             return undefined;
//         }
//         setCheckState("checking");
//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             const result = await verifyNewUrl({
//                 api,
//                 headers: authConfig().headers,
//                 oldUrl,
//                 newUrl,
//                 excludeId: modal.mappingId || undefined,
//                 registry: siteRegistry,
//                 redirects,
//             });
//             if (cancelled) return;
//             setCheckState(result.status);
//             setCheckText(result.message);
//         }, 350);
//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [modal, form.old_url, form.new_url, authConfig, siteRegistry, redirects]);

//     const saveChange = async (event) => {
//         event.preventDefault();
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error("Enter both URLs as internal paths beginning with /.");
//         }
//         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
//         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

//         const unchanged =
//             modal?.original &&
//             oldUrl === modal.original.old_url.trim() &&
//             newUrl === modal.original.new_url.trim();
//         if (!unchanged) {
//             if (checkState === "taken") return toast.error(checkText || "This URL already exists on the website.");
//             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
//             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
//         }
//         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: Number(form.status_code),
//             is_active: canPublish ? form.is_active : false,
//             is_url_rewrite: true,
//         };

//         setSaving(true);
//         try {
//             if (!unchanged) {
//                 // Final check at the moment of saving, in case something changed since the live check.
//                 const fresh = await verifyNewUrl({
//                     api,
//                     headers: authConfig().headers,
//                     oldUrl,
//                     newUrl,
//                     excludeId: modal.mappingId || undefined,
//                     registry: siteRegistry,
//                     redirects,
//                 });
//                 if (fresh.status !== "available") {
//                     setCheckState(fresh.status);
//                     setCheckText(fresh.message);
//                     toast.error(fresh.message);
//                     return;
//                 }
//             }
//             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
//             if (modal.mappingId) {
//                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
//                 toast.success("URL change updated.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
//             }
//             await fetchRedirects();
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Unable to save this URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const deleteChange = async (row) => {
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
//         try {
//             await api.delete(`/redirects/${row.id}`, authConfig());
//             await fetchRedirects();
//             toast.success("URL change deleted.");
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         }
//     };

//     // ------------------------------ Excel export ----------------------------

//     const full = (url) => (url ? `${SITE_URL}${url}` : "");
//     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
//     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
//     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
//     const pageSheet = (rows) => [
//         PAGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
//     ];
//     const blogSheet = (rows) => [
//         BLOG_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
//     ];
//     const changeSheet = (rows) => [
//         CHANGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
//     ];
//     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
//     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
//     const changeWidths = [6, 50, 50, 14, 12, 14];

//     const exportExcel = (mode) => {
//         setExportOpen(false);
//         try {
//             const stamp = new Date().toISOString().slice(0, 10);
//             if (mode === "full") {
//                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
//                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
//                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
//                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
//                 ]);
//             } else if (tab === "blogs") {
//                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
//             } else if (tab === "changes") {
//                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
//             } else {
//                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
//             }
//             toast.success("Excel file downloaded.");
//         } catch (error) {
//             console.error("Excel export failed:", error);
//             toast.error("Could not create the Excel file.");
//         }
//     };

//     // ------------------------------- render ---------------------------------

//     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
//     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
//     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
//     const colSpan = 7;

//     const checkMessage = {
//         same: ["text-warning", "The new URL is the same as the current URL. Enter a different URL."],
//         checking: ["text-muted", "Checking the whole website…"],
//         available: ["text-success", checkText || "This URL is available."],
//         taken: ["text-danger fw-semibold", checkText || "This URL already exists on the website."],
//         error: ["text-danger", checkText || "Could not verify this URL. Check the path and try again."],
//     }[checkState];

//     return (
//         <AuthMainLayout>
//             <style>{`
//                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
//                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
//                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
//                 .au-stat b{display:block;font-size:20px}
//                 .au-stat span{color:#64748b;font-size:12px}
//                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
//                 .au-tab:hover{color:#ff914d}
//                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
//                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
//                 .au-tab.on i{background:#fff4ed;color:#ff914d}
//                 .au-tab-right{margin-left:auto}
//                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
//                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
//                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
//                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
//                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
//                 .au-table td{vertical-align:middle}
//                 .au-table tbody tr:hover td{background:#fffaf6}
//                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
//                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
//                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
//                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
//                 .au-table tr:hover .au-edit-url{opacity:1}
//                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
//                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
//                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
//                 .au-pill-custom{background:#fef3c7;color:#92400e}
//                 .au-pill-basic{background:#f1f5f9;color:#475569}
//                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
//                 .au-pill-gallery{background:#fce7f3;color:#be185d}
//                 .au-pill-site{background:#e0e7ff;color:#3730a3}
//                 .au-pill-gparent{background:#fef3c7;color:#92400e}
//                 .au-pill-pub{background:#dcfce7;color:#15803d}
//                 .au-pill-draft{background:#fef9c3;color:#a16207}
//                 .au-pill-other{background:#fee2e2;color:#b91c1c}
//                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
//                 .au-act{white-space:nowrap;text-align:right}
//                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
//                 .au-btn-edit:hover{background:#ff914d;color:#fff}
//                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
//                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
//                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
//                 .au-export{position:relative}
//                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
//                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
//                 .au-export-menu button:hover{background:#f1f5f9}
//                 .au-export-menu small{display:block;color:#64748b}
//                 .au-pg button{min-width:32px}
//                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
//                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
//                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
//                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
//                 .au-modal-body{padding:18px 22px}
//                 .au-modal-foot{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
//                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
//             `}</style>

//             <div className="container-fluid my-4 px-4 au-wrap">
//                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
//                     <div>
//                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
//                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
//                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
//                         </p>
//                     </div>
//                     <div className="d-flex gap-2">
//                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
//                             + Create Page
//                         </Link>
//                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
//                             + Write Blog
//                         </Link>
//                     </div>
//                 </div>

//                 <div className="au-card">
//                     <div className="au-stats">
//                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
//                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
//                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
//                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
//                     </div>

//                     <div className="au-tabs">
//                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
//                             Pages <i>{pageRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
//                             Blogs <i>{blogRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
//                             URL Changes (redirects) <i>{changeRows.length}</i>
//                         </button>
//                     </div>

//                     <div className="au-tool">
//                         <input
//                             type="text"
//                             className="form-control"
//                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
//                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
//                             value={search}
//                             onChange={(event) => setSearch(event.target.value)}
//                         />
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
//                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
//                                 {typeOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab === "pages" && typeFilter === "Gallery page" && (
//                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
//                                 <option value="">Gallery: All galleries</option>
//                                 {galleryOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
//                             <option value="">Status: All</option>
//                             {statusOptions.map((option) => (
//                                 <option key={option} value={option}>{option}</option>
//                             ))}
//                         </select>
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
//                                 {DATE_PRESETS.map((option) => (
//                                     <option key={option.value} value={option.value}>
//                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
//                                     </option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab !== "changes" && datePreset === "custom" && (
//                             <>
//                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
//                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
//                             </>
//                         )}
//                         <div className="ms-auto d-flex gap-2">
//                             {tab === "changes" && (
//                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
//                                     + Add URL change
//                                 </button>
//                             )}
//                             <div className="au-export" ref={exportRef}>
//                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
//                                     Export to Excel
//                                 </button>
//                                 {exportOpen && (
//                                     <div className="au-export-menu">
//                                         <button type="button" onClick={() => exportExcel("view")}>
//                                             Current view
//                                             <small>{filtered.length} {noun} with filters applied</small>
//                                         </button>
//                                         <button type="button" onClick={() => exportExcel("full")}>
//                                             Full list
//                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     <div className="au-chips">
//                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
//                         {hasFilters && (
//                             <>
//                                 {" "}
//                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
//                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
//                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
//                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
//                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
//                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
//                             </>
//                         )}
//                     </div>

//                     {tab === "pages" && galleryProgress.running && (
//                         <div className="au-load">
//                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
//                         </div>
//                     )}

//                     {loading ? (
//                         <div className="text-center py-5">
//                             <div className="spinner-border text-primary" role="status" />
//                         </div>
//                     ) : (
//                         <div className="table-responsive">
//                             {tab === "changes" ? (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Old URL</th>
//                                             <th>New URL</th>
//                                             <th>Type</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => (
//                                                 <tr key={row.key}>
//                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                     <td className="au-url">{row.oldUrl}</td>
//                                                     <td className="au-url">{row.newUrl}</td>
//                                                     <td>{row.code}</td>
//                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
//                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                     <td className="au-act">
//                                                         <a href={`${viewBase}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
//                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             ) : (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Title</th>
//                                             <th>URL</th>
//                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => {
//                                                 const statusClass =
//                                                     row.status === "Published"
//                                                         ? "au-pill-pub"
//                                                         : row.status === "Draft" || row.status === "Pending Approval"
//                                                             ? "au-pill-draft"
//                                                             : "au-pill-other";
//                                                 return (
//                                                     <tr key={row.key}>
//                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                         <td className="fw-semibold">
//                                                             {row.title}
//                                                             {row.group && <span className="au-group">{row.group}</span>}
//                                                         </td>
//                                                         <td className="au-url">
//                                                             {row.url ? (
//                                                                 <>
//                                                                     {row.changed && <span className="au-was">{row.url}</span>}
//                                                                     {row.currentUrl}
//                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
//                                                                         ✎ change
//                                                                     </button>
//                                                                 </>
//                                                             ) : (
//                                                                 <span className="text-muted">No URL slug set</span>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             {tab === "pages" ? (
//                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
//                                                             ) : (
//                                                                 row.writer || <span className="text-muted">-</span>
//                                                             )}
//                                                         </td>
//                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
//                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                         <td className="au-act">
//                                                             {row.url ? (
//                                                                 <a href={`${viewBase}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                             ) : (
//                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
//                                                             )}
//                                                             <Link href={editLink(row)} className="btn btn-sm au-btn-edit me-1">Edit</Link>
//                                                             <button
//                                                                 type="button"
//                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
//                                                                 aria-label="More actions"
//                                                                 data-au-more="true"
//                                                                 onClick={(event) => openMenu(event, row.key)}
//                                                             >
//                                                                 ⋯
//                                                             </button>
//                                                         </td>
//                                                     </tr>
//                                                 );
//                                             })
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     {tab === "pages" && galleryProgress.running
//                                                         ? "Still loading gallery pages…"
//                                                         : `No ${noun} match your search or filters.`}
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             )}
//                         </div>
//                     )}

//                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
//                         <span className="d-flex align-items-center gap-2">
//                             Rows per page:
//                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
//                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
//                             </select>
//                         </span>
//                         <span className="d-flex align-items-center gap-1 au-pg">
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
//                             {pageNumbers.map((n) => (
//                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
//                             ))}
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
//                         </span>
//                     </div>
//                 </div>
//             </div>

//             {rowMenu && menuRow && tab !== "changes" && (
//                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
//                     {menuRow.url && (
//                         <a href={`${viewBase}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
//                     )}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit content</Link>
//                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
//                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit SEO</Link>
//                 </div>
//             )}

//             {modal && (
//                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
//                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
//                         <div className="au-modal-head">
//                             <div>
//                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
//                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
//                             </div>
//                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
//                         </div>
//                         <div className="au-modal-body">
//                             <div className="mb-3">
//                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Old URL (original)" : "Old URL"}</label>
//                                 <input
//                                     type="text"
//                                     name="old_url"
//                                     className="form-control"
//                                     value={form.old_url}
//                                     onChange={onFormInput}
//                                     readOnly={modal.lockedOld}
//                                     style={modal.lockedOld ? { background: "#f3f4f6", cursor: "not-allowed" } : undefined}
//                                     title={modal.lockedOld ? "The old URL is always the page's initial URL and cannot be edited." : undefined}
//                                     placeholder="/old-page-url"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-2">
//                                 <label className="form-label fw-semibold">New URL</label>
//                                 <input
//                                     type="text"
//                                     name="new_url"
//                                     className={`form-control ${checkState === "taken" ? "is-invalid" : checkState === "available" && form.new_url.trim() && !(modal.original && form.new_url.trim() === modal.original.new_url.trim()) ? "is-valid" : ""}`}
//                                     value={form.new_url}
//                                     onChange={onFormInput}
//                                     placeholder="/new-page-url"
//                                     autoFocus
//                                     required
//                                 />
//                                 <div className="mt-1" style={{ minHeight: 18 }}>
//                                     {checkMessage && <div className={`small ${checkMessage[0]}`} role={checkState === "taken" ? "alert" : undefined}>{checkState === "taken" ? "⚠ " : checkState === "available" ? "✓ " : ""}{checkMessage[1]}</div>}
//                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
//                                 </div>
//                             </div>
//                             <div className="row g-3 mt-1">
//                                 <div className="col-sm-6">
//                                     <label className="form-label fw-semibold">Redirect type</label>
//                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
//                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
//                                         <option value={302}>302 – Temporary</option>
//                                     </select>
//                                 </div>
//                                 <div className="col-sm-6 d-flex align-items-end">
//                                     <div className="form-check form-switch mb-2">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             id="au-active"
//                                             name="is_active"
//                                             checked={canPublish ? form.is_active : false}
//                                             disabled={!canPublish}
//                                             onChange={onFormInput}
//                                         />
//                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="au-note mt-3">
//                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
//                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
//                             </div>
//                         </div>
//                         <div className="au-modal-foot">
//                             <div className="me-auto d-flex flex-wrap gap-2">
//                                 <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={resetForm}>Reset form</button>
//                                 {modal.mappingId && (
//                                     <button type="button" className="btn btn-outline-danger" disabled={saving} onClick={resetToOriginalUrl}>
//                                         {modal.lockedOld ? "Reset to original URL" : "Delete URL change"}
//                                     </button>
//                                 )}
//                             </div>
//                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
//                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
//                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             )}
//         </AuthMainLayout>
//     );
// };

// export default AllUrlsPage;




// // // "use client";

// // // import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// // // import Link from "next/link";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { cityUrlMap } from "@/utils/cityRoutes";
// // // import { downloadXlsx } from "@/utils/simpleXlsx";
// // // import {
// // //     getCmsAccess,
// // //     getDeletePermissionMessage,
// // //     getPublishWorkflowMessage,
// // // } from "@/utils/cmsAccess";

// // // // ---------------------------------------------------------------------------
// // // // All Pages & Blogs  (route: /cms/all-urls)
// // // //
// // // // One screen listing every public URL of hcinterior.in:
// // // //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// // // //   Blogs tab        -> every blog
// // // //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// // // //                       existing URL Changes screen uses, is_url_rewrite = true)
// // // //
// // // // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // // // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // // // ---------------------------------------------------------------------------

// // // const SITE_URL = "https://hcinterior.in";

// // // // Same sub-city route list as the public Services Detail page / URL Changes screen.
// // // const SUBCITY_PAGE_URLS = [
// // //     "/interior-designers-in-noida-sector-150",
// // //     "/interior-designers-in-noida-sector-137",
// // //     "/interior-designers-in-noida-sector-74",
// // //     "/interior-designers-in-noida-sector-75",
// // //     "/interior-designers-in-noida-sector-143",
// // //     "/interior-designers-in-noida-sector-104",
// // //     "/interior-designers-in-noida-sector-50",
// // //     "/interior-designers-in-noida-sector-93a",
// // //     "/interior-designers-in-noida-sector-128",
// // //     "/interior-designers-in-noida-sector-44",
// // //     "/interior-designers-in-gurgaon-golf-course-road",
// // //     "/interior-designers-in-gurgaon-dlf-phase-1",
// // //     "/interior-designers-in-gurgaon-dlf-phase-5",
// // //     "/interior-designers-in-gurgaon-sector-56",
// // //     "/interior-designers-in-gurgaon-sector-65",
// // //     "/interior-designers-in-gurgaon-sohna-road",
// // //     "/interior-designers-in-gurgaon-sector-54",
// // //     "/interior-designers-in-gurgaon-sector-57",
// // //     "/interior-designers-in-delhi-vasant-vihar",
// // //     "/interior-designers-in-dwarka",
// // //     "/interior-designers-in-delhi-south-extension",
// // //     "/interior-designers-in-delhi-greater-kailash",
// // //     "/interior-designers-in-delhi-defence-colony",
// // //     "/interior-designers-in-delhi-hauz-khas",
// // //     "/interior-designers-in-delhi-punjabi-bagh",
// // //     "/interior-designers-in-delhi-rohini",
// // //     "/interior-designers-in-delhi-janakpuri",
// // // ];

// // // // Fixed experience-center routes that exist as real folders in src/app.
// // // const STATIC_CENTERS = [
// // //     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
// // //     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
// // //     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
// // //     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
// // //     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
// // //     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// // // ];

// // // // Every gallery collection. `base` is the same list the website middleware and
// // // // /slug-edit use, so URLs built here match the live site.
// // // //   source.kind "pc"        -> GET /cms-parent-child/<type>
// // // //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// // // const GALLERY_SOURCES = [
// // //     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
// // //     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
// // //     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
// // //     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
// // //     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
// // //     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
// // //     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
// // //     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
// // //     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
// // //     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
// // //     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
// // //     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
// // //     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
// // //     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
// // //     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
// // //     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
// // //     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// // // ].map((g) => ({
// // //     ...g,
// // //     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
// // //     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// // // }));

// // // const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// // // const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// // // const DATE_PRESETS = [
// // //     { value: "", label: "Any time" },
// // //     { value: "7", label: "Last 7 days" },
// // //     { value: "30", label: "Last 30 days" },
// // //     { value: "90", label: "Last 90 days" },
// // //     { value: "custom", label: "Custom range" },
// // // ];
// // // const TYPE_BADGE = {
// // //     City: "au-pill-city",
// // //     "Sub-city": "au-pill-sub",
// // //     "Custom page": "au-pill-custom",
// // //     "Basic page": "au-pill-basic",
// // //     "Experience Center": "au-pill-exp",
// // //     "Gallery page": "au-pill-gallery",
// // // };

// // // // ------------------------------- helpers -----------------------------------

// // // const labelFromPath = (path) => {
// // //     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
// // //     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// // // };

// // // const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// // // const centerSlugify = (text = "") =>
// // //     String(text)
// // //         .toLowerCase()
// // //         .trim()
// // //         .replace(/[^a-z0-9\s-]/g, "")
// // //         .replace(/\s+/g, "-")
// // //         .replace(/-+/g, "-");

// // // const normalizeStatus = (value) => {
// // //     const raw = String(value ?? "").trim();
// // //     const lower = raw.toLowerCase();
// // //     if (!raw) return "Published";
// // //     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
// // //     if (["draft", "0", "false"].includes(lower)) return "Draft";
// // //     if (lower.includes("pending")) return "Pending Approval";
// // //     if (lower === "inactive") return "Inactive";
// // //     return raw;
// // // };

// // // const isEnabled = (value) => value === true || value === 1 || value === "1";

// // // const toDate = (value) => {
// // //     if (!value) return null;
// // //     const date = new Date(value);
// // //     return Number.isNaN(date.getTime()) ? null : date;
// // // };

// // // const formatDate = (date) =>
// // //     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// // // const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// // // const toList = (response) => {
// // //     const data = response?.data;
// // //     if (Array.isArray(data)) return data;
// // //     if (Array.isArray(data?.data)) return data.data;
// // //     return [];
// // // };

// // // const errMsg = (error, fallback) => {
// // //     const message = error?.response?.data?.message;
// // //     return Array.isArray(message) ? message.join(", ") : message || fallback;
// // // };

// // // // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// // // const parsePath = (value) => {
// // //     if (!value || typeof value !== "string") return null;
// // //     try {
// // //         const parsed = new URL(value.trim(), SITE_URL);
// // //         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
// // //         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
// // //     } catch {
// // //         return null;
// // //     }
// // // };

// // // const keyOf = (value) => {
// // //     const parsed = parsePath(value);
// // //     return parsed ? `${parsed.path}${parsed.search}` : "";
// // // };

// // // // Same alias semantics as the website middleware / URL Changes screen:
// // // //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// // // //   must match those query values exactly.
// // // const prepareRules = (redirects) =>
// // //     redirects
// // //         .filter((r) => isEnabled(r.is_url_rewrite))
// // //         .map((r) => ({
// // //             id: r.id,
// // //             active: isEnabled(r.is_active),
// // //             old: parsePath(r.old_url),
// // //             next: parsePath(r.new_url),
// // //             raw: r,
// // //         }))
// // //         .filter((r) => r.old && r.next);

// // // const resolveCurrentUrl = (url, rules) => {
// // //     let current = parsePath(url);
// // //     if (!current) return url;
// // //     const active = rules
// // //         .filter((r) => r.active)
// // //         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
// // //     const seen = new Set([`${current.path}${current.search}`]);

// // //     for (let hop = 0; hop < 10; hop += 1) {
// // //         const params = new URLSearchParams(current.search);
// // //         const match = active.find((r) => {
// // //             if (r.old.search) {
// // //                 if (current.path !== r.old.path) return false;
// // //                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
// // //                     if (params.get(k) !== v) return false;
// // //                 }
// // //                 return true;
// // //             }
// // //             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
// // //         });
// // //         if (!match) break;

// // //         let nextPath;
// // //         let nextSearch;
// // //         if (match.old.search) {
// // //             nextPath = match.next.path;
// // //             nextSearch = match.next.search;
// // //         } else {
// // //             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
// // //             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
// // //             const merged = new URLSearchParams(match.next.search);
// // //             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
// // //             const qs = merged.toString();
// // //             nextSearch = qs ? `?${qs}` : "";
// // //         }
// // //         const nextKey = `${nextPath}${nextSearch}`;
// // //         if (seen.has(nextKey)) break;
// // //         seen.add(nextKey);
// // //         current = { path: nextPath, search: nextSearch };
// // //     }
// // //     return `${current.path}${current.search}`;
// // // };

// // // // ------------------------------- component ---------------------------------

// // // const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// // // const AllUrlsPage = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish, canDelete } = getCmsAccess(user);

// // //     // raw data (original URLs, before any URL-change is applied)
// // //     const [basePages, setBasePages] = useState([]);
// // //     const [galleryRows, setGalleryRows] = useState([]);
// // //     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
// // //     const [redirects, setRedirects] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

// // //     // view state
// // //     const [tab, setTab] = useState("pages");
// // //     const [search, setSearch] = useState("");
// // //     const [typeFilter, setTypeFilter] = useState("");
// // //     const [galleryFilter, setGalleryFilter] = useState("");
// // //     const [statusFilter, setStatusFilter] = useState("");
// // //     const [datePreset, setDatePreset] = useState("");
// // //     const [dateFrom, setDateFrom] = useState("");
// // //     const [dateTo, setDateTo] = useState("");
// // //     const [perPage, setPerPage] = useState(25);
// // //     const [currentPage, setCurrentPage] = useState(1);
// // //     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
// // //     const [exportOpen, setExportOpen] = useState(false);
// // //     const exportRef = useRef(null);

// // //     // URL-change modal
// // //     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
// // //     const [form, setForm] = useState(emptyForm);
// // //     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
// // //     const [saving, setSaving] = useState(false);

// // //     const authConfig = useCallback(
// // //         (extra = {}) => {
// // //             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// // //             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
// // //         },
// // //         [authToken]
// // //     );

// // //     // ----------------------------- data loading -----------------------------

// // //     const fetchRedirects = useCallback(async () => {
// // //         try {
// // //             const response = await api.get("/redirects", authConfig());
// // //             setRedirects(toList(response));
// // //         } catch (error) {
// // //             toast.error(errMsg(error, "Could not load URL changes."));
// // //         }
// // //     }, [authConfig]);

// // //     const loadAll = useCallback(async () => {
// // //         setLoading(true);
// // //         const results = await Promise.allSettled([
// // //             api.get("/cms-pages/all", authConfig()), // 0
// // //             api.get("/cms-basic-pages/all", authConfig()), // 1
// // //             api.get("/cms-city", authConfig()), // 2
// // //             api.get("/cms-blog/all", authConfig()), // 3
// // //             api.get("/redirects", authConfig()), // 4
// // //             api.get("/cms-experience-center", authConfig()), // 5
// // //             api.get("/slug-edit", authConfig()), // 6
// // //         ]);
// // //         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
// // //         const failed = [];
// // //         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
// // //             (label, index) => {
// // //                 if (results[index].status === "rejected") failed.push(label);
// // //             }
// // //         );
// // //         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

// // //         const pages = [];
// // //         const seen = new Set();
// // //         const addPage = (row) => {
// // //             const dedupeKey = `${row.type}:${row.url}`;
// // //             if (row.url && seen.has(dedupeKey)) return;
// // //             if (row.url) seen.add(dedupeKey);
// // //             pages.push(row);
// // //         };

// // //         // Custom pages -> /<slug>   (/cms/pages)
// // //         at(0).forEach((item) => {
// // //             const slug = cleanSlug(item?.seo_content?.slug);
// // //             addPage({
// // //                 key: `custom-${item.id}`,
// // //                 title: item.title || labelFromPath(slug) || "Untitled",
// // //                 url: slug ? `/${slug}` : "",
// // //                 type: "Custom page",
// // //                 status: normalizeStatus(item.status),
// // //                 updated: toDate(item.updated_at || item.created_at),
// // //                 editHref: "/cms/pages",
// // //             });
// // //         });

// // //         // Basic pages -> /p/<slug>   (/cms/basic-pages)
// // //         at(1).forEach((item) => {
// // //             const slug = cleanSlug(item?.seo_content?.slug);
// // //             addPage({
// // //                 key: `basic-${item.id}`,
// // //                 title: item.title || labelFromPath(slug) || "Untitled",
// // //                 url: slug ? `/p/${slug}` : "",
// // //                 type: "Basic page",
// // //                 status: normalizeStatus(item.status),
// // //                 updated: toDate(item.updated_at || item.created_at),
// // //                 editHref: "/cms/basic-pages",
// // //             });
// // //         });

// // //         // City pages -> cityUrlMap   (/cms/city)
// // //         at(2).forEach((item) => {
// // //             const cityType = String(item?.city_type || "").trim();
// // //             if (!cityType) return;
// // //             const lower = cityType.toLowerCase();
// // //             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
// // //             addPage({
// // //                 key: `city-${item.id}`,
// // //                 title: item.main_title || labelFromPath(path),
// // //                 url: path,
// // //                 type: "City",
// // //                 status: "Published",
// // //                 updated: toDate(item.updated_at || item.created_at),
// // //                 editHref: "/cms/city",
// // //             });
// // //         });

// // //         // Sub-city pages (fixed route list)   (/cms/city)
// // //         SUBCITY_PAGE_URLS.forEach((path) => {
// // //             addPage({
// // //                 key: `sub-${path}`,
// // //                 title: labelFromPath(path),
// // //                 url: path,
// // //                 type: "Sub-city",
// // //                 status: "Published",
// // //                 updated: null,
// // //                 editHref: "/cms/city",
// // //             });
// // //         });

// // //         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
// // //         STATIC_CENTERS.forEach((center) => {
// // //             addPage({
// // //                 key: `exp-static-${center.url}`,
// // //                 title: center.title,
// // //                 url: center.url,
// // //                 type: "Experience Center",
// // //                 status: "Published",
// // //                 updated: null,
// // //                 editHref: center.editHref,
// // //             });
// // //         });
// // //         at(5).forEach((center) => {
// // //             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
// // //             if (!slug || slug === "experience-center-") return;
// // //             addPage({
// // //                 key: `exp-${center.id}`,
// // //                 title: center.title || labelFromPath(slug),
// // //                 url: `/${slug}`,
// // //                 type: "Experience Center",
// // //                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
// // //                 updated: toDate(center.updated_at || center.created_at),
// // //                 editHref: "/cms/custom-experience-center",
// // //             });
// // //         });

// // //         // Blogs -> /blog/<slug>   (/cms/blog)
// // //         const blogs = at(3).map((item) => {
// // //             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
// // //             return {
// // //                 key: `blog-${item.id}`,
// // //                 title: item.title || labelFromPath(slug) || "Untitled",
// // //                 url: slug ? `/blog/${slug}` : "",
// // //                 type: "Blog",
// // //                 writer: item.writer_name || "",
// // //                 status: normalizeStatus(item.status),
// // //                 updated: toDate(item.updated_at || item.created_at),
// // //                 editHref: "/cms/blog",
// // //             };
// // //         });

// // //         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
// // //         setBasePages(pages.sort(byUpdated));
// // //         setBlogRowsRaw(blogs.sort(byUpdated));
// // //         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
// // //         setLoading(false);

// // //         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
// // //         const slugRows = at(6);
// // //         const slugByItem = new Map();
// // //         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

// // //         setGalleryRows([]);
// // //         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
// // //         const galleryFailed = [];
// // //         let done = 0;

// // //         const buildGalleryRows = (gallery, items) =>
// // //             items
// // //                 .filter((item) => item?.id !== undefined && item?.id !== null)
// // //                 .map((item) => {
// // //                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
// // //                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
// // //                     const title =
// // //                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
// // //                     const inactive = item?.status === false || item?.status === 0;
// // //                     return {
// // //                         key: `gal-${gallery.entityType}-${item.id}`,
// // //                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
// // //                         group: gallery.label,
// // //                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
// // //                         type: "Gallery page",
// // //                         status: inactive ? "Inactive" : "Published",
// // //                         updated: toDate(slugRow?.updatedAt),
// // //                         editHref: gallery.editHref,
// // //                     };
// // //                 });

// // //         await Promise.all(
// // //             GALLERY_SOURCES.map(async (gallery) => {
// // //                 try {
// // //                     const url =
// // //                         gallery.source.kind === "portfolio"
// // //                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
// // //                             : `/cms-parent-child/${gallery.source.type}`;
// // //                     const response = await api.get(url, authConfig());
// // //                     const rows = buildGalleryRows(gallery, toList(response));
// // //                     setGalleryRows((previous) => [...previous, ...rows]);
// // //                 } catch {
// // //                     galleryFailed.push(gallery.label);
// // //                 } finally {
// // //                     done += 1;
// // //                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
// // //                 }
// // //             })
// // //         );

// // //         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
// // //         const dynamicRows = slugRows
// // //             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
// // //             .map((row) => {
// // //                 const center = row.entityType.slice("center~".length);
// // //                 return {
// // //                     key: `gal-${row.entityType}-${row.entityId}`,
// // //                     title: `Gallery item #${row.entityId}`,
// // //                     group: `${labelFromPath(center)} Gallery`,
// // //                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
// // //                     type: "Gallery page",
// // //                     status: "Published",
// // //                     updated: toDate(row.updatedAt),
// // //                     editHref: "/cms/custom-experience-center",
// // //                 };
// // //             });
// // //         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

// // //         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
// // //     }, [authConfig]);

// // //     useEffect(() => {
// // //         loadAll();
// // //     }, [loadAll]);

// // //     // ------------------------ derived rows (URL changes applied) ------------

// // //     const rules = useMemo(() => prepareRules(redirects), [redirects]);

// // //     const decorate = useCallback(
// // //         (row) => {
// // //             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
// // //             const currentUrl = resolveCurrentUrl(row.url, rules);
// // //             const ownKey = keyOf(row.url);
// // //             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
// // //             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
// // //         },
// // //         [rules]
// // //     );

// // //     const pageRows = useMemo(
// // //         () =>
// // //             [...basePages, ...galleryRows]
// // //                 .map(decorate)
// // //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// // //         [basePages, galleryRows, decorate]
// // //     );
// // //     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

// // //     const changeRows = useMemo(
// // //         () =>
// // //             redirects
// // //                 .filter((r) => isEnabled(r.is_url_rewrite))
// // //                 .map((r) => ({
// // //                     key: `chg-${r.id}`,
// // //                     id: r.id,
// // //                     oldUrl: r.old_url,
// // //                     newUrl: r.new_url,
// // //                     code: Number(r.status_code) === 302 ? 302 : 301,
// // //                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
// // //                     updated: toDate(r.updated_at || r.created_at),
// // //                     raw: r,
// // //                 }))
// // //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// // //         [redirects]
// // //     );

// // //     // ------------------------------ UI effects ------------------------------

// // //     useEffect(() => {
// // //         const close = () => setRowMenu(null);
// // //         const onDown = (event) => {
// // //             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
// // //             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
// // //         };
// // //         window.addEventListener("scroll", close, true);
// // //         window.addEventListener("resize", close);
// // //         document.addEventListener("mousedown", onDown);
// // //         return () => {
// // //             window.removeEventListener("scroll", close, true);
// // //             window.removeEventListener("resize", close);
// // //             document.removeEventListener("mousedown", onDown);
// // //         };
// // //     }, []);

// // //     useEffect(() => {
// // //         setCurrentPage(1);
// // //     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

// // //     useEffect(() => {
// // //         if (!modal) return undefined;
// // //         const onKey = (event) => {
// // //             if (event.key === "Escape" && !saving) setModal(null);
// // //         };
// // //         document.addEventListener("keydown", onKey);
// // //         return () => document.removeEventListener("keydown", onKey);
// // //     }, [modal, saving]);

// // //     const switchTab = (next) => {
// // //         setTab(next);
// // //         setTypeFilter("");
// // //         setGalleryFilter("");
// // //         setStatusFilter("");
// // //         setRowMenu(null);
// // //     };

// // //     // --------------------------- filtering / paging -------------------------

// // //     const writerOptions = useMemo(
// // //         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
// // //         [blogRows]
// // //     );
// // //     const galleryOptions = useMemo(
// // //         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
// // //         [galleryRows]
// // //     );

// // //     const filterRows = useCallback(
// // //         (rows, isBlogs) => {
// // //             const query = search.trim().toLowerCase();
// // //             let from = null;
// // //             let to = null;
// // //             if (datePreset === "custom") {
// // //                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
// // //                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
// // //             } else if (datePreset) {
// // //                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
// // //             }
// // //             return rows.filter((row) => {
// // //                 if (query) {
// // //                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
// // //                     if (!haystack.includes(query)) return false;
// // //                 }
// // //                 if (typeFilter) {
// // //                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
// // //                 }
// // //                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
// // //                 if (statusFilter && row.status !== statusFilter) return false;
// // //                 if (from || to) {
// // //                     if (!row.updated) return false;
// // //                     if (from && row.updated < from) return false;
// // //                     if (to && row.updated > to) return false;
// // //                 }
// // //                 return true;
// // //             });
// // //         },
// // //         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
// // //     );

// // //     const filteredChanges = useMemo(() => {
// // //         const query = search.trim().toLowerCase();
// // //         return changeRows.filter((row) => {
// // //             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
// // //             if (statusFilter && row.status !== statusFilter) return false;
// // //             return true;
// // //         });
// // //     }, [changeRows, search, statusFilter]);

// // //     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
// // //     const filtered = useMemo(() => {
// // //         if (tab === "changes") return filteredChanges;
// // //         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
// // //     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

// // //     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
// // //     const safePage = Math.min(currentPage, totalPages);
// // //     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

// // //     const pageNumbers = useMemo(() => {
// // //         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
// // //         const end = Math.min(totalPages, start + 4);
// // //         const list = [];
// // //         for (let n = start; n <= end; n += 1) list.push(n);
// // //         return list;
// // //     }, [safePage, totalPages]);

// // //     const stats = useMemo(() => {
// // //         const all = [...pageRows, ...blogRows];
// // //         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
// // //         return {
// // //             total: all.length,
// // //             published: all.filter((r) => r.status === "Published").length,
// // //             draft: all.filter((r) => r.status !== "Published").length,
// // //             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
// // //         };
// // //     }, [pageRows, blogRows]);

// // //     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
// // //     const clearFilters = () => {
// // //         setSearch("");
// // //         setTypeFilter("");
// // //         setGalleryFilter("");
// // //         setStatusFilter("");
// // //         setDatePreset("");
// // //         setDateFrom("");
// // //         setDateTo("");
// // //     };

// // //     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

// // //     // ------------------------------ row actions -----------------------------

// // //     const copyUrl = async (url) => {
// // //         setRowMenu(null);
// // //         try {
// // //             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
// // //             toast.success("URL copied.");
// // //         } catch {
// // //             toast.error("Could not copy the URL.");
// // //         }
// // //     };

// // //     const openMenu = (event, key) => {
// // //         const rect = event.currentTarget.getBoundingClientRect();
// // //         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
// // //     };

// // //     // ---------------------------- URL-change modal --------------------------

// // //     const openChangeForRow = (row) => {
// // //         setRowMenu(null);
// // //         if (!row?.url) {
// // //             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
// // //             return;
// // //         }
// // //         if (row.mapping) {
// // //             // This URL already has a change: edit it instead of creating a second one.
// // //             const r = row.mapping.raw;
// // //             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// // //             setForm({
// // //                 old_url: String(r.old_url || ""),
// // //                 new_url: String(r.new_url || ""),
// // //                 status_code: Number(r.status_code) === 302 ? 302 : 301,
// // //                 is_active: canPublish ? isEnabled(r.is_active) : false,
// // //             });
// // //             setCheckState("available");
// // //             return;
// // //         }
// // //         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
// // //         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
// // //         setCheckState("idle");
// // //     };

// // //     const openChangeManual = () => {
// // //         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
// // //         setForm({ ...emptyForm, is_active: canPublish });
// // //         setCheckState("idle");
// // //     };

// // //     const openChangeEdit = (row) => {
// // //         const r = row.raw;
// // //         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// // //         setForm({
// // //             old_url: String(r.old_url || ""),
// // //             new_url: String(r.new_url || ""),
// // //             status_code: Number(r.status_code) === 302 ? 302 : 301,
// // //             is_active: canPublish ? isEnabled(r.is_active) : false,
// // //         });
// // //         setCheckState("available");
// // //     };

// // //     const onFormInput = (event) => {
// // //         const { name, value, checked, type } = event.target;
// // //         setForm((previous) => ({
// // //             ...previous,
// // //             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
// // //         }));
// // //     };

// // //     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
// // //     useEffect(() => {
// // //         if (!modal) return undefined;
// // //         const oldUrl = form.old_url.trim();
// // //         const newUrl = form.new_url.trim();
// // //         if (!oldUrl || !newUrl || oldUrl === newUrl) {
// // //             setCheckState("idle");
// // //             return undefined;
// // //         }
// // //         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
// // //             setCheckState("available");
// // //             return undefined;
// // //         }
// // //         setCheckState("checking");
// // //         let cancelled = false;
// // //         const timer = setTimeout(async () => {
// // //             try {
// // //                 const params = { old_url: oldUrl, new_url: newUrl };
// // //                 if (modal.mappingId) params.excludeId = modal.mappingId;
// // //                 const response = await api.get("/redirects/check", { ...authConfig(), params });
// // //                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
// // //             } catch {
// // //                 if (!cancelled) setCheckState("error");
// // //             }
// // //         }, 350);
// // //         return () => {
// // //             cancelled = true;
// // //             clearTimeout(timer);
// // //         };
// // //     }, [modal, form.old_url, form.new_url, authConfig]);

// // //     const saveChange = async (event) => {
// // //         event.preventDefault();
// // //         const oldUrl = form.old_url.trim();
// // //         const newUrl = form.new_url.trim();

// // //         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
// // //             return toast.error("Enter both URLs as internal paths beginning with /.");
// // //         }
// // //         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
// // //         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

// // //         const unchanged =
// // //             modal?.original &&
// // //             oldUrl === modal.original.old_url.trim() &&
// // //             newUrl === modal.original.new_url.trim();
// // //         if (!unchanged) {
// // //             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
// // //             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
// // //             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
// // //         }
// // //         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

// // //         const payload = {
// // //             old_url: oldUrl,
// // //             new_url: newUrl,
// // //             status_code: Number(form.status_code),
// // //             is_active: canPublish ? form.is_active : false,
// // //             is_url_rewrite: true,
// // //         };

// // //         setSaving(true);
// // //         try {
// // //             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
// // //             if (modal.mappingId) {
// // //                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
// // //                 toast.success("URL change updated.");
// // //             } else {
// // //                 await api.post("/redirects", payload, authConfig());
// // //                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
// // //             }
// // //             await fetchRedirects();
// // //             setModal(null);
// // //         } catch (error) {
// // //             toast.error(errMsg(error, "Unable to save this URL change."));
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     const deleteChange = async (row) => {
// // //         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
// // //         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
// // //         try {
// // //             await api.delete(`/redirects/${row.id}`, authConfig());
// // //             await fetchRedirects();
// // //             toast.success("URL change deleted.");
// // //         } catch (error) {
// // //             toast.error(errMsg(error, "Failed to delete URL change."));
// // //         }
// // //     };

// // //     // ------------------------------ Excel export ----------------------------

// // //     const full = (url) => (url ? `${SITE_URL}${url}` : "");
// // //     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
// // //     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
// // //     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
// // //     const pageSheet = (rows) => [
// // //         PAGE_HEAD,
// // //         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
// // //     ];
// // //     const blogSheet = (rows) => [
// // //         BLOG_HEAD,
// // //         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
// // //     ];
// // //     const changeSheet = (rows) => [
// // //         CHANGE_HEAD,
// // //         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
// // //     ];
// // //     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
// // //     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
// // //     const changeWidths = [6, 50, 50, 14, 12, 14];

// // //     const exportExcel = (mode) => {
// // //         setExportOpen(false);
// // //         try {
// // //             const stamp = new Date().toISOString().slice(0, 10);
// // //             if (mode === "full") {
// // //                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
// // //                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
// // //                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
// // //                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
// // //                 ]);
// // //             } else if (tab === "blogs") {
// // //                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
// // //             } else if (tab === "changes") {
// // //                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
// // //             } else {
// // //                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
// // //             }
// // //             toast.success("Excel file downloaded.");
// // //         } catch (error) {
// // //             console.error("Excel export failed:", error);
// // //             toast.error("Could not create the Excel file.");
// // //         }
// // //     };

// // //     // ------------------------------- render ---------------------------------

// // //     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
// // //     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
// // //     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
// // //     const colSpan = 7;

// // //     const checkMessage = {
// // //         checking: ["text-muted", "Checking…"],
// // //         available: ["text-success", "This URL change is available."],
// // //         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
// // //         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
// // //     }[checkState];

// // //     return (
// // //         <AuthMainLayout>
// // //             <style>{`
// // //                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
// // //                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
// // //                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// // //                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
// // //                 .au-stat b{display:block;font-size:20px}
// // //                 .au-stat span{color:#64748b;font-size:12px}
// // //                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// // //                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
// // //                 .au-tab:hover{color:#ff914d}
// // //                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
// // //                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
// // //                 .au-tab.on i{background:#fff4ed;color:#ff914d}
// // //                 .au-tab-right{margin-left:auto}
// // //                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
// // //                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
// // //                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
// // //                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
// // //                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
// // //                 .au-table td{vertical-align:middle}
// // //                 .au-table tbody tr:hover td{background:#fffaf6}
// // //                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
// // //                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
// // //                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
// // //                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
// // //                 .au-table tr:hover .au-edit-url{opacity:1}
// // //                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
// // //                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
// // //                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
// // //                 .au-pill-custom{background:#fef3c7;color:#92400e}
// // //                 .au-pill-basic{background:#f1f5f9;color:#475569}
// // //                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
// // //                 .au-pill-gallery{background:#fce7f3;color:#be185d}
// // //                 .au-pill-pub{background:#dcfce7;color:#15803d}
// // //                 .au-pill-draft{background:#fef9c3;color:#a16207}
// // //                 .au-pill-other{background:#fee2e2;color:#b91c1c}
// // //                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
// // //                 .au-act{white-space:nowrap;text-align:right}
// // //                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
// // //                 .au-btn-edit:hover{background:#ff914d;color:#fff}
// // //                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
// // //                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
// // //                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
// // //                 .au-export{position:relative}
// // //                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
// // //                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
// // //                 .au-export-menu button:hover{background:#f1f5f9}
// // //                 .au-export-menu small{display:block;color:#64748b}
// // //                 .au-pg button{min-width:32px}
// // //                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
// // //                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
// // //                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
// // //                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
// // //                 .au-modal-body{padding:18px 22px}
// // //                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
// // //                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
// // //             `}</style>

// // //             <div className="container-fluid my-4 px-4 au-wrap">
// // //                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
// // //                     <div>
// // //                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
// // //                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
// // //                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
// // //                         </p>
// // //                     </div>
// // //                     <div className="d-flex gap-2">
// // //                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
// // //                             + Create Page
// // //                         </Link>
// // //                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
// // //                             + Write Blog
// // //                         </Link>
// // //                     </div>
// // //                 </div>

// // //                 <div className="au-card">
// // //                     <div className="au-stats">
// // //                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
// // //                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
// // //                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
// // //                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
// // //                     </div>

// // //                     <div className="au-tabs">
// // //                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
// // //                             Pages <i>{pageRows.length}</i>
// // //                         </button>
// // //                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
// // //                             Blogs <i>{blogRows.length}</i>
// // //                         </button>
// // //                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
// // //                             URL Changes (redirects) <i>{changeRows.length}</i>
// // //                         </button>
// // //                     </div>

// // //                     <div className="au-tool">
// // //                         <input
// // //                             type="text"
// // //                             className="form-control"
// // //                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
// // //                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
// // //                             value={search}
// // //                             onChange={(event) => setSearch(event.target.value)}
// // //                         />
// // //                         {tab !== "changes" && (
// // //                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
// // //                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
// // //                                 {typeOptions.map((option) => (
// // //                                     <option key={option} value={option}>{option}</option>
// // //                                 ))}
// // //                             </select>
// // //                         )}
// // //                         {tab === "pages" && typeFilter === "Gallery page" && (
// // //                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
// // //                                 <option value="">Gallery: All galleries</option>
// // //                                 {galleryOptions.map((option) => (
// // //                                     <option key={option} value={option}>{option}</option>
// // //                                 ))}
// // //                             </select>
// // //                         )}
// // //                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
// // //                             <option value="">Status: All</option>
// // //                             {statusOptions.map((option) => (
// // //                                 <option key={option} value={option}>{option}</option>
// // //                             ))}
// // //                         </select>
// // //                         {tab !== "changes" && (
// // //                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
// // //                                 {DATE_PRESETS.map((option) => (
// // //                                     <option key={option.value} value={option.value}>
// // //                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
// // //                                     </option>
// // //                                 ))}
// // //                             </select>
// // //                         )}
// // //                         {tab !== "changes" && datePreset === "custom" && (
// // //                             <>
// // //                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
// // //                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
// // //                             </>
// // //                         )}
// // //                         <div className="ms-auto d-flex gap-2">
// // //                             {tab === "changes" && (
// // //                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
// // //                                     + Add URL change
// // //                                 </button>
// // //                             )}
// // //                             <div className="au-export" ref={exportRef}>
// // //                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
// // //                                     Export to Excel
// // //                                 </button>
// // //                                 {exportOpen && (
// // //                                     <div className="au-export-menu">
// // //                                         <button type="button" onClick={() => exportExcel("view")}>
// // //                                             Current view
// // //                                             <small>{filtered.length} {noun} with filters applied</small>
// // //                                         </button>
// // //                                         <button type="button" onClick={() => exportExcel("full")}>
// // //                                             Full list
// // //                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
// // //                                         </button>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         </div>
// // //                     </div>

// // //                     <div className="au-chips">
// // //                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
// // //                         {hasFilters && (
// // //                             <>
// // //                                 {" "}
// // //                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
// // //                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
// // //                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
// // //                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
// // //                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
// // //                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
// // //                             </>
// // //                         )}
// // //                     </div>

// // //                     {tab === "pages" && galleryProgress.running && (
// // //                         <div className="au-load">
// // //                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
// // //                         </div>
// // //                     )}

// // //                     {loading ? (
// // //                         <div className="text-center py-5">
// // //                             <div className="spinner-border text-primary" role="status" />
// // //                         </div>
// // //                     ) : (
// // //                         <div className="table-responsive">
// // //                             {tab === "changes" ? (
// // //                                 <table className="table table-hover align-middle mb-0 au-table">
// // //                                     <thead>
// // //                                         <tr>
// // //                                             <th style={{ width: 48 }}>#</th>
// // //                                             <th>Old URL</th>
// // //                                             <th>New URL</th>
// // //                                             <th>Type</th>
// // //                                             <th>Status</th>
// // //                                             <th>Last updated</th>
// // //                                             <th className="text-end">Actions</th>
// // //                                         </tr>
// // //                                     </thead>
// // //                                     <tbody>
// // //                                         {visible.length > 0 ? (
// // //                                             visible.map((row, index) => (
// // //                                                 <tr key={row.key}>
// // //                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// // //                                                     <td className="au-url">{row.oldUrl}</td>
// // //                                                     <td className="au-url">{row.newUrl}</td>
// // //                                                     <td>{row.code}</td>
// // //                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
// // //                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
// // //                                                     <td className="au-act">
// // //                                                         <a href={`${SITE_URL}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// // //                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
// // //                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
// // //                                                     </td>
// // //                                                 </tr>
// // //                                             ))
// // //                                         ) : (
// // //                                             <tr>
// // //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// // //                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
// // //                                                 </td>
// // //                                             </tr>
// // //                                         )}
// // //                                     </tbody>
// // //                                 </table>
// // //                             ) : (
// // //                                 <table className="table table-hover align-middle mb-0 au-table">
// // //                                     <thead>
// // //                                         <tr>
// // //                                             <th style={{ width: 48 }}>#</th>
// // //                                             <th>Title</th>
// // //                                             <th>URL</th>
// // //                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
// // //                                             <th>Status</th>
// // //                                             <th>Last updated</th>
// // //                                             <th className="text-end">Actions</th>
// // //                                         </tr>
// // //                                     </thead>
// // //                                     <tbody>
// // //                                         {visible.length > 0 ? (
// // //                                             visible.map((row, index) => {
// // //                                                 const statusClass =
// // //                                                     row.status === "Published"
// // //                                                         ? "au-pill-pub"
// // //                                                         : row.status === "Draft" || row.status === "Pending Approval"
// // //                                                             ? "au-pill-draft"
// // //                                                             : "au-pill-other";
// // //                                                 return (
// // //                                                     <tr key={row.key}>
// // //                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// // //                                                         <td className="fw-semibold">
// // //                                                             {row.title}
// // //                                                             {row.group && <span className="au-group">{row.group}</span>}
// // //                                                         </td>
// // //                                                         <td className="au-url">
// // //                                                             {row.url ? (
// // //                                                                 <>
// // //                                                                     {row.changed && <span className="au-was">{row.url}</span>}
// // //                                                                     {row.currentUrl}
// // //                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
// // //                                                                         ✎ change
// // //                                                                     </button>
// // //                                                                 </>
// // //                                                             ) : (
// // //                                                                 <span className="text-muted">No URL slug set</span>
// // //                                                             )}
// // //                                                         </td>
// // //                                                         <td>
// // //                                                             {tab === "pages" ? (
// // //                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
// // //                                                             ) : (
// // //                                                                 row.writer || <span className="text-muted">-</span>
// // //                                                             )}
// // //                                                         </td>
// // //                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
// // //                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
// // //                                                         <td className="au-act">
// // //                                                             {row.url ? (
// // //                                                                 <a href={`${SITE_URL}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// // //                                                             ) : (
// // //                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
// // //                                                             )}
// // //                                                             <Link href={row.editHref} className="btn btn-sm au-btn-edit me-1">Edit</Link>
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
// // //                                                                 aria-label="More actions"
// // //                                                                 data-au-more="true"
// // //                                                                 onClick={(event) => openMenu(event, row.key)}
// // //                                                             >
// // //                                                                 ⋯
// // //                                                             </button>
// // //                                                         </td>
// // //                                                     </tr>
// // //                                                 );
// // //                                             })
// // //                                         ) : (
// // //                                             <tr>
// // //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// // //                                                     {tab === "pages" && galleryProgress.running
// // //                                                         ? "Still loading gallery pages…"
// // //                                                         : `No ${noun} match your search or filters.`}
// // //                                                 </td>
// // //                                             </tr>
// // //                                         )}
// // //                                     </tbody>
// // //                                 </table>
// // //                             )}
// // //                         </div>
// // //                     )}

// // //                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
// // //                         <span className="d-flex align-items-center gap-2">
// // //                             Rows per page:
// // //                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
// // //                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
// // //                             </select>
// // //                         </span>
// // //                         <span className="d-flex align-items-center gap-1 au-pg">
// // //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
// // //                             {pageNumbers.map((n) => (
// // //                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
// // //                             ))}
// // //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
// // //                         </span>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             {rowMenu && menuRow && tab !== "changes" && (
// // //                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
// // //                     {menuRow.url && (
// // //                         <a href={`${SITE_URL}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
// // //                     )}
// // //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit content</Link>
// // //                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
// // //                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
// // //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit SEO</Link>
// // //                 </div>
// // //             )}

// // //             {modal && (
// // //                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
// // //                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
// // //                         <div className="au-modal-head">
// // //                             <div>
// // //                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
// // //                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
// // //                             </div>
// // //                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
// // //                         </div>
// // //                         <div className="au-modal-body">
// // //                             <div className="mb-3">
// // //                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     name="old_url"
// // //                                     className="form-control"
// // //                                     value={form.old_url}
// // //                                     onChange={onFormInput}
// // //                                     readOnly={modal.lockedOld}
// // //                                     placeholder="/old-page-url"
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="mb-2">
// // //                                 <label className="form-label fw-semibold">New URL</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     name="new_url"
// // //                                     className="form-control"
// // //                                     value={form.new_url}
// // //                                     onChange={onFormInput}
// // //                                     placeholder="/new-page-url"
// // //                                     autoFocus
// // //                                     required
// // //                                 />
// // //                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
// // //                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
// // //                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
// // //                                 </div>
// // //                             </div>
// // //                             <div className="row g-3 mt-1">
// // //                                 <div className="col-sm-6">
// // //                                     <label className="form-label fw-semibold">Redirect type</label>
// // //                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
// // //                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
// // //                                         <option value={302}>302 – Temporary</option>
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="col-sm-6 d-flex align-items-end">
// // //                                     <div className="form-check form-switch mb-2">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             id="au-active"
// // //                                             name="is_active"
// // //                                             checked={canPublish ? form.is_active : false}
// // //                                             disabled={!canPublish}
// // //                                             onChange={onFormInput}
// // //                                         />
// // //                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
// // //                                     </div>
// // //                                 </div>
// // //                             </div>
// // //                             <div className="au-note mt-3">
// // //                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
// // //                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
// // //                             </div>
// // //                         </div>
// // //                         <div className="au-modal-foot">
// // //                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
// // //                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
// // //                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
// // //                             </button>
// // //                         </div>
// // //                     </form>
// // //                 </div>
// // //             )}
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default AllUrlsPage;




// // "use client";

// // import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// // import Link from "next/link";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { cityUrlMap } from "@/utils/cityRoutes";
// // import { downloadXlsx } from "@/utils/simpleXlsx";
// // import {
// //     getCmsAccess,
// //     getDeletePermissionMessage,
// //     getPublishWorkflowMessage,
// // } from "@/utils/cmsAccess";

// // // ---------------------------------------------------------------------------
// // // All Pages & Blogs  (route: /cms/all-urls)
// // //
// // // One screen listing every public URL of hcinterior.in:
// // //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// // //   Blogs tab        -> every blog
// // //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// // //                       existing URL Changes screen uses, is_url_rewrite = true)
// // //
// // // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // // ---------------------------------------------------------------------------

// // const SITE_URL = "https://hcinterior.in";

// // // Where "View" links open: localhost / LAN while developing, live site otherwise.
// // const LIVE_SITE_URL = "https://hcinterior.in";
// // const getViewBase = () => {
// //     if (typeof window === "undefined") return LIVE_SITE_URL;
// //     const host = window.location.hostname;
// //     const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
// //     return isLocal ? window.location.origin : LIVE_SITE_URL;
// // };

// // // "Edit" / "Edit content" / "Edit SEO" -> target CMS page + ?highlight=<title> (handled by SearchHighlighter)
// // const editLink = (row) => {
// //     const base = row?.editHref || "#";
// //     const sep = base.includes("?") ? "&" : "?";
// //     return `${base}${sep}highlight=${encodeURIComponent(row?.title || "")}`;
// // };

// // // Same sub-city route list as the public Services Detail page / URL Changes screen.
// // const SUBCITY_PAGE_URLS = [
// //     "/interior-designers-in-noida-sector-150",
// //     "/interior-designers-in-noida-sector-137",
// //     "/interior-designers-in-noida-sector-74",
// //     "/interior-designers-in-noida-sector-75",
// //     "/interior-designers-in-noida-sector-143",
// //     "/interior-designers-in-noida-sector-104",
// //     "/interior-designers-in-noida-sector-50",
// //     "/interior-designers-in-noida-sector-93a",
// //     "/interior-designers-in-noida-sector-128",
// //     "/interior-designers-in-noida-sector-44",
// //     "/interior-designers-in-gurgaon-golf-course-road",
// //     "/interior-designers-in-gurgaon-dlf-phase-1",
// //     "/interior-designers-in-gurgaon-dlf-phase-5",
// //     "/interior-designers-in-gurgaon-sector-56",
// //     "/interior-designers-in-gurgaon-sector-65",
// //     "/interior-designers-in-gurgaon-sohna-road",
// //     "/interior-designers-in-gurgaon-sector-54",
// //     "/interior-designers-in-gurgaon-sector-57",
// //     "/interior-designers-in-delhi-vasant-vihar",
// //     "/interior-designers-in-dwarka",
// //     "/interior-designers-in-delhi-south-extension",
// //     "/interior-designers-in-delhi-greater-kailash",
// //     "/interior-designers-in-delhi-defence-colony",
// //     "/interior-designers-in-delhi-hauz-khas",
// //     "/interior-designers-in-delhi-punjabi-bagh",
// //     "/interior-designers-in-delhi-rohini",
// //     "/interior-designers-in-delhi-janakpuri",
// // ];

// // // Fixed experience-center routes that exist as real folders in src/app.
// // const STATIC_CENTERS = [
// //     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
// //     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
// //     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
// //     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// // ];

// // // Every gallery collection. `base` is the same list the website middleware and
// // // /slug-edit use, so URLs built here match the live site.
// // //   source.kind "pc"        -> GET /cms-parent-child/<type>
// // //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// // const GALLERY_SOURCES = [
// //     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
// //     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
// //     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
// //     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
// //     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
// //     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
// //     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
// //     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
// //     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
// //     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
// //     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
// //     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
// //     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
// //     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
// //     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
// //     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
// //     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// // ].map((g) => ({
// //     ...g,
// //     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
// //     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// // }));

// // const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// // const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// // const DATE_PRESETS = [
// //     { value: "", label: "Any time" },
// //     { value: "7", label: "Last 7 days" },
// //     { value: "30", label: "Last 30 days" },
// //     { value: "90", label: "Last 90 days" },
// //     { value: "custom", label: "Custom range" },
// // ];
// // const TYPE_BADGE = {
// //     City: "au-pill-city",
// //     "Sub-city": "au-pill-sub",
// //     "Custom page": "au-pill-custom",
// //     "Basic page": "au-pill-basic",
// //     "Experience Center": "au-pill-exp",
// //     "Gallery page": "au-pill-gallery",
// // };

// // // ------------------------------- helpers -----------------------------------

// // const labelFromPath = (path) => {
// //     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
// //     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// // };

// // const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// // const centerSlugify = (text = "") =>
// //     String(text)
// //         .toLowerCase()
// //         .trim()
// //         .replace(/[^a-z0-9\s-]/g, "")
// //         .replace(/\s+/g, "-")
// //         .replace(/-+/g, "-");

// // const normalizeStatus = (value) => {
// //     const raw = String(value ?? "").trim();
// //     const lower = raw.toLowerCase();
// //     if (!raw) return "Published";
// //     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
// //     if (["draft", "0", "false"].includes(lower)) return "Draft";
// //     if (lower.includes("pending")) return "Pending Approval";
// //     if (lower === "inactive") return "Inactive";
// //     return raw;
// // };

// // const isEnabled = (value) => value === true || value === 1 || value === "1";

// // const toDate = (value) => {
// //     if (!value) return null;
// //     const date = new Date(value);
// //     return Number.isNaN(date.getTime()) ? null : date;
// // };

// // const formatDate = (date) =>
// //     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// // const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// // const toList = (response) => {
// //     const data = response?.data;
// //     if (Array.isArray(data)) return data;
// //     if (Array.isArray(data?.data)) return data.data;
// //     return [];
// // };

// // const errMsg = (error, fallback) => {
// //     const message = error?.response?.data?.message;
// //     return Array.isArray(message) ? message.join(", ") : message || fallback;
// // };

// // // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// // const parsePath = (value) => {
// //     if (!value || typeof value !== "string") return null;
// //     try {
// //         const parsed = new URL(value.trim(), SITE_URL);
// //         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
// //         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
// //     } catch {
// //         return null;
// //     }
// // };

// // const keyOf = (value) => {
// //     const parsed = parsePath(value);
// //     return parsed ? `${parsed.path}${parsed.search}` : "";
// // };

// // // Same alias semantics as the website middleware / URL Changes screen:
// // //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// // //   must match those query values exactly.
// // const prepareRules = (redirects) =>
// //     redirects
// //         .filter((r) => isEnabled(r.is_url_rewrite))
// //         .map((r) => ({
// //             id: r.id,
// //             active: isEnabled(r.is_active),
// //             old: parsePath(r.old_url),
// //             next: parsePath(r.new_url),
// //             raw: r,
// //         }))
// //         .filter((r) => r.old && r.next);

// // const resolveCurrentUrl = (url, rules) => {
// //     let current = parsePath(url);
// //     if (!current) return url;
// //     const active = rules
// //         .filter((r) => r.active)
// //         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
// //     const seen = new Set([`${current.path}${current.search}`]);

// //     for (let hop = 0; hop < 10; hop += 1) {
// //         const params = new URLSearchParams(current.search);
// //         const match = active.find((r) => {
// //             if (r.old.search) {
// //                 if (current.path !== r.old.path) return false;
// //                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
// //                     if (params.get(k) !== v) return false;
// //                 }
// //                 return true;
// //             }
// //             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
// //         });
// //         if (!match) break;

// //         let nextPath;
// //         let nextSearch;
// //         if (match.old.search) {
// //             nextPath = match.next.path;
// //             nextSearch = match.next.search;
// //         } else {
// //             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
// //             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
// //             const merged = new URLSearchParams(match.next.search);
// //             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
// //             const qs = merged.toString();
// //             nextSearch = qs ? `?${qs}` : "";
// //         }
// //         const nextKey = `${nextPath}${nextSearch}`;
// //         if (seen.has(nextKey)) break;
// //         seen.add(nextKey);
// //         current = { path: nextPath, search: nextSearch };
// //     }
// //     return `${current.path}${current.search}`;
// // };

// // // ------------------------------- component ---------------------------------

// // const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// // const AllUrlsPage = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete } = getCmsAccess(user);

// //     // raw data (original URLs, before any URL-change is applied)
// //     const [basePages, setBasePages] = useState([]);
// //     const [galleryRows, setGalleryRows] = useState([]);
// //     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
// //     const [redirects, setRedirects] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

// //     // view state
// //     const [tab, setTab] = useState("pages");
// //     const [search, setSearch] = useState("");
// //     const [typeFilter, setTypeFilter] = useState("");
// //     const [galleryFilter, setGalleryFilter] = useState("");
// //     const [statusFilter, setStatusFilter] = useState("");
// //     const [datePreset, setDatePreset] = useState("");
// //     const [dateFrom, setDateFrom] = useState("");
// //     const [dateTo, setDateTo] = useState("");
// //     const [perPage, setPerPage] = useState(25);
// //     const [currentPage, setCurrentPage] = useState(1);
// //     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
// //     const [viewBase, setViewBase] = useState(LIVE_SITE_URL);
// //     useEffect(() => { setViewBase(getViewBase()); }, []);
// //     const [exportOpen, setExportOpen] = useState(false);
// //     const exportRef = useRef(null);

// //     // URL-change modal
// //     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
// //     const [form, setForm] = useState(emptyForm);
// //     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
// //     const [saving, setSaving] = useState(false);

// //     const authConfig = useCallback(
// //         (extra = {}) => {
// //             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
// //         },
// //         [authToken]
// //     );

// //     // ----------------------------- data loading -----------------------------

// //     const fetchRedirects = useCallback(async () => {
// //         try {
// //             const response = await api.get("/redirects", authConfig());
// //             setRedirects(toList(response));
// //         } catch (error) {
// //             toast.error(errMsg(error, "Could not load URL changes."));
// //         }
// //     }, [authConfig]);

// //     const loadAll = useCallback(async () => {
// //         setLoading(true);
// //         const results = await Promise.allSettled([
// //             api.get("/cms-pages/all", authConfig()), // 0
// //             api.get("/cms-basic-pages/all", authConfig()), // 1
// //             api.get("/cms-city", authConfig()), // 2
// //             api.get("/cms-blog/all", authConfig()), // 3
// //             api.get("/redirects", authConfig()), // 4
// //             api.get("/cms-experience-center", authConfig()), // 5
// //             api.get("/slug-edit", authConfig()), // 6
// //         ]);
// //         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
// //         const failed = [];
// //         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
// //             (label, index) => {
// //                 if (results[index].status === "rejected") failed.push(label);
// //             }
// //         );
// //         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

// //         const pages = [];
// //         const seen = new Set();
// //         const addPage = (row) => {
// //             const dedupeKey = `${row.type}:${row.url}`;
// //             if (row.url && seen.has(dedupeKey)) return;
// //             if (row.url) seen.add(dedupeKey);
// //             pages.push(row);
// //         };

// //         // Custom pages -> /<slug>   (/cms/pages)
// //         at(0).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `custom-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/${slug}` : "",
// //                 type: "Custom page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/pages",
// //             });
// //         });

// //         // Basic pages -> /p/<slug>   (/cms/basic-pages)
// //         at(1).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `basic-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/p/${slug}` : "",
// //                 type: "Basic page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/basic-pages",
// //             });
// //         });

// //         // City pages -> cityUrlMap   (/cms/city)
// //         at(2).forEach((item) => {
// //             const cityType = String(item?.city_type || "").trim();
// //             if (!cityType) return;
// //             const lower = cityType.toLowerCase();
// //             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
// //             addPage({
// //                 key: `city-${item.id}`,
// //                 title: item.main_title || labelFromPath(path),
// //                 url: path,
// //                 type: "City",
// //                 status: "Published",
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Sub-city pages (fixed route list)   (/cms/city)
// //         SUBCITY_PAGE_URLS.forEach((path) => {
// //             addPage({
// //                 key: `sub-${path}`,
// //                 title: labelFromPath(path),
// //                 url: path,
// //                 type: "Sub-city",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
// //         STATIC_CENTERS.forEach((center) => {
// //             addPage({
// //                 key: `exp-static-${center.url}`,
// //                 title: center.title,
// //                 url: center.url,
// //                 type: "Experience Center",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: center.editHref,
// //             });
// //         });
// //         at(5).forEach((center) => {
// //             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
// //             if (!slug || slug === "experience-center-") return;
// //             addPage({
// //                 key: `exp-${center.id}`,
// //                 title: center.title || labelFromPath(slug),
// //                 url: `/${slug}`,
// //                 type: "Experience Center",
// //                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
// //                 updated: toDate(center.updated_at || center.created_at),
// //                 editHref: "/cms/custom-experience-center",
// //             });
// //         });

// //         // Blogs -> /blog/<slug>   (/cms/blog)
// //         const blogs = at(3).map((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
// //             return {
// //                 key: `blog-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/blog/${slug}` : "",
// //                 type: "Blog",
// //                 writer: item.writer_name || "",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/blog",
// //             };
// //         });

// //         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
// //         setBasePages(pages.sort(byUpdated));
// //         setBlogRowsRaw(blogs.sort(byUpdated));
// //         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
// //         setLoading(false);

// //         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
// //         const slugRows = at(6);
// //         const slugByItem = new Map();
// //         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

// //         setGalleryRows([]);
// //         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
// //         const galleryFailed = [];
// //         let done = 0;

// //         const buildGalleryRows = (gallery, items) =>
// //             items
// //                 .filter((item) => item?.id !== undefined && item?.id !== null)
// //                 .map((item) => {
// //                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
// //                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
// //                     const title =
// //                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
// //                     const inactive = item?.status === false || item?.status === 0;
// //                     return {
// //                         key: `gal-${gallery.entityType}-${item.id}`,
// //                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
// //                         group: gallery.label,
// //                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
// //                         type: "Gallery page",
// //                         status: inactive ? "Inactive" : "Published",
// //                         updated: toDate(slugRow?.updatedAt),
// //                         editHref: gallery.editHref,
// //                     };
// //                 });

// //         await Promise.all(
// //             GALLERY_SOURCES.map(async (gallery) => {
// //                 try {
// //                     const url =
// //                         gallery.source.kind === "portfolio"
// //                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
// //                             : `/cms-parent-child/${gallery.source.type}`;
// //                     const response = await api.get(url, authConfig());
// //                     const rows = buildGalleryRows(gallery, toList(response));
// //                     setGalleryRows((previous) => [...previous, ...rows]);
// //                 } catch {
// //                     galleryFailed.push(gallery.label);
// //                 } finally {
// //                     done += 1;
// //                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
// //                 }
// //             })
// //         );

// //         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
// //         const dynamicRows = slugRows
// //             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
// //             .map((row) => {
// //                 const center = row.entityType.slice("center~".length);
// //                 return {
// //                     key: `gal-${row.entityType}-${row.entityId}`,
// //                     title: `Gallery item #${row.entityId}`,
// //                     group: `${labelFromPath(center)} Gallery`,
// //                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
// //                     type: "Gallery page",
// //                     status: "Published",
// //                     updated: toDate(row.updatedAt),
// //                     editHref: "/cms/custom-experience-center",
// //                 };
// //             });
// //         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

// //         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
// //     }, [authConfig]);

// //     useEffect(() => {
// //         loadAll();
// //     }, [loadAll]);

// //     // ------------------------ derived rows (URL changes applied) ------------

// //     const rules = useMemo(() => prepareRules(redirects), [redirects]);

// //     const decorate = useCallback(
// //         (row) => {
// //             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
// //             const currentUrl = resolveCurrentUrl(row.url, rules);
// //             const ownKey = keyOf(row.url);
// //             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
// //             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
// //         },
// //         [rules]
// //     );

// //     const pageRows = useMemo(
// //         () =>
// //             [...basePages, ...galleryRows]
// //                 .map(decorate)
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [basePages, galleryRows, decorate]
// //     );
// //     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

// //     const changeRows = useMemo(
// //         () =>
// //             redirects
// //                 .filter((r) => isEnabled(r.is_url_rewrite))
// //                 .map((r) => ({
// //                     key: `chg-${r.id}`,
// //                     id: r.id,
// //                     oldUrl: r.old_url,
// //                     newUrl: r.new_url,
// //                     code: Number(r.status_code) === 302 ? 302 : 301,
// //                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
// //                     updated: toDate(r.updated_at || r.created_at),
// //                     raw: r,
// //                 }))
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [redirects]
// //     );

// //     // ------------------------------ UI effects ------------------------------

// //     useEffect(() => {
// //         const close = () => setRowMenu(null);
// //         const onDown = (event) => {
// //             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
// //             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
// //         };
// //         window.addEventListener("scroll", close, true);
// //         window.addEventListener("resize", close);
// //         document.addEventListener("mousedown", onDown);
// //         return () => {
// //             window.removeEventListener("scroll", close, true);
// //             window.removeEventListener("resize", close);
// //             document.removeEventListener("mousedown", onDown);
// //         };
// //     }, []);

// //     useEffect(() => {
// //         setCurrentPage(1);
// //     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const onKey = (event) => {
// //             if (event.key === "Escape" && !saving) setModal(null);
// //         };
// //         document.addEventListener("keydown", onKey);
// //         return () => document.removeEventListener("keydown", onKey);
// //     }, [modal, saving]);

// //     const switchTab = (next) => {
// //         setTab(next);
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setRowMenu(null);
// //     };

// //     // --------------------------- filtering / paging -------------------------

// //     const writerOptions = useMemo(
// //         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
// //         [blogRows]
// //     );
// //     const galleryOptions = useMemo(
// //         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
// //         [galleryRows]
// //     );

// //     const filterRows = useCallback(
// //         (rows, isBlogs) => {
// //             const query = search.trim().toLowerCase();
// //             let from = null;
// //             let to = null;
// //             if (datePreset === "custom") {
// //                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
// //                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
// //             } else if (datePreset) {
// //                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
// //             }
// //             return rows.filter((row) => {
// //                 if (query) {
// //                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
// //                     if (!haystack.includes(query)) return false;
// //                 }
// //                 if (typeFilter) {
// //                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
// //                 }
// //                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
// //                 if (statusFilter && row.status !== statusFilter) return false;
// //                 if (from || to) {
// //                     if (!row.updated) return false;
// //                     if (from && row.updated < from) return false;
// //                     if (to && row.updated > to) return false;
// //                 }
// //                 return true;
// //             });
// //         },
// //         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
// //     );

// //     const filteredChanges = useMemo(() => {
// //         const query = search.trim().toLowerCase();
// //         return changeRows.filter((row) => {
// //             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
// //             if (statusFilter && row.status !== statusFilter) return false;
// //             return true;
// //         });
// //     }, [changeRows, search, statusFilter]);

// //     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
// //     const filtered = useMemo(() => {
// //         if (tab === "changes") return filteredChanges;
// //         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
// //     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

// //     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
// //     const safePage = Math.min(currentPage, totalPages);
// //     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

// //     const pageNumbers = useMemo(() => {
// //         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
// //         const end = Math.min(totalPages, start + 4);
// //         const list = [];
// //         for (let n = start; n <= end; n += 1) list.push(n);
// //         return list;
// //     }, [safePage, totalPages]);

// //     const stats = useMemo(() => {
// //         const all = [...pageRows, ...blogRows];
// //         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
// //         return {
// //             total: all.length,
// //             published: all.filter((r) => r.status === "Published").length,
// //             draft: all.filter((r) => r.status !== "Published").length,
// //             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
// //         };
// //     }, [pageRows, blogRows]);

// //     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
// //     const clearFilters = () => {
// //         setSearch("");
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setDatePreset("");
// //         setDateFrom("");
// //         setDateTo("");
// //     };

// //     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

// //     // ------------------------------ row actions -----------------------------

// //     const copyUrl = async (url) => {
// //         setRowMenu(null);
// //         try {
// //             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
// //             toast.success("URL copied.");
// //         } catch {
// //             toast.error("Could not copy the URL.");
// //         }
// //     };

// //     const openMenu = (event, key) => {
// //         const rect = event.currentTarget.getBoundingClientRect();
// //         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
// //     };

// //     // ---------------------------- URL-change modal --------------------------

// //     const openChangeForRow = (row) => {
// //         setRowMenu(null);
// //         if (!row?.url) {
// //             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
// //             return;
// //         }
// //         if (row.mapping) {
// //             // This URL already has a change: edit it instead of creating a second one.
// //             const r = row.mapping.raw;
// //             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //             setForm({
// //                 old_url: String(r.old_url || ""),
// //                 new_url: String(r.new_url || ""),
// //                 status_code: Number(r.status_code) === 302 ? 302 : 301,
// //                 is_active: canPublish ? isEnabled(r.is_active) : false,
// //             });
// //             setCheckState("available");
// //             return;
// //         }
// //         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
// //         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeManual = () => {
// //         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
// //         setForm({ ...emptyForm, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeEdit = (row) => {
// //         const r = row.raw;
// //         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //         setForm({
// //             old_url: String(r.old_url || ""),
// //             new_url: String(r.new_url || ""),
// //             status_code: Number(r.status_code) === 302 ? 302 : 301,
// //             is_active: canPublish ? isEnabled(r.is_active) : false,
// //         });
// //         setCheckState("available");
// //     };

// //     const onFormInput = (event) => {
// //         const { name, value, checked, type } = event.target;
// //         setForm((previous) => ({
// //             ...previous,
// //             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
// //         }));
// //     };

// //     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();
// //         if (!oldUrl || !newUrl || oldUrl === newUrl) {
// //             setCheckState("idle");
// //             return undefined;
// //         }
// //         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
// //             setCheckState("available");
// //             return undefined;
// //         }
// //         setCheckState("checking");
// //         let cancelled = false;
// //         const timer = setTimeout(async () => {
// //             try {
// //                 const params = { old_url: oldUrl, new_url: newUrl };
// //                 if (modal.mappingId) params.excludeId = modal.mappingId;
// //                 const response = await api.get("/redirects/check", { ...authConfig(), params });
// //                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
// //             } catch {
// //                 if (!cancelled) setCheckState("error");
// //             }
// //         }, 350);
// //         return () => {
// //             cancelled = true;
// //             clearTimeout(timer);
// //         };
// //     }, [modal, form.old_url, form.new_url, authConfig]);

// //     const saveChange = async (event) => {
// //         event.preventDefault();
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();

// //         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
// //             return toast.error("Enter both URLs as internal paths beginning with /.");
// //         }
// //         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
// //         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

// //         const unchanged =
// //             modal?.original &&
// //             oldUrl === modal.original.old_url.trim() &&
// //             newUrl === modal.original.new_url.trim();
// //         if (!unchanged) {
// //             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
// //             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
// //             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
// //         }
// //         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

// //         const payload = {
// //             old_url: oldUrl,
// //             new_url: newUrl,
// //             status_code: Number(form.status_code),
// //             is_active: canPublish ? form.is_active : false,
// //             is_url_rewrite: true,
// //         };

// //         setSaving(true);
// //         try {
// //             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
// //             if (modal.mappingId) {
// //                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
// //                 toast.success("URL change updated.");
// //             } else {
// //                 await api.post("/redirects", payload, authConfig());
// //                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
// //             }
// //             await fetchRedirects();
// //             setModal(null);
// //         } catch (error) {
// //             toast.error(errMsg(error, "Unable to save this URL change."));
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const deleteChange = async (row) => {
// //         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
// //         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
// //         try {
// //             await api.delete(`/redirects/${row.id}`, authConfig());
// //             await fetchRedirects();
// //             toast.success("URL change deleted.");
// //         } catch (error) {
// //             toast.error(errMsg(error, "Failed to delete URL change."));
// //         }
// //     };

// //     // ------------------------------ Excel export ----------------------------

// //     const full = (url) => (url ? `${SITE_URL}${url}` : "");
// //     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
// //     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
// //     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
// //     const pageSheet = (rows) => [
// //         PAGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
// //     ];
// //     const blogSheet = (rows) => [
// //         BLOG_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
// //     ];
// //     const changeSheet = (rows) => [
// //         CHANGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
// //     ];
// //     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
// //     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
// //     const changeWidths = [6, 50, 50, 14, 12, 14];

// //     const exportExcel = (mode) => {
// //         setExportOpen(false);
// //         try {
// //             const stamp = new Date().toISOString().slice(0, 10);
// //             if (mode === "full") {
// //                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
// //                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
// //                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
// //                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
// //                 ]);
// //             } else if (tab === "blogs") {
// //                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
// //             } else if (tab === "changes") {
// //                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
// //             } else {
// //                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
// //             }
// //             toast.success("Excel file downloaded.");
// //         } catch (error) {
// //             console.error("Excel export failed:", error);
// //             toast.error("Could not create the Excel file.");
// //         }
// //     };

// //     // ------------------------------- render ---------------------------------

// //     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
// //     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
// //     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
// //     const colSpan = 7;

// //     const checkMessage = {
// //         checking: ["text-muted", "Checking…"],
// //         available: ["text-success", "This URL change is available."],
// //         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
// //         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
// //     }[checkState];

// //     return (
// //         <AuthMainLayout>
// //             <style>{`
// //                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
// //                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
// //                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
// //                 .au-stat b{display:block;font-size:20px}
// //                 .au-stat span{color:#64748b;font-size:12px}
// //                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
// //                 .au-tab:hover{color:#ff914d}
// //                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
// //                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
// //                 .au-tab.on i{background:#fff4ed;color:#ff914d}
// //                 .au-tab-right{margin-left:auto}
// //                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
// //                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
// //                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
// //                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
// //                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
// //                 .au-table td{vertical-align:middle}
// //                 .au-table tbody tr:hover td{background:#fffaf6}
// //                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
// //                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
// //                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
// //                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
// //                 .au-table tr:hover .au-edit-url{opacity:1}
// //                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
// //                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
// //                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
// //                 .au-pill-custom{background:#fef3c7;color:#92400e}
// //                 .au-pill-basic{background:#f1f5f9;color:#475569}
// //                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
// //                 .au-pill-gallery{background:#fce7f3;color:#be185d}
// //                 .au-pill-pub{background:#dcfce7;color:#15803d}
// //                 .au-pill-draft{background:#fef9c3;color:#a16207}
// //                 .au-pill-other{background:#fee2e2;color:#b91c1c}
// //                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
// //                 .au-act{white-space:nowrap;text-align:right}
// //                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
// //                 .au-btn-edit:hover{background:#ff914d;color:#fff}
// //                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
// //                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
// //                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
// //                 .au-export{position:relative}
// //                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
// //                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
// //                 .au-export-menu button:hover{background:#f1f5f9}
// //                 .au-export-menu small{display:block;color:#64748b}
// //                 .au-pg button{min-width:32px}
// //                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
// //                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
// //                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
// //                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
// //                 .au-modal-body{padding:18px 22px}
// //                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
// //                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
// //             `}</style>

// //             <div className="container-fluid my-4 px-4 au-wrap">
// //                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
// //                     <div>
// //                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
// //                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
// //                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
// //                         </p>
// //                     </div>
// //                     <div className="d-flex gap-2">
// //                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
// //                             + Create Page
// //                         </Link>
// //                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
// //                             + Write Blog
// //                         </Link>
// //                     </div>
// //                 </div>

// //                 <div className="au-card">
// //                     <div className="au-stats">
// //                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
// //                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
// //                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
// //                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
// //                     </div>

// //                     <div className="au-tabs">
// //                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
// //                             Pages <i>{pageRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
// //                             Blogs <i>{blogRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
// //                             URL Changes (redirects) <i>{changeRows.length}</i>
// //                         </button>
// //                     </div>

// //                     <div className="au-tool">
// //                         <input
// //                             type="text"
// //                             className="form-control"
// //                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
// //                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
// //                             value={search}
// //                             onChange={(event) => setSearch(event.target.value)}
// //                         />
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
// //                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
// //                                 {typeOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab === "pages" && typeFilter === "Gallery page" && (
// //                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
// //                                 <option value="">Gallery: All galleries</option>
// //                                 {galleryOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
// //                             <option value="">Status: All</option>
// //                             {statusOptions.map((option) => (
// //                                 <option key={option} value={option}>{option}</option>
// //                             ))}
// //                         </select>
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
// //                                 {DATE_PRESETS.map((option) => (
// //                                     <option key={option.value} value={option.value}>
// //                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
// //                                     </option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab !== "changes" && datePreset === "custom" && (
// //                             <>
// //                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
// //                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
// //                             </>
// //                         )}
// //                         <div className="ms-auto d-flex gap-2">
// //                             {tab === "changes" && (
// //                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
// //                                     + Add URL change
// //                                 </button>
// //                             )}
// //                             <div className="au-export" ref={exportRef}>
// //                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
// //                                     Export to Excel
// //                                 </button>
// //                                 {exportOpen && (
// //                                     <div className="au-export-menu">
// //                                         <button type="button" onClick={() => exportExcel("view")}>
// //                                             Current view
// //                                             <small>{filtered.length} {noun} with filters applied</small>
// //                                         </button>
// //                                         <button type="button" onClick={() => exportExcel("full")}>
// //                                             Full list
// //                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
// //                                         </button>
// //                                     </div>
// //                                 )}
// //                             </div>
// //                         </div>
// //                     </div>

// //                     <div className="au-chips">
// //                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
// //                         {hasFilters && (
// //                             <>
// //                                 {" "}
// //                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
// //                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
// //                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
// //                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
// //                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
// //                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
// //                             </>
// //                         )}
// //                     </div>

// //                     {tab === "pages" && galleryProgress.running && (
// //                         <div className="au-load">
// //                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
// //                         </div>
// //                     )}

// //                     {loading ? (
// //                         <div className="text-center py-5">
// //                             <div className="spinner-border text-primary" role="status" />
// //                         </div>
// //                     ) : (
// //                         <div className="table-responsive">
// //                             {tab === "changes" ? (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Old URL</th>
// //                                             <th>New URL</th>
// //                                             <th>Type</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => (
// //                                                 <tr key={row.key}>
// //                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                     <td className="au-url">{row.oldUrl}</td>
// //                                                     <td className="au-url">{row.newUrl}</td>
// //                                                     <td>{row.code}</td>
// //                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
// //                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                     <td className="au-act">
// //                                                         <a href={`${viewBase}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
// //                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
// //                                                     </td>
// //                                                 </tr>
// //                                             ))
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             ) : (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Title</th>
// //                                             <th>URL</th>
// //                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => {
// //                                                 const statusClass =
// //                                                     row.status === "Published"
// //                                                         ? "au-pill-pub"
// //                                                         : row.status === "Draft" || row.status === "Pending Approval"
// //                                                             ? "au-pill-draft"
// //                                                             : "au-pill-other";
// //                                                 return (
// //                                                     <tr key={row.key}>
// //                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                         <td className="fw-semibold">
// //                                                             {row.title}
// //                                                             {row.group && <span className="au-group">{row.group}</span>}
// //                                                         </td>
// //                                                         <td className="au-url">
// //                                                             {row.url ? (
// //                                                                 <>
// //                                                                     {row.changed && <span className="au-was">{row.url}</span>}
// //                                                                     {row.currentUrl}
// //                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
// //                                                                         ✎ change
// //                                                                     </button>
// //                                                                 </>
// //                                                             ) : (
// //                                                                 <span className="text-muted">No URL slug set</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td>
// //                                                             {tab === "pages" ? (
// //                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
// //                                                             ) : (
// //                                                                 row.writer || <span className="text-muted">-</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
// //                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                         <td className="au-act">
// //                                                             {row.url ? (
// //                                                                 <a href={`${viewBase}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                             ) : (
// //                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
// //                                                             )}
// //                                                             <Link href={editLink(row)} className="btn btn-sm au-btn-edit me-1">Edit</Link>
// //                                                             <button
// //                                                                 type="button"
// //                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
// //                                                                 aria-label="More actions"
// //                                                                 data-au-more="true"
// //                                                                 onClick={(event) => openMenu(event, row.key)}
// //                                                             >
// //                                                                 ⋯
// //                                                             </button>
// //                                                         </td>
// //                                                     </tr>
// //                                                 );
// //                                             })
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     {tab === "pages" && galleryProgress.running
// //                                                         ? "Still loading gallery pages…"
// //                                                         : `No ${noun} match your search or filters.`}
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             )}
// //                         </div>
// //                     )}

// //                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
// //                         <span className="d-flex align-items-center gap-2">
// //                             Rows per page:
// //                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
// //                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
// //                             </select>
// //                         </span>
// //                         <span className="d-flex align-items-center gap-1 au-pg">
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
// //                             {pageNumbers.map((n) => (
// //                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
// //                             ))}
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
// //                         </span>
// //                     </div>
// //                 </div>
// //             </div>

// //             {rowMenu && menuRow && tab !== "changes" && (
// //                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
// //                     {menuRow.url && (
// //                         <a href={`${viewBase}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
// //                     )}
// //                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit content</Link>
// //                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
// //                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
// //                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit SEO</Link>
// //                 </div>
// //             )}

// //             {modal && (
// //                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
// //                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
// //                         <div className="au-modal-head">
// //                             <div>
// //                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
// //                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
// //                             </div>
// //                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
// //                         </div>
// //                         <div className="au-modal-body">
// //                             <div className="mb-3">
// //                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
// //                                 <input
// //                                     type="text"
// //                                     name="old_url"
// //                                     className="form-control"
// //                                     value={form.old_url}
// //                                     onChange={onFormInput}
// //                                     readOnly={modal.lockedOld}
// //                                     placeholder="/old-page-url"
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="mb-2">
// //                                 <label className="form-label fw-semibold">New URL</label>
// //                                 <input
// //                                     type="text"
// //                                     name="new_url"
// //                                     className="form-control"
// //                                     value={form.new_url}
// //                                     onChange={onFormInput}
// //                                     placeholder="/new-page-url"
// //                                     autoFocus
// //                                     required
// //                                 />
// //                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
// //                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
// //                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
// //                                 </div>
// //                             </div>
// //                             <div className="row g-3 mt-1">
// //                                 <div className="col-sm-6">
// //                                     <label className="form-label fw-semibold">Redirect type</label>
// //                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
// //                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
// //                                         <option value={302}>302 – Temporary</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="col-sm-6 d-flex align-items-end">
// //                                     <div className="form-check form-switch mb-2">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             id="au-active"
// //                                             name="is_active"
// //                                             checked={canPublish ? form.is_active : false}
// //                                             disabled={!canPublish}
// //                                             onChange={onFormInput}
// //                                         />
// //                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                             <div className="au-note mt-3">
// //                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
// //                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
// //                             </div>
// //                         </div>
// //                         <div className="au-modal-foot">
// //                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
// //                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
// //                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>
// //             )}
// //         </AuthMainLayout>
// //     );
// // };

// // export default AllUrlsPage;




// // "use client";

// // import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// // import Link from "next/link";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { cityUrlMap } from "@/utils/cityRoutes";
// // import { downloadXlsx } from "@/utils/simpleXlsx";
// // import {
// //     getCmsAccess,
// //     getDeletePermissionMessage,
// //     getPublishWorkflowMessage,
// // } from "@/utils/cmsAccess";

// // // ---------------------------------------------------------------------------
// // // All Pages & Blogs  (route: /cms/all-urls)
// // //
// // // One screen listing every public URL of hcinterior.in:
// // //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// // //   Blogs tab        -> every blog
// // //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// // //                       existing URL Changes screen uses, is_url_rewrite = true)
// // //
// // // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // // ---------------------------------------------------------------------------

// // const SITE_URL = "https://hcinterior.in";

// // // Same sub-city route list as the public Services Detail page / URL Changes screen.
// // const SUBCITY_PAGE_URLS = [
// //     "/interior-designers-in-noida-sector-150",
// //     "/interior-designers-in-noida-sector-137",
// //     "/interior-designers-in-noida-sector-74",
// //     "/interior-designers-in-noida-sector-75",
// //     "/interior-designers-in-noida-sector-143",
// //     "/interior-designers-in-noida-sector-104",
// //     "/interior-designers-in-noida-sector-50",
// //     "/interior-designers-in-noida-sector-93a",
// //     "/interior-designers-in-noida-sector-128",
// //     "/interior-designers-in-noida-sector-44",
// //     "/interior-designers-in-gurgaon-golf-course-road",
// //     "/interior-designers-in-gurgaon-dlf-phase-1",
// //     "/interior-designers-in-gurgaon-dlf-phase-5",
// //     "/interior-designers-in-gurgaon-sector-56",
// //     "/interior-designers-in-gurgaon-sector-65",
// //     "/interior-designers-in-gurgaon-sohna-road",
// //     "/interior-designers-in-gurgaon-sector-54",
// //     "/interior-designers-in-gurgaon-sector-57",
// //     "/interior-designers-in-delhi-vasant-vihar",
// //     "/interior-designers-in-dwarka",
// //     "/interior-designers-in-delhi-south-extension",
// //     "/interior-designers-in-delhi-greater-kailash",
// //     "/interior-designers-in-delhi-defence-colony",
// //     "/interior-designers-in-delhi-hauz-khas",
// //     "/interior-designers-in-delhi-punjabi-bagh",
// //     "/interior-designers-in-delhi-rohini",
// //     "/interior-designers-in-delhi-janakpuri",
// // ];

// // // Fixed experience-center routes that exist as real folders in src/app.
// // const STATIC_CENTERS = [
// //     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
// //     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
// //     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
// //     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// // ];

// // // Every gallery collection. `base` is the same list the website middleware and
// // // /slug-edit use, so URLs built here match the live site.
// // //   source.kind "pc"        -> GET /cms-parent-child/<type>
// // //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// // const GALLERY_SOURCES = [
// //     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
// //     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
// //     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
// //     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
// //     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
// //     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
// //     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
// //     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
// //     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
// //     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
// //     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
// //     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
// //     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
// //     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
// //     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
// //     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
// //     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// // ].map((g) => ({
// //     ...g,
// //     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
// //     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// // }));

// // const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// // const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// // const DATE_PRESETS = [
// //     { value: "", label: "Any time" },
// //     { value: "7", label: "Last 7 days" },
// //     { value: "30", label: "Last 30 days" },
// //     { value: "90", label: "Last 90 days" },
// //     { value: "custom", label: "Custom range" },
// // ];
// // const TYPE_BADGE = {
// //     City: "au-pill-city",
// //     "Sub-city": "au-pill-sub",
// //     "Custom page": "au-pill-custom",
// //     "Basic page": "au-pill-basic",
// //     "Experience Center": "au-pill-exp",
// //     "Gallery page": "au-pill-gallery",
// // };

// // // ------------------------------- helpers -----------------------------------

// // const labelFromPath = (path) => {
// //     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
// //     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// // };

// // const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// // const centerSlugify = (text = "") =>
// //     String(text)
// //         .toLowerCase()
// //         .trim()
// //         .replace(/[^a-z0-9\s-]/g, "")
// //         .replace(/\s+/g, "-")
// //         .replace(/-+/g, "-");

// // const normalizeStatus = (value) => {
// //     const raw = String(value ?? "").trim();
// //     const lower = raw.toLowerCase();
// //     if (!raw) return "Published";
// //     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
// //     if (["draft", "0", "false"].includes(lower)) return "Draft";
// //     if (lower.includes("pending")) return "Pending Approval";
// //     if (lower === "inactive") return "Inactive";
// //     return raw;
// // };

// // const isEnabled = (value) => value === true || value === 1 || value === "1";

// // const toDate = (value) => {
// //     if (!value) return null;
// //     const date = new Date(value);
// //     return Number.isNaN(date.getTime()) ? null : date;
// // };

// // const formatDate = (date) =>
// //     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// // const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// // const toList = (response) => {
// //     const data = response?.data;
// //     if (Array.isArray(data)) return data;
// //     if (Array.isArray(data?.data)) return data.data;
// //     return [];
// // };

// // const errMsg = (error, fallback) => {
// //     const message = error?.response?.data?.message;
// //     return Array.isArray(message) ? message.join(", ") : message || fallback;
// // };

// // // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// // const parsePath = (value) => {
// //     if (!value || typeof value !== "string") return null;
// //     try {
// //         const parsed = new URL(value.trim(), SITE_URL);
// //         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
// //         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
// //     } catch {
// //         return null;
// //     }
// // };

// // const keyOf = (value) => {
// //     const parsed = parsePath(value);
// //     return parsed ? `${parsed.path}${parsed.search}` : "";
// // };

// // // Same alias semantics as the website middleware / URL Changes screen:
// // //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// // //   must match those query values exactly.
// // const prepareRules = (redirects) =>
// //     redirects
// //         .filter((r) => isEnabled(r.is_url_rewrite))
// //         .map((r) => ({
// //             id: r.id,
// //             active: isEnabled(r.is_active),
// //             old: parsePath(r.old_url),
// //             next: parsePath(r.new_url),
// //             raw: r,
// //         }))
// //         .filter((r) => r.old && r.next);

// // const resolveCurrentUrl = (url, rules) => {
// //     let current = parsePath(url);
// //     if (!current) return url;
// //     const active = rules
// //         .filter((r) => r.active)
// //         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
// //     const seen = new Set([`${current.path}${current.search}`]);

// //     for (let hop = 0; hop < 10; hop += 1) {
// //         const params = new URLSearchParams(current.search);
// //         const match = active.find((r) => {
// //             if (r.old.search) {
// //                 if (current.path !== r.old.path) return false;
// //                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
// //                     if (params.get(k) !== v) return false;
// //                 }
// //                 return true;
// //             }
// //             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
// //         });
// //         if (!match) break;

// //         let nextPath;
// //         let nextSearch;
// //         if (match.old.search) {
// //             nextPath = match.next.path;
// //             nextSearch = match.next.search;
// //         } else {
// //             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
// //             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
// //             const merged = new URLSearchParams(match.next.search);
// //             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
// //             const qs = merged.toString();
// //             nextSearch = qs ? `?${qs}` : "";
// //         }
// //         const nextKey = `${nextPath}${nextSearch}`;
// //         if (seen.has(nextKey)) break;
// //         seen.add(nextKey);
// //         current = { path: nextPath, search: nextSearch };
// //     }
// //     return `${current.path}${current.search}`;
// // };

// // // ------------------------------- component ---------------------------------

// // const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// // const AllUrlsPage = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete } = getCmsAccess(user);

// //     // raw data (original URLs, before any URL-change is applied)
// //     const [basePages, setBasePages] = useState([]);
// //     const [galleryRows, setGalleryRows] = useState([]);
// //     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
// //     const [redirects, setRedirects] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

// //     // view state
// //     const [tab, setTab] = useState("pages");
// //     const [search, setSearch] = useState("");
// //     const [typeFilter, setTypeFilter] = useState("");
// //     const [galleryFilter, setGalleryFilter] = useState("");
// //     const [statusFilter, setStatusFilter] = useState("");
// //     const [datePreset, setDatePreset] = useState("");
// //     const [dateFrom, setDateFrom] = useState("");
// //     const [dateTo, setDateTo] = useState("");
// //     const [perPage, setPerPage] = useState(25);
// //     const [currentPage, setCurrentPage] = useState(1);
// //     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
// //     const [exportOpen, setExportOpen] = useState(false);
// //     const exportRef = useRef(null);

// //     // URL-change modal
// //     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
// //     const [form, setForm] = useState(emptyForm);
// //     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
// //     const [saving, setSaving] = useState(false);

// //     const authConfig = useCallback(
// //         (extra = {}) => {
// //             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
// //         },
// //         [authToken]
// //     );

// //     // ----------------------------- data loading -----------------------------

// //     const fetchRedirects = useCallback(async () => {
// //         try {
// //             const response = await api.get("/redirects", authConfig());
// //             setRedirects(toList(response));
// //         } catch (error) {
// //             toast.error(errMsg(error, "Could not load URL changes."));
// //         }
// //     }, [authConfig]);

// //     const loadAll = useCallback(async () => {
// //         setLoading(true);
// //         const results = await Promise.allSettled([
// //             api.get("/cms-pages/all", authConfig()), // 0
// //             api.get("/cms-basic-pages/all", authConfig()), // 1
// //             api.get("/cms-city", authConfig()), // 2
// //             api.get("/cms-blog/all", authConfig()), // 3
// //             api.get("/redirects", authConfig()), // 4
// //             api.get("/cms-experience-center", authConfig()), // 5
// //             api.get("/slug-edit", authConfig()), // 6
// //         ]);
// //         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
// //         const failed = [];
// //         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
// //             (label, index) => {
// //                 if (results[index].status === "rejected") failed.push(label);
// //             }
// //         );
// //         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

// //         const pages = [];
// //         const seen = new Set();
// //         const addPage = (row) => {
// //             const dedupeKey = `${row.type}:${row.url}`;
// //             if (row.url && seen.has(dedupeKey)) return;
// //             if (row.url) seen.add(dedupeKey);
// //             pages.push(row);
// //         };

// //         // Custom pages -> /<slug>   (/cms/pages)
// //         at(0).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `custom-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/${slug}` : "",
// //                 type: "Custom page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/pages",
// //             });
// //         });

// //         // Basic pages -> /p/<slug>   (/cms/basic-pages)
// //         at(1).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `basic-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/p/${slug}` : "",
// //                 type: "Basic page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/basic-pages",
// //             });
// //         });

// //         // City pages -> cityUrlMap   (/cms/city)
// //         at(2).forEach((item) => {
// //             const cityType = String(item?.city_type || "").trim();
// //             if (!cityType) return;
// //             const lower = cityType.toLowerCase();
// //             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
// //             addPage({
// //                 key: `city-${item.id}`,
// //                 title: item.main_title || labelFromPath(path),
// //                 url: path,
// //                 type: "City",
// //                 status: "Published",
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Sub-city pages (fixed route list)   (/cms/city)
// //         SUBCITY_PAGE_URLS.forEach((path) => {
// //             addPage({
// //                 key: `sub-${path}`,
// //                 title: labelFromPath(path),
// //                 url: path,
// //                 type: "Sub-city",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
// //         STATIC_CENTERS.forEach((center) => {
// //             addPage({
// //                 key: `exp-static-${center.url}`,
// //                 title: center.title,
// //                 url: center.url,
// //                 type: "Experience Center",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: center.editHref,
// //             });
// //         });
// //         at(5).forEach((center) => {
// //             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
// //             if (!slug || slug === "experience-center-") return;
// //             addPage({
// //                 key: `exp-${center.id}`,
// //                 title: center.title || labelFromPath(slug),
// //                 url: `/${slug}`,
// //                 type: "Experience Center",
// //                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
// //                 updated: toDate(center.updated_at || center.created_at),
// //                 editHref: "/cms/custom-experience-center",
// //             });
// //         });

// //         // Blogs -> /blog/<slug>   (/cms/blog)
// //         const blogs = at(3).map((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
// //             return {
// //                 key: `blog-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/blog/${slug}` : "",
// //                 type: "Blog",
// //                 writer: item.writer_name || "",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/blog",
// //             };
// //         });

// //         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
// //         setBasePages(pages.sort(byUpdated));
// //         setBlogRowsRaw(blogs.sort(byUpdated));
// //         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
// //         setLoading(false);

// //         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
// //         const slugRows = at(6);
// //         const slugByItem = new Map();
// //         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

// //         setGalleryRows([]);
// //         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
// //         const galleryFailed = [];
// //         let done = 0;

// //         const buildGalleryRows = (gallery, items) =>
// //             items
// //                 .filter((item) => item?.id !== undefined && item?.id !== null)
// //                 .map((item) => {
// //                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
// //                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
// //                     const title =
// //                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
// //                     const inactive = item?.status === false || item?.status === 0;
// //                     return {
// //                         key: `gal-${gallery.entityType}-${item.id}`,
// //                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
// //                         group: gallery.label,
// //                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
// //                         type: "Gallery page",
// //                         status: inactive ? "Inactive" : "Published",
// //                         updated: toDate(slugRow?.updatedAt),
// //                         editHref: gallery.editHref,
// //                     };
// //                 });

// //         await Promise.all(
// //             GALLERY_SOURCES.map(async (gallery) => {
// //                 try {
// //                     const url =
// //                         gallery.source.kind === "portfolio"
// //                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
// //                             : `/cms-parent-child/${gallery.source.type}`;
// //                     const response = await api.get(url, authConfig());
// //                     const rows = buildGalleryRows(gallery, toList(response));
// //                     setGalleryRows((previous) => [...previous, ...rows]);
// //                 } catch {
// //                     galleryFailed.push(gallery.label);
// //                 } finally {
// //                     done += 1;
// //                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
// //                 }
// //             })
// //         );

// //         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
// //         const dynamicRows = slugRows
// //             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
// //             .map((row) => {
// //                 const center = row.entityType.slice("center~".length);
// //                 return {
// //                     key: `gal-${row.entityType}-${row.entityId}`,
// //                     title: `Gallery item #${row.entityId}`,
// //                     group: `${labelFromPath(center)} Gallery`,
// //                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
// //                     type: "Gallery page",
// //                     status: "Published",
// //                     updated: toDate(row.updatedAt),
// //                     editHref: "/cms/custom-experience-center",
// //                 };
// //             });
// //         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

// //         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
// //     }, [authConfig]);

// //     useEffect(() => {
// //         loadAll();
// //     }, [loadAll]);

// //     // ------------------------ derived rows (URL changes applied) ------------

// //     const rules = useMemo(() => prepareRules(redirects), [redirects]);

// //     const decorate = useCallback(
// //         (row) => {
// //             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
// //             const currentUrl = resolveCurrentUrl(row.url, rules);
// //             const ownKey = keyOf(row.url);
// //             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
// //             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
// //         },
// //         [rules]
// //     );

// //     const pageRows = useMemo(
// //         () =>
// //             [...basePages, ...galleryRows]
// //                 .map(decorate)
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [basePages, galleryRows, decorate]
// //     );
// //     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

// //     const changeRows = useMemo(
// //         () =>
// //             redirects
// //                 .filter((r) => isEnabled(r.is_url_rewrite))
// //                 .map((r) => ({
// //                     key: `chg-${r.id}`,
// //                     id: r.id,
// //                     oldUrl: r.old_url,
// //                     newUrl: r.new_url,
// //                     code: Number(r.status_code) === 302 ? 302 : 301,
// //                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
// //                     updated: toDate(r.updated_at || r.created_at),
// //                     raw: r,
// //                 }))
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [redirects]
// //     );

// //     // ------------------------------ UI effects ------------------------------

// //     useEffect(() => {
// //         const close = () => setRowMenu(null);
// //         const onDown = (event) => {
// //             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
// //             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
// //         };
// //         window.addEventListener("scroll", close, true);
// //         window.addEventListener("resize", close);
// //         document.addEventListener("mousedown", onDown);
// //         return () => {
// //             window.removeEventListener("scroll", close, true);
// //             window.removeEventListener("resize", close);
// //             document.removeEventListener("mousedown", onDown);
// //         };
// //     }, []);

// //     useEffect(() => {
// //         setCurrentPage(1);
// //     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const onKey = (event) => {
// //             if (event.key === "Escape" && !saving) setModal(null);
// //         };
// //         document.addEventListener("keydown", onKey);
// //         return () => document.removeEventListener("keydown", onKey);
// //     }, [modal, saving]);

// //     const switchTab = (next) => {
// //         setTab(next);
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setRowMenu(null);
// //     };

// //     // --------------------------- filtering / paging -------------------------

// //     const writerOptions = useMemo(
// //         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
// //         [blogRows]
// //     );
// //     const galleryOptions = useMemo(
// //         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
// //         [galleryRows]
// //     );

// //     const filterRows = useCallback(
// //         (rows, isBlogs) => {
// //             const query = search.trim().toLowerCase();
// //             let from = null;
// //             let to = null;
// //             if (datePreset === "custom") {
// //                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
// //                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
// //             } else if (datePreset) {
// //                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
// //             }
// //             return rows.filter((row) => {
// //                 if (query) {
// //                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
// //                     if (!haystack.includes(query)) return false;
// //                 }
// //                 if (typeFilter) {
// //                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
// //                 }
// //                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
// //                 if (statusFilter && row.status !== statusFilter) return false;
// //                 if (from || to) {
// //                     if (!row.updated) return false;
// //                     if (from && row.updated < from) return false;
// //                     if (to && row.updated > to) return false;
// //                 }
// //                 return true;
// //             });
// //         },
// //         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
// //     );

// //     const filteredChanges = useMemo(() => {
// //         const query = search.trim().toLowerCase();
// //         return changeRows.filter((row) => {
// //             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
// //             if (statusFilter && row.status !== statusFilter) return false;
// //             return true;
// //         });
// //     }, [changeRows, search, statusFilter]);

// //     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
// //     const filtered = useMemo(() => {
// //         if (tab === "changes") return filteredChanges;
// //         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
// //     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

// //     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
// //     const safePage = Math.min(currentPage, totalPages);
// //     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

// //     const pageNumbers = useMemo(() => {
// //         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
// //         const end = Math.min(totalPages, start + 4);
// //         const list = [];
// //         for (let n = start; n <= end; n += 1) list.push(n);
// //         return list;
// //     }, [safePage, totalPages]);

// //     const stats = useMemo(() => {
// //         const all = [...pageRows, ...blogRows];
// //         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
// //         return {
// //             total: all.length,
// //             published: all.filter((r) => r.status === "Published").length,
// //             draft: all.filter((r) => r.status !== "Published").length,
// //             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
// //         };
// //     }, [pageRows, blogRows]);

// //     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
// //     const clearFilters = () => {
// //         setSearch("");
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setDatePreset("");
// //         setDateFrom("");
// //         setDateTo("");
// //     };

// //     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

// //     // ------------------------------ row actions -----------------------------

// //     const copyUrl = async (url) => {
// //         setRowMenu(null);
// //         try {
// //             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
// //             toast.success("URL copied.");
// //         } catch {
// //             toast.error("Could not copy the URL.");
// //         }
// //     };

// //     const openMenu = (event, key) => {
// //         const rect = event.currentTarget.getBoundingClientRect();
// //         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
// //     };

// //     // ---------------------------- URL-change modal --------------------------

// //     const openChangeForRow = (row) => {
// //         setRowMenu(null);
// //         if (!row?.url) {
// //             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
// //             return;
// //         }
// //         if (row.mapping) {
// //             // This URL already has a change: edit it instead of creating a second one.
// //             const r = row.mapping.raw;
// //             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //             setForm({
// //                 old_url: String(r.old_url || ""),
// //                 new_url: String(r.new_url || ""),
// //                 status_code: Number(r.status_code) === 302 ? 302 : 301,
// //                 is_active: canPublish ? isEnabled(r.is_active) : false,
// //             });
// //             setCheckState("available");
// //             return;
// //         }
// //         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
// //         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeManual = () => {
// //         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
// //         setForm({ ...emptyForm, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeEdit = (row) => {
// //         const r = row.raw;
// //         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //         setForm({
// //             old_url: String(r.old_url || ""),
// //             new_url: String(r.new_url || ""),
// //             status_code: Number(r.status_code) === 302 ? 302 : 301,
// //             is_active: canPublish ? isEnabled(r.is_active) : false,
// //         });
// //         setCheckState("available");
// //     };

// //     const onFormInput = (event) => {
// //         const { name, value, checked, type } = event.target;
// //         setForm((previous) => ({
// //             ...previous,
// //             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
// //         }));
// //     };

// //     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();
// //         if (!oldUrl || !newUrl || oldUrl === newUrl) {
// //             setCheckState("idle");
// //             return undefined;
// //         }
// //         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
// //             setCheckState("available");
// //             return undefined;
// //         }
// //         setCheckState("checking");
// //         let cancelled = false;
// //         const timer = setTimeout(async () => {
// //             try {
// //                 const params = { old_url: oldUrl, new_url: newUrl };
// //                 if (modal.mappingId) params.excludeId = modal.mappingId;
// //                 const response = await api.get("/redirects/check", { ...authConfig(), params });
// //                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
// //             } catch {
// //                 if (!cancelled) setCheckState("error");
// //             }
// //         }, 350);
// //         return () => {
// //             cancelled = true;
// //             clearTimeout(timer);
// //         };
// //     }, [modal, form.old_url, form.new_url, authConfig]);

// //     const saveChange = async (event) => {
// //         event.preventDefault();
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();

// //         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
// //             return toast.error("Enter both URLs as internal paths beginning with /.");
// //         }
// //         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
// //         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

// //         const unchanged =
// //             modal?.original &&
// //             oldUrl === modal.original.old_url.trim() &&
// //             newUrl === modal.original.new_url.trim();
// //         if (!unchanged) {
// //             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
// //             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
// //             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
// //         }
// //         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

// //         const payload = {
// //             old_url: oldUrl,
// //             new_url: newUrl,
// //             status_code: Number(form.status_code),
// //             is_active: canPublish ? form.is_active : false,
// //             is_url_rewrite: true,
// //         };

// //         setSaving(true);
// //         try {
// //             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
// //             if (modal.mappingId) {
// //                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
// //                 toast.success("URL change updated.");
// //             } else {
// //                 await api.post("/redirects", payload, authConfig());
// //                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
// //             }
// //             await fetchRedirects();
// //             setModal(null);
// //         } catch (error) {
// //             toast.error(errMsg(error, "Unable to save this URL change."));
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const deleteChange = async (row) => {
// //         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
// //         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
// //         try {
// //             await api.delete(`/redirects/${row.id}`, authConfig());
// //             await fetchRedirects();
// //             toast.success("URL change deleted.");
// //         } catch (error) {
// //             toast.error(errMsg(error, "Failed to delete URL change."));
// //         }
// //     };

// //     // ------------------------------ Excel export ----------------------------

// //     const full = (url) => (url ? `${SITE_URL}${url}` : "");
// //     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
// //     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
// //     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
// //     const pageSheet = (rows) => [
// //         PAGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
// //     ];
// //     const blogSheet = (rows) => [
// //         BLOG_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
// //     ];
// //     const changeSheet = (rows) => [
// //         CHANGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
// //     ];
// //     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
// //     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
// //     const changeWidths = [6, 50, 50, 14, 12, 14];

// //     const exportExcel = (mode) => {
// //         setExportOpen(false);
// //         try {
// //             const stamp = new Date().toISOString().slice(0, 10);
// //             if (mode === "full") {
// //                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
// //                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
// //                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
// //                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
// //                 ]);
// //             } else if (tab === "blogs") {
// //                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
// //             } else if (tab === "changes") {
// //                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
// //             } else {
// //                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
// //             }
// //             toast.success("Excel file downloaded.");
// //         } catch (error) {
// //             console.error("Excel export failed:", error);
// //             toast.error("Could not create the Excel file.");
// //         }
// //     };

// //     // ------------------------------- render ---------------------------------

// //     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
// //     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
// //     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
// //     const colSpan = 7;

// //     const checkMessage = {
// //         checking: ["text-muted", "Checking…"],
// //         available: ["text-success", "This URL change is available."],
// //         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
// //         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
// //     }[checkState];

// //     return (
// //         <AuthMainLayout>
// //             <style>{`
// //                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
// //                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
// //                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
// //                 .au-stat b{display:block;font-size:20px}
// //                 .au-stat span{color:#64748b;font-size:12px}
// //                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
// //                 .au-tab:hover{color:#ff914d}
// //                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
// //                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
// //                 .au-tab.on i{background:#fff4ed;color:#ff914d}
// //                 .au-tab-right{margin-left:auto}
// //                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
// //                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
// //                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
// //                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
// //                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
// //                 .au-table td{vertical-align:middle}
// //                 .au-table tbody tr:hover td{background:#fffaf6}
// //                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
// //                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
// //                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
// //                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
// //                 .au-table tr:hover .au-edit-url{opacity:1}
// //                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
// //                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
// //                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
// //                 .au-pill-custom{background:#fef3c7;color:#92400e}
// //                 .au-pill-basic{background:#f1f5f9;color:#475569}
// //                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
// //                 .au-pill-gallery{background:#fce7f3;color:#be185d}
// //                 .au-pill-pub{background:#dcfce7;color:#15803d}
// //                 .au-pill-draft{background:#fef9c3;color:#a16207}
// //                 .au-pill-other{background:#fee2e2;color:#b91c1c}
// //                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
// //                 .au-act{white-space:nowrap;text-align:right}
// //                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
// //                 .au-btn-edit:hover{background:#ff914d;color:#fff}
// //                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
// //                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
// //                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
// //                 .au-export{position:relative}
// //                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
// //                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
// //                 .au-export-menu button:hover{background:#f1f5f9}
// //                 .au-export-menu small{display:block;color:#64748b}
// //                 .au-pg button{min-width:32px}
// //                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
// //                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
// //                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
// //                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
// //                 .au-modal-body{padding:18px 22px}
// //                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
// //                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
// //             `}</style>

// //             <div className="container-fluid my-4 px-4 au-wrap">
// //                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
// //                     <div>
// //                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
// //                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
// //                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
// //                         </p>
// //                     </div>
// //                     <div className="d-flex gap-2">
// //                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
// //                             + Create Page
// //                         </Link>
// //                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
// //                             + Write Blog
// //                         </Link>
// //                     </div>
// //                 </div>

// //                 <div className="au-card">
// //                     <div className="au-stats">
// //                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
// //                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
// //                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
// //                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
// //                     </div>

// //                     <div className="au-tabs">
// //                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
// //                             Pages <i>{pageRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
// //                             Blogs <i>{blogRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
// //                             URL Changes (redirects) <i>{changeRows.length}</i>
// //                         </button>
// //                     </div>

// //                     <div className="au-tool">
// //                         <input
// //                             type="text"
// //                             className="form-control"
// //                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
// //                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
// //                             value={search}
// //                             onChange={(event) => setSearch(event.target.value)}
// //                         />
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
// //                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
// //                                 {typeOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab === "pages" && typeFilter === "Gallery page" && (
// //                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
// //                                 <option value="">Gallery: All galleries</option>
// //                                 {galleryOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
// //                             <option value="">Status: All</option>
// //                             {statusOptions.map((option) => (
// //                                 <option key={option} value={option}>{option}</option>
// //                             ))}
// //                         </select>
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
// //                                 {DATE_PRESETS.map((option) => (
// //                                     <option key={option.value} value={option.value}>
// //                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
// //                                     </option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab !== "changes" && datePreset === "custom" && (
// //                             <>
// //                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
// //                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
// //                             </>
// //                         )}
// //                         <div className="ms-auto d-flex gap-2">
// //                             {tab === "changes" && (
// //                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
// //                                     + Add URL change
// //                                 </button>
// //                             )}
// //                             <div className="au-export" ref={exportRef}>
// //                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
// //                                     Export to Excel
// //                                 </button>
// //                                 {exportOpen && (
// //                                     <div className="au-export-menu">
// //                                         <button type="button" onClick={() => exportExcel("view")}>
// //                                             Current view
// //                                             <small>{filtered.length} {noun} with filters applied</small>
// //                                         </button>
// //                                         <button type="button" onClick={() => exportExcel("full")}>
// //                                             Full list
// //                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
// //                                         </button>
// //                                     </div>
// //                                 )}
// //                             </div>
// //                         </div>
// //                     </div>

// //                     <div className="au-chips">
// //                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
// //                         {hasFilters && (
// //                             <>
// //                                 {" "}
// //                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
// //                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
// //                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
// //                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
// //                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
// //                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
// //                             </>
// //                         )}
// //                     </div>

// //                     {tab === "pages" && galleryProgress.running && (
// //                         <div className="au-load">
// //                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
// //                         </div>
// //                     )}

// //                     {loading ? (
// //                         <div className="text-center py-5">
// //                             <div className="spinner-border text-primary" role="status" />
// //                         </div>
// //                     ) : (
// //                         <div className="table-responsive">
// //                             {tab === "changes" ? (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Old URL</th>
// //                                             <th>New URL</th>
// //                                             <th>Type</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => (
// //                                                 <tr key={row.key}>
// //                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                     <td className="au-url">{row.oldUrl}</td>
// //                                                     <td className="au-url">{row.newUrl}</td>
// //                                                     <td>{row.code}</td>
// //                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
// //                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                     <td className="au-act">
// //                                                         <a href={`${SITE_URL}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
// //                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
// //                                                     </td>
// //                                                 </tr>
// //                                             ))
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             ) : (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Title</th>
// //                                             <th>URL</th>
// //                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => {
// //                                                 const statusClass =
// //                                                     row.status === "Published"
// //                                                         ? "au-pill-pub"
// //                                                         : row.status === "Draft" || row.status === "Pending Approval"
// //                                                             ? "au-pill-draft"
// //                                                             : "au-pill-other";
// //                                                 return (
// //                                                     <tr key={row.key}>
// //                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                         <td className="fw-semibold">
// //                                                             {row.title}
// //                                                             {row.group && <span className="au-group">{row.group}</span>}
// //                                                         </td>
// //                                                         <td className="au-url">
// //                                                             {row.url ? (
// //                                                                 <>
// //                                                                     {row.changed && <span className="au-was">{row.url}</span>}
// //                                                                     {row.currentUrl}
// //                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
// //                                                                         ✎ change
// //                                                                     </button>
// //                                                                 </>
// //                                                             ) : (
// //                                                                 <span className="text-muted">No URL slug set</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td>
// //                                                             {tab === "pages" ? (
// //                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
// //                                                             ) : (
// //                                                                 row.writer || <span className="text-muted">-</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
// //                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                         <td className="au-act">
// //                                                             {row.url ? (
// //                                                                 <a href={`${SITE_URL}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                             ) : (
// //                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
// //                                                             )}
// //                                                             <Link href={row.editHref} className="btn btn-sm au-btn-edit me-1">Edit</Link>
// //                                                             <button
// //                                                                 type="button"
// //                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
// //                                                                 aria-label="More actions"
// //                                                                 data-au-more="true"
// //                                                                 onClick={(event) => openMenu(event, row.key)}
// //                                                             >
// //                                                                 ⋯
// //                                                             </button>
// //                                                         </td>
// //                                                     </tr>
// //                                                 );
// //                                             })
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     {tab === "pages" && galleryProgress.running
// //                                                         ? "Still loading gallery pages…"
// //                                                         : `No ${noun} match your search or filters.`}
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             )}
// //                         </div>
// //                     )}

// //                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
// //                         <span className="d-flex align-items-center gap-2">
// //                             Rows per page:
// //                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
// //                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
// //                             </select>
// //                         </span>
// //                         <span className="d-flex align-items-center gap-1 au-pg">
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
// //                             {pageNumbers.map((n) => (
// //                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
// //                             ))}
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
// //                         </span>
// //                     </div>
// //                 </div>
// //             </div>

// //             {rowMenu && menuRow && tab !== "changes" && (
// //                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
// //                     {menuRow.url && (
// //                         <a href={`${SITE_URL}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
// //                     )}
// //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit content</Link>
// //                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
// //                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
// //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit SEO</Link>
// //                 </div>
// //             )}

// //             {modal && (
// //                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
// //                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
// //                         <div className="au-modal-head">
// //                             <div>
// //                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
// //                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
// //                             </div>
// //                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
// //                         </div>
// //                         <div className="au-modal-body">
// //                             <div className="mb-3">
// //                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
// //                                 <input
// //                                     type="text"
// //                                     name="old_url"
// //                                     className="form-control"
// //                                     value={form.old_url}
// //                                     onChange={onFormInput}
// //                                     readOnly={modal.lockedOld}
// //                                     placeholder="/old-page-url"
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="mb-2">
// //                                 <label className="form-label fw-semibold">New URL</label>
// //                                 <input
// //                                     type="text"
// //                                     name="new_url"
// //                                     className="form-control"
// //                                     value={form.new_url}
// //                                     onChange={onFormInput}
// //                                     placeholder="/new-page-url"
// //                                     autoFocus
// //                                     required
// //                                 />
// //                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
// //                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
// //                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
// //                                 </div>
// //                             </div>
// //                             <div className="row g-3 mt-1">
// //                                 <div className="col-sm-6">
// //                                     <label className="form-label fw-semibold">Redirect type</label>
// //                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
// //                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
// //                                         <option value={302}>302 – Temporary</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="col-sm-6 d-flex align-items-end">
// //                                     <div className="form-check form-switch mb-2">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             id="au-active"
// //                                             name="is_active"
// //                                             checked={canPublish ? form.is_active : false}
// //                                             disabled={!canPublish}
// //                                             onChange={onFormInput}
// //                                         />
// //                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                             <div className="au-note mt-3">
// //                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
// //                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
// //                             </div>
// //                         </div>
// //                         <div className="au-modal-foot">
// //                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
// //                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
// //                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>
// //             )}
// //         </AuthMainLayout>
// //     );
// // };

// // export default AllUrlsPage;




// "use client";

// import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { cityUrlMap } from "@/utils/cityRoutes";
// import { downloadXlsx } from "@/utils/simpleXlsx";
// import { registryFromRows, verifyNewUrl } from "@/utils/urlChangeGuard";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// // ---------------------------------------------------------------------------
// // All Pages & Blogs  (route: /cms/all-urls)
// //
// // One screen listing every public URL of hcinterior.in:
// //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// //   Blogs tab        -> every blog
// //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// //                       existing URL Changes screen uses, is_url_rewrite = true)
// //
// // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // ---------------------------------------------------------------------------

// const SITE_URL = "https://hcinterior.in";

// // Where "View" links open: localhost / LAN while developing, live site otherwise.
// const LIVE_SITE_URL = "https://hcinterior.in";
// const getViewBase = () => {
//     if (typeof window === "undefined") return LIVE_SITE_URL;
//     const host = window.location.hostname;
//     const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
//     return isLocal ? window.location.origin : LIVE_SITE_URL;
// };

// // "Edit" / "Edit content" / "Edit SEO" -> target CMS page + ?highlight=<title> (handled by SearchHighlighter)
// const editLink = (row) => {
//     const base = row?.editHref || "#";
//     const sep = base.includes("?") ? "&" : "?";
//     return `${base}${sep}highlight=${encodeURIComponent(row?.title || "")}`;
// };

// // Same sub-city route list as the public Services Detail page / URL Changes screen.
// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150",
//     "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74",
//     "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143",
//     "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50",
//     "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128",
//     "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road",
//     "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5",
//     "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65",
//     "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54",
//     "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar",
//     "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension",
//     "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony",
//     "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh",
//     "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// // Fixed experience-center routes that exist as real folders in src/app.
// const STATIC_CENTERS = [
//     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
//     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
//     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
//     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
//     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
//     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// ];

// // Every gallery collection. `base` is the same list the website middleware and
// // /slug-edit use, so URLs built here match the live site.
// //   source.kind "pc"        -> GET /cms-parent-child/<type>
// //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// const GALLERY_SOURCES = [
//     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
//     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
//     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
//     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
//     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
//     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
//     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
//     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
//     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
//     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
//     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
//     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
//     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
//     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
//     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
//     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
//     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// ].map((g) => ({
//     ...g,
//     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
//     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// }));

// const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// const DATE_PRESETS = [
//     { value: "", label: "Any time" },
//     { value: "7", label: "Last 7 days" },
//     { value: "30", label: "Last 30 days" },
//     { value: "90", label: "Last 90 days" },
//     { value: "custom", label: "Custom range" },
// ];
// const TYPE_BADGE = {
//     City: "au-pill-city",
//     "Sub-city": "au-pill-sub",
//     "Custom page": "au-pill-custom",
//     "Basic page": "au-pill-basic",
//     "Experience Center": "au-pill-exp",
//     "Gallery page": "au-pill-gallery",
// };

// // ------------------------------- helpers -----------------------------------

// const labelFromPath = (path) => {
//     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
//     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// };

// const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// const centerSlugify = (text = "") =>
//     String(text)
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const normalizeStatus = (value) => {
//     const raw = String(value ?? "").trim();
//     const lower = raw.toLowerCase();
//     if (!raw) return "Published";
//     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
//     if (["draft", "0", "false"].includes(lower)) return "Draft";
//     if (lower.includes("pending")) return "Pending Approval";
//     if (lower === "inactive") return "Inactive";
//     return raw;
// };

// const isEnabled = (value) => value === true || value === 1 || value === "1";

// const toDate = (value) => {
//     if (!value) return null;
//     const date = new Date(value);
//     return Number.isNaN(date.getTime()) ? null : date;
// };

// const formatDate = (date) =>
//     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// const toList = (response) => {
//     const data = response?.data;
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.data)) return data.data;
//     return [];
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message) ? message.join(", ") : message || fallback;
// };

// // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// const parsePath = (value) => {
//     if (!value || typeof value !== "string") return null;
//     try {
//         const parsed = new URL(value.trim(), SITE_URL);
//         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
//         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
//     } catch {
//         return null;
//     }
// };

// const keyOf = (value) => {
//     const parsed = parsePath(value);
//     return parsed ? `${parsed.path}${parsed.search}` : "";
// };

// // Same alias semantics as the website middleware / URL Changes screen:
// //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// //   must match those query values exactly.
// const prepareRules = (redirects) =>
//     redirects
//         .filter((r) => isEnabled(r.is_url_rewrite))
//         .map((r) => ({
//             id: r.id,
//             active: isEnabled(r.is_active),
//             old: parsePath(r.old_url),
//             next: parsePath(r.new_url),
//             raw: r,
//         }))
//         .filter((r) => r.old && r.next);

// const resolveCurrentUrl = (url, rules) => {
//     let current = parsePath(url);
//     if (!current) return url;
//     const active = rules
//         .filter((r) => r.active)
//         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
//     const seen = new Set([`${current.path}${current.search}`]);

//     for (let hop = 0; hop < 10; hop += 1) {
//         const params = new URLSearchParams(current.search);
//         const match = active.find((r) => {
//             if (r.old.search) {
//                 if (current.path !== r.old.path) return false;
//                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
//                     if (params.get(k) !== v) return false;
//                 }
//                 return true;
//             }
//             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
//         });
//         if (!match) break;

//         let nextPath;
//         let nextSearch;
//         if (match.old.search) {
//             nextPath = match.next.path;
//             nextSearch = match.next.search;
//         } else {
//             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
//             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
//             const merged = new URLSearchParams(match.next.search);
//             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
//             const qs = merged.toString();
//             nextSearch = qs ? `?${qs}` : "";
//         }
//         const nextKey = `${nextPath}${nextSearch}`;
//         if (seen.has(nextKey)) break;
//         seen.add(nextKey);
//         current = { path: nextPath, search: nextSearch };
//     }
//     return `${current.path}${current.search}`;
// };

// // ------------------------------- component ---------------------------------

// const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// const AllUrlsPage = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // raw data (original URLs, before any URL-change is applied)
//     const [basePages, setBasePages] = useState([]);
//     const [galleryRows, setGalleryRows] = useState([]);
//     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
//     const [redirects, setRedirects] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

//     // view state
//     const [tab, setTab] = useState("pages");
//     const [search, setSearch] = useState("");
//     const [typeFilter, setTypeFilter] = useState("");
//     const [galleryFilter, setGalleryFilter] = useState("");
//     const [statusFilter, setStatusFilter] = useState("");
//     const [datePreset, setDatePreset] = useState("");
//     const [dateFrom, setDateFrom] = useState("");
//     const [dateTo, setDateTo] = useState("");
//     const [perPage, setPerPage] = useState(25);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
//     const [viewBase, setViewBase] = useState(LIVE_SITE_URL);
//     useEffect(() => { setViewBase(getViewBase()); }, []);
//     const [exportOpen, setExportOpen] = useState(false);
//     const exportRef = useRef(null);

//     // URL-change modal
//     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
//     const [form, setForm] = useState(emptyForm);
//     const [checkState, setCheckState] = useState("idle"); // idle | same | checking | available | taken | error
//     const [checkText, setCheckText] = useState(""); // message from the duplicate check
//     const [saving, setSaving] = useState(false);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
//         },
//         [authToken]
//     );

//     // ----------------------------- data loading -----------------------------

//     const fetchRedirects = useCallback(async () => {
//         try {
//             const response = await api.get("/redirects", authConfig());
//             setRedirects(toList(response));
//         } catch (error) {
//             toast.error(errMsg(error, "Could not load URL changes."));
//         }
//     }, [authConfig]);

//     const loadAll = useCallback(async () => {
//         setLoading(true);
//         const results = await Promise.allSettled([
//             api.get("/cms-pages/all", authConfig()), // 0
//             api.get("/cms-basic-pages/all", authConfig()), // 1
//             api.get("/cms-city", authConfig()), // 2
//             api.get("/cms-blog/all", authConfig()), // 3
//             api.get("/redirects", authConfig()), // 4
//             api.get("/cms-experience-center", authConfig()), // 5
//             api.get("/slug-edit", authConfig()), // 6
//         ]);
//         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
//         const failed = [];
//         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
//             (label, index) => {
//                 if (results[index].status === "rejected") failed.push(label);
//             }
//         );
//         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

//         const pages = [];
//         const seen = new Set();
//         const addPage = (row) => {
//             const dedupeKey = `${row.type}:${row.url}`;
//             if (row.url && seen.has(dedupeKey)) return;
//             if (row.url) seen.add(dedupeKey);
//             pages.push(row);
//         };

//         // Custom pages -> /<slug>   (/cms/pages)
//         at(0).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `custom-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/${slug}` : "",
//                 type: "Custom page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/pages",
//             });
//         });

//         // Basic pages -> /p/<slug>   (/cms/basic-pages)
//         at(1).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `basic-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/p/${slug}` : "",
//                 type: "Basic page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/basic-pages",
//             });
//         });

//         // City pages -> cityUrlMap   (/cms/city)
//         at(2).forEach((item) => {
//             const cityType = String(item?.city_type || "").trim();
//             if (!cityType) return;
//             const lower = cityType.toLowerCase();
//             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
//             addPage({
//                 key: `city-${item.id}`,
//                 title: item.main_title || labelFromPath(path),
//                 url: path,
//                 type: "City",
//                 status: "Published",
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/city",
//             });
//         });

//         // Sub-city pages (fixed route list)   (/cms/city)
//         SUBCITY_PAGE_URLS.forEach((path) => {
//             addPage({
//                 key: `sub-${path}`,
//                 title: labelFromPath(path),
//                 url: path,
//                 type: "Sub-city",
//                 status: "Published",
//                 updated: null,
//                 editHref: "/cms/city",
//             });
//         });

//         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
//         STATIC_CENTERS.forEach((center) => {
//             addPage({
//                 key: `exp-static-${center.url}`,
//                 title: center.title,
//                 url: center.url,
//                 type: "Experience Center",
//                 status: "Published",
//                 updated: null,
//                 editHref: center.editHref,
//             });
//         });
//         at(5).forEach((center) => {
//             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
//             if (!slug || slug === "experience-center-") return;
//             addPage({
//                 key: `exp-${center.id}`,
//                 title: center.title || labelFromPath(slug),
//                 url: `/${slug}`,
//                 type: "Experience Center",
//                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
//                 updated: toDate(center.updated_at || center.created_at),
//                 editHref: "/cms/custom-experience-center",
//             });
//         });

//         // Blogs -> /blog/<slug>   (/cms/blog)
//         const blogs = at(3).map((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
//             return {
//                 key: `blog-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/blog/${slug}` : "",
//                 type: "Blog",
//                 writer: item.writer_name || "",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/blog",
//             };
//         });

//         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
//         setBasePages(pages.sort(byUpdated));
//         setBlogRowsRaw(blogs.sort(byUpdated));
//         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
//         setLoading(false);

//         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
//         const slugRows = at(6);
//         const slugByItem = new Map();
//         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

//         setGalleryRows([]);
//         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
//         const galleryFailed = [];
//         let done = 0;

//         const buildGalleryRows = (gallery, items) =>
//             items
//                 .filter((item) => item?.id !== undefined && item?.id !== null)
//                 .map((item) => {
//                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
//                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
//                     const title =
//                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
//                     const inactive = item?.status === false || item?.status === 0;
//                     return {
//                         key: `gal-${gallery.entityType}-${item.id}`,
//                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
//                         group: gallery.label,
//                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
//                         type: "Gallery page",
//                         status: inactive ? "Inactive" : "Published",
//                         updated: toDate(slugRow?.updatedAt),
//                         editHref: gallery.editHref,
//                     };
//                 });

//         await Promise.all(
//             GALLERY_SOURCES.map(async (gallery) => {
//                 try {
//                     const url =
//                         gallery.source.kind === "portfolio"
//                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
//                             : `/cms-parent-child/${gallery.source.type}`;
//                     const response = await api.get(url, authConfig());
//                     const rows = buildGalleryRows(gallery, toList(response));
//                     setGalleryRows((previous) => [...previous, ...rows]);
//                 } catch {
//                     galleryFailed.push(gallery.label);
//                 } finally {
//                     done += 1;
//                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
//                 }
//             })
//         );

//         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
//         const dynamicRows = slugRows
//             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
//             .map((row) => {
//                 const center = row.entityType.slice("center~".length);
//                 return {
//                     key: `gal-${row.entityType}-${row.entityId}`,
//                     title: `Gallery item #${row.entityId}`,
//                     group: `${labelFromPath(center)} Gallery`,
//                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
//                     type: "Gallery page",
//                     status: "Published",
//                     updated: toDate(row.updatedAt),
//                     editHref: "/cms/custom-experience-center",
//                 };
//             });
//         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

//         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
//     }, [authConfig]);

//     useEffect(() => {
//         loadAll();
//     }, [loadAll]);

//     // ------------------------ derived rows (URL changes applied) ------------

//     const rules = useMemo(() => prepareRules(redirects), [redirects]);

//     const decorate = useCallback(
//         (row) => {
//             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
//             const currentUrl = resolveCurrentUrl(row.url, rules);
//             const ownKey = keyOf(row.url);
//             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
//             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
//         },
//         [rules]
//     );

//     const pageRows = useMemo(
//         () =>
//             [...basePages, ...galleryRows]
//                 .map(decorate)
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [basePages, galleryRows, decorate]
//     );
//     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

//     const changeRows = useMemo(
//         () =>
//             redirects
//                 .filter((r) => isEnabled(r.is_url_rewrite))
//                 .map((r) => ({
//                     key: `chg-${r.id}`,
//                     id: r.id,
//                     oldUrl: r.old_url,
//                     newUrl: r.new_url,
//                     code: Number(r.status_code) === 302 ? 302 : 301,
//                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
//                     updated: toDate(r.updated_at || r.created_at),
//                     raw: r,
//                 }))
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [redirects]
//     );

//     // ------------------------------ UI effects ------------------------------

//     useEffect(() => {
//         const close = () => setRowMenu(null);
//         const onDown = (event) => {
//             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
//             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
//         };
//         window.addEventListener("scroll", close, true);
//         window.addEventListener("resize", close);
//         document.addEventListener("mousedown", onDown);
//         return () => {
//             window.removeEventListener("scroll", close, true);
//             window.removeEventListener("resize", close);
//             document.removeEventListener("mousedown", onDown);
//         };
//     }, []);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

//     useEffect(() => {
//         if (!modal) return undefined;
//         const onKey = (event) => {
//             if (event.key === "Escape" && !saving) setModal(null);
//         };
//         document.addEventListener("keydown", onKey);
//         return () => document.removeEventListener("keydown", onKey);
//     }, [modal, saving]);

//     const switchTab = (next) => {
//         setTab(next);
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setRowMenu(null);
//     };

//     // --------------------------- filtering / paging -------------------------

//     const writerOptions = useMemo(
//         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
//         [blogRows]
//     );
//     const galleryOptions = useMemo(
//         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
//         [galleryRows]
//     );

//     const filterRows = useCallback(
//         (rows, isBlogs) => {
//             const query = search.trim().toLowerCase();
//             let from = null;
//             let to = null;
//             if (datePreset === "custom") {
//                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
//                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
//             } else if (datePreset) {
//                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
//             }
//             return rows.filter((row) => {
//                 if (query) {
//                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
//                     if (!haystack.includes(query)) return false;
//                 }
//                 if (typeFilter) {
//                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
//                 }
//                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
//                 if (statusFilter && row.status !== statusFilter) return false;
//                 if (from || to) {
//                     if (!row.updated) return false;
//                     if (from && row.updated < from) return false;
//                     if (to && row.updated > to) return false;
//                 }
//                 return true;
//             });
//         },
//         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
//     );

//     const filteredChanges = useMemo(() => {
//         const query = search.trim().toLowerCase();
//         return changeRows.filter((row) => {
//             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
//             if (statusFilter && row.status !== statusFilter) return false;
//             return true;
//         });
//     }, [changeRows, search, statusFilter]);

//     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
//     const filtered = useMemo(() => {
//         if (tab === "changes") return filteredChanges;
//         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
//     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
//     const safePage = Math.min(currentPage, totalPages);
//     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

//     const pageNumbers = useMemo(() => {
//         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
//         const end = Math.min(totalPages, start + 4);
//         const list = [];
//         for (let n = start; n <= end; n += 1) list.push(n);
//         return list;
//     }, [safePage, totalPages]);

//     const stats = useMemo(() => {
//         const all = [...pageRows, ...blogRows];
//         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
//         return {
//             total: all.length,
//             published: all.filter((r) => r.status === "Published").length,
//             draft: all.filter((r) => r.status !== "Published").length,
//             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
//         };
//     }, [pageRows, blogRows]);

//     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
//     const clearFilters = () => {
//         setSearch("");
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setDatePreset("");
//         setDateFrom("");
//         setDateTo("");
//     };

//     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

//     // ------------------------------ row actions -----------------------------

//     const copyUrl = async (url) => {
//         setRowMenu(null);
//         try {
//             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
//             toast.success("URL copied.");
//         } catch {
//             toast.error("Could not copy the URL.");
//         }
//     };

//     const openMenu = (event, key) => {
//         const rect = event.currentTarget.getBoundingClientRect();
//         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
//     };

//     // ---------------------------- URL-change modal --------------------------

//     // Every modal opens through here so "Reset form" can restore what was loaded.
//     const openModal = (modalState, formState, check) => {
//         setModal({ ...modalState, initial: formState });
//         setForm(formState);
//         setCheckState(check);
//         setCheckText("");
//     };

//     const openChangeForRow = (row) => {
//         setRowMenu(null);
//         if (!row?.url) {
//             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
//             return;
//         }
//         if (row.mapping) {
//             // This URL already has a change: edit it instead of creating a second one.
//             const r = row.mapping.raw;
//             openModal(
//                 { mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } },
//                 {
//                     old_url: String(r.old_url || ""),
//                     new_url: String(r.new_url || ""),
//                     status_code: Number(r.status_code) === 302 ? 302 : 301,
//                     is_active: canPublish ? isEnabled(r.is_active) : false,
//                 },
//                 "available"
//             );
//             return;
//         }
//         openModal(
//             { mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null },
//             { ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish },
//             "idle"
//         );
//     };

//     const openChangeManual = () => {
//         openModal(
//             { mode: "create", title: "", lockedOld: false, mappingId: null, original: null },
//             { ...emptyForm, is_active: canPublish },
//             "idle"
//         );
//     };

//     const openChangeEdit = (row) => {
//         const r = row.raw;
//         openModal(
//             { mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } },
//             {
//                 old_url: String(r.old_url || ""),
//                 new_url: String(r.new_url || ""),
//                 status_code: Number(r.status_code) === 302 ? 302 : 301,
//                 is_active: canPublish ? isEnabled(r.is_active) : false,
//             },
//             "available"
//         );
//     };

//     // Puts the form back to what it was when the window opened (does not touch saved data).
//     const resetForm = () => {
//         if (!modal?.initial) return;
//         setForm(modal.initial);
//         setCheckState(modal.mappingId ? "available" : "idle");
//         setCheckText("");
//     };

//     // Deletes the saved URL change: the page goes back to its original URL.
//     const resetToOriginalUrl = async () => {
//         if (!modal?.mappingId) return;
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         const message = modal.lockedOld
//             ? `Reset this page to its original URL?\n\nThe URL change is deleted. ${modal.original?.old_url || "The old URL"} serves the page again and ${modal.original?.new_url || "the new URL"} stops working.`
//             : "Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.";
//         if (!window.confirm(message)) return;
//         setSaving(true);
//         try {
//             await api.delete(`/redirects/${modal.mappingId}`, authConfig());
//             await fetchRedirects();
//             toast.success(modal.lockedOld ? "Page reset to its original URL." : "URL change deleted.");
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const onFormInput = (event) => {
//         const { name, value, checked, type } = event.target;
//         setForm((previous) => ({
//             ...previous,
//             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
//         }));
//     };

//     // Every URL already used on the website (all pages, blogs, centers, gallery pages and their original URLs).
//     const siteRegistry = useMemo(() => registryFromRows([...pageRows, ...blogRows]), [pageRows, blogRows]);

//     // Live duplicate / conflict check of the NEW URL against the whole website.
//     useEffect(() => {
//         if (!modal) return undefined;
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();
//         if (!oldUrl || !newUrl) {
//             setCheckState("idle");
//             setCheckText("");
//             return undefined;
//         }
//         if (oldUrl === newUrl) {
//             setCheckState("same");
//             setCheckText("");
//             return undefined;
//         }
//         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
//             setCheckState("available");
//             setCheckText("");
//             return undefined;
//         }
//         setCheckState("checking");
//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             const result = await verifyNewUrl({
//                 api,
//                 headers: authConfig().headers,
//                 oldUrl,
//                 newUrl,
//                 excludeId: modal.mappingId || undefined,
//                 registry: siteRegistry,
//                 redirects,
//             });
//             if (cancelled) return;
//             setCheckState(result.status);
//             setCheckText(result.message);
//         }, 350);
//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [modal, form.old_url, form.new_url, authConfig, siteRegistry, redirects]);

//     const saveChange = async (event) => {
//         event.preventDefault();
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error("Enter both URLs as internal paths beginning with /.");
//         }
//         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
//         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

//         const unchanged =
//             modal?.original &&
//             oldUrl === modal.original.old_url.trim() &&
//             newUrl === modal.original.new_url.trim();
//         if (!unchanged) {
//             if (checkState === "taken") return toast.error(checkText || "This URL already exists on the website.");
//             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
//             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
//         }
//         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: Number(form.status_code),
//             is_active: canPublish ? form.is_active : false,
//             is_url_rewrite: true,
//         };

//         setSaving(true);
//         try {
//             if (!unchanged) {
//                 // Final check at the moment of saving, in case something changed since the live check.
//                 const fresh = await verifyNewUrl({
//                     api,
//                     headers: authConfig().headers,
//                     oldUrl,
//                     newUrl,
//                     excludeId: modal.mappingId || undefined,
//                     registry: siteRegistry,
//                     redirects,
//                 });
//                 if (fresh.status !== "available") {
//                     setCheckState(fresh.status);
//                     setCheckText(fresh.message);
//                     toast.error(fresh.message);
//                     return;
//                 }
//             }
//             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
//             if (modal.mappingId) {
//                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
//                 toast.success("URL change updated.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
//             }
//             await fetchRedirects();
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Unable to save this URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const deleteChange = async (row) => {
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
//         try {
//             await api.delete(`/redirects/${row.id}`, authConfig());
//             await fetchRedirects();
//             toast.success("URL change deleted.");
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         }
//     };

//     // ------------------------------ Excel export ----------------------------

//     const full = (url) => (url ? `${SITE_URL}${url}` : "");
//     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
//     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
//     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
//     const pageSheet = (rows) => [
//         PAGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
//     ];
//     const blogSheet = (rows) => [
//         BLOG_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
//     ];
//     const changeSheet = (rows) => [
//         CHANGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
//     ];
//     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
//     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
//     const changeWidths = [6, 50, 50, 14, 12, 14];

//     const exportExcel = (mode) => {
//         setExportOpen(false);
//         try {
//             const stamp = new Date().toISOString().slice(0, 10);
//             if (mode === "full") {
//                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
//                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
//                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
//                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
//                 ]);
//             } else if (tab === "blogs") {
//                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
//             } else if (tab === "changes") {
//                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
//             } else {
//                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
//             }
//             toast.success("Excel file downloaded.");
//         } catch (error) {
//             console.error("Excel export failed:", error);
//             toast.error("Could not create the Excel file.");
//         }
//     };

//     // ------------------------------- render ---------------------------------

//     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
//     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
//     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
//     const colSpan = 7;

//     const checkMessage = {
//         same: ["text-warning", "The new URL is the same as the current URL. Enter a different URL."],
//         checking: ["text-muted", "Checking the whole website…"],
//         available: ["text-success", checkText || "This URL is available."],
//         taken: ["text-danger fw-semibold", checkText || "This URL already exists on the website."],
//         error: ["text-danger", checkText || "Could not verify this URL. Check the path and try again."],
//     }[checkState];

//     return (
//         <AuthMainLayout>
//             <style>{`
//                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
//                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
//                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
//                 .au-stat b{display:block;font-size:20px}
//                 .au-stat span{color:#64748b;font-size:12px}
//                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
//                 .au-tab:hover{color:#ff914d}
//                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
//                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
//                 .au-tab.on i{background:#fff4ed;color:#ff914d}
//                 .au-tab-right{margin-left:auto}
//                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
//                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
//                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
//                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
//                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
//                 .au-table td{vertical-align:middle}
//                 .au-table tbody tr:hover td{background:#fffaf6}
//                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
//                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
//                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
//                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
//                 .au-table tr:hover .au-edit-url{opacity:1}
//                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
//                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
//                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
//                 .au-pill-custom{background:#fef3c7;color:#92400e}
//                 .au-pill-basic{background:#f1f5f9;color:#475569}
//                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
//                 .au-pill-gallery{background:#fce7f3;color:#be185d}
//                 .au-pill-pub{background:#dcfce7;color:#15803d}
//                 .au-pill-draft{background:#fef9c3;color:#a16207}
//                 .au-pill-other{background:#fee2e2;color:#b91c1c}
//                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
//                 .au-act{white-space:nowrap;text-align:right}
//                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
//                 .au-btn-edit:hover{background:#ff914d;color:#fff}
//                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
//                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
//                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
//                 .au-export{position:relative}
//                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
//                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
//                 .au-export-menu button:hover{background:#f1f5f9}
//                 .au-export-menu small{display:block;color:#64748b}
//                 .au-pg button{min-width:32px}
//                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
//                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
//                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
//                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
//                 .au-modal-body{padding:18px 22px}
//                 .au-modal-foot{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
//                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
//             `}</style>

//             <div className="container-fluid my-4 px-4 au-wrap">
//                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
//                     <div>
//                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
//                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
//                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
//                         </p>
//                     </div>
//                     <div className="d-flex gap-2">
//                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
//                             + Create Page
//                         </Link>
//                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
//                             + Write Blog
//                         </Link>
//                     </div>
//                 </div>

//                 <div className="au-card">
//                     <div className="au-stats">
//                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
//                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
//                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
//                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
//                     </div>

//                     <div className="au-tabs">
//                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
//                             Pages <i>{pageRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
//                             Blogs <i>{blogRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
//                             URL Changes (redirects) <i>{changeRows.length}</i>
//                         </button>
//                     </div>

//                     <div className="au-tool">
//                         <input
//                             type="text"
//                             className="form-control"
//                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
//                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
//                             value={search}
//                             onChange={(event) => setSearch(event.target.value)}
//                         />
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
//                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
//                                 {typeOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab === "pages" && typeFilter === "Gallery page" && (
//                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
//                                 <option value="">Gallery: All galleries</option>
//                                 {galleryOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
//                             <option value="">Status: All</option>
//                             {statusOptions.map((option) => (
//                                 <option key={option} value={option}>{option}</option>
//                             ))}
//                         </select>
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
//                                 {DATE_PRESETS.map((option) => (
//                                     <option key={option.value} value={option.value}>
//                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
//                                     </option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab !== "changes" && datePreset === "custom" && (
//                             <>
//                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
//                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
//                             </>
//                         )}
//                         <div className="ms-auto d-flex gap-2">
//                             {tab === "changes" && (
//                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
//                                     + Add URL change
//                                 </button>
//                             )}
//                             <div className="au-export" ref={exportRef}>
//                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
//                                     Export to Excel
//                                 </button>
//                                 {exportOpen && (
//                                     <div className="au-export-menu">
//                                         <button type="button" onClick={() => exportExcel("view")}>
//                                             Current view
//                                             <small>{filtered.length} {noun} with filters applied</small>
//                                         </button>
//                                         <button type="button" onClick={() => exportExcel("full")}>
//                                             Full list
//                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     <div className="au-chips">
//                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
//                         {hasFilters && (
//                             <>
//                                 {" "}
//                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
//                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
//                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
//                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
//                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
//                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
//                             </>
//                         )}
//                     </div>

//                     {tab === "pages" && galleryProgress.running && (
//                         <div className="au-load">
//                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
//                         </div>
//                     )}

//                     {loading ? (
//                         <div className="text-center py-5">
//                             <div className="spinner-border text-primary" role="status" />
//                         </div>
//                     ) : (
//                         <div className="table-responsive">
//                             {tab === "changes" ? (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Old URL</th>
//                                             <th>New URL</th>
//                                             <th>Type</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => (
//                                                 <tr key={row.key}>
//                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                     <td className="au-url">{row.oldUrl}</td>
//                                                     <td className="au-url">{row.newUrl}</td>
//                                                     <td>{row.code}</td>
//                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
//                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                     <td className="au-act">
//                                                         <a href={`${viewBase}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
//                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             ) : (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Title</th>
//                                             <th>URL</th>
//                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => {
//                                                 const statusClass =
//                                                     row.status === "Published"
//                                                         ? "au-pill-pub"
//                                                         : row.status === "Draft" || row.status === "Pending Approval"
//                                                             ? "au-pill-draft"
//                                                             : "au-pill-other";
//                                                 return (
//                                                     <tr key={row.key}>
//                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                         <td className="fw-semibold">
//                                                             {row.title}
//                                                             {row.group && <span className="au-group">{row.group}</span>}
//                                                         </td>
//                                                         <td className="au-url">
//                                                             {row.url ? (
//                                                                 <>
//                                                                     {row.changed && <span className="au-was">{row.url}</span>}
//                                                                     {row.currentUrl}
//                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
//                                                                         ✎ change
//                                                                     </button>
//                                                                 </>
//                                                             ) : (
//                                                                 <span className="text-muted">No URL slug set</span>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             {tab === "pages" ? (
//                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
//                                                             ) : (
//                                                                 row.writer || <span className="text-muted">-</span>
//                                                             )}
//                                                         </td>
//                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
//                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                         <td className="au-act">
//                                                             {row.url ? (
//                                                                 <a href={`${viewBase}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                             ) : (
//                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
//                                                             )}
//                                                             <Link href={editLink(row)} className="btn btn-sm au-btn-edit me-1">Edit</Link>
//                                                             <button
//                                                                 type="button"
//                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
//                                                                 aria-label="More actions"
//                                                                 data-au-more="true"
//                                                                 onClick={(event) => openMenu(event, row.key)}
//                                                             >
//                                                                 ⋯
//                                                             </button>
//                                                         </td>
//                                                     </tr>
//                                                 );
//                                             })
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     {tab === "pages" && galleryProgress.running
//                                                         ? "Still loading gallery pages…"
//                                                         : `No ${noun} match your search or filters.`}
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             )}
//                         </div>
//                     )}

//                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
//                         <span className="d-flex align-items-center gap-2">
//                             Rows per page:
//                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
//                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
//                             </select>
//                         </span>
//                         <span className="d-flex align-items-center gap-1 au-pg">
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
//                             {pageNumbers.map((n) => (
//                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
//                             ))}
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
//                         </span>
//                     </div>
//                 </div>
//             </div>

//             {rowMenu && menuRow && tab !== "changes" && (
//                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
//                     {menuRow.url && (
//                         <a href={`${viewBase}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
//                     )}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit content</Link>
//                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
//                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit SEO</Link>
//                 </div>
//             )}

//             {modal && (
//                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
//                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
//                         <div className="au-modal-head">
//                             <div>
//                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
//                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
//                             </div>
//                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
//                         </div>
//                         <div className="au-modal-body">
//                             <div className="mb-3">
//                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
//                                 <input
//                                     type="text"
//                                     name="old_url"
//                                     className="form-control"
//                                     value={form.old_url}
//                                     onChange={onFormInput}
//                                     readOnly={modal.lockedOld}
//                                     placeholder="/old-page-url"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-2">
//                                 <label className="form-label fw-semibold">New URL</label>
//                                 <input
//                                     type="text"
//                                     name="new_url"
//                                     className={`form-control ${checkState === "taken" ? "is-invalid" : checkState === "available" && form.new_url.trim() && !(modal.original && form.new_url.trim() === modal.original.new_url.trim()) ? "is-valid" : ""}`}
//                                     value={form.new_url}
//                                     onChange={onFormInput}
//                                     placeholder="/new-page-url"
//                                     autoFocus
//                                     required
//                                 />
//                                 <div className="mt-1" style={{ minHeight: 18 }}>
//                                     {checkMessage && <div className={`small ${checkMessage[0]}`} role={checkState === "taken" ? "alert" : undefined}>{checkState === "taken" ? "⚠ " : checkState === "available" ? "✓ " : ""}{checkMessage[1]}</div>}
//                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
//                                 </div>
//                             </div>
//                             <div className="row g-3 mt-1">
//                                 <div className="col-sm-6">
//                                     <label className="form-label fw-semibold">Redirect type</label>
//                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
//                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
//                                         <option value={302}>302 – Temporary</option>
//                                     </select>
//                                 </div>
//                                 <div className="col-sm-6 d-flex align-items-end">
//                                     <div className="form-check form-switch mb-2">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             id="au-active"
//                                             name="is_active"
//                                             checked={canPublish ? form.is_active : false}
//                                             disabled={!canPublish}
//                                             onChange={onFormInput}
//                                         />
//                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="au-note mt-3">
//                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
//                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
//                             </div>
//                         </div>
//                         <div className="au-modal-foot">
//                             <div className="me-auto d-flex flex-wrap gap-2">
//                                 <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={resetForm}>Reset form</button>
//                                 {modal.mappingId && (
//                                     <button type="button" className="btn btn-outline-danger" disabled={saving} onClick={resetToOriginalUrl}>
//                                         {modal.lockedOld ? "Reset to original URL" : "Delete URL change"}
//                                     </button>
//                                 )}
//                             </div>
//                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
//                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
//                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             )}
//         </AuthMainLayout>
//     );
// };

// export default AllUrlsPage;



// // "use client";

// // import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// // import Link from "next/link";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { cityUrlMap } from "@/utils/cityRoutes";
// // import { downloadXlsx } from "@/utils/simpleXlsx";
// // import {
// //     getCmsAccess,
// //     getDeletePermissionMessage,
// //     getPublishWorkflowMessage,
// // } from "@/utils/cmsAccess";

// // // ---------------------------------------------------------------------------
// // // All Pages & Blogs  (route: /cms/all-urls)
// // //
// // // One screen listing every public URL of hcinterior.in:
// // //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// // //   Blogs tab        -> every blog
// // //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// // //                       existing URL Changes screen uses, is_url_rewrite = true)
// // //
// // // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // // ---------------------------------------------------------------------------

// // const SITE_URL = "https://hcinterior.in";

// // // Same sub-city route list as the public Services Detail page / URL Changes screen.
// // const SUBCITY_PAGE_URLS = [
// //     "/interior-designers-in-noida-sector-150",
// //     "/interior-designers-in-noida-sector-137",
// //     "/interior-designers-in-noida-sector-74",
// //     "/interior-designers-in-noida-sector-75",
// //     "/interior-designers-in-noida-sector-143",
// //     "/interior-designers-in-noida-sector-104",
// //     "/interior-designers-in-noida-sector-50",
// //     "/interior-designers-in-noida-sector-93a",
// //     "/interior-designers-in-noida-sector-128",
// //     "/interior-designers-in-noida-sector-44",
// //     "/interior-designers-in-gurgaon-golf-course-road",
// //     "/interior-designers-in-gurgaon-dlf-phase-1",
// //     "/interior-designers-in-gurgaon-dlf-phase-5",
// //     "/interior-designers-in-gurgaon-sector-56",
// //     "/interior-designers-in-gurgaon-sector-65",
// //     "/interior-designers-in-gurgaon-sohna-road",
// //     "/interior-designers-in-gurgaon-sector-54",
// //     "/interior-designers-in-gurgaon-sector-57",
// //     "/interior-designers-in-delhi-vasant-vihar",
// //     "/interior-designers-in-dwarka",
// //     "/interior-designers-in-delhi-south-extension",
// //     "/interior-designers-in-delhi-greater-kailash",
// //     "/interior-designers-in-delhi-defence-colony",
// //     "/interior-designers-in-delhi-hauz-khas",
// //     "/interior-designers-in-delhi-punjabi-bagh",
// //     "/interior-designers-in-delhi-rohini",
// //     "/interior-designers-in-delhi-janakpuri",
// // ];

// // // Fixed experience-center routes that exist as real folders in src/app.
// // const STATIC_CENTERS = [
// //     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
// //     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
// //     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
// //     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
// //     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// // ];

// // // Every gallery collection. `base` is the same list the website middleware and
// // // /slug-edit use, so URLs built here match the live site.
// // //   source.kind "pc"        -> GET /cms-parent-child/<type>
// // //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// // const GALLERY_SOURCES = [
// //     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
// //     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
// //     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
// //     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
// //     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
// //     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
// //     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
// //     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
// //     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
// //     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
// //     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
// //     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
// //     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
// //     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
// //     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
// //     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
// //     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// // ].map((g) => ({
// //     ...g,
// //     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
// //     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// // }));

// // const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// // const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// // const DATE_PRESETS = [
// //     { value: "", label: "Any time" },
// //     { value: "7", label: "Last 7 days" },
// //     { value: "30", label: "Last 30 days" },
// //     { value: "90", label: "Last 90 days" },
// //     { value: "custom", label: "Custom range" },
// // ];
// // const TYPE_BADGE = {
// //     City: "au-pill-city",
// //     "Sub-city": "au-pill-sub",
// //     "Custom page": "au-pill-custom",
// //     "Basic page": "au-pill-basic",
// //     "Experience Center": "au-pill-exp",
// //     "Gallery page": "au-pill-gallery",
// // };

// // // ------------------------------- helpers -----------------------------------

// // const labelFromPath = (path) => {
// //     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
// //     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// // };

// // const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// // const centerSlugify = (text = "") =>
// //     String(text)
// //         .toLowerCase()
// //         .trim()
// //         .replace(/[^a-z0-9\s-]/g, "")
// //         .replace(/\s+/g, "-")
// //         .replace(/-+/g, "-");

// // const normalizeStatus = (value) => {
// //     const raw = String(value ?? "").trim();
// //     const lower = raw.toLowerCase();
// //     if (!raw) return "Published";
// //     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
// //     if (["draft", "0", "false"].includes(lower)) return "Draft";
// //     if (lower.includes("pending")) return "Pending Approval";
// //     if (lower === "inactive") return "Inactive";
// //     return raw;
// // };

// // const isEnabled = (value) => value === true || value === 1 || value === "1";

// // const toDate = (value) => {
// //     if (!value) return null;
// //     const date = new Date(value);
// //     return Number.isNaN(date.getTime()) ? null : date;
// // };

// // const formatDate = (date) =>
// //     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// // const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// // const toList = (response) => {
// //     const data = response?.data;
// //     if (Array.isArray(data)) return data;
// //     if (Array.isArray(data?.data)) return data.data;
// //     return [];
// // };

// // const errMsg = (error, fallback) => {
// //     const message = error?.response?.data?.message;
// //     return Array.isArray(message) ? message.join(", ") : message || fallback;
// // };

// // // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// // const parsePath = (value) => {
// //     if (!value || typeof value !== "string") return null;
// //     try {
// //         const parsed = new URL(value.trim(), SITE_URL);
// //         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
// //         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
// //     } catch {
// //         return null;
// //     }
// // };

// // const keyOf = (value) => {
// //     const parsed = parsePath(value);
// //     return parsed ? `${parsed.path}${parsed.search}` : "";
// // };

// // // Same alias semantics as the website middleware / URL Changes screen:
// // //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// // //   must match those query values exactly.
// // const prepareRules = (redirects) =>
// //     redirects
// //         .filter((r) => isEnabled(r.is_url_rewrite))
// //         .map((r) => ({
// //             id: r.id,
// //             active: isEnabled(r.is_active),
// //             old: parsePath(r.old_url),
// //             next: parsePath(r.new_url),
// //             raw: r,
// //         }))
// //         .filter((r) => r.old && r.next);

// // const resolveCurrentUrl = (url, rules) => {
// //     let current = parsePath(url);
// //     if (!current) return url;
// //     const active = rules
// //         .filter((r) => r.active)
// //         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
// //     const seen = new Set([`${current.path}${current.search}`]);

// //     for (let hop = 0; hop < 10; hop += 1) {
// //         const params = new URLSearchParams(current.search);
// //         const match = active.find((r) => {
// //             if (r.old.search) {
// //                 if (current.path !== r.old.path) return false;
// //                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
// //                     if (params.get(k) !== v) return false;
// //                 }
// //                 return true;
// //             }
// //             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
// //         });
// //         if (!match) break;

// //         let nextPath;
// //         let nextSearch;
// //         if (match.old.search) {
// //             nextPath = match.next.path;
// //             nextSearch = match.next.search;
// //         } else {
// //             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
// //             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
// //             const merged = new URLSearchParams(match.next.search);
// //             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
// //             const qs = merged.toString();
// //             nextSearch = qs ? `?${qs}` : "";
// //         }
// //         const nextKey = `${nextPath}${nextSearch}`;
// //         if (seen.has(nextKey)) break;
// //         seen.add(nextKey);
// //         current = { path: nextPath, search: nextSearch };
// //     }
// //     return `${current.path}${current.search}`;
// // };

// // // ------------------------------- component ---------------------------------

// // const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// // const AllUrlsPage = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete } = getCmsAccess(user);

// //     // raw data (original URLs, before any URL-change is applied)
// //     const [basePages, setBasePages] = useState([]);
// //     const [galleryRows, setGalleryRows] = useState([]);
// //     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
// //     const [redirects, setRedirects] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

// //     // view state
// //     const [tab, setTab] = useState("pages");
// //     const [search, setSearch] = useState("");
// //     const [typeFilter, setTypeFilter] = useState("");
// //     const [galleryFilter, setGalleryFilter] = useState("");
// //     const [statusFilter, setStatusFilter] = useState("");
// //     const [datePreset, setDatePreset] = useState("");
// //     const [dateFrom, setDateFrom] = useState("");
// //     const [dateTo, setDateTo] = useState("");
// //     const [perPage, setPerPage] = useState(25);
// //     const [currentPage, setCurrentPage] = useState(1);
// //     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
// //     const [exportOpen, setExportOpen] = useState(false);
// //     const exportRef = useRef(null);

// //     // URL-change modal
// //     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
// //     const [form, setForm] = useState(emptyForm);
// //     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
// //     const [saving, setSaving] = useState(false);

// //     const authConfig = useCallback(
// //         (extra = {}) => {
// //             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
// //         },
// //         [authToken]
// //     );

// //     // ----------------------------- data loading -----------------------------

// //     const fetchRedirects = useCallback(async () => {
// //         try {
// //             const response = await api.get("/redirects", authConfig());
// //             setRedirects(toList(response));
// //         } catch (error) {
// //             toast.error(errMsg(error, "Could not load URL changes."));
// //         }
// //     }, [authConfig]);

// //     const loadAll = useCallback(async () => {
// //         setLoading(true);
// //         const results = await Promise.allSettled([
// //             api.get("/cms-pages/all", authConfig()), // 0
// //             api.get("/cms-basic-pages/all", authConfig()), // 1
// //             api.get("/cms-city", authConfig()), // 2
// //             api.get("/cms-blog/all", authConfig()), // 3
// //             api.get("/redirects", authConfig()), // 4
// //             api.get("/cms-experience-center", authConfig()), // 5
// //             api.get("/slug-edit", authConfig()), // 6
// //         ]);
// //         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
// //         const failed = [];
// //         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
// //             (label, index) => {
// //                 if (results[index].status === "rejected") failed.push(label);
// //             }
// //         );
// //         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

// //         const pages = [];
// //         const seen = new Set();
// //         const addPage = (row) => {
// //             const dedupeKey = `${row.type}:${row.url}`;
// //             if (row.url && seen.has(dedupeKey)) return;
// //             if (row.url) seen.add(dedupeKey);
// //             pages.push(row);
// //         };

// //         // Custom pages -> /<slug>   (/cms/pages)
// //         at(0).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `custom-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/${slug}` : "",
// //                 type: "Custom page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/pages",
// //             });
// //         });

// //         // Basic pages -> /p/<slug>   (/cms/basic-pages)
// //         at(1).forEach((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug);
// //             addPage({
// //                 key: `basic-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/p/${slug}` : "",
// //                 type: "Basic page",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/basic-pages",
// //             });
// //         });

// //         // City pages -> cityUrlMap   (/cms/city)
// //         at(2).forEach((item) => {
// //             const cityType = String(item?.city_type || "").trim();
// //             if (!cityType) return;
// //             const lower = cityType.toLowerCase();
// //             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
// //             addPage({
// //                 key: `city-${item.id}`,
// //                 title: item.main_title || labelFromPath(path),
// //                 url: path,
// //                 type: "City",
// //                 status: "Published",
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Sub-city pages (fixed route list)   (/cms/city)
// //         SUBCITY_PAGE_URLS.forEach((path) => {
// //             addPage({
// //                 key: `sub-${path}`,
// //                 title: labelFromPath(path),
// //                 url: path,
// //                 type: "Sub-city",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: "/cms/city",
// //             });
// //         });

// //         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
// //         STATIC_CENTERS.forEach((center) => {
// //             addPage({
// //                 key: `exp-static-${center.url}`,
// //                 title: center.title,
// //                 url: center.url,
// //                 type: "Experience Center",
// //                 status: "Published",
// //                 updated: null,
// //                 editHref: center.editHref,
// //             });
// //         });
// //         at(5).forEach((center) => {
// //             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
// //             if (!slug || slug === "experience-center-") return;
// //             addPage({
// //                 key: `exp-${center.id}`,
// //                 title: center.title || labelFromPath(slug),
// //                 url: `/${slug}`,
// //                 type: "Experience Center",
// //                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
// //                 updated: toDate(center.updated_at || center.created_at),
// //                 editHref: "/cms/custom-experience-center",
// //             });
// //         });

// //         // Blogs -> /blog/<slug>   (/cms/blog)
// //         const blogs = at(3).map((item) => {
// //             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
// //             return {
// //                 key: `blog-${item.id}`,
// //                 title: item.title || labelFromPath(slug) || "Untitled",
// //                 url: slug ? `/blog/${slug}` : "",
// //                 type: "Blog",
// //                 writer: item.writer_name || "",
// //                 status: normalizeStatus(item.status),
// //                 updated: toDate(item.updated_at || item.created_at),
// //                 editHref: "/cms/blog",
// //             };
// //         });

// //         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
// //         setBasePages(pages.sort(byUpdated));
// //         setBlogRowsRaw(blogs.sort(byUpdated));
// //         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
// //         setLoading(false);

// //         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
// //         const slugRows = at(6);
// //         const slugByItem = new Map();
// //         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

// //         setGalleryRows([]);
// //         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
// //         const galleryFailed = [];
// //         let done = 0;

// //         const buildGalleryRows = (gallery, items) =>
// //             items
// //                 .filter((item) => item?.id !== undefined && item?.id !== null)
// //                 .map((item) => {
// //                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
// //                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
// //                     const title =
// //                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
// //                     const inactive = item?.status === false || item?.status === 0;
// //                     return {
// //                         key: `gal-${gallery.entityType}-${item.id}`,
// //                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
// //                         group: gallery.label,
// //                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
// //                         type: "Gallery page",
// //                         status: inactive ? "Inactive" : "Published",
// //                         updated: toDate(slugRow?.updatedAt),
// //                         editHref: gallery.editHref,
// //                     };
// //                 });

// //         await Promise.all(
// //             GALLERY_SOURCES.map(async (gallery) => {
// //                 try {
// //                     const url =
// //                         gallery.source.kind === "portfolio"
// //                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
// //                             : `/cms-parent-child/${gallery.source.type}`;
// //                     const response = await api.get(url, authConfig());
// //                     const rows = buildGalleryRows(gallery, toList(response));
// //                     setGalleryRows((previous) => [...previous, ...rows]);
// //                 } catch {
// //                     galleryFailed.push(gallery.label);
// //                 } finally {
// //                     done += 1;
// //                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
// //                 }
// //             })
// //         );

// //         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
// //         const dynamicRows = slugRows
// //             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
// //             .map((row) => {
// //                 const center = row.entityType.slice("center~".length);
// //                 return {
// //                     key: `gal-${row.entityType}-${row.entityId}`,
// //                     title: `Gallery item #${row.entityId}`,
// //                     group: `${labelFromPath(center)} Gallery`,
// //                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
// //                     type: "Gallery page",
// //                     status: "Published",
// //                     updated: toDate(row.updatedAt),
// //                     editHref: "/cms/custom-experience-center",
// //                 };
// //             });
// //         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

// //         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
// //     }, [authConfig]);

// //     useEffect(() => {
// //         loadAll();
// //     }, [loadAll]);

// //     // ------------------------ derived rows (URL changes applied) ------------

// //     const rules = useMemo(() => prepareRules(redirects), [redirects]);

// //     const decorate = useCallback(
// //         (row) => {
// //             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
// //             const currentUrl = resolveCurrentUrl(row.url, rules);
// //             const ownKey = keyOf(row.url);
// //             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
// //             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
// //         },
// //         [rules]
// //     );

// //     const pageRows = useMemo(
// //         () =>
// //             [...basePages, ...galleryRows]
// //                 .map(decorate)
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [basePages, galleryRows, decorate]
// //     );
// //     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

// //     const changeRows = useMemo(
// //         () =>
// //             redirects
// //                 .filter((r) => isEnabled(r.is_url_rewrite))
// //                 .map((r) => ({
// //                     key: `chg-${r.id}`,
// //                     id: r.id,
// //                     oldUrl: r.old_url,
// //                     newUrl: r.new_url,
// //                     code: Number(r.status_code) === 302 ? 302 : 301,
// //                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
// //                     updated: toDate(r.updated_at || r.created_at),
// //                     raw: r,
// //                 }))
// //                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
// //         [redirects]
// //     );

// //     // ------------------------------ UI effects ------------------------------

// //     useEffect(() => {
// //         const close = () => setRowMenu(null);
// //         const onDown = (event) => {
// //             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
// //             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
// //         };
// //         window.addEventListener("scroll", close, true);
// //         window.addEventListener("resize", close);
// //         document.addEventListener("mousedown", onDown);
// //         return () => {
// //             window.removeEventListener("scroll", close, true);
// //             window.removeEventListener("resize", close);
// //             document.removeEventListener("mousedown", onDown);
// //         };
// //     }, []);

// //     useEffect(() => {
// //         setCurrentPage(1);
// //     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const onKey = (event) => {
// //             if (event.key === "Escape" && !saving) setModal(null);
// //         };
// //         document.addEventListener("keydown", onKey);
// //         return () => document.removeEventListener("keydown", onKey);
// //     }, [modal, saving]);

// //     const switchTab = (next) => {
// //         setTab(next);
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setRowMenu(null);
// //     };

// //     // --------------------------- filtering / paging -------------------------

// //     const writerOptions = useMemo(
// //         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
// //         [blogRows]
// //     );
// //     const galleryOptions = useMemo(
// //         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
// //         [galleryRows]
// //     );

// //     const filterRows = useCallback(
// //         (rows, isBlogs) => {
// //             const query = search.trim().toLowerCase();
// //             let from = null;
// //             let to = null;
// //             if (datePreset === "custom") {
// //                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
// //                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
// //             } else if (datePreset) {
// //                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
// //             }
// //             return rows.filter((row) => {
// //                 if (query) {
// //                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
// //                     if (!haystack.includes(query)) return false;
// //                 }
// //                 if (typeFilter) {
// //                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
// //                 }
// //                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
// //                 if (statusFilter && row.status !== statusFilter) return false;
// //                 if (from || to) {
// //                     if (!row.updated) return false;
// //                     if (from && row.updated < from) return false;
// //                     if (to && row.updated > to) return false;
// //                 }
// //                 return true;
// //             });
// //         },
// //         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
// //     );

// //     const filteredChanges = useMemo(() => {
// //         const query = search.trim().toLowerCase();
// //         return changeRows.filter((row) => {
// //             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
// //             if (statusFilter && row.status !== statusFilter) return false;
// //             return true;
// //         });
// //     }, [changeRows, search, statusFilter]);

// //     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
// //     const filtered = useMemo(() => {
// //         if (tab === "changes") return filteredChanges;
// //         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
// //     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

// //     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
// //     const safePage = Math.min(currentPage, totalPages);
// //     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

// //     const pageNumbers = useMemo(() => {
// //         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
// //         const end = Math.min(totalPages, start + 4);
// //         const list = [];
// //         for (let n = start; n <= end; n += 1) list.push(n);
// //         return list;
// //     }, [safePage, totalPages]);

// //     const stats = useMemo(() => {
// //         const all = [...pageRows, ...blogRows];
// //         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
// //         return {
// //             total: all.length,
// //             published: all.filter((r) => r.status === "Published").length,
// //             draft: all.filter((r) => r.status !== "Published").length,
// //             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
// //         };
// //     }, [pageRows, blogRows]);

// //     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
// //     const clearFilters = () => {
// //         setSearch("");
// //         setTypeFilter("");
// //         setGalleryFilter("");
// //         setStatusFilter("");
// //         setDatePreset("");
// //         setDateFrom("");
// //         setDateTo("");
// //     };

// //     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

// //     // ------------------------------ row actions -----------------------------

// //     const copyUrl = async (url) => {
// //         setRowMenu(null);
// //         try {
// //             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
// //             toast.success("URL copied.");
// //         } catch {
// //             toast.error("Could not copy the URL.");
// //         }
// //     };

// //     const openMenu = (event, key) => {
// //         const rect = event.currentTarget.getBoundingClientRect();
// //         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
// //     };

// //     // ---------------------------- URL-change modal --------------------------

// //     const openChangeForRow = (row) => {
// //         setRowMenu(null);
// //         if (!row?.url) {
// //             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
// //             return;
// //         }
// //         if (row.mapping) {
// //             // This URL already has a change: edit it instead of creating a second one.
// //             const r = row.mapping.raw;
// //             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //             setForm({
// //                 old_url: String(r.old_url || ""),
// //                 new_url: String(r.new_url || ""),
// //                 status_code: Number(r.status_code) === 302 ? 302 : 301,
// //                 is_active: canPublish ? isEnabled(r.is_active) : false,
// //             });
// //             setCheckState("available");
// //             return;
// //         }
// //         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
// //         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeManual = () => {
// //         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
// //         setForm({ ...emptyForm, is_active: canPublish });
// //         setCheckState("idle");
// //     };

// //     const openChangeEdit = (row) => {
// //         const r = row.raw;
// //         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
// //         setForm({
// //             old_url: String(r.old_url || ""),
// //             new_url: String(r.new_url || ""),
// //             status_code: Number(r.status_code) === 302 ? 302 : 301,
// //             is_active: canPublish ? isEnabled(r.is_active) : false,
// //         });
// //         setCheckState("available");
// //     };

// //     const onFormInput = (event) => {
// //         const { name, value, checked, type } = event.target;
// //         setForm((previous) => ({
// //             ...previous,
// //             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
// //         }));
// //     };

// //     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
// //     useEffect(() => {
// //         if (!modal) return undefined;
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();
// //         if (!oldUrl || !newUrl || oldUrl === newUrl) {
// //             setCheckState("idle");
// //             return undefined;
// //         }
// //         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
// //             setCheckState("available");
// //             return undefined;
// //         }
// //         setCheckState("checking");
// //         let cancelled = false;
// //         const timer = setTimeout(async () => {
// //             try {
// //                 const params = { old_url: oldUrl, new_url: newUrl };
// //                 if (modal.mappingId) params.excludeId = modal.mappingId;
// //                 const response = await api.get("/redirects/check", { ...authConfig(), params });
// //                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
// //             } catch {
// //                 if (!cancelled) setCheckState("error");
// //             }
// //         }, 350);
// //         return () => {
// //             cancelled = true;
// //             clearTimeout(timer);
// //         };
// //     }, [modal, form.old_url, form.new_url, authConfig]);

// //     const saveChange = async (event) => {
// //         event.preventDefault();
// //         const oldUrl = form.old_url.trim();
// //         const newUrl = form.new_url.trim();

// //         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
// //             return toast.error("Enter both URLs as internal paths beginning with /.");
// //         }
// //         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
// //         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

// //         const unchanged =
// //             modal?.original &&
// //             oldUrl === modal.original.old_url.trim() &&
// //             newUrl === modal.original.new_url.trim();
// //         if (!unchanged) {
// //             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
// //             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
// //             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
// //         }
// //         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

// //         const payload = {
// //             old_url: oldUrl,
// //             new_url: newUrl,
// //             status_code: Number(form.status_code),
// //             is_active: canPublish ? form.is_active : false,
// //             is_url_rewrite: true,
// //         };

// //         setSaving(true);
// //         try {
// //             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
// //             if (modal.mappingId) {
// //                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
// //                 toast.success("URL change updated.");
// //             } else {
// //                 await api.post("/redirects", payload, authConfig());
// //                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
// //             }
// //             await fetchRedirects();
// //             setModal(null);
// //         } catch (error) {
// //             toast.error(errMsg(error, "Unable to save this URL change."));
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const deleteChange = async (row) => {
// //         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
// //         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
// //         try {
// //             await api.delete(`/redirects/${row.id}`, authConfig());
// //             await fetchRedirects();
// //             toast.success("URL change deleted.");
// //         } catch (error) {
// //             toast.error(errMsg(error, "Failed to delete URL change."));
// //         }
// //     };

// //     // ------------------------------ Excel export ----------------------------

// //     const full = (url) => (url ? `${SITE_URL}${url}` : "");
// //     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
// //     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
// //     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
// //     const pageSheet = (rows) => [
// //         PAGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
// //     ];
// //     const blogSheet = (rows) => [
// //         BLOG_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
// //     ];
// //     const changeSheet = (rows) => [
// //         CHANGE_HEAD,
// //         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
// //     ];
// //     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
// //     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
// //     const changeWidths = [6, 50, 50, 14, 12, 14];

// //     const exportExcel = (mode) => {
// //         setExportOpen(false);
// //         try {
// //             const stamp = new Date().toISOString().slice(0, 10);
// //             if (mode === "full") {
// //                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
// //                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
// //                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
// //                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
// //                 ]);
// //             } else if (tab === "blogs") {
// //                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
// //             } else if (tab === "changes") {
// //                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
// //             } else {
// //                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
// //             }
// //             toast.success("Excel file downloaded.");
// //         } catch (error) {
// //             console.error("Excel export failed:", error);
// //             toast.error("Could not create the Excel file.");
// //         }
// //     };

// //     // ------------------------------- render ---------------------------------

// //     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
// //     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
// //     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
// //     const colSpan = 7;

// //     const checkMessage = {
// //         checking: ["text-muted", "Checking…"],
// //         available: ["text-success", "This URL change is available."],
// //         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
// //         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
// //     }[checkState];

// //     return (
// //         <AuthMainLayout>
// //             <style>{`
// //                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
// //                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
// //                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
// //                 .au-stat b{display:block;font-size:20px}
// //                 .au-stat span{color:#64748b;font-size:12px}
// //                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
// //                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
// //                 .au-tab:hover{color:#ff914d}
// //                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
// //                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
// //                 .au-tab.on i{background:#fff4ed;color:#ff914d}
// //                 .au-tab-right{margin-left:auto}
// //                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
// //                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
// //                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
// //                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
// //                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
// //                 .au-table td{vertical-align:middle}
// //                 .au-table tbody tr:hover td{background:#fffaf6}
// //                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
// //                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
// //                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
// //                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
// //                 .au-table tr:hover .au-edit-url{opacity:1}
// //                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
// //                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
// //                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
// //                 .au-pill-custom{background:#fef3c7;color:#92400e}
// //                 .au-pill-basic{background:#f1f5f9;color:#475569}
// //                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
// //                 .au-pill-gallery{background:#fce7f3;color:#be185d}
// //                 .au-pill-pub{background:#dcfce7;color:#15803d}
// //                 .au-pill-draft{background:#fef9c3;color:#a16207}
// //                 .au-pill-other{background:#fee2e2;color:#b91c1c}
// //                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
// //                 .au-act{white-space:nowrap;text-align:right}
// //                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
// //                 .au-btn-edit:hover{background:#ff914d;color:#fff}
// //                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
// //                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
// //                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
// //                 .au-export{position:relative}
// //                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
// //                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
// //                 .au-export-menu button:hover{background:#f1f5f9}
// //                 .au-export-menu small{display:block;color:#64748b}
// //                 .au-pg button{min-width:32px}
// //                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
// //                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
// //                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
// //                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
// //                 .au-modal-body{padding:18px 22px}
// //                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
// //                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
// //             `}</style>

// //             <div className="container-fluid my-4 px-4 au-wrap">
// //                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
// //                     <div>
// //                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
// //                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
// //                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
// //                         </p>
// //                     </div>
// //                     <div className="d-flex gap-2">
// //                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
// //                             + Create Page
// //                         </Link>
// //                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
// //                             + Write Blog
// //                         </Link>
// //                     </div>
// //                 </div>

// //                 <div className="au-card">
// //                     <div className="au-stats">
// //                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
// //                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
// //                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
// //                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
// //                     </div>

// //                     <div className="au-tabs">
// //                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
// //                             Pages <i>{pageRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
// //                             Blogs <i>{blogRows.length}</i>
// //                         </button>
// //                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
// //                             URL Changes (redirects) <i>{changeRows.length}</i>
// //                         </button>
// //                     </div>

// //                     <div className="au-tool">
// //                         <input
// //                             type="text"
// //                             className="form-control"
// //                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
// //                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
// //                             value={search}
// //                             onChange={(event) => setSearch(event.target.value)}
// //                         />
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
// //                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
// //                                 {typeOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab === "pages" && typeFilter === "Gallery page" && (
// //                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
// //                                 <option value="">Gallery: All galleries</option>
// //                                 {galleryOptions.map((option) => (
// //                                     <option key={option} value={option}>{option}</option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
// //                             <option value="">Status: All</option>
// //                             {statusOptions.map((option) => (
// //                                 <option key={option} value={option}>{option}</option>
// //                             ))}
// //                         </select>
// //                         {tab !== "changes" && (
// //                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
// //                                 {DATE_PRESETS.map((option) => (
// //                                     <option key={option.value} value={option.value}>
// //                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
// //                                     </option>
// //                                 ))}
// //                             </select>
// //                         )}
// //                         {tab !== "changes" && datePreset === "custom" && (
// //                             <>
// //                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
// //                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
// //                             </>
// //                         )}
// //                         <div className="ms-auto d-flex gap-2">
// //                             {tab === "changes" && (
// //                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
// //                                     + Add URL change
// //                                 </button>
// //                             )}
// //                             <div className="au-export" ref={exportRef}>
// //                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
// //                                     Export to Excel
// //                                 </button>
// //                                 {exportOpen && (
// //                                     <div className="au-export-menu">
// //                                         <button type="button" onClick={() => exportExcel("view")}>
// //                                             Current view
// //                                             <small>{filtered.length} {noun} with filters applied</small>
// //                                         </button>
// //                                         <button type="button" onClick={() => exportExcel("full")}>
// //                                             Full list
// //                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
// //                                         </button>
// //                                     </div>
// //                                 )}
// //                             </div>
// //                         </div>
// //                     </div>

// //                     <div className="au-chips">
// //                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
// //                         {hasFilters && (
// //                             <>
// //                                 {" "}
// //                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
// //                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
// //                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
// //                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
// //                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
// //                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
// //                             </>
// //                         )}
// //                     </div>

// //                     {tab === "pages" && galleryProgress.running && (
// //                         <div className="au-load">
// //                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
// //                         </div>
// //                     )}

// //                     {loading ? (
// //                         <div className="text-center py-5">
// //                             <div className="spinner-border text-primary" role="status" />
// //                         </div>
// //                     ) : (
// //                         <div className="table-responsive">
// //                             {tab === "changes" ? (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Old URL</th>
// //                                             <th>New URL</th>
// //                                             <th>Type</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => (
// //                                                 <tr key={row.key}>
// //                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                     <td className="au-url">{row.oldUrl}</td>
// //                                                     <td className="au-url">{row.newUrl}</td>
// //                                                     <td>{row.code}</td>
// //                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
// //                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                     <td className="au-act">
// //                                                         <a href={`${SITE_URL}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
// //                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
// //                                                     </td>
// //                                                 </tr>
// //                                             ))
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             ) : (
// //                                 <table className="table table-hover align-middle mb-0 au-table">
// //                                     <thead>
// //                                         <tr>
// //                                             <th style={{ width: 48 }}>#</th>
// //                                             <th>Title</th>
// //                                             <th>URL</th>
// //                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
// //                                             <th>Status</th>
// //                                             <th>Last updated</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visible.length > 0 ? (
// //                                             visible.map((row, index) => {
// //                                                 const statusClass =
// //                                                     row.status === "Published"
// //                                                         ? "au-pill-pub"
// //                                                         : row.status === "Draft" || row.status === "Pending Approval"
// //                                                             ? "au-pill-draft"
// //                                                             : "au-pill-other";
// //                                                 return (
// //                                                     <tr key={row.key}>
// //                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
// //                                                         <td className="fw-semibold">
// //                                                             {row.title}
// //                                                             {row.group && <span className="au-group">{row.group}</span>}
// //                                                         </td>
// //                                                         <td className="au-url">
// //                                                             {row.url ? (
// //                                                                 <>
// //                                                                     {row.changed && <span className="au-was">{row.url}</span>}
// //                                                                     {row.currentUrl}
// //                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
// //                                                                         ✎ change
// //                                                                     </button>
// //                                                                 </>
// //                                                             ) : (
// //                                                                 <span className="text-muted">No URL slug set</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td>
// //                                                             {tab === "pages" ? (
// //                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
// //                                                             ) : (
// //                                                                 row.writer || <span className="text-muted">-</span>
// //                                                             )}
// //                                                         </td>
// //                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
// //                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
// //                                                         <td className="au-act">
// //                                                             {row.url ? (
// //                                                                 <a href={`${SITE_URL}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
// //                                                             ) : (
// //                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
// //                                                             )}
// //                                                             <Link href={row.editHref} className="btn btn-sm au-btn-edit me-1">Edit</Link>
// //                                                             <button
// //                                                                 type="button"
// //                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
// //                                                                 aria-label="More actions"
// //                                                                 data-au-more="true"
// //                                                                 onClick={(event) => openMenu(event, row.key)}
// //                                                             >
// //                                                                 ⋯
// //                                                             </button>
// //                                                         </td>
// //                                                     </tr>
// //                                                 );
// //                                             })
// //                                         ) : (
// //                                             <tr>
// //                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
// //                                                     {tab === "pages" && galleryProgress.running
// //                                                         ? "Still loading gallery pages…"
// //                                                         : `No ${noun} match your search or filters.`}
// //                                                 </td>
// //                                             </tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             )}
// //                         </div>
// //                     )}

// //                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
// //                         <span className="d-flex align-items-center gap-2">
// //                             Rows per page:
// //                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
// //                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
// //                             </select>
// //                         </span>
// //                         <span className="d-flex align-items-center gap-1 au-pg">
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
// //                             {pageNumbers.map((n) => (
// //                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
// //                             ))}
// //                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
// //                         </span>
// //                     </div>
// //                 </div>
// //             </div>

// //             {rowMenu && menuRow && tab !== "changes" && (
// //                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
// //                     {menuRow.url && (
// //                         <a href={`${SITE_URL}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
// //                     )}
// //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit content</Link>
// //                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
// //                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
// //                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit SEO</Link>
// //                 </div>
// //             )}

// //             {modal && (
// //                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
// //                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
// //                         <div className="au-modal-head">
// //                             <div>
// //                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
// //                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
// //                             </div>
// //                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
// //                         </div>
// //                         <div className="au-modal-body">
// //                             <div className="mb-3">
// //                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
// //                                 <input
// //                                     type="text"
// //                                     name="old_url"
// //                                     className="form-control"
// //                                     value={form.old_url}
// //                                     onChange={onFormInput}
// //                                     readOnly={modal.lockedOld}
// //                                     placeholder="/old-page-url"
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="mb-2">
// //                                 <label className="form-label fw-semibold">New URL</label>
// //                                 <input
// //                                     type="text"
// //                                     name="new_url"
// //                                     className="form-control"
// //                                     value={form.new_url}
// //                                     onChange={onFormInput}
// //                                     placeholder="/new-page-url"
// //                                     autoFocus
// //                                     required
// //                                 />
// //                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
// //                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
// //                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
// //                                 </div>
// //                             </div>
// //                             <div className="row g-3 mt-1">
// //                                 <div className="col-sm-6">
// //                                     <label className="form-label fw-semibold">Redirect type</label>
// //                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
// //                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
// //                                         <option value={302}>302 – Temporary</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="col-sm-6 d-flex align-items-end">
// //                                     <div className="form-check form-switch mb-2">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             id="au-active"
// //                                             name="is_active"
// //                                             checked={canPublish ? form.is_active : false}
// //                                             disabled={!canPublish}
// //                                             onChange={onFormInput}
// //                                         />
// //                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                             <div className="au-note mt-3">
// //                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
// //                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
// //                             </div>
// //                         </div>
// //                         <div className="au-modal-foot">
// //                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
// //                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
// //                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>
// //             )}
// //         </AuthMainLayout>
// //     );
// // };

// // export default AllUrlsPage;




// "use client";

// import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { cityUrlMap } from "@/utils/cityRoutes";
// import { downloadXlsx } from "@/utils/simpleXlsx";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// // ---------------------------------------------------------------------------
// // All Pages & Blogs  (route: /cms/all-urls)
// //
// // One screen listing every public URL of hcinterior.in:
// //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// //   Blogs tab        -> every blog
// //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// //                       existing URL Changes screen uses, is_url_rewrite = true)
// //
// // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // ---------------------------------------------------------------------------

// const SITE_URL = "https://hcinterior.in";

// // Where "View" links open: localhost / LAN while developing, live site otherwise.
// const LIVE_SITE_URL = "https://hcinterior.in";
// const getViewBase = () => {
//     if (typeof window === "undefined") return LIVE_SITE_URL;
//     const host = window.location.hostname;
//     const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
//     return isLocal ? window.location.origin : LIVE_SITE_URL;
// };

// // "Edit" / "Edit content" / "Edit SEO" -> target CMS page + ?highlight=<title> (handled by SearchHighlighter)
// const editLink = (row) => {
//     const base = row?.editHref || "#";
//     const sep = base.includes("?") ? "&" : "?";
//     return `${base}${sep}highlight=${encodeURIComponent(row?.title || "")}`;
// };

// // Same sub-city route list as the public Services Detail page / URL Changes screen.
// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150",
//     "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74",
//     "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143",
//     "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50",
//     "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128",
//     "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road",
//     "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5",
//     "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65",
//     "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54",
//     "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar",
//     "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension",
//     "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony",
//     "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh",
//     "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// // Fixed experience-center routes that exist as real folders in src/app.
// const STATIC_CENTERS = [
//     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
//     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
//     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
//     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
//     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
//     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// ];

// // Every gallery collection. `base` is the same list the website middleware and
// // /slug-edit use, so URLs built here match the live site.
// //   source.kind "pc"        -> GET /cms-parent-child/<type>
// //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// const GALLERY_SOURCES = [
//     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
//     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
//     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
//     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
//     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
//     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
//     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
//     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
//     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
//     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
//     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
//     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
//     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
//     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
//     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
//     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
//     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// ].map((g) => ({
//     ...g,
//     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
//     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// }));

// const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// const DATE_PRESETS = [
//     { value: "", label: "Any time" },
//     { value: "7", label: "Last 7 days" },
//     { value: "30", label: "Last 30 days" },
//     { value: "90", label: "Last 90 days" },
//     { value: "custom", label: "Custom range" },
// ];
// const TYPE_BADGE = {
//     City: "au-pill-city",
//     "Sub-city": "au-pill-sub",
//     "Custom page": "au-pill-custom",
//     "Basic page": "au-pill-basic",
//     "Experience Center": "au-pill-exp",
//     "Gallery page": "au-pill-gallery",
// };

// // ------------------------------- helpers -----------------------------------

// const labelFromPath = (path) => {
//     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
//     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// };

// const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// const centerSlugify = (text = "") =>
//     String(text)
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const normalizeStatus = (value) => {
//     const raw = String(value ?? "").trim();
//     const lower = raw.toLowerCase();
//     if (!raw) return "Published";
//     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
//     if (["draft", "0", "false"].includes(lower)) return "Draft";
//     if (lower.includes("pending")) return "Pending Approval";
//     if (lower === "inactive") return "Inactive";
//     return raw;
// };

// const isEnabled = (value) => value === true || value === 1 || value === "1";

// const toDate = (value) => {
//     if (!value) return null;
//     const date = new Date(value);
//     return Number.isNaN(date.getTime()) ? null : date;
// };

// const formatDate = (date) =>
//     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// const toList = (response) => {
//     const data = response?.data;
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.data)) return data.data;
//     return [];
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message) ? message.join(", ") : message || fallback;
// };

// // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// const parsePath = (value) => {
//     if (!value || typeof value !== "string") return null;
//     try {
//         const parsed = new URL(value.trim(), SITE_URL);
//         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
//         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
//     } catch {
//         return null;
//     }
// };

// const keyOf = (value) => {
//     const parsed = parsePath(value);
//     return parsed ? `${parsed.path}${parsed.search}` : "";
// };

// // Same alias semantics as the website middleware / URL Changes screen:
// //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// //   must match those query values exactly.
// const prepareRules = (redirects) =>
//     redirects
//         .filter((r) => isEnabled(r.is_url_rewrite))
//         .map((r) => ({
//             id: r.id,
//             active: isEnabled(r.is_active),
//             old: parsePath(r.old_url),
//             next: parsePath(r.new_url),
//             raw: r,
//         }))
//         .filter((r) => r.old && r.next);

// const resolveCurrentUrl = (url, rules) => {
//     let current = parsePath(url);
//     if (!current) return url;
//     const active = rules
//         .filter((r) => r.active)
//         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
//     const seen = new Set([`${current.path}${current.search}`]);

//     for (let hop = 0; hop < 10; hop += 1) {
//         const params = new URLSearchParams(current.search);
//         const match = active.find((r) => {
//             if (r.old.search) {
//                 if (current.path !== r.old.path) return false;
//                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
//                     if (params.get(k) !== v) return false;
//                 }
//                 return true;
//             }
//             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
//         });
//         if (!match) break;

//         let nextPath;
//         let nextSearch;
//         if (match.old.search) {
//             nextPath = match.next.path;
//             nextSearch = match.next.search;
//         } else {
//             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
//             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
//             const merged = new URLSearchParams(match.next.search);
//             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
//             const qs = merged.toString();
//             nextSearch = qs ? `?${qs}` : "";
//         }
//         const nextKey = `${nextPath}${nextSearch}`;
//         if (seen.has(nextKey)) break;
//         seen.add(nextKey);
//         current = { path: nextPath, search: nextSearch };
//     }
//     return `${current.path}${current.search}`;
// };

// // ------------------------------- component ---------------------------------

// const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// const AllUrlsPage = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // raw data (original URLs, before any URL-change is applied)
//     const [basePages, setBasePages] = useState([]);
//     const [galleryRows, setGalleryRows] = useState([]);
//     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
//     const [redirects, setRedirects] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

//     // view state
//     const [tab, setTab] = useState("pages");
//     const [search, setSearch] = useState("");
//     const [typeFilter, setTypeFilter] = useState("");
//     const [galleryFilter, setGalleryFilter] = useState("");
//     const [statusFilter, setStatusFilter] = useState("");
//     const [datePreset, setDatePreset] = useState("");
//     const [dateFrom, setDateFrom] = useState("");
//     const [dateTo, setDateTo] = useState("");
//     const [perPage, setPerPage] = useState(25);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
//     const [viewBase, setViewBase] = useState(LIVE_SITE_URL);
//     useEffect(() => { setViewBase(getViewBase()); }, []);
//     const [exportOpen, setExportOpen] = useState(false);
//     const exportRef = useRef(null);

//     // URL-change modal
//     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
//     const [form, setForm] = useState(emptyForm);
//     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
//     const [saving, setSaving] = useState(false);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
//         },
//         [authToken]
//     );

//     // ----------------------------- data loading -----------------------------

//     const fetchRedirects = useCallback(async () => {
//         try {
//             const response = await api.get("/redirects", authConfig());
//             setRedirects(toList(response));
//         } catch (error) {
//             toast.error(errMsg(error, "Could not load URL changes."));
//         }
//     }, [authConfig]);

//     const loadAll = useCallback(async () => {
//         setLoading(true);
//         const results = await Promise.allSettled([
//             api.get("/cms-pages/all", authConfig()), // 0
//             api.get("/cms-basic-pages/all", authConfig()), // 1
//             api.get("/cms-city", authConfig()), // 2
//             api.get("/cms-blog/all", authConfig()), // 3
//             api.get("/redirects", authConfig()), // 4
//             api.get("/cms-experience-center", authConfig()), // 5
//             api.get("/slug-edit", authConfig()), // 6
//         ]);
//         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
//         const failed = [];
//         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
//             (label, index) => {
//                 if (results[index].status === "rejected") failed.push(label);
//             }
//         );
//         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

//         const pages = [];
//         const seen = new Set();
//         const addPage = (row) => {
//             const dedupeKey = `${row.type}:${row.url}`;
//             if (row.url && seen.has(dedupeKey)) return;
//             if (row.url) seen.add(dedupeKey);
//             pages.push(row);
//         };

//         // Custom pages -> /<slug>   (/cms/pages)
//         at(0).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `custom-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/${slug}` : "",
//                 type: "Custom page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/pages",
//             });
//         });

//         // Basic pages -> /p/<slug>   (/cms/basic-pages)
//         at(1).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `basic-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/p/${slug}` : "",
//                 type: "Basic page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/basic-pages",
//             });
//         });

//         // City pages -> cityUrlMap   (/cms/city)
//         at(2).forEach((item) => {
//             const cityType = String(item?.city_type || "").trim();
//             if (!cityType) return;
//             const lower = cityType.toLowerCase();
//             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
//             addPage({
//                 key: `city-${item.id}`,
//                 title: item.main_title || labelFromPath(path),
//                 url: path,
//                 type: "City",
//                 status: "Published",
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/city",
//             });
//         });

//         // Sub-city pages (fixed route list)   (/cms/city)
//         SUBCITY_PAGE_URLS.forEach((path) => {
//             addPage({
//                 key: `sub-${path}`,
//                 title: labelFromPath(path),
//                 url: path,
//                 type: "Sub-city",
//                 status: "Published",
//                 updated: null,
//                 editHref: "/cms/city",
//             });
//         });

//         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
//         STATIC_CENTERS.forEach((center) => {
//             addPage({
//                 key: `exp-static-${center.url}`,
//                 title: center.title,
//                 url: center.url,
//                 type: "Experience Center",
//                 status: "Published",
//                 updated: null,
//                 editHref: center.editHref,
//             });
//         });
//         at(5).forEach((center) => {
//             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
//             if (!slug || slug === "experience-center-") return;
//             addPage({
//                 key: `exp-${center.id}`,
//                 title: center.title || labelFromPath(slug),
//                 url: `/${slug}`,
//                 type: "Experience Center",
//                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
//                 updated: toDate(center.updated_at || center.created_at),
//                 editHref: "/cms/custom-experience-center",
//             });
//         });

//         // Blogs -> /blog/<slug>   (/cms/blog)
//         const blogs = at(3).map((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
//             return {
//                 key: `blog-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/blog/${slug}` : "",
//                 type: "Blog",
//                 writer: item.writer_name || "",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/blog",
//             };
//         });

//         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
//         setBasePages(pages.sort(byUpdated));
//         setBlogRowsRaw(blogs.sort(byUpdated));
//         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
//         setLoading(false);

//         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
//         const slugRows = at(6);
//         const slugByItem = new Map();
//         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

//         setGalleryRows([]);
//         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
//         const galleryFailed = [];
//         let done = 0;

//         const buildGalleryRows = (gallery, items) =>
//             items
//                 .filter((item) => item?.id !== undefined && item?.id !== null)
//                 .map((item) => {
//                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
//                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
//                     const title =
//                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
//                     const inactive = item?.status === false || item?.status === 0;
//                     return {
//                         key: `gal-${gallery.entityType}-${item.id}`,
//                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
//                         group: gallery.label,
//                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
//                         type: "Gallery page",
//                         status: inactive ? "Inactive" : "Published",
//                         updated: toDate(slugRow?.updatedAt),
//                         editHref: gallery.editHref,
//                     };
//                 });

//         await Promise.all(
//             GALLERY_SOURCES.map(async (gallery) => {
//                 try {
//                     const url =
//                         gallery.source.kind === "portfolio"
//                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
//                             : `/cms-parent-child/${gallery.source.type}`;
//                     const response = await api.get(url, authConfig());
//                     const rows = buildGalleryRows(gallery, toList(response));
//                     setGalleryRows((previous) => [...previous, ...rows]);
//                 } catch {
//                     galleryFailed.push(gallery.label);
//                 } finally {
//                     done += 1;
//                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
//                 }
//             })
//         );

//         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
//         const dynamicRows = slugRows
//             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
//             .map((row) => {
//                 const center = row.entityType.slice("center~".length);
//                 return {
//                     key: `gal-${row.entityType}-${row.entityId}`,
//                     title: `Gallery item #${row.entityId}`,
//                     group: `${labelFromPath(center)} Gallery`,
//                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
//                     type: "Gallery page",
//                     status: "Published",
//                     updated: toDate(row.updatedAt),
//                     editHref: "/cms/custom-experience-center",
//                 };
//             });
//         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

//         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
//     }, [authConfig]);

//     useEffect(() => {
//         loadAll();
//     }, [loadAll]);

//     // ------------------------ derived rows (URL changes applied) ------------

//     const rules = useMemo(() => prepareRules(redirects), [redirects]);

//     const decorate = useCallback(
//         (row) => {
//             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
//             const currentUrl = resolveCurrentUrl(row.url, rules);
//             const ownKey = keyOf(row.url);
//             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
//             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
//         },
//         [rules]
//     );

//     const pageRows = useMemo(
//         () =>
//             [...basePages, ...galleryRows]
//                 .map(decorate)
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [basePages, galleryRows, decorate]
//     );
//     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

//     const changeRows = useMemo(
//         () =>
//             redirects
//                 .filter((r) => isEnabled(r.is_url_rewrite))
//                 .map((r) => ({
//                     key: `chg-${r.id}`,
//                     id: r.id,
//                     oldUrl: r.old_url,
//                     newUrl: r.new_url,
//                     code: Number(r.status_code) === 302 ? 302 : 301,
//                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
//                     updated: toDate(r.updated_at || r.created_at),
//                     raw: r,
//                 }))
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [redirects]
//     );

//     // ------------------------------ UI effects ------------------------------

//     useEffect(() => {
//         const close = () => setRowMenu(null);
//         const onDown = (event) => {
//             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
//             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
//         };
//         window.addEventListener("scroll", close, true);
//         window.addEventListener("resize", close);
//         document.addEventListener("mousedown", onDown);
//         return () => {
//             window.removeEventListener("scroll", close, true);
//             window.removeEventListener("resize", close);
//             document.removeEventListener("mousedown", onDown);
//         };
//     }, []);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

//     useEffect(() => {
//         if (!modal) return undefined;
//         const onKey = (event) => {
//             if (event.key === "Escape" && !saving) setModal(null);
//         };
//         document.addEventListener("keydown", onKey);
//         return () => document.removeEventListener("keydown", onKey);
//     }, [modal, saving]);

//     const switchTab = (next) => {
//         setTab(next);
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setRowMenu(null);
//     };

//     // --------------------------- filtering / paging -------------------------

//     const writerOptions = useMemo(
//         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
//         [blogRows]
//     );
//     const galleryOptions = useMemo(
//         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
//         [galleryRows]
//     );

//     const filterRows = useCallback(
//         (rows, isBlogs) => {
//             const query = search.trim().toLowerCase();
//             let from = null;
//             let to = null;
//             if (datePreset === "custom") {
//                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
//                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
//             } else if (datePreset) {
//                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
//             }
//             return rows.filter((row) => {
//                 if (query) {
//                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
//                     if (!haystack.includes(query)) return false;
//                 }
//                 if (typeFilter) {
//                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
//                 }
//                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
//                 if (statusFilter && row.status !== statusFilter) return false;
//                 if (from || to) {
//                     if (!row.updated) return false;
//                     if (from && row.updated < from) return false;
//                     if (to && row.updated > to) return false;
//                 }
//                 return true;
//             });
//         },
//         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
//     );

//     const filteredChanges = useMemo(() => {
//         const query = search.trim().toLowerCase();
//         return changeRows.filter((row) => {
//             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
//             if (statusFilter && row.status !== statusFilter) return false;
//             return true;
//         });
//     }, [changeRows, search, statusFilter]);

//     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
//     const filtered = useMemo(() => {
//         if (tab === "changes") return filteredChanges;
//         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
//     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
//     const safePage = Math.min(currentPage, totalPages);
//     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

//     const pageNumbers = useMemo(() => {
//         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
//         const end = Math.min(totalPages, start + 4);
//         const list = [];
//         for (let n = start; n <= end; n += 1) list.push(n);
//         return list;
//     }, [safePage, totalPages]);

//     const stats = useMemo(() => {
//         const all = [...pageRows, ...blogRows];
//         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
//         return {
//             total: all.length,
//             published: all.filter((r) => r.status === "Published").length,
//             draft: all.filter((r) => r.status !== "Published").length,
//             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
//         };
//     }, [pageRows, blogRows]);

//     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
//     const clearFilters = () => {
//         setSearch("");
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setDatePreset("");
//         setDateFrom("");
//         setDateTo("");
//     };

//     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

//     // ------------------------------ row actions -----------------------------

//     const copyUrl = async (url) => {
//         setRowMenu(null);
//         try {
//             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
//             toast.success("URL copied.");
//         } catch {
//             toast.error("Could not copy the URL.");
//         }
//     };

//     const openMenu = (event, key) => {
//         const rect = event.currentTarget.getBoundingClientRect();
//         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
//     };

//     // ---------------------------- URL-change modal --------------------------

//     const openChangeForRow = (row) => {
//         setRowMenu(null);
//         if (!row?.url) {
//             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
//             return;
//         }
//         if (row.mapping) {
//             // This URL already has a change: edit it instead of creating a second one.
//             const r = row.mapping.raw;
//             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
//             setForm({
//                 old_url: String(r.old_url || ""),
//                 new_url: String(r.new_url || ""),
//                 status_code: Number(r.status_code) === 302 ? 302 : 301,
//                 is_active: canPublish ? isEnabled(r.is_active) : false,
//             });
//             setCheckState("available");
//             return;
//         }
//         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
//         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
//         setCheckState("idle");
//     };

//     const openChangeManual = () => {
//         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
//         setForm({ ...emptyForm, is_active: canPublish });
//         setCheckState("idle");
//     };

//     const openChangeEdit = (row) => {
//         const r = row.raw;
//         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
//         setForm({
//             old_url: String(r.old_url || ""),
//             new_url: String(r.new_url || ""),
//             status_code: Number(r.status_code) === 302 ? 302 : 301,
//             is_active: canPublish ? isEnabled(r.is_active) : false,
//         });
//         setCheckState("available");
//     };

//     const onFormInput = (event) => {
//         const { name, value, checked, type } = event.target;
//         setForm((previous) => ({
//             ...previous,
//             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
//         }));
//     };

//     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
//     useEffect(() => {
//         if (!modal) return undefined;
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();
//         if (!oldUrl || !newUrl || oldUrl === newUrl) {
//             setCheckState("idle");
//             return undefined;
//         }
//         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
//             setCheckState("available");
//             return undefined;
//         }
//         setCheckState("checking");
//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             try {
//                 const params = { old_url: oldUrl, new_url: newUrl };
//                 if (modal.mappingId) params.excludeId = modal.mappingId;
//                 const response = await api.get("/redirects/check", { ...authConfig(), params });
//                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
//             } catch {
//                 if (!cancelled) setCheckState("error");
//             }
//         }, 350);
//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [modal, form.old_url, form.new_url, authConfig]);

//     const saveChange = async (event) => {
//         event.preventDefault();
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error("Enter both URLs as internal paths beginning with /.");
//         }
//         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
//         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

//         const unchanged =
//             modal?.original &&
//             oldUrl === modal.original.old_url.trim() &&
//             newUrl === modal.original.new_url.trim();
//         if (!unchanged) {
//             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
//             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
//             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
//         }
//         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: Number(form.status_code),
//             is_active: canPublish ? form.is_active : false,
//             is_url_rewrite: true,
//         };

//         setSaving(true);
//         try {
//             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
//             if (modal.mappingId) {
//                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
//                 toast.success("URL change updated.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
//             }
//             await fetchRedirects();
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Unable to save this URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const deleteChange = async (row) => {
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
//         try {
//             await api.delete(`/redirects/${row.id}`, authConfig());
//             await fetchRedirects();
//             toast.success("URL change deleted.");
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         }
//     };

//     // ------------------------------ Excel export ----------------------------

//     const full = (url) => (url ? `${SITE_URL}${url}` : "");
//     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
//     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
//     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
//     const pageSheet = (rows) => [
//         PAGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
//     ];
//     const blogSheet = (rows) => [
//         BLOG_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
//     ];
//     const changeSheet = (rows) => [
//         CHANGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
//     ];
//     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
//     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
//     const changeWidths = [6, 50, 50, 14, 12, 14];

//     const exportExcel = (mode) => {
//         setExportOpen(false);
//         try {
//             const stamp = new Date().toISOString().slice(0, 10);
//             if (mode === "full") {
//                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
//                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
//                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
//                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
//                 ]);
//             } else if (tab === "blogs") {
//                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
//             } else if (tab === "changes") {
//                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
//             } else {
//                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
//             }
//             toast.success("Excel file downloaded.");
//         } catch (error) {
//             console.error("Excel export failed:", error);
//             toast.error("Could not create the Excel file.");
//         }
//     };

//     // ------------------------------- render ---------------------------------

//     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
//     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
//     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
//     const colSpan = 7;

//     const checkMessage = {
//         checking: ["text-muted", "Checking…"],
//         available: ["text-success", "This URL change is available."],
//         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
//         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
//     }[checkState];

//     return (
//         <AuthMainLayout>
//             <style>{`
//                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
//                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
//                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
//                 .au-stat b{display:block;font-size:20px}
//                 .au-stat span{color:#64748b;font-size:12px}
//                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
//                 .au-tab:hover{color:#ff914d}
//                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
//                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
//                 .au-tab.on i{background:#fff4ed;color:#ff914d}
//                 .au-tab-right{margin-left:auto}
//                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
//                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
//                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
//                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
//                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
//                 .au-table td{vertical-align:middle}
//                 .au-table tbody tr:hover td{background:#fffaf6}
//                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
//                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
//                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
//                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
//                 .au-table tr:hover .au-edit-url{opacity:1}
//                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
//                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
//                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
//                 .au-pill-custom{background:#fef3c7;color:#92400e}
//                 .au-pill-basic{background:#f1f5f9;color:#475569}
//                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
//                 .au-pill-gallery{background:#fce7f3;color:#be185d}
//                 .au-pill-pub{background:#dcfce7;color:#15803d}
//                 .au-pill-draft{background:#fef9c3;color:#a16207}
//                 .au-pill-other{background:#fee2e2;color:#b91c1c}
//                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
//                 .au-act{white-space:nowrap;text-align:right}
//                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
//                 .au-btn-edit:hover{background:#ff914d;color:#fff}
//                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
//                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
//                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
//                 .au-export{position:relative}
//                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
//                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
//                 .au-export-menu button:hover{background:#f1f5f9}
//                 .au-export-menu small{display:block;color:#64748b}
//                 .au-pg button{min-width:32px}
//                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
//                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
//                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
//                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
//                 .au-modal-body{padding:18px 22px}
//                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
//                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
//             `}</style>

//             <div className="container-fluid my-4 px-4 au-wrap">
//                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
//                     <div>
//                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
//                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
//                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
//                         </p>
//                     </div>
//                     <div className="d-flex gap-2">
//                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
//                             + Create Page
//                         </Link>
//                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
//                             + Write Blog
//                         </Link>
//                     </div>
//                 </div>

//                 <div className="au-card">
//                     <div className="au-stats">
//                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
//                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
//                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
//                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
//                     </div>

//                     <div className="au-tabs">
//                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
//                             Pages <i>{pageRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
//                             Blogs <i>{blogRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
//                             URL Changes (redirects) <i>{changeRows.length}</i>
//                         </button>
//                     </div>

//                     <div className="au-tool">
//                         <input
//                             type="text"
//                             className="form-control"
//                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
//                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
//                             value={search}
//                             onChange={(event) => setSearch(event.target.value)}
//                         />
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
//                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
//                                 {typeOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab === "pages" && typeFilter === "Gallery page" && (
//                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
//                                 <option value="">Gallery: All galleries</option>
//                                 {galleryOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
//                             <option value="">Status: All</option>
//                             {statusOptions.map((option) => (
//                                 <option key={option} value={option}>{option}</option>
//                             ))}
//                         </select>
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
//                                 {DATE_PRESETS.map((option) => (
//                                     <option key={option.value} value={option.value}>
//                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
//                                     </option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab !== "changes" && datePreset === "custom" && (
//                             <>
//                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
//                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
//                             </>
//                         )}
//                         <div className="ms-auto d-flex gap-2">
//                             {tab === "changes" && (
//                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
//                                     + Add URL change
//                                 </button>
//                             )}
//                             <div className="au-export" ref={exportRef}>
//                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
//                                     Export to Excel
//                                 </button>
//                                 {exportOpen && (
//                                     <div className="au-export-menu">
//                                         <button type="button" onClick={() => exportExcel("view")}>
//                                             Current view
//                                             <small>{filtered.length} {noun} with filters applied</small>
//                                         </button>
//                                         <button type="button" onClick={() => exportExcel("full")}>
//                                             Full list
//                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     <div className="au-chips">
//                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
//                         {hasFilters && (
//                             <>
//                                 {" "}
//                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
//                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
//                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
//                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
//                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
//                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
//                             </>
//                         )}
//                     </div>

//                     {tab === "pages" && galleryProgress.running && (
//                         <div className="au-load">
//                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
//                         </div>
//                     )}

//                     {loading ? (
//                         <div className="text-center py-5">
//                             <div className="spinner-border text-primary" role="status" />
//                         </div>
//                     ) : (
//                         <div className="table-responsive">
//                             {tab === "changes" ? (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Old URL</th>
//                                             <th>New URL</th>
//                                             <th>Type</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => (
//                                                 <tr key={row.key}>
//                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                     <td className="au-url">{row.oldUrl}</td>
//                                                     <td className="au-url">{row.newUrl}</td>
//                                                     <td>{row.code}</td>
//                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
//                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                     <td className="au-act">
//                                                         <a href={`${viewBase}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
//                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             ) : (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Title</th>
//                                             <th>URL</th>
//                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => {
//                                                 const statusClass =
//                                                     row.status === "Published"
//                                                         ? "au-pill-pub"
//                                                         : row.status === "Draft" || row.status === "Pending Approval"
//                                                             ? "au-pill-draft"
//                                                             : "au-pill-other";
//                                                 return (
//                                                     <tr key={row.key}>
//                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                         <td className="fw-semibold">
//                                                             {row.title}
//                                                             {row.group && <span className="au-group">{row.group}</span>}
//                                                         </td>
//                                                         <td className="au-url">
//                                                             {row.url ? (
//                                                                 <>
//                                                                     {row.changed && <span className="au-was">{row.url}</span>}
//                                                                     {row.currentUrl}
//                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
//                                                                         ✎ change
//                                                                     </button>
//                                                                 </>
//                                                             ) : (
//                                                                 <span className="text-muted">No URL slug set</span>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             {tab === "pages" ? (
//                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
//                                                             ) : (
//                                                                 row.writer || <span className="text-muted">-</span>
//                                                             )}
//                                                         </td>
//                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
//                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                         <td className="au-act">
//                                                             {row.url ? (
//                                                                 <a href={`${viewBase}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                             ) : (
//                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
//                                                             )}
//                                                             <Link href={editLink(row)} className="btn btn-sm au-btn-edit me-1">Edit</Link>
//                                                             <button
//                                                                 type="button"
//                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
//                                                                 aria-label="More actions"
//                                                                 data-au-more="true"
//                                                                 onClick={(event) => openMenu(event, row.key)}
//                                                             >
//                                                                 ⋯
//                                                             </button>
//                                                         </td>
//                                                     </tr>
//                                                 );
//                                             })
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     {tab === "pages" && galleryProgress.running
//                                                         ? "Still loading gallery pages…"
//                                                         : `No ${noun} match your search or filters.`}
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             )}
//                         </div>
//                     )}

//                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
//                         <span className="d-flex align-items-center gap-2">
//                             Rows per page:
//                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
//                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
//                             </select>
//                         </span>
//                         <span className="d-flex align-items-center gap-1 au-pg">
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
//                             {pageNumbers.map((n) => (
//                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
//                             ))}
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
//                         </span>
//                     </div>
//                 </div>
//             </div>

//             {rowMenu && menuRow && tab !== "changes" && (
//                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
//                     {menuRow.url && (
//                         <a href={`${viewBase}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
//                     )}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit content</Link>
//                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
//                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
//                     <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit SEO</Link>
//                 </div>
//             )}

//             {modal && (
//                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
//                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
//                         <div className="au-modal-head">
//                             <div>
//                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
//                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
//                             </div>
//                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
//                         </div>
//                         <div className="au-modal-body">
//                             <div className="mb-3">
//                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
//                                 <input
//                                     type="text"
//                                     name="old_url"
//                                     className="form-control"
//                                     value={form.old_url}
//                                     onChange={onFormInput}
//                                     readOnly={modal.lockedOld}
//                                     placeholder="/old-page-url"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-2">
//                                 <label className="form-label fw-semibold">New URL</label>
//                                 <input
//                                     type="text"
//                                     name="new_url"
//                                     className="form-control"
//                                     value={form.new_url}
//                                     onChange={onFormInput}
//                                     placeholder="/new-page-url"
//                                     autoFocus
//                                     required
//                                 />
//                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
//                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
//                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
//                                 </div>
//                             </div>
//                             <div className="row g-3 mt-1">
//                                 <div className="col-sm-6">
//                                     <label className="form-label fw-semibold">Redirect type</label>
//                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
//                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
//                                         <option value={302}>302 – Temporary</option>
//                                     </select>
//                                 </div>
//                                 <div className="col-sm-6 d-flex align-items-end">
//                                     <div className="form-check form-switch mb-2">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             id="au-active"
//                                             name="is_active"
//                                             checked={canPublish ? form.is_active : false}
//                                             disabled={!canPublish}
//                                             onChange={onFormInput}
//                                         />
//                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="au-note mt-3">
//                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
//                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
//                             </div>
//                         </div>
//                         <div className="au-modal-foot">
//                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
//                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
//                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             )}
//         </AuthMainLayout>
//     );
// };

// export default AllUrlsPage;




// "use client";

// import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { cityUrlMap } from "@/utils/cityRoutes";
// import { downloadXlsx } from "@/utils/simpleXlsx";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// // ---------------------------------------------------------------------------
// // All Pages & Blogs  (route: /cms/all-urls)
// //
// // One screen listing every public URL of hcinterior.in:
// //   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
// //   Blogs tab        -> every blog
// //   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
// //                       existing URL Changes screen uses, is_url_rewrite = true)
// //
// // READ-ONLY on all content endpoints. The only writes are the URL-change records
// // (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// // ---------------------------------------------------------------------------

// const SITE_URL = "https://hcinterior.in";

// // Same sub-city route list as the public Services Detail page / URL Changes screen.
// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150",
//     "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74",
//     "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143",
//     "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50",
//     "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128",
//     "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road",
//     "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5",
//     "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65",
//     "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54",
//     "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar",
//     "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension",
//     "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony",
//     "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh",
//     "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// // Fixed experience-center routes that exist as real folders in src/app.
// const STATIC_CENTERS = [
//     { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
//     { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
//     { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
//     { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
//     { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
//     { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
// ];

// // Every gallery collection. `base` is the same list the website middleware and
// // /slug-edit use, so URLs built here match the live site.
// //   source.kind "pc"        -> GET /cms-parent-child/<type>
// //   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
// const GALLERY_SOURCES = [
//     { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
//     { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
//     { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
//     { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
//     { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
//     { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
//     { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
//     { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
//     { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
//     { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
//     { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
//     { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
//     { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
//     { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
//     { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
//     { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
//     { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
// ].map((g) => ({
//     ...g,
//     entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
//     parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
// }));

// const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page", "Experience Center", "Gallery page"];
// const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
// const DATE_PRESETS = [
//     { value: "", label: "Any time" },
//     { value: "7", label: "Last 7 days" },
//     { value: "30", label: "Last 30 days" },
//     { value: "90", label: "Last 90 days" },
//     { value: "custom", label: "Custom range" },
// ];
// const TYPE_BADGE = {
//     City: "au-pill-city",
//     "Sub-city": "au-pill-sub",
//     "Custom page": "au-pill-custom",
//     "Basic page": "au-pill-basic",
//     "Experience Center": "au-pill-exp",
//     "Gallery page": "au-pill-gallery",
// };

// // ------------------------------- helpers -----------------------------------

// const labelFromPath = (path) => {
//     const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
//     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// };

// const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

// const centerSlugify = (text = "") =>
//     String(text)
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const normalizeStatus = (value) => {
//     const raw = String(value ?? "").trim();
//     const lower = raw.toLowerCase();
//     if (!raw) return "Published";
//     if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
//     if (["draft", "0", "false"].includes(lower)) return "Draft";
//     if (lower.includes("pending")) return "Pending Approval";
//     if (lower === "inactive") return "Inactive";
//     return raw;
// };

// const isEnabled = (value) => value === true || value === 1 || value === "1";

// const toDate = (value) => {
//     if (!value) return null;
//     const date = new Date(value);
//     return Number.isNaN(date.getTime()) ? null : date;
// };

// const formatDate = (date) =>
//     date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

// const toList = (response) => {
//     const data = response?.data;
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.data)) return data.data;
//     return [];
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message) ? message.join(", ") : message || fallback;
// };

// // "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
// const parsePath = (value) => {
//     if (!value || typeof value !== "string") return null;
//     try {
//         const parsed = new URL(value.trim(), SITE_URL);
//         const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
//         return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
//     } catch {
//         return null;
//     }
// };

// const keyOf = (value) => {
//     const parsed = parsePath(value);
//     return parsed ? `${parsed.path}${parsed.search}` : "";
// };

// // Same alias semantics as the website middleware / URL Changes screen:
// //   rule old -> new. A rule without a query also covers child paths; a rule with a query
// //   must match those query values exactly.
// const prepareRules = (redirects) =>
//     redirects
//         .filter((r) => isEnabled(r.is_url_rewrite))
//         .map((r) => ({
//             id: r.id,
//             active: isEnabled(r.is_active),
//             old: parsePath(r.old_url),
//             next: parsePath(r.new_url),
//             raw: r,
//         }))
//         .filter((r) => r.old && r.next);

// const resolveCurrentUrl = (url, rules) => {
//     let current = parsePath(url);
//     if (!current) return url;
//     const active = rules
//         .filter((r) => r.active)
//         .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
//     const seen = new Set([`${current.path}${current.search}`]);

//     for (let hop = 0; hop < 10; hop += 1) {
//         const params = new URLSearchParams(current.search);
//         const match = active.find((r) => {
//             if (r.old.search) {
//                 if (current.path !== r.old.path) return false;
//                 for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
//                     if (params.get(k) !== v) return false;
//                 }
//                 return true;
//             }
//             return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
//         });
//         if (!match) break;

//         let nextPath;
//         let nextSearch;
//         if (match.old.search) {
//             nextPath = match.next.path;
//             nextSearch = match.next.search;
//         } else {
//             const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
//             nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
//             const merged = new URLSearchParams(match.next.search);
//             for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
//             const qs = merged.toString();
//             nextSearch = qs ? `?${qs}` : "";
//         }
//         const nextKey = `${nextPath}${nextSearch}`;
//         if (seen.has(nextKey)) break;
//         seen.add(nextKey);
//         current = { path: nextPath, search: nextSearch };
//     }
//     return `${current.path}${current.search}`;
// };

// // ------------------------------- component ---------------------------------

// const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// const AllUrlsPage = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // raw data (original URLs, before any URL-change is applied)
//     const [basePages, setBasePages] = useState([]);
//     const [galleryRows, setGalleryRows] = useState([]);
//     const [blogRowsRaw, setBlogRowsRaw] = useState([]);
//     const [redirects, setRedirects] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

//     // view state
//     const [tab, setTab] = useState("pages");
//     const [search, setSearch] = useState("");
//     const [typeFilter, setTypeFilter] = useState("");
//     const [galleryFilter, setGalleryFilter] = useState("");
//     const [statusFilter, setStatusFilter] = useState("");
//     const [datePreset, setDatePreset] = useState("");
//     const [dateFrom, setDateFrom] = useState("");
//     const [dateTo, setDateTo] = useState("");
//     const [perPage, setPerPage] = useState(25);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
//     const [exportOpen, setExportOpen] = useState(false);
//     const exportRef = useRef(null);

//     // URL-change modal
//     const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
//     const [form, setForm] = useState(emptyForm);
//     const [checkState, setCheckState] = useState("idle"); // idle | checking | available | taken | error
//     const [saving, setSaving] = useState(false);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
//         },
//         [authToken]
//     );

//     // ----------------------------- data loading -----------------------------

//     const fetchRedirects = useCallback(async () => {
//         try {
//             const response = await api.get("/redirects", authConfig());
//             setRedirects(toList(response));
//         } catch (error) {
//             toast.error(errMsg(error, "Could not load URL changes."));
//         }
//     }, [authConfig]);

//     const loadAll = useCallback(async () => {
//         setLoading(true);
//         const results = await Promise.allSettled([
//             api.get("/cms-pages/all", authConfig()), // 0
//             api.get("/cms-basic-pages/all", authConfig()), // 1
//             api.get("/cms-city", authConfig()), // 2
//             api.get("/cms-blog/all", authConfig()), // 3
//             api.get("/redirects", authConfig()), // 4
//             api.get("/cms-experience-center", authConfig()), // 5
//             api.get("/slug-edit", authConfig()), // 6
//         ]);
//         const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
//         const failed = [];
//         ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
//             (label, index) => {
//                 if (results[index].status === "rejected") failed.push(label);
//             }
//         );
//         if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

//         const pages = [];
//         const seen = new Set();
//         const addPage = (row) => {
//             const dedupeKey = `${row.type}:${row.url}`;
//             if (row.url && seen.has(dedupeKey)) return;
//             if (row.url) seen.add(dedupeKey);
//             pages.push(row);
//         };

//         // Custom pages -> /<slug>   (/cms/pages)
//         at(0).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `custom-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/${slug}` : "",
//                 type: "Custom page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/pages",
//             });
//         });

//         // Basic pages -> /p/<slug>   (/cms/basic-pages)
//         at(1).forEach((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug);
//             addPage({
//                 key: `basic-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/p/${slug}` : "",
//                 type: "Basic page",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/basic-pages",
//             });
//         });

//         // City pages -> cityUrlMap   (/cms/city)
//         at(2).forEach((item) => {
//             const cityType = String(item?.city_type || "").trim();
//             if (!cityType) return;
//             const lower = cityType.toLowerCase();
//             const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
//             addPage({
//                 key: `city-${item.id}`,
//                 title: item.main_title || labelFromPath(path),
//                 url: path,
//                 type: "City",
//                 status: "Published",
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/city",
//             });
//         });

//         // Sub-city pages (fixed route list)   (/cms/city)
//         SUBCITY_PAGE_URLS.forEach((path) => {
//             addPage({
//                 key: `sub-${path}`,
//                 title: labelFromPath(path),
//                 url: path,
//                 type: "Sub-city",
//                 status: "Published",
//                 updated: null,
//                 editHref: "/cms/city",
//             });
//         });

//         // Experience centers: fixed routes + centers created in the CMS (/<slug>)
//         STATIC_CENTERS.forEach((center) => {
//             addPage({
//                 key: `exp-static-${center.url}`,
//                 title: center.title,
//                 url: center.url,
//                 type: "Experience Center",
//                 status: "Published",
//                 updated: null,
//                 editHref: center.editHref,
//             });
//         });
//         at(5).forEach((center) => {
//             const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
//             if (!slug || slug === "experience-center-") return;
//             addPage({
//                 key: `exp-${center.id}`,
//                 title: center.title || labelFromPath(slug),
//                 url: `/${slug}`,
//                 type: "Experience Center",
//                 status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
//                 updated: toDate(center.updated_at || center.created_at),
//                 editHref: "/cms/custom-experience-center",
//             });
//         });

//         // Blogs -> /blog/<slug>   (/cms/blog)
//         const blogs = at(3).map((item) => {
//             const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
//             return {
//                 key: `blog-${item.id}`,
//                 title: item.title || labelFromPath(slug) || "Untitled",
//                 url: slug ? `/blog/${slug}` : "",
//                 type: "Blog",
//                 writer: item.writer_name || "",
//                 status: normalizeStatus(item.status),
//                 updated: toDate(item.updated_at || item.created_at),
//                 editHref: "/cms/blog",
//             };
//         });

//         const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
//         setBasePages(pages.sort(byUpdated));
//         setBlogRowsRaw(blogs.sort(byUpdated));
//         if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
//         setLoading(false);

//         // ---- Gallery pages: loaded in the background so the screen opens immediately ----
//         const slugRows = at(6);
//         const slugByItem = new Map();
//         slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

//         setGalleryRows([]);
//         setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
//         const galleryFailed = [];
//         let done = 0;

//         const buildGalleryRows = (gallery, items) =>
//             items
//                 .filter((item) => item?.id !== undefined && item?.id !== null)
//                 .map((item) => {
//                     const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
//                     const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
//                     const title =
//                         item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
//                     const inactive = item?.status === false || item?.status === 0;
//                     return {
//                         key: `gal-${gallery.entityType}-${item.id}`,
//                         title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
//                         group: gallery.label,
//                         url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
//                         type: "Gallery page",
//                         status: inactive ? "Inactive" : "Published",
//                         updated: toDate(slugRow?.updatedAt),
//                         editHref: gallery.editHref,
//                     };
//                 });

//         await Promise.all(
//             GALLERY_SOURCES.map(async (gallery) => {
//                 try {
//                     const url =
//                         gallery.source.kind === "portfolio"
//                             ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
//                             : `/cms-parent-child/${gallery.source.type}`;
//                     const response = await api.get(url, authConfig());
//                     const rows = buildGalleryRows(gallery, toList(response));
//                     setGalleryRows((previous) => [...previous, ...rows]);
//                 } catch {
//                     galleryFailed.push(gallery.label);
//                 } finally {
//                     done += 1;
//                     setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
//                 }
//             })
//         );

//         // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
//         const dynamicRows = slugRows
//             .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
//             .map((row) => {
//                 const center = row.entityType.slice("center~".length);
//                 return {
//                     key: `gal-${row.entityType}-${row.entityId}`,
//                     title: `Gallery item #${row.entityId}`,
//                     group: `${labelFromPath(center)} Gallery`,
//                     url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
//                     type: "Gallery page",
//                     status: "Published",
//                     updated: toDate(row.updatedAt),
//                     editHref: "/cms/custom-experience-center",
//                 };
//             });
//         if (dynamicRows.length) setGalleryRows((previous) => [...previous, ...dynamicRows]);

//         if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
//     }, [authConfig]);

//     useEffect(() => {
//         loadAll();
//     }, [loadAll]);

//     // ------------------------ derived rows (URL changes applied) ------------

//     const rules = useMemo(() => prepareRules(redirects), [redirects]);

//     const decorate = useCallback(
//         (row) => {
//             if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
//             const currentUrl = resolveCurrentUrl(row.url, rules);
//             const ownKey = keyOf(row.url);
//             const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
//             return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
//         },
//         [rules]
//     );

//     const pageRows = useMemo(
//         () =>
//             [...basePages, ...galleryRows]
//                 .map(decorate)
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [basePages, galleryRows, decorate]
//     );
//     const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

//     const changeRows = useMemo(
//         () =>
//             redirects
//                 .filter((r) => isEnabled(r.is_url_rewrite))
//                 .map((r) => ({
//                     key: `chg-${r.id}`,
//                     id: r.id,
//                     oldUrl: r.old_url,
//                     newUrl: r.new_url,
//                     code: Number(r.status_code) === 302 ? 302 : 301,
//                     status: isEnabled(r.is_active) ? "Active" : "Inactive",
//                     updated: toDate(r.updated_at || r.created_at),
//                     raw: r,
//                 }))
//                 .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
//         [redirects]
//     );

//     // ------------------------------ UI effects ------------------------------

//     useEffect(() => {
//         const close = () => setRowMenu(null);
//         const onDown = (event) => {
//             if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
//             if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
//         };
//         window.addEventListener("scroll", close, true);
//         window.addEventListener("resize", close);
//         document.addEventListener("mousedown", onDown);
//         return () => {
//             window.removeEventListener("scroll", close, true);
//             window.removeEventListener("resize", close);
//             document.removeEventListener("mousedown", onDown);
//         };
//     }, []);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

//     useEffect(() => {
//         if (!modal) return undefined;
//         const onKey = (event) => {
//             if (event.key === "Escape" && !saving) setModal(null);
//         };
//         document.addEventListener("keydown", onKey);
//         return () => document.removeEventListener("keydown", onKey);
//     }, [modal, saving]);

//     const switchTab = (next) => {
//         setTab(next);
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setRowMenu(null);
//     };

//     // --------------------------- filtering / paging -------------------------

//     const writerOptions = useMemo(
//         () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
//         [blogRows]
//     );
//     const galleryOptions = useMemo(
//         () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
//         [galleryRows]
//     );

//     const filterRows = useCallback(
//         (rows, isBlogs) => {
//             const query = search.trim().toLowerCase();
//             let from = null;
//             let to = null;
//             if (datePreset === "custom") {
//                 from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
//                 to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
//             } else if (datePreset) {
//                 from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
//             }
//             return rows.filter((row) => {
//                 if (query) {
//                     const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
//                     if (!haystack.includes(query)) return false;
//                 }
//                 if (typeFilter) {
//                     if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
//                 }
//                 if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
//                 if (statusFilter && row.status !== statusFilter) return false;
//                 if (from || to) {
//                     if (!row.updated) return false;
//                     if (from && row.updated < from) return false;
//                     if (to && row.updated > to) return false;
//                 }
//                 return true;
//             });
//         },
//         [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
//     );

//     const filteredChanges = useMemo(() => {
//         const query = search.trim().toLowerCase();
//         return changeRows.filter((row) => {
//             if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
//             if (statusFilter && row.status !== statusFilter) return false;
//             return true;
//         });
//     }, [changeRows, search, statusFilter]);

//     const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
//     const filtered = useMemo(() => {
//         if (tab === "changes") return filteredChanges;
//         return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
//     }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
//     const safePage = Math.min(currentPage, totalPages);
//     const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

//     const pageNumbers = useMemo(() => {
//         const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
//         const end = Math.min(totalPages, start + 4);
//         const list = [];
//         for (let n = start; n <= end; n += 1) list.push(n);
//         return list;
//     }, [safePage, totalPages]);

//     const stats = useMemo(() => {
//         const all = [...pageRows, ...blogRows];
//         const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
//         return {
//             total: all.length,
//             published: all.filter((r) => r.status === "Published").length,
//             draft: all.filter((r) => r.status !== "Published").length,
//             recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
//         };
//     }, [pageRows, blogRows]);

//     const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
//     const clearFilters = () => {
//         setSearch("");
//         setTypeFilter("");
//         setGalleryFilter("");
//         setStatusFilter("");
//         setDatePreset("");
//         setDateFrom("");
//         setDateTo("");
//     };

//     const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

//     // ------------------------------ row actions -----------------------------

//     const copyUrl = async (url) => {
//         setRowMenu(null);
//         try {
//             await navigator.clipboard.writeText(`${SITE_URL}${url}`);
//             toast.success("URL copied.");
//         } catch {
//             toast.error("Could not copy the URL.");
//         }
//     };

//     const openMenu = (event, key) => {
//         const rect = event.currentTarget.getBoundingClientRect();
//         setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
//     };

//     // ---------------------------- URL-change modal --------------------------

//     const openChangeForRow = (row) => {
//         setRowMenu(null);
//         if (!row?.url) {
//             toast.info("This item has no URL slug yet. Set the slug in its editor first.");
//             return;
//         }
//         if (row.mapping) {
//             // This URL already has a change: edit it instead of creating a second one.
//             const r = row.mapping.raw;
//             setModal({ mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
//             setForm({
//                 old_url: String(r.old_url || ""),
//                 new_url: String(r.new_url || ""),
//                 status_code: Number(r.status_code) === 302 ? 302 : 301,
//                 is_active: canPublish ? isEnabled(r.is_active) : false,
//             });
//             setCheckState("available");
//             return;
//         }
//         setModal({ mode: "create", title: row.title, lockedOld: true, mappingId: null, original: null });
//         setForm({ ...emptyForm, old_url: row.currentUrl || row.url, new_url: row.currentUrl || row.url, is_active: canPublish });
//         setCheckState("idle");
//     };

//     const openChangeManual = () => {
//         setModal({ mode: "create", title: "", lockedOld: false, mappingId: null, original: null });
//         setForm({ ...emptyForm, is_active: canPublish });
//         setCheckState("idle");
//     };

//     const openChangeEdit = (row) => {
//         const r = row.raw;
//         setModal({ mode: "edit", title: "", lockedOld: false, mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } });
//         setForm({
//             old_url: String(r.old_url || ""),
//             new_url: String(r.new_url || ""),
//             status_code: Number(r.status_code) === 302 ? 302 : 301,
//             is_active: canPublish ? isEnabled(r.is_active) : false,
//         });
//         setCheckState("available");
//     };

//     const onFormInput = (event) => {
//         const { name, value, checked, type } = event.target;
//         setForm((previous) => ({
//             ...previous,
//             [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
//         }));
//     };

//     // Live duplicate / conflict check (same endpoint as /cms/url-changes).
//     useEffect(() => {
//         if (!modal) return undefined;
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();
//         if (!oldUrl || !newUrl || oldUrl === newUrl) {
//             setCheckState("idle");
//             return undefined;
//         }
//         if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
//             setCheckState("available");
//             return undefined;
//         }
//         setCheckState("checking");
//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             try {
//                 const params = { old_url: oldUrl, new_url: newUrl };
//                 if (modal.mappingId) params.excludeId = modal.mappingId;
//                 const response = await api.get("/redirects/check", { ...authConfig(), params });
//                 if (!cancelled) setCheckState(response.data?.available ? "available" : "taken");
//             } catch {
//                 if (!cancelled) setCheckState("error");
//             }
//         }, 350);
//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [modal, form.old_url, form.new_url, authConfig]);

//     const saveChange = async (event) => {
//         event.preventDefault();
//         const oldUrl = form.old_url.trim();
//         const newUrl = form.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error("Enter both URLs as internal paths beginning with /.");
//         }
//         if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
//         if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

//         const unchanged =
//             modal?.original &&
//             oldUrl === modal.original.old_url.trim() &&
//             newUrl === modal.original.new_url.trim();
//         if (!unchanged) {
//             if (checkState === "taken") return toast.error("This URL change conflicts with an existing URL.");
//             if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
//             if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
//         }
//         if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: Number(form.status_code),
//             is_active: canPublish ? form.is_active : false,
//             is_url_rewrite: true,
//         };

//         setSaving(true);
//         try {
//             if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
//             if (modal.mappingId) {
//                 await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
//                 toast.success("URL change updated.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL change saved. Visitors of the old URL are now redirected.");
//             }
//             await fetchRedirects();
//             setModal(null);
//         } catch (error) {
//             toast.error(errMsg(error, "Unable to save this URL change."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     const deleteChange = async (row) => {
//         if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
//         if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
//         try {
//             await api.delete(`/redirects/${row.id}`, authConfig());
//             await fetchRedirects();
//             toast.success("URL change deleted.");
//         } catch (error) {
//             toast.error(errMsg(error, "Failed to delete URL change."));
//         }
//     };

//     // ------------------------------ Excel export ----------------------------

//     const full = (url) => (url ? `${SITE_URL}${url}` : "");
//     const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
//     const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
//     const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
//     const pageSheet = (rows) => [
//         PAGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
//     ];
//     const blogSheet = (rows) => [
//         BLOG_HEAD,
//         ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
//     ];
//     const changeSheet = (rows) => [
//         CHANGE_HEAD,
//         ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
//     ];
//     const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
//     const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
//     const changeWidths = [6, 50, 50, 14, 12, 14];

//     const exportExcel = (mode) => {
//         setExportOpen(false);
//         try {
//             const stamp = new Date().toISOString().slice(0, 10);
//             if (mode === "full") {
//                 downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
//                     { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
//                     { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
//                     { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
//                 ]);
//             } else if (tab === "blogs") {
//                 downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
//             } else if (tab === "changes") {
//                 downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
//             } else {
//                 downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
//             }
//             toast.success("Excel file downloaded.");
//         } catch (error) {
//             console.error("Excel export failed:", error);
//             toast.error("Could not create the Excel file.");
//         }
//     };

//     // ------------------------------- render ---------------------------------

//     const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
//     const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
//     const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
//     const colSpan = 7;

//     const checkMessage = {
//         checking: ["text-muted", "Checking…"],
//         available: ["text-success", "This URL change is available."],
//         taken: ["text-danger", "This URL change conflicts with an existing URL or redirect."],
//         error: ["text-danger", "Could not verify this URL. Check the path and try again."],
//     }[checkState];

//     return (
//         <AuthMainLayout>
//             <style>{`
//                 .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
//                 .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
//                 .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
//                 .au-stat b{display:block;font-size:20px}
//                 .au-stat span{color:#64748b;font-size:12px}
//                 .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
//                 .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
//                 .au-tab:hover{color:#ff914d}
//                 .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
//                 .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
//                 .au-tab.on i{background:#fff4ed;color:#ff914d}
//                 .au-tab-right{margin-left:auto}
//                 .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
//                 .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
//                 .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
//                 .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
//                 .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
//                 .au-table td{vertical-align:middle}
//                 .au-table tbody tr:hover td{background:#fffaf6}
//                 .au-url{color:#16a34a;font-size:13px;word-break:break-all}
//                 .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
//                 .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
//                 .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
//                 .au-table tr:hover .au-edit-url{opacity:1}
//                 .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
//                 .au-pill-city{background:#dbeafe;color:#1d4ed8}
//                 .au-pill-sub{background:#e0e7ff;color:#4338ca}
//                 .au-pill-custom{background:#fef3c7;color:#92400e}
//                 .au-pill-basic{background:#f1f5f9;color:#475569}
//                 .au-pill-exp{background:#ccfbf1;color:#0f766e}
//                 .au-pill-gallery{background:#fce7f3;color:#be185d}
//                 .au-pill-pub{background:#dcfce7;color:#15803d}
//                 .au-pill-draft{background:#fef9c3;color:#a16207}
//                 .au-pill-other{background:#fee2e2;color:#b91c1c}
//                 .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
//                 .au-act{white-space:nowrap;text-align:right}
//                 .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
//                 .au-btn-edit:hover{background:#ff914d;color:#fff}
//                 .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
//                 .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
//                 .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
//                 .au-export{position:relative}
//                 .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
//                 .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
//                 .au-export-menu button:hover{background:#f1f5f9}
//                 .au-export-menu small{display:block;color:#64748b}
//                 .au-pg button{min-width:32px}
//                 .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
//                 .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
//                 .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
//                 .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
//                 .au-modal-body{padding:18px 22px}
//                 .au-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
//                 .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
//             `}</style>

//             <div className="container-fluid my-4 px-4 au-wrap">
//                 <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
//                     <div>
//                         <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
//                         <p className="small mb-0" style={{ color: "#cbd5e1" }}>
//                             Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
//                         </p>
//                     </div>
//                     <div className="d-flex gap-2">
//                         <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
//                             + Create Page
//                         </Link>
//                         <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
//                             + Write Blog
//                         </Link>
//                     </div>
//                 </div>

//                 <div className="au-card">
//                     <div className="au-stats">
//                         <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
//                         <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
//                         <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
//                         <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
//                     </div>

//                     <div className="au-tabs">
//                         <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
//                             Pages <i>{pageRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
//                             Blogs <i>{blogRows.length}</i>
//                         </button>
//                         <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
//                             URL Changes (redirects) <i>{changeRows.length}</i>
//                         </button>
//                     </div>

//                     <div className="au-tool">
//                         <input
//                             type="text"
//                             className="form-control"
//                             style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
//                             placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
//                             value={search}
//                             onChange={(event) => setSearch(event.target.value)}
//                         />
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
//                                 <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
//                                 {typeOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab === "pages" && typeFilter === "Gallery page" && (
//                             <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
//                                 <option value="">Gallery: All galleries</option>
//                                 {galleryOptions.map((option) => (
//                                     <option key={option} value={option}>{option}</option>
//                                 ))}
//                             </select>
//                         )}
//                         <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
//                             <option value="">Status: All</option>
//                             {statusOptions.map((option) => (
//                                 <option key={option} value={option}>{option}</option>
//                             ))}
//                         </select>
//                         {tab !== "changes" && (
//                             <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
//                                 {DATE_PRESETS.map((option) => (
//                                     <option key={option.value} value={option.value}>
//                                         {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
//                                     </option>
//                                 ))}
//                             </select>
//                         )}
//                         {tab !== "changes" && datePreset === "custom" && (
//                             <>
//                                 <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
//                                 <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
//                             </>
//                         )}
//                         <div className="ms-auto d-flex gap-2">
//                             {tab === "changes" && (
//                                 <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
//                                     + Add URL change
//                                 </button>
//                             )}
//                             <div className="au-export" ref={exportRef}>
//                                 <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
//                                     Export to Excel
//                                 </button>
//                                 {exportOpen && (
//                                     <div className="au-export-menu">
//                                         <button type="button" onClick={() => exportExcel("view")}>
//                                             Current view
//                                             <small>{filtered.length} {noun} with filters applied</small>
//                                         </button>
//                                         <button type="button" onClick={() => exportExcel("full")}>
//                                             Full list
//                                             <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     <div className="au-chips">
//                         Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
//                         {hasFilters && (
//                             <>
//                                 {" "}
//                                 {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
//                                 {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
//                                 {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
//                                 {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
//                                 {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
//                                 <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
//                             </>
//                         )}
//                     </div>

//                     {tab === "pages" && galleryProgress.running && (
//                         <div className="au-load">
//                             Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
//                         </div>
//                     )}

//                     {loading ? (
//                         <div className="text-center py-5">
//                             <div className="spinner-border text-primary" role="status" />
//                         </div>
//                     ) : (
//                         <div className="table-responsive">
//                             {tab === "changes" ? (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Old URL</th>
//                                             <th>New URL</th>
//                                             <th>Type</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => (
//                                                 <tr key={row.key}>
//                                                     <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                     <td className="au-url">{row.oldUrl}</td>
//                                                     <td className="au-url">{row.newUrl}</td>
//                                                     <td>{row.code}</td>
//                                                     <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
//                                                     <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                     <td className="au-act">
//                                                         <a href={`${SITE_URL}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                         <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
//                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             ) : (
//                                 <table className="table table-hover align-middle mb-0 au-table">
//                                     <thead>
//                                         <tr>
//                                             <th style={{ width: 48 }}>#</th>
//                                             <th>Title</th>
//                                             <th>URL</th>
//                                             <th>{tab === "pages" ? "Type" : "Writer"}</th>
//                                             <th>Status</th>
//                                             <th>Last updated</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visible.length > 0 ? (
//                                             visible.map((row, index) => {
//                                                 const statusClass =
//                                                     row.status === "Published"
//                                                         ? "au-pill-pub"
//                                                         : row.status === "Draft" || row.status === "Pending Approval"
//                                                             ? "au-pill-draft"
//                                                             : "au-pill-other";
//                                                 return (
//                                                     <tr key={row.key}>
//                                                         <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
//                                                         <td className="fw-semibold">
//                                                             {row.title}
//                                                             {row.group && <span className="au-group">{row.group}</span>}
//                                                         </td>
//                                                         <td className="au-url">
//                                                             {row.url ? (
//                                                                 <>
//                                                                     {row.changed && <span className="au-was">{row.url}</span>}
//                                                                     {row.currentUrl}
//                                                                     <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
//                                                                         ✎ change
//                                                                     </button>
//                                                                 </>
//                                                             ) : (
//                                                                 <span className="text-muted">No URL slug set</span>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             {tab === "pages" ? (
//                                                                 <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
//                                                             ) : (
//                                                                 row.writer || <span className="text-muted">-</span>
//                                                             )}
//                                                         </td>
//                                                         <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
//                                                         <td className="text-nowrap">{formatDate(row.updated)}</td>
//                                                         <td className="au-act">
//                                                             {row.url ? (
//                                                                 <a href={`${SITE_URL}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
//                                                             ) : (
//                                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
//                                                             )}
//                                                             <Link href={row.editHref} className="btn btn-sm au-btn-edit me-1">Edit</Link>
//                                                             <button
//                                                                 type="button"
//                                                                 className="btn btn-sm btn-outline-secondary fw-bold"
//                                                                 aria-label="More actions"
//                                                                 data-au-more="true"
//                                                                 onClick={(event) => openMenu(event, row.key)}
//                                                             >
//                                                                 ⋯
//                                                             </button>
//                                                         </td>
//                                                     </tr>
//                                                 );
//                                             })
//                                         ) : (
//                                             <tr>
//                                                 <td colSpan={colSpan} className="text-center py-5 text-muted">
//                                                     {tab === "pages" && galleryProgress.running
//                                                         ? "Still loading gallery pages…"
//                                                         : `No ${noun} match your search or filters.`}
//                                                 </td>
//                                             </tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             )}
//                         </div>
//                     )}

//                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
//                         <span className="d-flex align-items-center gap-2">
//                             Rows per page:
//                             <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
//                                 {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
//                             </select>
//                         </span>
//                         <span className="d-flex align-items-center gap-1 au-pg">
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
//                             {pageNumbers.map((n) => (
//                                 <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
//                             ))}
//                             <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
//                         </span>
//                     </div>
//                 </div>
//             </div>

//             {rowMenu && menuRow && tab !== "changes" && (
//                 <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
//                     {menuRow.url && (
//                         <a href={`${SITE_URL}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
//                     )}
//                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit content</Link>
//                     <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
//                     {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
//                     <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit SEO</Link>
//                 </div>
//             )}

//             {modal && (
//                 <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
//                     <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
//                         <div className="au-modal-head">
//                             <div>
//                                 <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
//                                 {modal.title && <div className="small text-muted">{modal.title}</div>}
//                             </div>
//                             <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
//                         </div>
//                         <div className="au-modal-body">
//                             <div className="mb-3">
//                                 <label className="form-label fw-semibold">{modal.lockedOld ? "Current URL" : "Old URL"}</label>
//                                 <input
//                                     type="text"
//                                     name="old_url"
//                                     className="form-control"
//                                     value={form.old_url}
//                                     onChange={onFormInput}
//                                     readOnly={modal.lockedOld}
//                                     placeholder="/old-page-url"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-2">
//                                 <label className="form-label fw-semibold">New URL</label>
//                                 <input
//                                     type="text"
//                                     name="new_url"
//                                     className="form-control"
//                                     value={form.new_url}
//                                     onChange={onFormInput}
//                                     placeholder="/new-page-url"
//                                     autoFocus
//                                     required
//                                 />
//                                 <div className="d-flex justify-content-between mt-1" style={{ minHeight: 18 }}>
//                                     <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
//                                     {checkMessage && <small className={checkMessage[0]}>{checkMessage[1]}</small>}
//                                 </div>
//                             </div>
//                             <div className="row g-3 mt-1">
//                                 <div className="col-sm-6">
//                                     <label className="form-label fw-semibold">Redirect type</label>
//                                     <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
//                                         <option value={301}>301 – Permanent (recommended for SEO)</option>
//                                         <option value={302}>302 – Temporary</option>
//                                     </select>
//                                 </div>
//                                 <div className="col-sm-6 d-flex align-items-end">
//                                     <div className="form-check form-switch mb-2">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             id="au-active"
//                                             name="is_active"
//                                             checked={canPublish ? form.is_active : false}
//                                             disabled={!canPublish}
//                                             onChange={onFormInput}
//                                         />
//                                         <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="au-note mt-3">
//                                 Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
//                                 {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
//                             </div>
//                         </div>
//                         <div className="au-modal-foot">
//                             <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
//                             <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
//                                 {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             )}
//         </AuthMainLayout>
//     );
// };

// export default AllUrlsPage;




"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { cityUrlMap } from "@/utils/cityRoutes";
import { downloadXlsx } from "@/utils/simpleXlsx";
import { registryFromRows, verifyNewUrl } from "@/utils/urlChangeGuard";
import {
    getCmsAccess,
    getDeletePermissionMessage,
    getPublishWorkflowMessage,
} from "@/utils/cmsAccess";

// ---------------------------------------------------------------------------
// All Pages & Blogs  (route: /cms/all-urls)
//
// One screen listing every public URL of hcinterior.in:
//   Pages tab        -> city, sub-city, custom, basic, experience-center and ALL gallery pages
//   Blogs tab        -> every blog
//   URL Changes tab  -> every "old URL -> new URL" change (same /redirects records the
//                       existing URL Changes screen uses, is_url_rewrite = true)
//
// READ-ONLY on all content endpoints. The only writes are the URL-change records
// (POST/PATCH/DELETE /redirects), exactly the same calls as /cms/url-changes.
// ---------------------------------------------------------------------------

import { SITE_PAGES } from "@/utils/sitePages";

const SITE_URL = "https://hcinterior.in";

// Where "View" links open: localhost / LAN while developing, live site otherwise.
const LIVE_SITE_URL = "https://hcinterior.in";
const getViewBase = () => {
    if (typeof window === "undefined") return LIVE_SITE_URL;
    const host = window.location.hostname;
    const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
    return isLocal ? window.location.origin : LIVE_SITE_URL;
};

// "Edit" / "Edit content" / "Edit SEO" -> target CMS page + ?highlight=<title> (handled by SearchHighlighter)
const editLink = (row) => {
    const base = row?.editHref || "#";
    const sep = base.includes("?") ? "&" : "?";
    return `${base}${sep}highlight=${encodeURIComponent(row?.title || "")}`;
};

// Same sub-city route list as the public Services Detail page / URL Changes screen.
const SUBCITY_PAGE_URLS = [
    "/interior-designers-in-noida-sector-150",
    "/interior-designers-in-noida-sector-137",
    "/interior-designers-in-noida-sector-74",
    "/interior-designers-in-noida-sector-75",
    "/interior-designers-in-noida-sector-143",
    "/interior-designers-in-noida-sector-104",
    "/interior-designers-in-noida-sector-50",
    "/interior-designers-in-noida-sector-93a",
    "/interior-designers-in-noida-sector-128",
    "/interior-designers-in-noida-sector-44",
    "/interior-designers-in-gurgaon-golf-course-road",
    "/interior-designers-in-gurgaon-dlf-phase-1",
    "/interior-designers-in-gurgaon-dlf-phase-5",
    "/interior-designers-in-gurgaon-sector-56",
    "/interior-designers-in-gurgaon-sector-65",
    "/interior-designers-in-gurgaon-sohna-road",
    "/interior-designers-in-gurgaon-sector-54",
    "/interior-designers-in-gurgaon-sector-57",
    "/interior-designers-in-delhi-vasant-vihar",
    "/interior-designers-in-dwarka",
    "/interior-designers-in-delhi-south-extension",
    "/interior-designers-in-delhi-greater-kailash",
    "/interior-designers-in-delhi-defence-colony",
    "/interior-designers-in-delhi-hauz-khas",
    "/interior-designers-in-delhi-punjabi-bagh",
    "/interior-designers-in-delhi-rohini",
    "/interior-designers-in-delhi-janakpuri",
];

// Fixed experience-center routes that exist as real folders in src/app.
const STATIC_CENTERS = [
    { title: "Experience Center (Noida hub)", url: "/experience-center", editHref: "/cms/experience-center" },
    { title: "Experience Center Noida", url: "/experience-center-noida", editHref: "/cms/experience-center" },
    { title: "Experience Center Gurugram", url: "/experience-center-gurugram", editHref: "/cms/experience-center-gurugram" },
    { title: "Experience Center Faridabad", url: "/experience-center-faridabad", editHref: "/cms/experience-center-faridabad" },
    { title: "Experience Center New Delhi", url: "/experience-center-new-delhi", editHref: "/cms/experience-center-new-delhi" },
    { title: "Experience Center Noida Extension", url: "/experience-center-noida-extension", editHref: "/cms/experience-center-noida-extension" },
];

// Every gallery collection. `base` is the same list the website middleware and
// /slug-edit use, so URLs built here match the live site.
//   source.kind "pc"        -> GET /cms-parent-child/<type>
//   source.kind "portfolio" -> GET /portfolio-project/<type>/page/1/limit/1000
const GALLERY_SOURCES = [
    { label: "Design Gallery", base: "/design-idea/gallery", editHref: "/cms/design-gallery", source: { kind: "pc", type: "gallery_design" } },
    { label: "Designer's Choice", base: "/designer-choice/gallery", editHref: "/cms/designer-choice", source: { kind: "pc", type: "designer_choice" } },
    { label: "Award Gallery", base: "/award-gallery/gallery", editHref: "/cms/award-gallery", source: { kind: "pc", type: "award_gallery" } },
    { label: "Experience Center Noida Gallery", base: "/experience-center-noida/gallery", editHref: "/cms/experience-center", source: { kind: "pc", type: "experience_center" } },
    { label: "Experience Center Faridabad Gallery", base: "/experience-center-faridabad/gallery", editHref: "/cms/experience-center-faridabad", source: { kind: "pc", type: "experience_center_faridabad" } },
    { label: "Experience Center Gurugram Gallery", base: "/experience-center-gurugram/gallery", editHref: "/cms/experience-center-gurugram", source: { kind: "pc", type: "experience_center_gurugram" } },
    { label: "Experience Center New Delhi Gallery", base: "/experience-center-new-delhi/gallery", editHref: "/cms/experience-center-new-delhi", source: { kind: "pc", type: "experience_center_new_delhi" } },
    { label: "Experience Center Noida Extension Gallery", base: "/experience-center-noida-extension/gallery", editHref: "/cms/experience-center-noida-extension", source: { kind: "pc", type: "experience_center_noida_extension" } },
    { label: "Furniture Gallery", base: "/furniture/gallery", editHref: "/cms/exclusive-design/furniture", source: { kind: "pc", type: "furniture" } },
    { label: "Main Products Gallery", base: "/product/gallery", editHref: "/cms/product", source: { kind: "pc", type: "product" } },
    { label: "Ready To Go Gallery", base: "/ready-togo-design/gallery", editHref: "/cms/exclusive-design/ready_to_go_design", source: { kind: "pc", type: "ready_to_go_design" } },
    { label: "Rattan Gallery", base: "/rattan/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_rattan", source: { kind: "pc", type: "sustainable_furniture_rattan" } },
    { label: "Reclaimed Wood Gallery", base: "/reclaimed-wood/gallery", editHref: "/cms/exclusive-design/sustainable_furniture_reclaimed_wood", source: { kind: "pc", type: "sustainable_furniture_reclaimed_wood" } },
    { label: "Space Saving Gallery", base: "/spacesaving-furniture/gallery", editHref: "/cms/exclusive-design/space_saving_furniture", source: { kind: "pc", type: "space_saving_furniture" } },
    { label: "Wallpaper Gallery", base: "/wallpaper/gallery", editHref: "/cms/exclusive-design/wallpaper", source: { kind: "pc", type: "wallpaper" } },
    { label: "Residential Projects", base: "/residential-projects/project-gallery", editHref: "/cms/portfolio-project/residential_projects", source: { kind: "portfolio", type: "residential_projects" } },
    { label: "Luxury Projects", base: "/luxury-projects/project-gallery", editHref: "/cms/portfolio-project/luxury_projects", source: { kind: "portfolio", type: "luxury_projects" } },
].map((g) => ({
    ...g,
    entityType: g.base.slice(1).replace(/\//g, "-"), // '/product/gallery' -> 'product-gallery' (same as /slug-edit)
    parent: g.base.replace(/\/(?:project-)?gallery$/, ""), // public canonical parent path
}));

const PAGE_TYPES = ["City", "Custom page", "Basic page", "Site page", "Experience Center", "Gallery parent", "Gallery page"];
const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
const DATE_PRESETS = [
    { value: "", label: "Any time" },
    { value: "7", label: "Last 7 days" },
    { value: "30", label: "Last 30 days" },
    { value: "90", label: "Last 90 days" },
    { value: "custom", label: "Custom range" },
];
const TYPE_BADGE = {
    City: "au-pill-city",
    "Sub-city": "au-pill-sub",
    "Custom page": "au-pill-custom",
    "Basic page": "au-pill-basic",
    "Experience Center": "au-pill-exp",
    "Gallery page": "au-pill-gallery",
    "Site page": "au-pill-site",
    "Gallery parent": "au-pill-gparent",
};

// ------------------------------- helpers -----------------------------------

const labelFromPath = (path) => {
    const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
    return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

// Appends rows to a list without ever adding the same row (same key) twice.
const mergeRowsByKey = (previous, incoming) => {
    const known = new Set(previous.map((row) => row.key));
    const fresh = [];
    incoming.forEach((row) => {
        if (known.has(row.key)) return;
        known.add(row.key);
        fresh.push(row);
    });
    return fresh.length ? [...previous, ...fresh] : previous;
};

const cleanSlug = (value) => String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

const centerSlugify = (text = "") =>
    String(text)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

const normalizeStatus = (value) => {
    const raw = String(value ?? "").trim();
    const lower = raw.toLowerCase();
    if (!raw) return "Published";
    if (lower.includes("pending")) return "Pending Approval";
    if (lower.includes("draft") || ["0", "false"].includes(lower)) return "Draft";
    if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
    if (lower === "inactive" || lower.includes("unpublish")) return "Inactive";
    return raw;
};

// "Mukul Mahor (SEO Expert)" and "Mukul Mahor" are the same person: the filter uses the name
// without the bracketed role, compared case-insensitively. New writers appear automatically.
const writerBase = (name) =>
    String(name || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();

const isEnabled = (value) => value === true || value === 1 || value === "1";

const toDate = (value) => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (date) =>
    date ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

const toList = (response) => {
    const data = response?.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    return [];
};

const errMsg = (error, fallback) => {
    const message = error?.response?.data?.message;
    return Array.isArray(message) ? message.join(", ") : message || fallback;
};

// "/a/b/?id=3" -> { path: "/a/b", search: "?id=3" }
const parsePath = (value) => {
    if (!value || typeof value !== "string") return null;
    try {
        const parsed = new URL(value.trim(), SITE_URL);
        const collapsed = parsed.pathname.replace(/\/{2,}/g, "/");
        return { path: collapsed.length > 1 ? collapsed.replace(/\/$/, "") : "/", search: parsed.search };
    } catch {
        return null;
    }
};

const keyOf = (value) => {
    const parsed = parsePath(value);
    return parsed ? `${parsed.path}${parsed.search}` : "";
};

// Same alias semantics as the website middleware / URL Changes screen:
//   rule old -> new. A rule without a query also covers child paths; a rule with a query
//   must match those query values exactly.
const prepareRules = (redirects) =>
    redirects
        .filter((r) => isEnabled(r.is_url_rewrite))
        .map((r) => ({
            id: r.id,
            active: isEnabled(r.is_active),
            old: parsePath(r.old_url),
            next: parsePath(r.new_url),
            raw: r,
        }))
        .filter((r) => r.old && r.next);

const resolveCurrentUrl = (url, rules) => {
    let current = parsePath(url);
    if (!current) return url;
    const active = rules
        .filter((r) => r.active)
        .sort((a, b) => b.old.path.length + b.old.search.length - (a.old.path.length + a.old.search.length));
    const seen = new Set([`${current.path}${current.search}`]);

    for (let hop = 0; hop < 10; hop += 1) {
        const params = new URLSearchParams(current.search);
        const match = active.find((r) => {
            if (r.old.search) {
                if (current.path !== r.old.path) return false;
                for (const [k, v] of new URLSearchParams(r.old.search).entries()) {
                    if (params.get(k) !== v) return false;
                }
                return true;
            }
            return current.path === r.old.path || (r.old.path !== "/" && current.path.startsWith(`${r.old.path}/`));
        });
        if (!match) break;

        let nextPath;
        let nextSearch;
        if (match.old.search) {
            nextPath = match.next.path;
            nextSearch = match.next.search;
        } else {
            const suffix = current.path === match.old.path ? "" : current.path.slice(match.old.path.length);
            nextPath = `${match.next.path.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/") || "/";
            const merged = new URLSearchParams(match.next.search);
            for (const [k, v] of params.entries()) if (!merged.has(k)) merged.append(k, v);
            const qs = merged.toString();
            nextSearch = qs ? `?${qs}` : "";
        }
        const nextKey = `${nextPath}${nextSearch}`;
        if (seen.has(nextKey)) break;
        seen.add(nextKey);
        current = { path: nextPath, search: nextSearch };
    }
    return `${current.path}${current.search}`;
};

// ------------------------------- component ---------------------------------

const emptyForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

const AllUrlsPage = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish, canDelete } = getCmsAccess(user);

    // raw data (original URLs, before any URL-change is applied)
    const [basePages, setBasePages] = useState([]);
    const [galleryRows, setGalleryRows] = useState([]);
    const galleryRunRef = useRef(0);
    const [blogRowsRaw, setBlogRowsRaw] = useState([]);
    const [redirects, setRedirects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [galleryProgress, setGalleryProgress] = useState({ done: 0, total: 0, running: false });

    // view state
    const [tab, setTab] = useState("pages");
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [galleryFilter, setGalleryFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [datePreset, setDatePreset] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [perPage, setPerPage] = useState(25);
    const [currentPage, setCurrentPage] = useState(1);
    const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
    const [viewBase, setViewBase] = useState(LIVE_SITE_URL);
    useEffect(() => { setViewBase(getViewBase()); }, []);
    const [exportOpen, setExportOpen] = useState(false);
    const exportRef = useRef(null);

    // URL-change modal
    const [modal, setModal] = useState(null); // { mode, title, lockedOld, mappingId, original }
    const [form, setForm] = useState(emptyForm);
    const [checkState, setCheckState] = useState("idle"); // idle | same | checking | available | taken | error
    const [checkText, setCheckText] = useState(""); // message from the duplicate check
    const [saving, setSaving] = useState(false);

    const authConfig = useCallback(
        (extra = {}) => {
            const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
            return { headers: { Authorization: `Bearer ${token}` }, ...extra };
        },
        [authToken]
    );

    // ----------------------------- data loading -----------------------------

    const fetchRedirects = useCallback(async () => {
        try {
            const response = await api.get("/redirects", authConfig());
            setRedirects(toList(response));
        } catch (error) {
            toast.error(errMsg(error, "Could not load URL changes."));
        }
    }, [authConfig]);

    const loadAll = useCallback(async () => {
        setLoading(true);
        const results = await Promise.allSettled([
            api.get("/cms-pages/all", authConfig()), // 0
            api.get("/cms-basic-pages/all", authConfig()), // 1
            api.get("/cms-city", authConfig()), // 2
            api.get("/cms-blog/all", authConfig()), // 3
            api.get("/redirects", authConfig()), // 4
            api.get("/cms-experience-center", authConfig()), // 5
            api.get("/slug-edit", authConfig()), // 6
        ]);
        const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
        const failed = [];
        ["Custom pages", "Basic pages", "City pages", "Blogs", "URL changes", "Experience centers", "Gallery slugs"].forEach(
            (label, index) => {
                if (results[index].status === "rejected") failed.push(label);
            }
        );
        if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

        const pages = [];
        const seen = new Set();
        const addPage = (row) => {
            const dedupeKey = `${row.type}:${row.url}`;
            if (row.url && seen.has(dedupeKey)) return;
            if (row.url) seen.add(dedupeKey);
            pages.push(row);
        };

        // Custom pages -> /<slug>   (/cms/pages)
        at(0).forEach((item) => {
            const slug = cleanSlug(item?.seo_content?.slug);
            addPage({
                key: `custom-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/${slug}` : "",
                type: "Custom page",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/pages",
            });
        });

        // Basic pages -> /p/<slug>   (/cms/basic-pages)
        at(1).forEach((item) => {
            const slug = cleanSlug(item?.seo_content?.slug);
            addPage({
                key: `basic-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/p/${slug}` : "",
                type: "Basic page",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/basic-pages",
            });
        });

        // City pages -> cityUrlMap   (/cms/city)
        at(2).forEach((item) => {
            const cityType = String(item?.city_type || "").trim();
            if (!cityType) return;
            const lower = cityType.toLowerCase();
            const path = cityUrlMap[lower] || cityUrlMap[cityType] || `/interior-designers-in-${lower.replace(/_/g, "-")}`;
            addPage({
                key: `city-${item.id}`,
                title: item.main_title || labelFromPath(path),
                url: path,
                type: "City",
                status: "Published",
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/city",
            });
        });

        // Sub-city pages (fixed route list)   (/cms/city) - shown under the single "Custom page" type
        SUBCITY_PAGE_URLS.forEach((path) => {
            addPage({
                key: `sub-${path}`,
                title: labelFromPath(path),
                url: path,
                type: "Custom page",
                status: "Published",
                updated: null,
                editHref: "/cms/city",
            });
        });

        // Experience centers: fixed routes + centers created in the CMS (/<slug>)
        STATIC_CENTERS.forEach((center) => {
            addPage({
                key: `exp-static-${center.url}`,
                title: center.title,
                url: center.url,
                type: "Experience Center",
                status: "Published",
                updated: null,
                editHref: center.editHref,
            });
        });
        at(5).forEach((center) => {
            const slug = center?.slug || `experience-center-${centerSlugify(center?.title || "")}`;
            if (!slug || slug === "experience-center-") return;
            addPage({
                key: `exp-${center.id}`,
                title: center.title || labelFromPath(slug),
                url: `/${slug}`,
                type: "Experience Center",
                status: center.is_active === false || center.is_active === 0 ? "Inactive" : "Published",
                updated: toDate(center.updated_at || center.created_at),
                editHref: "/cms/custom-experience-center",
            });
        });

        // Fixed site pages (term-and-condition, privacy-policy, warranty, about-us ...)
        SITE_PAGES.forEach((page) => {
            addPage({
                key: `site-${page.url}`,
                title: page.title,
                url: page.url,
                type: "Site page",
                status: "Published",
                updated: null,
                editHref: page.editHref,
            });
        });

        // Parent page of every gallery (/design-idea, /product, /rattan, /residential-projects ...).
        // Experience-center parents are already listed above as fixed experience-center routes.
        const knownUrls = new Set(pages.map((row) => row.url));
        GALLERY_SOURCES.forEach((gallery) => {
            if (knownUrls.has(gallery.parent)) return;
            addPage({
                key: `gal-parent-${gallery.parent}`,
                title: `${gallery.label.replace(/\s*Gallery$/i, "")} (gallery parent page)`,
                url: gallery.parent,
                type: "Gallery parent",
                status: "Published",
                updated: null,
                editHref: gallery.editHref,
            });
        });

        // Blogs -> /blog/<slug>   (/cms/blog)
        const blogs = at(3).map((item) => {
            const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
            return {
                key: `blog-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/blog/${slug}` : "",
                type: "Blog",
                writer: item.writer_name || "",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/blog",
            };
        });

        const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
        setBasePages(pages.sort(byUpdated));
        setBlogRowsRaw(blogs.sort(byUpdated));
        if (results[4].status === "fulfilled") setRedirects(toList(results[4].value));
        setLoading(false);

        // ---- Gallery pages: loaded in the background so the screen opens immediately ----
        const slugRows = at(6);
        const slugByItem = new Map();
        slugRows.forEach((row) => slugByItem.set(`${row.entityType}:${row.entityId}`, row));

        // Only the newest load may write gallery rows (a second load must not add the same rows again).
        const runId = ++galleryRunRef.current;
        const isStale = () => runId !== galleryRunRef.current;

        setGalleryRows([]);
        setGalleryProgress({ done: 0, total: GALLERY_SOURCES.length, running: true });
        const galleryFailed = [];
        let done = 0;

        const buildGalleryRows = (gallery, items) =>
            items
                .filter((item) => item?.id !== undefined && item?.id !== null)
                .map((item) => {
                    const slugRow = slugByItem.get(`${gallery.entityType}:${item.id}`);
                    const slug = slugRow && isEnabled(slugRow.isActive) ? cleanSlug(slugRow.slug) : "";
                    const title =
                        item?.child_content?.title || item?.title || item?.child_content?.heading || `Item #${item.id}`;
                    const inactive = item?.status === false || item?.status === 0;
                    return {
                        key: `gal-${gallery.entityType}-${item.id}`,
                        title: String(title).replace(/<[^>]*>/g, "").trim() || `Item #${item.id}`,
                        group: gallery.label,
                        url: slug ? `${gallery.parent}/${slug}` : `${gallery.base}?id=${item.id}`,
                        type: "Gallery page",
                        status: inactive ? "Inactive" : "Published",
                        updated: toDate(slugRow?.updatedAt),
                        editHref: gallery.editHref,
                    };
                });

        await Promise.all(
            GALLERY_SOURCES.map(async (gallery) => {
                try {
                    const url =
                        gallery.source.kind === "portfolio"
                            ? `/portfolio-project/${gallery.source.type}/page/1/limit/1000`
                            : `/cms-parent-child/${gallery.source.type}`;
                    const response = await api.get(url, authConfig());
                    const rows = buildGalleryRows(gallery, toList(response));
                    if (isStale()) return;
                    setGalleryRows((previous) => mergeRowsByKey(previous, rows));
                } catch {
                    galleryFailed.push(gallery.label);
                } finally {
                    done += 1;
                    if (!isStale())
                    setGalleryProgress({ done, total: GALLERY_SOURCES.length, running: done < GALLERY_SOURCES.length });
                }
            })
        );

        // Gallery pages of centers created in the CMS (type "center~<slug>") that already have a slug URL.
        const dynamicRows = slugRows
            .filter((row) => String(row.entityType || "").startsWith("center~") && isEnabled(row.isActive))
            .map((row) => {
                const center = row.entityType.slice("center~".length);
                return {
                    key: `gal-${row.entityType}-${row.entityId}`,
                    title: `Gallery item #${row.entityId}`,
                    group: `${labelFromPath(center)} Gallery`,
                    url: `/experience-center/${center}/${cleanSlug(row.slug)}`,
                    type: "Gallery page",
                    status: "Published",
                    updated: toDate(row.updatedAt),
                    editHref: "/cms/custom-experience-center",
                };
            });
        if (dynamicRows.length && !isStale()) setGalleryRows((previous) => mergeRowsByKey(previous, dynamicRows));

        if (galleryFailed.length) toast.error(`Could not load gallery pages: ${galleryFailed.join(", ")}.`);
    }, [authConfig]);

    useEffect(() => {
        loadAll();
    }, [loadAll]);

    // ------------------------ derived rows (URL changes applied) ------------

    const rules = useMemo(() => prepareRules(redirects), [redirects]);

    const decorate = useCallback(
        (row) => {
            if (!row.url) return { ...row, currentUrl: "", changed: false, mapping: null };
            const currentUrl = resolveCurrentUrl(row.url, rules);
            const ownKey = keyOf(row.url);
            const mapping = rules.find((r) => `${r.old.path}${r.old.search}` === ownKey) || null;
            return { ...row, currentUrl, changed: currentUrl !== row.url, mapping };
        },
        [rules]
    );

    const pageRows = useMemo(
        () =>
            mergeRowsByKey([], [...basePages, ...galleryRows])
                .map(decorate)
                .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
        [basePages, galleryRows, decorate]
    );
    const blogRows = useMemo(() => blogRowsRaw.map(decorate), [blogRowsRaw, decorate]);

    const changeRows = useMemo(
        () =>
            redirects
                .filter((r) => isEnabled(r.is_url_rewrite))
                .map((r) => ({
                    key: `chg-${r.id}`,
                    id: r.id,
                    oldUrl: r.old_url,
                    newUrl: r.new_url,
                    code: Number(r.status_code) === 302 ? 302 : 301,
                    status: isEnabled(r.is_active) ? "Active" : "Inactive",
                    updated: toDate(r.updated_at || r.created_at),
                    raw: r,
                }))
                .sort((a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0)),
        [redirects]
    );

    // ------------------------------ UI effects ------------------------------

    useEffect(() => {
        const close = () => setRowMenu(null);
        const onDown = (event) => {
            if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
            if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
        };
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        document.addEventListener("mousedown", onDown);
        return () => {
            window.removeEventListener("scroll", close, true);
            window.removeEventListener("resize", close);
            document.removeEventListener("mousedown", onDown);
        };
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [tab, search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

    useEffect(() => {
        if (!modal) return undefined;
        const onKey = (event) => {
            if (event.key === "Escape" && !saving) setModal(null);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [modal, saving]);

    const switchTab = (next) => {
        setTab(next);
        setTypeFilter("");
        setGalleryFilter("");
        setStatusFilter("");
        setRowMenu(null);
    };

    // --------------------------- filtering / paging -------------------------

    const writerOptions = useMemo(
        () => {
            const byKey = new Map();
            blogRows.forEach((r) => {
                const base = writerBase(r.writer);
                if (base && !byKey.has(base.toLowerCase())) byKey.set(base.toLowerCase(), base);
            });
            return Array.from(byKey.values()).sort((a, b) => a.localeCompare(b));
        },
        [blogRows]
    );
    const galleryOptions = useMemo(
        () => Array.from(new Set(galleryRows.map((r) => r.group).filter(Boolean))).sort(),
        [galleryRows]
    );

    const filterRows = useCallback(
        (rows, isBlogs) => {
            const query = search.trim().toLowerCase();
            let from = null;
            let to = null;
            if (datePreset === "custom") {
                from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
                to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
            } else if (datePreset) {
                from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
            }
            return rows.filter((row) => {
                if (query) {
                    const haystack = `${row.title} ${row.group || ""} ${row.url} ${row.currentUrl}`.toLowerCase();
                    if (!haystack.includes(query)) return false;
                }
                if (typeFilter) {
                    if (isBlogs ? writerBase(row.writer).toLowerCase() !== typeFilter.toLowerCase() : row.type !== typeFilter) return false;
                }
                if (!isBlogs && galleryFilter && row.group !== galleryFilter) return false;
                if (statusFilter && row.status !== statusFilter) return false;
                if (from || to) {
                    if (!row.updated) return false;
                    if (from && row.updated < from) return false;
                    if (to && row.updated > to) return false;
                }
                return true;
            });
        },
        [search, typeFilter, galleryFilter, statusFilter, datePreset, dateFrom, dateTo]
    );

    const filteredChanges = useMemo(() => {
        const query = search.trim().toLowerCase();
        return changeRows.filter((row) => {
            if (query && !`${row.oldUrl} ${row.newUrl}`.toLowerCase().includes(query)) return false;
            if (statusFilter && row.status !== statusFilter) return false;
            return true;
        });
    }, [changeRows, search, statusFilter]);

    const activeRows = tab === "pages" ? pageRows : tab === "blogs" ? blogRows : changeRows;
    const filtered = useMemo(() => {
        if (tab === "changes") return filteredChanges;
        return filterRows(tab === "pages" ? pageRows : blogRows, tab === "blogs");
    }, [tab, filteredChanges, filterRows, pageRows, blogRows]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const safePage = Math.min(currentPage, totalPages);
    const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

    const pageNumbers = useMemo(() => {
        const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
        const end = Math.min(totalPages, start + 4);
        const list = [];
        for (let n = start; n <= end; n += 1) list.push(n);
        return list;
    }, [safePage, totalPages]);

    const stats = useMemo(() => {
        const all = [...pageRows, ...blogRows];
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        return {
            total: all.length,
            published: all.filter((r) => r.status === "Published").length,
            draft: all.filter((r) => r.status !== "Published").length,
            recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
        };
    }, [pageRows, blogRows]);

    const hasFilters = Boolean(search || typeFilter || galleryFilter || statusFilter || datePreset);
    const clearFilters = () => {
        setSearch("");
        setTypeFilter("");
        setGalleryFilter("");
        setStatusFilter("");
        setDatePreset("");
        setDateFrom("");
        setDateTo("");
    };

    const noun = tab === "pages" ? "pages" : tab === "blogs" ? "blogs" : "URL changes";

    // ------------------------------ row actions -----------------------------

    const copyUrl = async (url) => {
        setRowMenu(null);
        try {
            await navigator.clipboard.writeText(`${SITE_URL}${url}`);
            toast.success("URL copied.");
        } catch {
            toast.error("Could not copy the URL.");
        }
    };

    const openMenu = (event, key) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setRowMenu((prev) => (prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }));
    };

    // ---------------------------- URL-change modal --------------------------

    // Every modal opens through here so "Reset form" can restore what was loaded.
    const openModal = (modalState, formState, check) => {
        setModal({ ...modalState, initial: formState });
        setForm(formState);
        setCheckState(check);
        setCheckText("");
    };

    const openChangeForRow = (row) => {
        setRowMenu(null);
        if (!row?.url) {
            toast.info("This item has no URL slug yet. Set the slug in its editor first.");
            return;
        }
        if (row.mapping) {
            // This URL already has a change: edit it instead of creating a second one.
            // The old URL is always the page's ORIGINAL URL, so a later edit replaces the
            // new URL of the same rule and never builds a chain (old -> new -> newer).
            const r = row.mapping.raw;
            openModal(
                { mode: "edit", title: row.title, lockedOld: true, mappingId: r.id, currentUrl: row.currentUrl, original: { old_url: r.old_url, new_url: r.new_url } },
                {
                    old_url: String(r.old_url || ""),
                    new_url: String(r.new_url || ""),
                    status_code: Number(r.status_code) === 302 ? 302 : 301,
                    is_active: canPublish ? isEnabled(r.is_active) : false,
                },
                "available"
            );
            return;
        }
        openModal(
            { mode: "create", title: row.title, lockedOld: true, mappingId: null, currentUrl: row.currentUrl || row.url, original: null },
            // Old URL = the page's initial URL (never an already-redirected one); New URL starts as what is live now.
            { ...emptyForm, old_url: row.url, new_url: row.currentUrl || row.url, is_active: canPublish },
            "idle"
        );
    };

    const openChangeManual = () => {
        openModal(
            { mode: "create", title: "", lockedOld: false, mappingId: null, original: null },
            { ...emptyForm, is_active: canPublish },
            "idle"
        );
    };

    const openChangeEdit = (row) => {
        const r = row.raw;
        openModal(
            { mode: "edit", title: "", lockedOld: true, lockedLabel: "Old URL", mappingId: r.id, original: { old_url: r.old_url, new_url: r.new_url } },
            {
                old_url: String(r.old_url || ""),
                new_url: String(r.new_url || ""),
                status_code: Number(r.status_code) === 302 ? 302 : 301,
                is_active: canPublish ? isEnabled(r.is_active) : false,
            },
            "available"
        );
    };

    // Puts the form back to what it was when the window opened (does not touch saved data).
    const resetForm = () => {
        if (!modal?.initial) return;
        setForm(modal.initial);
        setCheckState(modal.mappingId ? "available" : "idle");
        setCheckText("");
    };

    // Deletes the saved URL change: the page goes back to its original URL.
    const resetToOriginalUrl = async () => {
        if (!modal?.mappingId) return;
        if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
        const message = modal.lockedOld
            ? `Reset this page to its original URL?\n\nThe URL change is deleted. ${modal.original?.old_url || "The old URL"} serves the page again and ${modal.original?.new_url || "the new URL"} stops working.`
            : "Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.";
        if (!window.confirm(message)) return;
        setSaving(true);
        try {
            await api.delete(`/redirects/${modal.mappingId}`, authConfig());
            await fetchRedirects();
            toast.success(modal.lockedOld ? "Page reset to its original URL." : "URL change deleted.");
            setModal(null);
        } catch (error) {
            toast.error(errMsg(error, "Failed to delete URL change."));
        } finally {
            setSaving(false);
        }
    };

    const onFormInput = (event) => {
        const { name, value, checked, type } = event.target;
        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : name === "status_code" ? Number(value) : value,
        }));
    };

    // Every URL already used on the website (all pages, blogs, centers, gallery pages and their original URLs).
    const siteRegistry = useMemo(() => registryFromRows([...pageRows, ...blogRows]), [pageRows, blogRows]);

    // Live duplicate / conflict check of the NEW URL against the whole website.
    useEffect(() => {
        if (!modal) return undefined;
        const oldUrl = form.old_url.trim();
        const newUrl = form.new_url.trim();
        if (!oldUrl || !newUrl) {
            setCheckState("idle");
            setCheckText("");
            return undefined;
        }
        if (oldUrl === newUrl || (modal.currentUrl && keyOf(newUrl) === keyOf(modal.currentUrl) && !modal.original)) {
            setCheckState("same");
            setCheckText("");
            return undefined;
        }
        if (modal.original && oldUrl === modal.original.old_url.trim() && newUrl === modal.original.new_url.trim()) {
            setCheckState("available");
            setCheckText("");
            return undefined;
        }
        setCheckState("checking");
        let cancelled = false;
        const timer = setTimeout(async () => {
            const result = await verifyNewUrl({
                api,
                headers: authConfig().headers,
                oldUrl,
                newUrl,
                excludeId: modal.mappingId || undefined,
                registry: siteRegistry,
                redirects,
            });
            if (cancelled) return;
            setCheckState(result.status);
            setCheckText(result.message);
        }, 350);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [modal, form.old_url, form.new_url, authConfig, siteRegistry, redirects]);

    const saveChange = async (event) => {
        event.preventDefault();
        const oldUrl = form.old_url.trim();
        const newUrl = form.new_url.trim();

        if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
            return toast.error("Enter both URLs as internal paths beginning with /.");
        }
        if (/\s/.test(newUrl)) return toast.error("The new URL cannot contain spaces. Use hyphens instead.");
        if (oldUrl === newUrl) return toast.error("Old URL and new URL cannot be the same.");

        const unchanged =
            modal?.original &&
            oldUrl === modal.original.old_url.trim() &&
            newUrl === modal.original.new_url.trim();
        if (!unchanged) {
            if (checkState === "taken") return toast.error(checkText || "This URL already exists on the website.");
            if (checkState === "checking") return toast.info("Please wait for the duplicate check to finish.");
            if (checkState !== "available") return toast.error("The URL could not be verified. Please check it and try again.");
        }
        if (![301, 302].includes(Number(form.status_code))) return toast.error("Redirect type must be 301 or 302.");

        const payload = {
            old_url: oldUrl,
            new_url: newUrl,
            status_code: Number(form.status_code),
            is_active: canPublish ? form.is_active : false,
            is_url_rewrite: true,
        };

        setSaving(true);
        try {
            if (!unchanged) {
                // Final check at the moment of saving, in case something changed since the live check.
                const fresh = await verifyNewUrl({
                    api,
                    headers: authConfig().headers,
                    oldUrl,
                    newUrl,
                    excludeId: modal.mappingId || undefined,
                    registry: siteRegistry,
                    redirects,
                });
                if (fresh.status !== "available") {
                    setCheckState(fresh.status);
                    setCheckText(fresh.message);
                    toast.error(fresh.message);
                    return;
                }
            }
            if (!canPublish) toast.info(getPublishWorkflowMessage("This URL change"));
            if (modal.mappingId) {
                await api.patch(`/redirects/${modal.mappingId}`, payload, authConfig());
                toast.success("URL change updated.");
            } else {
                await api.post("/redirects", payload, authConfig());
                toast.success("URL change saved. Visitors of the old URL are now redirected.");
            }
            await fetchRedirects();
            setModal(null);
        } catch (error) {
            toast.error(errMsg(error, "Unable to save this URL change."));
        } finally {
            setSaving(false);
        }
    };

    const deleteChange = async (row) => {
        if (!canDelete) return toast.error(getDeletePermissionMessage("this URL change"));
        if (!window.confirm("Delete this URL change? The old URL will stop redirecting and the page returns to its original URL.")) return;
        try {
            await api.delete(`/redirects/${row.id}`, authConfig());
            await fetchRedirects();
            toast.success("URL change deleted.");
        } catch (error) {
            toast.error(errMsg(error, "Failed to delete URL change."));
        }
    };

    // ------------------------------ Excel export ----------------------------

    const full = (url) => (url ? `${SITE_URL}${url}` : "");
    const PAGE_HEAD = ["#", "Title", "Gallery / group", "Current URL path", "Full URL", "Original URL (before change)", "Type", "Status", "Last updated"];
    const BLOG_HEAD = ["#", "Title", "Current URL path", "Full URL", "Original URL (before change)", "Writer", "Status", "Last updated"];
    const CHANGE_HEAD = ["#", "Old URL", "New URL", "Redirect type", "Status", "Last updated"];
    const pageSheet = (rows) => [
        PAGE_HEAD,
        ...rows.map((r, i) => [i + 1, r.title, r.group || "", r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.type, r.status, isoDate(r.updated)]),
    ];
    const blogSheet = (rows) => [
        BLOG_HEAD,
        ...rows.map((r, i) => [i + 1, r.title, r.currentUrl, full(r.currentUrl), r.changed ? r.url : "", r.writer, r.status, isoDate(r.updated)]),
    ];
    const changeSheet = (rows) => [
        CHANGE_HEAD,
        ...rows.map((r, i) => [i + 1, r.oldUrl, r.newUrl, r.code, r.status, isoDate(r.updated)]),
    ];
    const pageWidths = [6, 42, 30, 48, 58, 40, 18, 16, 14];
    const blogWidths = [6, 46, 48, 58, 40, 20, 16, 14];
    const changeWidths = [6, 50, 50, 14, 12, 14];

    const exportExcel = (mode) => {
        setExportOpen(false);
        try {
            const stamp = new Date().toISOString().slice(0, 10);
            if (mode === "full") {
                downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
                    { name: "Pages", rows: pageSheet(pageRows), widths: pageWidths },
                    { name: "Blogs", rows: blogSheet(blogRows), widths: blogWidths },
                    { name: "URL Changes", rows: changeSheet(changeRows), widths: changeWidths },
                ]);
            } else if (tab === "blogs") {
                downloadXlsx(`hci-blogs-${stamp}.xlsx`, [{ name: "Blogs", rows: blogSheet(filtered), widths: blogWidths }]);
            } else if (tab === "changes") {
                downloadXlsx(`hci-url-changes-${stamp}.xlsx`, [{ name: "URL Changes", rows: changeSheet(filtered), widths: changeWidths }]);
            } else {
                downloadXlsx(`hci-pages-${stamp}.xlsx`, [{ name: "Pages", rows: pageSheet(filtered), widths: pageWidths }]);
            }
            toast.success("Excel file downloaded.");
        } catch (error) {
            console.error("Excel export failed:", error);
            toast.error("Could not create the Excel file.");
        }
    };

    // ------------------------------- render ---------------------------------

    const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
    const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;
    const statusOptions = tab === "changes" ? ["Active", "Inactive"] : STATUSES;
    const colSpan = 7;

    const checkMessage = {
        same: ["text-warning", "The new URL is the same as the current URL. Enter a different URL."],
        checking: ["text-muted", "Checking the whole website…"],
        available: ["text-success", checkText || "This URL is available."],
        taken: ["text-danger fw-semibold", checkText || "This URL already exists on the website."],
        error: ["text-danger", checkText || "Could not verify this URL. Check the path and try again."],
    }[checkState];

    return (
        <AuthMainLayout>
            <style>{`
                .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
                .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
                .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
                .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
                .au-stat b{display:block;font-size:20px}
                .au-stat span{color:#64748b;font-size:12px}
                .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
                .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;cursor:pointer}
                .au-tab:hover{color:#ff914d}
                .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
                .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
                .au-tab.on i{background:#fff4ed;color:#ff914d}
                .au-tab-right{margin-left:auto}
                .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
                .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
                .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
                .au-load{margin:0 24px 12px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px}
                .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
                .au-table td{vertical-align:middle}
                .au-table tbody tr:hover td{background:#fffaf6}
                .au-url{color:#16a34a;font-size:13px;word-break:break-all}
                .au-was{display:block;color:#94a3b8;font-size:11px;text-decoration:line-through;word-break:break-all}
                .au-group{display:block;color:#64748b;font-size:11px;font-weight:400}
                .au-edit-url{border:0;background:none;color:#ff914d;font-size:12px;padding:0 0 0 6px;cursor:pointer;opacity:.55}
                .au-table tr:hover .au-edit-url{opacity:1}
                .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
                .au-pill-city{background:#dbeafe;color:#1d4ed8}
                .au-pill-sub{background:#e0e7ff;color:#4338ca}
                .au-pill-custom{background:#fef3c7;color:#92400e}
                .au-pill-basic{background:#f1f5f9;color:#475569}
                .au-pill-exp{background:#ccfbf1;color:#0f766e}
                .au-pill-gallery{background:#fce7f3;color:#be185d}
                .au-pill-site{background:#e0e7ff;color:#3730a3}
                .au-pill-gparent{background:#fef3c7;color:#92400e}
                .au-pill-pub{background:#dcfce7;color:#15803d}
                .au-pill-draft{background:#fef9c3;color:#a16207}
                .au-pill-other{background:#fee2e2;color:#b91c1c}
                .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
                .au-act{white-space:nowrap;text-align:right}
                .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
                .au-btn-edit:hover{background:#ff914d;color:#fff}
                .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:200px;font-size:13px}
                .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
                .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
                .au-export{position:relative}
                .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:270px}
                .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
                .au-export-menu button:hover{background:#f1f5f9}
                .au-export-menu small{display:block;color:#64748b}
                .au-pg button{min-width:32px}
                .au-pg .on{background:#ff914d;border-color:#ff914d;color:#fff}
                .au-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:3000;display:flex;align-items:center;justify-content:center;padding:16px}
                .au-modal{background:#fff;border-radius:12px;width:100%;max-width:560px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(15,23,42,.35)}
                .au-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 22px;border-bottom:1px solid #e2e8f0}
                .au-modal-body{padding:18px 22px}
                .au-modal-foot{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:14px 22px;border-top:1px solid #e2e8f0;background:#f8fafc;border-radius:0 0 12px 12px}
                .au-note{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 12px;font-size:12px}
            `}</style>

            <div className="container-fluid my-4 px-4 au-wrap">
                <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div>
                        <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
                        <p className="small mb-0" style={{ color: "#cbd5e1" }}>
                            Every public URL of hcinterior.in in one place, including gallery pages. Search, filter, view, edit, change URL and export.
                        </p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
                            + Create Page
                        </Link>
                        <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
                            + Write Blog
                        </Link>
                    </div>
                </div>

                <div className="au-card">
                    <div className="au-stats">
                        <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
                        <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
                        <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
                        <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
                    </div>

                    <div className="au-tabs">
                        <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
                            Pages <i>{pageRows.length}</i>
                        </button>
                        <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
                            Blogs <i>{blogRows.length}</i>
                        </button>
                        <button type="button" className={`au-tab au-tab-right ${tab === "changes" ? "on" : ""}`} onClick={() => switchTab("changes")}>
                            URL Changes (redirects) <i>{changeRows.length}</i>
                        </button>
                    </div>

                    <div className="au-tool">
                        <input
                            type="text"
                            className="form-control"
                            style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
                            placeholder={tab === "changes" ? "Search old or new URL..." : "Search by title or URL..."}
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        {tab !== "changes" && (
                            <select className="form-select w-auto" value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setGalleryFilter(""); }}>
                                <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
                                {typeOptions.map((option) => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        )}
                        {tab === "pages" && typeFilter === "Gallery page" && (
                            <select className="form-select w-auto" value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)}>
                                <option value="">Gallery: All galleries</option>
                                {galleryOptions.map((option) => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        )}
                        <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                            <option value="">Status: All</option>
                            {statusOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                        {tab !== "changes" && (
                            <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
                                {DATE_PRESETS.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
                                    </option>
                                ))}
                            </select>
                        )}
                        {tab !== "changes" && datePreset === "custom" && (
                            <>
                                <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
                                <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
                            </>
                        )}
                        <div className="ms-auto d-flex gap-2">
                            {tab === "changes" && (
                                <button type="button" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} onClick={openChangeManual}>
                                    + Add URL change
                                </button>
                            )}
                            <div className="au-export" ref={exportRef}>
                                <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
                                    Export to Excel
                                </button>
                                {exportOpen && (
                                    <div className="au-export-menu">
                                        <button type="button" onClick={() => exportExcel("view")}>
                                            Current view
                                            <small>{filtered.length} {noun} with filters applied</small>
                                        </button>
                                        <button type="button" onClick={() => exportExcel("full")}>
                                            Full list
                                            <small>{pageRows.length} pages + {blogRows.length} blogs + {changeRows.length} URL changes (3 sheets)</small>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="au-chips">
                        Showing <b>{filtered.length}</b> of {activeRows.length} {noun}
                        {hasFilters && (
                            <>
                                {" "}
                                {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
                                {typeFilter && <button type="button" className="au-chip" onClick={() => { setTypeFilter(""); setGalleryFilter(""); }}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
                                {galleryFilter && <button type="button" className="au-chip" onClick={() => setGalleryFilter("")}>Gallery: {galleryFilter} ✕</button>}
                                {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
                                {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
                                <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
                            </>
                        )}
                    </div>

                    {tab === "pages" && galleryProgress.running && (
                        <div className="au-load">
                            Loading gallery pages… {galleryProgress.done} of {galleryProgress.total} galleries done. The list updates automatically.
                        </div>
                    )}

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status" />
                        </div>
                    ) : (
                        <div className="table-responsive">
                            {tab === "changes" ? (
                                <table className="table table-hover align-middle mb-0 au-table">
                                    <thead>
                                        <tr>
                                            <th style={{ width: 48 }}>#</th>
                                            <th>Old URL</th>
                                            <th>New URL</th>
                                            <th>Type</th>
                                            <th>Status</th>
                                            <th>Last updated</th>
                                            <th className="text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {visible.length > 0 ? (
                                            visible.map((row, index) => (
                                                <tr key={row.key}>
                                                    <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
                                                    <td className="au-url">{row.oldUrl}</td>
                                                    <td className="au-url">{row.newUrl}</td>
                                                    <td>{row.code}</td>
                                                    <td><span className={`au-pill au-dot ${row.status === "Active" ? "au-pill-pub" : "au-pill-other"}`}>{row.status}</span></td>
                                                    <td className="text-nowrap">{formatDate(row.updated)}</td>
                                                    <td className="au-act">
                                                        <a href={`${viewBase}${row.newUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
                                                        <button type="button" className="btn btn-sm au-btn-edit me-1" onClick={() => openChangeEdit(row)}>Edit</button>
                                                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteChange(row)}>Delete</button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={colSpan} className="text-center py-5 text-muted">
                                                    No URL changes yet. Use “Change URL / slug” on any page, blog or gallery page, or click “+ Add URL change”.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            ) : (
                                <table className="table table-hover align-middle mb-0 au-table">
                                    <thead>
                                        <tr>
                                            <th style={{ width: 48 }}>#</th>
                                            <th>Title</th>
                                            <th>URL</th>
                                            <th>{tab === "pages" ? "Type" : "Writer"}</th>
                                            <th>Status</th>
                                            <th>Last updated</th>
                                            <th className="text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {visible.length > 0 ? (
                                            visible.map((row, index) => {
                                                const statusClass =
                                                    row.status === "Published"
                                                        ? "au-pill-pub"
                                                        : row.status === "Draft" || row.status === "Pending Approval"
                                                            ? "au-pill-draft"
                                                            : "au-pill-other";
                                                return (
                                                    <tr key={row.key}>
                                                        <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
                                                        <td className="fw-semibold">
                                                            {row.title}
                                                            {row.group && <span className="au-group">{row.group}</span>}
                                                        </td>
                                                        <td className="au-url">
                                                            {row.url ? (
                                                                <>
                                                                    {row.changed && <span className="au-was">{row.url}</span>}
                                                                    {row.currentUrl}
                                                                    <button type="button" className="au-edit-url" title="Change URL / slug" onClick={() => openChangeForRow(row)}>
                                                                        ✎ change
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <span className="text-muted">No URL slug set</span>
                                                            )}
                                                        </td>
                                                        <td>
                                                            {tab === "pages" ? (
                                                                <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
                                                            ) : (
                                                                row.writer || <span className="text-muted">-</span>
                                                            )}
                                                        </td>
                                                        <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
                                                        <td className="text-nowrap">{formatDate(row.updated)}</td>
                                                        <td className="au-act">
                                                            {row.url ? (
                                                                <a href={`${viewBase}${row.currentUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">View</a>
                                                            ) : (
                                                                <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
                                                            )}
                                                            <Link href={editLink(row)} className="btn btn-sm au-btn-edit me-1">Edit</Link>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-secondary fw-bold"
                                                                aria-label="More actions"
                                                                data-au-more="true"
                                                                onClick={(event) => openMenu(event, row.key)}
                                                            >
                                                                ⋯
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan={colSpan} className="text-center py-5 text-muted">
                                                    {tab === "pages" && galleryProgress.running
                                                        ? "Still loading gallery pages…"
                                                        : `No ${noun} match your search or filters.`}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
                        <span className="d-flex align-items-center gap-2">
                            Rows per page:
                            <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
                                {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </span>
                        <span className="d-flex align-items-center gap-1 au-pg">
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>‹</button>
                            {pageNumbers.map((n) => (
                                <button key={n} type="button" className={`btn btn-sm btn-outline-secondary ${n === safePage ? "on" : ""}`} onClick={() => setCurrentPage(n)}>{n}</button>
                            ))}
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>›</button>
                        </span>
                    </div>
                </div>
            </div>

            {rowMenu && menuRow && tab !== "changes" && (
                <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
                    {menuRow.url && (
                        <a href={`${viewBase}${menuRow.currentUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
                    )}
                    <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit content</Link>
                    <button type="button" onClick={() => openChangeForRow(menuRow)}>Change URL / slug</button>
                    {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.currentUrl)}>Copy URL</button>}
                    <Link href={editLink(menuRow)} onClick={() => setRowMenu(null)}>Edit SEO</Link>
                </div>
            )}

            {modal && (
                <div className="au-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null); }}>
                    <form className="au-modal" onSubmit={saveChange} role="dialog" aria-modal="true" aria-label="Change URL">
                        <div className="au-modal-head">
                            <div>
                                <h5 className="mb-1">{modal.mappingId ? "Edit URL change" : "Change URL / redirect to a new URL"}</h5>
                                {modal.title && <div className="small text-muted">{modal.title}</div>}
                            </div>
                            <button type="button" className="btn-close" aria-label="Close" onClick={() => !saving && setModal(null)} />
                        </div>
                        <div className="au-modal-body">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">{modal.lockedOld ? "Old URL (original)" : "Old URL"}</label>
                                <input
                                    type="text"
                                    name="old_url"
                                    className="form-control"
                                    value={form.old_url}
                                    onChange={onFormInput}
                                    readOnly={modal.lockedOld}
                                    style={modal.lockedOld ? { background: "#f3f4f6", cursor: "not-allowed" } : undefined}
                                    title={modal.lockedOld ? "The old URL is always the page's initial URL and cannot be edited." : undefined}
                                    placeholder="/old-page-url"
                                    required
                                />
                            </div>
                            <div className="mb-2">
                                <label className="form-label fw-semibold">New URL</label>
                                <input
                                    type="text"
                                    name="new_url"
                                    className={`form-control ${checkState === "taken" ? "is-invalid" : checkState === "available" && form.new_url.trim() && !(modal.original && form.new_url.trim() === modal.original.new_url.trim()) ? "is-valid" : ""}`}
                                    value={form.new_url}
                                    onChange={onFormInput}
                                    placeholder="/new-page-url"
                                    autoFocus
                                    required
                                />
                                <div className="mt-1" style={{ minHeight: 18 }}>
                                    {checkMessage && <div className={`small ${checkMessage[0]}`} role={checkState === "taken" ? "alert" : undefined}>{checkState === "taken" ? "⚠ " : checkState === "available" ? "✓ " : ""}{checkMessage[1]}</div>}
                                    <small className="text-muted">Start with “/”, lowercase, hyphens instead of spaces.</small>
                                </div>
                            </div>
                            <div className="row g-3 mt-1">
                                <div className="col-sm-6">
                                    <label className="form-label fw-semibold">Redirect type</label>
                                    <select name="status_code" className="form-select" value={form.status_code} onChange={onFormInput}>
                                        <option value={301}>301 – Permanent (recommended for SEO)</option>
                                        <option value={302}>302 – Temporary</option>
                                    </select>
                                </div>
                                <div className="col-sm-6 d-flex align-items-end">
                                    <div className="form-check form-switch mb-2">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id="au-active"
                                            name="is_active"
                                            checked={canPublish ? form.is_active : false}
                                            disabled={!canPublish}
                                            onChange={onFormInput}
                                        />
                                        <label className="form-check-label" htmlFor="au-active">Active (live on website)</label>
                                    </div>
                                </div>
                            </div>
                            <div className="au-note mt-3">
                                Visitors and Google using the old URL are sent to the new URL, and the page is then served on the new URL. Your page content is not changed.
                                {!canPublish && " Your account cannot publish directly, so this change is saved as inactive for admin approval."}
                            </div>
                        </div>
                        <div className="au-modal-foot">
                            <div className="me-auto d-flex flex-wrap gap-2">
                                <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={resetForm}>Reset form</button>
                                {modal.mappingId && (
                                    <button type="button" className="btn btn-outline-danger" disabled={saving} onClick={resetToOriginalUrl}>
                                        {modal.lockedOld ? "Reset to original URL" : "Delete URL change"}
                                    </button>
                                )}
                            </div>
                            <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal(null)}>Cancel</button>
                            <button type="submit" className="btn fw-semibold text-white" style={{ background: "#ff914d" }} disabled={saving}>
                                {saving ? "Saving…" : modal.mappingId ? "Update" : "Save URL change"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </AuthMainLayout>
    );
};

export default AllUrlsPage;
