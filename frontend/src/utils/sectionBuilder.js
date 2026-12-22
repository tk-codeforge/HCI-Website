// // // Section Builder (Task 8): the data model shared by the CMS editor and the public pages.
// // // Plain module (no "use client") so BOTH the admin pages and the server-rendered [blog]/page.jsx can import it.
// // // Put at: src/utils/sectionBuilder.js   (import as "@/utils/sectionBuilder")
// // //
// // // A "custom section" is one block an editor adds with the builder:
// // //   { id, type, name, placement, hidden, data }
// // // They are stored next to the settings you already have:
// // //   - CMS pages: inside the reserved page_settings block (content_blocks)  -> settings.customSections
// // //   - Blogs:     inside the hidden hc-blog-settings comment                -> settings.customSections
// // // so NO backend change is needed to save them. Their position is stored in the SAME sectionOrder
// // // (desktop / mobile) as the built-in sections, under the key  sb_<id>.
// // import { createSectionTools } from "@/utils/citySections";

// // export const SECTION_KEY_PREFIX = "sb_";
// // export const MAX_CUSTOM_SECTIONS = 40;

// // export const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

// // export const PLACEMENTS = [
// //     { value: "main", label: "Main column" },
// //     { value: "sidebar", label: "Sidebar" },
// //     { value: "bottom", label: "Full width (bottom strip)" },
// // ];

// // // What an editor can add. `placements` = where the page layout can show it (blogs have no bottom strip).
// // export const SECTION_TYPES = [
// //     { type: "banner", label: "Banner", icon: "🖼️", hint: "Image with heading and button", placement: "main" },
// //     { type: "text", label: "Text", icon: "📝", hint: "Rich text (GrapesJS)", placement: "main" },
// //     { type: "gallery", label: "Image Gallery", icon: "🗂️", hint: "Grid of images", placement: "main" },
// //     { type: "faq", label: "FAQ", icon: "❓", hint: "Accordion of questions", placement: "main" },
// //     { type: "testimonials", label: "Testimonials", icon: "💬", hint: "Client reviews", placement: "main" },
// //     { type: "cta", label: "CTA", icon: "📣", hint: "Call-to-action with buttons", placement: "main" },
// //     { type: "form", label: "Enquiry Form", icon: "✉️", hint: "Lead form", placement: "sidebar" },
// // ];

// // export const TYPE_LABELS = Object.fromEntries(SECTION_TYPES.map((t) => [t.type, t.label]));

// // const LIMITS = { gallery: 24, faq: 30, testimonials: 12 };

// // export const defaultData = (type) => {
// //     switch (type) {
// //         case "banner":
// //             return { image: "", alt: "", heading: "Your banner heading", headingTag: "h2", subheading: "", buttonText: "", buttonUrl: "", height: "md", align: "left", overlay: 40 };
// //         case "text":
// //             return { heading: "", headingTag: "h2", html: "" };
// //         case "gallery":
// //             return { heading: "Our Work", headingTag: "h2", columns: 3, images: [] };
// //         case "faq":
// //             return { heading: "FAQs", headingTag: "h2", intro: "", items: [{ question: "", answer: "" }] };
// //         case "testimonials":
// //             return { heading: "What Our Clients Say", headingTag: "h2", items: [{ name: "", designation: "", review: "", image: "", imageAlt: "" }] };
// //         case "cta":
// //             return { heading: "Ready to design your dream home?", headingTag: "h2", text: "", buttonText: "Get Free Estimate", buttonUrl: "/contact", secondaryText: "", secondaryUrl: "", style: "orange", align: "center" };
// //         case "form":
// //             return { heading: "Book a free consultation", headingTag: "h3", text: "" };
// //         default:
// //             return {};
// //     }
// // };

// // const rand = () => Math.random().toString(36).slice(2, 8);
// // export const makeSectionId = () => `${rand()}${Date.now().toString(36).slice(-3)}`.replace(/[^a-z0-9]/g, "");

// // export const sectionKey = (section) => `${SECTION_KEY_PREFIX}${section.id}`;
// // export const isCustomKey = (key) => typeof key === "string" && key.startsWith(SECTION_KEY_PREFIX);

// // export const newSection = (type) => {
// //     const meta = SECTION_TYPES.find((t) => t.type === type) || SECTION_TYPES[0];
// //     return { id: makeSectionId(), type: meta.type, name: "", placement: meta.placement, hidden: false, data: defaultData(meta.type) };
// // };

// // // deep copy with a new id (used by "Duplicate")
// // export const duplicateSection = (section) => {
// //     const copy = JSON.parse(JSON.stringify(section));
// //     copy.id = makeSectionId();
// //     copy.name = section.name ? `${section.name} (copy)` : "";
// //     return copy;
// // };

// // /* ---------- sanitising (everything that comes from storage or the editor goes through here) ---------- */

