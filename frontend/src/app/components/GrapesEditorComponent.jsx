// // // // "use client";

// // // // /**
// // // //  * GrapesJS replacement for CKEditorComponent.
// // // //  *
// // // //  * Same props as CKEditorComponent, so a page can switch editors by changing
// // // //  * only its import:
// // // //  *   pageData        -> HTML string (value)
// // // //  *   setPageData     -> called with the new HTML string on change
// // // //  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
// // // //  *   onEditorError   -> optional error callback
// // // //  *
// // // //  * The saved value is still ONE plain HTML string (CSS set in the style manager is
// // // //  * inlined into style="" attributes), so the backend, DB columns and the public
// // // //  * frontend keep working exactly as before.
// // // //  */

// // // // import { useEffect, useLayoutEffect, useRef, useState } from "react";
// // // // import grapesjs from "grapesjs";
// // // // import DOMPurify from "isomorphic-dompurify";
// // // // import imageCompression from "browser-image-compression";
// // // // import api from "@/utils/api";
// // // // import { buildButtonCss } from "@/utils/buttonStyles";
// // // // import { buildTypographyCss } from "@/utils/typographyScale";
// // // // import { registerDeviceVisibility } from "@/utils/grapesDeviceVisibility";

// // // // import "grapesjs/dist/css/grapes.min.css";

// // // // const API_BASE_URL =
// // // //     (process.env.NODE_ENV === "development"
// // // //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // //         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// // // // /* ------------------------------------------------------------------ */
// // // // /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// // // // /* ------------------------------------------------------------------ */
// // // // const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// // // // const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// // // // const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// // // // const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// // // // /* ------------------------------------------------------------------ */
// // // // /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// // // // /* ------------------------------------------------------------------ */
// // // // // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // // // // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// // // // const FONT_CHOICES = [
// // // //     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
// // // //     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
// // // //     { label: "Roboto", stack: "'Roboto', sans-serif" },
// // // //     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
// // // //     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
// // // //     { label: "Lato", stack: "'Lato', sans-serif" },
// // // //     { label: "Playfair Display", stack: "'Playfair Display', serif" },
// // // //     { label: "Merriweather", stack: "'Merriweather', serif" },
// // // //     { label: "Nunito", stack: "'Nunito', sans-serif" },
// // // //     { label: "Raleway", stack: "'Raleway', sans-serif" },
// // // // ];
// // // // // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// // // // const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
// // // //     id: stack,
// // // //     value: stack,
// // // //     label,
// // // //     name: label,
// // // // }));
// // // // const googleFontsUrl = (labels) =>
// // // //     `https://fonts.googleapis.com/css2?${labels
// // // //         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
// // // //         .join("&")}&display=swap`;
// // // // const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // // // // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // // // // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// // // // const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // // // // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// // // // const stateBase = (selector) => {
// // // //     if (!selector || selector.includes(",") || selector.includes("::")) {
// // // //         return "";
// // // //     }
// // // //     const base = selector.replace(
// // // //         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
// // // //         ""
// // // //     );
// // // //     return base !== selector ? base : "";
// // // // };


// // // // // ---- Responsive Style Manager (Task 19 / 20) ----------------------------------------------
// // // // // Every property below is stored for the device selected at the top of the editor:
// // // // // Desktop = base style (all screens), Tablet = up to 992px, Mobile = up to 767px.
// // // // const GAP_PROPERTY = {
// // // //     property: "gap",
// // // //     label: "Gap (space between items)",
// // // //     type: "number",
// // // //     units: ["px", "rem", "%"],
// // // //     default: "0",
// // // //     min: 0,
// // // //     requires: { display: ["flex", "grid"] },
// // // // };
// // // // const OBJECT_FIT_OPTIONS = [
// // // //     { id: "fill", label: "Stretch" },
// // // //     { id: "cover", label: "Cover (crop to fill)" },
// // // //     { id: "contain", label: "Contain (whole image)" },
// // // //     { id: "none", label: "Original size" },
// // // // ].map((option) => ({ ...option, value: option.id, name: option.label }));
// // // // const OBJECT_FIT_PROPERTY = {
// // // //     property: "object-fit",
// // // //     label: "Image fit",
// // // //     type: "select",
// // // //     default: "fill",
// // // //     options: OBJECT_FIT_OPTIONS,
// // // // };
// // // // const DEVICE_HINTS = {
// // // //     desktop: "Desktop - base styles, apply to every screen unless Tablet / Mobile is set",
// // // //     tablet: "Tablet - only screens up to 992px wide",
// // // //     mobile: "Mobile - only screens up to 767px wide",
// // // // };

// // // // /* ------------------------------------------------------------------ */
// // // // /* Helpers                                                              */
// // // // /* ------------------------------------------------------------------ */
// // // // const CANVAS_CSS = `
// // // // * { box-sizing: border-box; }
// // // // body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// // // // img { max-width: 100%; height: auto; }
// // // // table { border-collapse: collapse; width: 100%; }
// // // // td, th { border: 1px solid #dcdcdc; padding: 8px; }
// // // // blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// // // // iframe { max-width: 100%; }
// // // // p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// // // // td, th { min-width: 60px; }
// // // // [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// // // // [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// // // // [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// // // // [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// // // // [data-hc="yt"] iframe { pointer-events: none; }
// // // // [data-hc="yt"] iframe:not([src]) { display: none; }
// // // // img[src]:not([src^="data:"]):not([alt]), img[src]:not([src^="data:"])[alt=""] { outline: 3px solid #dc3545 !important; outline-offset: 2px; }
// // // // `;

// // // // /* Bigger, easier right-hand panel (admin editor only, never saved). */
// // // // const EDITOR_UI_CSS = `
// // // // .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// // // // .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// // // // .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// // // // .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// // // // .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// // // // .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// // // // .grapes-editor-component-host .gjs-sm-sector-title,
// // // // .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// // // // .grapes-editor-component-host .gjs-sm-label,
// // // // .grapes-editor-component-host .gjs-label,
// // // // .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// // // // .grapes-editor-component-host input.hc-alt-missing { border: 2px solid #dc3545 !important; }
// // // // .grapes-editor-component-host .hc-alt-msg { color: #ff8a8a; font-size: 12px; margin-top: 4px; width: 100%; }
// // // // .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// // // // .grapes-editor-component-host .gjs-field input,
// // // // .grapes-editor-component-host .gjs-field select,
// // // // .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// // // // .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// // // // .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // // // .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // // // .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// // // // .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// // // // .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// // // // `;

// // // // // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // // // // image. Repair them on load; they are saved in the fixed form on the next edit.
// // // // const repairSvgDataUris = (html) =>
// // // //     typeof html === "string"
// // // //         ? html.replace(
// // // //               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
// // // //               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
// // // //           )
// // // //         : html;

// // // // // The editor stores typography as !important so it beats the website CSS. While editing,
// // // // // show the plain values (the !important flags are added again on save).
// // // // // Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// // // // // Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// // // // // heading that is not block level). Move it onto the heading itself so that the button works.
// // // // const normalizeLoadedHeadings = (html) => {
// // // //     if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
// // // //         return html;
// // // //     }

// // // //     const doc = new DOMParser().parseFromString(html, "text/html");

// // // //     doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
// // // //         const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
// // // //         if (attrAlign && !heading.style.textAlign) {
// // // //             heading.style.textAlign = attrAlign;
// // // //         }
// // // //         heading.removeAttribute("align");

// // // //         // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
// // // //         heading.querySelectorAll("[style]").forEach((child) => {
// // // //             const childAlign = child.style.textAlign;
// // // //             if (childAlign) {
// // // //                 if (!heading.style.textAlign) heading.style.textAlign = childAlign;
// // // //                 child.style.removeProperty("text-align");
// // // //                 if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
// // // //             }
// // // //         });

// // // //         // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
// // // //         const display = heading.style.display;
// // // //         if (display && /^inline/.test(display)) heading.style.display = "block";
// // // //         if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
// // // //             heading.style.removeProperty("width");
// // // //         }
// // // //     });

// // // //     return doc.body.innerHTML;
// // // // };

// // // // const prepareLoadedHtml = (html) =>
// // // //     typeof html === "string"
// // // //         ? normalizeLoadedHeadings(
// // // //               repairSvgDataUris(html)
// // // //                   .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
// // // //                   .replace(/\s*!important\b/gi, "")
// // // //           )
// // // //         : html;

// // // // // After the Text align button is used, remove any alignment left on the elements inside the
// // // // // heading / paragraph, so that the choice always wins.
// // // // const clearInnerAlign = (component) => {
// // // //     try {
// // // //         const tag = String(component?.get?.("tagName") || "");
// // // //         if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
// // // //         if (!component.getStyle?.()?.["text-align"]) return;

// // // //         component.find("*").forEach((child) => {
// // // //             if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
// // // //             const attrs = child.getAttributes?.() || {};
// // // //             if (/text-align/i.test(attrs.style || "")) {
// // // //                 child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
// // // //             }
// // // //         });

// // // //         const display = component.getStyle?.()?.display;
// // // //         if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
// // // //             component.addStyle({ display: "block" });
// // // //         }
// // // //     } catch {
// // // //         /* ignore */
// // // //     }
// // // // };

// // // // const sanitizeHtml = (inputHtml) =>
// // // //     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
// // // //         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
// // // //         ADD_ATTR: [
// // // //             "allow",
// // // //             "allowfullscreen",
// // // //             "aria-label",
// // // //             "aria-labelledby",
// // // //             "class",
// // // //             "frameborder",
// // // //             "id",
// // // //             "loading",
// // // //             "name",
// // // //             "referrerpolicy",
// // // //             "rel",
// // // //             "role",
// // // //             "scrolling",
// // // //             "style",
// // // //             "target",
// // // //             "title",
// // // //         ],
// // // //         FORBID_TAGS: ["script"],
// // // //         FORBID_ATTR: ["srcdoc"],
// // // //     });

// // // // const forceHttpsHtml = (html) => {
// // // //     if (typeof html !== "string") {
// // // //         return "";
// // // //     }

// // // //     return html.replace(
// // // //         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
// // // //         "https://$1"
// // // //     );
// // // // };

// // // // const normalizeMediaUrl = (url = "") => {
// // // //     if (typeof url !== "string" || !url.trim()) {
// // // //         return "";
// // // //     }

// // // //     const clean = url.trim().replace(/\\/g, "/");

// // // //     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
// // // //         return clean;
// // // //     }

// // // //     if (clean.startsWith("http://")) {
// // // //         return clean.replace(/^http:\/\//i, "https://");
// // // //     }

// // // //     if (/^https?:\/\//i.test(clean)) {
// // // //         return clean;
// // // //     }

// // // //     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// // // // };

// // // // const getUploadFilename = (file) => {
// // // //     const originalName = String(file?.name || "upload");
// // // //     const mimeType = String(file?.type || "").toLowerCase();

// // // //     if (mimeType === "image/webp") {
// // // //         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
// // // //         return `${withoutExtension || "upload"}.webp`;
// // // //     }

// // // //     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// // // // };

// // // // /**
// // // //  * Upload flow: WebP compression -> POST /cms-parent-child/upload-image -> returns the final image URL.
// // // //  * There is NO alt-text popup: alt text is typed in the image's Settings (gear) panel, where it is
// // // //  * required, and saving is blocked while it is empty (utils/imageAltGuard.js). The upload API still wants
// // // //  * some text for the media library, so it gets a name made from the file name.
// // // //  */
// // // // const uploadImageFile = async (file) => {
// // // //     const altText = String(file?.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";

// // // //     let uploadFile = file;

// // // //     try {
// // // //         uploadFile = await imageCompression(file, {
// // // //             maxSizeMB: 1,
// // // //             maxWidthOrHeight: 1024,
// // // //             useWebWorker: false,
// // // //             fileType: "image/webp",
// // // //         });
// // // //     } catch (compressionError) {
// // // //         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
// // // //     }

// // // //     const formData = new FormData();
// // // //     formData.append("image", uploadFile, getUploadFilename(uploadFile));
// // // //     formData.append("alt_text", altText);

// // // //     const response = await api.post("/cms-parent-child/upload-image", formData);
// // // //     const responseData = response?.data || {};
// // // //     const finalUrl = responseData.url || responseData.data?.url || "";

// // // //     if (!finalUrl) {
// // // //         throw new Error("Image URL is missing from the upload response.");
// // // //     }

// // // //     return { src: normalizeMediaUrl(finalUrl), alt: "" };
// // // // };

// // // // /**
// // // //  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
// // // //  * stores a single HTML string, so copy every simple rule onto its elements as an
// // // //  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
// // // //  * are kept in one trailing <style> block.
// // // //  */
// // // // const inlineCss = (html, css) => {
// // // //     if (!css || !css.trim()) {
// // // //         return html;
// // // //     }

// // // //     const doc = new DOMParser().parseFromString(html, "text/html");
// // // //     const styleEl = document.createElement("style");
// // // //     styleEl.media = "not all"; // never affects the admin page itself
// // // //     styleEl.textContent = css;
// // // //     document.head.appendChild(styleEl);

// // // //     const declarations = (style, forceImportant) =>
// // // //         Array.from(style)
// // // //             .filter((prop) => style.getPropertyValue(prop) !== "initial")
// // // //             .map((prop) => {
// // // //                 const important = forceImportant || style.getPropertyPriority(prop);
// // // //                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
// // // //             })
// // // //             .join("; ");

// // // //     const baseRules = []; // desktop styles that tablet / mobile must be able to override
// // // //     const otherRules = []; // :hover etc.
// // // //     const mediaRules = []; // tablet / mobile

// // // //     try {
// // // //         const rules = Array.from(styleEl.sheet?.cssRules || []);

// // // //         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
// // // //         //    so every property that a media rule changes must NOT stay inline on the
// // // //         //    element. Remember which ones, and make the media rules !important.
// // // //         const overriddenProps = new Map(); // selector -> Set(property)

// // // //         rules.forEach((rule) => {
// // // //             if (rule.type !== 4) {
// // // //                 return;
// // // //             }

// // // //             const inner = Array.from(rule.cssRules || [])
// // // //                 .filter((innerRule) => innerRule.type === 1)
// // // //                 .map((innerRule) => {
// // // //                     const selector = innerRule.selectorText || "";
// // // //                     const known = overriddenProps.get(selector) || new Set();
// // // //                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
// // // //                     overriddenProps.set(selector, known);
// // // //                     return `${selector} { ${declarations(innerRule.style, true)} }`;
// // // //                 });

// // // //             if (inner.length) {
// // // //                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
// // // //             } else {
// // // //                 mediaRules.push(rule.cssText);
// // // //             }
// // // //         });

// // // //         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
// // // //         //     style="" always beats a stylesheet rule, so every property that a state rule
// // // //         //     changes must NOT stay inline on the element.
// // // //         rules.forEach((rule) => {
// // // //             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

// // // //             if (!base) {
// // // //                 return;
// // // //             }

// // // //             const known = overriddenProps.get(base) || new Set();
// // // //             Array.from(rule.style).forEach((prop) => known.add(prop));
// // // //             overriddenProps.set(base, known);
// // // //         });

// // // //         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
// // // //         rules.forEach((rule) => {
// // // //             if (rule.type === 4) {
// // // //                 return;
// // // //             }

// // // //             const selector = rule.type === 1 ? rule.selectorText || "" : "";

// // // //             if (rule.type !== 1 || !selector || selector.includes(":")) {
// // // //                 otherRules.push(
// // // //                     stateBase(selector)
// // // //                         ? `${selector} { ${declarations(rule.style, true)} }`
// // // //                         : rule.cssText
// // // //                 );
// // // //                 return;
// // // //             }

// // // //             let targets = [];
// // // //             try {
// // // //                 targets = Array.from(doc.body.querySelectorAll(selector));
// // // //             } catch {
// // // //                 otherRules.push(rule.cssText);
// // // //                 return;
// // // //             }

// // // //             const overridden = overriddenProps.get(selector);
// // // //             const inlineParts = [];
// // // //             const baseParts = [];

// // // //             if (!overridden) {
// // // //                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
// // // //                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
// // // //             } else {
// // // //                 Array.from(rule.style)
// // // //                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
// // // //                     .forEach((prop) => {
// // // //                         const value = rule.style.getPropertyValue(prop);

// // // //                         if (overridden.has(prop)) {
// // // //                             baseParts.push(`${prop}: ${value} !important`);
// // // //                         } else {
// // // //                             inlineParts.push(
// // // //                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
// // // //                             );
// // // //                         }
// // // //                     });
// // // //             }

// // // //             if (baseParts.length && targets.length) {
// // // //                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
// // // //             }

// // // //             if (inlineParts.length) {
// // // //                 targets.forEach((el) => {
// // // //                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
// // // //                     const added = inlineParts.join("; ");
// // // //                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
// // // //                 });
// // // //             }
// // // //         });
// // // //     } finally {
// // // //         styleEl.remove();
// // // //     }

// // // //     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
// // // //     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
// // // //     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
// // // //     return `${doc.body.innerHTML}${style}`;
// // // // };

// // // // const YT_ALLOW =
// // // //     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// // // // /**
// // // //  * Makes the saved HTML look on the website the way it looks in the editor:
// // // //  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
// // // //  * - arrow / tick icons: fixed size, inline, and never loose at the root level
// // // //  *   (loose images get centered / stacked by the page wrapper)
// // // //  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
// // // //  */
// // // // const normalizeHtml = (html) => {
// // // //     if (!html || typeof DOMParser === "undefined") {
// // // //         return html;
// // // //     }

// // // //     const doc = new DOMParser().parseFromString(html, "text/html");
// // // //     const body = doc.body;

// // // //     body.querySelectorAll("table").forEach((table) => {
// // // //         if (!table.style.display) table.style.display = "table";
// // // //         if (!table.style.width) table.style.width = "100%";
// // // //         table.style.whiteSpace = "normal";

// // // //         const parent = table.parentElement;
// // // //         const alreadyWrapped =
// // // //             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

// // // //         if (!alreadyWrapped) {
// // // //             const wrapper = doc.createElement("div");
// // // //             wrapper.setAttribute("data-hc", "table");
// // // //             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
// // // //             table.replaceWith(wrapper);
// // // //             wrapper.appendChild(table);
// // // //         }
// // // //     });

// // // //     // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
// // // //     // on the website. Keep the divider the way it looks in the editor.
// // // //     body.querySelectorAll("hr").forEach((hr) => {
// // // //         if (!hr.style.opacity) hr.style.opacity = "1";
// // // //         if (!hr.style.height) hr.style.height = "0";
// // // //     });

// // // //     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
// // // //         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

// // // //         if (!img.style.width) img.style.width = size;
// // // //         if (!img.style.height) img.style.height = size;
// // // //         img.style.display = "inline-block";
// // // //         img.style.verticalAlign = "middle";

// // // //         if (img.parentElement === body) {
// // // //             const previous = img.previousElementSibling;

// // // //             if (previous && previous.getAttribute("data-hc") === "icons") {
// // // //                 previous.appendChild(img);
// // // //             } else {
// // // //                 const line = doc.createElement("p");
// // // //                 line.setAttribute("data-hc", "icons");
// // // //                 img.replaceWith(line);
// // // //                 line.appendChild(img);
// // // //             }
// // // //         }
// // // //     });

// // // //     // The website CSS forces heading colour/size/weight with !important (and paragraph
// // // //     // weight), which silently beats inline styles. Mark typography chosen in the editor
// // // //     // as !important too, so what you set in the editor is what the website shows.
// // // //     const TYPOGRAPHY = [
// // // //         "color",
// // // //         "font-size",
// // // //         "font-weight",
// // // //         "font-family",
// // // //         "font-style",
// // // //         "line-height",
// // // //         "letter-spacing",
// // // //         "text-transform",
// // // //     ];
// // // //     body.querySelectorAll("[style]").forEach((el) => {
// // // //         TYPOGRAPHY.forEach((prop) => {
// // // //             const value = el.style.getPropertyValue(prop);
// // // //             if (value && !el.style.getPropertyPriority(prop)) {
// // // //                 el.style.setProperty(prop, value, "important");
// // // //             }
// // // //         });
// // // //     });

// // // //     // The global Button Style sets padding with !important, so padding chosen for a button in the editor needs it too.
// // // //     body.querySelectorAll(".hc-btn[style]").forEach((el) => {
// // // //         ["padding", "padding-top", "padding-right", "padding-bottom", "padding-left"].forEach((prop) => {
// // // //             const value = el.style.getPropertyValue(prop);
// // // //             if (value && !el.style.getPropertyPriority(prop)) {
// // // //                 el.style.setProperty(prop, value, "important");
// // // //             }
// // // //         });
// // // //     });

// // // //     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
// // // //         frame.removeAttribute("loading");
// // // //         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
// // // //         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
// // // //     });

// // // //     return body.innerHTML;
// // // // };

// // // // // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // // // // so they also show on the website. The tag is removed again when the content is loaded.
// // // // const fontImportTag = (html) => {
// // // //     const used = FONT_CHOICES.filter(
// // // //         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
// // // //     ).map((font) => font.label);

// // // //     return used.length
// // // //         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
// // // //         : "";
// // // // };

// // // // const buildOutput = (editor) => {
// // // //     const html = editor.getHtml() || "";
// // // //     const css = editor.getCss({ avoidProtected: true }) || "";
// // // //     const merged = normalizeHtml(inlineCss(html, css));
// // // //     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
// // // //     return `${clean}${fontImportTag(clean)}`;
// // // // };

// // // // const getYoutubeEmbedUrl = (value) => {
// // // //     const raw = String(value || "").trim();

// // // //     if (!raw) {
// // // //         return "";
// // // //     }

// // // //     if (/^[\w-]{11}$/.test(raw)) {
// // // //         return `https://www.youtube.com/embed/${raw}`;
// // // //     }

// // // //     let url;
// // // //     try {
// // // //         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
// // // //     } catch {
// // // //         return "";
// // // //     }

// // // //     const host = url.hostname.replace(/^(www\.|m\.)/, "");
// // // //     let id = "";

// // // //     if (host === "youtu.be") {
// // // //         id = url.pathname.slice(1).split("/")[0];
// // // //     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
// // // //         if (url.pathname === "/watch") {
// // // //             id = url.searchParams.get("v") || "";
// // // //         } else {
// // // //             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
// // // //             id = match ? match[2] : "";
// // // //         }
// // // //     }

// // // //     if (!/^[\w-]{11}$/.test(id)) {
// // // //         return "";
// // // //     }

// // // //     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
// // // //     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// // // // };

// // // // const registerCustomTypes = (editor) => {
// // // //     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
// // // //     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
// // // //     editor.Components.addType("heading", {
// // // //         extend: "text",
// // // //         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
// // // //     });

// // // //     // Table cells become editable text, so you can type straight into them.
// // // //     editor.Components.addType("cell", {
// // // //         extend: "text",
// // // //         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
// // // //     });

// // // //     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
// // // //     editor.Components.addType("yt-embed", {
// // // //         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
// // // //         model: {
// // // //             defaults: {
// // // //                 tagName: "div",
// // // //                 droppable: false,
// // // //                 attributes: { "data-hc": "yt" },
// // // //                 style: {
// // // //                     position: "relative",
// // // //                     width: "100%",
// // // //                     "aspect-ratio": "16 / 9",
// // // //                     background: "#000000",
// // // //                 },
// // // //                 traits: [
// // // //                     {
// // // //                         type: "text",
// // // //                         name: "ytUrl",
// // // //                         label: "YouTube URL",
// // // //                         placeholder: "Paste YouTube link here",
// // // //                         changeProp: true,
// // // //                     },
// // // //                 ],
// // // //                 components: [
// // // //                     {
// // // //                         tagName: "iframe",
// // // //                         selectable: false,
// // // //                         hoverable: false,
// // // //                         attributes: {
// // // //                             title: "YouTube video",
// // // //                             allowfullscreen: "allowfullscreen",
// // // //                             frameborder: "0",
// // // //                             referrerpolicy: "strict-origin-when-cross-origin",
// // // //                             allow: YT_ALLOW,
// // // //                         },
// // // //                         style: {
// // // //                             position: "absolute",
// // // //                             top: "0",
// // // //                             left: "0",
// // // //                             width: "100%",
// // // //                             height: "100%",
// // // //                             border: "0",
// // // //                         },
// // // //                     },
// // // //                 ],
// // // //             },
// // // //             init() {
// // // //                 this.on("change:ytUrl", this.syncIframe);

// // // //                 const existing = this.getIframe()?.getAttributes?.().src;
// // // //                 if (existing && !this.get("ytUrl")) {
// // // //                     this.set("ytUrl", existing, { silent: true });
// // // //                 }
// // // //             },
// // // //             getIframe() {
// // // //                 return this.components().find((child) => child.get("tagName") === "iframe");
// // // //             },
// // // //             syncIframe() {
// // // //                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
// // // //                 const iframe = this.getIframe();

// // // //                 if (embedUrl && iframe) {
// // // //                     iframe.addAttributes({ src: embedUrl });
// // // //                 }
// // // //             },
// // // //         },
// // // //     });
// // // // };

// // // // const registerRteActions = (editor, withTickIcon) => {
// // // //     const rte = editor.RichTextEditor;

// // // //     // Remember the last selection made inside the text being edited, because
// // // //     // clicking toolbar buttons / dialogs can clear the live selection.
// // // //     const state = { doc: null, handler: null, range: null, caret: null };

// // // //     const stopTracking = () => {
// // // //         if (state.doc && state.handler) {
// // // //             state.doc.removeEventListener("selectionchange", state.handler);
// // // //         }
// // // //         state.doc = null;
// // // //         state.handler = null;
// // // //         state.range = null;
// // // //         state.caret = null;
// // // //     };

// // // //     editor.on("rte:enable", (view, instance) => {
// // // //         stopTracking();

// // // //         const doc = instance?.el?.ownerDocument;
// // // //         if (!doc) {
// // // //             return;
// // // //         }

// // // //         state.doc = doc;
// // // //         state.handler = () => {
// // // //             const sel = doc.getSelection();

// // // //             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
// // // //                 return;
// // // //             }

// // // //             state.caret = sel.getRangeAt(0).cloneRange();

// // // //             if (!sel.isCollapsed) {
// // // //                 state.range = state.caret;
// // // //             }
// // // //         };
// // // //         doc.addEventListener("selectionchange", state.handler);
// // // //     });

// // // //     editor.on("rte:disable", stopTracking);

// // // //     const restoreRange = (instance, range) => {
// // // //         const sel = instance.el.ownerDocument.getSelection();

// // // //         instance.el.focus?.();

// // // //         if (range && sel) {
// // // //             sel.removeAllRanges();
// // // //             sel.addRange(range);
// // // //         }

// // // //         return sel;
// // // //     };

// // // //     const insertIcon = (instance, src, alt, size) => {
// // // //         const sel = instance.el.ownerDocument.getSelection();
// // // //         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

// // // //         if (!hasLiveCaret) {
// // // //             restoreRange(instance, state.caret);
// // // //         }

// // // //         instance.insertHTML(
// // // //             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
// // // //         );
// // // //     };

// // // //     const anchorOf = (node) =>
// // // //         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

// // // //     // Link: select text first, click Link, enter the URL. The URL becomes the link
// // // //     // target; the selected text stays the visible text.
// // // //     try {
// // // //         rte.remove("link");
// // // //     } catch {
// // // //         /* default action missing - ignore */
// // // //     }

// // // //     rte.add("link", {
// // // //         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
// // // //         attributes: { title: "Select text, then click to add or edit its link" },
// // // //         result: (instance) => {
// // // //             const sel = instance.el.ownerDocument.getSelection();
// // // //             const liveRange =
// // // //                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
// // // //                     ? sel.getRangeAt(0).cloneRange()
// // // //                     : null;
// // // //             const range = liveRange || state.range;
// // // //             const existing =
// // // //                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

// // // //             if (!range && !existing) {
// // // //                 window.alert("First select the text you want to turn into a link, then click Link.");
// // // //                 return;
// // // //             }

// // // //             const entered = window.prompt(
// // // //                 "Enter the link URL (leave empty to remove the link)",
// // // //                 existing?.getAttribute("href") || "https://"
// // // //             );

// // // //             if (entered === null) {
// // // //                 return;
// // // //             }

// // // //             const typed = entered.trim();
// // // //             const url =
// // // //                 !typed || typed === "https://"
// // // //                     ? ""
// // // //                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
// // // //                       ? typed
// // // //                       : `https://${typed}`;

// // // //             if (existing && !range) {
// // // //                 if (url) {
// // // //                     existing.setAttribute("href", url);
// // // //                     return;
// // // //                 }
// // // //                 restoreRange(instance, state.caret);
// // // //                 instance.exec("unlink");
// // // //                 return;
// // // //             }

// // // //             restoreRange(instance, range);

// // // //             if (!url) {
// // // //                 instance.exec("unlink");
// // // //                 return;
// // // //             }

// // // //             instance.exec("createLink", url);
// // // //         },
// // // //     });

// // // //     rte.add("insert-arrow", {
// // // //         icon: '<span style="font-size:16px;">&#8594;</span>',
// // // //         attributes: { title: "Insert arrow icon" },
// // // //         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
// // // //     });

// // // //     if (withTickIcon) {
// // // //         rte.add("insert-tick", {
// // // //             icon: '<span style="font-size:16px;">&#10003;</span>',
// // // //             attributes: { title: "Insert tick icon" },
// // // //             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
// // // //         });
// // // //     }
// // // // };

// // // // const flexRow = (cells) =>
// // // //     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
// // // //         .map(
// // // //             ([basis, label]) =>
// // // //                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
// // // //         )
// // // //         .join("")}</div>`;

// // // // const registerBlocks = (editor, withTickIcon) => {
// // // //     const blocks = editor.Blocks;

// // // //     // ---- Layout (drag & drop columns) ----
// // // //     blocks.add("layout-1-col", {
// // // //         label: "1 Column",
// // // //         category: "Layout",
// // // //         content: flexRow([["100%", "Column 1"]]),
// // // //     });
// // // //     blocks.add("layout-2-col", {
// // // //         label: "2 Columns",
// // // //         category: "Layout",
// // // //         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
// // // //     });
// // // //     blocks.add("layout-3-col", {
// // // //         label: "3 Columns",
// // // //         category: "Layout",
// // // //         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
// // // //     });
// // // //     blocks.add("layout-30-70", {
// // // //         label: "30% / 70%",
// // // //         category: "Layout",
// // // //         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
// // // //     });
// // // //     blocks.add("layout-divider", {
// // // //         label: "Divider",
// // // //         category: "Layout",
// // // //         content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
// // // //     });

