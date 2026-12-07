// "use client";

// /**
//  * Shared "Form Settings" (CMS task 12 + 13)
//  *
//  *  - Serving-city list used by every Location dropdown   (editable in /cms/form-settings)
//  *  - Redirect URL after a successful submit, per form      (editable in /cms/form-settings)
//  *
//  * Data lives in the existing site-settings record (`form_settings` JSON column), so no
//  * new endpoint is needed. Everything here fails soft: if the request fails or nothing is
//  * saved yet, the forms keep their current behaviour (default cities, old redirect).
//  */

// import { useEffect, useState } from "react";

// export const DEFAULT_CITIES = ["Delhi", "Noida", "Gurugram", "Faridabad", "Ghaziabad"];

// /**
//  * Every enquiry / popup form on the site. `key` is what a form passes to resolveRedirect().
//  * `fallback` is what the form did BEFORE this setting existed (shown as a hint in the CMS).
//  */
// export const FORM_REGISTRY = [
//   { key: "popup", label: "Popup form (offer popup, all pages)", where: "Site-wide popup", fallback: "/thank-you", note: "A redirect set on a rule in Popup Manager still wins over this value." },
//   { key: "home-contact", label: "Home page - Reach Out With Confidence", where: "/", fallback: "" },
//   { key: "contact-page", label: "Contact Us page form", where: "/contact", fallback: "/thank-you" },
//   { key: "experience-noida", label: "Experience Center - Noida", where: "/experience-center", fallback: "/thank-you" },
//   { key: "experience-noida-extension", label: "Experience Center - Noida Extension", where: "/experience-center-noida-extension", fallback: "/thank-you" },
//   { key: "experience-gurugram", label: "Experience Center - Gurugram", where: "/experience-center-gurugram", fallback: "/thank-you" },
//   { key: "experience-faridabad", label: "Experience Center - Faridabad", where: "/experience-center-faridabad", fallback: "/thank-you" },
//   { key: "experience-new-delhi", label: "Experience Center - New Delhi", where: "/experience-center-new-delhi", fallback: "/thank-you" },
//   { key: "experience-center", label: "Experience Center - any other center page", where: "Other experience center pages", fallback: "/thank-you" },
//   { key: "city-sidebar", label: "City / service pages - sidebar form", where: "City pages", fallback: "" },
//   { key: "city-bottom", label: "City / service pages - bottom contact form", where: "City pages", fallback: "" },
//   { key: "warranty", label: "Warranty support form", where: "/warranty-assurance", fallback: "/thank-you" },
//   { key: "refer", label: "Refer & Earn form", where: "/refer-and-earn", fallback: "/thank-you" },
//   { key: "interior-future", label: "Interior Designs From The Future form", where: "/interior-designs-from-the-future", fallback: "" },
//   { key: "landing-dream-space", label: "Landing page - Design Your Dream Space", where: "/design-your-dream-space", fallback: "" },
//   { key: "landing-dream-home", label: "Landing page - Creating The Home Of Your Dreams", where: "/creating-the-home-of-your-dreams", fallback: "/thank-you" },
//   { key: "living-room", label: "Living room product form", where: "/living-room", fallback: "" },
// ];

// // Experience-center pages -> form key (so each center can have its own redirect)
// const EXPERIENCE_KEY_BY_PATH = {
//   "/experience-center": "experience-noida",
//   "/experience-center-noida": "experience-noida",
//   "/experience-center-noida-extension": "experience-noida-extension",
//   "/experience-center-gurugram": "experience-gurugram",
//   "/experience-center-faridabad": "experience-faridabad",
//   "/experience-center-new-delhi": "experience-new-delhi",
// };

// export const experienceFormKey = (pathname) =>
//   EXPERIENCE_KEY_BY_PATH[String(pathname || "").split("?")[0].replace(/\/+$/, "")] || "experience-center";

// const DEFAULTS = { cities: DEFAULT_CITIES, redirects: {} };

// // A redirect must be a site path ("/thank-you") or a full http(s) URL. Anything else is ignored.
// export const isSafeRedirect = (url) => {
//   const value = String(url || "").trim();
//   if (!value) return false;
//   if (value.startsWith("/")) return !value.startsWith("//");
//   return /^https?:\/\/[^\s]+$/i.test(value);
// };

// export const cleanCities = (list) => {
//   const seen = new Set();
//   const out = [];
//   (Array.isArray(list) ? list : []).forEach((item) => {
//     const city = String(item || "").trim().replace(/\s+/g, " ");
//     const id = city.toLowerCase();
//     if (city && !seen.has(id)) {
//       seen.add(id);
//       out.push(city);
//     }
//   });
//   return out;
// };