// // const str = (value, max = 500) => String(value ?? "").trim().slice(0, max);
// // const tag = (value, fallback = "h2") => (HEADING_TAGS.includes(value) ? value : fallback);
// // const oneOf = (value, list, fallback) => (list.includes(value) ? value : fallback);

// // // internal path, http(s), tel: or mailto: - anything else (javascript: ...) becomes ""
// // export const safeUrl = (value) => {
// //     const url = str(value, 500);
// //     if (!url) return "";
// //     if (url.startsWith("/") && !url.startsWith("//")) return url;
// //     return /^(https?:\/\/|tel:|mailto:)/i.test(url) ? url : "";
// // };

// // const cleanData = (type, raw) => {
// //     const d = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
// //     const base = defaultData(type);
// //     switch (type) {
// //         case "banner":
// //             return {
// //                 image: str(d.image), alt: str(d.alt, 255), heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
// //                 subheading: str(d.subheading, 400), buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl),
// //                 height: oneOf(d.height, ["sm", "md", "lg"], "md"), align: oneOf(d.align, ["left", "center"], "left"),
// //                 overlay: Math.min(80, Math.max(0, Number.isFinite(Number(d.overlay)) ? Number(d.overlay) : 40)),
// //             };
// //         case "text":
// //             return { heading: str(d.heading, 200), headingTag: tag(d.headingTag), html: String(d.html ?? "").slice(0, 60000) };
// //         case "gallery":
// //             return {
// //                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), columns: oneOf(Number(d.columns), [2, 3, 4], 3),
// //                 images: (Array.isArray(d.images) ? d.images : []).slice(0, LIMITS.gallery)
// //                     .map((img) => ({ url: str(img?.url), alt: str(img?.alt, 255), caption: str(img?.caption, 200) })),
// //             };
// //         case "faq":
// //             return {
// //                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), intro: str(d.intro, 600),
// //                 items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.faq)
// //                     .map((item) => ({ question: str(item?.question, 300), answer: String(item?.answer ?? "").trim().slice(0, 3000) })),
// //             };
// //         case "testimonials":
// //             return {
// //                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
// //                 items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.testimonials)
// //                     .map((item) => ({ name: str(item?.name, 120), designation: str(item?.designation, 120), review: String(item?.review ?? "").trim().slice(0, 1200), image: str(item?.image), imageAlt: str(item?.imageAlt, 255) })),
// //             };
// //         case "cta":
// //             return {
// //                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), text: str(d.text, 600),
// //                 buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl), secondaryText: str(d.secondaryText, 60), secondaryUrl: safeUrl(d.secondaryUrl),
// //                 style: oneOf(d.style, ["orange", "dark", "light"], "orange"), align: oneOf(d.align, ["left", "center"], "center"),
// //             };
// //         case "form":
// //             return { heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag, "h3"), text: str(d.text, 400) };
// //         default:
// //             return {};
// //     }
// // };

// // /** anything (array, JSON string, undefined) -> a clean array of sections. Unknown types / duplicate ids are dropped. */
// // export const normalizeSections = (raw, { allowBottom = true } = {}) => {
// //     let list = raw;
// //     if (typeof list === "string") {
// //         try { list = JSON.parse(list); } catch { list = []; }
// //     }
// //     if (!Array.isArray(list)) return [];
// //     const seen = new Set();
// //     const out = [];
// //     for (const item of list.slice(0, MAX_CUSTOM_SECTIONS)) {
// //         if (!item || typeof item !== "object") continue;
// //         const meta = SECTION_TYPES.find((t) => t.type === item.type);
// //         let id = String(item.id || "").replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, 16);
// //         if (!meta) continue;
// //         if (!id || seen.has(id)) id = makeSectionId();
// //         seen.add(id);
// //         let placement = oneOf(item.placement, ["main", "sidebar", "bottom"], meta.placement);
// //         if (placement === "bottom" && !allowBottom) placement = "main";
// //         out.push({ id, type: meta.type, name: str(item.name, 80), placement, hidden: Boolean(item.hidden), data: cleanData(meta.type, item.data) });
// //     }
// //     return out;
// // };

// // /* ---------- link to the existing section-order system ---------- */

// // export const sectionLabel = (section) => {
// //     const base = TYPE_LABELS[section.type] || section.type;
// //     const hint = section.name || section.data?.heading || "";
// //     return `${base}${hint ? `: ${hint}` : ""}${section.hidden ? " (hidden)" : ""}`.slice(0, 70);
// // };

// // /** custom sections -> entries for createSectionTools / SectionOrderManager  ({ key, label, column }) */
// // export const customOrderEntries = (sections) =>
// //     (Array.isArray(sections) ? sections : []).map((s) => ({ key: sectionKey(s), label: `✦ ${sectionLabel(s)}`, column: s.placement }));