// // // //     // ---- Text ----
// // // //     blocks.add("text-paragraph", {
// // // //         label: "Paragraph",
// // // //         category: "Text",
// // // //         content: "<p>Insert your text here</p>",
// // // //     });
// // // //     [1, 2, 3, 4, 5, 6].forEach((level) => {
// // // //         blocks.add(`text-h${level}`, {
// // // //             label: `Heading ${level}`,
// // // //             category: "Text",
// // // //             content: `<h${level}>Heading ${level}</h${level}>`,
// // // //         });
// // // //     });
// // // //     blocks.add("text-ul", {
// // // //         label: "Bulleted list",
// // // //         category: "Text",
// // // //         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
// // // //     });
// // // //     blocks.add("text-ol", {
// // // //         label: "Numbered list",
// // // //         category: "Text",
// // // //         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
// // // //     });
// // // //     blocks.add("text-quote", {
// // // //         label: "Quote",
// // // //         category: "Text",
// // // //         content: "<blockquote>Quote text</blockquote>",
// // // //     });
// // // //     blocks.add("text-link", {
// // // //         label: "Link",
// // // //         category: "Text",
// // // //         content: {
// // // //             type: "link",
// // // //             content: "Link text",
// // // //             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
// // // //         },
// // // //     });

// // // //     // ---- Buttons: always follow the global Button Style (CMS > Global Site Settings > Button Style) ----
// // // //     blocks.add("button-primary", {
// // // //         label: "Primary Button",
// // // //         category: "Buttons",
// // // //         content: {
// // // //             type: "link",
// // // //             classes: ["hc-btn", "hc-btn-primary"],
// // // //             content: "Get Free Estimate",
// // // //             attributes: { href: "https://" },
// // // //         },
// // // //     });
// // // //     blocks.add("button-secondary", {
// // // //         label: "Secondary Button",
// // // //         category: "Buttons",
// // // //         content: {
// // // //             type: "link",
// // // //             classes: ["hc-btn", "hc-btn-secondary"],
// // // //             content: "Learn More",
// // // //             attributes: { href: "https://" },
// // // //         },
// // // //     });

// // // //     // ---- Media ----
// // // //     blocks.add("media-image", {
// // // //         label: "Image",
// // // //         category: "Media",
// // // //         content: { type: "image", activeOnRender: 1 },
// // // //     });
// // // //     blocks.add("media-video", {
// // // //         label: "Video (YouTube)",
// // // //         category: "Media",
// // // //         content: { type: "yt-embed" },
// // // //     });
// // // //     blocks.add("media-table", {
// // // //         label: "Table",
// // // //         category: "Media",
// // // //         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
// // // //     });

// // // //     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
// // // //     const iconLine = (src, alt, size) =>
// // // //         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

// // // //     blocks.add("icon-arrow", {
// // // //         label: "Arrow + text",
// // // //         category: "Icons",
// // // //         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
// // // //     });
// // // //     if (withTickIcon) {
// // // //         blocks.add("icon-tick", {
// // // //             label: "Tick + text",
// // // //             category: "Icons",
// // // //             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
// // // //         });
// // // //     }
// // // // };

// // // // /* ------------------------------------------------------------------ */
// // // // /* Component                                                            */
// // // // /* ------------------------------------------------------------------ */
// // // // const GrapesEditorComponent = ({
// // // //     pageData = "",
// // // //     setPageData,
// // // //     withTickIcon = false,
// // // //     onEditorError,
// // // // }) => {
// // // //     const mountRef = useRef(null);
// // // //     const containerRef = useRef(null);
// // // //     const editorRef = useRef(null);
// // // //     const readyRef = useRef(false);
// // // //     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
// // // //     const pageDataRef = useRef(pageData);
// // // //     const setPageDataRef = useRef(setPageData);
// // // //     const onEditorErrorRef = useRef(onEditorError);
// // // //     const [shouldMountEditor, setShouldMountEditor] = useState(false);
// // // //     const [deviceHint, setDeviceHint] = useState(DEVICE_HINTS.desktop);

// // // //     pageDataRef.current = pageData;
// // // //     setPageDataRef.current = setPageData;
// // // //     onEditorErrorRef.current = onEditorError;

// // // //     // Mount only while the containing Bootstrap modal is open (same rule as the
// // // //     // CKEditor component), so Add/Edit modals never run two editors at once.
// // // //     useLayoutEffect(() => {
// // // //         const host = mountRef.current;

// // // //         if (!host) {
// // // //             return undefined;
// // // //         }

// // // //         const modal = host.closest(".modal");

// // // //         if (!modal) {
// // // //             setShouldMountEditor(true);
// // // //             return undefined;
// // // //         }

// // // //         const syncModalVisibility = () => {
// // // //             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
// // // //             setShouldMountEditor(isVisible);
// // // //         };

// // // //         syncModalVisibility();

// // // //         const observer = new MutationObserver(syncModalVisibility);
// // // //         observer.observe(modal, {
// // // //             attributes: true,
// // // //             attributeFilter: ["class", "style", "aria-hidden"],
// // // //         });

// // // //         return () => observer.disconnect();
// // // //     }, []);

// // // //     // Create / destroy the GrapesJS editor.
// // // //     useEffect(() => {
// // // //         if (!shouldMountEditor || !containerRef.current) {
// // // //             return undefined;
// // // //         }

// // // //         let editor = null;
// // // //         let changeTimer = null;
// // // //         let readyTimer = null;
// // // //         let resizeObserver = null;
// // // //         const altBySrc = new Map();
// // // //         const pendingAlt = new WeakSet();

// // // //         const initialHtml = prepareLoadedHtml(
// // // //             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
// // // //         );
// // // //         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
// // // //         lastEmittedRef.current = initialRaw;
// // // //         readyRef.current = false;

// // // //         const emit = () => {
// // // //             if (!editor || !readyRef.current) {
// // // //                 return;
// // // //             }

// // // //             try {
// // // //                 const output = buildOutput(editor);

// // // //                 if (output === lastEmittedRef.current) {
// // // //                     return;
// // // //                 }

// // // //                 lastEmittedRef.current = output;

// // // //                 if (typeof setPageDataRef.current === "function") {
// // // //                     setPageDataRef.current(output);
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("GrapesJS output error:", error);
// // // //                 if (typeof onEditorErrorRef.current === "function") {
// // // //                     onEditorErrorRef.current(error);
// // // //                 }
// // // //             }
// // // //         };

// // // //         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
// // // //         // value typed in a Settings field) so Save Changes never reads old content.
// // // //         const commitPending = () => {
// // // //             if (!editor || !readyRef.current) {
// // // //                 return;
// // // //             }

// // // //             try {
// // // //                 const active = document.activeElement;
// // // //                 if (
// // // //                     active &&
// // // //                     active.tagName !== "IFRAME" &&
// // // //                     containerRef.current?.contains(active) &&
// // // //                     typeof active.blur === "function"
// // // //                 ) {
// // // //                     active.blur(); // fires the field's change event
// // // //                 }
// // // //             } catch {
// // // //                 /* ignore */
// // // //             }

// // // //             try {
// // // //                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
// // // //                 if (view && typeof view.disableEditing === "function") {
// // // //                     view.disableEditing();
// // // //                 }
// // // //             } catch {
// // // //                 /* ignore */
// // // //             }

// // // //             clearTimeout(changeTimer);
// // // //             changeTimer = null;
// // // //             emit();
// // // //             setTimeout(emit, 40);
// // // //         };

// // // //         const onOutsidePointerDown = (event) => {
// // // //             const host = containerRef.current;

// // // //             if (host && !host.contains(event.target)) {
// // // //                 commitPending();
// // // //             }
// // // //         };

// // // //         // Update the YouTube box while typing/pasting, not only after leaving the field.
// // // //         const onSettingsInput = (event) => {
// // // //             const target = event.target;

// // // //             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
// // // //                 return;
// // // //             }

// // // //             const selected = editor?.getSelected?.();

// // // //             if (selected?.is?.("yt-embed")) {
// // // //                 selected.set("ytUrl", target.value);
// // // //             }
// // // //         };

// // // //         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
// // // //         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
// // // //         let mediaObserver = null;
// // // //         let syncMedia = () => {};

// // // //         let scrollFrame = 0;
// // // //         const refreshPositions = () => {
// // // //             cancelAnimationFrame(scrollFrame);
// // // //             scrollFrame = requestAnimationFrame(() => {
// // // //                 try {
// // // //                     editor?.refresh?.();
// // // //                     editor?.RichTextEditor?.updatePosition?.();
// // // //                 } catch {
// // // //                     /* editor may be gone */
// // // //                 }
// // // //             });
// // // //         };
// // // //         window.addEventListener("scroll", refreshPositions, true);
// // // //         window.addEventListener("resize", refreshPositions);

// // // //         const hostNode = containerRef.current;
// // // //         document.addEventListener("pointerdown", onOutsidePointerDown, true);
// // // //         hostNode.addEventListener("input", onSettingsInput);

// // // //         // Alt text is REQUIRED for every real image (upload, URL or asset pick) - without a popup.
// // // //         // The image is selected, the Settings (gear) panel opens on its "Alt text (required)" field,
// // // //         // and saving is blocked until it is filled in (utils/imageAltGuard.js).
// // // //         const updateAltState = (input) => {
// // // //             const missing = !String(input.value || "").trim();
// // // //             input.classList.toggle("hc-alt-missing", missing);
// // // //             const row = input.closest(".gjs-trt-trait");
// // // //             if (!row) {
// // // //                 return;
// // // //             }
// // // //             let message = row.querySelector(".hc-alt-msg");
// // // //             if (missing && !message) {
// // // //                 message = document.createElement("div");
// // // //                 message.className = "hc-alt-msg";
// // // //                 message.textContent = "Required: describe the image for SEO and accessibility.";
// // // //                 row.appendChild(message);
// // // //             } else if (!missing && message) {
// // // //                 message.remove();
// // // //             }
// // // //         };

// // // //         const decorateAltField = (focus = false) => {
// // // //             requestAnimationFrame(() => {
// // // //                 hostNode.querySelectorAll(".gjs-trt-trait").forEach((row) => {
// // // //                     const label = row.querySelector(".gjs-label");
// // // //                     const input = row.querySelector("input");

// // // //                     if (!label || !input || !/^alt/i.test(String(label.textContent || "").trim())) {
// // // //                         return;
// // // //                     }

// // // //                     label.textContent = "Alt text (required)";
// // // //                     input.placeholder = "Describe the image";
// // // //                     input.required = true;
// // // //                     updateAltState(input);

// // // //                     if (focus) {
// // // //                         input.focus();
// // // //                     }
// // // //                 });
// // // //             });
// // // //         };

// // // //         const onAltInput = (event) => {
// // // //             const target = event.target;
// // // //             const label = target?.closest?.(".gjs-trt-trait")?.querySelector?.(".gjs-label");

// // // //             if (target?.tagName === "INPUT" && /^alt/i.test(String(label?.textContent || "").trim())) {
// // // //                 updateAltState(target);
// // // //             }
// // // //         };

// // // //         const ensureAlt = (component) => {
// // // //             if (!readyRef.current) {
// // // //                 return;
// // // //             }

// // // //             const src = String(component.get("src") || "").trim();

// // // //             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
// // // //             // real image yet. Only real URLs need alt text.
// // // //             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
// // // //                 return;
// // // //             }

// // // //             if (String(component.getAttributes()?.alt || "").trim()) {
// // // //                 return;
// // // //             }

// // // //             setTimeout(() => {
// // // //                 try {
// // // //                     editor.select(component);
// // // //                     editor.Panels.getButton("views", "open-tm")?.set("active", true);
// // // //                 } catch {
// // // //                     /* ignore */
// // // //                 }

// // // //                 decorateAltField(true);
// // // //             }, 0);
// // // //         };

// // // //         hostNode.addEventListener("input", onAltInput);

// // // //         try {
// // // //             editor = grapesjs.init({
// // // //                 container: containerRef.current,
// // // //                 height: "700px",
// // // //                 width: "auto",
// // // //                 fromElement: false,
// // // //                 storageManager: false,
// // // //                 components: initialHtml,
// // // //                 protectedCss: CANVAS_CSS,
// // // //                 canvas: { styles: [CANVAS_FONTS_URL] },
// // // //                 selectorManager: {
// // // //                     // Pick a state in the style panel (Classes > State), then change styles.
// // // //                     states: [
// // // //                         { name: "hover", label: "Hover (mouse over)" },
// // // //                         { name: "active", label: "Click (while pressed)" },
// // // //                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
// // // //                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
// // // //                     ],
// // // //                 },
// // // //                 deviceManager: {
// // // //                     devices: [
// // // //                         { id: "desktop", name: "Desktop", width: "" },
// // // //                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
// // // //                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
// // // //                     ],
// // // //                 },
// // // //                 styleManager: {
// // // //                     sectors: [
// // // //                         {
// // // //                             name: "Text - size, weight, line height, alignment (per device)",
// // // //                             open: true,
// // // //                             properties: [
// // // //                                 "font-size",
// // // //                                 "font-weight",
// // // //                                 "color",
// // // //                                 "text-align",
// // // //                                 "line-height",
// // // //                                 "letter-spacing",
// // // //                                 { extend: "font-family", options: FONT_OPTIONS },
// // // //                             ],
// // // //                         },
// // // //                         { name: "Spacing - padding / margin (per device)", open: true, properties: ["padding", "margin"] },
// // // //                         {
// // // //                             name: "Layout - columns, stacking, alignment (per device)",
// // // //                             open: false,
// // // //                             properties: [
// // // //                                 "display",
// // // //                                 "flex-direction",
// // // //                                 "flex-wrap",
// // // //                                 "justify-content",
// // // //                                 "align-items",
// // // //                                 "align-content",
// // // //                                 GAP_PROPERTY,
// // // //                                 "order",
// // // //                                 "flex",
// // // //                                 "align-self",
// // // //                             ],
// // // //                         },
// // // //                         {
// // // //                             name: "Size (per device)",
// // // //                             open: false,
// // // //                             properties: ["width", "max-width", "height", OBJECT_FIT_PROPERTY],
// // // //                         },
// // // //                         {
// // // //                             name: "Background and border",
// // // //                             open: false,
// // // //                             properties: ["background-color", "border-radius", "border"],
// // // //                         },
// // // //                     ],
// // // //                 },
// // // //                 assetManager: {
// // // //                     disableUpload: false,
// // // //                     uploadFile: async (event) => {
// // // //                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

// // // //                         for (const file of Array.from(files || [])) {
// // // //                             try {
// // // //                                 const { src, alt } = await uploadImageFile(file);
// // // //                                 altBySrc.set(src, alt);
// // // //                                 editor.AssetManager.add({ type: "image", src, name: file.name });
// // // //                             } catch (error) {
// // // //                                 console.error("[GrapesJS Upload] Upload failed:", error);
// // // //                                 if (typeof onEditorErrorRef.current === "function") {
// // // //                                     onEditorErrorRef.current(error);
// // // //                                 }
// // // //                             }
// // // //                         }
// // // //                     },
// // // //                 },
// // // //             });

// // // //             // The preview area is narrower than the real tablet / desktop breakpoints, so the
// // // //             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
// // // //             // Decide it by the SELECTED device instead:
// // // //             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
// // // //             syncMedia = () => {
// // // //                 try {
// // // //                     const doc = editor.Canvas.getDocument?.();
// // // //                     if (!doc) {
// // // //                         return;
// // // //                     }

// // // //                     const device = editor.Devices.get(editor.getDevice());
// // // //                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

// // // //                     doc.querySelectorAll("style").forEach((styleTag) => {
// // // //                         const match = (styleTag.textContent || "").match(
// // // //                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
// // // //                         );

// // // //                         if (!match) {
// // // //                             return;
// // // //                         }

// // // //                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

// // // //                         if (active) {
// // // //                             styleTag.removeAttribute("media");
// // // //                         } else {
// // // //                             styleTag.setAttribute("media", "not all");
// // // //                         }
// // // //                     });
// // // //                 } catch {
// // // //                     /* editor may be gone */
// // // //                 }
// // // //             };
// // // //             editor.on("change:device", () => {
// // // //                 requestAnimationFrame(() => syncMedia());

// // // //                 try {
// // // //                     const id = String(editor.getDevice() || "desktop").toLowerCase();
// // // //                     setDeviceHint(DEVICE_HINTS[id] || DEVICE_HINTS.desktop);
// // // //                 } catch {
// // // //                     /* hint only */
// // // //                 }
// // // //             });

// // // //             registerCustomTypes(editor);
// // // //             registerBlocks(editor, withTickIcon);
// // // //             registerRteActions(editor, withTickIcon);

// // // //             // "Show on devices" (Desktop / Tablet / Mobile) checkboxes for every element and image.
// // // //             registerDeviceVisibility(editor);

// // // //             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
// // // //             editor.on("component:selected", (component) => {
// // // //                 // A click on bold / link text inside a heading selects the heading itself,
// // // //                 // so Text align, size, colour... apply to the whole heading.
// // // //                 if (component && !editor.getEditing?.()) {
// // // //                     let parent = component.parent?.();

// // // //                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
// // // //                         parent = parent.parent?.();
// // // //                     }

// // // //                     if (parent) {
// // // //                         editor.select(parent);
// // // //                         return;
// // // //                     }
// // // //                 }

// // // //                 if (component?.is?.("yt-embed")) {
// // // //                     try {
// // // //                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
// // // //                     } catch {
// // // //                         /* ignore */
// // // //                     }
// // // //                 }
// // // //             });

// // // //             editor.on("component:styleUpdate", (component, property) => {
// // // //                 if (!property || property === "text-align") {
// // // //                     clearInnerAlign(component);
// // // //                 }
// // // //             });

// // // //             // Selecting an image shows its Settings field as "Alt text (required)".
// // // //             editor.on("component:selected", (component) => {
// // // //                 if (component?.is?.("image")) {
// // // //                     decorateAltField();
// // // //                 }
// // // //             });

// // // //             editor.on("component:update:src", (component) => {
// // // //                 if (component?.is?.("image")) {
// // // //                     ensureAlt(component);
// // // //                 }
// // // //             });
// // // //             editor.on("component:add", (component) => {
// // // //                 if (component?.is?.("image")) {
// // // //                     ensureAlt(component);
// // // //                 }
// // // //             });

// // // //             editor.on("change:changesCount", () => {
// // // //                 if (!readyRef.current) {
// // // //                     return;
// // // //                 }
// // // //                 clearTimeout(changeTimer);
// // // //                 changeTimer = setTimeout(emit, 300);
// // // //             });

// // // //             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

// // // //             editor.on("load", () => {
// // // //                 // Show the global Button Style on the Primary / Secondary Button blocks.
// // // //                 // Preview only: this style tag lives inside the canvas and is never part of the saved content.
// // // //                 (async () => {
// // // //                     try {
// // // //                         const res = await api.get("/site-settings");
// // // //                         const doc = editor.Canvas.getDocument?.();
// // // //                         if (!doc?.head) {
// // // //                             return;
// // // //                         }
// // // //                         let tag = doc.getElementById("hc-global-buttons");
// // // //                         if (!tag) {
// // // //                             tag = doc.createElement("style");
// // // //                             tag.id = "hc-global-buttons";
// // // //                             doc.head.appendChild(tag);
// // // //                         }
// // // //                         tag.textContent = buildButtonCss(res?.data?.button_style);

// // // //                         // Global Font Sizes (Desktop / Mobile): preview only, like the button style above.
// // // //                         // The mobile part is its own tag that starts with @media, so syncMedia() switches it with the Desktop / Tablet / Mobile view.
// // // //                         const typo = buildTypographyCss(res?.data?.typography_scale, { important: false, split: true });
// // // //                         [["hc-global-type", typo.base], ["hc-global-type-mobile", typo.mobile]].forEach(([id, css]) => {
// // // //                             let typeTag = doc.getElementById(id);
// // // //                             if (!typeTag) {
// // // //                                 typeTag = doc.createElement("style");
// // // //                                 typeTag.id = id;
// // // //                                 doc.head.appendChild(typeTag);
// // // //                             }
// // // //                             typeTag.textContent = css;
// // // //                         });
// // // //                         syncMedia();
// // // //                     } catch {
// // // //                         /* preview only - ignore */
// // // //                     }
// // // //                 })();

// // // //                 // Open the Blocks panel by default so drag & drop is visible at once.
// // // //                 try {
// // // //                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
// // // //                 } catch {
// // // //                     /* default panel layout differs - ignore */
// // // //                 }

// // // //                 syncMedia();

// // // //                 try {
// // // //                     const canvasDoc = editor.Canvas.getDocument?.();
// // // //                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
// // // //                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
// // // //                         mediaObserver.observe(canvasDoc.documentElement, {
// // // //                             childList: true,
// // // //                             subtree: true,
// // // //                             characterData: true,
// // // //                         });
// // // //                     }
// // // //                 } catch {
// // // //                     /* ignore */
// // // //                 }

// // // //                 clearTimeout(readyTimer);
// // // //                 readyTimer = setTimeout(() => {
// // // //                     readyRef.current = true;
// // // //                 }, 400);
// // // //             });

// // // //             editorRef.current = editor;

// // // //             // Re-measure the canvas when the tab pane / modal becomes visible.
// // // //             if (typeof ResizeObserver !== "undefined") {
// // // //                 resizeObserver = new ResizeObserver(() => {
// // // //                     try {
// // // //                         editor.refresh();
// // // //                     } catch {
// // // //                         /* editor may already be destroyed */
// // // //                     }
// // // //                 });
// // // //                 resizeObserver.observe(containerRef.current);
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("GrapesJS error:", error);
// // // //             if (typeof onEditorErrorRef.current === "function") {
// // // //                 onEditorErrorRef.current(error);
// // // //             }
// // // //         }

// // // //         return () => {
// // // //             clearTimeout(readyTimer);

// // // //             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
// // // //             hostNode?.removeEventListener("input", onSettingsInput);
// // // //             hostNode?.removeEventListener("input", onAltInput);
// // // //             window.removeEventListener("scroll", refreshPositions, true);
// // // //             window.removeEventListener("resize", refreshPositions);
// // // //             mediaObserver?.disconnect();
// // // //             cancelAnimationFrame(scrollFrame);

// // // //             // Commit the last edit so nothing is lost when the modal closes.
// // // //             commitPending();

// // // //             resizeObserver?.disconnect();
// // // //             readyRef.current = false;
// // // //             editorRef.current = null;

// // // //             try {
// // // //                 editor?.destroy();
// // // //             } catch {
// // // //                 /* ignore */
// // // //             }
// // // //         };
// // // //         // withTickIcon only decides which blocks exist; it never changes at runtime.
// // // //         // eslint-disable-next-line react-hooks/exhaustive-deps
// // // //     }, [shouldMountEditor]);

// // // //     // Parent replaced the value from outside (e.g. another city was opened).
// // // //     useEffect(() => {
// // // //         const editor = editorRef.current;
// // // //         const incoming = typeof pageData === "string" ? pageData : "";

// // // //         if (!editor || incoming === lastEmittedRef.current) {
// // // //             return;
// // // //         }

// // // //         lastEmittedRef.current = incoming;
// // // //         readyRef.current = false;

// // // //         try {
// // // //             editor.Css.clear();
// // // //             editor.setComponents(prepareLoadedHtml(incoming));
// // // //             editor.UndoManager.clear();
// // // //         } catch (error) {
// // // //             console.error("GrapesJS load error:", error);
// // // //         }

// // // //         setTimeout(() => {
// // // //             if (editorRef.current === editor) {
// // // //                 readyRef.current = true;
// // // //             }
// // // //         }, 400);
// // // //     }, [pageData]);

// // // //     return (
// // // //         <div ref={mountRef} className="grapes-editor-component-host">
// // // //             <style>{EDITOR_UI_CSS}</style>
// // // //             {shouldMountEditor && (
// // // //                 <div
// // // //                     style={{
// // // //                         background: "#fff4ec",
// // // //                         border: "1px solid #ff914d",
// // // //                         borderRadius: 6,
// // // //                         padding: "6px 12px",
// // // //                         marginBottom: 6,
// // // //                         fontSize: 13,
// // // //                     }}
// // // //                 >
// // // //                     <b>Style panel is editing:</b> {deviceHint}. Change the device with the Desktop / Tablet / Mobile switch at the top of the editor.
// // // //                 </div>
// // // //             )}
// // // //             {shouldMountEditor && <div ref={containerRef} />}
// // // //         </div>
// // // //     );
// // // // };

// // // // export default GrapesEditorComponent;




// // // "use client";

// // // /**
// // //  * GrapesJS replacement for CKEditorComponent.
// // //  *
// // //  * Same props as CKEditorComponent, so a page can switch editors by changing
// // //  * only its import:
// // //  *   pageData        -> HTML string (value)
// // //  *   setPageData     -> called with the new HTML string on change
// // //  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
// // //  *   onEditorError   -> optional error callback
// // //  *
// // //  * The saved value is still ONE plain HTML string (CSS set in the style manager is
// // //  * inlined into style="" attributes), so the backend, DB columns and the public
// // //  * frontend keep working exactly as before.
// // //  */

// // // import { useEffect, useLayoutEffect, useRef, useState } from "react";
// // // import grapesjs from "grapesjs";
// // // import DOMPurify from "isomorphic-dompurify";
// // // import imageCompression from "browser-image-compression";
// // // import api from "@/utils/api";
// // // import { buildButtonCss } from "@/utils/buttonStyles";
// // // import { buildTypographyCss } from "@/utils/typographyScale";
// // // import { registerDeviceVisibility } from "@/utils/grapesDeviceVisibility";

// // // import "grapesjs/dist/css/grapes.min.css";

// // // const API_BASE_URL =
// // //     (process.env.NODE_ENV === "development"
// // //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// // // /* ------------------------------------------------------------------ */
// // // /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// // // /* ------------------------------------------------------------------ */
// // // const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// // // const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// // // const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// // // const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// // // /* ------------------------------------------------------------------ */
// // // /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// // // /* ------------------------------------------------------------------ */
// // // // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // // // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// // // const FONT_CHOICES = [
// // //     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
// // //     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
// // //     { label: "Roboto", stack: "'Roboto', sans-serif" },
// // //     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
// // //     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
// // //     { label: "Lato", stack: "'Lato', sans-serif" },
// // //     { label: "Playfair Display", stack: "'Playfair Display', serif" },
// // //     { label: "Merriweather", stack: "'Merriweather', serif" },
// // //     { label: "Nunito", stack: "'Nunito', sans-serif" },
// // //     { label: "Raleway", stack: "'Raleway', sans-serif" },
// // // ];
// // // // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// // // const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
// // //     id: stack,
// // //     value: stack,
// // //     label,
// // //     name: label,
// // // }));
// // // const googleFontsUrl = (labels) =>
// // //     `https://fonts.googleapis.com/css2?${labels
// // //         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
// // //         .join("&")}&display=swap`;
// // // const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // // // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // // // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// // // const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // // // Default look of a Quote (blockquote). The website CSS has no blockquote style, so the look is saved
// // // // as inline style - then the Quote looks the same on the website as in the editor.
// // // const QUOTE_STYLE =
// // //     "border-left:4px solid #ff914d;margin:24px 0;padding:12px 20px;background:#fff7f1;color:#444444;font-style:italic;";

// // // // Settings (gear) fields of a Button.
// // // const LINK_TARGET_OPTIONS = [
// // //     { id: "_self", label: "Current window" },
// // //     { id: "_blank", label: "New window (new tab)" },
// // // ].map((option) => ({ ...option, value: option.id, name: option.label }));
// // // const BUTTON_ALIGN_OPTIONS = [
// // //     { id: "", label: "Choose..." },
// // //     { id: "left", label: "Left" },
// // //     { id: "center", label: "Center" },
// // //     { id: "right", label: "Right" },
// // // ].map((option) => ({ ...option, value: option.id, name: option.label }));

// // // // The hc-btn / hc-btn-primary / hc-btn-secondary classes are marked "private", so the Style panel
// // // // writes the changes (font size, colours, padding, alignment...) to THIS button only, and not to the
// // // // shared class rule that every button uses.
// // // const privatizeButtonSelectors = (component) => {
// // //     try {
// // //         component?.getSelectors?.()?.forEach?.((selector) => {
// // //             if (/^hc-btn/.test(String(selector.get?.("name") || ""))) {
// // //                 selector.set("private", true);
// // //             }
// // //         });
// // //     } catch {
// // //         /* ignore */
// // //     }
// // // };

// // // // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// // // const stateBase = (selector) => {
// // //     if (!selector || selector.includes(",") || selector.includes("::")) {
// // //         return "";
// // //     }
// // //     const base = selector.replace(
// // //         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
// // //         ""
// // //     );
// // //     return base !== selector ? base : "";
// // // };


// // // // ---- Responsive Style Manager (Task 19 / 20) ----------------------------------------------
// // // // Every property below is stored for the device selected at the top of the editor:
// // // // Desktop = base style (all screens), Tablet = up to 992px, Mobile = up to 767px.
// // // const GAP_PROPERTY = {
// // //     property: "gap",
// // //     label: "Gap (space between items)",
// // //     type: "number",
// // //     units: ["px", "rem", "%"],
// // //     default: "0",
// // //     min: 0,
// // //     requires: { display: ["flex", "grid"] },
// // // };
// // // const OBJECT_FIT_OPTIONS = [
// // //     { id: "fill", label: "Stretch" },
// // //     { id: "cover", label: "Cover (crop to fill)" },
// // //     { id: "contain", label: "Contain (whole image)" },
// // //     { id: "none", label: "Original size" },
// // // ].map((option) => ({ ...option, value: option.id, name: option.label }));
// // // const OBJECT_FIT_PROPERTY = {
// // //     property: "object-fit",
// // //     label: "Image fit",
// // //     type: "select",
// // //     default: "fill",
// // //     options: OBJECT_FIT_OPTIONS,
// // // };
// // // const DEVICE_HINTS = {
// // //     desktop: "Desktop - base styles, apply to every screen unless Tablet / Mobile is set",
// // //     tablet: "Tablet - only screens up to 992px wide",
// // //     mobile: "Mobile - only screens up to 767px wide",
// // // };

// // // /* ------------------------------------------------------------------ */
// // // /* Helpers                                                              */
// // // /* ------------------------------------------------------------------ */
// // // const CANVAS_CSS = `
// // // * { box-sizing: border-box; }
// // // body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// // // img { max-width: 100% !important; height: auto !important; }
// // // figure, figure.image, picture, .image, .image_resized { max-width: 100% !important; }
// // // a.hc-btn { text-decoration: none; }
// // // table { border-collapse: collapse; width: 100%; }
// // // td, th { border: 1px solid #dcdcdc; padding: 8px; }
// // // blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// // // iframe { max-width: 100%; }
// // // p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// // // td, th { min-width: 60px; }
// // // [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// // // [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// // // [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// // // [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// // // [data-hc="yt"] iframe { pointer-events: none; }
// // // [data-hc="yt"] iframe:not([src]) { display: none; }
// // // img[src]:not([src^="data:"]):not([alt]), img[src]:not([src^="data:"])[alt=""] { outline: 3px solid #dc3545 !important; outline-offset: 2px; }
// // // `;

