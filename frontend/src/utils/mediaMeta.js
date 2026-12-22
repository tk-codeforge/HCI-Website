/** Server side only: loaded once in the root layout so values are in the page source. */
export async function getMediaMeta() {
  const base =
    process.env.NODE_ENV === "development"
      ? process.env.NEXT_PUBLIC_API_DEV_URL
      : process.env.NEXT_PUBLIC_API_BASE_URL;
  try {
    const response = await fetch(`${String(base || "").replace(/\/+$/, "")}/cms-parent-child/media-sync/meta`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    return response.ok ? await response.json() : {};
  } catch {
    return {}; // the site must never fail because of image metadata
  }
}