// // /** built-in sections + custom sections -> the tools used for normalising / reading the saved order */
// // export const buildSectionTools = (baseSections, customSections) =>
// //     createSectionTools([...baseSections, ...customOrderEntries(customSections)]);

// // /** put `key` into an order list right after the last item of the same column (or at the end) */
// // export const insertKeyAfterColumn = (order, key, column, allSections) => {
// //     const columnOf = Object.fromEntries(allSections.map((s) => [s.key, s.column]));
// //     const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
// //     let at = -1;
// //     list.forEach((k, i) => { if (columnOf[k] === column) at = i; });
// //     if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
// //     return list;
// // };

// // export const insertKeyAfter = (order, key, afterKey) => {
// //     const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
// //     const at = list.indexOf(afterKey);
// //     if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
// //     return list;
// // };

// // export const removeKey = (order, key) => (Array.isArray(order) ? order : []).filter((k) => k !== key);

// // /* ---------- reusable templates ---------- */
// // // A template = the custom sections + the desktop / mobile order. Ids are swapped for t0, t1 ... so the
// // // same template can be applied to many pages (each application creates fresh ids).

// // export const layoutToTemplate = (customSections, sectionOrder) => {
// //     const sections = normalizeSections(customSections);
// //     const map = {};
// //     sections.forEach((s, i) => { map[sectionKey(s)] = `${SECTION_KEY_PREFIX}t${i}`; });
// //     const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
// //     return {
// //         version: 1,
// //         sections: sections.map((s, i) => ({ ...s, id: `t${i}` })),
// //         sectionOrder: { desktop: swap(sectionOrder?.desktop), mobile: swap(sectionOrder?.mobile) },
// //     };
// // };

// // /** template -> { customSections, sectionOrder } with brand-new ids, ready to put into the editor state */
// // export const templateToLayout = (template, { allowBottom = true } = {}) => {
// //     const clean = normalizeSections(template?.sections, { allowBottom });
// //     const fresh = clean.map((s) => ({ ...s, id: makeSectionId() }));
// //     const map = {};
// //     clean.forEach((s, i) => { map[sectionKey(s)] = sectionKey(fresh[i]); });
// //     const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
// //     return {
// //         customSections: fresh,
// //         sectionOrder: { desktop: swap(template?.sectionOrder?.desktop), mobile: swap(template?.sectionOrder?.mobile) },
// //     };
// // };

// // /** FAQ questions of all visible builder FAQ sections - used for the FAQPage structured data */
// // export const collectBuilderFaqs = (customSections) =>
// //     normalizeSections(customSections)
// //         .filter((s) => s.type === "faq" && !s.hidden)
// //         .flatMap((s) => s.data.items)
// //         .filter((item) => item.question && item.answer);

// // /** what to STORE: normalised, and without the empty rows an editor left behind (blank image / question / review) */
// // export const prepareSectionsForSave = (customSections, options) =>
// //     normalizeSections(customSections, options).map((s) => {
// //         const data = { ...s.data };
// //         if (s.type === "gallery") data.images = data.images.filter((item) => item.url);
// //         if (s.type === "faq") data.items = data.items.filter((item) => item.question && item.answer);
// //         if (s.type === "testimonials") data.items = data.items.filter((item) => item.review);
// //         return { ...s, data };
// //     });




// // Section Builder (Task 8): the data model shared by the CMS editor and the public pages.
// // Plain module (no "use client") so BOTH the admin pages and the server-rendered [blog]/page.jsx can import it.
// // Put at: src/utils/sectionBuilder.js   (import as "@/utils/sectionBuilder")
// //
// // A "custom section" is one block an editor adds with the builder:
// //   { id, type, name, placement, hidden, data }
// // They are stored next to the settings you already have:
// //   - CMS pages: inside the reserved page_settings block (content_blocks)  -> settings.customSections
// //   - Blogs:     inside the hidden hc-blog-settings comment                -> settings.customSections
// // so NO backend change is needed to save them. Their position is stored in the SAME sectionOrder
// // (desktop / mobile) as the built-in sections, under the key  sb_<id>.
// import { createSectionTools } from "@/utils/citySections";
// import { normalizeVisibleOn } from "@/utils/deviceVisibility";

// export const SECTION_KEY_PREFIX = "sb_";
// export const MAX_CUSTOM_SECTIONS = 40;

// export const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

// export const PLACEMENTS = [
//     { value: "main", label: "Main column" },
//     { value: "sidebar", label: "Sidebar" },
//     { value: "bottom", label: "Full width (bottom strip)" },
// ];

