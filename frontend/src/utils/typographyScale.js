// // Single source of truth for the CMS "Font Sizes (Desktop & Mobile)" setting (Task 19).
// // Used by: app/cms/site-setting/page.jsx (form + live preview),
// //          app/common/DynamicTypography.jsx (site CSS) and
// //          app/components/GrapesEditorComponent.jsx (editor canvas preview).
// // Stored as ONE json value in site_settings.typography_scale.
// // Nothing changes on the website until an admin ticks "Use these font sizes" AND saves.
// //
// // Per-element override: a size set on one element in the page editor (GrapesJS Style Manager)
// // is saved as an inline / id-level !important rule, so it always beats these global sizes.

// export const TYPE_KEYS = ["h1", "h2", "h3", "h4", "h5", "h6", "body"];

// export const TYPE_LABELS = {
//   h1: "Heading 1 (H1)",
//   h2: "Heading 2 (H2)",
//   h3: "Heading 3 (H3)",
//   h4: "Heading 4 (H4)",
//   h5: "Heading 5 (H5)",
//   h6: "Heading 6 (H6)",
//   body: "Body text (paragraphs)",
// };

// // Same sizes the website already uses today (globals.css: 3rem...1rem on desktop, the 768px rules on mobile).
// export const DEFAULT_TYPOGRAPHY_SCALE = {
//   enabled: false,
//   desktop: { h1: 48, h2: 40, h3: 32, h4: 24, h5: 20, h6: 16, body: 15 },
//   mobile: { h1: 32, h2: 28, h3: 24, h4: 20, h5: 17.6, h6: 16, body: 15 },
// };

// // Same breakpoint as the mobile heading rules in globals.css.
// export const MOBILE_MAX_WIDTH = 768;

// const MIN_PX = 10;
// const MAX_PX = 120;

// const size = (v, fallback) => {
//   const n = Number(v);
//   if (v === "" || v === null || v === undefined || !Number.isFinite(n)) return fallback;
//   return Math.round(Math.min(MAX_PX, Math.max(MIN_PX, n)) * 10) / 10;
// };

// export const SIZE_LIMITS = { min: MIN_PX, max: MAX_PX };

// // Accepts whatever came from the database (null, partial, tampered) and always returns a safe, complete object.
// export const mergeTypographyScale = (raw) => {
//   const d = DEFAULT_TYPOGRAPHY_SCALE;
//   const src = raw && typeof raw === "object" ? raw : {};
//   const pick = (device) => {
//     const s = src[device] && typeof src[device] === "object" ? src[device] : {};
//     return TYPE_KEYS.reduce((acc, key) => {
//       acc[key] = size(s[key], d[device][key]);
//       return acc;
//     }, {});
//   };
//   return { enabled: src.enabled === true, desktop: pick("desktop"), mobile: pick("mobile") };
// };

// export const hasTypographyScale = (raw) => Boolean(raw && typeof raw === "object" && raw.enabled === true);

// // Admin CMS pages keep their own look - only the public website (and the editor canvas) is affected.
// const SCOPE = ":where(:not(.admin-layout-container *))";

// const selector = (key) =>
//   key === "body" ? `body p${SCOPE}` : `body ${key}${SCOPE},\nbody .${key}${SCOPE}`;

// const rules = (values, important) =>
//   TYPE_KEYS.map((key) => {
//     // Headings: !important, because globals.css sets heading sizes with !important.
//     // Body text: normal priority, exactly like the existing `p { font-size }` rule, so classes with their own size still win.
//     const flag = important && key !== "body" ? " !important" : "";
//     return `${selector(key)} { font-size: ${values[key]}px${flag}; }`;
//   }).join("\n");

// // Returns the CSS for the website (default) or { base, mobile } for the editor canvas ({ split: true }).
// // "mobile" always starts with "@media" - the editor relies on that to switch it with its Desktop / Tablet / Mobile view.
// // Not enabled: empty CSS, so the website stays exactly as it is today.
// export const buildTypographyCss = (raw, { important = true, split = false } = {}) => {
//   const empty = split ? { base: "", mobile: "" } : "";
//   if (!hasTypographyScale(raw)) return empty;

//   const { desktop, mobile } = mergeTypographyScale(raw);
//   const base = rules(desktop, important);
//   const mobileCss = `@media (max-width: ${MOBILE_MAX_WIDTH}px) {\n${rules(mobile, important)}\n}`;

//   return split ? { base, mobile: mobileCss } : `/* Global Font Sizes (CMS > Global Site Settings > Font Sizes) */\n${base}\n${mobileCss}`;
// };




