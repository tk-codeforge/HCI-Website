// Single source of truth for CMS > "Sub-City Heading Management" (Task 21).
// Used by: app/cms/subcity-heading-management/page.jsx (form + live preview) and
//          app/services-detail/page.jsx (public CSS - rendered ONLY on sub-city pages).
// Stored as ONE json value in site_settings.subcity_heading_styles.
//
// Isolation rules:
//  - Every rule is prefixed with SUBCITY_SCOPE_CLASS, which is put on the <main> element of
//    sub-city pages only. Header, footer, city pages, blogs and every other page never get it.
//  - Nothing is output until an admin ticks "Enable" AND saves.
//  - Only the fields an admin actually filled in are output; an empty field keeps the current look.

export const HEADING_KEYS = ["h1", "h2", "h3", "h4", "h5", "h6"];

export const SUBCITY_SCOPE_CLASS = "hc-subcity-headings";

// Same breakpoint as globals.css and the Task 19 font-size setting.
export const MOBILE_MAX_WIDTH = 768;

export const FONT_SIZE_LIMITS = { min: 10, max: 120 };
export const SPACING_LIMITS = { min: 0, max: 120 };
export const LINE_HEIGHT_LIMITS = { min: 0.8, max: 3 };

export const FONT_WEIGHTS = ["300", "400", "500", "600", "700", "800"];
export const TEXT_ALIGNS = ["left", "center", "right"];

// Empty string / null = "do not change" (keeps whatever the site does today).
export const EMPTY_HEADING_STYLE = {
  fontSizeDesktop: null,
  fontSizeMobile: null,
  color: "",
  fontWeight: "",
  textAlign: "",
  marginTop: null,
  marginBottom: null,
  lineHeight: null,
};

export const DEFAULT_SUBCITY_HEADING_STYLES = {
  enabled: false,
  headings: HEADING_KEYS.reduce((acc, key) => {
    acc[key] = { ...EMPTY_HEADING_STYLE };
    return acc;
  }, {}),
};

// Same values the site uses today (globals.css) - shown as placeholders in the CMS.
export const CURRENT_SITE_DEFAULTS = {
  h1: { fontSizeDesktop: 48, fontSizeMobile: 32, fontWeight: "700", lineHeight: 1.2 },
  h2: { fontSizeDesktop: 40, fontSizeMobile: 28, fontWeight: "600", lineHeight: 1.25 },
  h3: { fontSizeDesktop: 32, fontSizeMobile: 24, fontWeight: "600", lineHeight: 1.3 },
  h4: { fontSizeDesktop: 24, fontSizeMobile: 20, fontWeight: "600", lineHeight: 1.35 },
  h5: { fontSizeDesktop: 20, fontSizeMobile: 17.6, fontWeight: "600", lineHeight: 1.4 },
  h6: { fontSizeDesktop: 16, fontSizeMobile: 16, fontWeight: "600", lineHeight: 1.4 },
};

export const HEADING_LABELS = {
  h1: "Heading 1 (H1)",
  h2: "Heading 2 (H2)",
  h3: "Heading 3 (H3)",
  h4: "Heading 4 (H4)",
  h5: "Heading 5 (H5)",
  h6: "Heading 6 (H6)",
};

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

const num = (value, { min, max }, decimals = 1) => {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  const f = 10 ** decimals;
  return Math.round(Math.min(max, Math.max(min, n)) * f) / f;
};

const sanitizeHeading = (raw) => {
  const src = raw && typeof raw === "object" ? raw : {};
  const color = typeof src.color === "string" ? src.color.trim() : "";
  const weight = String(src.fontWeight ?? "");
  const align = String(src.textAlign ?? "");
  return {
    fontSizeDesktop: num(src.fontSizeDesktop, FONT_SIZE_LIMITS),
    fontSizeMobile: num(src.fontSizeMobile, FONT_SIZE_LIMITS),
    color: HEX_COLOR.test(color) ? color : "",
    fontWeight: FONT_WEIGHTS.includes(weight) ? weight : "",
    textAlign: TEXT_ALIGNS.includes(align) ? align : "",
    marginTop: num(src.marginTop, SPACING_LIMITS),
    marginBottom: num(src.marginBottom, SPACING_LIMITS),
    lineHeight: num(src.lineHeight, LINE_HEIGHT_LIMITS, 2),
  };
};