// // What an editor can add. `placements` = where the page layout can show it (blogs have no bottom strip).
// export const SECTION_TYPES = [
//     { type: "banner", label: "Banner", icon: "🖼️", hint: "Image with heading and button", placement: "main" },
//     { type: "text", label: "Text", icon: "📝", hint: "Rich text (GrapesJS)", placement: "main" },
//     { type: "gallery", label: "Image Gallery", icon: "🗂️", hint: "Grid of images", placement: "main" },
//     { type: "faq", label: "FAQ", icon: "❓", hint: "Accordion of questions", placement: "main" },
//     { type: "testimonials", label: "Testimonials", icon: "💬", hint: "Client reviews", placement: "main" },
//     { type: "cta", label: "CTA", icon: "📣", hint: "Call-to-action with buttons", placement: "main" },
//     { type: "form", label: "Enquiry Form", icon: "✉️", hint: "Lead form", placement: "sidebar" },
// ];

// export const TYPE_LABELS = Object.fromEntries(SECTION_TYPES.map((t) => [t.type, t.label]));

// const LIMITS = { gallery: 24, faq: 30, testimonials: 12 };

// export const defaultData = (type) => {
//     switch (type) {
//         case "banner":
//             return { image: "", mobileImage: "", alt: "", heading: "Your banner heading", headingTag: "h2", subheading: "", buttonText: "", buttonUrl: "", height: "md", align: "left", overlay: 40 };
//         case "text":
//             return { heading: "", headingTag: "h2", html: "" };
//         case "gallery":
//             return { heading: "Our Work", headingTag: "h2", columns: 3, images: [] };
//         case "faq":
//             return { heading: "FAQs", headingTag: "h2", intro: "", items: [{ question: "", answer: "" }] };
//         case "testimonials":
//             return { heading: "What Our Clients Say", headingTag: "h2", items: [{ name: "", designation: "", review: "", image: "", imageAlt: "", imageVisibleOn: ["desktop", "tablet", "mobile"] }] };
//         case "cta":
//             return { heading: "Ready to design your dream home?", headingTag: "h2", text: "", buttonText: "Get Free Estimate", buttonUrl: "/contact", secondaryText: "", secondaryUrl: "", style: "orange", align: "center" };
//         case "form":
//             return { heading: "Book a free consultation", headingTag: "h3", text: "" };
//         default:
//             return {};
//     }
// };

// const rand = () => Math.random().toString(36).slice(2, 8);
// export const makeSectionId = () => `${rand()}${Date.now().toString(36).slice(-3)}`.replace(/[^a-z0-9]/g, "");

// export const sectionKey = (section) => `${SECTION_KEY_PREFIX}${section.id}`;
// export const isCustomKey = (key) => typeof key === "string" && key.startsWith(SECTION_KEY_PREFIX);

// export const newSection = (type) => {
//     const meta = SECTION_TYPES.find((t) => t.type === type) || SECTION_TYPES[0];
//     return { id: makeSectionId(), type: meta.type, name: "", placement: meta.placement, hidden: false, visibleOn: ["desktop", "tablet", "mobile"], data: defaultData(meta.type) };
// };

// // deep copy with a new id (used by "Duplicate")
// export const duplicateSection = (section) => {
//     const copy = JSON.parse(JSON.stringify(section));
//     copy.id = makeSectionId();
//     copy.name = section.name ? `${section.name} (copy)` : "";
//     return copy;
// };

// /* ---------- sanitising (everything that comes from storage or the editor goes through here) ---------- */

// const str = (value, max = 500) => String(value ?? "").trim().slice(0, max);
// const tag = (value, fallback = "h2") => (HEADING_TAGS.includes(value) ? value : fallback);
// const oneOf = (value, list, fallback) => (list.includes(value) ? value : fallback);

// // internal path, http(s), tel: or mailto: - anything else (javascript: ...) becomes ""
// export const safeUrl = (value) => {
//     const url = str(value, 500);
//     if (!url) return "";
//     if (url.startsWith("/") && !url.startsWith("//")) return url;
//     return /^(https?:\/\/|tel:|mailto:)/i.test(url) ? url : "";
// };

