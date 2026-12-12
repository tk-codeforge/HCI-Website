// Alt text is REQUIRED for every image saved from the CMS editors (no popup any more).
// Put at: src/utils/imageAltGuard.js
//
// findImagesMissingAlt(payload) looks through the data about to be saved (FormData, object or string) for
// <img> tags in HTML that have no alt text. The axios instance in utils/api.js calls it before a
// POST / PUT / PATCH is sent, so every CMS page that saves editor content is covered without touching each page.
//
// Not counted: images with a data: source (the editor's empty "drop an image" placeholder and its inline
// icons), and images the editor marks as decorative (role="presentation" or aria-hidden="true").

const IMG_TAG = /<img\b[^>]*>/gi;
const ALT_ATTR = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
const SRC_ATTR = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
const DECORATIVE = /\b(?:role\s*=\s*["']presentation["']|aria-hidden\s*=\s*["']true["'])/i;

const MAX_SCAN_CHARS = 5_000_000;

export const countImagesMissingAlt = (html) => {
    if (typeof html !== "string" || html.length > MAX_SCAN_CHARS || !html.includes("<img")) return 0;
    let missing = 0;
    // for (const tag of html.match(IMG_TAG) || []) {

    const visibleHtml = html.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, "");
for (const tag of visibleHtml.match(IMG_TAG) || []) {
        const src = (SRC_ATTR.exec(tag) || [])[1] ?? (SRC_ATTR.exec(tag) || [])[2] ?? "";
        if (!src || /^data:/i.test(src.trim())) continue;
        if (DECORATIVE.test(tag)) continue;
        const match = ALT_ATTR.exec(tag);
        const alt = match ? (match[1] ?? match[2] ?? "") : "";
        if (!alt.trim()) missing += 1;
    }
    return missing;
};

const scan = (value, depth = 0) => {
    if (value == null || depth > 6) return 0;
    if (typeof value === "string") return countImagesMissingAlt(value);
    if (Array.isArray(value)) return value.reduce((sum, item) => sum + scan(item, depth + 1), 0);
    if (typeof value === "object") {
        // a File / Blob is binary, never HTML
        if (typeof Blob !== "undefined" && value instanceof Blob) return 0;
        return Object.values(value).reduce((sum, item) => sum + scan(item, depth + 1), 0);
    }
    return 0;
};

export const findImagesMissingAlt = (payload) => {
    try {
        if (typeof FormData !== "undefined" && payload instanceof FormData) {
            let total = 0;
            for (const [, value] of payload.entries()) total += typeof value === "string" ? scan(value) : 0;
            return total;
        }
        // axios sends JSON as a string once transformed; plain objects before that
        if (typeof payload === "string") {
            // a JSON string: parse so escaped quotes inside the HTML are read correctly
            try { return scan(JSON.parse(payload)); } catch { return countImagesMissingAlt(payload); }
        }
        return scan(payload);
    } catch {
        return 0; // never block a save because of a bug in this check
    }
};

// requests that must never be blocked: image uploads themselves and draft auto-save
export const isAltGuardExempt = (url = "") => /upload-image|media-library|auto-save|\/upload/i.test(String(url));

export const ALT_REQUIRED_MESSAGE = (count) =>
    `${count} image${count === 1 ? " is" : "s are"} missing alt text. Select the image and fill in "Alt text" in the image settings, then save again.`;
