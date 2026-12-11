"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Same base URL logic as utils/api.js (dev URL locally, live URL in production).
const API_BASE = String(
    (process.env.NODE_ENV === "development"
        ? process.env.NEXT_PUBLIC_API_DEV_URL
        : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
).replace(/\/+$/, "");

// Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
let lastSent = { url: "", at: 0 };

/**
 * Renders nothing. Reports the current URL to the CMS 404 Log
 * every time the website's "Page Not Found" page is shown.
 */
export default function NotFoundLogger() {
    const pathname = usePathname();

    useEffect(() => {
        if (!API_BASE || typeof window === "undefined") return;

        const url = `${window.location.pathname}${window.location.search}`;
        const now = Date.now();
        if (lastSent.url === url && now - lastSent.at < 3000) return;
        lastSent = { url, at: now };

        try {
            fetch(`${API_BASE}/not-found-log`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url, referrer: document.referrer || "" }),
                keepalive: true,
            }).catch(() => {});
        } catch {
            // Logging must never break the 404 page.
        }
    }, [pathname]);

    return null;
}