// const cleanData = (type, raw) => {
//     const d = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
//     const base = defaultData(type);
//     switch (type) {
//         case "banner":
//             return {
//                 image: str(d.image), alt: str(d.alt, 255), heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
//                 subheading: str(d.subheading, 400), buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl),
//                 height: oneOf(d.height, ["sm", "md", "lg"], "md"), align: oneOf(d.align, ["left", "center"], "left"),
//                 mobileImage: str(d.mobileImage),
//                 overlay: Math.min(80, Math.max(0, Number.isFinite(Number(d.overlay)) ? Number(d.overlay) : 40)),
//             };
//         case "text":
//             return { heading: str(d.heading, 200), headingTag: tag(d.headingTag), html: String(d.html ?? "").slice(0, 60000) };
//         case "gallery":
//             return {
//                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), columns: oneOf(Number(d.columns), [2, 3, 4], 3),
//                 images: (Array.isArray(d.images) ? d.images : []).slice(0, LIMITS.gallery)
//                     .map((img) => ({ url: str(img?.url), alt: str(img?.alt, 255), caption: str(img?.caption, 200), visibleOn: normalizeVisibleOn(img?.visibleOn) })),
//             };
//         case "faq":
//             return {
//                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), intro: str(d.intro, 600),
//                 items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.faq)
//                     .map((item) => ({ question: str(item?.question, 300), answer: String(item?.answer ?? "").trim().slice(0, 3000) })),
//             };
//         case "testimonials":
//             return {
//                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
//                 items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.testimonials)
//                     .map((item) => ({ name: str(item?.name, 120), designation: str(item?.designation, 120), review: String(item?.review ?? "").trim().slice(0, 1200), image: str(item?.image), imageAlt: str(item?.imageAlt, 255), imageVisibleOn: normalizeVisibleOn(item?.imageVisibleOn) })),
//             };
//         case "cta":
//             return {
//                 heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), text: str(d.text, 600),
//                 buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl), secondaryText: str(d.secondaryText, 60), secondaryUrl: safeUrl(d.secondaryUrl),
//                 style: oneOf(d.style, ["orange", "dark", "light"], "orange"), align: oneOf(d.align, ["left", "center"], "center"),
//             };
//         case "form":
//             return { heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag, "h3"), text: str(d.text, 400) };
//         default:
//             return {};
//     }
// };

// /** anything (array, JSON string, undefined) -> a clean array of sections. Unknown types / duplicate ids are dropped. */
// export const normalizeSections = (raw, { allowBottom = true } = {}) => {
//     let list = raw;
//     if (typeof list === "string") {
//         try { list = JSON.parse(list); } catch { list = []; }
//     }
//     if (!Array.isArray(list)) return [];
//     const seen = new Set();
//     const out = [];
//     for (const item of list.slice(0, MAX_CUSTOM_SECTIONS)) {
//         if (!item || typeof item !== "object") continue;
//         const meta = SECTION_TYPES.find((t) => t.type === item.type);
//         let id = String(item.id || "").replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, 16);
//         if (!meta) continue;
//         if (!id || seen.has(id)) id = makeSectionId();
//         seen.add(id);
//         let placement = oneOf(item.placement, ["main", "sidebar", "bottom"], meta.placement);
//         if (placement === "bottom" && !allowBottom) placement = "main";
//         out.push({ id, type: meta.type, name: str(item.name, 80), placement, hidden: Boolean(item.hidden), visibleOn: normalizeVisibleOn(item.visibleOn), data: cleanData(meta.type, item.data) });
//     }
//     return out;
// };

// /* ---------- link to the existing section-order system ---------- */

// export const sectionLabel = (section) => {
//     const base = TYPE_LABELS[section.type] || section.type;
//     const hint = section.name || section.data?.heading || "";
//     return `${base}${hint ? `: ${hint}` : ""}${section.hidden ? " (hidden)" : ""}`.slice(0, 70);
// };

// /** custom sections -> entries for createSectionTools / SectionOrderManager  ({ key, label, column }) */
// export const customOrderEntries = (sections) =>
//     (Array.isArray(sections) ? sections : []).map((s) => ({ key: sectionKey(s), label: `✦ ${sectionLabel(s)}`, column: s.placement }));

// /** built-in sections + custom sections -> the tools used for normalising / reading the saved order */
// export const buildSectionTools = (baseSections, customSections) =>
//     createSectionTools([...baseSections, ...customOrderEntries(customSections)]);

// /** put `key` into an order list right after the last item of the same column (or at the end) */
// export const insertKeyAfterColumn = (order, key, column, allSections) => {
//     const columnOf = Object.fromEntries(allSections.map((s) => [s.key, s.column]));
//     const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
//     let at = -1;
//     list.forEach((k, i) => { if (columnOf[k] === column) at = i; });
//     if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
//     return list;
// };

// export const insertKeyAfter = (order, key, afterKey) => {
//     const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
//     const at = list.indexOf(afterKey);
//     if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
//     return list;
// };

// export const removeKey = (order, key) => (Array.isArray(order) ? order : []).filter((k) => k !== key);

// /* ---------- reusable templates ---------- */
// // A template = the custom sections + the desktop / mobile order. Ids are swapped for t0, t1 ... so the
// // same template can be applied to many pages (each application creates fresh ids).

// export const layoutToTemplate = (customSections, sectionOrder) => {
//     const sections = normalizeSections(customSections);
//     const map = {};
//     sections.forEach((s, i) => { map[sectionKey(s)] = `${SECTION_KEY_PREFIX}t${i}`; });
//     const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
//     return {
//         version: 1,
//         sections: sections.map((s, i) => ({ ...s, id: `t${i}` })),
//         sectionOrder: { desktop: swap(sectionOrder?.desktop), mobile: swap(sectionOrder?.mobile) },
//     };
// };