// export const normalizeFormSettings = (raw) => {
//   let value = raw;
//   if (typeof value === "string") {
//     try { value = JSON.parse(value); } catch { value = null; }
//   }
//   const cities = cleanCities(value?.cities);
//   const redirects = {};
//   Object.entries(value?.redirects || {}).forEach(([key, url]) => {
//     if (isSafeRedirect(url)) redirects[key] = String(url).trim();
//   });
//   return { cities: cities.length ? cities : DEFAULT_CITIES, redirects };
// };

// // ---- one shared request per page (cached for a minute) -------------------------------
// const CACHE_MS = 60 * 1000;
// const cache = { at: 0, data: null, promise: null };

// const apiBase = () =>
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;

// export const fetchFormSettings = ({ force = false } = {}) => {
//   if (!force && cache.data && Date.now() - cache.at < CACHE_MS) return Promise.resolve(cache.data);
//   if (!force && cache.promise) return cache.promise;

//   cache.promise = fetch(`${apiBase()}/site-settings`, { headers: { Accept: "application/json" } })
//     .then((res) => (res.ok ? res.json() : null))
//     .then((json) => {
//       const data = normalizeFormSettings(json?.form_settings);
//       cache.data = data;
//       cache.at = Date.now();
//       return data;
//     })
//     .catch(() => cache.data || DEFAULTS)
//     .finally(() => { cache.promise = null; });

//   return cache.promise;
// };

// // Call after saving in the CMS so the next read is fresh
// export const resetFormSettingsCache = () => { cache.at = 0; cache.data = null; };

// /** { cities, redirects } - starts with the defaults, then swaps in the CMS values. */
// export function useFormSettings() {
//   const [settings, setSettings] = useState(() => cache.data || DEFAULTS);

//   useEffect(() => {
//     let alive = true;
//     fetchFormSettings().then((data) => { if (alive) setSettings(data); });
//     return () => { alive = false; };
//   }, []);

//   return settings;
// }

// /**
//  * The URL to send the visitor to after a successful submit.
//  * CMS value for this form -> else `fallback` (what the form did before; "" = stay on the page).
//  */
// export const resolveRedirect = (redirects, formKey, fallback = "") => {
//   const configured = redirects?.[formKey];
//   return isSafeRedirect(configured) ? String(configured).trim() : fallback;
// };

// /** Same as resolveRedirect, but reads the CMS value fresh at submit time. */
// export const getRedirectUrl = async (formKey, fallback = "") => {
//   const { redirects } = await fetchFormSettings();
//   return resolveRedirect(redirects, formKey, fallback);
// };

// export const goToUrl = (url) => {
//   if (typeof window === "undefined" || !isSafeRedirect(url)) return;
//   window.location.href = String(url).trim();
// };




"use client";

/**
 * Shared "Form Settings" (CMS task 12 + 13)
 *
 *  - Serving-city list used by every Location dropdown   (editable in /cms/form-settings)
 *  - Redirect URL after a successful submit, per form      (editable in /cms/form-settings)
 *
 * Data lives in the existing site-settings record (`form_settings` JSON column), so no
 * new endpoint is needed. Everything here fails soft: if the request fails or nothing is
 * saved yet, the forms keep their current behaviour (default cities, old redirect).
 */

import { useEffect, useState } from "react";

export const DEFAULT_CITIES = ["Delhi", "Noida", "Gurugram", "Faridabad", "Ghaziabad"];

/**
 * Every enquiry / popup form on the site. `key` is what a form passes to resolveRedirect().
 * `fallback` is what the form did BEFORE this setting existed (shown as a hint in the CMS).
 */
export const FORM_REGISTRY = [
  { key: "home-contact", label: "Home page - Reach Out With Confidence", where: "/", fallback: "" },
  { key: "contact-page", label: "Contact Us page form", where: "/contact", fallback: "/thank-you" },
  { key: "experience-noida", label: "Experience Center - Noida", where: "/experience-center", fallback: "/thank-you" },
  { key: "experience-noida-extension", label: "Experience Center - Noida Extension", where: "/experience-center-noida-extension", fallback: "/thank-you" },
  { key: "experience-gurugram", label: "Experience Center - Gurugram", where: "/experience-center-gurugram", fallback: "/thank-you" },
  { key: "experience-faridabad", label: "Experience Center - Faridabad", where: "/experience-center-faridabad", fallback: "/thank-you" },
  { key: "experience-new-delhi", label: "Experience Center - New Delhi", where: "/experience-center-new-delhi", fallback: "/thank-you" },
  { key: "experience-center", label: "Experience Center - any other center page", where: "Other experience center pages", fallback: "/thank-you" },
  { key: "city-sidebar", label: "City / service pages - sidebar form", where: "City pages", fallback: "" },
  { key: "city-bottom", label: "City / service pages - bottom contact form", where: "City pages", fallback: "" },
  { key: "warranty", label: "Warranty support form", where: "/warranty-assurance", fallback: "/thank-you" },
  { key: "refer", label: "Refer & Earn form", where: "/refer-and-earn", fallback: "/thank-you" },
  { key: "landing-dream-home", label: "Landing page - Creating The Home Of Your Dreams", where: "/creating-the-home-of-your-dreams", fallback: "/thank-you" },
];