// // // /* Bigger, easier right-hand panel (admin editor only, never saved). */
// // // const EDITOR_UI_CSS = `
// // // .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// // // .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// // // .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// // // .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// // // .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// // // .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// // // .grapes-editor-component-host .gjs-sm-sector-title,
// // // .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// // // .grapes-editor-component-host .gjs-sm-label,
// // // .grapes-editor-component-host .gjs-label,
// // // .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// // // .grapes-editor-component-host input.hc-alt-missing { border: 2px solid #dc3545 !important; }
// // // .grapes-editor-component-host .hc-alt-msg { color: #ff8a8a; font-size: 12px; margin-top: 4px; width: 100%; }
// // // .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// // // .grapes-editor-component-host .gjs-field input,
// // // .grapes-editor-component-host .gjs-field select,
// // // .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// // // .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// // // .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // // .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // // .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// // // .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// // // .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// // // .grapes-editor-component-host .gjs-trt-trait input[type="checkbox"] { -webkit-appearance: checkbox !important; appearance: auto !important; width: 16px !important; height: 16px !important; min-height: 0 !important; margin: 0 !important; opacity: 1 !important; position: static !important; background: #fff !important; accent-color: #ff914d; cursor: pointer; }
// // // .grapes-editor-component-host .gjs-trt-trait label { color: inherit; }
// // // `;

// // // // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // // // image. Repair them on load; they are saved in the fixed form on the next edit.
// // // const repairSvgDataUris = (html) =>
// // //     typeof html === "string"
// // //         ? html.replace(
// // //               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
// // //               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
// // //           )
// // //         : html;

// // // // The editor stores typography as !important so it beats the website CSS. While editing,
// // // // show the plain values (the !important flags are added again on save).
// // // // Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// // // // Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// // // // heading that is not block level). Move it onto the heading itself so that the button works.
// // // const normalizeLoadedHeadings = (html) => {
// // //     if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
// // //         return html;
// // //     }

// // //     const doc = new DOMParser().parseFromString(html, "text/html");

// // //     doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
// // //         const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
// // //         if (attrAlign && !heading.style.textAlign) {
// // //             heading.style.textAlign = attrAlign;
// // //         }
// // //         heading.removeAttribute("align");

// // //         // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
// // //         heading.querySelectorAll("[style]").forEach((child) => {
// // //             const childAlign = child.style.textAlign;
// // //             if (childAlign) {
// // //                 if (!heading.style.textAlign) heading.style.textAlign = childAlign;
// // //                 child.style.removeProperty("text-align");
// // //                 if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
// // //             }
// // //         });

// // //         // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
// // //         const display = heading.style.display;
// // //         if (display && /^inline/.test(display)) heading.style.display = "block";
// // //         if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
// // //             heading.style.removeProperty("width");
// // //         }
// // //     });

// // //     return doc.body.innerHTML;
// // // };

// // // const prepareLoadedHtml = (html) =>
// // //     typeof html === "string"
// // //         ? normalizeLoadedHeadings(
// // //               repairSvgDataUris(html)
// // //                   .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
// // //                   .replace(/\s*!important\b/gi, "")
// // //           )
// // //         : html;

// // // // After the Text align button is used, remove any alignment left on the elements inside the
// // // // heading / paragraph, so that the choice always wins.
// // // const clearInnerAlign = (component) => {
// // //     try {
// // //         const tag = String(component?.get?.("tagName") || "");
// // //         if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
// // //         if (!component.getStyle?.()?.["text-align"]) return;

// // //         component.find("*").forEach((child) => {
// // //             if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
// // //             const attrs = child.getAttributes?.() || {};
// // //             if (/text-align/i.test(attrs.style || "")) {
// // //                 child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
// // //             }
// // //         });

// // //         const display = component.getStyle?.()?.display;
// // //         if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
// // //             component.addStyle({ display: "block" });
// // //         }
// // //     } catch {
// // //         /* ignore */
// // //     }
// // // };

// // // const sanitizeHtml = (inputHtml) =>
// // //     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
// // //         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
// // //         ADD_ATTR: [
// // //             "allow",
// // //             "allowfullscreen",
// // //             "aria-label",
// // //             "aria-labelledby",
// // //             "class",
// // //             "frameborder",
// // //             "id",
// // //             "loading",
// // //             "name",
// // //             "referrerpolicy",
// // //             "rel",
// // //             "role",
// // //             "scrolling",
// // //             "style",
// // //             "target",
// // //             "title",
// // //         ],
// // //         FORBID_TAGS: ["script"],
// // //         FORBID_ATTR: ["srcdoc"],
// // //     });

// // // const forceHttpsHtml = (html) => {
// // //     if (typeof html !== "string") {
// // //         return "";
// // //     }

// // //     return html.replace(
// // //         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
// // //         "https://$1"
// // //     );
// // // };

// // // const normalizeMediaUrl = (url = "") => {
// // //     if (typeof url !== "string" || !url.trim()) {
// // //         return "";
// // //     }

// // //     const clean = url.trim().replace(/\\/g, "/");

// // //     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
// // //         return clean;
// // //     }

// // //     if (clean.startsWith("http://")) {
// // //         return clean.replace(/^http:\/\//i, "https://");
// // //     }

// // //     if (/^https?:\/\//i.test(clean)) {
// // //         return clean;
// // //     }

// // //     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// // // };

// // // const getUploadFilename = (file) => {
// // //     const originalName = String(file?.name || "upload");
// // //     const mimeType = String(file?.type || "").toLowerCase();

// // //     if (mimeType === "image/webp") {
// // //         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
// // //         return `${withoutExtension || "upload"}.webp`;
// // //     }

// // //     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// // // };

// // // /**
// // //  * Upload flow: WebP compression -> POST /cms-parent-child/upload-image -> returns the final image URL.
// // //  * There is NO alt-text popup: alt text is typed in the image's Settings (gear) panel, where it is
// // //  * required, and saving is blocked while it is empty (utils/imageAltGuard.js). The upload API still wants
// // //  * some text for the media library, so it gets a name made from the file name.
// // //  */
// // // const uploadImageFile = async (file) => {
// // //     const altText = String(file?.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";

// // //     let uploadFile = file;

// // //     try {
// // //         uploadFile = await imageCompression(file, {
// // //             maxSizeMB: 1,
// // //             maxWidthOrHeight: 1024,
// // //             useWebWorker: false,
// // //             fileType: "image/webp",
// // //         });
// // //     } catch (compressionError) {
// // //         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
// // //     }

// // //     const formData = new FormData();
// // //     formData.append("image", uploadFile, getUploadFilename(uploadFile));
// // //     formData.append("alt_text", altText);

// // //     const response = await api.post("/cms-parent-child/upload-image", formData);
// // //     const responseData = response?.data || {};
// // //     const finalUrl = responseData.url || responseData.data?.url || "";

// // //     if (!finalUrl) {
// // //         throw new Error("Image URL is missing from the upload response.");
// // //     }

// // //     return { src: normalizeMediaUrl(finalUrl), alt: "" };
// // // };

// // // /**
// // //  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
// // //  * stores a single HTML string, so copy every simple rule onto its elements as an
// // //  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
// // //  * are kept in one trailing <style> block.
// // //  */
// // // const inlineCss = (html, css) => {
// // //     if (!css || !css.trim()) {
// // //         return html;
// // //     }

// // //     const doc = new DOMParser().parseFromString(html, "text/html");
// // //     const styleEl = document.createElement("style");
// // //     styleEl.media = "not all"; // never affects the admin page itself
// // //     styleEl.textContent = css;
// // //     document.head.appendChild(styleEl);

// // //     const declarations = (style, forceImportant) =>
// // //         Array.from(style)
// // //             .filter((prop) => style.getPropertyValue(prop) !== "initial")
// // //             .map((prop) => {
// // //                 const important = forceImportant || style.getPropertyPriority(prop);
// // //                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
// // //             })
// // //             .join("; ");

// // //     const baseRules = []; // desktop styles that tablet / mobile must be able to override
// // //     const otherRules = []; // :hover etc.
// // //     const mediaRules = []; // tablet / mobile

// // //     try {
// // //         const rules = Array.from(styleEl.sheet?.cssRules || []);

// // //         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
// // //         //    so every property that a media rule changes must NOT stay inline on the
// // //         //    element. Remember which ones, and make the media rules !important.
// // //         const overriddenProps = new Map(); // selector -> Set(property)

// // //         rules.forEach((rule) => {
// // //             if (rule.type !== 4) {
// // //                 return;
// // //             }

// // //             const inner = Array.from(rule.cssRules || [])
// // //                 .filter((innerRule) => innerRule.type === 1)
// // //                 .map((innerRule) => {
// // //                     const selector = innerRule.selectorText || "";
// // //                     const known = overriddenProps.get(selector) || new Set();
// // //                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
// // //                     overriddenProps.set(selector, known);
// // //                     return `${selector} { ${declarations(innerRule.style, true)} }`;
// // //                 });

// // //             if (inner.length) {
// // //                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
// // //             } else {
// // //                 mediaRules.push(rule.cssText);
// // //             }
// // //         });

// // //         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
// // //         //     style="" always beats a stylesheet rule, so every property that a state rule
// // //         //     changes must NOT stay inline on the element.
// // //         rules.forEach((rule) => {
// // //             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

// // //             if (!base) {
// // //                 return;
// // //             }

// // //             const known = overriddenProps.get(base) || new Set();
// // //             Array.from(rule.style).forEach((prop) => known.add(prop));
// // //             overriddenProps.set(base, known);
// // //         });

// // //         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
// // //         rules.forEach((rule) => {
// // //             if (rule.type === 4) {
// // //                 return;
// // //             }

// // //             const selector = rule.type === 1 ? rule.selectorText || "" : "";

// // //             if (rule.type !== 1 || !selector || selector.includes(":")) {
// // //                 otherRules.push(
// // //                     stateBase(selector)
// // //                         ? `${selector} { ${declarations(rule.style, true)} }`
// // //                         : rule.cssText
// // //                 );
// // //                 return;
// // //             }

// // //             let targets = [];
// // //             try {
// // //                 targets = Array.from(doc.body.querySelectorAll(selector));
// // //             } catch {
// // //                 otherRules.push(rule.cssText);
// // //                 return;
// // //             }

// // //             const overridden = overriddenProps.get(selector);
// // //             const inlineParts = [];
// // //             const baseParts = [];

// // //             if (!overridden) {
// // //                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
// // //                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
// // //             } else {
// // //                 Array.from(rule.style)
// // //                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
// // //                     .forEach((prop) => {
// // //                         const value = rule.style.getPropertyValue(prop);

// // //                         if (overridden.has(prop)) {
// // //                             baseParts.push(`${prop}: ${value} !important`);
// // //                         } else {
// // //                             inlineParts.push(
// // //                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
// // //                             );
// // //                         }
// // //                     });
// // //             }

// // //             if (baseParts.length && targets.length) {
// // //                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
// // //             }

// // //             if (inlineParts.length) {
// // //                 targets.forEach((el) => {
// // //                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
// // //                     const added = inlineParts.join("; ");
// // //                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
// // //                 });
// // //             }
// // //         });
// // //     } finally {
// // //         styleEl.remove();
// // //     }

// // //     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
// // //     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
// // //     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
// // //     return `${doc.body.innerHTML}${style}`;
// // // };

// // // const YT_ALLOW =
// // //     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// // // /**
// // //  * Makes the saved HTML look on the website the way it looks in the editor:
// // //  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
// // //  * - arrow / tick icons: fixed size, inline, and never loose at the root level
// // //  *   (loose images get centered / stacked by the page wrapper)
// // //  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
// // //  */
// // // const normalizeHtml = (html) => {
// // //     if (!html || typeof DOMParser === "undefined") {
// // //         return html;
// // //     }

// // //     const doc = new DOMParser().parseFromString(html, "text/html");
// // //     const body = doc.body;

// // //     body.querySelectorAll("table").forEach((table) => {
// // //         if (!table.style.display) table.style.display = "table";
// // //         if (!table.style.width) table.style.width = "100%";
// // //         table.style.whiteSpace = "normal";

// // //         const parent = table.parentElement;
// // //         const alreadyWrapped =
// // //             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

// // //         if (!alreadyWrapped) {
// // //             const wrapper = doc.createElement("div");
// // //             wrapper.setAttribute("data-hc", "table");
// // //             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
// // //             table.replaceWith(wrapper);
// // //             wrapper.appendChild(table);
// // //         }
// // //     });

// // //     // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
// // //     // on the website. Keep the divider the way it looks in the editor.
// // //     body.querySelectorAll("hr").forEach((hr) => {
// // //         if (!hr.style.opacity) hr.style.opacity = "1";
// // //         if (!hr.style.height) hr.style.height = "0";
// // //     });

// // //     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
// // //         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

// // //         if (!img.style.width) img.style.width = size;
// // //         if (!img.style.height) img.style.height = size;
// // //         img.style.display = "inline-block";
// // //         img.style.verticalAlign = "middle";

// // //         if (img.parentElement === body) {
// // //             const previous = img.previousElementSibling;

// // //             if (previous && previous.getAttribute("data-hc") === "icons") {
// // //                 previous.appendChild(img);
// // //             } else {
// // //                 const line = doc.createElement("p");
// // //                 line.setAttribute("data-hc", "icons");
// // //                 img.replaceWith(line);
// // //                 line.appendChild(img);
// // //             }
// // //         }
// // //     });

// // //     // Quote: the website has no blockquote style, so give every quote its quoted look (left bar, tint,
// // //     // italic). Anything chosen in the editor for the quote is kept.
// // //     body.querySelectorAll("blockquote").forEach((quote) => {
// // //         const hasLook =
// // //             quote.style.borderLeftWidth || quote.style.borderLeftStyle || quote.style.border || quote.style.background || quote.style.backgroundColor;
// // //         if (!hasLook) {
// // //             const own = (quote.getAttribute("style") || "").trim().replace(/;?$/, ";");
// // //             quote.setAttribute("style", `${QUOTE_STYLE}${own === ";" ? "" : own}`);
// // //         }
// // //     });

// // //     // The website CSS forces heading colour/size/weight with !important (and paragraph
// // //     // weight), which silently beats inline styles. Mark typography chosen in the editor
// // //     // as !important too, so what you set in the editor is what the website shows.
// // //     const TYPOGRAPHY = [
// // //         "color",
// // //         "font-size",
// // //         "font-weight",
// // //         "font-family",
// // //         "font-style",
// // //         "line-height",
// // //         "letter-spacing",
// // //         "text-transform",
// // //     ];
// // //     body.querySelectorAll("[style]").forEach((el) => {
// // //         TYPOGRAPHY.forEach((prop) => {
// // //             const value = el.style.getPropertyValue(prop);
// // //             if (value && !el.style.getPropertyPriority(prop)) {
// // //                 el.style.setProperty(prop, value, "important");
// // //             }
// // //         });
// // //     });

// // //     // The global Button Style sets these with !important, so anything chosen for a button in the editor
// // //     // needs !important too - this is what lets the editor set the properties of its own buttons.
// // //     body.querySelectorAll(".hc-btn[style]").forEach((el) => {
// // //         [
// // //             "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
// // //             "background", "background-color", "background-image",
// // //             "border", "border-color", "border-width", "border-style", "border-radius",
// // //             "box-shadow", "text-decoration",
// // //         ].forEach((prop) => {
// // //             const value = el.style.getPropertyValue(prop);
// // //             if (value && !el.style.getPropertyPriority(prop)) {
// // //                 el.style.setProperty(prop, value, "important");
// // //             }
// // //         });
// // //     });

// // //     // A button without a real link must not point to "https://" (the browser blocks that URL).
// // //     body.querySelectorAll("a.hc-btn").forEach((btn) => {
// // //         const href = (btn.getAttribute("href") || "").trim();
// // //         if (!href || /^https?:\/\/$/i.test(href)) {
// // //             btn.removeAttribute("href");
// // //             btn.removeAttribute("target");
// // //             btn.removeAttribute("rel");
// // //         }
// // //     });

// // //     // Open in: current window = no target; new window = _blank with a safe rel.
// // //     body.querySelectorAll("a[target]").forEach((link) => {
// // //         const target = link.getAttribute("target");
// // //         if (!target || target === "_self") {
// // //             link.removeAttribute("target");
// // //         } else if (target === "_blank" && !link.getAttribute("rel")) {
// // //             link.setAttribute("rel", "noopener noreferrer");
// // //         }
// // //     });

// // //     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
// // //         frame.removeAttribute("loading");
// // //         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
// // //         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
// // //     });

// // //     return body.innerHTML;
// // // };

// // // // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // // // so they also show on the website. The tag is removed again when the content is loaded.
// // // const fontImportTag = (html) => {
// // //     const used = FONT_CHOICES.filter(
// // //         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
// // //     ).map((font) => font.label);

// // //     return used.length
// // //         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
// // //         : "";
// // // };

// // // const buildOutput = (editor) => {
// // //     const html = editor.getHtml() || "";
// // //     const css = editor.getCss({ avoidProtected: true }) || "";
// // //     const merged = normalizeHtml(inlineCss(html, css));
// // //     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
// // //     return `${clean}${fontImportTag(clean)}`;
// // // };

// // // const getYoutubeEmbedUrl = (value) => {
// // //     const raw = String(value || "").trim();

// // //     if (!raw) {
// // //         return "";
// // //     }

// // //     if (/^[\w-]{11}$/.test(raw)) {
// // //         return `https://www.youtube.com/embed/${raw}`;
// // //     }

// // //     let url;
// // //     try {
// // //         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
// // //     } catch {
// // //         return "";
// // //     }

// // //     const host = url.hostname.replace(/^(www\.|m\.)/, "");
// // //     let id = "";

// // //     if (host === "youtu.be") {
// // //         id = url.pathname.slice(1).split("/")[0];
// // //     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
// // //         if (url.pathname === "/watch") {
// // //             id = url.searchParams.get("v") || "";
// // //         } else {
// // //             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
// // //             id = match ? match[2] : "";
// // //         }
// // //     }

// // //     if (!/^[\w-]{11}$/.test(id)) {
// // //         return "";
// // //     }

// // //     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
// // //     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// // // };

// // // const registerCustomTypes = (editor) => {
// // //     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
// // //     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
// // //     editor.Components.addType("heading", {
// // //         extend: "text",
// // //         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
// // //     });

// // //     // Quote: edited as one text block, like a heading.
// // //     editor.Components.addType("blockquote", {
// // //         extend: "text",
// // //         isComponent: (el) => el?.tagName === "BLOCKQUOTE",
// // //     });

// // //     // Button (Primary / Secondary block): a link with its own Settings fields - Link URL, Open link in,
// // //     // Button position - and its own style. The global Button Style is only the starting look.
// // //     editor.Components.addType("hc-button", {
// // //         extend: "link",
// // //         isComponent: (el) =>
// // //             el?.tagName === "A" && el.classList?.contains("hc-btn") ? { type: "hc-button" } : false,
// // //         model: {
// // //             defaults: {
// // //                 traits: [
// // //                     {
// // //                         type: "text",
// // //                         name: "href",
// // //                         label: "Link URL",
// // //                         placeholder: "https://example.com or /contact-us",
// // //                     },
// // //                     {
// // //                         type: "select",
// // //                         name: "target",
// // //                         label: "Open link in",
// // //                         options: LINK_TARGET_OPTIONS,
// // //                     },
// // //                     { type: "text", name: "title", label: "Title (tooltip)" },
// // //                     {
// // //                         type: "select",
// // //                         name: "hcBtnAlign",
// // //                         label: "Button position",
// // //                         changeProp: true,
// // //                         options: BUTTON_ALIGN_OPTIONS,
// // //                     },
// // //                 ],
// // //             },
// // //             init() {
// // //                 privatizeButtonSelectors(this);

// // //                 // Left / Center / Right for the device selected at the top of the editor.
// // //                 this.on("change:hcBtnAlign", () => {
// // //                     const value = this.get("hcBtnAlign");
// // //                     if (!value) {
// // //                         return;
// // //                     }
// // //                     try {
// // //                         const id = this.getId();
// // //                         const existing = editor.Css.getIdRule(id)?.getStyle?.() || {};
// // //                         editor.Css.setIdRule(id, {
// // //                             ...existing,
// // //                             display: "block",
// // //                             width: "fit-content",
// // //                             "margin-left": value === "left" ? "0" : "auto",
// // //                             "margin-right": value === "right" ? "0" : "auto",
// // //                         });
// // //                     } catch {
// // //                         /* ignore */
// // //                     }
// // //                     setTimeout(() => this.set("hcBtnAlign", ""), 0);
// // //                 });
// // //             },
// // //         },
// // //     });

// // //     // Table cells become editable text, so you can type straight into them.
// // //     editor.Components.addType("cell", {
// // //         extend: "text",
// // //         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
// // //     });

// // //     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
// // //     editor.Components.addType("yt-embed", {
// // //         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
// // //         model: {
// // //             defaults: {
// // //                 tagName: "div",
// // //                 droppable: false,
// // //                 attributes: { "data-hc": "yt" },
// // //                 style: {
// // //                     position: "relative",
// // //                     width: "100%",
// // //                     "aspect-ratio": "16 / 9",
// // //                     background: "#000000",
// // //                 },
// // //                 traits: [
// // //                     {
// // //                         type: "text",
// // //                         name: "ytUrl",
// // //                         label: "YouTube URL",
// // //                         placeholder: "Paste YouTube link here",
// // //                         changeProp: true,
// // //                     },
// // //                 ],
// // //                 components: [
// // //                     {
// // //                         tagName: "iframe",
// // //                         selectable: false,
// // //                         hoverable: false,
// // //                         attributes: {
// // //                             title: "YouTube video",
// // //                             allowfullscreen: "allowfullscreen",
// // //                             frameborder: "0",
// // //                             referrerpolicy: "strict-origin-when-cross-origin",
// // //                             allow: YT_ALLOW,
// // //                         },
// // //                         style: {
// // //                             position: "absolute",
// // //                             top: "0",
// // //                             left: "0",
// // //                             width: "100%",
// // //                             height: "100%",
// // //                             border: "0",
// // //                         },
// // //                     },
// // //                 ],
// // //             },
// // //             init() {
// // //                 this.on("change:ytUrl", this.syncIframe);

// // //                 const existing = this.getIframe()?.getAttributes?.().src;
// // //                 if (existing && !this.get("ytUrl")) {
// // //                     this.set("ytUrl", existing, { silent: true });
// // //                 }
// // //             },
// // //             getIframe() {
// // //                 return this.components().find((child) => child.get("tagName") === "iframe");
// // //             },
// // //             syncIframe() {
// // //                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
// // //                 const iframe = this.getIframe();

// // //                 if (embedUrl && iframe) {
// // //                     iframe.addAttributes({ src: embedUrl });
// // //                 }
// // //             },
// // //         },
// // //     });
// // // };

// // // const registerRteActions = (editor, withTickIcon) => {
// // //     const rte = editor.RichTextEditor;

// // //     // Remember the last selection made inside the text being edited, because
// // //     // clicking toolbar buttons / dialogs can clear the live selection.
// // //     const state = { doc: null, handler: null, range: null, caret: null };

// // //     const stopTracking = () => {
// // //         if (state.doc && state.handler) {
// // //             state.doc.removeEventListener("selectionchange", state.handler);
// // //         }
// // //         state.doc = null;
// // //         state.handler = null;
// // //         state.range = null;
// // //         state.caret = null;
// // //     };

// // //     editor.on("rte:enable", (view, instance) => {
// // //         stopTracking();

// // //         const doc = instance?.el?.ownerDocument;
// // //         if (!doc) {
// // //             return;
// // //         }

// // //         state.doc = doc;
// // //         state.handler = () => {
// // //             const sel = doc.getSelection();

// // //             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
// // //                 return;
// // //             }

// // //             state.caret = sel.getRangeAt(0).cloneRange();

// // //             if (!sel.isCollapsed) {
// // //                 state.range = state.caret;
// // //             }
// // //         };
// // //         doc.addEventListener("selectionchange", state.handler);
// // //     });

// // //     editor.on("rte:disable", stopTracking);

// // //     const restoreRange = (instance, range) => {
// // //         const sel = instance.el.ownerDocument.getSelection();

// // //         instance.el.focus?.();

// // //         if (range && sel) {
// // //             sel.removeAllRanges();
// // //             sel.addRange(range);
// // //         }

// // //         return sel;
// // //     };

// // //     const insertIcon = (instance, src, alt, size) => {
// // //         const sel = instance.el.ownerDocument.getSelection();
// // //         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

// // //         if (!hasLiveCaret) {
// // //             restoreRange(instance, state.caret);
// // //         }

// // //         instance.insertHTML(
// // //             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
// // //         );
// // //     };

// // //     const anchorOf = (node) =>
// // //         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

// // //     // Link: select text first, click Link, enter the URL. The URL becomes the link
// // //     // target; the selected text stays the visible text.
// // //     try {
// // //         rte.remove("link");
// // //     } catch {
// // //         /* default action missing - ignore */
// // //     }

// // //     rte.add("link", {
// // //         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
// // //         attributes: { title: "Select text, then click to add or edit its link" },
// // //         result: (instance) => {
// // //             // A button is itself the link. A link inside the button text would be underlined and
// // //             // would not use the button's settings, so send the user to the Settings panel instead.
// // //             if (instance.el?.tagName === "A" || instance.el?.closest?.("a.hc-btn")) {
// // //                 window.alert(
// // //                     "This is a button. Click the button once, open Settings (gear icon) and use \"Link URL\" and \"Open link in\". Do not use Link inside the button text."
// // //                 );
// // //                 return;
// // //             }

// // //             const sel = instance.el.ownerDocument.getSelection();
// // //             const liveRange =
// // //                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
// // //                     ? sel.getRangeAt(0).cloneRange()
// // //                     : null;
// // //             const range = liveRange || state.range;
// // //             const existing =
// // //                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

// // //             if (!range && !existing) {
// // //                 window.alert("First select the text you want to turn into a link, then click Link.");
// // //                 return;
// // //             }

// // //             const entered = window.prompt(
// // //                 "Enter the link URL (leave empty to remove the link)",
// // //                 existing?.getAttribute("href") || "https://"
// // //             );

// // //             if (entered === null) {
// // //                 return;
// // //             }

// // //             const typed = entered.trim();
// // //             const url =
// // //                 !typed || typed === "https://"
// // //                     ? ""
// // //                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
// // //                       ? typed
// // //                       : `https://${typed}`;

// // //             if (existing && !range) {
// // //                 if (url) {
// // //                     existing.setAttribute("href", url);
// // //                     return;
// // //                 }
// // //                 restoreRange(instance, state.caret);
// // //                 instance.exec("unlink");
// // //                 return;
// // //             }

// // //             restoreRange(instance, range);

// // //             if (!url) {
// // //                 instance.exec("unlink");
// // //                 return;
// // //             }

// // //             instance.exec("createLink", url);
// // //         },
// // //     });

// // //     rte.add("insert-arrow", {
// // //         icon: '<span style="font-size:16px;">&#8594;</span>',
// // //         attributes: { title: "Insert arrow icon" },
// // //         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
// // //     });

// // //     if (withTickIcon) {
// // //         rte.add("insert-tick", {
// // //             icon: '<span style="font-size:16px;">&#10003;</span>',
// // //             attributes: { title: "Insert tick icon" },
// // //             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
// // //         });
// // //     }
// // // };

// // // const flexRow = (cells) =>
// // //     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
// // //         .map(
// // //             ([basis, label]) =>
// // //                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
// // //         )
// // //         .join("")}</div>`;

// // // const registerBlocks = (editor, withTickIcon) => {
// // //     const blocks = editor.Blocks;

// // //     // ---- Layout (drag & drop columns) ----
// // //     blocks.add("layout-1-col", {
// // //         label: "1 Column",
// // //         category: "Layout",
// // //         content: flexRow([["100%", "Column 1"]]),
// // //     });
// // //     blocks.add("layout-2-col", {
// // //         label: "2 Columns",
// // //         category: "Layout",
// // //         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
// // //     });
// // //     blocks.add("layout-3-col", {
// // //         label: "3 Columns",
// // //         category: "Layout",
// // //         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
// // //     });
// // //     blocks.add("layout-30-70", {
// // //         label: "30% / 70%",
// // //         category: "Layout",
// // //         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
// // //     });
// // //     blocks.add("layout-divider", {
// // //         label: "Divider",
// // //         category: "Layout",
// // //         content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
// // //     });

// // //     // ---- Text ----
// // //     blocks.add("text-paragraph", {
// // //         label: "Paragraph",
// // //         category: "Text",
// // //         content: "<p>Insert your text here</p>",
// // //     });
// // //     [1, 2, 3, 4, 5, 6].forEach((level) => {
// // //         blocks.add(`text-h${level}`, {
// // //             label: `Heading ${level}`,
// // //             category: "Text",
// // //             content: `<h${level}>Heading ${level}</h${level}>`,
// // //         });
// // //     });
// // //     blocks.add("text-ul", {
// // //         label: "Bulleted list",
// // //         category: "Text",
// // //         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
// // //     });
// // //     blocks.add("text-ol", {
// // //         label: "Numbered list",
// // //         category: "Text",
// // //         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
// // //     });
// // //     blocks.add("text-quote", {
// // //         label: "Quote",
// // //         category: "Text",
// // //         content: `<blockquote style="${QUOTE_STYLE}">Quote text</blockquote>`,
// // //     });
// // //     blocks.add("text-link", {
// // //         label: "Link",
// // //         category: "Text",
// // //         content: {
// // //             type: "link",
// // //             content: "Link text",
// // //             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
// // //         },
// // //     });

// // //     // ---- Buttons: always follow the global Button Style (CMS > Global Site Settings > Button Style) ----
// // //     blocks.add("button-primary", {
// // //         label: "Primary Button",
// // //         category: "Buttons",
// // //         content: {
// // //             type: "hc-button",
// // //             classes: ["hc-btn", "hc-btn-primary"],
// // //             content: "Get Free Estimate",
// // //             attributes: { href: "" },
// // //         },
// // //     });
// // //     blocks.add("button-secondary", {
// // //         label: "Secondary Button",
// // //         category: "Buttons",
// // //         content: {
// // //             type: "hc-button",
// // //             classes: ["hc-btn", "hc-btn-secondary"],
// // //             content: "Learn More",
// // //             attributes: { href: "" },
// // //         },
// // //     });

// // //     // ---- Media ----
// // //     blocks.add("media-image", {
// // //         label: "Image",
// // //         category: "Media",
// // //         content: { type: "image", activeOnRender: 1 },
// // //     });
// // //     blocks.add("media-video", {
// // //         label: "Video (YouTube)",
// // //         category: "Media",
// // //         content: { type: "yt-embed" },
// // //     });
// // //     blocks.add("media-table", {
// // //         label: "Table",
// // //         category: "Media",
// // //         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
// // //     });

// // //     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
// // //     const iconLine = (src, alt, size) =>
// // //         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

// // //     blocks.add("icon-arrow", {
// // //         label: "Arrow + text",
// // //         category: "Icons",
// // //         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
// // //     });
// // //     if (withTickIcon) {
// // //         blocks.add("icon-tick", {
// // //             label: "Tick + text",
// // //             category: "Icons",
// // //             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
// // //         });
// // //     }
// // // };

