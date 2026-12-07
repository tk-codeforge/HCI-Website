// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";
// import { buildButtonCss } from "@/utils/buttonStyles";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// /* ------------------------------------------------------------------ */
// // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// const FONT_CHOICES = [
//     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
//     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
//     { label: "Roboto", stack: "'Roboto', sans-serif" },
//     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
//     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
//     { label: "Lato", stack: "'Lato', sans-serif" },
//     { label: "Playfair Display", stack: "'Playfair Display', serif" },
//     { label: "Merriweather", stack: "'Merriweather', serif" },
//     { label: "Nunito", stack: "'Nunito', sans-serif" },
//     { label: "Raleway", stack: "'Raleway', sans-serif" },
// ];
// // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
//     id: stack,
//     value: stack,
//     label,
//     name: label,
// }));
// const googleFontsUrl = (labels) =>
//     `https://fonts.googleapis.com/css2?${labels
//         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
//         .join("&")}&display=swap`;
// const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// const stateBase = (selector) => {
//     if (!selector || selector.includes(",") || selector.includes("::")) {
//         return "";
//     }
//     const base = selector.replace(
//         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
//         ""
//     );
//     return base !== selector ? base : "";
// };

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// // The editor stores typography as !important so it beats the website CSS. While editing,
// // show the plain values (the !important flags are added again on save).
// // Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// // Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// // heading that is not block level). Move it onto the heading itself so that the button works.
// const normalizeLoadedHeadings = (html) => {
//     if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");

//     doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
//         const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
//         if (attrAlign && !heading.style.textAlign) {
//             heading.style.textAlign = attrAlign;
//         }
//         heading.removeAttribute("align");

//         // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
//         heading.querySelectorAll("[style]").forEach((child) => {
//             const childAlign = child.style.textAlign;
//             if (childAlign) {
//                 if (!heading.style.textAlign) heading.style.textAlign = childAlign;
//                 child.style.removeProperty("text-align");
//                 if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
//             }
//         });

//         // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
//         const display = heading.style.display;
//         if (display && /^inline/.test(display)) heading.style.display = "block";
//         if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
//             heading.style.removeProperty("width");
//         }
//     });

//     return doc.body.innerHTML;
// };

// const prepareLoadedHtml = (html) =>
//     typeof html === "string"
//         ? normalizeLoadedHeadings(
//               repairSvgDataUris(html)
//                   .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
//                   .replace(/\s*!important\b/gi, "")
//           )
//         : html;

// // After the Text align button is used, remove any alignment left on the elements inside the
// // heading / paragraph, so that the choice always wins.
// const clearInnerAlign = (component) => {
//     try {
//         const tag = String(component?.get?.("tagName") || "");
//         if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
//         if (!component.getStyle?.()?.["text-align"]) return;

//         component.find("*").forEach((child) => {
//             if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
//             const attrs = child.getAttributes?.() || {};
//             if (/text-align/i.test(attrs.style || "")) {
//                 child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
//             }
//         });

//         const display = component.getStyle?.()?.display;
//         if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
//             component.addStyle({ display: "block" });
//         }
//     } catch {
//         /* ignore */
//     }
// };

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const declarations = (style, forceImportant) =>
//         Array.from(style)
//             .filter((prop) => style.getPropertyValue(prop) !== "initial")
//             .map((prop) => {
//                 const important = forceImportant || style.getPropertyPriority(prop);
//                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
//             })
//             .join("; ");

//     const baseRules = []; // desktop styles that tablet / mobile must be able to override
//     const otherRules = []; // :hover etc.
//     const mediaRules = []; // tablet / mobile

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
//         //    so every property that a media rule changes must NOT stay inline on the
//         //    element. Remember which ones, and make the media rules !important.
//         const overriddenProps = new Map(); // selector -> Set(property)

//         rules.forEach((rule) => {
//             if (rule.type !== 4) {
//                 return;
//             }

//             const inner = Array.from(rule.cssRules || [])
//                 .filter((innerRule) => innerRule.type === 1)
//                 .map((innerRule) => {
//                     const selector = innerRule.selectorText || "";
//                     const known = overriddenProps.get(selector) || new Set();
//                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
//                     overriddenProps.set(selector, known);
//                     return `${selector} { ${declarations(innerRule.style, true)} }`;
//                 });

//             if (inner.length) {
//                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
//             } else {
//                 mediaRules.push(rule.cssText);
//             }
//         });

//         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
//         //     style="" always beats a stylesheet rule, so every property that a state rule
//         //     changes must NOT stay inline on the element.
//         rules.forEach((rule) => {
//             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

//             if (!base) {
//                 return;
//             }

//             const known = overriddenProps.get(base) || new Set();
//             Array.from(rule.style).forEach((prop) => known.add(prop));
//             overriddenProps.set(base, known);
//         });

//         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
//         rules.forEach((rule) => {
//             if (rule.type === 4) {
//                 return;
//             }

//             const selector = rule.type === 1 ? rule.selectorText || "" : "";

//             if (rule.type !== 1 || !selector || selector.includes(":")) {
//                 otherRules.push(
//                     stateBase(selector)
//                         ? `${selector} { ${declarations(rule.style, true)} }`
//                         : rule.cssText
//                 );
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             const overridden = overriddenProps.get(selector);
//             const inlineParts = [];
//             const baseParts = [];

//             if (!overridden) {
//                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
//                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
//             } else {
//                 Array.from(rule.style)
//                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
//                     .forEach((prop) => {
//                         const value = rule.style.getPropertyValue(prop);

//                         if (overridden.has(prop)) {
//                             baseParts.push(`${prop}: ${value} !important`);
//                         } else {
//                             inlineParts.push(
//                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
//                             );
//                         }
//                     });
//             }

//             if (baseParts.length && targets.length) {
//                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
//             }

//             if (inlineParts.length) {
//                 targets.forEach((el) => {
//                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                     const added = inlineParts.join("; ");
//                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//                 });
//             }
//         });
//     } finally {
//         styleEl.remove();
//     }

//     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
//     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
//     // on the website. Keep the divider the way it looks in the editor.
//     body.querySelectorAll("hr").forEach((hr) => {
//         if (!hr.style.opacity) hr.style.opacity = "1";
//         if (!hr.style.height) hr.style.height = "0";
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     // The website CSS forces heading colour/size/weight with !important (and paragraph
//     // weight), which silently beats inline styles. Mark typography chosen in the editor
//     // as !important too, so what you set in the editor is what the website shows.
//     const TYPOGRAPHY = [
//         "color",
//         "font-size",
//         "font-weight",
//         "font-family",
//         "font-style",
//         "line-height",
//         "letter-spacing",
//         "text-transform",
//     ];
//     body.querySelectorAll("[style]").forEach((el) => {
//         TYPOGRAPHY.forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // so they also show on the website. The tag is removed again when the content is loaded.
// const fontImportTag = (html) => {
//     const used = FONT_CHOICES.filter(
//         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
//     ).map((font) => font.label);

//     return used.length
//         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
//         : "";
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
//     return `${clean}${fontImportTag(clean)}`;
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
//     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
//     editor.Components.addType("heading", {
//         extend: "text",
//         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
//     });

//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Buttons: always follow the global Button Style (CMS > Global Site Settings > Button Style) ----
//     blocks.add("button-primary", {
//         label: "Primary Button",
//         category: "Buttons",
//         content: {
//             type: "link",
//             classes: ["hc-btn", "hc-btn-primary"],
//             content: "Get Free Estimate",
//             attributes: { href: "https://" },
//         },
//     });
//     blocks.add("button-secondary", {
//         label: "Secondary Button",
//         category: "Buttons",
//         content: {
//             type: "link",
//             classes: ["hc-btn", "hc-btn-secondary"],
//             content: "Learn More",
//             attributes: { href: "https://" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = prepareLoadedHtml(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let mediaObserver = null;
//         let syncMedia = () => {};

//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "").trim();

//             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
//             // real image yet, so do not ask for alt text for it. Only real URLs need alt text.
//             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
//                 return;
//             }

//             // Uploaded in this editor: alt text was already asked once, at upload time.
//             const knownAlt = altBySrc.get(src);

//             if (knownAlt) {
//                 if (String(component.getAttributes()?.alt || "") !== knownAlt) {
//                     component.addAttributes({ alt: knownAlt });
//                 }
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 canvas: { styles: [CANVAS_FONTS_URL] },
//                 selectorManager: {
//                     // Pick a state in the style panel (Classes > State), then change styles.
//                     states: [
//                         { name: "hover", label: "Hover (mouse over)" },
//                         { name: "active", label: "Click (while pressed)" },
//                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
//                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
//                     ],
//                 },
//                 deviceManager: {
//                     devices: [
//                         { id: "desktop", name: "Desktop", width: "" },
//                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
//                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
//                     ],
//                 },
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 { extend: "font-family", options: FONT_OPTIONS },
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             // The preview area is narrower than the real tablet / desktop breakpoints, so the
//             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
//             // Decide it by the SELECTED device instead:
//             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
//             syncMedia = () => {
//                 try {
//                     const doc = editor.Canvas.getDocument?.();
//                     if (!doc) {
//                         return;
//                     }

//                     const device = editor.Devices.get(editor.getDevice());
//                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

//                     doc.querySelectorAll("style").forEach((styleTag) => {
//                         const match = (styleTag.textContent || "").match(
//                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
//                         );

//                         if (!match) {
//                             return;
//                         }

//                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

//                         if (active) {
//                             styleTag.removeAttribute("media");
//                         } else {
//                             styleTag.setAttribute("media", "not all");
//                         }
//                     });
//                 } catch {
//                     /* editor may be gone */
//                 }
//             };
//             editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 // A click on bold / link text inside a heading selects the heading itself,
//                 // so Text align, size, colour... apply to the whole heading.
//                 if (component && !editor.getEditing?.()) {
//                     let parent = component.parent?.();

//                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
//                         parent = parent.parent?.();
//                     }

//                     if (parent) {
//                         editor.select(parent);
//                         return;
//                     }
//                 }

//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:styleUpdate", (component, property) => {
//                 if (!property || property === "text-align") {
//                     clearInnerAlign(component);
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Show the global Button Style on the Primary / Secondary Button blocks.
//                 // Preview only: this style tag lives inside the canvas and is never part of the saved content.
//                 (async () => {
//                     try {
//                         const res = await api.get("/site-settings");
//                         const doc = editor.Canvas.getDocument?.();
//                         if (!doc?.head) {
//                             return;
//                         }
//                         let tag = doc.getElementById("hc-global-buttons");
//                         if (!tag) {
//                             tag = doc.createElement("style");
//                             tag.id = "hc-global-buttons";
//                             doc.head.appendChild(tag);
//                         }
//                         tag.textContent = buildButtonCss(res?.data?.button_style);
//                     } catch {
//                         /* preview only - ignore */
//                     }
//                 })();

//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 syncMedia();

//                 try {
//                     const canvasDoc = editor.Canvas.getDocument?.();
//                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
//                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
//                         mediaObserver.observe(canvasDoc.documentElement, {
//                             childList: true,
//                             subtree: true,
//                             characterData: true,
//                         });
//                     }
//                 } catch {
//                     /* ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(prepareLoadedHtml(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;



// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// /* ------------------------------------------------------------------ */
// // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// const FONT_CHOICES = [
//     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
//     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
//     { label: "Roboto", stack: "'Roboto', sans-serif" },
//     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
//     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
//     { label: "Lato", stack: "'Lato', sans-serif" },
//     { label: "Playfair Display", stack: "'Playfair Display', serif" },
//     { label: "Merriweather", stack: "'Merriweather', serif" },
//     { label: "Nunito", stack: "'Nunito', sans-serif" },
//     { label: "Raleway", stack: "'Raleway', sans-serif" },
// ];
// // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
//     id: stack,
//     value: stack,
//     label,
//     name: label,
// }));
// const googleFontsUrl = (labels) =>
//     `https://fonts.googleapis.com/css2?${labels
//         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
//         .join("&")}&display=swap`;
// const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// const stateBase = (selector) => {
//     if (!selector || selector.includes(",") || selector.includes("::")) {
//         return "";
//     }
//     const base = selector.replace(
//         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
//         ""
//     );
//     return base !== selector ? base : "";
// };

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// // The editor stores typography as !important so it beats the website CSS. While editing,
// // show the plain values (the !important flags are added again on save).
// // Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// // Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// // heading that is not block level). Move it onto the heading itself so that the button works.
// const normalizeLoadedHeadings = (html) => {
//     if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");

//     doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
//         const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
//         if (attrAlign && !heading.style.textAlign) {
//             heading.style.textAlign = attrAlign;
//         }
//         heading.removeAttribute("align");

