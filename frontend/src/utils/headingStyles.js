// Heading (H1-H6) styles for CMS pages (sub-city pages) - NEW FILE
// Put at: src/utils/headingStyles.js   (import as "@/utils/headingStyles")
//
// Plain module: used by the admin editor (CmsHeadingStyleEditor), by cmsPageSettings.js (save / load)
// and by the server-rendered [blog]/page.jsx (to build the CSS). Stored inside the page's existing
// page_settings block, so NO backend / database change is needed.
//
// Stored shape (only values that were really set are kept; an empty object = "no changes"):
//   headingStyles: {
//     h1: { color: "#111111", weight: "700",
//           fontSize:     { desktop: "2.5rem", mobile: "1.8rem" },
//           align:        { desktop: "left",   mobile: "center" },
//           marginTop:    { desktop: "0px",    mobile: "0px" },
//           marginBottom: { desktop: "16px",   mobile: "12px" } },
//     h2: { ... }
//   }
//
// Every value is validated here (on load, on save AND again when the CSS is built on the server), so a
// hand-edited / corrupted value can never end up as CSS.

export const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
export const HEADING_DEVICES = ["desktop", "mobile"];
export const HEADING_UNITS = ["px", "rem", "em"];
export const HEADING_WEIGHTS = ["300", "400", "500", "600", "700", "800", "900"];
export const HEADING_ALIGNS = ["left", "center", "right", "justify"];

// per-device properties and the CSS property each one writes
const DEVICE_PROPS = {
    fontSize: "font-size",
    align: "text-align",
    marginTop: "margin-top",
    marginBottom: "margin-bottom",
};
export const HEADING_DEVICE_PROPS = Object.keys(DEVICE_PROPS);

// Mobile = same breakpoint the sub-city page already uses for its hero banner (below 768px)
export const HEADING_MOBILE_QUERY = "(max-width: 767px)";

// The headings of the rich-text (GrapesJS) content are NOT touched: they keep the styles set inside the editor.
export const HEADING_SCOPE_CLASS = "cms-hs";
const EDITOR_CONTENT_SELECTOR = ".rich-text-content *";

/** "2.5rem" / "16px" / "0" -> "2.5rem" / "16px" / "0px"   (anything else -> "") */
export const cleanLength = (value, { allowZero = false } = {}) => {
    const match = String(value ?? "").trim().toLowerCase().match(/^(\d{1,3}(?:\.\d{1,2})?)(px|rem|em)?$/);
    if (!match) return "";
    const number = parseFloat(match[1]);
    const unit = match[2] || "px";
    if (!Number.isFinite(number)) return "";
    if (number === 0) return allowZero ? "0px" : "";
    const max = unit === "px" ? 300 : 30;
    if (number > max) return "";
    return `${number}${unit}`;
};

/** split "2.5rem" -> { number: "2.5", unit: "rem" }  (for the editor inputs) */
export const splitLength = (value) => {
    const match = String(value ?? "").match(/^(\d+(?:\.\d+)?)(px|rem|em)$/);
    return match ? { number: match[1], unit: match[2] } : { number: "", unit: "px" };
};

export const cleanColor = (value) => {
    const color = String(value ?? "").trim();
    return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(color) ? color.toLowerCase() : "";
};

const cleanWeight = (value) => (HEADING_WEIGHTS.includes(String(value ?? "").trim()) ? String(value).trim() : "");
const cleanAlign = (value) => (HEADING_ALIGNS.includes(String(value ?? "").trim()) ? String(value).trim() : "");

const cleanDeviceValue = (prop, value) => {
    if (prop === "align") return cleanAlign(value);
    return cleanLength(value, { allowZero: prop !== "fontSize" });
};

const isObject = (value) => value && typeof value === "object" && !Array.isArray(value);

/** stored value (or nothing) -> clean object that only holds the values that are set */
export const normalizeHeadingStyles = (raw) => {
    const source = isObject(raw) ? raw : {};
    const result = {};
    for (const tag of HEADING_TAGS) {
        const cfg = isObject(source[tag]) ? source[tag] : {};
        const out = {};
        const color = cleanColor(cfg.color);
        if (color) out.color = color;
        const weight = cleanWeight(cfg.weight);
        if (weight) out.weight = weight;
        for (const prop of HEADING_DEVICE_PROPS) {
            const perDevice = isObject(cfg[prop]) ? cfg[prop] : {};
            const devices = {};
            for (const device of HEADING_DEVICES) {
                const cleaned = cleanDeviceValue(prop, perDevice[device]);
                if (cleaned) devices[device] = cleaned;
            }
            if (Object.keys(devices).length) out[prop] = devices;
        }
        if (Object.keys(out).length) result[tag] = out;
    }
    return result;
};

/** declarations ("font-size:2rem!important;...") of one heading for one device */
const declarations = (cfg, device) => {
    const parts = [];
    if (device === "desktop") {
        // colour and weight are not per device: they are set once and mobile inherits them
        if (cfg.color) parts.push(`color:${cfg.color}!important`);
        if (cfg.weight) parts.push(`font-weight:${cfg.weight}!important`);
    }
    for (const prop of HEADING_DEVICE_PROPS) {
        const value = cfg[prop]?.[device];
        if (value) parts.push(`${DEVICE_PROPS[prop]}:${value}!important`);
    }
    return parts.join(";");
};

/**
 * CSS for the saved heading styles. Every rule starts with ".cms-hs" (class on the page's <main>) and skips
 * everything inside ".rich-text-content" (the GrapesJS content), so only the headings OUTSIDE the editor change.
 * Desktop values are the base rule, mobile values override them below 768px.
 */
export const buildHeadingCss = (raw) => {
    const styles = normalizeHeadingStyles(raw);
    const rule = (tag, body) => `.${HEADING_SCOPE_CLASS} ${tag}:not(${EDITOR_CONTENT_SELECTOR}){${body}}`;
    const base = [];
    const mobile = [];
    for (const tag of HEADING_TAGS) {
        if (!styles[tag]) continue;
        const desktopCss = declarations(styles[tag], "desktop");
        const mobileCss = declarations(styles[tag], "mobile");
        if (desktopCss) base.push(rule(tag, desktopCss));
        if (mobileCss) mobile.push(rule(tag, mobileCss));
    }
    if (!base.length && !mobile.length) return "";
    return [...base, ...(mobile.length ? [`@media ${HEADING_MOBILE_QUERY}{${mobile.join("")}}`] : [])].join("\n");
};