// // // /* ------------------------------------------------------------------ */
// // // /* Component                                                            */
// // // /* ------------------------------------------------------------------ */
// // // const GrapesEditorComponent = ({
// // //     pageData = "",
// // //     setPageData,
// // //     withTickIcon = false,
// // //     onEditorError,
// // // }) => {
// // //     const mountRef = useRef(null);
// // //     const containerRef = useRef(null);
// // //     const editorRef = useRef(null);
// // //     const readyRef = useRef(false);
// // //     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
// // //     const pageDataRef = useRef(pageData);
// // //     const setPageDataRef = useRef(setPageData);
// // //     const onEditorErrorRef = useRef(onEditorError);
// // //     const [shouldMountEditor, setShouldMountEditor] = useState(false);
// // //     const [deviceHint, setDeviceHint] = useState(DEVICE_HINTS.desktop);

// // //     pageDataRef.current = pageData;
// // //     setPageDataRef.current = setPageData;
// // //     onEditorErrorRef.current = onEditorError;

// // //     // Mount only while the containing Bootstrap modal is open (same rule as the
// // //     // CKEditor component), so Add/Edit modals never run two editors at once.
// // //     useLayoutEffect(() => {
// // //         const host = mountRef.current;

// // //         if (!host) {
// // //             return undefined;
// // //         }

// // //         const modal = host.closest(".modal");

// // //         if (!modal) {
// // //             setShouldMountEditor(true);
// // //             return undefined;
// // //         }

// // //         const syncModalVisibility = () => {
// // //             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
// // //             setShouldMountEditor(isVisible);
// // //         };

// // //         syncModalVisibility();

// // //         const observer = new MutationObserver(syncModalVisibility);
// // //         observer.observe(modal, {
// // //             attributes: true,
// // //             attributeFilter: ["class", "style", "aria-hidden"],
// // //         });

// // //         return () => observer.disconnect();
// // //     }, []);

// // //     // Create / destroy the GrapesJS editor.
// // //     useEffect(() => {
// // //         if (!shouldMountEditor || !containerRef.current) {
// // //             return undefined;
// // //         }

// // //         let editor = null;
// // //         let changeTimer = null;
// // //         let readyTimer = null;
// // //         let resizeObserver = null;
// // //         const altBySrc = new Map();
// // //         const pendingAlt = new WeakSet();

// // //         const initialHtml = prepareLoadedHtml(
// // //             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
// // //         );
// // //         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
// // //         lastEmittedRef.current = initialRaw;
// // //         readyRef.current = false;

// // //         const emit = () => {
// // //             if (!editor || !readyRef.current) {
// // //                 return;
// // //             }

// // //             try {
// // //                 const output = buildOutput(editor);

// // //                 if (output === lastEmittedRef.current) {
// // //                     return;
// // //                 }

// // //                 lastEmittedRef.current = output;

// // //                 if (typeof setPageDataRef.current === "function") {
// // //                     setPageDataRef.current(output);
// // //                 }
// // //             } catch (error) {
// // //                 console.error("GrapesJS output error:", error);
// // //                 if (typeof onEditorErrorRef.current === "function") {
// // //                     onEditorErrorRef.current(error);
// // //                 }
// // //             }
// // //         };

// // //         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
// // //         // value typed in a Settings field) so Save Changes never reads old content.
// // //         const commitPending = () => {
// // //             if (!editor || !readyRef.current) {
// // //                 return;
// // //             }

// // //             try {
// // //                 const active = document.activeElement;
// // //                 if (
// // //                     active &&
// // //                     active.tagName !== "IFRAME" &&
// // //                     containerRef.current?.contains(active) &&
// // //                     typeof active.blur === "function"
// // //                 ) {
// // //                     active.blur(); // fires the field's change event
// // //                 }
// // //             } catch {
// // //                 /* ignore */
// // //             }

// // //             try {
// // //                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
// // //                 if (view && typeof view.disableEditing === "function") {
// // //                     view.disableEditing();
// // //                 }
// // //             } catch {
// // //                 /* ignore */
// // //             }

// // //             clearTimeout(changeTimer);
// // //             changeTimer = null;
// // //             emit();
// // //             setTimeout(emit, 40);
// // //         };

// // //         const onOutsidePointerDown = (event) => {
// // //             const host = containerRef.current;

// // //             if (host && !host.contains(event.target)) {
// // //                 commitPending();
// // //             }
// // //         };

// // //         // Update the YouTube box while typing/pasting, not only after leaving the field.
// // //         const onSettingsInput = (event) => {
// // //             const target = event.target;

// // //             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
// // //                 return;
// // //             }

// // //             const selected = editor?.getSelected?.();

// // //             if (selected?.is?.("yt-embed")) {
// // //                 selected.set("ytUrl", target.value);
// // //             }
// // //         };

// // //         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
// // //         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
// // //         let mediaObserver = null;
// // //         let syncMedia = () => {};

// // //         let scrollFrame = 0;
// // //         const refreshPositions = () => {
// // //             cancelAnimationFrame(scrollFrame);
// // //             scrollFrame = requestAnimationFrame(() => {
// // //                 try {
// // //                     editor?.refresh?.();
// // //                     editor?.RichTextEditor?.updatePosition?.();
// // //                 } catch {
// // //                     /* editor may be gone */
// // //                 }
// // //             });
// // //         };
// // //         window.addEventListener("scroll", refreshPositions, true);
// // //         window.addEventListener("resize", refreshPositions);

// // //         const hostNode = containerRef.current;
// // //         document.addEventListener("pointerdown", onOutsidePointerDown, true);
// // //         hostNode.addEventListener("input", onSettingsInput);

// // //         // Alt text is REQUIRED for every real image (upload, URL or asset pick) - without a popup.
// // //         // The image is selected, the Settings (gear) panel opens on its "Alt text (required)" field,
// // //         // and saving is blocked until it is filled in (utils/imageAltGuard.js).
// // //         const updateAltState = (input) => {
// // //             const missing = !String(input.value || "").trim();
// // //             input.classList.toggle("hc-alt-missing", missing);
// // //             const row = input.closest(".gjs-trt-trait");
// // //             if (!row) {
// // //                 return;
// // //             }
// // //             let message = row.querySelector(".hc-alt-msg");
// // //             if (missing && !message) {
// // //                 message = document.createElement("div");
// // //                 message.className = "hc-alt-msg";
// // //                 message.textContent = "Required: describe the image for SEO and accessibility.";
// // //                 row.appendChild(message);
// // //             } else if (!missing && message) {
// // //                 message.remove();
// // //             }
// // //         };

// // //         const decorateAltField = (focus = false) => {
// // //             requestAnimationFrame(() => {
// // //                 hostNode.querySelectorAll(".gjs-trt-trait").forEach((row) => {
// // //                     const label = row.querySelector(".gjs-label");
// // //                     const input = row.querySelector("input");

// // //                     if (!label || !input || !/^alt/i.test(String(label.textContent || "").trim())) {
// // //                         return;
// // //                     }

// // //                     label.textContent = "Alt text (required)";
// // //                     input.placeholder = "Describe the image";
// // //                     input.required = true;
// // //                     updateAltState(input);

// // //                     if (focus) {
// // //                         input.focus();
// // //                     }
// // //                 });
// // //             });
// // //         };

// // //         const onAltInput = (event) => {
// // //             const target = event.target;
// // //             const label = target?.closest?.(".gjs-trt-trait")?.querySelector?.(".gjs-label");

// // //             if (target?.tagName === "INPUT" && /^alt/i.test(String(label?.textContent || "").trim())) {
// // //                 updateAltState(target);
// // //             }
// // //         };

// // //         const ensureAlt = (component) => {
// // //             if (!readyRef.current) {
// // //                 return;
// // //             }

// // //             const src = String(component.get("src") || "").trim();

// // //             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
// // //             // real image yet. Only real URLs need alt text.
// // //             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
// // //                 return;
// // //             }

// // //             if (String(component.getAttributes()?.alt || "").trim()) {
// // //                 return;
// // //             }

// // //             setTimeout(() => {
// // //                 try {
// // //                     editor.select(component);
// // //                     editor.Panels.getButton("views", "open-tm")?.set("active", true);
// // //                 } catch {
// // //                     /* ignore */
// // //                 }

// // //                 decorateAltField(true);
// // //             }, 0);
// // //         };

// // //         hostNode.addEventListener("input", onAltInput);

// // //         try {
// // //             editor = grapesjs.init({
// // //                 container: containerRef.current,
// // //                 height: "700px",
// // //                 width: "auto",
// // //                 fromElement: false,
// // //                 storageManager: false,
// // //                 components: initialHtml,
// // //                 protectedCss: CANVAS_CSS,
// // //                 canvas: { styles: [CANVAS_FONTS_URL] },
// // //                 selectorManager: {
// // //                     // Pick a state in the style panel (Classes > State), then change styles.
// // //                     states: [
// // //                         { name: "hover", label: "Hover (mouse over)" },
// // //                         { name: "active", label: "Click (while pressed)" },
// // //                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
// // //                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
// // //                     ],
// // //                 },
// // //                 deviceManager: {
// // //                     devices: [
// // //                         { id: "desktop", name: "Desktop", width: "" },
// // //                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
// // //                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
// // //                     ],
// // //                 },
// // //                 styleManager: {
// // //                     sectors: [
// // //                         {
// // //                             name: "Text - size, weight, line height, alignment (per device)",
// // //                             open: true,
// // //                             properties: [
// // //                                 "font-size",
// // //                                 "font-weight",
// // //                                 "color",
// // //                                 "text-align",
// // //                                 "line-height",
// // //                                 "letter-spacing",
// // //                                 { extend: "font-family", options: FONT_OPTIONS },
// // //                             ],
// // //                         },
// // //                         { name: "Spacing - padding / margin (per device)", open: true, properties: ["padding", "margin"] },
// // //                         {
// // //                             name: "Layout - columns, stacking, alignment (per device)",
// // //                             open: false,
// // //                             properties: [
// // //                                 "display",
// // //                                 "flex-direction",
// // //                                 "flex-wrap",
// // //                                 "justify-content",
// // //                                 "align-items",
// // //                                 "align-content",
// // //                                 GAP_PROPERTY,
// // //                                 "order",
// // //                                 "flex",
// // //                                 "align-self",
// // //                             ],
// // //                         },
// // //                         {
// // //                             name: "Size (per device)",
// // //                             open: false,
// // //                             properties: ["width", "max-width", "height", OBJECT_FIT_PROPERTY],
// // //                         },
// // //                         {
// // //                             name: "Background and border",
// // //                             open: false,
// // //                             properties: ["background-color", "border-radius", "border"],
// // //                         },
// // //                     ],
// // //                 },
// // //                 assetManager: {
// // //                     disableUpload: false,
// // //                     uploadFile: async (event) => {
// // //                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

// // //                         for (const file of Array.from(files || [])) {
// // //                             try {
// // //                                 const { src, alt } = await uploadImageFile(file);
// // //                                 altBySrc.set(src, alt);
// // //                                 editor.AssetManager.add({ type: "image", src, name: file.name });
// // //                             } catch (error) {
// // //                                 console.error("[GrapesJS Upload] Upload failed:", error);
// // //                                 if (typeof onEditorErrorRef.current === "function") {
// // //                                     onEditorErrorRef.current(error);
// // //                                 }
// // //                             }
// // //                         }
// // //                     },
// // //                 },
// // //             });

// // //             // The preview area is narrower than the real tablet / desktop breakpoints, so the
// // //             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
// // //             // Decide it by the SELECTED device instead:
// // //             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
// // //             syncMedia = () => {
// // //                 try {
// // //                     const doc = editor.Canvas.getDocument?.();
// // //                     if (!doc) {
// // //                         return;
// // //                     }

// // //                     const device = editor.Devices.get(editor.getDevice());
// // //                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

// // //                     doc.querySelectorAll("style").forEach((styleTag) => {
// // //                         const match = (styleTag.textContent || "").match(
// // //                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
// // //                         );

// // //                         if (!match) {
// // //                             return;
// // //                         }

// // //                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

// // //                         if (active) {
// // //                             styleTag.removeAttribute("media");
// // //                         } else {
// // //                             styleTag.setAttribute("media", "not all");
// // //                         }
// // //                     });
// // //                 } catch {
// // //                     /* editor may be gone */
// // //                 }
// // //             };
// // //             editor.on("change:device", () => {
// // //                 requestAnimationFrame(() => syncMedia());

// // //                 try {
// // //                     const id = String(editor.getDevice() || "desktop").toLowerCase();
// // //                     setDeviceHint(DEVICE_HINTS[id] || DEVICE_HINTS.desktop);
// // //                 } catch {
// // //                     /* hint only */
// // //                 }
// // //             });

// // //             registerCustomTypes(editor);
// // //             registerBlocks(editor, withTickIcon);
// // //             registerRteActions(editor, withTickIcon);

// // //             // "Show on devices" (Desktop / Tablet / Mobile) checkboxes for every element and image.
// // //             registerDeviceVisibility(editor);

// // //             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
// // //             editor.on("component:selected", (component) => {
// // //                 // A click on bold / link text inside a heading selects the heading itself,
// // //                 // so Text align, size, colour... apply to the whole heading.
// // //                 if (component && !editor.getEditing?.()) {
// // //                     let parent = component.parent?.();

// // //                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
// // //                         parent = parent.parent?.();
// // //                     }

// // //                     if (parent) {
// // //                         editor.select(parent);
// // //                         return;
// // //                     }
// // //                 }

// // //                 if (component?.is?.("yt-embed")) {
// // //                     try {
// // //                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
// // //                     } catch {
// // //                         /* ignore */
// // //                     }
// // //                 }
// // //             });

// // //             editor.on("component:styleUpdate", (component, property) => {
// // //                 if (!property || property === "text-align") {
// // //                     clearInnerAlign(component);
// // //                 }
// // //             });

// // //             // Selecting an image shows its Settings field as "Alt text (required)".
// // //             editor.on("component:selected", (component) => {
// // //                 if (component?.is?.("image")) {
// // //                     decorateAltField();
// // //                 }
// // //             });

// // //             editor.on("component:update:src", (component) => {
// // //                 if (component?.is?.("image")) {
// // //                     ensureAlt(component);
// // //                 }
// // //             });
// // //             editor.on("component:add", (component) => {
// // //                 if (component?.is?.("image")) {
// // //                     ensureAlt(component);
// // //                 }
// // //             });

// // //             editor.on("change:changesCount", () => {
// // //                 if (!readyRef.current) {
// // //                     return;
// // //                 }
// // //                 clearTimeout(changeTimer);
// // //                 changeTimer = setTimeout(emit, 300);
// // //             });

// // //             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

// // //             editor.on("load", () => {
// // //                 // Show the global Button Style on the Primary / Secondary Button blocks.
// // //                 // Preview only: this style tag lives inside the canvas and is never part of the saved content.
// // //                 (async () => {
// // //                     try {
// // //                         const res = await api.get("/site-settings");
// // //                         const doc = editor.Canvas.getDocument?.();
// // //                         if (!doc?.head) {
// // //                             return;
// // //                         }
// // //                         let tag = doc.getElementById("hc-global-buttons");
// // //                         if (!tag) {
// // //                             tag = doc.createElement("style");
// // //                             tag.id = "hc-global-buttons";
// // //                             doc.head.appendChild(tag);
// // //                         }
// // //                         // Without !important: the editor's own button settings (size, colour, position...) win over the global style.
// // //                         tag.textContent = buildButtonCss(res?.data?.button_style).replace(/\s*!important/g, "");

// // //                         // Global Font Sizes (Desktop / Mobile): preview only, like the button style above.
// // //                         // The mobile part is its own tag that starts with @media, so syncMedia() switches it with the Desktop / Tablet / Mobile view.
// // //                         const typo = buildTypographyCss(res?.data?.typography_scale, { important: false, split: true });
// // //                         [["hc-global-type", typo.base], ["hc-global-type-mobile", typo.mobile]].forEach(([id, css]) => {
// // //                             let typeTag = doc.getElementById(id);
// // //                             if (!typeTag) {
// // //                                 typeTag = doc.createElement("style");
// // //                                 typeTag.id = id;
// // //                                 doc.head.appendChild(typeTag);
// // //                             }
// // //                             typeTag.textContent = css;
// // //                         });
// // //                         syncMedia();
// // //                     } catch {
// // //                         /* preview only - ignore */
// // //                     }
// // //                 })();

// // //                 // Open the Blocks panel by default so drag & drop is visible at once.
// // //                 try {
// // //                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
// // //                 } catch {
// // //                     /* default panel layout differs - ignore */
// // //                 }

// // //                 syncMedia();

// // //                 try {
// // //                     const canvasDoc = editor.Canvas.getDocument?.();
// // //                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
// // //                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
// // //                         mediaObserver.observe(canvasDoc.documentElement, {
// // //                             childList: true,
// // //                             subtree: true,
// // //                             characterData: true,
// // //                         });
// // //                     }
// // //                 } catch {
// // //                     /* ignore */
// // //                 }

// // //                 clearTimeout(readyTimer);
// // //                 readyTimer = setTimeout(() => {
// // //                     readyRef.current = true;
// // //                 }, 400);
// // //             });

// // //             editorRef.current = editor;

// // //             // Re-measure the canvas when the tab pane / modal becomes visible.
// // //             if (typeof ResizeObserver !== "undefined") {
// // //                 resizeObserver = new ResizeObserver(() => {
// // //                     try {
// // //                         editor.refresh();
// // //                     } catch {
// // //                         /* editor may already be destroyed */
// // //                     }
// // //                 });
// // //                 resizeObserver.observe(containerRef.current);
// // //             }
// // //         } catch (error) {
// // //             console.error("GrapesJS error:", error);
// // //             if (typeof onEditorErrorRef.current === "function") {
// // //                 onEditorErrorRef.current(error);
// // //             }
// // //         }

// // //         return () => {
// // //             clearTimeout(readyTimer);

// // //             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
// // //             hostNode?.removeEventListener("input", onSettingsInput);
// // //             hostNode?.removeEventListener("input", onAltInput);
// // //             window.removeEventListener("scroll", refreshPositions, true);
// // //             window.removeEventListener("resize", refreshPositions);
// // //             mediaObserver?.disconnect();
// // //             cancelAnimationFrame(scrollFrame);

// // //             // Commit the last edit so nothing is lost when the modal closes.
// // //             commitPending();

// // //             resizeObserver?.disconnect();
// // //             readyRef.current = false;
// // //             editorRef.current = null;

// // //             try {
// // //                 editor?.destroy();
// // //             } catch {
// // //                 /* ignore */
// // //             }
// // //         };
// // //         // withTickIcon only decides which blocks exist; it never changes at runtime.
// // //         // eslint-disable-next-line react-hooks/exhaustive-deps
// // //     }, [shouldMountEditor]);

// // //     // Parent replaced the value from outside (e.g. another city was opened).
// // //     useEffect(() => {
// // //         const editor = editorRef.current;
// // //         const incoming = typeof pageData === "string" ? pageData : "";

// // //         if (!editor || incoming === lastEmittedRef.current) {
// // //             return;
// // //         }

// // //         lastEmittedRef.current = incoming;
// // //         readyRef.current = false;

// // //         try {
// // //             editor.Css.clear();
// // //             editor.setComponents(prepareLoadedHtml(incoming));
// // //             editor.UndoManager.clear();
// // //         } catch (error) {
// // //             console.error("GrapesJS load error:", error);
// // //         }

// // //         setTimeout(() => {
// // //             if (editorRef.current === editor) {
// // //                 readyRef.current = true;
// // //             }
// // //         }, 400);
// // //     }, [pageData]);

// // //     return (
// // //         <div ref={mountRef} className="grapes-editor-component-host">
// // //             <style>{EDITOR_UI_CSS}</style>
// // //             {shouldMountEditor && (
// // //                 <div
// // //                     style={{
// // //                         background: "#fff4ec",
// // //                         border: "1px solid #ff914d",
// // //                         borderRadius: 6,
// // //                         padding: "6px 12px",
// // //                         marginBottom: 6,
// // //                         fontSize: 13,
// // //                     }}
// // //                 >
// // //                     <b>Style panel is editing:</b> {deviceHint}. Change the device with the Desktop / Tablet / Mobile switch at the top of the editor.
// // //                 </div>
// // //             )}
// // //             {shouldMountEditor && <div ref={containerRef} />}
// // //         </div>
// // //     );
// // // };

// // // export default GrapesEditorComponent;



// // "use client";

// // /**
// //  * GrapesJS replacement for CKEditorComponent.
// //  *
// //  * Same props as CKEditorComponent, so a page can switch editors by changing
// //  * only its import:
// //  *   pageData        -> HTML string (value)
// //  *   setPageData     -> called with the new HTML string on change
// //  *   withTickIcon    -> adds the "Tick icon" block (same as the CKEditor toolbar option)
// //  *   onEditorError   -> optional error callback
// //  *
// //  * The saved value is still ONE plain HTML string (CSS set in the style manager is
// //  * inlined into style="" attributes), so the backend, DB columns and the public
// //  * frontend keep working exactly as before.
// //  */

// // import { useEffect, useLayoutEffect, useRef, useState } from "react";
// // import grapesjs from "grapesjs";
// // import DOMPurify from "isomorphic-dompurify";
// // import imageCompression from "browser-image-compression";
// // import api from "@/utils/api";
// // import { buildButtonCss } from "@/utils/buttonStyles";
// // import { buildTypographyCss } from "@/utils/typographyScale";
// // import { registerDeviceVisibility } from "@/utils/grapesDeviceVisibility";
// // import GrapesTableTools from "./GrapesTableTools";

// // import "grapesjs/dist/css/grapes.min.css";

// // const API_BASE_URL =
// //     (process.env.NODE_ENV === "development"
// //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// //         : process.env.NEXT_PUBLIC_API_BASE_URL) || "https://apidev.hcinterior.in";

// // /* ------------------------------------------------------------------ */
// // /* Icons (same artwork as the CKEditor "insert icon" buttons)           */
// // /* ------------------------------------------------------------------ */
// // const ARROW_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/></svg>`;
// // const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// // const TICK_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// // const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// // /* ------------------------------------------------------------------ */
// // /* Font family choices - same 10 fonts as Global Site Settings > Typography */
// // /* ------------------------------------------------------------------ */
// // // Poppins / Outfit are self-hosted by the website (CSS variables from layout.js), so they
// // // need no download. The other fonts are loaded from Google Fonts (editor canvas + saved HTML).
// // const FONT_CHOICES = [
// //     { label: "Poppins", stack: "var(--font-poppins), 'Poppins', sans-serif", local: true },
// //     { label: "Outfit", stack: "var(--font-outfit), 'Outfit', sans-serif", local: true },
// //     { label: "Roboto", stack: "'Roboto', sans-serif" },
// //     { label: "Open Sans", stack: "'Open Sans', sans-serif" },
// //     { label: "Montserrat", stack: "'Montserrat', sans-serif" },
// //     { label: "Lato", stack: "'Lato', sans-serif" },
// //     { label: "Playfair Display", stack: "'Playfair Display', serif" },
// //     { label: "Merriweather", stack: "'Merriweather', serif" },
// //     { label: "Nunito", stack: "'Nunito', sans-serif" },
// //     { label: "Raleway", stack: "'Raleway', sans-serif" },
// // ];
// // // id/label = GrapesJS 0.20+, value/name = older versions (extra keys are ignored).
// // const FONT_OPTIONS = FONT_CHOICES.map(({ label, stack }) => ({
// //     id: stack,
// //     value: stack,
// //     label,
// //     name: label,
// // }));
// // const googleFontsUrl = (labels) =>
// //     `https://fonts.googleapis.com/css2?${labels
// //         .map((label) => `family=${label.replace(/ /g, "+")}:wght@400;700`)
// //         .join("&")}&display=swap`;
// // const CANVAS_FONTS_URL = googleFontsUrl(FONT_CHOICES.map((font) => font.label));

// // // Tags that are edited as ONE text block (so Text align etc. apply to the whole tag, not to a
// // // <strong> / <span> inside it). Use /^(h[1-6]|p)$/i to treat paragraphs the same way.
// // const TEXT_BLOCK_TAGS = /^h[1-6]$/i;

// // // Default look of a Quote (blockquote). The website CSS has no blockquote style, so the look is saved
// // // as inline style - then the Quote looks the same on the website as in the editor.
// // const QUOTE_STYLE =
// //     "border-left:4px solid #ff914d;margin:24px 0;padding:12px 20px;background:#fff7f1;color:#444444;font-style:italic;";

// // // Settings (gear) fields of a Button.
// // const LINK_TARGET_OPTIONS = [
// //     { id: "_self", label: "Current window" },
// //     { id: "_blank", label: "New window (new tab)" },
// // ].map((option) => ({ ...option, value: option.id, name: option.label }));
// // const BUTTON_ALIGN_OPTIONS = [
// //     { id: "", label: "Choose..." },
// //     { id: "left", label: "Left" },
// //     { id: "center", label: "Center" },
// //     { id: "right", label: "Right" },
// // ].map((option) => ({ ...option, value: option.id, name: option.label }));

// // // The hc-btn / hc-btn-primary / hc-btn-secondary classes are marked "private", so the Style panel
// // // writes the changes (font size, colours, padding, alignment...) to THIS button only, and not to the
// // // shared class rule that every button uses.
// // const privatizeButtonSelectors = (component) => {
// //     try {
// //         component?.getSelectors?.()?.forEach?.((selector) => {
// //             if (/^hc-btn/.test(String(selector.get?.("name") || ""))) {
// //                 selector.set("private", true);
// //             }
// //         });
// //     } catch {
// //         /* ignore */
// //     }
// // };

// // // Writes CSS onto ONE component for the device selected at the top of the editor
// // // (Desktop = base, Tablet / Mobile = their media rule). Existing styles of the component are kept.
// // const setStyleFor = (editor, component, styles) => {
// //     const id = component.getId();
// //     const existing = editor.Css.getIdRule(id)?.getStyle?.() || {};
// //     editor.Css.setIdRule(id, { ...existing, ...styles });
// // };

// // // Left / Center / Right for a button (the button is a block as wide as its text, with auto margins).
// // const applyButtonAlign = (editor, component, value) => {
// //     try {
// //         if (!["left", "center", "right"].includes(value)) {
// //             return;
// //         }
// //         setStyleFor(editor, component, {
// //             display: "block",
// //             width: "fit-content",
// //             "margin-left": value === "left" ? "0" : "auto",
// //             "margin-right": value === "right" ? "0" : "auto",
// //         });
// //     } catch {
// //         /* ignore */
// //     }
// // };

// // // ---- Table: add / delete rows and columns, set column width and row height ------------
// // const tagOf = (component) => String(component?.get?.("tagName") || "").toLowerCase();

// // const tableOf = (component) => {
// //     let node = component;
// //     while (node && tagOf(node) !== "table") {
// //         node = node.parent?.();
// //     }
// //     return node || null;
// // };

// // // Rows of a table (model based, skips tables nested inside cells).
// // const rowsOf = (table) => {
// //     const rows = [];
// //     const walk = (node) => {
// //         node.components().forEach((child) => {
// //             if (tagOf(child) === "tr") rows.push(child);
// //             else if (tagOf(child) !== "table") walk(child);
// //         });
// //     };
// //     if (table) walk(table);
// //     return rows;
// // };

// // const tableAction = (cell, action) => {
// //     const row = cell?.parent?.();
// //     const section = row?.parent?.();
// //     const table = tableOf(cell);
// //     if (!row || !section || !table) {
// //         return;
// //     }

// //     const cells = row.components();
// //     const index = cells.indexOf(cell);
// //     const newCell = (tag, reference) => {
// //         const style = { ...(reference?.getStyle?.() || {}) };
// //         delete style.width;
// //         delete style.height;
// //         return { type: "cell", tagName: tag, content: tag === "th" ? "Heading" : "Cell", style };
// //     };

// //     if (action === "row-above" || action === "row-below") {
// //         const below = action === "row-below";
// //         const inHead = tagOf(section) === "thead";
// //         let target = section;
// //         let at = section.components().indexOf(row) + (below ? 1 : 0);

// //         if (inHead && below) {
// //             const body = table.components().find((child) => tagOf(child) === "tbody");
// //             if (body) {
// //                 target = body;
// //                 at = 0;
// //             }
// //         }

// //         const tag = inHead && target === section ? "th" : "td";
// //         target.components().add(
// //             {
// //                 tagName: "tr",
// //                 components: cells.map((_, i) => newCell(tag, cells.at(i))),
// //             },
// //             { at }
// //         );
// //         return;
// //     }

// //     if (action === "col-left" || action === "col-right") {
// //         const right = action === "col-right";
// //         rowsOf(table).forEach((tr) => {
// //             const rowCells = tr.components();
// //             const reference = rowCells.at(Math.min(index, rowCells.length - 1));
// //             if (!reference) {
// //                 return;
// //             }
// //             rowCells.add(newCell(tagOf(reference) || "td", reference), { at: index + (right ? 1 : 0) });
// //         });
// //         return;
// //     }

// //     if (action === "row-delete") {
// //         if (rowsOf(table).length > 1) {
// //             row.remove();
// //         }
// //         return;
// //     }

// //     if (action === "col-delete") {
// //         if (cells.length > 1) {
// //             rowsOf(table).forEach((tr) => tr.components().at(index)?.remove());
// //         }
// //     }
// // };

// // const toCssSize = (value) => {
// //     const text = String(value || "").trim();
// //     if (!text) {
// //         return "";
// //     }
// //     if (/^\d+(\.\d+)?$/.test(text)) {
// //         return `${text}px`;
// //     }
// //     return /^\d+(\.\d+)?(px|%|rem|em|vw|vh)$/i.test(text) ? text : "";
// // };

// // // Colour field with a real colour picker (native, so it is never cut off by the side panel) plus a text box.
// // const toHex = (value) => {
// //     try {
// //         const ctx = document.createElement("canvas").getContext("2d");
// //         ctx.fillStyle = "#000000";
// //         ctx.fillStyle = String(value || "");
// //         const out = ctx.fillStyle;
// //         return /^#[0-9a-f]{6}$/i.test(out) ? out : "#000000";
// //     } catch {
// //         return "#000000";
// //     }
// // };

// // const registerColorProps = (editor) => {
// //     try {
// //         const sm = editor.StyleManager;
// //         if (typeof sm?.addType !== "function") {
// //             return;
// //         }

// //         sm.addType("hc-color", {
// //             create({ change }) {
// //                 const el = document.createElement("div");
// //                 el.className = "hc-color-field";
// //                 el.innerHTML = '<input type="color" class="hc-color-swatch" /><input type="text" class="hc-color-text" placeholder="e.g. #ff914d" />';
// //                 const swatch = el.querySelector(".hc-color-swatch");
// //                 const text = el.querySelector(".hc-color-text");
// //                 swatch.addEventListener("input", (event) => {
// //                     text.value = swatch.value;
// //                     change({ event, partial: true });
// //                 });
// //                 swatch.addEventListener("change", (event) => change({ event }));
// //                 text.addEventListener("change", (event) => {
// //                     swatch.value = toHex(text.value);
// //                     change({ event });
// //                 });
// //                 return el;
// //             },
// //             emit({ updateStyle }, { event, partial }) {
// //                 updateStyle(event.target.value, { partial });
// //             },
// //             update({ value, el }) {
// //                 const text = el.querySelector(".hc-color-text");
// //                 const swatch = el.querySelector(".hc-color-swatch");
// //                 if (text) text.value = value || "";
// //                 if (swatch) swatch.value = toHex(value);
// //             },
// //             destroy() {},
// //         });