//         // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
//         heading.querySelectorAll("[style]").forEach((child) => {
//             const childAlign = child.style.textAlign;
//             if (childAlign) {
//                 if (!heading.style.textAlign) heading.style.textAlign = childAlign;
//                 child.style.removeProperty("text-align");
//                 if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
//             }
//         });

//         // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
//         const display = heading.style.display;
//         if (display && /^inline/.test(display)) heading.style.display = "block";
//         if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
//             heading.style.removeProperty("width");
//         }
//     });

//     return doc.body.innerHTML;
// };

// const prepareLoadedHtml = (html) =>
//     typeof html === "string"
//         ? normalizeLoadedHeadings(
//               repairSvgDataUris(html)
//                   .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
//                   .replace(/\s*!important\b/gi, "")
//           )
//         : html;

// // After the Text align button is used, remove any alignment left on the elements inside the
// // heading / paragraph, so that the choice always wins.
// const clearInnerAlign = (component) => {
//     try {
//         const tag = String(component?.get?.("tagName") || "");
//         if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
//         if (!component.getStyle?.()?.["text-align"]) return;

//         component.find("*").forEach((child) => {
//             if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
//             const attrs = child.getAttributes?.() || {};
//             if (/text-align/i.test(attrs.style || "")) {
//                 child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
//             }
//         });

//         const display = component.getStyle?.()?.display;
//         if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
//             component.addStyle({ display: "block" });
//         }
//     } catch {
//         /* ignore */
//     }
// };

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const declarations = (style, forceImportant) =>
//         Array.from(style)
//             .filter((prop) => style.getPropertyValue(prop) !== "initial")
//             .map((prop) => {
//                 const important = forceImportant || style.getPropertyPriority(prop);
//                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
//             })
//             .join("; ");

//     const baseRules = []; // desktop styles that tablet / mobile must be able to override
//     const otherRules = []; // :hover etc.
//     const mediaRules = []; // tablet / mobile

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
//         //    so every property that a media rule changes must NOT stay inline on the
//         //    element. Remember which ones, and make the media rules !important.
//         const overriddenProps = new Map(); // selector -> Set(property)

//         rules.forEach((rule) => {
//             if (rule.type !== 4) {
//                 return;
//             }

//             const inner = Array.from(rule.cssRules || [])
//                 .filter((innerRule) => innerRule.type === 1)
//                 .map((innerRule) => {
//                     const selector = innerRule.selectorText || "";
//                     const known = overriddenProps.get(selector) || new Set();
//                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
//                     overriddenProps.set(selector, known);
//                     return `${selector} { ${declarations(innerRule.style, true)} }`;
//                 });

//             if (inner.length) {
//                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
//             } else {
//                 mediaRules.push(rule.cssText);
//             }
//         });

//         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
//         //     style="" always beats a stylesheet rule, so every property that a state rule
//         //     changes must NOT stay inline on the element.
//         rules.forEach((rule) => {
//             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

//             if (!base) {
//                 return;
//             }

//             const known = overriddenProps.get(base) || new Set();
//             Array.from(rule.style).forEach((prop) => known.add(prop));
//             overriddenProps.set(base, known);
//         });

//         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
//         rules.forEach((rule) => {
//             if (rule.type === 4) {
//                 return;
//             }

//             const selector = rule.type === 1 ? rule.selectorText || "" : "";

//             if (rule.type !== 1 || !selector || selector.includes(":")) {
//                 otherRules.push(
//                     stateBase(selector)
//                         ? `${selector} { ${declarations(rule.style, true)} }`
//                         : rule.cssText
//                 );
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             const overridden = overriddenProps.get(selector);
//             const inlineParts = [];
//             const baseParts = [];

//             if (!overridden) {
//                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
//                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
//             } else {
//                 Array.from(rule.style)
//                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
//                     .forEach((prop) => {
//                         const value = rule.style.getPropertyValue(prop);

//                         if (overridden.has(prop)) {
//                             baseParts.push(`${prop}: ${value} !important`);
//                         } else {
//                             inlineParts.push(
//                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
//                             );
//                         }
//                     });
//             }

//             if (baseParts.length && targets.length) {
//                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
//             }

//             if (inlineParts.length) {
//                 targets.forEach((el) => {
//                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                     const added = inlineParts.join("; ");
//                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//                 });
//             }
//         });
//     } finally {
//         styleEl.remove();
//     }

//     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
//     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
//     // on the website. Keep the divider the way it looks in the editor.
//     body.querySelectorAll("hr").forEach((hr) => {
//         if (!hr.style.opacity) hr.style.opacity = "1";
//         if (!hr.style.height) hr.style.height = "0";
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     // The website CSS forces heading colour/size/weight with !important (and paragraph
//     // weight), which silently beats inline styles. Mark typography chosen in the editor
//     // as !important too, so what you set in the editor is what the website shows.
//     const TYPOGRAPHY = [
//         "color",
//         "font-size",
//         "font-weight",
//         "font-family",
//         "font-style",
//         "line-height",
//         "letter-spacing",
//         "text-transform",
//     ];
//     body.querySelectorAll("[style]").forEach((el) => {
//         TYPOGRAPHY.forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // so they also show on the website. The tag is removed again when the content is loaded.
// const fontImportTag = (html) => {
//     const used = FONT_CHOICES.filter(
//         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
//     ).map((font) => font.label);

//     return used.length
//         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
//         : "";
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
//     return `${clean}${fontImportTag(clean)}`;
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
//     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
//     editor.Components.addType("heading", {
//         extend: "text",
//         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
//     });

//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = prepareLoadedHtml(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let mediaObserver = null;
//         let syncMedia = () => {};

//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "").trim();

//             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
//             // real image yet, so do not ask for alt text for it. Only real URLs need alt text.
//             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
//                 return;
//             }

//             // Uploaded in this editor: alt text was already asked once, at upload time.
//             const knownAlt = altBySrc.get(src);

//             if (knownAlt) {
//                 if (String(component.getAttributes()?.alt || "") !== knownAlt) {
//                     component.addAttributes({ alt: knownAlt });
//                 }
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 canvas: { styles: [CANVAS_FONTS_URL] },
//                 selectorManager: {
//                     // Pick a state in the style panel (Classes > State), then change styles.
//                     states: [
//                         { name: "hover", label: "Hover (mouse over)" },
//                         { name: "active", label: "Click (while pressed)" },
//                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
//                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
//                     ],
//                 },
//                 deviceManager: {
//                     devices: [
//                         { id: "desktop", name: "Desktop", width: "" },
//                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
//                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
//                     ],
//                 },
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 { extend: "font-family", options: FONT_OPTIONS },
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             // The preview area is narrower than the real tablet / desktop breakpoints, so the
//             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
//             // Decide it by the SELECTED device instead:
//             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
//             syncMedia = () => {
//                 try {
//                     const doc = editor.Canvas.getDocument?.();
//                     if (!doc) {
//                         return;
//                     }

//                     const device = editor.Devices.get(editor.getDevice());
//                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

//                     doc.querySelectorAll("style").forEach((styleTag) => {
//                         const match = (styleTag.textContent || "").match(
//                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
//                         );

//                         if (!match) {
//                             return;
//                         }

//                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

//                         if (active) {
//                             styleTag.removeAttribute("media");
//                         } else {
//                             styleTag.setAttribute("media", "not all");
//                         }
//                     });
//                 } catch {
//                     /* editor may be gone */
//                 }
//             };
//             editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 // A click on bold / link text inside a heading selects the heading itself,
//                 // so Text align, size, colour... apply to the whole heading.
//                 if (component && !editor.getEditing?.()) {
//                     let parent = component.parent?.();

//                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
//                         parent = parent.parent?.();
//                     }

//                     if (parent) {
//                         editor.select(parent);
//                         return;
//                     }
//                 }

//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:styleUpdate", (component, property) => {
//                 if (!property || property === "text-align") {
//                     clearInnerAlign(component);
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 syncMedia();

//                 try {
//                     const canvasDoc = editor.Canvas.getDocument?.();
//                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
//                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
//                         mediaObserver.observe(canvasDoc.documentElement, {
//                             childList: true,
//                             subtree: true,
//                             characterData: true,
//                         });
//                     }
//                 } catch {
//                     /* ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(prepareLoadedHtml(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;




// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const leftovers = [];

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         rules.forEach((rule) => {
//             const isStyleRule = rule.type === 1;
//             const selector = isStyleRule ? rule.selectorText || "" : "";

//             if (!isStyleRule || !selector || selector.includes(":")) {
//                 leftovers.push(rule.cssText);
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 leftovers.push(rule.cssText);
//                 return;
//             }

//             targets.forEach((el) => {
//                 const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                 const added = rule.style.cssText.trim();
//                 el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//             });
//         });
//     } finally {
//         styleEl.remove();
//     }

//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     return forceHttpsHtml(sanitizeHtml(merged)).trim();
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #dcdcdc;margin:16px 0;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = repairSvgDataUris(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "");

//             if (!src || src.startsWith("data:")) {
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 "font-family",
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(repairSvgDataUris(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;


// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// // The editor stores typography as !important so it beats the website CSS. While editing,
// // show the plain values (the !important flags are added again on save).
// const prepareLoadedHtml = (html) =>
//     typeof html === "string"
//         ? repairSvgDataUris(html).replace(/\s*!important\b/gi, "")
//         : html;

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const declarations = (style, forceImportant) =>
//         Array.from(style)
//             .filter((prop) => style.getPropertyValue(prop) !== "initial")
//             .map((prop) => {
//                 const important = forceImportant || style.getPropertyPriority(prop);
//                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
//             })
//             .join("; ");

//     const baseRules = []; // desktop styles that tablet / mobile must be able to override
//     const otherRules = []; // :hover etc.
//     const mediaRules = []; // tablet / mobile

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
//         //    so every property that a media rule changes must NOT stay inline on the
//         //    element. Remember which ones, and make the media rules !important.
//         const overriddenProps = new Map(); // selector -> Set(property)

//         rules.forEach((rule) => {
//             if (rule.type !== 4) {
//                 return;
//             }

//             const inner = Array.from(rule.cssRules || [])
//                 .filter((innerRule) => innerRule.type === 1)
//                 .map((innerRule) => {
//                     const selector = innerRule.selectorText || "";
//                     const known = overriddenProps.get(selector) || new Set();
//                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
//                     overriddenProps.set(selector, known);
//                     return `${selector} { ${declarations(innerRule.style, true)} }`;
//                 });

//             if (inner.length) {
//                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
//             } else {
//                 mediaRules.push(rule.cssText);
//             }
//         });

//         // 2) Normal rules: inline them, except properties that a media rule overrides.
//         rules.forEach((rule) => {
//             if (rule.type === 4) {
//                 return;
//             }

//             const selector = rule.type === 1 ? rule.selectorText || "" : "";

//             if (rule.type !== 1 || !selector || selector.includes(":")) {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             const overridden = overriddenProps.get(selector);
//             const inlineParts = [];
//             const baseParts = [];

//             if (!overridden) {
//                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
//                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
//             } else {
//                 Array.from(rule.style)
//                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
//                     .forEach((prop) => {
//                         const value = rule.style.getPropertyValue(prop);

//                         if (overridden.has(prop)) {
//                             baseParts.push(`${prop}: ${value} !important`);
//                         } else {
//                             inlineParts.push(
//                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
//                             );
//                         }
//                     });
//             }

//             if (baseParts.length && targets.length) {
//                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
//             }

//             if (inlineParts.length) {
//                 targets.forEach((el) => {
//                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                     const added = inlineParts.join("; ");
//                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//                 });
//             }
//         });
//     } finally {
//         styleEl.remove();
//     }

//     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
//     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     // The website CSS forces heading colour/size/weight with !important (and paragraph
//     // weight), which silently beats inline styles. Mark typography chosen in the editor
//     // as !important too, so what you set in the editor is what the website shows.
//     const TYPOGRAPHY = [
//         "color",
//         "font-size",
//         "font-weight",
//         "font-family",
//         "font-style",
//         "line-height",
//         "letter-spacing",
//         "text-transform",
//     ];
//     body.querySelectorAll("[style]").forEach((el) => {
//         TYPOGRAPHY.forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     return forceHttpsHtml(sanitizeHtml(merged)).trim();
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #dcdcdc;margin:16px 0;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = prepareLoadedHtml(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let mediaObserver = null;
//         let syncMedia = () => {};

//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "");

//             if (!src || src.startsWith("data:")) {
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 deviceManager: {
//                     devices: [
//                         { id: "desktop", name: "Desktop", width: "" },
//                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
//                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
//                     ],
//                 },
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 "font-family",
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             // The preview area is narrower than the real tablet / desktop breakpoints, so the
//             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
//             // Decide it by the SELECTED device instead:
//             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
//             syncMedia = () => {
//                 try {
//                     const doc = editor.Canvas.getDocument?.();
//                     if (!doc) {
//                         return;
//                     }

//                     const device = editor.Devices.get(editor.getDevice());
//                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

//                     doc.querySelectorAll("style").forEach((styleTag) => {
//                         const match = (styleTag.textContent || "").match(
//                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
//                         );

//                         if (!match) {
//                             return;
//                         }

//                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

//                         if (active) {
//                             styleTag.removeAttribute("media");
//                         } else {
//                             styleTag.setAttribute("media", "not all");
//                         }
//                     });
//                 } catch {
//                     /* editor may be gone */
//                 }
//             };
//             editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 syncMedia();

//                 try {
//                     const canvasDoc = editor.Canvas.getDocument?.();
//                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
//                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
//                         mediaObserver.observe(canvasDoc.documentElement, {
//                             childList: true,
//                             subtree: true,
//                             characterData: true,
//                         });
//                     }
//                 } catch {
//                     /* ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(prepareLoadedHtml(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;



// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// /* ------------------------------------------------------------------ */
// // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// const FONT_CHOICES = [
//     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
//     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
//     { label: "Roboto", stack: "'Roboto', sans-serif" },
//     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
//     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
//     { label: "Lato", stack: "'Lato', sans-serif" },
//     { label: "Playfair Display", stack: "'Playfair Display', serif" },
//     { label: "Merriweather", stack: "'Merriweather', serif" },
//     { label: "Nunito", stack: "'Nunito', sans-serif" },
//     { label: "Raleway", stack: "'Raleway', sans-serif" },
// ];
// // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
//     id: stack,
//     value: stack,
//     label,
//     name: label,
// }));
// const googleFontsUrl = (labels) =>
//     `https://fonts.googleapis.com/css2?${labels
//         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
//         .join("&")}&display=swap`;
// const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// const stateBase = (selector) => {
//     if (!selector || selector.includes(",") || selector.includes("::")) {
//         return "";
//     }
//     const base = selector.replace(
//         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
//         ""
//     );
//     return base !== selector ? base : "";
// };

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// // The editor stores typography as !important so it beats the website CSS. While editing,
// // show the plain values (the !important flags are added again on save).
// const prepareLoadedHtml = (html) =>
//     typeof html === "string"
//         ? repairSvgDataUris(html)
//               .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
//               .replace(/\s*!important\b/gi, "")
//         : html;

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const declarations = (style, forceImportant) =>
//         Array.from(style)
//             .filter((prop) => style.getPropertyValue(prop) !== "initial")
//             .map((prop) => {
//                 const important = forceImportant || style.getPropertyPriority(prop);
//                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
//             })
//             .join("; ");

//     const baseRules = []; // desktop styles that tablet / mobile must be able to override
//     const otherRules = []; // :hover etc.
//     const mediaRules = []; // tablet / mobile

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
//         //    so every property that a media rule changes must NOT stay inline on the
//         //    element. Remember which ones, and make the media rules !important.
//         const overriddenProps = new Map(); // selector -> Set(property)

//         rules.forEach((rule) => {
//             if (rule.type !== 4) {
//                 return;
//             }

//             const inner = Array.from(rule.cssRules || [])
//                 .filter((innerRule) => innerRule.type === 1)
//                 .map((innerRule) => {
//                     const selector = innerRule.selectorText || "";
//                     const known = overriddenProps.get(selector) || new Set();
//                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
//                     overriddenProps.set(selector, known);
//                     return `${selector} { ${declarations(innerRule.style, true)} }`;
//                 });

//             if (inner.length) {
//                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
//             } else {
//                 mediaRules.push(rule.cssText);
//             }
//         });

//         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
//         //     style="" always beats a stylesheet rule, so every property that a state rule
//         //     changes must NOT stay inline on the element.
//         rules.forEach((rule) => {
//             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

//             if (!base) {
//                 return;
//             }

//             const known = overriddenProps.get(base) || new Set();
//             Array.from(rule.style).forEach((prop) => known.add(prop));
//             overriddenProps.set(base, known);
//         });

//         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
//         rules.forEach((rule) => {
//             if (rule.type === 4) {
//                 return;
//             }

//             const selector = rule.type === 1 ? rule.selectorText || "" : "";

//             if (rule.type !== 1 || !selector || selector.includes(":")) {
//                 otherRules.push(
//                     stateBase(selector)
//                         ? `${selector} { ${declarations(rule.style, true)} }`
//                         : rule.cssText
//                 );
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             const overridden = overriddenProps.get(selector);
//             const inlineParts = [];
//             const baseParts = [];

//             if (!overridden) {
//                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
//                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
//             } else {
//                 Array.from(rule.style)
//                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
//                     .forEach((prop) => {
//                         const value = rule.style.getPropertyValue(prop);

//                         if (overridden.has(prop)) {
//                             baseParts.push(`${prop}: ${value} !important`);
//                         } else {
//                             inlineParts.push(
//                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
//                             );
//                         }
//                     });
//             }

//             if (baseParts.length && targets.length) {
//                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
//             }

//             if (inlineParts.length) {
//                 targets.forEach((el) => {
//                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                     const added = inlineParts.join("; ");
//                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//                 });
//             }
//         });
//     } finally {
//         styleEl.remove();
//     }

//     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
//     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     // The website CSS forces heading colour/size/weight with !important (and paragraph
//     // weight), which silently beats inline styles. Mark typography chosen in the editor
//     // as !important too, so what you set in the editor is what the website shows.
//     const TYPOGRAPHY = [
//         "color",
//         "font-size",
//         "font-weight",
//         "font-family",
//         "font-style",
//         "line-height",
//         "letter-spacing",
//         "text-transform",
//     ];
//     body.querySelectorAll("[style]").forEach((el) => {
//         TYPOGRAPHY.forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // so they also show on the website. The tag is removed again when the content is loaded.
// const fontImportTag = (html) => {
//     const used = FONT_CHOICES.filter(
//         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
//     ).map((font) => font.label);

//     return used.length
//         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
//         : "";
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
//     return `${clean}${fontImportTag(clean)}`;
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
//     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
//     editor.Components.addType("heading", {
//         extend: "text",
//         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
//     });

//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #dcdcdc;margin:16px 0;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = prepareLoadedHtml(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let mediaObserver = null;
//         let syncMedia = () => {};

//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "").trim();

//             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
//             // real image yet, so do not ask for alt text for it. Only real URLs need alt text.
//             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
//                 return;
//             }

//             // Uploaded in this editor: alt text was already asked once, at upload time.
//             const knownAlt = altBySrc.get(src);

//             if (knownAlt) {
//                 if (String(component.getAttributes()?.alt || "") !== knownAlt) {
//                     component.addAttributes({ alt: knownAlt });
//                 }
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 canvas: { styles: [CANVAS_FONTS_URL] },
//                 selectorManager: {
//                     // Pick a state in the style panel (Classes > State), then change styles.
//                     states: [
//                         { name: "hover", label: "Hover (mouse over)" },
//                         { name: "active", label: "Click (while pressed)" },
//                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
//                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
//                     ],
//                 },
//                 deviceManager: {
//                     devices: [
//                         { id: "desktop", name: "Desktop", width: "" },
//                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
//                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
//                     ],
//                 },
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 { extend: "font-family", options: FONT_OPTIONS },
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             // The preview area is narrower than the real tablet / desktop breakpoints, so the
//             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
//             // Decide it by the SELECTED device instead:
//             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
//             syncMedia = () => {
//                 try {
//                     const doc = editor.Canvas.getDocument?.();
//                     if (!doc) {
//                         return;
//                     }

//                     const device = editor.Devices.get(editor.getDevice());
//                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

//                     doc.querySelectorAll("style").forEach((styleTag) => {
//                         const match = (styleTag.textContent || "").match(
//                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
//                         );

//                         if (!match) {
//                             return;
//                         }

//                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

//                         if (active) {
//                             styleTag.removeAttribute("media");
//                         } else {
//                             styleTag.setAttribute("media", "not all");
//                         }
//                     });
//                 } catch {
//                     /* editor may be gone */
//                 }
//             };
//             editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 // A click on bold / link text inside a heading selects the heading itself,
//                 // so Text align, size, colour... apply to the whole heading.
//                 if (component && !editor.getEditing?.()) {
//                     let parent = component.parent?.();

//                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
//                         parent = parent.parent?.();
//                     }

//                     if (parent) {
//                         editor.select(parent);
//                         return;
//                     }
//                 }

//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 syncMedia();

//                 try {
//                     const canvasDoc = editor.Canvas.getDocument?.();
//                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
//                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
//                         mediaObserver.observe(canvasDoc.documentElement, {
//                             childList: true,
//                             subtree: true,
//                             characterData: true,
//                         });
//                     }
//                 } catch {
//                     /* ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(prepareLoadedHtml(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;





// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const leftovers = [];

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         rules.forEach((rule) => {
//             const isStyleRule = rule.type === 1;
//             const selector = isStyleRule ? rule.selectorText || "" : "";

//             if (!isStyleRule || !selector || selector.includes(":")) {
//                 leftovers.push(rule.cssText);
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 leftovers.push(rule.cssText);
//                 return;
//             }

//             targets.forEach((el) => {
//                 const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                 const added = rule.style.cssText.trim();
//                 el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//             });
//         });
//     } finally {
//         styleEl.remove();
//     }

//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     return forceHttpsHtml(sanitizeHtml(merged)).trim();
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #dcdcdc;margin:16px 0;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = repairSvgDataUris(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "");

//             if (!src || src.startsWith("data:")) {
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 "font-family",
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(repairSvgDataUris(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;


// "use client";

// /**
//  * GrapesJS replacement for CKEditorComponent.
//  *
//  * Same props as CKEditorComponent, so a page can switch editors by changing
//  * only its import:
//  *   pageData        -> HTML string (value)
//  *   setPageData     -> called with the new HTML string on change
//  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
//  *   onEditorError   -> optional error callback
//  *
//  * The saved value is still ONE plain HTML string (CSS set in the style manager is
//  * inlined into style="" attributes), so the backend, DB columns and the public
//  * frontend keep working exactly as before.
//  */

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import grapesjs from "grapesjs";
// import DOMPurify from "isomorphic-dompurify";
// import imageCompression from "browser-image-compression";
// import api from "@/utils/api";
// import { requireAltTextPrompt } from "./CustomUploadAdapter";

// import "grapesjs/dist/css/grapes.min.css";

// const API_BASE_URL =
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// /* ------------------------------------------------------------------ */
// /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// /* ------------------------------------------------------------------ */
// const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img { max-width: 100%; height: auto; }
// table { border-collapse: collapse; width: 100%; }
// td, th { border: 1px solid #dcdcdc; padding: 8px; }
// blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// iframe { max-width: 100%; }
// p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// td, th { min-width: 60px; }
// [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// [data-hc="yt"] iframe { pointer-events: none; }
// [data-hc="yt"] iframe:not([src]) { display: none; }
// `;

// /* Bigger, easier right-hand panel (admin editor only, never saved). */
// const EDITOR_UI_CSS = `
// .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// .grapes-editor-component-host .gjs-sm-sector-title,
// .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// .grapes-editor-component-host .gjs-sm-label,
// .grapes-editor-component-host .gjs-label,
// .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// .grapes-editor-component-host .gjs-field input,
// .grapes-editor-component-host .gjs-field select,
// .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// `;

// // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // image. Repair them on load; they are saved in the fixed form on the next edit.
// const repairSvgDataUris = (html) =>
//     typeof html === "string"
//         ? html.replace(
//               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
//               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
//           )
//         : html;

// // The editor stores typography as !important so it beats the website CSS. While editing,
// // show the plain values (the !important flags are added again on save).
// const prepareLoadedHtml = (html) =>
//     typeof html === "string"
//         ? repairSvgDataUris(html).replace(/\s*!important\b/gi, "")
//         : html;

// const sanitizeHtml = (inputHtml) =>
//     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "referrerpolicy",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const normalizeMediaUrl = (url = "") => {
//     if (typeof url !== "string" || !url.trim()) {
//         return "";
//     }

//     const clean = url.trim().replace(/\\/g, "/");

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith("http://")) {
//         return clean.replace(/^http:\/\//i, "https://");
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || "upload");
//     const mimeType = String(file?.type || "").toLowerCase();

//     if (mimeType === "image/webp") {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
//         return `${withoutExtension || "upload"}.webp`;
//     }

//     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// };

// /**
//  * Same upload flow the CKEditor adapter used: alt text prompt -> WebP compression
//  * -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String((await requireAltTextPrompt()) || "").trim();

//     let uploadFile = file;

//     try {
//         uploadFile = await imageCompression(file, {
//             maxSizeMB: 1,
//             maxWidthOrHeight: 1024,
//             useWebWorker: false,
//             fileType: "image/webp",
//         });
//     } catch (compressionError) {
//         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
//     }

//     const formData = new FormData();
//     formData.append("image", uploadFile, getUploadFilename(uploadFile));
//     formData.append("alt_text", altText);

//     const response = await api.post("/cms-parent-child/upload-image", formData);
//     const responseData = response?.data || {};
//     const finalUrl = responseData.url || responseData.data?.url || "";

//     if (!finalUrl) {
//         throw new Error("Image URL is missing from the upload response.");
//     }

//     return { src: normalizeMediaUrl(finalUrl), alt: altText };
// };

// /**
//  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
//  * stores a single HTML string, so copy every simple rule onto its elements as an
//  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
//  * are kept in one trailing <style> block.
//  */
// const inlineCss = (html, css) => {
//     if (!css || !css.trim()) {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const styleEl = document.createElement("style");
//     styleEl.media = "not all"; // never affects the admin page itself
//     styleEl.textContent = css;
//     document.head.appendChild(styleEl);

//     const declarations = (style, forceImportant) =>
//         Array.from(style)
//             .filter((prop) => style.getPropertyValue(prop) !== "initial")
//             .map((prop) => {
//                 const important = forceImportant || style.getPropertyPriority(prop);
//                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
//             })
//             .join("; ");

//     const baseRules = []; // desktop styles that tablet / mobile must be able to override
//     const otherRules = []; // :hover etc.
//     const mediaRules = []; // tablet / mobile

//     try {
//         const rules = Array.from(styleEl.sheet?.cssRules || []);

//         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
//         //    so every property that a media rule changes must NOT stay inline on the
//         //    element. Remember which ones, and make the media rules !important.
//         const overriddenProps = new Map(); // selector -> Set(property)

//         rules.forEach((rule) => {
//             if (rule.type !== 4) {
//                 return;
//             }

//             const inner = Array.from(rule.cssRules || [])
//                 .filter((innerRule) => innerRule.type === 1)
//                 .map((innerRule) => {
//                     const selector = innerRule.selectorText || "";
//                     const known = overriddenProps.get(selector) || new Set();
//                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
//                     overriddenProps.set(selector, known);
//                     return `${selector} { ${declarations(innerRule.style, true)} }`;
//                 });

//             if (inner.length) {
//                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
//             } else {
//                 mediaRules.push(rule.cssText);
//             }
//         });

//         // 2) Normal rules: inline them, except properties that a media rule overrides.
//         rules.forEach((rule) => {
//             if (rule.type === 4) {
//                 return;
//             }

//             const selector = rule.type === 1 ? rule.selectorText || "" : "";

//             if (rule.type !== 1 || !selector || selector.includes(":")) {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             let targets = [];
//             try {
//                 targets = Array.from(doc.body.querySelectorAll(selector));
//             } catch {
//                 otherRules.push(rule.cssText);
//                 return;
//             }

//             const overridden = overriddenProps.get(selector);
//             const inlineParts = [];
//             const baseParts = [];

//             if (!overridden) {
//                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
//                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
//             } else {
//                 Array.from(rule.style)
//                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
//                     .forEach((prop) => {
//                         const value = rule.style.getPropertyValue(prop);

//                         if (overridden.has(prop)) {
//                             baseParts.push(`${prop}: ${value} !important`);
//                         } else {
//                             inlineParts.push(
//                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
//                             );
//                         }
//                     });
//             }

//             if (baseParts.length && targets.length) {
//                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
//             }

//             if (inlineParts.length) {
//                 targets.forEach((el) => {
//                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
//                     const added = inlineParts.join("; ");
//                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
//                 });
//             }
//         });
//     } finally {
//         styleEl.remove();
//     }

//     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
//     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
//     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
//     return `${doc.body.innerHTML}${style}`;
// };

// const YT_ALLOW =
//     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// /**
//  * Makes the saved HTML look on the website the way it looks in the editor:
//  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
//  * - arrow / tick icons: fixed size, inline, and never loose at the root level
//  *   (loose images get centered / stacked by the page wrapper)
//  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
//  */
// const normalizeHtml = (html) => {
//     if (!html || typeof DOMParser === "undefined") {
//         return html;
//     }

//     const doc = new DOMParser().parseFromString(html, "text/html");
//     const body = doc.body;

//     body.querySelectorAll("table").forEach((table) => {
//         if (!table.style.display) table.style.display = "table";
//         if (!table.style.width) table.style.width = "100%";
//         table.style.whiteSpace = "normal";

//         const parent = table.parentElement;
//         const alreadyWrapped =
//             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

//         if (!alreadyWrapped) {
//             const wrapper = doc.createElement("div");
//             wrapper.setAttribute("data-hc", "table");
//             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
//             table.replaceWith(wrapper);
//             wrapper.appendChild(table);
//         }
//     });

//     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
//         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

//         if (!img.style.width) img.style.width = size;
//         if (!img.style.height) img.style.height = size;
//         img.style.display = "inline-block";
//         img.style.verticalAlign = "middle";

//         if (img.parentElement === body) {
//             const previous = img.previousElementSibling;

//             if (previous && previous.getAttribute("data-hc") === "icons") {
//                 previous.appendChild(img);
//             } else {
//                 const line = doc.createElement("p");
//                 line.setAttribute("data-hc", "icons");
//                 img.replaceWith(line);
//                 line.appendChild(img);
//             }
//         }
//     });

//     // The website CSS forces heading colour/size/weight with !important (and paragraph
//     // weight), which silently beats inline styles. Mark typography chosen in the editor
//     // as !important too, so what you set in the editor is what the website shows.
//     const TYPOGRAPHY = [
//         "color",
//         "font-size",
//         "font-weight",
//         "font-family",
//         "font-style",
//         "line-height",
//         "letter-spacing",
//         "text-transform",
//     ];
//     body.querySelectorAll("[style]").forEach((el) => {
//         TYPOGRAPHY.forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
//         frame.removeAttribute("loading");
//         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
//         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
//     });

//     return body.innerHTML;
// };

// const buildOutput = (editor) => {
//     const html = editor.getHtml() || "";
//     const css = editor.getCss({ avoidProtected: true }) || "";
//     const merged = normalizeHtml(inlineCss(html, css));
//     return forceHttpsHtml(sanitizeHtml(merged)).trim();
// };

// const getYoutubeEmbedUrl = (value) => {
//     const raw = String(value || "").trim();

//     if (!raw) {
//         return "";
//     }

//     if (/^[\w-]{11}$/.test(raw)) {
//         return `https://www.youtube.com/embed/${raw}`;
//     }

//     let url;
//     try {
//         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
//     } catch {
//         return "";
//     }

//     const host = url.hostname.replace(/^(www\.|m\.)/, "");
//     let id = "";

//     if (host === "youtu.be") {
//         id = url.pathname.slice(1).split("/")[0];
//     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
//         if (url.pathname === "/watch") {
//             id = url.searchParams.get("v") || "";
//         } else {
//             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
//             id = match ? match[2] : "";
//         }
//     }

//     if (!/^[\w-]{11}$/.test(id)) {
//         return "";
//     }

//     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
//     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// };

// const registerCustomTypes = (editor) => {
//     // Table cells become editable text, so you can type straight into them.
//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//     });

//     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
//     editor.Components.addType("yt-embed", {
//         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
//         model: {
//             defaults: {
//                 tagName: "div",
//                 droppable: false,
//                 attributes: { "data-hc": "yt" },
//                 style: {
//                     position: "relative",
//                     width: "100%",
//                     "aspect-ratio": "16 / 9",
//                     background: "#000000",
//                 },
//                 traits: [
//                     {
//                         type: "text",
//                         name: "ytUrl",
//                         label: "YouTube URL",
//                         placeholder: "Paste YouTube link here",
//                         changeProp: true,
//                     },
//                 ],
//                 components: [
//                     {
//                         tagName: "iframe",
//                         selectable: false,
//                         hoverable: false,
//                         attributes: {
//                             title: "YouTube video",
//                             allowfullscreen: "allowfullscreen",
//                             frameborder: "0",
//                             referrerpolicy: "strict-origin-when-cross-origin",
//                             allow: YT_ALLOW,
//                         },
//                         style: {
//                             position: "absolute",
//                             top: "0",
//                             left: "0",
//                             width: "100%",
//                             height: "100%",
//                             border: "0",
//                         },
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:ytUrl", this.syncIframe);

//                 const existing = this.getIframe()?.getAttributes?.().src;
//                 if (existing && !this.get("ytUrl")) {
//                     this.set("ytUrl", existing, { silent: true });
//                 }
//             },
//             getIframe() {
//                 return this.components().find((child) => child.get("tagName") === "iframe");
//             },
//             syncIframe() {
//                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
//                 const iframe = this.getIframe();

//                 if (embedUrl && iframe) {
//                     iframe.addAttributes({ src: embedUrl });
//                 }
//             },
//         },
//     });
// };

// const registerRteActions = (editor, withTickIcon) => {
//     const rte = editor.RichTextEditor;

//     // Remember the last selection made inside the text being edited, because
//     // clicking toolbar buttons / dialogs can clear the live selection.
//     const state = { doc: null, handler: null, range: null, caret: null };

//     const stopTracking = () => {
//         if (state.doc && state.handler) {
//             state.doc.removeEventListener("selectionchange", state.handler);
//         }
//         state.doc = null;
//         state.handler = null;
//         state.range = null;
//         state.caret = null;
//     };

//     editor.on("rte:enable", (view, instance) => {
//         stopTracking();

//         const doc = instance?.el?.ownerDocument;
//         if (!doc) {
//             return;
//         }

//         state.doc = doc;
//         state.handler = () => {
//             const sel = doc.getSelection();

//             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
//                 return;
//             }

//             state.caret = sel.getRangeAt(0).cloneRange();

//             if (!sel.isCollapsed) {
//                 state.range = state.caret;
//             }
//         };
//         doc.addEventListener("selectionchange", state.handler);
//     });

//     editor.on("rte:disable", stopTracking);

//     const restoreRange = (instance, range) => {
//         const sel = instance.el.ownerDocument.getSelection();

//         instance.el.focus?.();

//         if (range && sel) {
//             sel.removeAllRanges();
//             sel.addRange(range);
//         }

//         return sel;
//     };

//     const insertIcon = (instance, src, alt, size) => {
//         const sel = instance.el.ownerDocument.getSelection();
//         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

//         if (!hasLiveCaret) {
//             restoreRange(instance, state.caret);
//         }

//         instance.insertHTML(
//             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
//         );
//     };

//     const anchorOf = (node) =>
//         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

//     // Link: select text first, click Link, enter the URL. The URL becomes the link
//     // target; the selected text stays the visible text.
//     try {
//         rte.remove("link");
//     } catch {
//         /* default action missing - ignore */
//     }

//     rte.add("link", {
//         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
//         attributes: { title: "Select text, then click to add or edit its link" },
//         result: (instance) => {
//             const sel = instance.el.ownerDocument.getSelection();
//             const liveRange =
//                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
//                     ? sel.getRangeAt(0).cloneRange()
//                     : null;
//             const range = liveRange || state.range;
//             const existing =
//                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

//             if (!range && !existing) {
//                 window.alert("First select the text you want to turn into a link, then click Link.");
//                 return;
//             }

//             const entered = window.prompt(
//                 "Enter the link URL (leave empty to remove the link)",
//                 existing?.getAttribute("href") || "https://"
//             );

//             if (entered === null) {
//                 return;
//             }

//             const typed = entered.trim();
//             const url =
//                 !typed || typed === "https://"
//                     ? ""
//                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
//                       ? typed
//                       : `https://${typed}`;

//             if (existing && !range) {
//                 if (url) {
//                     existing.setAttribute("href", url);
//                     return;
//                 }
//                 restoreRange(instance, state.caret);
//                 instance.exec("unlink");
//                 return;
//             }

//             restoreRange(instance, range);

//             if (!url) {
//                 instance.exec("unlink");
//                 return;
//             }

//             instance.exec("createLink", url);
//         },
//     });

//     rte.add("insert-arrow", {
//         icon: '<span style="font-size:16px;">&#8594;</span>',
//         attributes: { title: "Insert arrow icon" },
//         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
//     });

//     if (withTickIcon) {
//         rte.add("insert-tick", {
//             icon: '<span style="font-size:16px;">&#10003;</span>',
//             attributes: { title: "Insert tick icon" },
//             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// const flexRow = (cells) =>
//     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
//         .map(
//             ([basis, label]) =>
//                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
//         )
//         .join("")}</div>`;

// const registerBlocks = (editor, withTickIcon) => {
//     const blocks = editor.Blocks;

//     // ---- Layout (drag & drop columns) ----
//     blocks.add("layout-1-col", {
//         label: "1 Column",
//         category: "Layout",
//         content: flexRow([["100%", "Column 1"]]),
//     });
//     blocks.add("layout-2-col", {
//         label: "2 Columns",
//         category: "Layout",
//         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
//     });
//     blocks.add("layout-3-col", {
//         label: "3 Columns",
//         category: "Layout",
//         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
//     });
//     blocks.add("layout-30-70", {
//         label: "30% / 70%",
//         category: "Layout",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
//     });
//     blocks.add("layout-divider", {
//         label: "Divider",
//         category: "Layout",
//         content: `<hr style="border:0;border-top:1px solid #dcdcdc;margin:16px 0;">`,
//     });

//     // ---- Text ----
//     blocks.add("text-paragraph", {
//         label: "Paragraph",
//         category: "Text",
//         content: "<p>Insert your text here</p>",
//     });
//     [1, 2, 3, 4, 5, 6].forEach((level) => {
//         blocks.add(`text-h${level}`, {
//             label: `Heading ${level}`,
//             category: "Text",
//             content: `<h${level}>Heading ${level}</h${level}>`,
//         });
//     });
//     blocks.add("text-ul", {
//         label: "Bulleted list",
//         category: "Text",
//         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
//     });
//     blocks.add("text-ol", {
//         label: "Numbered list",
//         category: "Text",
//         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
//     });
//     blocks.add("text-quote", {
//         label: "Quote",
//         category: "Text",
//         content: "<blockquote>Quote text</blockquote>",
//     });
//     blocks.add("text-link", {
//         label: "Link",
//         category: "Text",
//         content: {
//             type: "link",
//             content: "Link text",
//             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
//         },
//     });

//     // ---- Media ----
//     blocks.add("media-image", {
//         label: "Image",
//         category: "Media",
//         content: { type: "image", activeOnRender: 1 },
//     });
//     blocks.add("media-video", {
//         label: "Video (YouTube)",
//         category: "Media",
//         content: { type: "yt-embed" },
//     });
//     blocks.add("media-table", {
//         label: "Table",
//         category: "Media",
//         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
//     });

//     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
//     const iconLine = (src, alt, size) =>
//         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

//     blocks.add("icon-arrow", {
//         label: "Arrow + text",
//         category: "Icons",
//         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
//     });
//     if (withTickIcon) {
//         blocks.add("icon-tick", {
//             label: "Tick + text",
//             category: "Icons",
//             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
//         });
//     }
// };

// /* ------------------------------------------------------------------ */
// /* Component                                                            */
// /* ------------------------------------------------------------------ */
// const GrapesEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const containerRef = useRef(null);
//     const editorRef = useRef(null);
//     const readyRef = useRef(false);
//     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
//     const pageDataRef = useRef(pageData);
//     const setPageDataRef = useRef(setPageData);
//     const onEditorErrorRef = useRef(onEditorError);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     pageDataRef.current = pageData;
//     setPageDataRef.current = setPageData;
//     onEditorErrorRef.current = onEditorError;

//     // Mount only while the containing Bootstrap modal is open (same rule as the
//     // CKEditor component), so Add/Edit modals never run two editors at once.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     // Create / destroy the GrapesJS editor.
//     useEffect(() => {
//         if (!shouldMountEditor || !containerRef.current) {
//             return undefined;
//         }

//         let editor = null;
//         let changeTimer = null;
//         let readyTimer = null;
//         let resizeObserver = null;
//         const altBySrc = new Map();
//         const pendingAlt = new WeakSet();

//         const initialHtml = prepareLoadedHtml(
//             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
//         );
//         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
//         lastEmittedRef.current = initialRaw;
//         readyRef.current = false;

//         const emit = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const output = buildOutput(editor);

//                 if (output === lastEmittedRef.current) {
//                     return;
//                 }

//                 lastEmittedRef.current = output;

//                 if (typeof setPageDataRef.current === "function") {
//                     setPageDataRef.current(output);
//                 }
//             } catch (error) {
//                 console.error("GrapesJS output error:", error);
//                 if (typeof onEditorErrorRef.current === "function") {
//                     onEditorErrorRef.current(error);
//                 }
//             }
//         };

//         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
//         // value typed in a Settings field) so Save Changes never reads old content.
//         const commitPending = () => {
//             if (!editor || !readyRef.current) {
//                 return;
//             }

//             try {
//                 const active = document.activeElement;
//                 if (
//                     active &&
//                     active.tagName !== "IFRAME" &&
//                     containerRef.current?.contains(active) &&
//                     typeof active.blur === "function"
//                 ) {
//                     active.blur(); // fires the field's change event
//                 }
//             } catch {
//                 /* ignore */
//             }

//             try {
//                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
//                 if (view && typeof view.disableEditing === "function") {
//                     view.disableEditing();
//                 }
//             } catch {
//                 /* ignore */
//             }

//             clearTimeout(changeTimer);
//             changeTimer = null;
//             emit();
//             setTimeout(emit, 40);
//         };

//         const onOutsidePointerDown = (event) => {
//             const host = containerRef.current;

//             if (host && !host.contains(event.target)) {
//                 commitPending();
//             }
//         };

//         // Update the YouTube box while typing/pasting, not only after leaving the field.
//         const onSettingsInput = (event) => {
//             const target = event.target;

//             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
//                 return;
//             }

//             const selected = editor?.getSelected?.();

//             if (selected?.is?.("yt-embed")) {
//                 selected.set("ytUrl", target.value);
//             }
//         };

//         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
//         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
//         let mediaObserver = null;
//         let syncMedia = () => {};

//         let scrollFrame = 0;
//         const refreshPositions = () => {
//             cancelAnimationFrame(scrollFrame);
//             scrollFrame = requestAnimationFrame(() => {
//                 try {
//                     editor?.refresh?.();
//                     editor?.RichTextEditor?.updatePosition?.();
//                 } catch {
//                     /* editor may be gone */
//                 }
//             });
//         };
//         window.addEventListener("scroll", refreshPositions, true);
//         window.addEventListener("resize", refreshPositions);

//         const hostNode = containerRef.current;
//         document.addEventListener("pointerdown", onOutsidePointerDown, true);
//         hostNode.addEventListener("input", onSettingsInput);

//         // Mandatory SEO alt text for every real image (upload, URL or asset pick).
//         const ensureAlt = async (component) => {
//             if (!readyRef.current || pendingAlt.has(component)) {
//                 return;
//             }

//             const src = String(component.get("src") || "");

//             if (!src || src.startsWith("data:")) {
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             pendingAlt.add(component);

//             try {
//                 const alt =
//                     altBySrc.get(src) || String((await requireAltTextPrompt()) || "").trim();

//                 if (alt) {
//                     component.addAttributes({ alt });
//                 }
//             } catch (error) {
//                 if (error?.name !== "AbortError") {
//                     console.warn("Could not set image alternative text:", error);
//                 }
//             } finally {
//                 pendingAlt.delete(component);
//             }
//         };

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                 height: "700px",
//                 width: "auto",
//                 fromElement: false,
//                 storageManager: false,
//                 components: initialHtml,
//                 protectedCss: CANVAS_CSS,
//                 deviceManager: {
//                     devices: [
//                         { id: "desktop", name: "Desktop", width: "" },
//                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
//                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
//                     ],
//                 },
//                 styleManager: {
//                     sectors: [
//                         {
//                             name: "Text (size, colour, alignment)",
//                             open: true,
//                             properties: [
//                                 "font-size",
//                                 "font-weight",
//                                 "color",
//                                 "text-align",
//                                 "line-height",
//                                 "letter-spacing",
//                                 "font-family",
//                             ],
//                         },
//                         { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
//                         { name: "Size", open: false, properties: ["width", "max-width", "height"] },
//                         {
//                             name: "Background and border",
//                             open: false,
//                             properties: ["background-color", "border-radius", "border"],
//                         },
//                     ],
//                 },
//                 assetManager: {
//                     disableUpload: false,
//                     uploadFile: async (event) => {
//                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

//                         for (const file of Array.from(files || [])) {
//                             try {
//                                 const { src, alt } = await uploadImageFile(file);
//                                 altBySrc.set(src, alt);
//                                 editor.AssetManager.add({ type: "image", src, name: alt });
//                             } catch (error) {
//                                 console.error("[GrapesJS Upload] Upload failed:", error);
//                                 if (typeof onEditorErrorRef.current === "function") {
//                                     onEditorErrorRef.current(error);
//                                 }
//                             }
//                         }
//                     },
//                 },
//             });

//             // The preview area is narrower than the real tablet / desktop breakpoints, so the
//             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
//             // Decide it by the SELECTED device instead:
//             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
//             syncMedia = () => {
//                 try {
//                     const doc = editor.Canvas.getDocument?.();
//                     if (!doc) {
//                         return;
//                     }

//                     const device = editor.Devices.get(editor.getDevice());
//                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

//                     doc.querySelectorAll("style").forEach((styleTag) => {
//                         const match = (styleTag.textContent || "").match(
//                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
//                         );

//                         if (!match) {
//                             return;
//                         }

//                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

//                         if (active) {
//                             styleTag.removeAttribute("media");
//                         } else {
//                             styleTag.setAttribute("media", "not all");
//                         }
//                     });
//                 } catch {
//                     /* editor may be gone */
//                 }
//             };
//             editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
//             editor.on("component:selected", (component) => {
//                 if (component?.is?.("yt-embed")) {
//                     try {
//                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                     } catch {
//                         /* ignore */
//                     }
//                 }
//             });

//             editor.on("component:update:src", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });
//             editor.on("component:add", (component) => {
//                 if (component?.is?.("image")) {
//                     ensureAlt(component);
//                 }
//             });

//             editor.on("change:changesCount", () => {
//                 if (!readyRef.current) {
//                     return;
//                 }
//                 clearTimeout(changeTimer);
//                 changeTimer = setTimeout(emit, 300);
//             });

//             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

//             editor.on("load", () => {
//                 // Open the Blocks panel by default so drag & drop is visible at once.
//                 try {
//                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
//                 } catch {
//                     /* default panel layout differs - ignore */
//                 }

//                 syncMedia();

//                 try {
//                     const canvasDoc = editor.Canvas.getDocument?.();
//                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
//                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
//                         mediaObserver.observe(canvasDoc.documentElement, {
//                             childList: true,
//                             subtree: true,
//                             characterData: true,
//                         });
//                     }
//                 } catch {
//                     /* ignore */
//                 }

//                 clearTimeout(readyTimer);
//                 readyTimer = setTimeout(() => {
//                     readyRef.current = true;
//                 }, 400);
//             });

//             editorRef.current = editor;

//             // Re-measure the canvas when the tab pane / modal becomes visible.
//             if (typeof ResizeObserver !== "undefined") {
//                 resizeObserver = new ResizeObserver(() => {
//                     try {
//                         editor.refresh();
//                     } catch {
//                         /* editor may already be destroyed */
//                     }
//                 });
//                 resizeObserver.observe(containerRef.current);
//             }
//         } catch (error) {
//             console.error("GrapesJS error:", error);
//             if (typeof onEditorErrorRef.current === "function") {
//                 onEditorErrorRef.current(error);
//             }
//         }

//         return () => {
//             clearTimeout(readyTimer);

//             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
//             hostNode?.removeEventListener("input", onSettingsInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;

//             try {
//                 editor?.destroy();
//             } catch {
//                 /* ignore */
//             }
//         };
//         // withTickIcon only decides which blocks exist; it never changes at runtime.
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [shouldMountEditor]);

//     // Parent replaced the value from outside (e.g. another city was opened).
//     useEffect(() => {
//         const editor = editorRef.current;
//         const incoming = typeof pageData === "string" ? pageData : "";

//         if (!editor || incoming === lastEmittedRef.current) {
//             return;
//         }

//         lastEmittedRef.current = incoming;
//         readyRef.current = false;

//         try {
//             editor.Css.clear();
//             editor.setComponents(prepareLoadedHtml(incoming));
//             editor.UndoManager.clear();
//         } catch (error) {
//             console.error("GrapesJS load error:", error);
//         }

//         setTimeout(() => {
//             if (editorRef.current === editor) {
//                 readyRef.current = true;
//             }
//         }, 400);
//     }, [pageData]);

//     return (
//         <div ref={mountRef} className="grapes-editor-component-host">
//             <style>{EDITOR_UI_CSS}</style>
//             {shouldMountEditor && <div ref={containerRef} />}
//         </div>
//     );
// };

// export default GrapesEditorComponent;



"use client";

/**
 * GrapesJS replacement for CKEditorComponent.
 *
 * Same props as CKEditorComponent, so a page can switch editors by changing
 * only its import:
 *   pageData        -> HTML string (value)
 *   setPageData     -> called with the new HTML string on change
 *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
 *   onEditorError   -> optional error callback
 *
 * The saved value is still ONE plain HTML string (CSS set in the style manager is
 * inlined into style="" attributes), so the backend, DB columns and the public
 * frontend keep working exactly as before.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import grapesjs from "grapesjs";
import DOMPurify from "isomorphic-dompurify";
import imageCompression from "browser-image-compression";
import api from "@/utils/api";
import { buildButtonCss } from "@/utils/buttonStyles";

import "grapesjs/dist/css/grapes.min.css";

const API_BASE_URL =
    (process.env.NODE_ENV === "development"
        ? process.env.NEXT_PUBLIC_API_DEV_URL
        : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

/* ------------------------------------------------------------------ */
/* Icons (same artwork as the CKEditor "insert icon" buttons)           */
/* ------------------------------------------------------------------ */
const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

/* ------------------------------------------------------------------ */
/* Font family choices - same 10 fonts as Global Site Settings > Typography */
/* ------------------------------------------------------------------ */
// Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
const FONT_CHOICES = [
    { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
    { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
    { label: "Roboto", stack: "'Roboto', sans-serif" },
    { label: "Open Sans", stack: "'Open Sans', sans-serif" },
    { label: "Montserrat", stack: "'Montserrat', sans-serif" },
    { label: "Lato", stack: "'Lato', sans-serif" },
    { label: "Playfair Display", stack: "'Playfair Display', serif" },
    { label: "Merriweather", stack: "'Merriweather', serif" },
    { label: "Nunito", stack: "'Nunito', sans-serif" },
    { label: "Raleway", stack: "'Raleway', sans-serif" },
];
// id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
    id: stack,
    value: stack,
    label,
    name: label,
}));
const googleFontsUrl = (labels) =>
    `https://fonts.googleapis.com/css2?${labels
        .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
        .join("&")}&display=swap`;
const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
const stateBase = (selector) => {
    if (!selector || selector.includes(",") || selector.includes("::")) {
        return "";
    }
    const base = selector.replace(
        /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
        ""
    );
    return base !== selector ? base : "";
};

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
const CANVAS_CSS = `
* { box-sizing: border-box; }
body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
img { max-width: 100%; height: auto; }
table { border-collapse: collapse; width: 100%; }
td, th { border: 1px solid #dcdcdc; padding: 8px; }
blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
iframe { max-width: 100%; }
p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
td, th { min-width: 60px; }
[data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
[data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
[data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
[data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
[data-hc="yt"] iframe { pointer-events: none; }
[data-hc="yt"] iframe:not([src]) { display: none; }
img[src]:not([src^="data:"]):not([alt]), img[src]:not([src^="data:"])[alt=""] { outline: 3px solid #dc3545 !important; outline-offset: 2px; }
`;

/* Bigger, easier right-hand panel (admin editor only, never saved). */
const EDITOR_UI_CSS = `
.grapes-editor-component-host .gjs-editor { font-size: 14px; }
.grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
.grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
.grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
.grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
.grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
.grapes-editor-component-host .gjs-sm-sector-title,
.grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
.grapes-editor-component-host .gjs-sm-label,
.grapes-editor-component-host .gjs-label,
.grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
.grapes-editor-component-host input.hc-alt-missing { border: 2px solid #dc3545 !important; }
.grapes-editor-component-host .hc-alt-msg { color: #ff8a8a; font-size: 12px; margin-top: 4px; width: 100%; }
.grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
.grapes-editor-component-host .gjs-field input,
.grapes-editor-component-host .gjs-field select,
.grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
.grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
.grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
.grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
.grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
.grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
.grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
`;

// Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// image. Repair them on load; they are saved in the fixed form on the next edit.
const repairSvgDataUris = (html) =>
    typeof html === "string"
        ? html.replace(
              /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
              "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
          )
        : html;

// The editor stores typography as !important so it beats the website CSS. While editing,
// show the plain values (the !important flags are added again on save).
// Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// heading that is not block level). Move it onto the heading itself so that the button works.
const normalizeLoadedHeadings = (html) => {
    if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
        return html;
    }

    const doc = new DOMParser().parseFromString(html, "text/html");

    doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
        const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
        if (attrAlign && !heading.style.textAlign) {
            heading.style.textAlign = attrAlign;
        }
        heading.removeAttribute("align");

        // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
        heading.querySelectorAll("[style]").forEach((child) => {
            const childAlign = child.style.textAlign;
            if (childAlign) {
                if (!heading.style.textAlign) heading.style.textAlign = childAlign;
                child.style.removeProperty("text-align");
                if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
            }
        });

        // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
        const display = heading.style.display;
        if (display && /^inline/.test(display)) heading.style.display = "block";
        if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
            heading.style.removeProperty("width");
        }
    });

    return doc.body.innerHTML;
};

const prepareLoadedHtml = (html) =>
    typeof html === "string"
        ? normalizeLoadedHeadings(
              repairSvgDataUris(html)
                  .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
                  .replace(/\s*!important\b/gi, "")
          )
        : html;

// After the Text align button is used, remove any alignment left on the elements inside the
// heading / paragraph, so that the choice always wins.
const clearInnerAlign = (component) => {
    try {
        const tag = String(component?.get?.("tagName") || "");
        if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
        if (!component.getStyle?.()?.["text-align"]) return;

        component.find("*").forEach((child) => {
            if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
            const attrs = child.getAttributes?.() || {};
            if (/text-align/i.test(attrs.style || "")) {
                child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
            }
        });

        const display = component.getStyle?.()?.display;
        if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
            component.addStyle({ display: "block" });
        }
    } catch {
        /* ignore */
    }
};

const sanitizeHtml = (inputHtml) =>
    DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
        ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
        ADD_ATTR: [
            "allow",
            "allowfullscreen",
            "aria-label",
            "aria-labelledby",
            "class",
            "frameborder",
            "id",
            "loading",
            "name",
            "referrerpolicy",
            "rel",
            "role",
            "scrolling",
            "style",
            "target",
            "title",
        ],
        FORBID_TAGS: ["script"],
        FORBID_ATTR: ["srcdoc"],
    });