// Experience-center pages -> form key (so each center can have its own redirect)
const EXPERIENCE_KEY_BY_PATH = {
  "/experience-center": "experience-noida",
  "/experience-center-noida": "experience-noida",
  "/experience-center-noida-extension": "experience-noida-extension",
  "/experience-center-gurugram": "experience-gurugram",
  "/experience-center-faridabad": "experience-faridabad",
  "/experience-center-new-delhi": "experience-new-delhi",
};

export const experienceFormKey = (pathname) =>
  EXPERIENCE_KEY_BY_PATH[String(pathname || "").split("?")[0].replace(/\/+$/, "")] || "experience-center";

const DEFAULTS = { cities: DEFAULT_CITIES, redirects: {} };

// A redirect must be a site path ("/thank-you") or a full http(s) URL. Anything else is ignored.
export const isSafeRedirect = (url) => {
  const value = String(url || "").trim();
  if (!value) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  return /^https?:\/\/[^\s]+$/i.test(value);
};

export const cleanCities = (list) => {
  const seen = new Set();
  const out = [];
  (Array.isArray(list) ? list : []).forEach((item) => {
    const city = String(item || "").trim().replace(/\s+/g, " ");
    const id = city.toLowerCase();
    if (city && !seen.has(id)) {
      seen.add(id);
      out.push(city);
    }
  });
  return out;
};

export const normalizeFormSettings = (raw) => {
  let value = raw;
  if (typeof value === "string") {
    try { value = JSON.parse(value); } catch { value = null; }
  }
  const cities = cleanCities(value?.cities);
  const redirects = {};
  Object.entries(value?.redirects || {}).forEach(([key, url]) => {
    if (isSafeRedirect(url)) redirects[key] = String(url).trim();
  });
  return { cities: cities.length ? cities : DEFAULT_CITIES, redirects };
};

// ---- one shared request per page (cached for a minute) -------------------------------
const CACHE_MS = 60 * 1000;
const cache = { at: 0, data: null, promise: null };

const apiBase = () =>
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

export const fetchFormSettings = ({ force = false } = {}) => {
  if (!force && cache.data && Date.now() - cache.at < CACHE_MS) return Promise.resolve(cache.data);
  if (!force && cache.promise) return cache.promise;

  cache.promise = fetch(`${apiBase()}/site-settings`, { headers: { Accept: "application/json" } })
    .then((res) => (res.ok ? res.json() : null))
    .then((json) => {
      const data = normalizeFormSettings(json?.form_settings);
      cache.data = data;
      cache.at = Date.now();
      return data;
    })
    .catch(() => cache.data || DEFAULTS)
    .finally(() => { cache.promise = null; });

  return cache.promise;
};

// Call after saving in the CMS so the next read is fresh
export const resetFormSettingsCache = () => { cache.at = 0; cache.data = null; };

/** { cities, redirects } - starts with the defaults, then swaps in the CMS values. */
export function useFormSettings() {
  const [settings, setSettings] = useState(() => cache.data || DEFAULTS);

  useEffect(() => {
    let alive = true;
    fetchFormSettings().then((data) => { if (alive) setSettings(data); });
    return () => { alive = false; };
  }, []);

  return settings;
}

/**
 * The URL to send the visitor to after a successful submit.
 * CMS value for this form -> else `fallback` (what the form did before; "" = stay on the page).
 */
export const resolveRedirect = (redirects, formKey, fallback = "") => {
  const configured = redirects?.[formKey];
  return isSafeRedirect(configured) ? String(configured).trim() : fallback;
};

/** Same as resolveRedirect, but reads the CMS value fresh at submit time. */
export const getRedirectUrl = async (formKey, fallback = "") => {
  const { redirects } = await fetchFormSettings();
  return resolveRedirect(redirects, formKey, fallback);
};

export const goToUrl = (url) => {
  if (typeof window === "undefined" || !isSafeRedirect(url)) return;
  window.location.href = String(url).trim();
};