// //         [
// //             ["hc-text", "color", 1],
// //             ["hc-bg", "background-color", 0],
// //         ].forEach(([sector, property, at]) => {
// //             sm.removeProperty(sector, property);
// //             sm.addProperty(sector, { extend: property, type: "hc-color" }, { at });
// //         });
// //     } catch (error) {
// //         console.warn("[GrapesJS] colour field not replaced:", error);
// //     }
// // };

// // // "#id:hover" -> "#id" (also :active and the even/odd selectors). "" when it is no state rule.
// // const stateBase = (selector) => {
// //     if (!selector || selector.includes(",") || selector.includes("::")) {
// //         return "";
// //     }
// //     const base = selector.replace(
// //         /:(hover|active|focus|first-child|last-child|nth-[a-z-]+\([^)]*\))$/i,
// //         ""
// //     );
// //     return base !== selector ? base : "";
// // };


// // // ---- Responsive Style Manager (Task 19 / 20) ----------------------------------------------
// // // Every property below is stored for the device selected at the top of the editor:
// // // Desktop = base style (all screens), Tablet = up to 992px, Mobile = up to 767px.
// // const GAP_PROPERTY = {
// //     property: "gap",
// //     label: "Gap (space between items)",
// //     type: "number",
// //     units: ["px", "rem", "%"],
// //     default: "0",
// //     min: 0,
// //     requires: { display: ["flex", "grid"] },
// // };
// // const OBJECT_FIT_OPTIONS = [
// //     { id: "fill", label: "Stretch" },
// //     { id: "cover", label: "Cover (crop to fill)" },
// //     { id: "contain", label: "Contain (whole image)" },
// //     { id: "none", label: "Original size" },
// // ].map((option) => ({ ...option, value: option.id, name: option.label }));
// // const OBJECT_FIT_PROPERTY = {
// //     property: "object-fit",
// //     label: "Image fit",
// //     type: "select",
// //     default: "fill",
// //     options: OBJECT_FIT_OPTIONS,
// // };
// // const DEVICE_HINTS = {
// //     desktop: "Desktop - base styles, apply to every screen unless Tablet / Mobile is set",
// //     tablet: "Tablet - only screens up to 992px wide",
// //     mobile: "Mobile - only screens up to 767px wide",
// // };

// // /* ------------------------------------------------------------------ */
// // /* Helpers                                                              */
// // /* ------------------------------------------------------------------ */
// // const CANVAS_CSS = `
// // * { box-sizing: border-box; }
// // body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// // img:not([src^="data:image/svg+xml"]) { max-width: 100% !important; min-width: 0 !important; height: auto !important; }
// // figure, picture { display: block !important; float: none !important; max-width: 100% !important; margin-left: auto !important; margin-right: auto !important; text-align: center; }
// // figure > img, picture > img { display: inline-block; }
// // a.hc-btn { text-decoration: none; }
// // table { border-collapse: collapse; width: 100%; }
// // td, th { border: 1px solid #dcdcdc; padding: 8px; }
// // blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; }
// // iframe { max-width: 100%; }
// // p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote { min-height: 1.4em; }
// // td, th { min-width: 60px; }
// // [data-hc="row"] { outline: 1px dashed #c9c9c9; outline-offset: -1px; }
// // [data-hc="col"] { min-height: 64px; outline: 1px dashed #d9d9d9; outline-offset: -1px; }
// // [data-hc="yt"] { display: flex; align-items: center; justify-content: center; min-height: 180px; }
// // [data-hc="yt"]::before { content: "YouTube video - select this box, open Settings (gear icon) and paste the link"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
// // [data-hc="yt"] iframe { pointer-events: none; }
// // [data-hc="yt"] iframe:not([src]) { display: none; }
// // img[src]:not([src^="data:"]):not([alt]), img[src]:not([src^="data:"])[alt=""] { outline: 3px solid #dc3545 !important; outline-offset: 2px; }
// // `;

// // /* Bigger, easier right-hand panel (admin editor only, never saved). */
// // const EDITOR_UI_CSS = `
// // .grapes-editor-component-host .gjs-editor { font-size: 14px; }
// // .grapes-editor-component-host .gjs-cv-canvas { width: 70% !important; }
// // .grapes-editor-component-host .gjs-pn-commands { width: 70% !important; }
// // .grapes-editor-component-host .gjs-pn-options { right: 30% !important; }
// // .grapes-editor-component-host .gjs-pn-views { width: 30% !important; }
// // .grapes-editor-component-host .gjs-pn-views-container { width: 30% !important; }
// // .grapes-editor-component-host .gjs-sm-sector-title,
// // .grapes-editor-component-host .gjs-block-category .gjs-title { font-size: 14px; padding: 10px 12px; }
// // .grapes-editor-component-host .gjs-sm-label,
// // .grapes-editor-component-host .gjs-label,
// // .grapes-editor-component-host .gjs-trt-trait__label { font-size: 13px; }
// // .grapes-editor-component-host input.hc-alt-missing { border: 2px solid #dc3545 !important; }
// // .grapes-editor-component-host .hc-alt-msg { color: #ff8a8a; font-size: 12px; margin-top: 4px; width: 100%; }
// // .grapes-editor-component-host .gjs-field { min-height: 34px; font-size: 14px; }
// // .grapes-editor-component-host .gjs-field input,
// // .grapes-editor-component-host .gjs-field select,
// // .grapes-editor-component-host .gjs-field textarea { font-size: 14px; padding: 6px 8px; min-height: 30px; }
// // .grapes-editor-component-host .gjs-field-arrows { width: 18px !important; height: 30px !important; right: 4px !important; }
// // .grapes-editor-component-host .gjs-field-arrow-u { border-bottom-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // .grapes-editor-component-host .gjs-field-arrow-d { border-top-width: 9px !important; border-left-width: 7px !important; border-right-width: 7px !important; }
// // .grapes-editor-component-host .gjs-block { min-height: 70px; font-size: 13px; }
// // .grapes-editor-component-host .gjs-rte-toolbar { white-space: nowrap; z-index: 20; }
// // .grapes-editor-component-host .gjs-rte-toolbar .gjs-rte-action { min-width: 34px; padding: 4px 8px; }
// // .grapes-editor-component-host .gjs-trt-trait input[type="checkbox"] { -webkit-appearance: checkbox !important; appearance: auto !important; width: 16px !important; height: 16px !important; min-height: 0 !important; margin: 0 !important; opacity: 1 !important; position: static !important; background: #fff !important; accent-color: #ff914d; cursor: pointer; }
// // .grapes-editor-component-host .gjs-trt-trait label { color: inherit; }
// // .grapes-editor-component-host .hc-color-field { display: flex; gap: 6px; align-items: center; width: 100%; }
// // .grapes-editor-component-host .hc-color-field input[type="color"] { flex: none; width: 42px !important; height: 30px !important; min-height: 0 !important; padding: 0 !important; border: 1px solid #666 !important; background: none !important; cursor: pointer; }
// // .grapes-editor-component-host .hc-color-field input[type="text"] { flex: 1; min-width: 0; }
// // .grapes-editor-component-host .gjs-frame-wrapper { max-width: 100% !important; }
// // .modal-fullscreen .modal-content:has(.grapes-editor-component-host) > form { flex: 1; min-height: 0; overflow-y: auto; }
// // `;

// // // Icons saved earlier have an SVG without xmlns, which browsers show as a broken
// // // image. Repair them on load; they are saved in the fixed form on the next edit.
// // const repairSvgDataUris = (html) =>
// //     typeof html === "string"
// //         ? html.replace(
// //               /data:image\/svg\+xml,((?:%0A|%20)*)%3Csvg%20(?!xmlns)/gi,
// //               "data:image/svg+xml,$1%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20"
// //           )
// //         : html;

// // // The editor stores typography as !important so it beats the website CSS. While editing,
// // // show the plain values (the !important flags are added again on save).
// // // Content written in CKEditor can keep the alignment of a heading somewhere that the editor's
// // // Text align button never reaches (align="" attribute, a wrapper inside the heading, or a
// // // heading that is not block level). Move it onto the heading itself so that the button works.
// // const normalizeLoadedHeadings = (html) => {
// //     if (typeof html !== "string" || typeof DOMParser === "undefined" || !/<h[1-6][\s>]/i.test(html)) {
// //         return html;
// //     }

// //     const doc = new DOMParser().parseFromString(html, "text/html");

// //     doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading) => {
// //         const attrAlign = (heading.getAttribute("align") || "").toLowerCase();
// //         if (attrAlign && !heading.style.textAlign) {
// //             heading.style.textAlign = attrAlign;
// //         }
// //         heading.removeAttribute("align");

// //         // Alignment set on a block / span wrapper inside the heading -> move it to the heading.
// //         heading.querySelectorAll("[style]").forEach((child) => {
// //             const childAlign = child.style.textAlign;
// //             if (childAlign) {
// //                 if (!heading.style.textAlign) heading.style.textAlign = childAlign;
// //                 child.style.removeProperty("text-align");
// //                 if (!child.getAttribute("style")?.trim()) child.removeAttribute("style");
// //             }
// //         });

// //         // An inline / shrink-wrapped heading has no free width, so alignment cannot show.
// //         const display = heading.style.display;
// //         if (display && /^inline/.test(display)) heading.style.display = "block";
// //         if (/fit-content|max-content|min-content/.test(heading.style.width || "")) {
// //             heading.style.removeProperty("width");
// //         }
// //     });

// //     return doc.body.innerHTML;
// // };

// // const prepareLoadedHtml = (html) =>
// //     typeof html === "string"
// //         ? normalizeLoadedHeadings(
// //               repairSvgDataUris(html)
// //                   .replace(/<style[^>]*data-hc-fonts[^>]*>[\s\S]*?<\/style>/gi, "")
// //                   .replace(/<style[^>]*data-hc-btn[^>]*>[\s\S]*?<\/style>/gi, "")
// //                   .replace(/\s*!important\b/gi, "")
// //           )
// //         : html;

// // // After the Text align button is used, remove any alignment left on the elements inside the
// // // heading / paragraph, so that the choice always wins.
// // const clearInnerAlign = (component) => {
// //     try {
// //         const tag = String(component?.get?.("tagName") || "");
// //         if (!component || !/^(h[1-6]|p|div|li|td|th)$/i.test(tag)) return;
// //         if (!component.getStyle?.()?.["text-align"]) return;

// //         component.find("*").forEach((child) => {
// //             if (child.getStyle?.()?.["text-align"]) child.removeStyle("text-align");
// //             const attrs = child.getAttributes?.() || {};
// //             if (/text-align/i.test(attrs.style || "")) {
// //                 child.addAttributes({ style: String(attrs.style).replace(/text-align\s*:[^;]*;?/gi, "") });
// //             }
// //         });

// //         const display = component.getStyle?.()?.display;
// //         if (/^h[1-6]$/i.test(tag) && display && /^inline/.test(display)) {
// //             component.addStyle({ display: "block" });
// //         }
// //     } catch {
// //         /* ignore */
// //     }
// // };

// // const sanitizeHtml = (inputHtml) =>
// //     DOMPurify.sanitize(typeof inputHtml === "string" ? inputHtml : "", {
// //         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form", "style"],
// //         ADD_ATTR: [
// //             "allow",
// //             "allowfullscreen",
// //             "aria-label",
// //             "aria-labelledby",
// //             "class",
// //             "frameborder",
// //             "id",
// //             "loading",
// //             "name",
// //             "referrerpolicy",
// //             "rel",
// //             "role",
// //             "scrolling",
// //             "style",
// //             "target",
// //             "title",
// //         ],
// //         FORBID_TAGS: ["script"],
// //         FORBID_ATTR: ["srcdoc"],
// //     });

// // const forceHttpsHtml = (html) => {
// //     if (typeof html !== "string") {
// //         return "";
// //     }

// //     return html.replace(
// //         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
// //         "https://$1"
// //     );
// // };

// // const normalizeMediaUrl = (url = "") => {
// //     if (typeof url !== "string" || !url.trim()) {
// //         return "";
// //     }

// //     const clean = url.trim().replace(/\\/g, "/");

// //     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
// //         return clean;
// //     }

// //     if (clean.startsWith("http://")) {
// //         return clean.replace(/^http:\/\//i, "https://");
// //     }

// //     if (/^https?:\/\//i.test(clean)) {
// //         return clean;
// //     }

// //     return `${API_BASE_URL.replace(/\/+$/, "")}/${clean.replace(/^\/+/, "")}`;
// // };

// // const getUploadFilename = (file) => {
// //     const originalName = String(file?.name || "upload");
// //     const mimeType = String(file?.type || "").toLowerCase();

// //     if (mimeType === "image/webp") {
// //         const withoutExtension = originalName.replace(/\.[^.]+$/, "");
// //         return `${withoutExtension || "upload"}.webp`;
// //     }

// //     return originalName.includes(".") ? originalName : `${originalName}.jpg`;
// // };

// // /**
// //  * Upload flow: WebP compression -> POST /cms-parent-child/upload-image -> returns the final image URL.
// //  * There is NO alt-text popup: alt text is typed in the image's Settings (gear) panel, where it is
// //  * required, and saving is blocked while it is empty (utils/imageAltGuard.js). The upload API still wants
// //  * some text for the media library, so it gets a name made from the file name.
// //  */
// // const uploadImageFile = async (file) => {
// //     const altText = String(file?.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";

// //     let uploadFile = file;

// //     try {
// //         uploadFile = await imageCompression(file, {
// //             maxSizeMB: 1,
// //             maxWidthOrHeight: 1024,
// //             useWebWorker: false,
// //             fileType: "image/webp",
// //         });
// //     } catch (compressionError) {
// //         console.warn("[GrapesJS Upload] WebP compression failed; using original image.", compressionError);
// //     }

// //     const formData = new FormData();
// //     formData.append("image", uploadFile, getUploadFilename(uploadFile));
// //     formData.append("alt_text", altText);

// //     const response = await api.post("/cms-parent-child/upload-image", formData);
// //     const responseData = response?.data || {};
// //     const finalUrl = responseData.url || responseData.data?.url || "";

// //     if (!finalUrl) {
// //         throw new Error("Image URL is missing from the upload response.");
// //     }

// //     return { src: normalizeMediaUrl(finalUrl), alt: "" };
// // };

// // /**
// //  * GrapesJS keeps component styles as CSS rules (separate from the HTML). The CMS
// //  * stores a single HTML string, so copy every simple rule onto its elements as an
// //  * inline style="" attribute. Rules that cannot be inlined (@media, :hover, ...)
// //  * are kept in one trailing <style> block.
// //  */
// // const inlineCss = (html, css) => {
// //     if (!css || !css.trim()) {
// //         return html;
// //     }

// //     const doc = new DOMParser().parseFromString(html, "text/html");
// //     const styleEl = document.createElement("style");
// //     styleEl.media = "not all"; // never affects the admin page itself
// //     styleEl.textContent = css;
// //     document.head.appendChild(styleEl);

// //     const declarations = (style, forceImportant) =>
// //         Array.from(style)
// //             .filter((prop) => style.getPropertyValue(prop) !== "initial")
// //             .map((prop) => {
// //                 const important = forceImportant || style.getPropertyPriority(prop);
// //                 return `${prop}: ${style.getPropertyValue(prop)}${important ? " !important" : ""}`;
// //             })
// //             .join("; ");

// //     const baseRules = []; // desktop styles that tablet / mobile must be able to override
// //     const otherRules = []; // :hover etc.
// //     const mediaRules = []; // tablet / mobile

// //     try {
// //         const rules = Array.from(styleEl.sheet?.cssRules || []);

// //         // 1) Tablet / mobile rules (@media). Inline styles always beat stylesheet rules,
// //         //    so every property that a media rule changes must NOT stay inline on the
// //         //    element. Remember which ones, and make the media rules !important.
// //         const overriddenProps = new Map(); // selector -> Set(property)

// //         rules.forEach((rule) => {
// //             if (rule.type !== 4) {
// //                 return;
// //             }

// //             const inner = Array.from(rule.cssRules || [])
// //                 .filter((innerRule) => innerRule.type === 1)
// //                 .map((innerRule) => {
// //                     const selector = innerRule.selectorText || "";
// //                     const known = overriddenProps.get(selector) || new Set();
// //                     Array.from(innerRule.style).forEach((prop) => known.add(prop));
// //                     overriddenProps.set(selector, known);
// //                     return `${selector} { ${declarations(innerRule.style, true)} }`;
// //                 });

// //             if (inner.length) {
// //                 mediaRules.push(`@media ${rule.media.mediaText} {\n${inner.join("\n")}\n}`);
// //             } else {
// //                 mediaRules.push(rule.cssText);
// //             }
// //         });

// //         // 1b) State rules (:hover, :active, even/odd). Same problem as @media: an inline
// //         //     style="" always beats a stylesheet rule, so every property that a state rule
// //         //     changes must NOT stay inline on the element.
// //         rules.forEach((rule) => {
// //             const base = rule.type === 1 ? stateBase(rule.selectorText || "") : "";

// //             if (!base) {
// //                 return;
// //             }

// //             const known = overriddenProps.get(base) || new Set();
// //             Array.from(rule.style).forEach((prop) => known.add(prop));
// //             overriddenProps.set(base, known);
// //         });

// //         // 2) Normal rules: inline them, except properties that a media / state rule overrides.
// //         rules.forEach((rule) => {
// //             if (rule.type === 4) {
// //                 return;
// //             }

// //             const selector = rule.type === 1 ? rule.selectorText || "" : "";

// //             if (rule.type !== 1 || !selector || selector.includes(":")) {
// //                 otherRules.push(
// //                     stateBase(selector)
// //                         ? `${selector} { ${declarations(rule.style, true)} }`
// //                         : rule.cssText
// //                 );
// //                 return;
// //             }

// //             let targets = [];
// //             try {
// //                 targets = Array.from(doc.body.querySelectorAll(selector));
// //             } catch {
// //                 otherRules.push(rule.cssText);
// //                 return;
// //             }

// //             const overridden = overriddenProps.get(selector);
// //             const inlineParts = [];
// //             const baseParts = [];

// //             if (!overridden) {
// //                 // Nothing overrides this element on tablet / mobile: keep compact inline CSS.
// //                 inlineParts.push(rule.style.cssText.trim().replace(/;$/, ""));
// //             } else {
// //                 Array.from(rule.style)
// //                     .filter((prop) => rule.style.getPropertyValue(prop) !== "initial")
// //                     .forEach((prop) => {
// //                         const value = rule.style.getPropertyValue(prop);

// //                         if (overridden.has(prop)) {
// //                             baseParts.push(`${prop}: ${value} !important`);
// //                         } else {
// //                             inlineParts.push(
// //                                 `${prop}: ${value}${rule.style.getPropertyPriority(prop) ? " !important" : ""}`
// //                             );
// //                         }
// //                     });
// //             }

// //             if (baseParts.length && targets.length) {
// //                 baseRules.push(`${selector} { ${baseParts.join("; ")} }`);
// //             }

// //             if (inlineParts.length) {
// //                 targets.forEach((el) => {
// //                     const existing = (el.getAttribute("style") || "").trim().replace(/;$/, "");
// //                     const added = inlineParts.join("; ");
// //                     el.setAttribute("style", existing ? `${existing}; ${added}` : added);
// //                 });
// //             }
// //         });
// //     } finally {
// //         styleEl.remove();
// //     }

// //     // Order matters: desktop base rules first, then tablet, then mobile (smaller screens last).
// //     const leftovers = [...baseRules, ...otherRules, ...mediaRules];
// //     const style = leftovers.length ? `<style>${leftovers.join("\n")}</style>` : "";
// //     return `${doc.body.innerHTML}${style}`;
// // };

// // const YT_ALLOW =
// //     "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

// // /**
// //  * Makes the saved HTML look on the website the way it looks in the editor:
// //  * - tables: full width (the site CSS shrinks plain tables) with a scroll wrapper
// //  * - arrow / tick icons: fixed size, inline, and never loose at the root level
// //  *   (loose images get centered / stacked by the page wrapper)
// //  * - YouTube iframe: referrer policy + permissions so YouTube agrees to play it
// //  */
// // const normalizeHtml = (html) => {
// //     if (!html || typeof DOMParser === "undefined") {
// //         return html;
// //     }

// //     const doc = new DOMParser().parseFromString(html, "text/html");
// //     const body = doc.body;

// //     body.querySelectorAll("table").forEach((table) => {
// //         if (!table.style.display) table.style.display = "table";
// //         if (!table.style.width) table.style.width = "100%";
// //         table.style.whiteSpace = "normal";

// //         const parent = table.parentElement;
// //         const alreadyWrapped =
// //             parent && (parent.matches("figure.table") || parent.getAttribute("data-hc") === "table");

// //         if (!alreadyWrapped) {
// //             const wrapper = doc.createElement("div");
// //             wrapper.setAttribute("data-hc", "table");
// //             wrapper.setAttribute("style", "width:100%;overflow-x:auto;");
// //             table.replaceWith(wrapper);
// //             wrapper.appendChild(table);
// //         }
// //     });

// //     // Bootstrap fades every <hr> to 25% opacity, which makes a thin divider almost invisible
// //     // on the website. Keep the divider the way it looks in the editor.
// //     body.querySelectorAll("hr").forEach((hr) => {
// //         if (!hr.style.opacity) hr.style.opacity = "1";
// //         if (!hr.style.height) hr.style.height = "0";
// //     });

// //     body.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => {
// //         const size = /tick/i.test(img.getAttribute("alt") || "") ? "24px" : "16px";

// //         if (!img.style.width) img.style.width = size;
// //         if (!img.style.height) img.style.height = size;
// //         img.style.display = "inline-block";
// //         img.style.verticalAlign = "middle";

// //         if (img.parentElement === body) {
// //             const previous = img.previousElementSibling;

// //             if (previous && previous.getAttribute("data-hc") === "icons") {
// //                 previous.appendChild(img);
// //             } else {
// //                 const line = doc.createElement("p");
// //                 line.setAttribute("data-hc", "icons");
// //                 img.replaceWith(line);
// //                 line.appendChild(img);
// //             }
// //         }
// //     });

// //     // Quote: the website has no blockquote style, so give every quote its quoted look (left bar, tint,
// //     // italic). Anything chosen in the editor for the quote is kept.
// //     body.querySelectorAll("blockquote").forEach((quote) => {
// //         const hasLook =
// //             quote.style.borderLeftWidth || quote.style.borderLeftStyle || quote.style.border || quote.style.background || quote.style.backgroundColor;
// //         if (!hasLook) {
// //             const own = (quote.getAttribute("style") || "").trim().replace(/;?$/, ";");
// //             quote.setAttribute("style", `${QUOTE_STYLE}${own === ";" ? "" : own}`);
// //         }
// //     });

// //     // The website CSS forces heading colour/size/weight with !important (and paragraph
// //     // weight), which silently beats inline styles. Mark typography chosen in the editor
// //     // as !important too, so what you set in the editor is what the website shows.
// //     const TYPOGRAPHY = [
// //         "color",
// //         "font-size",
// //         "font-weight",
// //         "font-family",
// //         "font-style",
// //         "line-height",
// //         "letter-spacing",
// //         "text-transform",
// //     ];
// //     body.querySelectorAll("[style]").forEach((el) => {
// //         TYPOGRAPHY.forEach((prop) => {
// //             const value = el.style.getPropertyValue(prop);
// //             if (value && !el.style.getPropertyPriority(prop)) {
// //                 el.style.setProperty(prop, value, "important");
// //             }
// //         });
// //     });

// //     // The global Button Style sets these with !important, so anything chosen for a button in the editor
// //     // needs !important too - this is what lets the editor set the properties of its own buttons.
// //     body.querySelectorAll(".hc-btn[style]").forEach((el) => {
// //         [
// //             "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
// //             "background", "background-color", "background-image",
// //             "border", "border-color", "border-width", "border-style", "border-radius",
// //             "box-shadow", "text-decoration",
// //         ].forEach((prop) => {
// //             const value = el.style.getPropertyValue(prop);
// //             if (value && !el.style.getPropertyPriority(prop)) {
// //                 el.style.setProperty(prop, value, "important");
// //             }
// //         });
// //     });

// //     // A button without a real link must not point to "https://" (the browser blocks that URL).
// //     body.querySelectorAll("a.hc-btn").forEach((btn) => {
// //         const href = (btn.getAttribute("href") || "").trim();
// //         if (!btn.style.getPropertyValue("text-decoration")) {
// //             btn.style.setProperty("text-decoration", "none", "important");
// //         }
// //         if (!href || /^https?:\/\/$/i.test(href)) {
// //             btn.removeAttribute("href");
// //             btn.removeAttribute("target");
// //             btn.removeAttribute("rel");
// //         }
// //     });

// //     // Open in: current window = no target; new window = _blank with a safe rel.
// //     body.querySelectorAll("a[target]").forEach((link) => {
// //         const target = link.getAttribute("target");
// //         if (!target || target === "_self") {
// //             link.removeAttribute("target");
// //         } else if (target === "_blank" && !link.getAttribute("rel")) {
// //             link.setAttribute("rel", "noopener noreferrer");
// //         }
// //     });

// //     body.querySelectorAll('[data-hc="yt"] iframe').forEach((frame) => {
// //         frame.removeAttribute("loading");
// //         frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
// //         if (!frame.getAttribute("allow")) frame.setAttribute("allow", YT_ALLOW);
// //     });

// //     return body.innerHTML;
// // };

// // // Google fonts used in the content (not Poppins / Outfit) are imported inside the saved HTML,
// // // so they also show on the website. The tag is removed again when the content is loaded.
// // const fontImportTag = (html) => {
// //     const used = FONT_CHOICES.filter(
// //         (font) => !font.local && new RegExp(`font-family\\s*:[^}>]*${font.label}`, "i").test(html)
// //     ).map((font) => font.label);

// //     return used.length
// //         ? `<style data-hc-fonts="1">@import url('${googleFontsUrl(used)}');</style>`
// //         : "";
// // };

// // const buildOutput = (editor) => {
// //     const html = editor.getHtml() || "";
// //     const css = editor.getCss({ avoidProtected: true }) || "";
// //     const merged = normalizeHtml(inlineCss(html, css));
// //     const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
// //     // The website draws a sliding underline bar under every link in the content (a::after). A button must not have it.
// //     const buttonFix = /class="[^"]*\bhc-btn\b/.test(clean)
// //         ? '<style data-hc-btn="1">a.hc-btn::after,a.hc-btn:hover::after{content:none !important;display:none !important;width:0 !important;}a.hc-btn{text-decoration:none !important;}</style>'
// //         : "";
// //     return `${clean}${fontImportTag(clean)}${buttonFix}`;
// // };

// // const getYoutubeEmbedUrl = (value) => {
// //     const raw = String(value || "").trim();

// //     if (!raw) {
// //         return "";
// //     }

// //     if (/^[\w-]{11}$/.test(raw)) {
// //         return `https://www.youtube.com/embed/${raw}`;
// //     }

// //     let url;
// //     try {
// //         url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
// //     } catch {
// //         return "";
// //     }

// //     const host = url.hostname.replace(/^(www\.|m\.)/, "");
// //     let id = "";

// //     if (host === "youtu.be") {
// //         id = url.pathname.slice(1).split("/")[0];
// //     } else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
// //         if (url.pathname === "/watch") {
// //             id = url.searchParams.get("v") || "";
// //         } else {
// //             const match = url.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);
// //             id = match ? match[2] : "";
// //         }
// //     }

// //     if (!/^[\w-]{11}$/.test(id)) {
// //         return "";
// //     }

// //     const start = parseInt(url.searchParams.get("t") || url.searchParams.get("start") || "", 10);
// //     return `https://www.youtube.com/embed/${id}${start > 0 ? `?start=${start}` : ""}`;
// // };

// // const registerCustomTypes = (editor) => {
// //     // Headings such as <h2><strong>Title</strong></h2> used to load as a plain box, and a click
// //     // selected the inline <strong>, so Text align did nothing. Edit the whole heading as text.
// //     editor.Components.addType("heading", {
// //         extend: "text",
// //         isComponent: (el) => TEXT_BLOCK_TAGS.test(el?.tagName || ""),
// //     });

// //     // Quote: edited as one text block, like a heading.
// //     editor.Components.addType("blockquote", {
// //         extend: "text",
// //         isComponent: (el) => el?.tagName === "BLOCKQUOTE",
// //     });

// //     // Button (Primary / Secondary block): a link with its own Settings fields - Link URL, Open link in,
// //     // Button position - and its own style. The global Button Style is only the starting look.
// //     editor.Components.addType("hc-button", {
// //         extend: "link",
// //         isComponent: (el) =>
// //             el?.tagName === "A" && el.classList?.contains("hc-btn") ? { type: "hc-button" } : false,
// //         model: {
// //             defaults: {
// //                 traits: [
// //                     {
// //                         type: "text",
// //                         name: "href",
// //                         label: "Link URL",
// //                         placeholder: "https://example.com or /contact-us",
// //                     },
// //                     {
// //                         type: "select",
// //                         name: "target",
// //                         label: "Open link in",
// //                         options: LINK_TARGET_OPTIONS,
// //                     },
// //                     { type: "text", name: "title", label: "Title (tooltip)" },
// //                     {
// //                         type: "select",
// //                         name: "hcBtnAlign",
// //                         label: "Button position",
// //                         changeProp: true,
// //                         options: BUTTON_ALIGN_OPTIONS,
// //                     },
// //                 ],
// //             },
// //             init() {
// //                 privatizeButtonSelectors(this);

// //                 // Left / Center / Right for the device selected at the top of the editor.
// //                 this.on("change:hcBtnAlign", () => {
// //                     const value = this.get("hcBtnAlign");
// //                     if (!value) {
// //                         return;
// //                     }
// //                     applyButtonAlign(editor, this, value);
// //                     setTimeout(() => this.set("hcBtnAlign", ""), 0);
// //                 });
// //             },
// //         },
// //     });

// //     // Table cells become editable text, so you can type straight into them.
// //     const TABLE_COMMANDS = {
// //         "hc-row-above": "row-above",
// //         "hc-row-below": "row-below",
// //         "hc-col-left": "col-left",
// //         "hc-col-right": "col-right",
// //         "hc-row-delete": "row-delete",
// //         "hc-col-delete": "col-delete",
// //     };
// //     Object.entries(TABLE_COMMANDS).forEach(([name, action]) => {
// //         editor.Commands.add(name, {
// //             run(ed) {
// //                 const selected = ed.getSelected();
// //                 if (selected) tableAction(selected, action);
// //             },
// //         });
// //     });
// //     // Whole table selected: add at the end.
// //     editor.Commands.add("hc-table-row-end", {
// //         run(ed) {
// //             const table = tableOf(ed.getSelected());
// //             const rows = rowsOf(table);
// //             const last = rows[rows.length - 1]?.components().at(0);
// //             if (last) tableAction(last, "row-below");
// //         },
// //     });
// //     editor.Commands.add("hc-table-col-end", {
// //         run(ed) {
// //             const table = tableOf(ed.getSelected());
// //             const first = rowsOf(table)[0];
// //             const last = first?.components().at(first.components().length - 1);
// //             if (last) tableAction(last, "col-right");
// //         },
// //     });

