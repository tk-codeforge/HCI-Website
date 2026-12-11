// Task 39 - Tracking Codes in One Place
// One CMS setting (CMS > Tracking Codes) for the Google Tag Manager container ID plus optional
// header / footer code. Safe on the server and in the browser (no server-only imports here).
//
// Nothing changes on the live site until an admin edits the setting: the defaults below are
// exactly what the website loads today (same GTM container, GA4 / Google Ads / Meta Pixel still
// loaded from the site code, no extra header / footer code).
import { SITE_GTM_ID } from "./trackingDefaults";

export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,12}$/;
export const TRACKING_CODE_MAX = 20000;

export const DEFAULT_TRACKING_CODES = {
  gtm_id: SITE_GTM_ID,
  header_code: "",
  footer_code: "",
  // true  = GA4, Google Ads and Meta Pixel keep loading from the website code (today's behaviour)
  // false = only GTM (+ any header / footer code) loads; every other tag must live inside GTM
  legacy_direct_tags: true,
};

const parseJson = (raw) => {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try { return JSON.parse(raw) || {}; } catch { return {}; }
};

// Merge what the CMS saved over the defaults. Anything missing or invalid falls back to today's value.
export function mergeTrackingCodes(raw) {
  const r = parseJson(raw);

  let gtmId = DEFAULT_TRACKING_CODES.gtm_id;
  if (typeof r.gtm_id === "string") {
    const id = r.gtm_id.trim().toUpperCase();
    // saved empty = admin turned GTM off on purpose; otherwise it must look like a real container ID
    if (id === "" || GTM_ID_PATTERN.test(id)) gtmId = id;
  }

  return {
    gtm_id: gtmId,
    header_code: typeof r.header_code === "string" ? r.header_code : "",
    footer_code: typeof r.footer_code === "string" ? r.footer_code : "",
    legacy_direct_tags: r.legacy_direct_tags === false ? false : true,
  };
}

// The GTM container snippet / loader - must only be added through the GTM ID field.
const GTM_LOADER = /googletagmanager\.com\/(gtm\.js|ns\.html)/i;
// Tags the website itself still loads while "legacy_direct_tags" is on.
const DIRECT_TAGS = /googletagmanager\.com\/gtag\/js|connect\.facebook\.net\/[^"'\s]*fbevents\.js|fbq\s*\(\s*['"]init['"]|gtag\s*\(\s*['"]config['"]/i;

// Blocking problems (the backend rejects the same things).
export function findTrackingCodeError({ gtm_id, header_code, footer_code }) {
  const id = String(gtm_id || "").trim().toUpperCase();
  if (id && !GTM_ID_PATTERN.test(id)) return "GTM ID must look like GTM-XXXXXXX (letters and numbers only).";
  const boxes = [["Header code", header_code], ["Footer code", footer_code]];
  for (const [label, code] of boxes) {
    const text = String(code || "");
    if (text.length > TRACKING_CODE_MAX) return `${label} is too long (maximum ${TRACKING_CODE_MAX} characters).`;
    if (GTM_LOADER.test(text) || (id && text.toUpperCase().includes(id))) {
      return `${label} already contains the Google Tag Manager snippet. Remove it - the website loads GTM from the GTM ID field.`;
    }
  }
  return "";
}

// Non-blocking hints shown in the CMS.
export function findTrackingCodeWarnings({ header_code, footer_code, legacy_direct_tags }) {
  const warnings = [];
  if (legacy_direct_tags !== false) {
    ["Header code", "Footer code"].forEach((label, i) => {
      const text = String((i === 0 ? header_code : footer_code) || "");
      if (DIRECT_TAGS.test(text)) {
        warnings.push(`${label} looks like it adds GA4 / Google Ads / Meta Pixel, which the website already loads. Add such tags inside GTM instead to avoid double counting.`);
      }
    });
  }
  return warnings;
}
