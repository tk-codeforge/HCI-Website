// Task 33 - server-side reader for CMS > Global Site Settings (contact details and numbers).
// Same URL + cache options as common/DynamicTypography.jsx, so Next.js reuses the one cached
// /site-settings response (tag "site-settings" - refreshed instantly when the CMS saves).
import { mergeGlobalContact } from "./globalContact";

const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
);

export async function getGlobalContact() {
  if (!API_BASE_URL) return mergeGlobalContact({});
  try {
    const res = await fetch(`${API_BASE_URL}/site-settings`, {
      next: { revalidate: 3600, tags: ["site-settings"] },
    });
    if (!res.ok) return mergeGlobalContact({});
    return mergeGlobalContact(await res.json());
  } catch (err) {
    console.error("Global contact settings fetch failed", err);
    return mergeGlobalContact({}); // website keeps its current values
  }
}
