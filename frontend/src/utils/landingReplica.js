// Helpers shared by the replica route (app/landing-replica/[slug]) and its admin page.
// Replicas never touch the original pages: they only READ the original defaults.

export const REPLICA_SOURCES = {
  "design-your-dream-space": { label: "Design Your Dream Space", editor: "/cms/design-your-dream-space" },
  "estimator-for-home": { label: "Estimator For Home" },
};

export const DEFAULT_REPLICA_PHONE = "7303860818";
export const DEFAULT_SLUG_SUFFIX = "delhi-ncr";
// The replica page adds this <meta> to <head>; the Meta Pixel / Google tag loaders check for it.
export const NO_TRACKING_META = "hci-no-tracking";

const digits = (value) => String(value ?? "").replace(/\D/g, "");

// "7303860818" -> "+91 73038 60818"
export function formatIndianPhone(value) {
  let d = digits(value);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length !== 10) return String(value ?? "");
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
}

const PHONE_KEYS = new Set(["phone", "telephone", "callNumber"]);
const WHATSAPP_KEYS = new Set(["whatsappNumber"]);

// Returns a copy of the page content where every phone / call / WhatsApp number is the replica's own number.
export function applyPhoneOverride(node, phone, whatsapp) {
  const callText = formatIndianPhone(phone);
  const waText = formatIndianPhone(whatsapp || phone);
  const walk = (value) => {
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out = {};
      Object.keys(value).forEach((key) => {
        if (typeof value[key] === "string" && PHONE_KEYS.has(key)) out[key] = callText;
        else if (typeof value[key] === "string" && WHATSAPP_KEYS.has(key)) out[key] = waText;
        else out[key] = walk(value[key]);
      });
      return out;
    }
    return value;
  };
  return walk(node);
}

export const getApiBaseUrl = () =>
  (process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL) || "";

export async function fetchReplicaBySlug(slug) {
  try {
    const base = getApiBaseUrl().replace(/\/+$/, "");
    const res = await fetch(`${base}/landing-replica/by-slug/${encodeURIComponent(slug)}`, { next: { revalidate: 30 } });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Replica fetch failed:", error);
    return null;
  }
}
