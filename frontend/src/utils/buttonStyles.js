// Single source of truth for the CMS "Global Button Style" setting (Task 5).
// Used by: app/cms/site-setting/page.jsx (form + live preview),
//          app/common/DynamicTypography.jsx (site CSS) and
//          app/components/GrapesEditorComponent.jsx (editor canvas preview).
// Stored as ONE json value in site_settings.button_style - nothing is applied until an admin saves it.

export const DEFAULT_BUTTON_STYLE = {
  shared: {
    font: "paragraph", // "paragraph" = body font, "heading" = heading font (both come from Typography settings)
    font_size: 15, // px
    font_weight: 600,
    text_transform: "none", // none | uppercase | capitalize
    letter_spacing: 0, // px
    radius: 8, // px (999 = pill)
    padding_y: 10, // px
    padding_x: 24, // px
  },
  primary: {
    bg: "#ff914d",
    text: "#ffffff",
    border: "#ff914d",
    hover_bg: "#e07a38",
    hover_text: "#ffffff",
    hover_border: "#e07a38",
  },
  secondary: {
    bg: "transparent",
    text: "#454038",
    border: "#454038",
    hover_bg: "#454038",
    hover_text: "#ffffff",
    hover_border: "#454038",
  },
};

export const TEXT_TRANSFORMS = ["none", "uppercase", "capitalize"];
export const FONT_WEIGHTS = [400, 500, 600, 700, 800];

// Buttons inside the admin CMS keep their normal Bootstrap look - only the public website is restyled.
const SCOPE = ":not(.admin-layout-container *)";

// Filled buttons -> "primary" variant.
export const PRIMARY_SELECTORS = [
  ".hc-btn-primary", ".btn-primary", ".btn-warning", ".know_more", ".read_morebtn",
  ".get_btn", ".hc-submit-btn", ".exp-submit-btn",
  // home page: hero banner button, About 3D button, counter-row button, factory "View More"
  ".banner-btn", ".about3d-cta", ".btn-primary-modern", ".btn-factory-cta",
];
// Outlined buttons -> "secondary" variant.
export const SECONDARY_SELECTORS = [".hc-btn-secondary", ".btn-secondary", ".btn-dark", ".btn_services", ".btn-outline-modern",
  // home page: Estimate Calculator "Calculate Estimate" (outlined, fills when the card is hovered)
  ".btn-card-action",
];
// Buttons that sit on a coloured / photo background: they take the shape + text style (size, radius,
// padding, font) but keep their own colours, otherwise they could become invisible.
export const SHAPE_ONLY_SELECTORS = [
  ".btn_knowmore", ".btn_knowmoreblack", ".home_btn",
  ".know_mores", // home page "The Way We Work" cards (colour comes from the CMS card colour)
];
// Secondary buttons that also show their hover colours while a parent card is hovered.
export const SECONDARY_PARENT_HOVER = [".property-card:hover .btn-card-action"];