// //     const tableButton = (text, command) => ({ type: "button", text, full: true, command });

// //     editor.Components.addType("cell", {
// //         extend: "text",
// //         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
// //         model: {
// //             defaults: {
// //                 // Drag the right edge (column width) or bottom edge (row height) of a selected cell.
// //                                 // Resizing is done by dragging cell borders (GrapesTableTools).
// //                 resizable: false,
// //                 traits: [
// //                     tableButton("Add row above", "hc-row-above"),
// //                     tableButton("Add row below", "hc-row-below"),
// //                     tableButton("Add column on the left", "hc-col-left"),
// //                     tableButton("Add column on the right", "hc-col-right"),
// //                     tableButton("Delete this row", "hc-row-delete"),
// //                     tableButton("Delete this column", "hc-col-delete"),
// //                     {
// //                         type: "text",
// //                         name: "hcColWidth",
// //                         label: "Column width",
// //                         placeholder: "e.g. 200 or 30%",
// //                         changeProp: true,
// //                     },
// //                     {
// //                         type: "text",
// //                         name: "hcRowHeight",
// //                         label: "Row height",
// //                         placeholder: "e.g. 80",
// //                         changeProp: true,
// //                     },
// //                 ],
// //             },
// //             init() {
// //                 this.on("change:hcColWidth", () => {
// //                     const width = toCssSize(this.get("hcColWidth"));
// //                     const row = this.parent?.();
// //                     const table = tableOf(this);
// //                     if (!width || !row || !table) return;
// //                     const index = row.components().indexOf(this);
// //                     try {
// //                         rowsOf(table).forEach((tr) => {
// //                             const target = tr.components().at(index);
// //                             if (target) setStyleFor(editor, target, { width });
// //                         });
// //                     } catch {
// //                         /* ignore */
// //                     }
// //                 });
// //                 this.on("change:hcRowHeight", () => {
// //                     const height = toCssSize(this.get("hcRowHeight"));
// //                     const row = this.parent?.();
// //                     if (!height || !row) return;
// //                     try {
// //                         setStyleFor(editor, row, { height });
// //                     } catch {
// //                         /* ignore */
// //                     }
// //                 });
// //             },
// //         },
// //     });

// //     // Whole table selected (click the table border / use the layer manager): add at the end.
// //     editor.Components.addType("table", {
// //         extend: "table",
// //         model: {
// //             defaults: {
// //                 traits: [
// //                     tableButton("Add row at the end", "hc-table-row-end"),
// //                     tableButton("Add column at the end", "hc-table-col-end"),
// //                 ],
// //             },
// //         },
// //     });

// //     // YouTube box with a "YouTube URL" field in the Settings (gear) panel.
// //     editor.Components.addType("yt-embed", {
// //         isComponent: (el) => el?.getAttribute?.("data-hc") === "yt",
// //         model: {
// //             defaults: {
// //                 tagName: "div",
// //                 droppable: false,
// //                 attributes: { "data-hc": "yt" },
// //                 style: {
// //                     position: "relative",
// //                     width: "100%",
// //                     "aspect-ratio": "16 / 9",
// //                     background: "#000000",
// //                 },
// //                 traits: [
// //                     {
// //                         type: "text",
// //                         name: "ytUrl",
// //                         label: "YouTube URL",
// //                         placeholder: "Paste YouTube link here",
// //                         changeProp: true,
// //                     },
// //                 ],
// //                 components: [
// //                     {
// //                         tagName: "iframe",
// //                         selectable: false,
// //                         hoverable: false,
// //                         attributes: {
// //                             title: "YouTube video",
// //                             allowfullscreen: "allowfullscreen",
// //                             frameborder: "0",
// //                             referrerpolicy: "strict-origin-when-cross-origin",
// //                             allow: YT_ALLOW,
// //                         },
// //                         style: {
// //                             position: "absolute",
// //                             top: "0",
// //                             left: "0",
// //                             width: "100%",
// //                             height: "100%",
// //                             border: "0",
// //                         },
// //                     },
// //                 ],
// //             },
// //             init() {
// //                 this.on("change:ytUrl", this.syncIframe);

// //                 const existing = this.getIframe()?.getAttributes?.().src;
// //                 if (existing && !this.get("ytUrl")) {
// //                     this.set("ytUrl", existing, { silent: true });
// //                 }
// //             },
// //             getIframe() {
// //                 return this.components().find((child) => child.get("tagName") === "iframe");
// //             },
// //             syncIframe() {
// //                 const embedUrl = getYoutubeEmbedUrl(this.get("ytUrl"));
// //                 const iframe = this.getIframe();

// //                 if (embedUrl && iframe) {
// //                     iframe.addAttributes({ src: embedUrl });
// //                 }
// //             },
// //         },
// //     });
// // };

// // const registerRteActions = (editor, withTickIcon) => {
// //     const rte = editor.RichTextEditor;

// //     // Remember the last selection made inside the text being edited, because
// //     // clicking toolbar buttons / dialogs can clear the live selection.
// //     const state = { doc: null, handler: null, range: null, caret: null };

// //     const stopTracking = () => {
// //         if (state.doc && state.handler) {
// //             state.doc.removeEventListener("selectionchange", state.handler);
// //         }
// //         state.doc = null;
// //         state.handler = null;
// //         state.range = null;
// //         state.caret = null;
// //     };

// //     editor.on("rte:enable", (view, instance) => {
// //         stopTracking();

// //         const doc = instance?.el?.ownerDocument;
// //         if (!doc) {
// //             return;
// //         }

// //         state.doc = doc;
// //         state.handler = () => {
// //             const sel = doc.getSelection();

// //             if (!sel || !sel.rangeCount || !instance.el.contains(sel.anchorNode)) {
// //                 return;
// //             }

// //             state.caret = sel.getRangeAt(0).cloneRange();

// //             if (!sel.isCollapsed) {
// //                 state.range = state.caret;
// //             }
// //         };
// //         doc.addEventListener("selectionchange", state.handler);
// //     });

// //     editor.on("rte:disable", stopTracking);

// //     const restoreRange = (instance, range) => {
// //         const sel = instance.el.ownerDocument.getSelection();

// //         instance.el.focus?.();

// //         if (range && sel) {
// //             sel.removeAllRanges();
// //             sel.addRange(range);
// //         }

// //         return sel;
// //     };

// //     const insertIcon = (instance, src, alt, size) => {
// //         const sel = instance.el.ownerDocument.getSelection();
// //         const hasLiveCaret = sel && sel.rangeCount && instance.el.contains(sel.anchorNode);

// //         if (!hasLiveCaret) {
// //             restoreRange(instance, state.caret);
// //         }

// //         instance.insertHTML(
// //             `<img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;">`
// //         );
// //     };

// //     const anchorOf = (node) =>
// //         (node && node.nodeType === 1 ? node : node?.parentElement)?.closest?.("a") || null;

// //     // Link: select text first, click Link, enter the URL. The URL becomes the link
// //     // target; the selected text stays the visible text.
// //     try {
// //         rte.remove("link");
// //     } catch {
// //         /* default action missing - ignore */
// //     }

// //     rte.add("link", {
// //         icon: '<span style="font-size:12px;font-weight:600;">Link</span>',
// //         attributes: { title: "Select text, then click to add or edit its link" },
// //         result: (instance) => {
// //             // A button is itself the link. A link inside the button text would be underlined and
// //             // would not use the button's settings, so send the user to the Settings panel instead.
// //             if (instance.el?.tagName === "A" || instance.el?.closest?.("a.hc-btn")) {
// //                 window.alert(
// //                     "This is a button. Click the button once, open Settings (gear icon) and use \"Link URL\" and \"Open link in\". Do not use Link inside the button text."
// //                 );
// //                 return;
// //             }

// //             const sel = instance.el.ownerDocument.getSelection();
// //             const liveRange =
// //                 sel && sel.rangeCount && !sel.isCollapsed && instance.el.contains(sel.anchorNode)
// //                     ? sel.getRangeAt(0).cloneRange()
// //                     : null;
// //             const range = liveRange || state.range;
// //             const existing =
// //                 anchorOf(sel?.anchorNode) || (range ? anchorOf(range.commonAncestorContainer) : null);

// //             if (!range && !existing) {
// //                 window.alert("First select the text you want to turn into a link, then click Link.");
// //                 return;
// //             }

// //             const entered = window.prompt(
// //                 "Enter the link URL (leave empty to remove the link)",
// //                 existing?.getAttribute("href") || "https://"
// //             );

// //             if (entered === null) {
// //                 return;
// //             }

// //             const typed = entered.trim();
// //             const url =
// //                 !typed || typed === "https://"
// //                     ? ""
// //                     : /^(https?:|mailto:|tel:|\/|#)/i.test(typed)
// //                       ? typed
// //                       : `https://${typed}`;

// //             if (existing && !range) {
// //                 if (url) {
// //                     existing.setAttribute("href", url);
// //                     return;
// //                 }
// //                 restoreRange(instance, state.caret);
// //                 instance.exec("unlink");
// //                 return;
// //             }

// //             restoreRange(instance, range);

// //             if (!url) {
// //                 instance.exec("unlink");
// //                 return;
// //             }

// //             instance.exec("createLink", url);
// //         },
// //     });

// //     rte.add("insert-arrow", {
// //         icon: '<span style="font-size:16px;">&#8594;</span>',
// //         attributes: { title: "Insert arrow icon" },
// //         result: (instance) => insertIcon(instance, ARROW_DATA_URI, "Arrow icon", 16),
// //     });

// //     if (withTickIcon) {
// //         rte.add("insert-tick", {
// //             icon: '<span style="font-size:16px;">&#10003;</span>',
// //             attributes: { title: "Insert tick icon" },
// //             result: (instance) => insertIcon(instance, TICK_DATA_URI, "Tick icon", 24),
// //         });
// //     }
// // };

// // const flexRow = (cells) =>
// //     `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;">${cells
// //         .map(
// //             ([basis, label]) =>
// //                 `<div data-hc="col" style="flex:1 1 ${basis};min-width:0;padding:8px;"><p>${label}</p></div>`
// //         )
// //         .join("")}</div>`;

// // const registerBlocks = (editor, withTickIcon) => {
// //     const blocks = editor.Blocks;

// //     // ---- Layout (drag & drop columns) ----
// //     blocks.add("layout-1-col", {
// //         label: "1 Column",
// //         category: "Layout",
// //         content: flexRow([["100%", "Column 1"]]),
// //     });
// //     blocks.add("layout-2-col", {
// //         label: "2 Columns",
// //         category: "Layout",
// //         content: flexRow([["280px", "Column 1"], ["280px", "Column 2"]]),
// //     });
// //     blocks.add("layout-3-col", {
// //         label: "3 Columns",
// //         category: "Layout",
// //         content: flexRow([["220px", "Column 1"], ["220px", "Column 2"], ["220px", "Column 3"]]),
// //     });
// //     blocks.add("layout-30-70", {
// //         label: "30% / 70%",
// //         category: "Layout",
// //         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;"><div data-hc="col" style="flex:1 1 220px;min-width:0;padding:8px;"><p>Narrow column</p></div><div data-hc="col" style="flex:2 1 360px;min-width:0;padding:8px;"><p>Wide column</p></div></div>`,
// //     });
// //     blocks.add("layout-divider", {
// //         label: "Divider",
// //         category: "Layout",
// //         content: `<hr style="border:0;border-top:1px solid #c8c8c8;margin:16px 0;opacity:1;">`,
// //     });

// //     // ---- Text ----
// //     blocks.add("text-paragraph", {
// //         label: "Paragraph",
// //         category: "Text",
// //         content: "<p>Insert your text here</p>",
// //     });
// //     [1, 2, 3, 4, 5, 6].forEach((level) => {
// //         blocks.add(`text-h${level}`, {
// //             label: `Heading ${level}`,
// //             category: "Text",
// //             content: `<h${level}>Heading ${level}</h${level}>`,
// //         });
// //     });
// //     blocks.add("text-ul", {
// //         label: "Bulleted list",
// //         category: "Text",
// //         content: "<ul><li>List item 1</li><li>List item 2</li><li>List item 3</li></ul>",
// //     });
// //     blocks.add("text-ol", {
// //         label: "Numbered list",
// //         category: "Text",
// //         content: "<ol><li>List item 1</li><li>List item 2</li><li>List item 3</li></ol>",
// //     });
// //     blocks.add("text-quote", {
// //         label: "Quote",
// //         category: "Text",
// //         content: `<blockquote style="${QUOTE_STYLE}">Quote text</blockquote>`,
// //     });
// //     blocks.add("text-link", {
// //         label: "Link",
// //         category: "Text",
// //         content: {
// //             type: "link",
// //             content: "Link text",
// //             attributes: { href: "https://", target: "_blank", rel: "noopener noreferrer" },
// //         },
// //     });

// //     // ---- Buttons: always follow the global Button Style (CMS > Global Site Settings > Button Style) ----
// //     blocks.add("button-primary", {
// //         label: "Primary Button",
// //         category: "Buttons",
// //         content: {
// //             type: "hc-button",
// //             classes: ["hc-btn", "hc-btn-primary"],
// //             content: "Get Free Estimate",
// //             attributes: { href: "" },
// //         },
// //     });
// //     blocks.add("button-secondary", {
// //         label: "Secondary Button",
// //         category: "Buttons",
// //         content: {
// //             type: "hc-button",
// //             classes: ["hc-btn", "hc-btn-secondary"],
// //             content: "Learn More",
// //             attributes: { href: "" },
// //         },
// //     });

// //     // ---- Media ----
// //     blocks.add("media-image", {
// //         label: "Image",
// //         category: "Media",
// //         content: { type: "image", activeOnRender: 1 },
// //     });
// //     blocks.add("media-video", {
// //         label: "Video (YouTube)",
// //         category: "Media",
// //         content: { type: "yt-embed" },
// //     });
// //     blocks.add("media-table", {
// //         label: "Table",
// //         category: "Media",
// //         content: `<div data-hc="table" style="width:100%;overflow-x:auto;"><table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table></div>`,
// //     });

// //     // ---- Icons: placed inside a text line, exactly like the toolbar arrow button ----
// //     const iconLine = (src, alt, size) =>
// //         `<p><img src="${src}" alt="${alt}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle;"> Your text here</p>`;

// //     blocks.add("icon-arrow", {
// //         label: "Arrow + text",
// //         category: "Icons",
// //         content: iconLine(ARROW_DATA_URI, "Arrow icon", 16),
// //     });
// //     if (withTickIcon) {
// //         blocks.add("icon-tick", {
// //             label: "Tick + text",
// //             category: "Icons",
// //             content: iconLine(TICK_DATA_URI, "Tick icon", 24),
// //         });
// //     }
// // };

// // /* ------------------------------------------------------------------ */
// // /* Component                                                            */
// // /* ------------------------------------------------------------------ */
// // const GrapesEditorComponent = ({
// //     pageData = "",
// //     setPageData,
// //     withTickIcon = false,
// //     onEditorError,
// // }) => {
// //     const mountRef = useRef(null);
// //     const containerRef = useRef(null);
// //     const editorRef = useRef(null);
// //     const readyRef = useRef(false);
// //     const lastEmittedRef = useRef(typeof pageData === "string" ? pageData : "");
// //     const pageDataRef = useRef(pageData);
// //     const setPageDataRef = useRef(setPageData);
// //     const onEditorErrorRef = useRef(onEditorError);
// //     const [shouldMountEditor, setShouldMountEditor] = useState(false);
// //     const [deviceHint, setDeviceHint] = useState(DEVICE_HINTS.desktop);
// //         const [editorInstance, setEditorInstance] = useState(null);

// //     pageDataRef.current = pageData;
// //     setPageDataRef.current = setPageData;
// //     onEditorErrorRef.current = onEditorError;

// //     // Mount only while the containing Bootstrap modal is open (same rule as the
// //     // CKEditor component), so Add/Edit modals never run two editors at once.
// //     useLayoutEffect(() => {
// //         const host = mountRef.current;

// //         if (!host) {
// //             return undefined;
// //         }

// //         const modal = host.closest(".modal");

// //         if (!modal) {
// //             setShouldMountEditor(true);
// //             return undefined;
// //         }

// //         const syncModalVisibility = () => {
// //             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
// //             setShouldMountEditor(isVisible);
// //         };

// //         syncModalVisibility();

// //         const observer = new MutationObserver(syncModalVisibility);
// //         observer.observe(modal, {
// //             attributes: true,
// //             attributeFilter: ["class", "style", "aria-hidden"],
// //         });

// //         return () => observer.disconnect();
// //     }, []);

// //     // Create / destroy the GrapesJS editor.
// //     useEffect(() => {
// //         if (!shouldMountEditor || !containerRef.current) {
// //             return undefined;
// //         }

// //         let editor = null;
// //         let changeTimer = null;
// //         let readyTimer = null;
// //         let resizeObserver = null;
// //         const altBySrc = new Map();
// //         const pendingAlt = new WeakSet();

// //         const initialHtml = prepareLoadedHtml(
// //             typeof pageDataRef.current === "string" ? pageDataRef.current : ""
// //         );
// //         const initialRaw = typeof pageDataRef.current === "string" ? pageDataRef.current : "";
// //         lastEmittedRef.current = initialRaw;
// //         readyRef.current = false;

// //         const emit = () => {
// //             if (!editor || !readyRef.current) {
// //                 return;
// //             }

// //             try {
// //                 const output = buildOutput(editor);

// //                 if (output === lastEmittedRef.current) {
// //                     return;
// //                 }

// //                 lastEmittedRef.current = output;

// //                 if (typeof setPageDataRef.current === "function") {
// //                     setPageDataRef.current(output);
// //                 }
// //             } catch (error) {
// //                 console.error("GrapesJS output error:", error);
// //                 if (typeof onEditorErrorRef.current === "function") {
// //                     onEditorErrorRef.current(error);
// //                 }
// //             }
// //         };

// //         // Commit whatever is being typed RIGHT NOW (text in the middle of editing, or a
// //         // value typed in a Settings field) so Save Changes never reads old content.
// //         const commitPending = () => {
// //             if (!editor || !readyRef.current) {
// //                 return;
// //             }

// //             try {
// //                 const active = document.activeElement;
// //                 if (
// //                     active &&
// //                     active.tagName !== "IFRAME" &&
// //                     containerRef.current?.contains(active) &&
// //                     typeof active.blur === "function"
// //                 ) {
// //                     active.blur(); // fires the field's change event
// //                 }
// //             } catch {
// //                 /* ignore */
// //             }

// //             try {
// //                 const view = (editor.getEditing?.() || editor.getSelected?.())?.getView?.();
// //                 if (view && typeof view.disableEditing === "function") {
// //                     view.disableEditing();
// //                 }
// //             } catch {
// //                 /* ignore */
// //             }

// //             clearTimeout(changeTimer);
// //             changeTimer = null;
// //             emit();
// //             setTimeout(emit, 40);
// //         };

// //         const onOutsidePointerDown = (event) => {
// //             const host = containerRef.current;

// //             if (host && !host.contains(event.target)) {
// //                 commitPending();
// //             }
// //         };

// //         // Update the YouTube box while typing/pasting, not only after leaving the field.
// //         const onSettingsInput = (event) => {
// //             const target = event.target;

// //             if (target?.tagName !== "INPUT" || !target.closest?.(".gjs-trt-trait")) {
// //                 return;
// //             }

// //             const selected = editor?.getSelected?.();

// //             if (selected?.is?.("yt-embed")) {
// //                 selected.set("ytUrl", target.value);
// //             }
// //         };

// //         // The editor sits inside a scrolling modal. GrapesJS caches positions, so after
// //         // any scroll the text toolbar drifted away from the text. Re-measure on scroll.
// //         let mediaObserver = null;
// //         let syncMedia = () => {};

// //         let scrollFrame = 0;
// //         const refreshPositions = () => {
// //             cancelAnimationFrame(scrollFrame);
// //             scrollFrame = requestAnimationFrame(() => {
// //                 try {
// //                     editor?.refresh?.();
// //                     editor?.RichTextEditor?.updatePosition?.();
// //                 } catch {
// //                     /* editor may be gone */
// //                 }
// //             });
// //         };
// //         window.addEventListener("scroll", refreshPositions, true);
// //         window.addEventListener("resize", refreshPositions);

// //         const hostNode = containerRef.current;
// //         document.addEventListener("pointerdown", onOutsidePointerDown, true);
// //         hostNode.addEventListener("input", onSettingsInput);

// //         // Alt text is REQUIRED for every real image (upload, URL or asset pick) - without a popup.
// //         // The image is selected, the Settings (gear) panel opens on its "Alt text (required)" field,
// //         // and saving is blocked until it is filled in (utils/imageAltGuard.js).
// //         const updateAltState = (input) => {
// //             const missing = !String(input.value || "").trim();
// //             input.classList.toggle("hc-alt-missing", missing);
// //             const row = input.closest(".gjs-trt-trait");
// //             if (!row) {
// //                 return;
// //             }
// //             let message = row.querySelector(".hc-alt-msg");
// //             if (missing && !message) {
// //                 message = document.createElement("div");
// //                 message.className = "hc-alt-msg";
// //                 message.textContent = "Required: describe the image for SEO and accessibility.";
// //                 row.appendChild(message);
// //             } else if (!missing && message) {
// //                 message.remove();
// //             }
// //         };

// //         const decorateAltField = (focus = false) => {
// //             requestAnimationFrame(() => {
// //                 hostNode.querySelectorAll(".gjs-trt-trait").forEach((row) => {
// //                     const label = row.querySelector(".gjs-label");
// //                     const input = row.querySelector("input");

// //                     if (!label || !input || !/^alt/i.test(String(label.textContent || "").trim())) {
// //                         return;
// //                     }

// //                     label.textContent = "Alt text (required)";
// //                     input.placeholder = "Describe the image";
// //                     input.required = true;
// //                     updateAltState(input);

// //                     if (focus) {
// //                         input.focus();
// //                     }
// //                 });
// //             });
// //         };

// //         const onAltInput = (event) => {
// //             const target = event.target;
// //             const label = target?.closest?.(".gjs-trt-trait")?.querySelector?.(".gjs-label");

// //             if (target?.tagName === "INPUT" && /^alt/i.test(String(label?.textContent || "").trim())) {
// //                 updateAltState(target);
// //             }
// //         };

// //         const ensureAlt = (component) => {
// //             if (!readyRef.current) {
// //                 return;
// //             }

// //             const src = String(component.get("src") || "").trim();

// //             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
// //             // real image yet. Only real URLs need alt text.
// //             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
// //                 return;
// //             }

// //             if (String(component.getAttributes()?.alt || "").trim()) {
// //                 return;
// //             }

// //             setTimeout(() => {
// //                 try {
// //                     editor.select(component);
// //                     editor.Panels.getButton("views", "open-tm")?.set("active", true);
// //                 } catch {
// //                     /* ignore */
// //                 }

// //                 decorateAltField(true);
// //             }, 0);
// //         };

// //         hostNode.addEventListener("input", onAltInput);

// //         try {
// //             editor = grapesjs.init({
// //                 container: containerRef.current,
// //                                 height: containerRef.current.closest(".modal-fullscreen") ? "calc(100vh - 220px)" : "700px",
// //                 width: "auto",
// //                 fromElement: false,
// //                 storageManager: false,
// //                 components: initialHtml,
// //                 protectedCss: CANVAS_CSS,
// //                 canvas: { styles: [CANVAS_FONTS_URL] },
// //                 selectorManager: {
// //                     // Pick a state in the style panel (Classes > State), then change styles.
// //                     states: [
// //                         { name: "hover", label: "Hover (mouse over)" },
// //                         { name: "active", label: "Click (while pressed)" },
// //                         { name: "nth-of-type(2n)", label: "Even items (2nd, 4th...)" },
// //                         { name: "nth-of-type(2n+1)", label: "Odd items (1st, 3rd...)" },
// //                     ],
// //                 },
// //                 deviceManager: {
// //                     devices: [
// //                         { id: "desktop", name: "Desktop", width: "" },
// //                         { id: "tablet", name: "Tablet", width: "640px", widthMedia: "992px" },
// //                         { id: "mobile", name: "Mobile", width: "375px", widthMedia: "767px" },
// //                     ],
// //                 },
// //                 styleManager: {
// //                     sectors: [
// //                         {
// //                             id: "hc-text",
// //                             name: "Text - size, weight, line height, alignment (per device)",
// //                             open: true,
// //                             properties: [
// //                                 "font-size",
// //                                 "font-weight",
// //                                 "color",
// //                                 "text-align",
// //                                 "line-height",
// //                                 "letter-spacing",
// //                                 { extend: "font-family", options: FONT_OPTIONS },
// //                             ],
// //                         },
// //                         { name: "Spacing - padding / margin (per device)", open: true, properties: ["padding", "margin"] },
// //                         {
// //                             name: "Layout - columns, stacking, alignment (per device)",
// //                             open: false,
// //                             properties: [
// //                                 "display",
// //                                 "flex-direction",
// //                                 "flex-wrap",
// //                                 "justify-content",
// //                                 "align-items",
// //                                 "align-content",
// //                                 GAP_PROPERTY,
// //                                 "order",
// //                                 "flex",
// //                                 "align-self",
// //                             ],
// //                         },
// //                         {
// //                             name: "Size (per device)",
// //                             open: false,
// //                             properties: ["width", "max-width", "height", OBJECT_FIT_PROPERTY],
// //                         },
// //                         {
// //                             id: "hc-bg",
// //                             name: "Background and border",
// //                             open: false,
// //                             properties: ["background-color", "border-radius", "border"],
// //                         },
// //                     ],
// //                 },
// //                 assetManager: {
// //                     disableUpload: false,
// //                     uploadFile: async (event) => {
// //                         const files = event.dataTransfer ? event.dataTransfer.files : event.target.files;

// //                         for (const file of Array.from(files || [])) {
// //                             try {
// //                                 const { src, alt } = await uploadImageFile(file);
// //                                 altBySrc.set(src, alt);
// //                                 editor.AssetManager.add({ type: "image", src, name: file.name });
// //                             } catch (error) {
// //                                 console.error("[GrapesJS Upload] Upload failed:", error);
// //                                 if (typeof onEditorErrorRef.current === "function") {
// //                                     onEditorErrorRef.current(error);
// //                                 }
// //                             }
// //                         }
// //                     },
// //                 },
// //             });

// //             // The preview area is narrower than the real tablet / desktop breakpoints, so the
// //             // browser would switch tablet / mobile styles on by itself (even in "Desktop").
// //             // Decide it by the SELECTED device instead:
// //             //   Desktop -> no tablet/mobile rules, Tablet -> tablet rules, Mobile -> both.
// //             syncMedia = () => {
// //                 try {
// //                     const doc = editor.Canvas.getDocument?.();
// //                     if (!doc) {
// //                         return;
// //                     }

// //                     const device = editor.Devices.get(editor.getDevice());
// //                     const limit = parseInt(device?.get("widthMedia"), 10) || 0; // 0 = Desktop

// //                     doc.querySelectorAll("style").forEach((styleTag) => {
// //                         const match = (styleTag.textContent || "").match(
// //                             /^\s*@media[^{]*max-width:\s*(\d+)px/i
// //                         );

// //                         if (!match) {
// //                             return;
// //                         }

// //                         const active = limit > 0 && parseInt(match[1], 10) >= limit;

// //                         if (active) {
// //                             styleTag.removeAttribute("media");
// //                         } else {
// //                             styleTag.setAttribute("media", "not all");
// //                         }
// //                     });
// //                 } catch {
// //                     /* editor may be gone */
// //                 }
// //             };
// //             editor.on("change:device", () => {
// //                 requestAnimationFrame(() => syncMedia());

// //                 try {
// //                     const id = String(editor.getDevice() || "desktop").toLowerCase();
// //                     setDeviceHint(DEVICE_HINTS[id] || DEVICE_HINTS.desktop);
// //                 } catch {
// //                     /* hint only */
// //                 }
// //             });

// //             registerColorProps(editor);
// //             registerCustomTypes(editor);
// //             registerBlocks(editor, withTickIcon);
// //             registerRteActions(editor, withTickIcon);

// //             // "Show on devices" (Desktop / Tablet / Mobile) checkboxes for every element and image.
// //             registerDeviceVisibility(editor);

// //             // Saved content was parsed at init, before the custom "cell" / "table" types existed,
// // // so its cells were plain (not editable, not resizable). Parse it again now that they exist.
// // try {
// //     editor.Css.clear();
// //     editor.setComponents(initialHtml);
// //     editor.UndoManager.clear();
// // } catch (error) {
// //     console.error("GrapesJS re-parse error:", error);
// // }

// //             // Selecting a YouTube box jumps straight to the Settings panel (URL field).
// //             editor.on("component:selected", (component) => {
// //                 // A click on bold / link text inside a heading selects the heading itself,
// //                 // so Text align, size, colour... apply to the whole heading.
// //                 if (component && !editor.getEditing?.()) {
// //                     let parent = component.parent?.();

// //                     while (parent && !TEXT_BLOCK_TAGS.test(String(parent.get("tagName") || ""))) {
// //                         parent = parent.parent?.();
// //                     }

// //                     if (parent) {
// //                         editor.select(parent);
// //                         return;
// //                     }
// //                 }

// //                 if (component?.is?.("yt-embed")) {
// //                     try {
// //                         editor.Panels.getButton("views", "open-tm")?.set("active", true);
// //                     } catch {
// //                         /* ignore */
// //                     }
// //                 }
// //             });

// //             editor.on("component:styleUpdate", (component, property) => {
// //                 if (!property || property === "text-align") {
// //                     clearInnerAlign(component);

// //                     // On a button, the Text align buttons (left / center / right) move the button itself.
// //                     if (component?.is?.("hc-button")) {
// //                         applyButtonAlign(editor, component, component.getStyle?.()?.["text-align"]);
// //                     }
// //                 }
// //             });

// //             // Selecting an image shows its Settings field as "Alt text (required)".
// //             editor.on("component:selected", (component) => {
// //                 if (component?.is?.("image")) {
// //                     decorateAltField();
// //                 }
// //             });

// //             editor.on("component:update:src", (component) => {
// //                 if (component?.is?.("image")) {
// //                     ensureAlt(component);
// //                 }
// //             });
// //             editor.on("component:add", (component) => {
// //                 if (component?.is?.("image")) {
// //                     ensureAlt(component);
// //                 }
// //             });

// //             editor.on("change:changesCount", () => {
// //                 if (!readyRef.current) {
// //                     return;
// //                 }
// //                 clearTimeout(changeTimer);
// //                 changeTimer = setTimeout(emit, 300);
// //             });

// //             editor.on("rte:enable", () => requestAnimationFrame(refreshPositions));