const forceHttpsHtml = (html) => {
    if (typeof html !== "string") {
        return "";
    }

    return html.replace(
        /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
        "https://$1"
    );
};

const normalizeMediaUrl = (url = "") => {
    if (typeof url !== "string" || !url.trim()) {
        return "";
    }

    const clean = url.trim().replace(/\\/g, "/");

    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
        return clean;
    }

    if (clean.startsWith("http://")) {
        return clean.replace(/^http:\/\//i, "https://");
    }

    if (/^https?:\/\//i.test(clean)) {
        return clean;
    }

    return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
};

const getUploadFilename = (file) => {
    const originalName = String(file?.name || "upload");
    const mimeType = String(file?.type || "").toLowerCase();

    if (mimeType === "image/webp") {
        const withoutExtension = originalName.replace(/\.[^.]+$/, "");
        return `${withoutExtension || "upload"}.webp`;
    }

    return originalName.includes(".") ? originalName : `${originalName}.jpg`;
};

/**
 * Upload flow: WebP compression -> POST /cms-parent-child/upload-image -> returns the final image URL.
 * There is NO alt-text popup: alt text is typed in the image's Settings (gear) panel, where it is
 * required, and saving is blocked while it is empty (utils/imageAltGuard.js). The upload API still wants
 * some text for the media library, so it gets a name made from the file name.
 */