// /** template -> { customSections, sectionOrder } with brand-new ids, ready to put into the editor state */
// export const templateToLayout = (template, { allowBottom = true } = {}) => {
//     const clean = normalizeSections(template?.sections, { allowBottom });
//     const fresh = clean.map((s) => ({ ...s, id: makeSectionId() }));
//     const map = {};
//     clean.forEach((s, i) => { map[sectionKey(s)] = sectionKey(fresh[i]); });
//     const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
//     return {
//         customSections: fresh,
//         sectionOrder: { desktop: swap(template?.sectionOrder?.desktop), mobile: swap(template?.sectionOrder?.mobile) },
//     };
// };

// /** FAQ questions of all visible builder FAQ sections - used for the FAQPage structured data */
// export const collectBuilderFaqs = (customSections) =>
//     normalizeSections(customSections)
//         .filter((s) => s.type === "faq" && !s.hidden)
//         .flatMap((s) => s.data.items)
//         .filter((item) => item.question && item.answer);

// /** what to STORE: normalised, and without the empty rows an editor left behind (blank image / question / review) */
// export const prepareSectionsForSave = (customSections, options) =>
//     normalizeSections(customSections, options).map((s) => {
//         const data = { ...s.data };
//         if (s.type === "gallery") data.images = data.images.filter((item) => item.url);
//         if (s.type === "faq") data.items = data.items.filter((item) => item.question && item.answer);
//         if (s.type === "testimonials") data.items = data.items.filter((item) => item.review);
//         return { ...s, data };
//     });




// Section Builder (Task 8): the data model shared by the CMS editor and the public pages.
// Plain module (no "use client") so BOTH the admin pages and the server-rendered [blog]/page.jsx can import it.
// Put at: src/utils/sectionBuilder.js   (import as "@/utils/sectionBuilder")
//
// A "custom section" is one block an editor adds with the builder:
//   { id, type, name, placement, hidden, data }
// They are stored next to the settings you already have:
//   - CMS pages: inside the reserved page_settings block (content_blocks)  -> settings.customSections
//   - Blogs:     inside the hidden hc-blog-settings comment                -> settings.customSections
// so NO backend change is needed to save them. Their position is stored in the SAME sectionOrder
// (desktop / mobile) as the built-in sections, under the key  sb_<id>.
import { createSectionTools } from "@/utils/citySections";
import { normalizeVisibleOn } from "@/utils/deviceVisibility";

export const SECTION_KEY_PREFIX = "sb_";
export const MAX_CUSTOM_SECTIONS = 40;

export const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

export const PLACEMENTS = [
    { value: "main", label: "Main column" },
    { value: "sidebar", label: "Sidebar" },
    { value: "bottom", label: "Full width (bottom strip)" },
];

// What an editor can add. `placements` = where the page layout can show it (blogs have no bottom strip).
export const SECTION_TYPES = [
    { type: "banner", label: "Banner", icon: "🖼️", hint: "Image with heading and button", placement: "main" },
    { type: "text", label: "Text", icon: "📝", hint: "Rich text (GrapesJS)", placement: "main" },
    { type: "gallery", label: "Image Gallery", icon: "🗂️", hint: "Grid of images", placement: "main" },
    { type: "faq", label: "FAQ", icon: "❓", hint: "Accordion of questions", placement: "main" },
    { type: "testimonials", label: "Testimonials", icon: "💬", hint: "Client reviews", placement: "main" },
    { type: "cta", label: "CTA", icon: "📣", hint: "Call-to-action with buttons", placement: "main" },
    { type: "form", label: "Enquiry Form", icon: "✉️", hint: "Lead form", placement: "sidebar" },
];

export const TYPE_LABELS = Object.fromEntries(SECTION_TYPES.map((t) => [t.type, t.label]));

const LIMITS = { gallery: 24, faq: 30, testimonials: 12 };

export const defaultData = (type) => {
    switch (type) {
        case "banner":
            return { image: "", mobileImage: "", alt: "", heading: "Your banner heading", headingTag: "h2", subheading: "", buttonText: "", buttonUrl: "", height: "md", align: "left", overlay: 40 };
        case "text":
            return { heading: "", headingTag: "h2", html: "" };
        case "gallery":
            return { heading: "Our Work", headingTag: "h2", columns: 3, images: [] };
        case "faq":
            return { heading: "FAQs", headingTag: "h2", intro: "", items: [{ question: "", answer: "" }] };
        case "testimonials":
            return { heading: "What Our Clients Say", headingTag: "h2", items: [{ name: "", designation: "", review: "", image: "", imageAlt: "", imageVisibleOn: ["desktop", "tablet", "mobile"] }] };
        case "cta":
            return { heading: "Ready to design your dream home?", headingTag: "h2", text: "", buttonText: "Get Free Estimate", buttonUrl: "/contact", secondaryText: "", secondaryUrl: "", style: "orange", align: "center" };
        case "form":
            return { heading: "Book a free consultation", headingTag: "h3", text: "" };
        default:
            return {};
    }
};