// //             editor.on("load", () => {
// //                 // Show the global Button Style on the Primary / Secondary Button blocks.
// //                 // Preview only: this style tag lives inside the canvas and is never part of the saved content.
// //                 (async () => {
// //                     try {
// //                         const res = await api.get("/site-settings");
// //                         const doc = editor.Canvas.getDocument?.();
// //                         if (!doc?.head) {
// //                             return;
// //                         }
// //                         let tag = doc.getElementById("hc-global-buttons");
// //                         if (!tag) {
// //                             tag = doc.createElement("style");
// //                             tag.id = "hc-global-buttons";
// //                             doc.head.appendChild(tag);
// //                         }
// //                         // Without !important: the editor's own button settings (size, colour, position...) win over the global style.
// //                         tag.textContent = buildButtonCss(res?.data?.button_style).replace(/\s*!important/g, "");

// //                         // Global Font Sizes (Desktop / Mobile): preview only, like the button style above.
// //                         // The mobile part is its own tag that starts with @media, so syncMedia() switches it with the Desktop / Tablet / Mobile view.
// //                         const typo = buildTypographyCss(res?.data?.typography_scale, { important: false, split: true });
// //                         [["hc-global-type", typo.base], ["hc-global-type-mobile", typo.mobile]].forEach(([id, css]) => {
// //                             let typeTag = doc.getElementById(id);
// //                             if (!typeTag) {
// //                                 typeTag = doc.createElement("style");
// //                                 typeTag.id = id;
// //                                 doc.head.appendChild(typeTag);
// //                             }
// //                             typeTag.textContent = css;
// //                         });
// //                         syncMedia();
// //                     } catch {
// //                         /* preview only - ignore */
// //                     }
// //                 })();

// //                 // Open the Blocks panel by default so drag & drop is visible at once.
// //                 try {
// //                     editor.Panels.getButton("views", "open-blocks")?.set("active", true);
// //                 } catch {
// //                     /* default panel layout differs - ignore */
// //                 }

// //                 syncMedia();

// //                 try {
// //                     const canvasDoc = editor.Canvas.getDocument?.();
// //                     if (canvasDoc?.documentElement && typeof MutationObserver !== "undefined") {
// //                         mediaObserver = new MutationObserver(() => requestAnimationFrame(() => syncMedia()));
// //                         mediaObserver.observe(canvasDoc.documentElement, {
// //                             childList: true,
// //                             subtree: true,
// //                             characterData: true,
// //                         });
// //                     }
// //                 } catch {
// //                     /* ignore */
// //                 }

// //                 clearTimeout(readyTimer);
// //                 readyTimer = setTimeout(() => {
// //                     readyRef.current = true;
// //                 }, 400);
// //             });

// //             editorRef.current = editor;
// //                         setEditorInstance(editor);
// //             // Re-measure the canvas when the tab pane / modal becomes visible.
// //             if (typeof ResizeObserver !== "undefined") {
// //                 resizeObserver = new ResizeObserver(() => {
// //                     try {
// //                         editor.refresh();
// //                     } catch {
// //                         /* editor may already be destroyed */
// //                     }
// //                 });
// //                 resizeObserver.observe(containerRef.current);
// //             }
// //         } catch (error) {
// //             console.error("GrapesJS error:", error);
// //             if (typeof onEditorErrorRef.current === "function") {
// //                 onEditorErrorRef.current(error);
// //             }
// //         }

// //         return () => {
// //             clearTimeout(readyTimer);

// //             document.removeEventListener("pointerdown", onOutsidePointerDown, true);
// //             hostNode?.removeEventListener("input", onSettingsInput);
// //             hostNode?.removeEventListener("input", onAltInput);
// //             window.removeEventListener("scroll", refreshPositions, true);
// //             window.removeEventListener("resize", refreshPositions);
// //             mediaObserver?.disconnect();
// //             cancelAnimationFrame(scrollFrame);

// //             // Commit the last edit so nothing is lost when the modal closes.
// //             commitPending();

// //             resizeObserver?.disconnect();
// //             readyRef.current = false;
// //             editorRef.current = null;
// //             setEditorInstance(null);

// //             try {
// //                 editor?.destroy();
// //             } catch {
// //                 /* ignore */
// //             }
// //         };
// //         // withTickIcon only decides which blocks exist; it never changes at runtime.
// //         // eslint-disable-next-line react-hooks/exhaustive-deps
// //     }, [shouldMountEditor]);

// //     // Parent replaced the value from outside (e.g. another city was opened).
// //     useEffect(() => {
// //         const editor = editorRef.current;
// //         const incoming = typeof pageData === "string" ? pageData : "";

// //         if (!editor || incoming === lastEmittedRef.current) {
// //             return;
// //         }

// //         lastEmittedRef.current = incoming;
// //         readyRef.current = false;

// //         try {
// //             editor.Css.clear();
// //             editor.setComponents(prepareLoadedHtml(incoming));
// //             editor.UndoManager.clear();
// //         } catch (error) {
// //             console.error("GrapesJS load error:", error);
// //         }

// //         setTimeout(() => {
// //             if (editorRef.current === editor) {
// //                 readyRef.current = true;
// //             }
// //         }, 400);
// //     }, [pageData]);

// //     return (
// //         <div ref={mountRef} className="grapes-editor-component-host">
// //             <style>{EDITOR_UI_CSS}</style>
// //             {shouldMountEditor && (
// //                 <div
// //                     style={{
// //                         background: "#fff4ec",
// //                         border: "1px solid #ff914d",
// //                         borderRadius: 6,
// //                         padding: "6px 12px",
// //                         marginBottom: 6,
// //                         fontSize: 13,
// //                     }}
// //                 >
// //                     <b>Style panel is editing:</b> {deviceHint}. Change the device with the Desktop / Tablet / Mobile switch at the top of the editor.
// //                 </div>
// //             )}
// //             <GrapesTableTools editor={editorInstance} />
// //             {shouldMountEditor && <div ref={containerRef} />}
// //         </div>
// //     );
// // };

// // export default GrapesEditorComponent;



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
// import { buildButtonCss } from "@/utils/buttonStyles";
// import { buildTypographyCss } from "@/utils/typographyScale";
// import { registerDeviceVisibility } from "@/utils/grapesDeviceVisibility";
// import GrapesTableTools from "./GrapesTableTools";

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

// // Default look of a Quote (blockquote). The website CSS has no blockquote style, so the look is saved
// // as inline style - then the Quote looks the same on the website as in the editor.
// const QUOTE_STYLE =
//     "border-left:4px solid #ff914d;margin:24px 0;padding:12px 20px;background:#fff7f1;color:#444444;font-style:italic;";

// // Settings (gear) fields of a Button.
// const LINK_TARGET_OPTIONS = [
//     { id: "_self", label: "Current window" },
//     { id: "_blank", label: "New window (new tab)" },
// ].map((option) => ({ ...option, value: option.id, name: option.label }));
// const BUTTON_ALIGN_OPTIONS = [
//     { id: "", label: "Choose..." },
//     { id: "left", label: "Left" },
//     { id: "center", label: "Center" },
//     { id: "right", label: "Right" },
// ].map((option) => ({ ...option, value: option.id, name: option.label }));

// // The hc-btn / hc-btn-primary / hc-btn-secondary classes are marked "private", so the Style panel
// // writes the changes (font size, colours, padding, alignment...) to THIS button only, and not to the
// // shared class rule that every button uses.
// const privatizeButtonSelectors = (component) => {
//     try {
//         component?.getSelectors?.()?.forEach?.((selector) => {
//             if (/^hc-btn/.test(String(selector.get?.("name") || ""))) {
//                 selector.set("private", true);
//             }
//         });
//     } catch {
//         /* ignore */
//     }
// };

// // Writes CSS onto ONE component for the device selected at the top of the editor
// // (Desktop = base, Tablet / Mobile = their media rule). Existing styles of the component are kept.
// const setStyleFor = (editor, component, styles) => {
//     const id = component.getId();
//     const existing = editor.Css.getIdRule(id)?.getStyle?.() || {};
//     editor.Css.setIdRule(id, { ...existing, ...styles });
// };

// // Left / Center / Right for a button (the button is a block as wide as its text, with auto margins).
// const applyButtonAlign = (editor, component, value) => {
//     try {
//         if (!["left", "center", "right"].includes(value)) {
//             return;
//         }
//         setStyleFor(editor, component, {
//             display: "block",
//             width: "fit-content",
//             "margin-left": value === "left" ? "0" : "auto",
//             "margin-right": value === "right" ? "0" : "auto",
//         });
//     } catch {
//         /* ignore */
//     }
// };

// // ---- Table: add / delete rows and columns, set column width and row height ------------
// const tagOf = (component) => String(component?.get?.("tagName") || "").toLowerCase();

// const tableOf = (component) => {
//     let node = component;
//     while (node && tagOf(node) !== "table") {
//         node = node.parent?.();
//     }
//     return node || null;
// };

// // Rows of a table (model based, skips tables nested inside cells).
// const rowsOf = (table) => {
//     const rows = [];
//     const walk = (node) => {
//         node.components().forEach((child) => {
//             if (tagOf(child) === "tr") rows.push(child);
//             else if (tagOf(child) !== "table") walk(child);
//         });
//     };
//     if (table) walk(table);
//     return rows;
// };

// const tableAction = (cell, action) => {
//     const row = cell?.parent?.();
//     const section = row?.parent?.();
//     const table = tableOf(cell);
//     if (!row || !section || !table) {
//         return;
//     }

//     const cells = row.components();
//     const index = cells.indexOf(cell);
//     const newCell = (tag, reference) => {
//         const style = { ...(reference?.getStyle?.() || {}) };
//         delete style.width;
//         delete style.height;
//         return { type: "cell", tagName: tag, content: tag === "th" ? "Heading" : "Cell", style };
//     };

//     if (action === "row-above" || action === "row-below") {
//         const below = action === "row-below";
//         const inHead = tagOf(section) === "thead";
//         let target = section;
//         let at = section.components().indexOf(row) + (below ? 1 : 0);

//         if (inHead && below) {
//             const body = table.components().find((child) => tagOf(child) === "tbody");
//             if (body) {
//                 target = body;
//                 at = 0;
//             }
//         }

//         const tag = inHead && target === section ? "th" : "td";
//         target.components().add(
//             {
//                 tagName: "tr",
//                 components: cells.map((_, i) => newCell(tag, cells.at(i))),
//             },
//             { at }
//         );
//         return;
//     }

//     if (action === "col-left" || action === "col-right") {
//         const right = action === "col-right";
//         rowsOf(table).forEach((tr) => {
//             const rowCells = tr.components();
//             const reference = rowCells.at(Math.min(index, rowCells.length - 1));
//             if (!reference) {
//                 return;
//             }
//             rowCells.add(newCell(tagOf(reference) || "td", reference), { at: index + (right ? 1 : 0) });
//         });
//         return;
//     }

//     if (action === "row-delete") {
//         if (rowsOf(table).length > 1) {
//             row.remove();
//         }
//         return;
//     }

//     if (action === "col-delete") {
//         if (cells.length > 1) {
//             rowsOf(table).forEach((tr) => tr.components().at(index)?.remove());
//         }
//     }
// };

// const toCssSize = (value) => {
//     const text = String(value || "").trim();
//     if (!text) {
//         return "";
//     }
//     if (/^\d+(\.\d+)?$/.test(text)) {
//         return `${text}px`;
//     }
//     return /^\d+(\.\d+)?(px|%|rem|em|vw|vh)$/i.test(text) ? text : "";
// };

// // Colour field with a real colour picker (native, so it is never cut off by the side panel) plus a text box.
// const toHex = (value) => {
//     try {
//         const ctx = document.createElement("canvas").getContext("2d");
//         ctx.fillStyle = "#000000";
//         ctx.fillStyle = String(value || "");
//         const out = ctx.fillStyle;
//         return /^#[0-9a-f]{6}$/i.test(out) ? out : "#000000";
//     } catch {
//         return "#000000";
//     }
// };

// const registerColorProps = (editor) => {
//     try {
//         const sm = editor.StyleManager;
//         if (typeof sm?.addType !== "function") {
//             return;
//         }

//         sm.addType("hc-color", {
//             create({ change }) {
//                 const el = document.createElement("div");
//                 el.className = "hc-color-field";
//                 el.innerHTML = '<input type="color" class="hc-color-swatch" /><input type="text" class="hc-color-text" placeholder="e.g. #ff914d" />';
//                 const swatch = el.querySelector(".hc-color-swatch");
//                 const text = el.querySelector(".hc-color-text");
//                 swatch.addEventListener("input", (event) => {
//                     text.value = swatch.value;
//                     change({ event, partial: true });
//                 });
//                 swatch.addEventListener("change", (event) => change({ event }));
//                 text.addEventListener("change", (event) => {
//                     swatch.value = toHex(text.value);
//                     change({ event });
//                 });
//                 return el;
//             },
//             emit({ updateStyle }, { event, partial }) {
//                 updateStyle(event.target.value, { partial });
//             },
//             update({ value, el }) {
//                 const text = el.querySelector(".hc-color-text");
//                 const swatch = el.querySelector(".hc-color-swatch");
//                 if (text) text.value = value || "";
//                 if (swatch) swatch.value = toHex(value);
//             },
//             destroy() {},
//         });

//         [
//             ["hc-text", "color", 1],
//             ["hc-bg", "background-color", 0],
//         ].forEach(([sector, property, at]) => {
//             sm.removeProperty(sector, property);
//             sm.addProperty(sector, { extend: property, type: "hc-color" }, { at });
//         });
//     } catch (error) {
//         console.warn("[GrapesJS] colour field not replaced:", error);
//     }
// };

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


// // ---- Responsive Style Manager (Task 19 / 20) ----------------------------------------------
// // Every property below is stored for the device selected at the top of the editor:
// // Desktop = base style (all screens), Tablet = up to 992px, Mobile = up to 767px.
// const GAP_PROPERTY = {
//     property: "gap",
//     label: "Gap (space between items)",
//     type: "number",
//     units: ["px", "rem", "%"],
//     default: "0",
//     min: 0,
//     requires: { display: ["flex", "grid"] },
// };
// const OBJECT_FIT_OPTIONS = [
//     { id: "fill", label: "Stretch" },
//     { id: "cover", label: "Cover (crop to fill)" },
//     { id: "contain", label: "Contain (whole image)" },
//     { id: "none", label: "Original size" },
// ].map((option) => ({ ...option, value: option.id, name: option.label }));
// const OBJECT_FIT_PROPERTY = {
//     property: "object-fit",
//     label: "Image fit",
//     type: "select",
//     default: "fill",
//     options: OBJECT_FIT_OPTIONS,
// };
// const DEVICE_HINTS = {
//     desktop: "Desktop - base styles, apply to every screen unless Tablet / Mobile is set",
//     tablet: "Tablet - only screens up to 992px wide",
//     mobile: "Mobile - only screens up to 767px wide",
// };

// /* ------------------------------------------------------------------ */
// /* Helpers                                                              */
// /* ------------------------------------------------------------------ */
// const CANVAS_CSS = `
// * { box-sizing: border-box; }
// body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
// img:not([src^="data:image/svg+xml"]) { max-width: 100% !important; min-width: 0 !important; height: auto !important; }
// figure, picture { display: block !important; float: none !important; max-width: 100% !important; margin-left: auto !important; margin-right: auto !important; text-align: center; }
// figure > img, picture > img { display: inline-block; }
// a.hc-btn { text-decoration: none; }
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
// img[src]:not([src^="data:"]):not([alt]), img[src]:not([src^="data:"])[alt=""] { outline: 3px solid #dc3545 !important; outline-offset: 2px; }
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
// .grapes-editor-component-host input.hc-alt-missing { border: 2px solid #dc3545 !important; }
// .grapes-editor-component-host .hc-alt-msg { color: #ff8a8a; font-size: 12px; margin-top: 4px; width: 100%; }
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
// .grapes-editor-component-host .gjs-trt-trait input[type="checkbox"] { -webkit-appearance: checkbox !important; appearance: auto !important; width: 16px !important; height: 16px !important; min-height: 0 !important; margin: 0 !important; opacity: 1 !important; position: static !important; background: #fff !important; accent-color: #ff914d; cursor: pointer; }
// .grapes-editor-component-host .gjs-trt-trait label { color: inherit; }
// .grapes-editor-component-host .hc-color-field { display: flex; gap: 6px; align-items: center; width: 100%; }
// .grapes-editor-component-host .hc-color-field input[type="color"] { flex: none; width: 42px !important; height: 30px !important; min-height: 0 !important; padding: 0 !important; border: 1px solid #666 !important; background: none !important; cursor: pointer; }
// .grapes-editor-component-host .hc-color-field input[type="text"] { flex: 1; min-width: 0; }
// .grapes-editor-component-host .gjs-frame-wrapper { max-width: 100% !important; }
// .modal-fullscreen .modal-content:has(.grapes-editor-component-host) > form { flex: 1; min-height: 0; overflow-y: auto; }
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
//                   .replace(/<style[^>]*data-hc-btn[^>]*>[\s\S]*?<\/style>/gi, "")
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
//  * Upload flow: WebP compression -> POST /cms-parent-child/upload-image -> returns the final image URL.
//  * There is NO alt-text popup: alt text is typed in the image's Settings (gear) panel, where it is
//  * required, and saving is blocked while it is empty (utils/imageAltGuard.js). The upload API still wants
//  * some text for the media library, so it gets a name made from the file name.
//  */
// const uploadImageFile = async (file) => {
//     const altText = String(file?.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";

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

//     return { src: normalizeMediaUrl(finalUrl), alt: "" };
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

//     // Quote: the website has no blockquote style, so give every quote its quoted look (left bar, tint,
//     // italic). Anything chosen in the editor for the quote is kept.
//     body.querySelectorAll("blockquote").forEach((quote) => {
//         const hasLook =
//             quote.style.borderLeftWidth || quote.style.borderLeftStyle || quote.style.border || quote.style.background || quote.style.backgroundColor;
//         if (!hasLook) {
//             const own = (quote.getAttribute("style") || "").trim().replace(/;?$/, ";");
//             quote.setAttribute("style", `${QUOTE_STYLE}${own === ";" ? "" : own}`);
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

//     // The global Button Style sets these with !important, so anything chosen for a button in the editor
//     // needs !important too - this is what lets the editor set the properties of its own buttons.
//     body.querySelectorAll(".hc-btn[style]").forEach((el) => {
//         [
//             "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
//             "background", "background-color", "background-image",
//             "border", "border-color", "border-width", "border-style", "border-radius",
//             "box-shadow", "text-decoration",
//         ].forEach((prop) => {
//             const value = el.style.getPropertyValue(prop);
//             if (value && !el.style.getPropertyPriority(prop)) {
//                 el.style.setProperty(prop, value, "important");
//             }
//         });
//     });

//     // A button without a real link must not point to "https://" (the browser blocks that URL).
//     body.querySelectorAll("a.hc-btn").forEach((btn) => {
//         const href = (btn.getAttribute("href") || "").trim();
//         if (!btn.style.getPropertyValue("text-decoration")) {
//             btn.style.setProperty("text-decoration", "none", "important");
//         }
//         if (!href || /^https?:\/\/$/i.test(href)) {
//             btn.removeAttribute("href");
//             btn.removeAttribute("target");
//             btn.removeAttribute("rel");
//         }
//     });

//     // Open in: current window = no target; new window = _blank with a safe rel.
//     body.querySelectorAll("a[target]").forEach((link) => {
//         const target = link.getAttribute("target");
//         if (!target || target === "_self") {
//             link.removeAttribute("target");
//         } else if (target === "_blank" && !link.getAttribute("rel")) {
//             link.setAttribute("rel", "noopener noreferrer");
//         }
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
//     // The website draws a sliding underline bar under every link in the content (a::after). A button must not have it.
//     const buttonFix = /class="[^"]*\bhc-btn\b/.test(clean)
//         ? '<style data-hc-btn="1">a.hc-btn::after,a.hc-btn:hover::after{content:none !important;display:none !important;width:0 !important;}a.hc-btn{text-decoration:none !important;}</style>'
//         : "";
//     return `${clean}${fontImportTag(clean)}${buttonFix}`;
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

//     // Quote: edited as one text block, like a heading.
//     editor.Components.addType("blockquote", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "BLOCKQUOTE",
//     });

//     // Button (Primary / Secondary block): a link with its own Settings fields - Link URL, Open link in,
//     // Button position - and its own style. The global Button Style is only the starting look.
//     editor.Components.addType("hc-button", {
//         extend: "link",
//         isComponent: (el) =>
//             el?.tagName === "A" && el.classList?.contains("hc-btn") ? { type: "hc-button" } : false,
//         model: {
//             defaults: {
//                 traits: [
//                     {
//                         type: "text",
//                         name: "href",
//                         label: "Link URL",
//                         placeholder: "https://example.com or /contact-us",
//                     },
//                     {
//                         type: "select",
//                         name: "target",
//                         label: "Open link in",
//                         options: LINK_TARGET_OPTIONS,
//                     },
//                     { type: "text", name: "title", label: "Title (tooltip)" },
//                     {
//                         type: "select",
//                         name: "hcBtnAlign",
//                         label: "Button position",
//                         changeProp: true,
//                         options: BUTTON_ALIGN_OPTIONS,
//                     },
//                 ],
//             },
//             init() {
//                 privatizeButtonSelectors(this);

//                 // Left / Center / Right for the device selected at the top of the editor.
//                 this.on("change:hcBtnAlign", () => {
//                     const value = this.get("hcBtnAlign");
//                     if (!value) {
//                         return;
//                     }
//                     applyButtonAlign(editor, this, value);
//                     setTimeout(() => this.set("hcBtnAlign", ""), 0);
//                 });
//             },
//         },
//     });

//     // Table cells become editable text, so you can type straight into them.
//     const TABLE_COMMANDS = {
//         "hc-row-above": "row-above",
//         "hc-row-below": "row-below",
//         "hc-col-left": "col-left",
//         "hc-col-right": "col-right",
//         "hc-row-delete": "row-delete",
//         "hc-col-delete": "col-delete",
//     };
//     Object.entries(TABLE_COMMANDS).forEach(([name, action]) => {
//         editor.Commands.add(name, {
//             run(ed) {
//                 const selected = ed.getSelected();
//                 if (selected) tableAction(selected, action);
//             },
//         });
//     });
//     // Whole table selected: add at the end.
//     editor.Commands.add("hc-table-row-end", {
//         run(ed) {
//             const table = tableOf(ed.getSelected());
//             const rows = rowsOf(table);
//             const last = rows[rows.length - 1]?.components().at(0);
//             if (last) tableAction(last, "row-below");
//         },
//     });
//     editor.Commands.add("hc-table-col-end", {
//         run(ed) {
//             const table = tableOf(ed.getSelected());
//             const first = rowsOf(table)[0];
//             const last = first?.components().at(first.components().length - 1);
//             if (last) tableAction(last, "col-right");
//         },
//     });

//     const tableButton = (text, command) => ({ type: "button", text, full: true, command });

//     editor.Components.addType("cell", {
//         extend: "text",
//         isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
//         model: {
//             defaults: {
//                 // Drag the right edge (column width) or bottom edge (row height) of a selected cell.
//                                 // Resizing is done by dragging cell borders (GrapesTableTools).
//                 resizable: false,
//                 traits: [
//                     tableButton("Add row above", "hc-row-above"),
//                     tableButton("Add row below", "hc-row-below"),
//                     tableButton("Add column on the left", "hc-col-left"),
//                     tableButton("Add column on the right", "hc-col-right"),
//                     tableButton("Delete this row", "hc-row-delete"),
//                     tableButton("Delete this column", "hc-col-delete"),
//                     {
//                         type: "text",
//                         name: "hcColWidth",
//                         label: "Column width",
//                         placeholder: "e.g. 200 or 30%",
//                         changeProp: true,
//                     },
//                     {
//                         type: "text",
//                         name: "hcRowHeight",
//                         label: "Row height",
//                         placeholder: "e.g. 80",
//                         changeProp: true,
//                     },
//                 ],
//             },
//             init() {
//                 this.on("change:hcColWidth", () => {
//                     const width = toCssSize(this.get("hcColWidth"));
//                     const row = this.parent?.();
//                     const table = tableOf(this);
//                     if (!width || !row || !table) return;
//                     const index = row.components().indexOf(this);
//                     try {
//                         rowsOf(table).forEach((tr) => {
//                             const target = tr.components().at(index);
//                             if (target) setStyleFor(editor, target, { width });
//                         });
//                     } catch {
//                         /* ignore */
//                     }
//                 });
//                 this.on("change:hcRowHeight", () => {
//                     const height = toCssSize(this.get("hcRowHeight"));
//                     const row = this.parent?.();
//                     if (!height || !row) return;
//                     try {
//                         setStyleFor(editor, row, { height });
//                     } catch {
//                         /* ignore */
//                     }
//                 });
//             },
//         },
//     });

//     // Whole table selected (click the table border / use the layer manager): add at the end.
//     editor.Components.addType("table", {
//         extend: "table",
//         model: {
//             defaults: {
//                 traits: [
//                     tableButton("Add row at the end", "hc-table-row-end"),
//                     tableButton("Add column at the end", "hc-table-col-end"),
//                 ],
//             },
//         },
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
//             // A button is itself the link. A link inside the button text would be underlined and
//             // would not use the button's settings, so send the user to the Settings panel instead.
//             if (instance.el?.tagName === "A" || instance.el?.closest?.("a.hc-btn")) {
//                 window.alert(
//                     "This is a button. Click the button once, open Settings (gear icon) and use \"Link URL\" and \"Open link in\". Do not use Link inside the button text."
//                 );
//                 return;
//             }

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
//         content: `<blockquote style="${QUOTE_STYLE}">Quote text</blockquote>`,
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
//             type: "hc-button",
//             classes: ["hc-btn", "hc-btn-primary"],
//             content: "Get Free Estimate",
//             attributes: { href: "" },
//         },
//     });
//     blocks.add("button-secondary", {
//         label: "Secondary Button",
//         category: "Buttons",
//         content: {
//             type: "hc-button",
//             classes: ["hc-btn", "hc-btn-secondary"],
//             content: "Learn More",
//             attributes: { href: "" },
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
//     const [deviceHint, setDeviceHint] = useState(DEVICE_HINTS.desktop);
//         const [editorInstance, setEditorInstance] = useState(null);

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

//         // Alt text is REQUIRED for every real image (upload, URL or asset pick) - without a popup.
//         // The image is selected, the Settings (gear) panel opens on its "Alt text (required)" field,
//         // and saving is blocked until it is filled in (utils/imageAltGuard.js).
//         const updateAltState = (input) => {
//             const missing = !String(input.value || "").trim();
//             input.classList.toggle("hc-alt-missing", missing);
//             const row = input.closest(".gjs-trt-trait");
//             if (!row) {
//                 return;
//             }
//             let message = row.querySelector(".hc-alt-msg");
//             if (missing && !message) {
//                 message = document.createElement("div");
//                 message.className = "hc-alt-msg";
//                 message.textContent = "Required: describe the image for SEO and accessibility.";
//                 row.appendChild(message);
//             } else if (!missing && message) {
//                 message.remove();
//             }
//         };

//         const decorateAltField = (focus = false) => {
//             requestAnimationFrame(() => {
//                 hostNode.querySelectorAll(".gjs-trt-trait").forEach((row) => {
//                     const label = row.querySelector(".gjs-label");
//                     const input = row.querySelector("input");

//                     if (!label || !input || !/^alt/i.test(String(label.textContent || "").trim())) {
//                         return;
//                     }

//                     label.textContent = "Alt text (required)";
//                     input.placeholder = "Describe the image";
//                     input.required = true;
//                     updateAltState(input);

//                     if (focus) {
//                         input.focus();
//                     }
//                 });
//             });
//         };

//         const onAltInput = (event) => {
//             const target = event.target;
//             const label = target?.closest?.(".gjs-trt-trait")?.querySelector?.(".gjs-label");

//             if (target?.tagName === "INPUT" && /^alt/i.test(String(label?.textContent || "").trim())) {
//                 updateAltState(target);
//             }
//         };

//         const ensureAlt = (component) => {
//             if (!readyRef.current) {
//                 return;
//             }

//             const src = String(component.get("src") || "").trim();

//             // The empty "drop an image" placeholder is <svg> markup / a data: URI - it is not a
//             // real image yet. Only real URLs need alt text.
//             if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) {
//                 return;
//             }

//             if (String(component.getAttributes()?.alt || "").trim()) {
//                 return;
//             }

//             setTimeout(() => {
//                 try {
//                     editor.select(component);
//                     editor.Panels.getButton("views", "open-tm")?.set("active", true);
//                 } catch {
//                     /* ignore */
//                 }

//                 decorateAltField(true);
//             }, 0);
//         };

//         hostNode.addEventListener("input", onAltInput);

//         try {
//             editor = grapesjs.init({
//                 container: containerRef.current,
//                                 height: containerRef.current.closest(".modal-fullscreen") ? "calc(100vh - 220px)" : "700px",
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
//                             id: "hc-text",
//                             name: "Text - size, weight, line height, alignment (per device)",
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
//                         { name: "Spacing - padding / margin (per device)", open: true, properties: ["padding", "margin"] },
//                         {
//                             name: "Layout - columns, stacking, alignment (per device)",
//                             open: false,
//                             properties: [
//                                 "display",
//                                 "flex-direction",
//                                 "flex-wrap",
//                                 "justify-content",
//                                 "align-items",
//                                 "align-content",
//                                 GAP_PROPERTY,
//                                 "order",
//                                 "flex",
//                                 "align-self",
//                             ],
//                         },
//                         {
//                             name: "Size (per device)",
//                             open: false,
//                             properties: ["width", "max-width", "height", OBJECT_FIT_PROPERTY],
//                         },
//                         {
//                             id: "hc-bg",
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
//                                 editor.AssetManager.add({ type: "image", src, name: file.name });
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
//             editor.on("change:device", () => {
//                 requestAnimationFrame(() => syncMedia());

//                 try {
//                     const id = String(editor.getDevice() || "desktop").toLowerCase();
//                     setDeviceHint(DEVICE_HINTS[id] || DEVICE_HINTS.desktop);
//                 } catch {
//                     /* hint only */
//                 }
//             });

//             registerColorProps(editor);
//             registerCustomTypes(editor);
//             registerBlocks(editor, withTickIcon);
//             registerRteActions(editor, withTickIcon);

//             // "Show on devices" (Desktop / Tablet / Mobile) checkboxes for every element and image.
//             registerDeviceVisibility(editor);

//             // Saved content was parsed at init, before the custom "cell" / "table" types existed,
// // so its cells were plain (not editable, not resizable). Parse it again now that they exist.
// try {
//     editor.Css.clear();
//     editor.setComponents(initialHtml);
//     editor.UndoManager.clear();
// } catch (error) {
//     console.error("GrapesJS re-parse error:", error);
// }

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

//                     // On a button, the Text align buttons (left / center / right) move the button itself.
//                     if (component?.is?.("hc-button")) {
//                         applyButtonAlign(editor, component, component.getStyle?.()?.["text-align"]);
//                     }
//                 }
//             });

//             // Selecting an image shows its Settings field as "Alt text (required)".
//             editor.on("component:selected", (component) => {
//                 if (component?.is?.("image")) {
//                     decorateAltField();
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
//                         // Without !important: the editor's own button settings (size, colour, position...) win over the global style.
//                         tag.textContent = buildButtonCss(res?.data?.button_style).replace(/\s*!important/g, "");