// Accepts whatever came from the database (null, partial, tampered) and always returns a safe, complete object.
export const mergeSubcityHeadingStyles = (raw) => {
  const src = raw && typeof raw === "object" ? raw : {};
  const headings = src.headings && typeof src.headings === "object" ? src.headings : {};
  return {
    enabled: src.enabled === true,
    headings: HEADING_KEYS.reduce((acc, key) => {
      acc[key] = sanitizeHeading(headings[key]);
      return acc;
    }, {}),
  };
};

export const hasSubcityHeadingStyles = (raw) =>
  Boolean(raw && typeof raw === "object" && raw.enabled === true);

const selectorFor = (key) =>
  `body main.${SUBCITY_SCOPE_CLASS} ${key},\nbody main.${SUBCITY_SCOPE_CLASS} .${key}`;

// globals.css sets heading size / weight / colour with !important, so these must be !important too.
// The selector is more specific than the globals, so only sub-city pages are affected.
const declarations = (style, device) => {
  const out = [];
  if (device === "desktop") {
    if (style.fontSizeDesktop !== null) out.push(`font-size: ${style.fontSizeDesktop}px !important;`);
    if (style.color) out.push(`color: ${style.color} !important;`);
    if (style.fontWeight) out.push(`font-weight: ${style.fontWeight} !important;`);
    if (style.textAlign) out.push(`text-align: ${style.textAlign} !important;`);
    if (style.marginTop !== null) out.push(`margin-top: ${style.marginTop}px !important;`);
    if (style.marginBottom !== null) out.push(`margin-bottom: ${style.marginBottom}px !important;`);
    if (style.lineHeight !== null) out.push(`line-height: ${style.lineHeight} !important;`);
  } else if (style.fontSizeMobile !== null) {
    out.push(`font-size: ${style.fontSizeMobile}px !important;`);
  }
  return out;
};

// Returns the CSS string for sub-city pages. Not enabled / nothing filled in: "" (site stays exactly as it is today).
export const buildSubcityHeadingCss = (raw) => {
  if (!hasSubcityHeadingStyles(raw)) return "";
  const { headings } = mergeSubcityHeadingStyles(raw);

  const base = [];
  const mobile = [];
  HEADING_KEYS.forEach((key) => {
    const d = declarations(headings[key], "desktop");
    if (d.length) base.push(`${selectorFor(key)} { ${d.join(" ")} }`);
    const m = declarations(headings[key], "mobile");
    if (m.length) mobile.push(`${selectorFor(key)} { ${m.join(" ")} }`);
  });

  if (!base.length && !mobile.length) return "";
  const mobileCss = mobile.length
    ? `\n@media (max-width: ${MOBILE_MAX_WIDTH}px) {\n${mobile.join("\n")}\n}`
    : "";
  return `/* Sub-City Heading Management (CMS > Sub-City Headings) */\n${base.join("\n")}${mobileCss}`;
};

// Public URLs of every sub-city page (same list as the "Nearby / Sub-city" sidebar widget on the services-detail page).
export const SUBCITY_PATHS = [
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

const SUBCITY_PATH_SET = new Set(SUBCITY_PATHS);

// A city record (cms_city.city_type, e.g. "noida-sector-150") is a sub-city page when its public URL is in the list.
// Real cities (noida, delhi, gurugram, faridabad ...) resolve to other URLs and return false.
export const isSubCityType = (cityType, cityUrlMap = {}) => {
  if (!cityType) return false;
  return SUBCITY_PATH_SET.has(cityUrlMap[cityType] || `/interior-designers-in-${cityType}`);
};

// Reads the per-page heading styles out of a city record's city_settings (object or JSON string).
export const readHeadingStylesFromSettings = (citySettings) => {
  let settings = citySettings;
  if (typeof settings === "string") {
    try { settings = JSON.parse(settings); } catch { settings = null; }
  }
  return settings && typeof settings === "object" ? settings.headingStyles : null;
};