const rand = () => Math.random().toString(36).slice(2, 8);
export const makeSectionId = () => `${rand()}${Date.now().toString(36).slice(-3)}`.replace(/[^a-z0-9]/g, "");

export const sectionKey = (section) => `${SECTION_KEY_PREFIX}${section.id}`;
export const isCustomKey = (key) => typeof key === "string" && key.startsWith(SECTION_KEY_PREFIX);

export const newSection = (type) => {
    const meta = SECTION_TYPES.find((t) => t.type === type) || SECTION_TYPES[0];
    return { id: makeSectionId(), type: meta.type, name: "", placement: meta.placement, hidden: false, visibleOn: ["desktop", "tablet", "mobile"], data: defaultData(meta.type) };
};

// deep copy with a new id (used by "Duplicate")
export const duplicateSection = (section) => {
    const copy = JSON.parse(JSON.stringify(section));
    copy.id = makeSectionId();
    copy.name = section.name ? `${section.name} (copy)` : "";
    return copy;
};

/* ---------- sanitising (everything that comes from storage or the editor goes through here) ---------- */

const str = (value, max = 500) => String(value ?? "").trim().slice(0, max);
const tag = (value, fallback = "h2") => (HEADING_TAGS.includes(value) ? value : fallback);
const oneOf = (value, list, fallback) => (list.includes(value) ? value : fallback);

// internal path, http(s), tel: or mailto: - anything else (javascript: ...) becomes ""
export const safeUrl = (value) => {
    const url = str(value, 500);
    if (!url) return "";
    if (url.startsWith("/") && !url.startsWith("//")) return url;
    return /^(https?:\/\/|tel:|mailto:)/i.test(url) ? url : "";
};

const cleanData = (type, raw) => {
    const d = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const base = defaultData(type);
    switch (type) {
        case "banner":
            return {
                image: str(d.image), alt: str(d.alt, 255), heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
                subheading: str(d.subheading, 400), buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl),
                height: oneOf(d.height, ["sm", "md", "lg"], "md"), align: oneOf(d.align, ["left", "center"], "left"),
                mobileImage: str(d.mobileImage),
                overlay: Math.min(80, Math.max(0, Number.isFinite(Number(d.overlay)) ? Number(d.overlay) : 40)),
            };
        case "text":
            return { heading: str(d.heading, 200), headingTag: tag(d.headingTag), html: String(d.html ?? "").slice(0, 60000) };
        case "gallery":
            return {
                heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), columns: oneOf(Number(d.columns), [2, 3, 4], 3),
                images: (Array.isArray(d.images) ? d.images : []).slice(0, LIMITS.gallery)
                    .map((img) => ({ url: str(img?.url), alt: str(img?.alt, 255), caption: str(img?.caption, 200), visibleOn: normalizeVisibleOn(img?.visibleOn) })),
            };
        case "faq":
            return {
                heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), intro: str(d.intro, 600),
                questionTag: tag(d.questionTag, "h3"),
                items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.faq)
                    .map((item) => ({
                        question: str(item?.question, 300), answer: String(item?.answer ?? "").trim().slice(0, 3000),
                        linkText: str(item?.linkText, 120), linkUrl: safeUrl(item?.linkUrl),
                    })),
            };
        case "testimonials":
            return {
                heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag),
                items: (Array.isArray(d.items) ? d.items : []).slice(0, LIMITS.testimonials)
                    .map((item) => ({ name: str(item?.name, 120), designation: str(item?.designation, 120), review: String(item?.review ?? "").trim().slice(0, 1200), image: str(item?.image), imageAlt: str(item?.imageAlt, 255), imageVisibleOn: normalizeVisibleOn(item?.imageVisibleOn) })),
            };
        case "cta":
            return {
                heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag), text: str(d.text, 600),
                buttonText: str(d.buttonText, 60), buttonUrl: safeUrl(d.buttonUrl), secondaryText: str(d.secondaryText, 60), secondaryUrl: safeUrl(d.secondaryUrl),
                style: oneOf(d.style, ["orange", "dark", "light"], "orange"), align: oneOf(d.align, ["left", "center"], "center"),
            };
        case "form":
            return { heading: str(d.heading ?? base.heading, 200), headingTag: tag(d.headingTag, "h3"), text: str(d.text, 400) };
        default:
            return {};
    }
};

