// Single source of truth for the CMS "Global Font Family" setting (Task 4).
// Used by: app/cms/site-setting/page.jsx (dropdowns + preview) and app/common/DynamicTypography.jsx (site CSS).

// Fonts already self-hosted by next/font in app/layout.js. Choosing one of these never triggers a Google Fonts request.
export const SELF_HOSTED_FONTS = {
  Poppins: "var(--font-poppins, 'Poppins')",
  Outfit: "var(--font-outfit, 'Outfit')",
  "Great Vibes": "var(--font-great-vibes, 'Great Vibes')",
};

// name -> generic fallback family used at the end of the font stack.
export const FONT_OPTIONS = [
  { name: "Poppins", generic: "sans-serif" },
  { name: "Outfit", generic: "sans-serif" },
  { name: "Roboto", generic: "sans-serif" },
  { name: "Open Sans", generic: "sans-serif" },
  { name: "Montserrat", generic: "sans-serif" },
  { name: "Lato", generic: "sans-serif" },
  { name: "Nunito", generic: "sans-serif" },
  { name: "Raleway", generic: "sans-serif" },
  { name: "Inter", generic: "sans-serif" },
  { name: "DM Sans", generic: "sans-serif" },
  { name: "Work Sans", generic: "sans-serif" },
  { name: "Playfair Display", generic: "serif" },
  { name: "Merriweather", generic: "serif" },
  { name: "Lora", generic: "serif" },
  { name: "Cormorant Garamond", generic: "serif" },
  { name: "Great Vibes", generic: "cursive" },
];

export const DEFAULT_FONT = "Poppins";
export const CUSTOM_FONT_VALUE = "__custom__";

// Font names come from the CMS and end up inside CSS and a URL: accept plain family names only.
export const SAFE_FONT_NAME = /^[A-Za-z0-9][A-Za-z0-9 -]{0,39}$/;
export const pickFont = (value, fallback = DEFAULT_FONT) =>
  typeof value === "string" && SAFE_FONT_NAME.test(value.trim()) ? value.trim() : fallback;

export const isListedFont = (name) => FONT_OPTIONS.some((f) => f.name === name);

export const fontStack = (name) => {
  const generic = FONT_OPTIONS.find((f) => f.name === name)?.generic || "sans-serif";
  return `${SELF_HOSTED_FONTS[name] ?? `'${name}'`}, ${generic}`;
};

// Google Fonts v1 URL: unlike css2, a weight a family does not have (e.g. Lato 600) is mapped to the
// nearest one instead of failing the whole request, so every font in the list loads reliably.
export const googleFontsHref = (headingFont, paragraphFont) => {
  const parts = [];
  if (!SELF_HOSTED_FONTS[headingFont])
    parts.push(`${headingFont.replace(/ /g, "+")}:400,500,600,700,800`);
  if (!SELF_HOSTED_FONTS[paragraphFont] && paragraphFont !== headingFont)
    parts.push(`${paragraphFont.replace(/ /g, "+")}:400,500,600,700`);
  return parts.length
    ? `https://fonts.googleapis.com/css?family=${parts.join("|")}&display=swap`
    : null;
};
