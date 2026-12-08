"use client";
// Mounted once for the whole public site. For a page that has a Desktop / Mobile banner or a device rule saved in
// CMS > Featured Image, it applies it to the page's hero (or adds a banner when the page has none).
// Pages that use the shared banner components are handled there; pages with nothing saved are never touched.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { fetchPageMedia, normalizePagePath } from "@/utils/pageMedia";
import { applyBanner } from "@/utils/pageBannerApply";

const SKIP = /^\/(cms|login|register|dashboard|profile|api|useraddress|useref|users|leads|queries|user-queries)(\/|$)/;
const ATTEMPTS = [450, 1300, 2800]; // the hero may render a moment after the page loads

export default function PageMediaApplier() {
    const pathname = usePathname();

    useEffect(() => {
        if (!pathname || SKIP.test(pathname)) return undefined;
        let cancelled = false;
        let cleanup = null;
        const timers = [];

        fetchPageMedia(normalizePagePath(pathname)).then((media) => {
            if (cancelled || !media) return;
            const wantsBanner = media.banner_desktop || media.banner_mobile || Array.isArray(media.banner_visible_on);
            if (!wantsBanner) return;
            ATTEMPTS.forEach((delay, index) => {
                timers.push(
                    setTimeout(() => {
                        if (cancelled || cleanup) return;
                        // already handled by the shared banner component
                        if (document.querySelector("[data-page-media]")) return;
                        try {
                            cleanup = applyBanner(media, document, window, { allowInsert: index === ATTEMPTS.length - 1 });
                        } catch {
                            cleanup = null;
                        }
                    }, delay)
                );
            });
        });

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
            if (cleanup) cleanup();
        };
    }, [pathname]);

    return null;
}