const COLOR_RE = /^(#[0-9a-fA-F]{3,8}|transparent|rgba?\(\s*\d{1,3}\s*(,\s*\d{1,3}\s*){2}(,\s*(0|1|0?\.\d+)\s*)?\))$/;
export const isValidColor = (v) => typeof v === "string" && COLOR_RE.test(v.trim());
const color = (v, fallback) => (typeof v === "string" && COLOR_RE.test(v.trim()) ? v.trim() : fallback);
const num = (v, min, max, fallback) => {
  if (v === null || v === undefined || (typeof v === "string" && v.trim() === "")) return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const oneOf = (v, list, fallback) => (list.includes(v) ? v : fallback);

// Accepts whatever came from the database (null, partial, tampered) and always returns a safe, complete object.
export const mergeButtonStyle = (raw) => {
  const d = DEFAULT_BUTTON_STYLE;
  const src = raw && typeof raw === "object" ? raw : {};
  const s = src.shared || {};
  const variant = (key) => {
    const v = src[key] || {};
    const base = d[key];
    return {
      bg: color(v.bg, base.bg),
      text: color(v.text, base.text),
      border: color(v.border, base.border),
      hover_bg: color(v.hover_bg, base.hover_bg),
      hover_text: color(v.hover_text, base.hover_text),
      hover_border: color(v.hover_border, base.hover_border),
    };
  };
  return {
    shared: {
      font: oneOf(s.font, ["paragraph", "heading"], d.shared.font),
      font_size: num(s.font_size, 11, 28, d.shared.font_size),
      font_weight: oneOf(Number(s.font_weight), FONT_WEIGHTS, d.shared.font_weight),
      text_transform: oneOf(s.text_transform, TEXT_TRANSFORMS, d.shared.text_transform),
      letter_spacing: num(s.letter_spacing, 0, 4, d.shared.letter_spacing),
      radius: num(s.radius, 0, 999, d.shared.radius),
      padding_y: num(s.padding_y, 0, 40, d.shared.padding_y),
      padding_x: num(s.padding_x, 0, 80, d.shared.padding_x),
    },
    primary: variant("primary"),
    secondary: variant("secondary"),
  };
};

// True once an admin has saved a button style (the existing website buttons change only after that).
export const hasButtonStyle = (raw) => Boolean(raw && typeof raw === "object" && raw.shared);

const list = (selectors, suffix = "") => selectors.map((s) => `${s}${SCOPE}${suffix}`).join(",\n");

// Builds the CSS for the whole website (and the editor canvas).
// Nothing saved yet: only the new .hc-btn-primary / .hc-btn-secondary classes (editor blocks) are styled,
// with the defaults, and every existing button on the site stays exactly as it is today.
export const buildButtonCss = (raw) => {
  const saved = hasButtonStyle(raw);
  const { shared: s, primary: p, secondary: q } = mergeButtonStyle(raw);
  const PRIMARY = saved ? PRIMARY_SELECTORS : [".hc-btn-primary"];
  const SECONDARY = saved ? SECONDARY_SELECTORS : [".hc-btn-secondary"];
  const SHAPE_ONLY = saved ? SHAPE_ONLY_SELECTORS : [];
  const family = s.font === "heading" ? "var(--dynamic-heading-font)" : "var(--dynamic-paragraph-font)";

  const shape = `
  font-family: ${family} !important;
  font-size: ${s.font_size}px !important;
  font-weight: ${s.font_weight} !important;
  text-transform: ${s.text_transform} !important;
  letter-spacing: ${s.letter_spacing}px !important;
  border-radius: ${s.radius}px !important;
  padding: ${s.padding_y}px ${s.padding_x}px !important;
  line-height: 1.4 !important;
  text-decoration: none !important;
  transition: background-color .2s ease, color .2s ease, border-color .2s ease;`;

  const colours = (v) => `
  background-color: ${v.bg} !important;
  color: ${v.text} !important;
  background-image: none !important;
  box-shadow: none !important;
  border: 1px solid ${v.border} !important;`;

  const hover = (v) => `
  background-color: ${v.hover_bg} !important;
  color: ${v.hover_text} !important;
  border-color: ${v.hover_border} !important;`;

  const cursor = "cursor: pointer;";

  return `
/* Global Button Style (CMS > Global Site Settings > Button Style) */
.hc-btn { display: inline-block; text-align: center; vertical-align: middle; ${cursor} }
${list([...PRIMARY, ...SECONDARY, ...SHAPE_ONLY])} {${shape}
}
${list(PRIMARY)} {${colours(p)}
}
${list(PRIMARY, ":hover")},
${list(PRIMARY, ":focus-visible")} {${hover(p)}
}
${list(SECONDARY)} {${colours(q)}
}
${list(SECONDARY, ":hover")},
${list(SECONDARY, ":focus-visible")}${saved ? `,\n${list(SECONDARY_PARENT_HOVER)}` : ""} {${hover(q)}
}
${list([...PRIMARY, ...SECONDARY], ":disabled")} {
  opacity: .6;
  cursor: not-allowed;
}
`.trim();
};