// Single source of truth for the CMS "Font Sizes (Desktop & Mobile)" setting (Task 19).
// Used by: app/cms/site-setting/page.jsx (form + live preview),
//          app/common/DynamicTypography.jsx (site CSS) and
//          app/components/GrapesEditorComponent.jsx (editor canvas preview).
// Stored as ONE json value in site_settings.typography_scale.
// Nothing changes on the website until an admin ticks "Use these font sizes" AND saves.
//
// While enabled, these sizes override sizes set in the page editor (GrapesJS) and page-specific CSS.
// Saved content is never changed: switching off brings the editor / default sizes back.
// Inline editor sizes are handed over by app/common/GlobalFontSizeSync.jsx through --hc-gfs.

export const TYPE_KEYS = ["h1", "h2", "h3", "h4", "h5", "h6", "body"];

export const TYPE_LABELS = {
  h1: "Heading 1 (H1)",
  h2: "Heading 2 (H2)",
  h3: "Heading 3 (H3)",
  h4: "Heading 4 (H4)",
  h5: "Heading 5 (H5)",
  h6: "Heading 6 (H6)",
  body: "Body text (paragraphs)",
};

// Same sizes the website already uses today (globals.css: 3rem...1rem on desktop, the 768px rules on mobile).
export const DEFAULT_TYPOGRAPHY_SCALE = {
  enabled: false,
  desktop: { h1: 48, h2: 40, h3: 32, h4: 24, h5: 20, h6: 16, body: 15 },
  mobile: { h1: 32, h2: 28, h3: 24, h4: 20, h5: 17.6, h6: 16, body: 15 },
};

// Same breakpoint as the mobile heading rules in globals.css.
export const MOBILE_MAX_WIDTH = 768;

const MIN_PX = 10;
const MAX_PX = 120;

const size = (v, fallback) => {
  const n = Number(v);
  if (v === "" || v === null || v === undefined || !Number.isFinite(n)) return fallback;
  return Math.round(Math.min(MAX_PX, Math.max(MIN_PX, n)) * 10) / 10;
};

export const SIZE_LIMITS = { min: MIN_PX, max: MAX_PX };

// Accepts whatever came from the database (null, partial, tampered) and always returns a safe, complete object.
export const mergeTypographyScale = (raw) => {
  const d = DEFAULT_TYPOGRAPHY_SCALE;
  const src = raw && typeof raw === "object" ? raw : {};
  const pick = (device) => {
    const s = src[device] && typeof src[device] === "object" ? src[device] : {};
    return TYPE_KEYS.reduce((acc, key) => {
      acc[key] = size(s[key], d[device][key]);
      return acc;
    }, {});
  };
  return { enabled: src.enabled === true, desktop: pick("desktop"), mobile: pick("mobile") };
};

export const hasTypographyScale = (raw) => Boolean(raw && typeof raw === "object" && raw.enabled === true);

// Admin CMS pages keep their own look - only the public website (and the editor canvas) is affected.
const SCOPE = ":where(:not(.admin-layout-container *))";

// :not(#hc-gfs) matches every element but adds id-level weight, so these rules beat
// editor #id rules, CSS classes and page-specific CSS.
const targets = (key) =>
  (key === "body" ? ["p"] : [key, `.${key}`]).map((t) => `body ${t}:not(#hc-gfs)${SCOPE}`);

// Text wrappers inside a heading / paragraph follow its size.
const INNER = ":where(span, strong, b, em, i, u, a:not(.btn, .hc-btn), font, mark)";

const rules = (values) =>
  TYPE_KEYS.map((key) => {
    const own = targets(key);
    const inner = own.map((s) => `${s} ${INNER}`);
    return (
      `${own.join(",\n")} { --hc-gfs: ${values[key]}px; font-size: ${values[key]}px !important; }\n` +
      `${inner.join(",\n")} { font-size: inherit !important; }`
    );
  }).join("\n");

// Returns the CSS for the website (default) or { base, mobile } for the editor canvas ({ split: true }).
// "mobile" always starts with "@media" - the editor relies on that to switch it with its Desktop / Tablet / Mobile view.
// Not enabled: empty CSS, so the website stays exactly as it is today.
export const buildTypographyCss = (raw, { split = false } = {}) => {
  const empty = split ? { base: "", mobile: "" } : "";
  if (!hasTypographyScale(raw)) return empty;

  const { desktop, mobile } = mergeTypographyScale(raw);
  const base = rules(desktop);
  const mobileCss = `@media (max-width: ${MOBILE_MAX_WIDTH}px) {\n${rules(mobile)}\n}`;

  return split ? { base, mobile: mobileCss } : `/* Global Font Sizes (CMS > Global Site Settings > Font Sizes) */\n${base}\n${mobileCss}`;
};
