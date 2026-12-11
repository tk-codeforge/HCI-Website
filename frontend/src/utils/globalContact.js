// Task 33 - Global Site Settings (Contact Details and Numbers)
// One source for the phone, WhatsApp, emails, addresses, map links, opening hours,
// social links and key numbers used across the website.
// Saved in CMS > Global Site Settings (site_settings.phone / email / address / *_url + site_settings.global_contact JSON).
// Safe on the server and in the browser (no server-only imports here).

// The values the website shows today. Used whenever a field is still empty in the CMS,
// so nothing changes on the live site until an admin edits a value.
export const DEFAULT_GLOBAL_CONTACT = {
  phone: "+91 7070701373",
  toll_free: "1800-1200-532",
  whatsapp_number: "+91 9560277787",
  email: "info@hcinterior.in",
  care_email: "care@hcinterior.in",
  opening_hours: "",
  offices: [
    { name: "Corporate Office", address: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", map_link: "" },
    { name: "Workshop", address: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", map_link: "" },
  ],
  experience_centers: [
    { name: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301", map_link: "", phone: "", opening_hours: "" },
    { name: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018", map_link: "", phone: "", opening_hours: "" },
    { name: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002", map_link: "", phone: "", opening_hours: "" },
  ],
  socials: {
    facebook_url: "https://www.facebook.com/HighCreationInteriorProjectsPvtLtd/",
    instagram_url: "https://www.instagram.com/highcreationinterior/",
    twitter_url: "",
    linkedin_url: "https://www.linkedin.com/company/high-creation-interior-projects-private-limited/",
    pinterest_url: "https://in.pinterest.com/highcreation41/",
    youtube_url: "https://www.youtube.com/@HIGHCREATIONINTERIOR/",
  },
  // Empty = each page keeps the numbers it already shows (e.g. home page counters)
  stats: { projects: "", clients: "", staff: "", years: "" },
  // Off = footer contact column and Contact page keep their own CMS values
  sync: { footer: false, contact_page: false },
};

export const STAT_KEYS = ["projects", "clients", "staff", "years"];
export const STAT_LABELS = {
  projects: "Completed Projects",
  clients: "Happy Clients",
  staff: "Staff / Team Members",
  years: "Years of Experience",
};
export const SOCIAL_KEYS = ["facebook_url", "instagram_url", "twitter_url", "linkedin_url", "pinterest_url", "youtube_url"];

// Placeholders the backend seeds into a brand-new site_settings row - never shown on the website.
const SEED_PLACEHOLDERS = ["+91-9999999999", "Noida, Uttar Pradesh, India"];

const str = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());
const real = (v) => {
  const s = str(v);
  return s && !SEED_PLACEHOLDERS.includes(s) ? s : "";
};

const parseJson = (raw) => {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try { return JSON.parse(raw) || {}; } catch { return {}; }
};

const cleanList = (list, fields) =>
  (Array.isArray(list) ? list : [])
    .map((item) => Object.fromEntries(fields.map((f) => [f, str(item?.[f])])))
    .filter((item) => item.name || item.address);

/**
 * Turns the raw /site-settings response into one complete contact object.
 * Every empty field falls back to DEFAULT_GLOBAL_CONTACT.
 */
export function mergeGlobalContact(settings) {
  const s = (Array.isArray(settings) ? settings[0] : settings?.data || settings) || {};
  const gc = parseJson(s.global_contact);
  const D = DEFAULT_GLOBAL_CONTACT;

  const offices = cleanList(gc.offices, ["name", "address", "map_link"]);
  // Keep the main office in sync with the older single "address" column if only that one is filled
  if (!offices.length && real(s.address)) offices.push({ name: "Corporate Office", address: real(s.address), map_link: "" });

  const centers = cleanList(gc.experience_centers, ["name", "address", "map_link", "phone", "opening_hours"]);

  const socials = {};
  SOCIAL_KEYS.forEach((k) => { socials[k] = real(s[k]) || D.socials[k]; });

  const statsIn = gc.stats && typeof gc.stats === "object" ? gc.stats : {};
  const stats = {};
  STAT_KEYS.forEach((k) => { stats[k] = str(statsIn[k]); });

  const syncIn = gc.sync && typeof gc.sync === "object" ? gc.sync : {};

  return {
    phone: real(s.phone) || D.phone,
    toll_free: real(gc.toll_free) || D.toll_free,
    whatsapp_number: real(gc.whatsapp_number) || D.whatsapp_number,
    email: real(s.email) || D.email,
    care_email: real(gc.care_email) || D.care_email,
    opening_hours: real(gc.opening_hours) || D.opening_hours,
    offices: offices.length ? offices : D.offices,
    experience_centers: centers.length ? centers : D.experience_centers,
    socials,
    stats,
    sync: { footer: syncIn.footer === true, contact_page: syncIn.contact_page === true },
  };
}

/** "+91 70707 01373" -> "917070701373" (10-digit numbers get the India code) */
export function toDialDigits(number) {
  let d = str(number).replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10 && !/^1800|^1860/.test(d)) d = `91${d}`;
  return d;
}

/** tel: link. Toll-free numbers (1800...) are dialled without a country code. */
export function toTelHref(number) {
  const d = toDialDigits(number);
  if (!d) return "";
  return /^1800|^1860/.test(d) ? `tel:${d}` : `tel:+${d}`;
}

/** https://wa.me/<digits> link, optional pre-filled text */
export function toWhatsAppHref(number, text) {
  const d = toDialDigits(number);
  if (!d) return "";
  return `https://wa.me/${d}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Only http(s) links are used on the website */
export function safeLink(url) {
  const u = str(url);
  return /^https?:\/\/\S+$/i.test(u) ? u : "";
}
