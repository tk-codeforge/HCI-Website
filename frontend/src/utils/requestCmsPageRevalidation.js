/** Non-blocking cache refresh for CMS screens that use native fetch instead of Axios. */
export async function requestCmsPageRevalidation({ routeHint } = {}) {
  if (typeof window === "undefined" || !window.location.pathname.startsWith("/cms/")) return false;

  try {
    const response = await fetch("/api/revalidate-content", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "content-update",
        adminPath: window.location.pathname,
        routeHint: routeHint || null,
      }),
    });
    return response.ok;
  } catch (error) {
    // A successful content save must remain successful even if cache refresh is unavailable.
    console.error("CMS page cache refresh request failed:", error);
    return false;
  }
}