const uploadImageFile = async (file) => {
    const altText = String(file?.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";

    let uploadFile = file;

    try {
        uploadFile = await imageCompression(file, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1024,
            useWebWorker: false,
            fileType: "image/webp",
        });
    } catch (compressionError) {
        console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
    }

    const formData = new FormData();
    formData.append("image", uploadFile, getUploadFilename(uploadFile));
    formData.append("alt_text", altText);

    const response = await api.post("/cms-parent-child/upload-image", formData);
    const responseData = response?.data || {};
    const finalUrl = responseData.url || responseData.data?.url || "";

    if (!finalUrl) {
        throw new Error("Image URL is missing from the upload response.");
    }

    return { src: normalizeMediaUrl(finalUrl), alt: "" };
};

/**
 * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
 * stores a single HTML string, so copy every simple rule onto its elements as an
 * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
 * are kept in one trailing <style> block.
 */
const inlineCss = (html, css) => {
    if (!css || !css.trim()) {
        return html;
    }

    const doc = new DOMParser().parseFromString(html, "text/html");
    const styleEl = document.createElement("style");
    styleEl.media = "not all"; // never affects the admin page itself
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    const declarations = (style, forceImportant) =>
        Array.from(style)
            .filter((prop) => style.getPropertyValue(prop) !== "initial")
            .map((prop) => {
                const important = forceImportant || style.getPropertyPriority(prop);
                return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
            })
            .join("; ");

    const baseRules = []; // desktop styles that tablet / mobile must be able to override
    const otherRules = []; // :hover etc.
    const mediaRules = []; // tablet / mobile

    try {
        const rules = Array.from(styleEl.sheet?.cssRules || []);

        // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
        //    so every property that a media rule changes must NOT stay inline on the
        //    element. Remember which ones, and make the media rules !important.
        const overriddenProps = new Map(); // selector -> Set(property)

        rules.forEach((rule) => {
            if (rule.type !== 4) {
                return;
            }

            const inner = Array.from(rule.cssRules || [])
                .filter((innerRule) => innerRule.type === 1)
                .map((innerRule) => {
                    const selector = innerRule.selectorText || "";
                    const known = overriddenProps.get(selector) || new Set();
                    Array.from(innerRule.style).forEach((prop) => known.add(prop));
                    overriddenProps.set(selector, known);
                    return `${selector} { ${declarations(innerRule.style, true)} }`;
                });

            if (inner.length) {
                mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
            } else {
                mediaRules.push(rule.cssText);
            }
        });

        // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
        //     style="" always beats a stylesheet rule, so every property that a state rule
        //     changes must NOT stay inline on the element.
        rules.forEach((rule) => {
            const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

            if (!base) {
                return;
            }

            const known = overriddenProps.get(base) || new Set();
            Array.from(rule.style).forEach((prop) => known.add(prop));
            overriddenProps.set(base, known);
        });

        // 2) Normal rules: inline them, except properties that a media / state rule overrides.
        rules.forEach((rule) => {
            if (rule.type === 4) {
                return;
            }

            const selector = rule.type === 1 ? rule.selectorText || "" : "";

            if (rule.type !== 1 || !selector || selector.includes(":")) {
                otherRules.push(
                    stateBase(selector)
                        ? `${selector} { ${declarations(rule.style, true)} }`
                        : rule.cssText
                );
                return;
            }

            let targets = [];
            try {
                targets = Array.from(doc.body.querySelectorAll(selector));
            } catch {
                otherRules.push(rule.cssText);
                return;
            }

            const overridden = overriddenProps.get(selector);
            const inlineParts = [];
            const baseParts = [];

            if (!overridden) {
                // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
                inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
            } else {
                Array.from(rule.style)
                    .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
                    .forEach((prop) => {
                        const value = rule.style.getPropertyValue(prop);

                        if (overridden.has(prop)) {
                            baseParts.push(`${prop}: ${value} !important`);
                        } else {
                            inlineParts.push(
                                `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
                            );
                        }
                    });
            }

            if (baseParts.length && targets.length) {
                baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
            }

            if (inlineParts.length) {
                targets.forEach((el) => {
                    const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
                    const added = inlineParts.join("; ");
                    el.setAttribute("style", existing ? `${existing}; ${added}` : added);
                });
            }
        });
    } finally {
        styleEl.remove();
    }

    // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
    const leftovers = [...baseRules, ...otherRules, ...mediaRules];
    const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
    return `${doc.body.innerHTML}${style}`;
};

const YT_ALLOW =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

/**
 * Makes the saved HTML look on the website the way it looks in the editor:
 * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
 * - arrow / tick icons: fixed size, inline, and never loose at the root level
 *   (loose images get centered / stacked by the page wrapper)
 * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
 */
const normalizeHtml = (html) => {
    if (!html || typeof DOMParser === "undefined") {
        return html;
    }

    const doc = new DOMParser().parseFromString(html, "text/html");
    const body = doc.body;

    body.querySelectorAll("table").forEach((table) => {
        if (!table.style.display) table.style.display = "table";
        if (!table.style.width) table.style.width = "100%";
        table.style.whiteSpace = "normal";

        const parent = table.parentElement;
        const alreadyWrapped =
            parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

        if (!alreadyWrapped) {
            const wrapper = doc.createElement("div");
            wrapper.setAttribute("data-hc", "table");
            wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
            table.replaceWith(wrapper);
            wrapper.appendChild(table);
        }
    });

    // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
    // on the website. Keep the divider the way it looks in the editor.
    body.querySelectorAll("hr").forEach((hr) => {
        if (!hr.style.opacity) hr.style.opacity = "1";
        if (!hr.style.height) hr.style.height = "0";
    });

    body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
        const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

        if (!img.style.width) img.style.width = size;
        if (!img.style.height) img.style.height = size;
        img.style.display = "inline-block";
        img.style.verticalAlign = "middle";

        if (img.parentElement === body) {
            const previous = img.previousElementSibling;

            if (previous && previous.getAttribute("data-hc") === "icons") {
                previous.appendChild(img);
            } else {
                const line = doc.createElement("p");
                line.setAttribute("data-hc", "icons");
                img.replaceWith(line);
                line.appendChild(img);
            }
        }
    });

    // The website CSS forces heading colour/size/weight with !important (and paragraph
    // weight), which silently beats inline styles. Mark typography chosen in the editor
    // as !important too, so what you set in the editor is what the website shows.
    const TYPOGRAPHY = [
        "color",
        "font-size",
        "font-weight",
        "font-family",
        "font-style",
        "line-height",
        "letter-spacing",
        "text-transform",
    ];
    body.querySelectorAll("[style]").forEach((el) => {
        TYPOGRAPHY.forEach((prop) => {
            const value = el.style.getPropertyValue(prop);
            if (value && !el.style.getPropertyPriority(prop)) {
                el.style.setProperty(prop, value, "important");
            }
        });
    });

    body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
        frame.removeAttribute("loading");
        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
    });

    return body.innerHTML;
};

// Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// so they also show on the website. The tag is removed again when the content is loaded.
const fontImportTag = (html) => {
    const used = FONT_CHOICES.filter(
        (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
    ).map((font) => font.label);

    return used.length
        ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
        : "";
};

const buildOutput = (editor) => {
    const html = editor.getHtml() || "";
    const css = editor.getCss({ avoidProtected: true }) || "";
    const merged = normalizeHtml(inlineCss(html, css));
    const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
    return `${clean}${fontImportTag(clean)}`;
};

const getYoutubeEmbedUrl = (value) => {
    const raw = String(value || "").trim();

    if (!raw) {
        return "";
    }

    if (/^[\w-]{11}$/.test(raw)) {
        return `https://www.youtube.com/embed/${raw}`;
    }

    let url;
    try {
        url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    } catch {
        return "";
    }

    const host = url.hostname.replace(/^(www\.|m\.)/, "");
    let id = "";

    if (host === "youtu.be") {
        id = url.pathname.slice(1).split("/")[0];
    } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
        if (url.pathname === "/watch") {
            id = url.searchParams.get("v") || "";
        } else {
            const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
            id = match ? match[2] : "";
        }
    }

    if (!/^[\w-]{11}$/.test(id)) {
        return "";
    }

    const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
    return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
};

const registerCustomTypes = (editor) => {
    // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
    // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
    editor.Components.addType("heading", {
        extend: "text",
        isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
    });

    // Table cells become editable text, so you can type straight into them.
    editor.Components.addType("cell", {
        extend: "text",
        isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
    });

    // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
    editor.Components.addType("yt-embed", {
        isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
        model: {
            defaults: {
                tagName: "div",
                droppable: false,
                attributes: { "data-hc": "yt" },
                style: {
                    position: "relative",
                    width: "100%",
                    "aspect-ratio": "16 / 9",
                    background: "#000000",
                },
                traits: [
                    {
                        type: "text",
                        name: "ytUrl",
                        label: "YouTube URL",
                        placeholder: "Paste YouTube link here",
                        changeProp: true,
                    },
                ],
                components: [
                    {
                        tagName: "iframe",
                        selectable: false,
                        hoverable: false,
                        attributes: {
                            title: "YouTube video",
                            allowfullscreen: "allowfullscreen",
                            frameborder: "0",
                            referrerpolicy: "strict-origin-when-cross-origin",
                            allow: YT_ALLOW,
                        },
                        style: {
                            position: "absolute",
                            top: "0",
                            left: "0",
                            width: "100%",
                            height: "100%",
                            border: "0",
                        },
                    },
                ],
            },
            init() {
                this.on("change:ytUrl", this.syncIframe);

                const existing = this.getIframe()?.getAttributes?.().src;
                if (existing && !this.get("ytUrl")) {
                    this.set("ytUrl", existing, { silent: true });
                }
            },
            getIframe() {
                return this.components().find((child) => child.get("tagName") === "iframe");
            },
            syncIframe() {
                const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
                const iframe = this.getIframe();

                if (embedUrl && iframe) {
                    iframe.addAttributes({ src: embedUrl });
                }
            },
        },
    });
};

const registerRteActions = (editor, withTickIcon) => {
    const rte = editor.RichTextEditor;

    // Remember the last selection made inside the text being edited, because
    // clicking toolbar buttons / dialogs can clear the live selection.
    const state = { doc: null, handler: null, range: null, caret: null };

    const stopTracking = () => {
        if (state.doc && state.handler) {
            state.doc.removeEventListener("selectionchange", state.handler);
        }
        state.doc = null;
        state.handler = null;
        state.range = null;
        state.caret = null;
    };

    editor.on("rte:enable", (view, instance) => {
        stopTracking();

        const doc = instance?.el?.ownerDocument;
        if (!doc) {
            return;
        }

        state.doc = doc;
        state.handler = () => {
            const sel = doc.getSelection();

            if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
                return;
            }

            state.caret = sel.getRangeAt(0).cloneRange();

            if (!sel.isCollapsed) {
                state.range = state.caret;
            }
        };
        doc.addEventListener("selectionchange", state.handler);
    });

    editor.on("rte:disable", stopTracking);

    const restoreRange = (instance, range) => {
        const sel = instance.el.ownerDocument.getSelection();

        instance.el.focus?.();

        if (range && sel) {
            sel.removeAllRanges();
            sel.addRange(range);
        }

        return sel;
    };

    const insertIcon = (instance, src, alt, size) => {
        const sel = instance.el.ownerDocument.getSelection();
        const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

        if (!hasLiveCaret) {
            restoreRange(instance, state.caret);
        }

        instance.insertHTML(
            `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
        );
    };

    const anchorOf = (node) =>
        (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

    // Link: select text first, click Link, enter the URL. The URL becomes the link
    // target; the selected text stays the visible text.
    try {
        rte.remove("link");
    } catch {
        /* default action missing - ignore */
    }

    rte.add("link", {
        icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
        attributes: { title: "Select text, then click to add or edit its link" },
        result: (instance) => {
            const sel = instance.el.ownerDocument.getSelection();
            const liveRange =
                sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
                    ? sel.getRangeAt(0).cloneRange()
                    : null;
            const range = liveRange || state.range;
            const existing =
                anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

            if (!range && !existing) {
                window.alert("First select the text you want to turn into a link, then click Link.");
                return;
            }

            const entered = window.prompt(
                "Enter the link URL (leave empty to remove the link)",
                existing?.getAttribute("href") || "https://"
            );

            if (entered === null) {
                return;
            }

            const typed = entered.trim();
            const url =
                !typed || typed === "https://"
                    ? ""
                    : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
                      ? typed
                      : `https://${typed}`;

            if (existing && !range) {
                if (url) {
                    existing.setAttribute("href", url);
                    return;
                }
                restoreRange(instance, state.caret);
                instance.exec("unlink");
                return;
            }

            restoreRange(instance, range);

            if (!url) {
                instance.exec("unlink");
                return;
            }

            instance.exec("createLink", url);
        },
    });

    rte.add("insert-arrow", {
        icon: '<span style="font-size:16px;">&#8594;</span>',
        attributes: { title: "Insert arrow icon" },
        result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
    });

    if (withTickIcon) {
        rte.add("insert-tick", {
            icon: '<span style="font-size:16px;">&#10003;</span>',
            attributes: { title: "Insert tick icon" },
            result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
        });
    }
};

const flexRow = (cells) =>
    `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
        .map(
            ([basis, label]) =>
                `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
        )
        .join("")}</div>`;

const registerBlocks = (editor, withTickIcon) => {
    const blocks = editor.Blocks;

    // ---- Layout (drag & drop columns) ----
    blocks.add("layout-1-col", {
        label: "1 Column",
        category: "Layout",
        content: flexRow([["100%", "Column 1"]]),
    });
    blocks.add("layout-2-col", {
        label: "2 Columns",
        category: "Layout",
        content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
    });
    blocks.add("layout-3-col", {
        label: "3 Columns",
        category: "Layout",
        content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
    });
    blocks.add("layout-30-70", {
        label: "30% / 70%",
        category: "Layout",
        content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
    });
    blocks.add("layout-divider", {
        label: "Divider",
        category: "Layout",
        content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
    });

    // ---- Text ----
    blocks.add("text-paragraph", {
        label: "Paragraph",
        category: "Text",
        content: "<p>Insert your text here</p>",
    });
    [1, 2, 3, 4, 5, 6].forEach((level) => {
        blocks.add(`text-h${level}`, {
            label: `Heading ${level}`,
            category: "Text",
            content: `<h${level}>Heading ${level}</h${level}>`,
        });
    });
    blocks.add("text-ul", {
        label: "Bulleted list",
        category: "Text",
        content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
    });
    blocks.add("text-ol", {
        label: "Numbered list",
        category: "Text",
        content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
    });
    blocks.add("text-quote", {
        label: "Quote",
        category: "Text",
        content: "<blockquote>Quote text</blockquote>",
    });
    blocks.add("text-link", {
        label: "Link",
        category: "Text",
        content: {
            type: "link",
            content: "Link text",
            attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
        },
    });

    // ---- Buttons: always follow the global Button Style (CMS > Global Site Settings > Button Style) ----
    blocks.add("button-primary", {
        label: "Primary Button",
        category: "Buttons",
        content: {
            type: "link",
            classes: ["hc-btn", "hc-btn-primary"],
            content: "Get Free Estimate",
            attributes: { href: "https://" },
        },
    });
    blocks.add("button-secondary", {
        label: "Secondary Button",
        category: "Buttons",
        content: {
            type: "link",
            classes: ["hc-btn", "hc-btn-secondary"],
            content: "Learn More",
            attributes: { href: "https://" },
        },
    });

    // ---- Media ----
    blocks.add("media-image", {
        label: "Image",
        category: "Media",
        content: { type: "image", activeOnRender: 1 },
    });
    blocks.add("media-video", {
        label: "Video (YouTube)",
        category: "Media",
        content: { type: "yt-embed" },
    });
    blocks.add("media-table", {
        label: "Table",
        category: "Media",
        content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
    });

    // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
    const iconLine = (src, alt, size) =>
        `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

    blocks.add("icon-arrow", {
        label: "Arrow + text",
        category: "Icons",
        content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
    });
    if (withTickIcon) {
        blocks.add("icon-tick", {
            label: "Tick + text",
            category: "Icons",
            content: iconLine(TICK_DATA_URI, "Tick icon", 24),
        });
    }
};

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */
const GrapesEditorComponent = ({
    pageData = "",
    setPageData,
    withTickIcon = false,
    onEditorError,
}) => {
    const mountRef = useRef(null);
    const containerRef = useRef(null);
    const editorRef = useRef(null);
    const readyRef = useRef(false);
    const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
    const pageDataRef = useRef(pageData);
    const setPageDataRef = useRef(setPageData);
    const onEditorErrorRef = useRef(onEditorError);
    const [shouldMountEditor, setShouldMountEditor] = useState(false);

    pageDataRef.current = pageData;
    setPageDataRef.current = setPageData;
    onEditorErrorRef.current = onEditorError;

    // Mount only while the containing Bootstrap modal is open (same rule as the
    // CKEditor component), so Add/Edit modals never run two editors at once.
    useLayoutEffect(() => {
        const host = mountRef.current;

        if (!host) {
            return undefined;
        }

        const modal = host.closest(".modal");

        if (!modal) {
            setShouldMountEditor(true);
            return undefined;
        }

        const syncModalVisibility = () => {
            const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
            setShouldMountEditor(isVisible);
        };

        syncModalVisibility();

        const observer = new MutationObserver(syncModalVisibility);
        observer.observe(modal, {
            attributes: true,
            attributeFilter: ["class", "style", "aria-hidden"],
        });

        return () => observer.disconnect();
    }, []);

    // Create / destroy the GrapesJS editor.
    useEffect(() => {
        if (!shouldMountEditor || !containerRef.current) {
            return undefined;
        }

        let editor = null;
        let changeTimer = null;
        let readyTimer = null;
        let resizeObserver = null;
        const altBySrc = new Map();
        const pendingAlt = new WeakSet();

        const initialHtml = prepareLoadedHtml(
            typeof pageDataRef.current === "string" ? pageDataRef.current : ""
        );
        const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
        lastEmittedRef.current = initialRaw;
        readyRef.current = false;

        const emit = () => {
            if (!editor || !readyRef.current) {
                return;
            }

            try {
                const output = buildOutput(editor);

                if (output === lastEmittedRef.current) {
                    return;
                }

                lastEmittedRef.current = output;

                if (typeof setPageDataRef.current === "function") {
                    setPageDataRef.current(output);
                }
            } catch (error) {
                console.error("GrapesJS output error:", error);
                if (typeof onEditorErrorRef.current === "function") {
                    onEditorErrorRef.current(error);
                }
            }
        };

        // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
        // value typed in a Settings field) so Save Changes never reads old content.
        const commitPending = () => {
            if (!editor || !readyRef.current) {
                return;
            }

            try {
                const active = document.activeElement;
                if (
                    active &&
                    active.tagName !== "IFRAME" &&
                    containerRef.current?.contains(active) &&
                    typeof active.blur === "function"
                ) {
                    active.blur(); // fires the field's change event
                }
            } catch {
                /* ignore */
            }

            try {
                const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
                if (view && typeof view.disableEditing === "function") {
                    view.disableEditing();
                }
            } catch {
                /* ignore */
            }

            clearTimeout(changeTimer);
            changeTimer = null;
            emit();
            setTimeout(emit, 40);
        };

        const onOutsidePointerDown = (event) => {
            const host = containerRef.current;

            if (host && !host.contains(event.target)) {
                commitPending();
            }
        };

        // Update the YouTube box while typing/pasting, not only after leaving the field.
        const onSettingsInput = (event) => {
            const target = event.target;

            if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
                return;
            }

            const selected = editor?.getSelected?.();

            if (selected?.is?.("yt-embed")) {
                selected.set("ytUrl", target.value);
            }
        };

        // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
        // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
        let mediaObserver = null;
        let syncMedia = () => {};

        let scrollFrame = 0;
        const refreshPositions = () => {
            cancelAnimationFrame(scrollFrame);
            scrollFrame = requestAnimationFrame(() => {
                try {
                    editor?.refresh?.();
                    editor?.RichTextEditor?.updatePosition?.();
                } catch {
                    /* editor may be gone */
                }
            });
        };
        window.addEventListener("scroll", refreshPositions, true);
        window.addEventListener("resize", refreshPositions);

        const hostNode = containerRef.current;
        document.addEventListener("pointerdown", onOutsidePointerDown, true);
        hostNode.addEventListener("input", onSettingsInput);

        // Alt text is REQUIRED for every real image (upload, URL or asset pick) - without a popup.
        // The image is selected, the Settings (gear) panel opens on its "Alt text (required)" field,
        // and saving is blocked until it is filled in (utils/imageAltGuard.js).
        const updateAltState = (input) => {
            const missing = !String(input.value || "").trim();
            input.classList.toggle("hc-alt-missing", missing);
            const row = input.closest(".gjs-trt-trait");
            if (!row) {
                return;
            }
            let message = row.querySelector(".hc-alt-msg");
            if (missing && !message) {
                message = document.createElement("div");
                message.className = "hc-alt-msg";
                message.textContent = "Required: describe the image for SEO and accessibility.";
                row.appendChild(message);
            } else if (!missing && message) {
                message.remove();
            }
        };

        const decorateAltField = (focus = false) => {
            requestAnimationFrame(() => {
                hostNode.querySelectorAll(".gjs-trt-trait").forEach((row) => {
                    const label = row.querySelector(".gjs-label");
                    const input = row.querySelector("input");

                    if (!label || !input || !/^alt/i.test(String(label.textContent || "").trim())) {
                        return;
                    }

                    label.textContent = "Alt text (required)";
                    input.placeholder = "Describe the image";
                    input.required = true;
                    updateAltState(input);

                    if (focus) {
                        input.focus();
                    }
                });
            });
        };

        const onAltInput = (event) => {
            const target = event.target;
            const label = target?.closest?.(".gjs-trt-trait")?.querySelector?.(".gjs-label");

            if (target?.tagName === "INPUT" && /^alt/i.test(String(label?.textContent || "").trim())) {
                updateAltState(target);
            }
        };

        const ensureAlt = (component) => {
            if (!readyRef.current) {
                return;
            }

            const src = String(component.get("src") || "").trim();

            // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
            // real image yet. Only real URLs need alt text.
            if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
                return;
            }

            if (String(component.getAttributes()?.alt || "").trim()) {
                return;
            }

            setTimeout(() => {
                try {
                    editor.select(component);
                    editor.Panels.getButton("views", "open-tm")?.set("active", true);
                } catch {
                    /* ignore */
                }

                decorateAltField(true);
            }, 0);
        };

        hostNode.addEventListener("input", onAltInput);

        try {
            editor = grapesjs.init({
                container: containerRef.current,
                height: "700px",
                width: "auto",
                fromElement: false,
                storageManager: false,
                components: initialHtml,
                protectedCss: CANVAS_CSS,
                canvas: { styles: [CANVAS_FONTS_URL] },
                selectorManager: {
                    // Pick a state in the style panel (Classes > State), then change styles.
                    states: [
                        { name: "hover", label: "Hover (mouse over)" },
                        { name: "active", label: "Click (while pressed)" },
                        { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
                        { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
                    ],
                },
                deviceManager: {
                    devices: [
                        { id: "desktop", name: "Desktop", width: "" },
                        { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
                        { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
                    ],
                },
                styleManager: {
                    sectors: [
                        {
                            name: "Text (size, colour, alignment)",
                            open: true,
                            properties: [
                                "font-size",
                                "font-weight",
                                "color",
                                "text-align",
                                "line-height",
                                "letter-spacing",
                                { extend: "font-family", options: FONT_OPTIONS },
                            ],
                        },
                        { name: "Spacing (padding / margin)", open: true, properties: ["padding", "margin"] },
                        { name: "Size", open: false, properties: ["width", "max-width", "height"] },
                        {
                            name: "Background and border",
                            open: false,
                            properties: ["background-color", "border-radius", "border"],
                        },
                    ],
                },
                assetManager: {
                    disableUpload: false,
                    uploadFile: async (event) => {
                        const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

                        for (const file of Array.from(files || [])) {
                            try {
                                const { src, alt } = await uploadImageFile(file);
                                altBySrc.set(src, alt);
                                editor.AssetManager.add({ type: "image", src, name: file.name });
                            } catch (error) {
                                console.error("[GrapesJS Upload] Upload failed:", error);
                                if (typeof onEditorErrorRef.current === "function") {
                                    onEditorErrorRef.current(error);
                                }
                            }
                        }
                    },
                },
            });

            // The preview area is narrower than the real tablet / desktop breakpoints, so the
            // browser would switch tablet / mobile styles on by itself (even in "Desktop").
            // Decide it by the SELECTED device instead:
            //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
            syncMedia = () => {
                try {
                    const doc = editor.Canvas.getDocument?.();
                    if (!doc) {
                        return;
                    }

                    const device = editor.Devices.get(editor.getDevice());
                    const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

                    doc.querySelectorAll("style").forEach((styleTag) => {
                        const match = (styleTag.textContent || "").match(
                            /^\s*@media[^{]*max-width:\s*(\d+)px/i
                        );

                        if (!match) {
                            return;
                        }

                        const active = limit > 0 && parseInt(match[1], 10) >= limit;

                        if (active) {
                            styleTag.removeAttribute("media");
                        } else {
                            styleTag.setAttribute("media", "not all");
                        }
                    });
                } catch {
                    /* editor may be gone */
                }
            };
            editor.on("change:device", () => requestAnimationFrame(() => syncMedia()));

            registerCustomTypes(editor);
            registerBlocks(editor, withTickIcon);
            registerRteActions(editor, withTickIcon);

            // Selecting a YouTube box jumps straight to the Settings panel (URL field).
            editor.on("component:selected", (component) => {
                // A click on bold / link text inside a heading selects the heading itself,
                // so Text align, size, colour... apply to the whole heading.
                if (component && !editor.getEditing?.()) {
                    let parent = component.parent?.();

                    while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
                        parent = parent.parent?.();
                    }

                    if (parent) {
                        editor.select(parent);
                        return;
                    }
                }

                if (component?.is?.("yt-embed")) {
                    try {
                        editor.Panels.getButton("views", "open-tm")?.set("active", true);
                    } catch {
                        /* ignore */
                    }
                }
            });

            editor.on("component:styleUpdate", (component, property) => {
                if (!property || property === "text-align") {
                    clearInnerAlign(component);
                }
            });

            // Selecting an image shows its Settings field as "Alt text (required)".
            editor.on("component:selected", (component) => {
                if (component?.is?.("image")) {
                    decorateAltField();
                }
            });

            editor.on("component:update:src", (component) => {
                if (component?.is?.("image")) {
                    ensureAlt(component);
                }
            });
            editor.on("component:add", (component) => {
                if (component?.is?.("image")) {
                    ensureAlt(component);
                }
            });

            editor.on("change:changesCount", () => {
                if (!readyRef.current) {
                    return;
                }
                clearTimeout(changeTimer);
                changeTimer = setTimeout(emit, 300);
            });

            editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

            editor.on("load", () => {
                // Show the global Button Style on the Primary / Secondary Button blocks.
                // Preview only: this style tag lives inside the canvas and is never part of the saved content.
                (async () => {
                    try {
                        const res = await api.get("/site-settings");
                        const doc = editor.Canvas.getDocument?.();
                        if (!doc?.head) {
                            return;
                        }
                        let tag = doc.getElementById("hc-global-buttons");
                        if (!tag) {
                            tag = doc.createElement("style");
                            tag.id = "hc-global-buttons";
                            doc.head.appendChild(tag);
                        }
                        tag.textContent = buildButtonCss(res?.data?.button_style);
                    } catch {
                        /* preview only - ignore */
                    }
                })();

                // Open the Blocks panel by default so drag & drop is visible at once.
                try {
                    editor.Panels.getButton("views", "open-blocks")?.set("active", true);
                } catch {
                    /* default panel layout differs - ignore */
                }

                syncMedia();

                try {
                    const canvasDoc = editor.Canvas.getDocument?.();
                    if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
                        mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
                        mediaObserver.observe(canvasDoc.documentElement, {
                            childList: true,
                            subtree: true,
                            characterData: true,
                        });
                    }
                } catch {
                    /* ignore */
                }

                clearTimeout(readyTimer);
                readyTimer = setTimeout(() => {
                    readyRef.current = true;
                }, 400);
            });

            editorRef.current = editor;

            // Re-measure the canvas when the tab pane / modal becomes visible.
            if (typeof ResizeObserver !== "undefined") {
                resizeObserver = new ResizeObserver(() => {
                    try {
                        editor.refresh();
                    } catch {
                        /* editor may already be destroyed */
                    }
                });
                resizeObserver.observe(containerRef.current);
            }
        } catch (error) {
            console.error("GrapesJS error:", error);
            if (typeof onEditorErrorRef.current === "function") {
                onEditorErrorRef.current(error);
            }
        }

        return () => {
            clearTimeout(readyTimer);

            document.removeEventListener("pointerdown", onOutsidePointerDown, true);
            hostNode?.removeEventListener("input", onSettingsInput);
            hostNode?.removeEventListener("input", onAltInput);
            window.removeEventListener("scroll", refreshPositions, true);
            window.removeEventListener("resize", refreshPositions);
            mediaObserver?.disconnect();
            cancelAnimationFrame(scrollFrame);

            // Commit the last edit so nothing is lost when the modal closes.
            commitPending();

            resizeObserver?.disconnect();
            readyRef.current = false;
            editorRef.current = null;

            try {
                editor?.destroy();
            } catch {
                /* ignore */
            }
        };
        // withTickIcon only decides which blocks exist; it never changes at runtime.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [shouldMountEditor]);

    // Parent replaced the value from outside (e.g. another city was opened).
    useEffect(() => {
        const editor = editorRef.current;
        const incoming = typeof pageData === "string" ? pageData : "";

        if (!editor || incoming === lastEmittedRef.current) {
            return;
        }

        lastEmittedRef.current = incoming;
        readyRef.current = false;

        try {
            editor.Css.clear();
            editor.setComponents(prepareLoadedHtml(incoming));
            editor.UndoManager.clear();
        } catch (error) {
            console.error("GrapesJS load error:", error);
        }

        setTimeout(() => {
            if (editorRef.current === editor) {
                readyRef.current = true;
            }
        }, 400);
    }, [pageData]);

    return (
        <div ref={mountRef} className="grapes-editor-component-host">
            <style>{EDITOR_UI_CSS}</style>
            {shouldMountEditor && <div ref={containerRef} />}
        </div>
    );
};

export default GrapesEditorComponent;