/** anything (array, JSON string, undefined) -> a clean array of sections. Unknown types / duplicate ids are dropped. */
export const normalizeSections = (raw, { allowBottom = true } = {}) => {
    let list = raw;
    if (typeof list === "string") {
        try { list = JSON.parse(list); } catch { list = []; }
    }
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const item of list.slice(0, MAX_CUSTOM_SECTIONS)) {
        if (!item || typeof item !== "object") continue;
        const meta = SECTION_TYPES.find((t) => t.type === item.type);
        let id = String(item.id || "").replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, 16);
        if (!meta) continue;
        if (!id || seen.has(id)) id = makeSectionId();
        seen.add(id);
        let placement = oneOf(item.placement, ["main", "sidebar", "bottom"], meta.placement);
        if (placement === "bottom" && !allowBottom) placement = "main";
        out.push({ id, type: meta.type, name: str(item.name, 80), placement, hidden: Boolean(item.hidden), visibleOn: normalizeVisibleOn(item.visibleOn), data: cleanData(meta.type, item.data) });
    }
    return out;
};

/* ---------- link to the existing section-order system ---------- */

export const sectionLabel = (section) => {
    const base = TYPE_LABELS[section.type] || section.type;
    const hint = section.name || section.data?.heading || "";
    return `${base}${hint ? `: ${hint}` : ""}${section.hidden ? " (hidden)" : ""}`.slice(0, 70);
};

/** custom sections -> entries for createSectionTools / SectionOrderManager  ({ key, label, column }) */
export const customOrderEntries = (sections) =>
    (Array.isArray(sections) ? sections : []).map((s) => ({ key: sectionKey(s), label: `✦ ${sectionLabel(s)}`, column: s.placement }));

/** built-in sections + custom sections -> the tools used for normalising / reading the saved order */
export const buildSectionTools = (baseSections, customSections) =>
    createSectionTools([...baseSections, ...customOrderEntries(customSections)]);

/** put `key` into an order list right after the last item of the same column (or at the end) */
export const insertKeyAfterColumn = (order, key, column, allSections) => {
    const columnOf = Object.fromEntries(allSections.map((s) => [s.key, s.column]));
    const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
    let at = -1;
    list.forEach((k, i) => { if (columnOf[k] === column) at = i; });
    if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
    return list;
};

export const insertKeyAfter = (order, key, afterKey) => {
    const list = (Array.isArray(order) ? order : []).filter((k) => k !== key);
    const at = list.indexOf(afterKey);
    if (at >= 0) list.splice(at + 1, 0, key); else list.push(key);
    return list;
};

export const removeKey = (order, key) => (Array.isArray(order) ? order : []).filter((k) => k !== key);

/* ---------- reusable templates ---------- */
// A template = the custom sections + the desktop / mobile order. Ids are swapped for t0, t1 ... so the
// same template can be applied to many pages (each application creates fresh ids).

export const layoutToTemplate = (customSections, sectionOrder) => {
    const sections = normalizeSections(customSections);
    const map = {};
    sections.forEach((s, i) => { map[sectionKey(s)] = `${SECTION_KEY_PREFIX}t${i}`; });
    const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
    return {
        version: 1,
        sections: sections.map((s, i) => ({ ...s, id: `t${i}` })),
        sectionOrder: { desktop: swap(sectionOrder?.desktop), mobile: swap(sectionOrder?.mobile) },
    };
};

/** template -> { customSections, sectionOrder } with brand-new ids, ready to put into the editor state */
export const templateToLayout = (template, { allowBottom = true } = {}) => {
    const clean = normalizeSections(template?.sections, { allowBottom });
    const fresh = clean.map((s) => ({ ...s, id: makeSectionId() }));
    const map = {};
    clean.forEach((s, i) => { map[sectionKey(s)] = sectionKey(fresh[i]); });
    const swap = (list) => (Array.isArray(list) ? list : []).map((k) => map[k] || k);
    return {
        customSections: fresh,
        sectionOrder: { desktop: swap(template?.sectionOrder?.desktop), mobile: swap(template?.sectionOrder?.mobile) },
    };
};

/** FAQ questions of all visible builder FAQ sections - used for the FAQPage structured data */
export const collectBuilderFaqs = (customSections) =>
    normalizeSections(customSections)
        .filter((s) => s.type === "faq" && !s.hidden)
        .flatMap((s) => s.data.items)
        .filter((item) => item.question && item.answer);

/** what to STORE: normalised, and without the empty rows an editor left behind (blank image / question / review) */
export const prepareSectionsForSave = (customSections, options) =>
    normalizeSections(customSections, options).map((s) => {
        const data = { ...s.data };
        if (s.type === "gallery") data.images = data.images.filter((item) => item.url);
        if (s.type === "faq") data.items = data.items.filter((item) => item.question && item.answer);
        if (s.type === "testimonials") data.items = data.items.filter((item) => item.review);
        return { ...s, data };
    });
