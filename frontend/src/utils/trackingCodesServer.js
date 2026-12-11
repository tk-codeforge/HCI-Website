// Task 39 - server-side reader for CMS > Tracking Codes.
// Same URL + cache options as utils/globalContactServer.js and common/DynamicTypography.jsx, so Next.js
// reuses the one cached /site-settings response (tag "site-settings" - refreshed when the CMS saves).
import { mergeTrackingCodes } from "./trackingCodes";

const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
);

export async function getTrackingCodes() {
  if (!API_BASE_URL) return mergeTrackingCodes(null);
  try {
    const res = await fetch(`${API_BASE_URL}/site-settings`, {
      next: { revalidate: 3600, tags: ["site-settings"] },
    });
    if (!res.ok) return mergeTrackingCodes(null);
    const data = await res.json();
    return mergeTrackingCodes(data?.tracking_codes);
  } catch (err) {
    console.error("Tracking codes fetch failed", err);
    return mergeTrackingCodes(null); // website keeps loading its current tags
  }
}