//                         // Global Font Sizes (Desktop / Mobile): preview only, like the button style above.
//                         // The mobile part is its own tag that starts with @media, so syncMedia() switches it with the Desktop / Tablet / Mobile view.
//                         const typo = buildTypographyCss(res?.data?.typography_scale, { split: true });
//                         [["hc-global-type", typo.base], ["hc-global-type-mobile", typo.mobile]].forEach(([id, css]) => {
//                             let typeTag = doc.getElementById(id);
//                             if (!typeTag) {
//                                 typeTag = doc.createElement("style");
//                                 typeTag.id = id;
//                                 doc.head.appendChild(typeTag);
//                             }
//                             typeTag.textContent = css;
//                         });
//                         syncMedia();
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
//                         setEditorInstance(editor);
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
//             hostNode?.removeEventListener("input", onAltInput);
//             window.removeEventListener("scroll", refreshPositions, true);
//             window.removeEventListener("resize", refreshPositions);
//             mediaObserver?.disconnect();
//             cancelAnimationFrame(scrollFrame);

//             // Commit the last edit so nothing is lost when the modal closes.
//             commitPending();

//             resizeObserver?.disconnect();
//             readyRef.current = false;
//             editorRef.current = null;
//             setEditorInstance(null);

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
//             {shouldMountEditor && (
//                 <div
//                     style={{
//                         background: "#fff4ec",
//                         border: "1px solid #ff914d",
//                         borderRadius: 6,
//                         padding: "6px 12px",
//                         marginBottom: 6,
//                         fontSize: 13,
//                     }}
//                 >
//                     <b>Style panel is editing:</b> {deviceHint}. Change the device with the Desktop / Tablet / Mobile switch at the top of the editor.
//                 </div>
//             )}
//             <GrapesTableTools editor={editorInstance} />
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
import { buildTypographyCss } from "@/utils/typographyScale";
import { pickFont, fontStack, googleFontsHref } from "@/utils/typographyFonts";
import { registerDeviceVisibility } from "@/utils/grapesDeviceVisibility";
import GrapesTableTools from "./GrapesTableTools";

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

// Default look of a Quote (blockquote). The website CSS has no blockquote style, so the look is saved
// as inline style - then the Quote looks the same on the website as in the editor.
const QUOTE_STYLE =
    "border-left:4px solid #ff914d;margin:24px 0;padding:12px 20px;background:#fff7f1;color:#444444;font-style:italic;";

// Settings (gear) fields of a Button.
const LINK_TARGET_OPTIONS = [
    { id: "_self", label: "Current window" },
    { id: "_blank", label: "New window (new tab)" },
].map((option) => ({ ...option, value: option.id, name: option.label }));
const BUTTON_ALIGN_OPTIONS = [
    { id: "", label: "Choose..." },
    { id: "left", label: "Left" },
    { id: "center", label: "Center" },
    { id: "right", label: "Right" },
].map((option) => ({ ...option, value: option.id, name: option.label }));

// The hc-btn / hc-btn-primary / hc-btn-secondary classes are marked "private", so the Style panel
// writes the changes (font size, colours, padding, alignment...) to THIS button only, and not to the
// shared class rule that every button uses.
const privatizeButtonSelectors = (component) => {
    try {
        component?.getSelectors?.()?.forEach?.((selector) => {
            if (/^hc-btn/.test(String(selector.get?.("name") || ""))) {
                selector.set("private", true);
            }
        });
    } catch {
        /* ignore */
    }
};

// Writes CSS onto ONE component for the device selected at the top of the editor
// (Desktop = base, Tablet / Mobile = their media rule). Existing styles of the component are kept.
const setStyleFor = (editor, component, styles) => {
    const id = component.getId();
    const existing = editor.Css.getIdRule(id)?.getStyle?.() || {};
    editor.Css.setIdRule(id, { ...existing, ...styles });
};

// Left / Center / Right for a button (the button is a block as wide as its text, with auto margins).
const applyButtonAlign = (editor, component, value) => {
    try {
        if (!["left", "center", "right"].includes(value)) {
            return;
        }
        setStyleFor(editor, component, {
            display: "block",
            width: "fit-content",
            "margin-left": value === "left" ? "0" : "auto",
            "margin-right": value === "right" ? "0" : "auto",
        });
    } catch {
        /* ignore */
    }
};

// ---- Image alignment (Settings > Image alignment, or the Text align buttons) ----------
const IMAGE_ALIGN_STYLES = {
    left: { float: "none", display: "block", "margin-left": "0", "margin-right": "auto" },
    center: { float: "none", display: "block", "margin-left": "auto", "margin-right": "auto" },
    right: { float: "none", display: "block", "margin-left": "auto", "margin-right": "0" },
    "wrap-left": { float: "left", display: "block", "margin-left": "0", "margin-right": "20px", "margin-top": "4px", "margin-bottom": "12px" },
    "wrap-right": { float: "right", display: "block", "margin-left": "20px", "margin-right": "0", "margin-top": "4px", "margin-bottom": "12px" },
};

const applyImageAlign = (editor, component, value) => {
    if (IMAGE_ALIGN_STYLES[value]) setStyleFor(editor, component, IMAGE_ALIGN_STYLES[value]);
};

// ---- Table: add / delete rows and columns, set column width and row height ------------
const tagOf = (component) => String(component?.get?.("tagName") || "").toLowerCase();

const tableOf = (component) => {
    let node = component;
    while (node && tagOf(node) !== "table") {
        node = node.parent?.();
    }
    return node || null;
};

// Rows of a table (model based, skips tables nested inside cells).
const rowsOf = (table) => {
    const rows = [];
    const walk = (node) => {
        node.components().forEach((child) => {
            if (tagOf(child) === "tr") rows.push(child);
            else if (tagOf(child) !== "table") walk(child);
        });
    };
    if (table) walk(table);
    return rows;
};

const tableAction = (cell, action) => {
    const row = cell?.parent?.();
    const section = row?.parent?.();
    const table = tableOf(cell);
    if (!row || !section || !table) {
        return;
    }

    const cells = row.components();
    const index = cells.indexOf(cell);
    const newCell = (tag, reference) => {
        const style = { ...(reference?.getStyle?.() || {}) };
        delete style.width;
        delete style.height;
        return { type: "cell", tagName: tag, content: tag === "th" ? "Heading" : "Cell", style };
    };

    if (action === "row-above" || action === "row-below") {
        const below = action === "row-below";
        const inHead = tagOf(section) === "thead";
        let target = section;
        let at = section.components().indexOf(row) + (below ? 1 : 0);

        if (inHead && below) {
            const body = table.components().find((child) => tagOf(child) === "tbody");
            if (body) {
                target = body;
                at = 0;
            }
        }

        const tag = inHead && target === section ? "th" : "td";
        target.components().add(
            {
                tagName: "tr",
                components: cells.map((_, i) => newCell(tag, cells.at(i))),
            },
            { at }
        );
        return;
    }

    if (action === "col-left" || action === "col-right") {
        const right = action === "col-right";
        rowsOf(table).forEach((tr) => {
            const rowCells = tr.components();
            const reference = rowCells.at(Math.min(index, rowCells.length - 1));
            if (!reference) {
                return;
            }
            rowCells.add(newCell(tagOf(reference) || "td", reference), { at: index + (right ? 1 : 0) });
        });
        return;
    }

    if (action === "row-delete") {
        if (rowsOf(table).length > 1) {
            row.remove();
        }
        return;
    }

    if (action === "col-delete") {
        if (cells.length > 1) {
            rowsOf(table).forEach((tr) => tr.components().at(index)?.remove());
        }
    }
};

const toCssSize = (value) => {
    const text = String(value || "").trim();
    if (!text) {
        return "";
    }
    if (/^\d+(\.\d+)?$/.test(text)) {
        return `${text}px`;
    }
    return /^\d+(\.\d+)?(px|%|rem|em|vw|vh)$/i.test(text) ? text : "";
};

// Colour field with a real colour picker (native, so it is never cut off by the side panel) plus a text box.
const toHex = (value) => {
    try {
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.fillStyle = "#000000";
        ctx.fillStyle = String(value || "");
        const out = ctx.fillStyle;
        return /^#[0-9a-f]{6}$/i.test(out) ? out : "#000000";
    } catch {
        return "#000000";
    }
};

const registerColorProps = (editor) => {
    try {
        const sm = editor.StyleManager;
        if (typeof sm?.addType !== "function") {
            return;
        }

        sm.addType("hc-color", {
            create({ change }) {
                const el = document.createElement("div");
                el.className = "hc-color-field";
                el.innerHTML = '<input type="color" class="hc-color-swatch" /><input type="text" class="hc-color-text" placeholder="e.g. #ff914d" />';
                const swatch = el.querySelector(".hc-color-swatch");
                const text = el.querySelector(".hc-color-text");
                swatch.addEventListener("input", (event) => {
                    text.value = swatch.value;
                    change({ event, partial: true });
                });
                swatch.addEventListener("change", (event) => change({ event }));
                text.addEventListener("change", (event) => {
                    swatch.value = toHex(text.value);
                    change({ event });
                });
                return el;
            },
            emit({ updateStyle }, { event, partial }) {
                updateStyle(event.target.value, { partial });
            },
            update({ value, el }) {
                const text = el.querySelector(".hc-color-text");
                const swatch = el.querySelector(".hc-color-swatch");
                if (text) text.value = value || "";
                if (swatch) swatch.value = toHex(value);
            },
            destroy() {},
        });

        [
            ["hc-text", "color", 1],
            ["hc-bg", "background-color", 0],
        ].forEach(([sector, property, at]) => {
            sm.removeProperty(sector, property);
            sm.addProperty(sector, { extend: property, type: "hc-color" }, { at });
        });
    } catch (error) {
        console.warn("[GrapesJS] colour field not replaced:", error);
    }
};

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


// ---- Responsive Style Manager (Task 19 / 20) ----------------------------------------------
// Every property below is stored for the device selected at the top of the editor:
// Desktop = base style (all screens), Tablet = up to 992px, Mobile = up to 767px.
const GAP_PROPERTY = {
    property: "gap",
    label: "Gap (space between items)",
    type: "number",
    units: ["px", "rem", "%"],
    default: "0",
    min: 0,
    requires: { display: ["flex", "grid"] },
};
const OBJECT_FIT_OPTIONS = [
    { id: "fill", label: "Stretch" },
    { id: "cover", label: "Cover (crop to fill)" },
    { id: "contain", label: "Contain (whole image)" },
    { id: "none", label: "Original size" },
].map((option) => ({ ...option, value: option.id, name: option.label }));
const OBJECT_FIT_PROPERTY = {
    property: "object-fit",
    label: "Image fit",
    type: "select",
    default: "fill",
    options: OBJECT_FIT_OPTIONS,
};
const DEVICE_HINTS = {
    desktop: "Desktop - base styles, apply to every screen unless Tablet / Mobile is set",
    tablet: "Tablet - only screens up to 992px wide",
    mobile: "Mobile - only screens up to 767px wide",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
const CANVAS_CSS = `
* { box-sizing: border-box; }
body { margin: 0; padding: 64px 12px 12px; font-family: inherit; line-height: 1.6; }
img:not([src^="data:image/svg+xml"]) { max-width: 100% !important; min-width: 0 !important; height: auto !important; }
figure, picture { display: block !important; float: none !important; max-width: 100% !important; margin-left: auto !important; margin-right: auto !important; text-align: center; }
figure > img, picture > img { display: inline-block; }
a.hc-btn { text-decoration: none; }
table { border-collapse: collapse; width: 100%; }
td, th { border: 1px solid #dcdcdc; padding: 8px; }
blockquote { border-left: 4px solid #ff914d; margin: 0; padding: 4px 16px; color: #555; font-family: var(--dynamic-paragraph-font, inherit); }
table { margin: 1.25rem 0; }
img:not([src^="data:image/svg+xml"]) { display: block; margin: 1.25rem auto; }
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
.grapes-editor-component-host .gjs-trt-trait input[type="checkbox"] { -webkit-appearance: checkbox !important; appearance: auto !important; width: 16px !important; height: 16px !important; min-height: 0 !important; margin: 0 !important; opacity: 1 !important; position: static !important; background: #fff !important; accent-color: #ff914d; cursor: pointer; }
.grapes-editor-component-host .gjs-trt-trait label { color: inherit; }
.grapes-editor-component-host .hc-color-field { display: flex; gap: 6px; align-items: center; width: 100%; }
.grapes-editor-component-host .hc-color-field input[type="color"] { flex: none; width: 42px !important; height: 30px !important; min-height: 0 !important; padding: 0 !important; border: 1px solid #666 !important; background: none !important; cursor: pointer; }
.grapes-editor-component-host .hc-color-field input[type="text"] { flex: 1; min-width: 0; }
.grapes-editor-component-host .gjs-frame-wrapper { max-width: 100% !important; }
.modal-fullscreen .modal-content:has(.grapes-editor-component-host) > form { flex: 1; min-height: 0; overflow-y: auto; }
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
                  .replace(/<style[^>]*data-hc-btn[^>]*>[\s\S]*?<\/style>/gi, "")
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

        // Remove the old automatic wrapper <div> (only when it has nothing of its own)
        const parent = table.parentElement;
        if (
            parent?.getAttribute("data-hc") === "table" &&
            parent.children.length === 1 &&
            !parent.id &&
            /^width:\s*100%;\s*overflow-x:\s*auto;?$/i.test((parent.getAttribute("style") || "").trim())
        ) {
            parent.replaceWith(table);
        }
    });

    // Pressing Enter inside a quote or table cell makes the browser add <div>s: turn them into line breaks
    Array.from(body.querySelectorAll("blockquote div, td div, th div")).reverse().forEach((div) => {
        if (div.attributes.length) return;
        const previous = div.previousSibling;
        if (previous && previous.nodeName !== "BR" && previous.textContent.trim()) div.before(doc.createElement("br"));
        const next = div.nextSibling;
        if (next && next.nodeName !== "BR" && next.textContent.trim() && div.lastChild && div.lastChild.nodeName !== "BR") div.append(doc.createElement("br"));
        div.replaceWith(...div.childNodes);
    });

    // Image alignment / spacing chosen in the editor must beat the website's image CSS
    body.querySelectorAll('img[style]:not([src^="data:image/svg+xml"])').forEach((img) => {
        ["margin-top", "margin-right", "margin-bottom", "margin-left"].forEach((prop) => {
            const value = img.style.getPropertyValue(prop);
            if (value) img.style.setProperty(prop, value, "important");
        });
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

    // Quote: the website has no blockquote style, so give every quote its quoted look (left bar, tint,
    // italic). Anything chosen in the editor for the quote is kept.
    body.querySelectorAll("blockquote").forEach((quote) => {
        const hasLook =
            quote.style.borderLeftWidth || quote.style.borderLeftStyle || quote.style.border || quote.style.background || quote.style.backgroundColor;
        if (!hasLook) {
            const own = (quote.getAttribute("style") || "").trim().replace(/;?$/, ";");
            quote.setAttribute("style", `${QUOTE_STYLE}${own === ";" ? "" : own}`);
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

    // The global Button Style sets these with !important, so anything chosen for a button in the editor
    // needs !important too - this is what lets the editor set the properties of its own buttons.
    body.querySelectorAll(".hc-btn[style]").forEach((el) => {
        [
            "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
            "background", "background-color", "background-image",
            "border", "border-color", "border-width", "border-style", "border-radius",
            "box-shadow", "text-decoration",
        ].forEach((prop) => {
            const value = el.style.getPropertyValue(prop);
            if (value && !el.style.getPropertyPriority(prop)) {
                el.style.setProperty(prop, value, "important");
            }
        });
    });

    // A button without a real link must not point to "https://" (the browser blocks that URL).
    body.querySelectorAll("a.hc-btn").forEach((btn) => {
        const href = (btn.getAttribute("href") || "").trim();
        if (!btn.style.getPropertyValue("text-decoration")) {
            btn.style.setProperty("text-decoration", "none", "important");
        }
        if (!href || /^https?:\/\/$/i.test(href)) {
            btn.removeAttribute("href");
            btn.removeAttribute("target");
            btn.removeAttribute("rel");
        }
    });

    // Open in: current window = no target; new window = _blank with a safe rel.
    body.querySelectorAll("a[target]").forEach((link) => {
        const target = link.getAttribute("target");
        if (!target || target === "_self") {
            link.removeAttribute("target");
        } else if (target === "_blank" && !link.getAttribute("rel")) {
            link.setAttribute("rel", "noopener noreferrer");
        }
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

// HTML including the text being typed right now (GrapesJS only stores it after you click outside)
const getLiveHtml = (editor, view) => {
    if (!view?.el || !view.model) return editor.getHtml() || "";

    const marked = editor.getHtml({
        attributes: (component, attributes) =>
            component === view.model ? { ...attributes, "data-hc-live": "1" } : attributes,
    }) || "";
    const doc = new DOMParser().parseFromString(marked, "text/html");
    const target = doc.body.querySelector("[data-hc-live]");
    if (!target) return marked.replace(/\sdata-hc-live="1"/g, "");

    target.removeAttribute("data-hc-live");
    target.innerHTML = view.el.innerHTML;
    target.querySelectorAll("*").forEach((el) => {
        Array.from(el.attributes).forEach(({ name }) => {
            if (/^(data-gjs|data-highlightable|contenteditable|draggable|spellcheck)/.test(name)) el.removeAttribute(name);
        });
        Array.from(el.classList).filter((name) => name.startsWith("gjs-")).forEach((name) => el.classList.remove(name));
        if (!el.getAttribute("class")) el.removeAttribute("class");
    });
    return doc.body.innerHTML;
};

const buildOutput = (editor, editingView = null) => {
    const html = getLiveHtml(editor, editingView);
    const css = editor.getCss({ avoidProtected: true }) || "";
    const merged = normalizeHtml(inlineCss(html, css));
    const clean = forceHttpsHtml(sanitizeHtml(merged)).trim();
    // The website draws a sliding underline bar under every link in the content (a::after). A button must not have it.
    const buttonFix = /class="[^"]*\bhc-btn\b/.test(clean)
        ? '<style data-hc-btn="1">a.hc-btn::after,a.hc-btn:hover::after{content:none !important;display:none !important;width:0 !important;}a.hc-btn{text-decoration:none !important;}</style>'
        : "";
    return `${clean}${fontImportTag(clean)}${buttonFix}`;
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

    // Quote: edited as one text block, like a heading.
    editor.Components.addType("blockquote", {
        extend: "text",
        isComponent: (el) => el?.tagName === "BLOCKQUOTE",
    });

    // Button (Primary / Secondary block): a link with its own Settings fields - Link URL, Open link in,
    // Button position - and its own style. The global Button Style is only the starting look.
    editor.Components.addType("hc-button", {
        extend: "link",
        isComponent: (el) =>
            el?.tagName === "A" && el.classList?.contains("hc-btn") ? { type: "hc-button" } : false,
        model: {
            defaults: {
                traits: [
                    {
                        type: "text",
                        name: "href",
                        label: "Link URL",
                        placeholder: "https://example.com or /contact-us",
                    },
                    {
                        type: "select",
                        name: "target",
                        label: "Open link in",
                        options: LINK_TARGET_OPTIONS,
                    },
                    { type: "text", name: "title", label: "Title (tooltip)" },
                    {
                        type: "select",
                        name: "hcBtnAlign",
                        label: "Button position",
                        changeProp: true,
                        options: BUTTON_ALIGN_OPTIONS,
                    },
                ],
            },
            init() {
                privatizeButtonSelectors(this);

                // Left / Center / Right for the device selected at the top of the editor.
                this.on("change:hcBtnAlign", () => {
                    const value = this.get("hcBtnAlign");
                    if (!value) {
                        return;
                    }
                    applyButtonAlign(editor, this, value);
                    setTimeout(() => this.set("hcBtnAlign", ""), 0);
                });
            },
        },
    });

    // Table cells become editable text, so you can type straight into them.
    const TABLE_COMMANDS = {
        "hc-row-above": "row-above",
        "hc-row-below": "row-below",
        "hc-col-left": "col-left",
        "hc-col-right": "col-right",
        "hc-row-delete": "row-delete",
        "hc-col-delete": "col-delete",
    };
    Object.entries(TABLE_COMMANDS).forEach(([name, action]) => {
        editor.Commands.add(name, {
            run(ed) {
                const selected = ed.getSelected();
                if (selected) tableAction(selected, action);
            },
        });
    });
    // Whole table selected: add at the end.
    editor.Commands.add("hc-table-row-end", {
        run(ed) {
            const table = tableOf(ed.getSelected());
            const rows = rowsOf(table);
            const last = rows[rows.length - 1]?.components().at(0);
            if (last) tableAction(last, "row-below");
        },
    });
    editor.Commands.add("hc-table-col-end", {
        run(ed) {
            const table = tableOf(ed.getSelected());
            const first = rowsOf(table)[0];
            const last = first?.components().at(first.components().length - 1);
            if (last) tableAction(last, "col-right");
        },
    });

    const tableButton = (text, command) => ({ type: "button", text, full: true, command });

    editor.Components.addType("cell", {
        extend: "text",
        isComponent: (el) => el?.tagName === "TD" || el?.tagName === "TH",
        model: {
            defaults: {
                // Drag the right edge (column width) or bottom edge (row height) of a selected cell.
                                // Resizing is done by dragging cell borders (GrapesTableTools).
                resizable: false,
                traits: [
                    tableButton("Add row above", "hc-row-above"),
                    tableButton("Add row below", "hc-row-below"),
                    tableButton("Add column on the left", "hc-col-left"),
                    tableButton("Add column on the right", "hc-col-right"),
                    tableButton("Delete this row", "hc-row-delete"),
                    tableButton("Delete this column", "hc-col-delete"),
                    {
                        type: "text",
                        name: "hcColWidth",
                        label: "Column width",
                        placeholder: "e.g. 200 or 30%",
                        changeProp: true,
                    },
                    {
                        type: "text",
                        name: "hcRowHeight",
                        label: "Row height",
                        placeholder: "e.g. 80",
                        changeProp: true,
                    },
                ],
            },
            init() {
                this.on("change:hcColWidth", () => {
                    const width = toCssSize(this.get("hcColWidth"));
                    const row = this.parent?.();
                    const table = tableOf(this);
                    if (!width || !row || !table) return;
                    const index = row.components().indexOf(this);
                    try {
                        rowsOf(table).forEach((tr) => {
                            const target = tr.components().at(index);
                            if (target) setStyleFor(editor, target, { width });
                        });
                    } catch {
                        /* ignore */
                    }
                });
                this.on("change:hcRowHeight", () => {
                    const height = toCssSize(this.get("hcRowHeight"));
                    const row = this.parent?.();
                    if (!height || !row) return;
                    try {
                        setStyleFor(editor, row, { height });
                    } catch {
                        /* ignore */
                    }
                });
            },
        },
    });

    // Whole table selected (click the table border / use the layer manager): add at the end.
    editor.Components.addType("table", {
        extend: "table",
        model: {
            defaults: {
                traits: [
                    tableButton("Add row at the end", "hc-table-row-end"),
                    tableButton("Add column at the end", "hc-table-col-end"),
                ],
            },
        },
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
            // A button is itself the link. A link inside the button text would be underlined and
            // would not use the button's settings, so send the user to the Settings panel instead.
            if (instance.el?.tagName === "A" || instance.el?.closest?.("a.hc-btn")) {
                window.alert(
                    "This is a button. Click the button once, open Settings (gear icon) and use \"Link URL\" and \"Open link in\". Do not use Link inside the button text."
                );
                return;
            }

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
        content: `<blockquote style="${QUOTE_STYLE}">Quote text</blockquote>`,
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
            type: "hc-button",
            classes: ["hc-btn", "hc-btn-primary"],
            content: "Get Free Estimate",
            attributes: { href: "" },
        },
    });
    blocks.add("button-secondary", {
        label: "Secondary Button",
        category: "Buttons",
        content: {
            type: "hc-button",
            classes: ["hc-btn", "hc-btn-secondary"],
            content: "Learn More",
            attributes: { href: "" },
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
        content: `<table style="display:table;width:100%;border-collapse:collapse;white-space:normal;"><thead><tr><th>Heading 1</th><th>Heading 2</th><th>Heading 3</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td><td>Cell</td></tr></tbody></table>`,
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
    liveSync = false,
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
    const [deviceHint, setDeviceHint] = useState(DEVICE_HINTS.desktop);
        const [editorInstance, setEditorInstance] = useState(null);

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

        let editingView = null; // the text box being typed in
        let liveTimer = null;

        const emit = () => {
            if (!editor || !readyRef.current) {
                return;
            }

            try {
                const output = buildOutput(editor, liveSync ? editingView : null);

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
                                height: containerRef.current.closest(".modal-fullscreen") ? "calc(100vh - 220px)" : "700px",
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
                            id: "hc-text",
                            name: "Text - size, weight, line height, alignment (per device)",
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
                        { name: "Spacing - padding / margin (per device)", open: true, properties: ["padding", "margin"] },
                        {
                            name: "Layout - columns, stacking, alignment (per device)",
                            open: false,
                            properties: [
                                "display",
                                "flex-direction",
                                "flex-wrap",
                                "justify-content",
                                "align-items",
                                "align-content",
                                GAP_PROPERTY,
                                "order",
                                "flex",
                                "align-self",
                            ],
                        },
                        {
                            name: "Size (per device)",
                            open: false,
                            properties: ["width", "max-width", "height", OBJECT_FIT_PROPERTY],
                        },
                        {
                            id: "hc-bg",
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
            editor.on("change:device", () => {
                requestAnimationFrame(() => syncMedia());

                try {
                    const id = String(editor.getDevice() || "desktop").toLowerCase();
                    setDeviceHint(DEVICE_HINTS[id] || DEVICE_HINTS.desktop);
                } catch {
                    /* hint only */
                }
            });

            registerColorProps(editor);
            registerCustomTypes(editor);
            registerBlocks(editor, withTickIcon);
            registerRteActions(editor, withTickIcon);

            // "Show on devices" (Desktop / Tablet / Mobile) checkboxes for every element and image.
            registerDeviceVisibility(editor);

            // Saved content was parsed at init, before the custom "cell" / "table" types existed,
// so its cells were plain (not editable, not resizable). Parse it again now that they exist.
try {
    editor.Css.clear();
    editor.setComponents(initialHtml);
    editor.UndoManager.clear();
} catch (error) {
    console.error("GrapesJS re-parse error:", error);
}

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

            editor.on("component:selected", (component) => {
                if (!component?.is?.("image") || component.getTrait("hcImgAlign")) return;
                component.addTrait({
                    type: "select",
                    name: "hcImgAlign",
                    label: "Image alignment",
                    changeProp: true,
                    options: [["", "Choose..."], ["left", "Left"], ["center", "Center"], ["right", "Right"],
                        ["wrap-left", "Left, text wraps"], ["wrap-right", "Right, text wraps"]]
                        .map(([id, name]) => ({ id, value: id, name, label: name })),
                });
                component.on("change:hcImgAlign", () => applyImageAlign(editor, component, component.get("hcImgAlign")));
            });

            editor.on("component:styleUpdate", (component, property) => {
                if (property === "text-align" && component?.is?.("image")) {
                    applyImageAlign(editor, component, component.getStyle?.()?.["text-align"]);
                }
                if (!property || property === "text-align") {
                    clearInnerAlign(component);

                    // On a button, the Text align buttons (left / center / right) move the button itself.
                    if (component?.is?.("hc-button")) {
                        applyButtonAlign(editor, component, component.getStyle?.()?.["text-align"]);
                    }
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
            editor.on("rte:enable", (view) => { editingView = view; });
            editor.on("rte:disable", () => { editingView = null; clearTimeout(liveTimer); });
            editor.on("undo redo", () => setTimeout(emit, 100));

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
                        // Without !important: the editor's own button settings (size, colour, position...) win over the global style.
                        tag.textContent = buildButtonCss(res?.data?.button_style).replace(/\s*!important/g, "");

                        // Global Font Sizes (Desktop / Mobile): preview only, like the button style above.
                        // The mobile part is its own tag that starts with @media, so syncMedia() switches it with the Desktop / Tablet / Mobile view.
                        const typo = buildTypographyCss(res?.data?.typography_scale, { split: true });
                        [["hc-global-type", typo.base], ["hc-global-type-mobile", typo.mobile]].forEach(([id, css]) => {
                            let typeTag = doc.getElementById(id);
                            if (!typeTag) {
                                typeTag = doc.createElement("style");
                                typeTag.id = id;
                                doc.head.appendChild(typeTag);
                            }
                            typeTag.textContent = css;
                        });
                        syncMedia();
                    } catch {
                        /* preview only - ignore */
                    }
                })();

                // Undo / Redo buttons (Ctrl+Z / Ctrl+Shift+Z also work)
                [["hc-redo", "↷", "Redo", "redo"], ["hc-undo", "↶", "Undo", "undo"]].forEach(([id, label, title, action]) => {
                    editor.Panels.addButton("options", {
                        id,
                        label,
                        attributes: { title },
                        command: (ed, sender) => { sender?.set?.("active", false); ed.UndoManager[action](); },
                    });
                });

                // Show the Global Site Settings fonts inside the editor (preview only, never saved)
                api.get("/site-settings").then((res) => {
                    const doc = editor.Canvas.getDocument?.();
                    if (!doc?.head) return;
                    const heading = pickFont(res?.data?.heading_font);
                    const paragraph = pickFont(res?.data?.paragraph_font);
                    const href = googleFontsHref(heading, paragraph);
                    if (href) {
                        const link = doc.createElement("link");
                        link.rel = "stylesheet";
                        link.href = href;
                        doc.head.appendChild(link);
                    }
                    const tag = doc.createElement("style");
                    tag.textContent = `:root{--dynamic-heading-font:${fontStack(heading)};--dynamic-paragraph-font:${fontStack(paragraph)};}`
                        + `body{font-family:var(--dynamic-paragraph-font);}h1,h2,h3,h4,h5,h6{font-family:var(--dynamic-heading-font);}`;
                    doc.head.appendChild(tag);
                }).catch(() => {});

                if (liveSync) {
                    editor.Canvas.getDocument?.()?.addEventListener("input", () => {
                        clearTimeout(liveTimer);
                        liveTimer = setTimeout(emit, 1000);
                    });
                }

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
                        setEditorInstance(editor);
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
            setEditorInstance(null);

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
            {shouldMountEditor && (
                <div
                    style={{
                        background: "#fff4ec",
                        border: "1px solid #ff914d",
                        borderRadius: 6,
                        padding: "6px 12px",
                        marginBottom: 6,
                        fontSize: 13,
                    }}
                >
                    <b>Style panel is editing:</b> {deviceHint}. Change the device with the Desktop / Tablet / Mobile switch at the top of the editor.
                </div>
            )}
            <GrapesTableTools editor={editorInstance} />
            {shouldMountEditor && <div ref={containerRef} />}
        </div>
    );
};

export default GrapesEditorComponent;