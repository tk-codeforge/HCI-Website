"use client";
// Task 22 - optional visitor "Save" button (Pinterest) on gallery & blog images.
// Mounted once in ClientLayout. It is controlled from CMS > Pinterest (site setting `pinterest_save_enabled`).
// Put at: src/app/components/PinterestSaveOverlay.jsx
//
// How it works: one hover listener on the whole page. When a visitor hovers a large image inside a gallery or
// blog page, a small "Save" button appears on that image. Clicking it opens Pinterest's own pin-create window
// (visitor pins to THEIR board), with this page as the link-back. No Pinterest script is loaded and the
// connected HCI account is not used.
//
// Opt-out for a single image: add the attribute data-pin-nopin="true" to the <img>.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import api from "@/utils/api";

// Pages whose images can be saved (gallery + blog).
const ALLOWED_PATHS = /^\/(blog|blogs|blog-detail|design-idea\/gallery|award-gallery\/gallery|gallery|gallery-inner|portfolio|reallife-portfolio)(\/|$)/;
const MIN_SIZE = 200; // px - ignores logos, icons and thumbnails
const BUTTON_SIZE = { w: 68, h: 32 };

const absoluteUrl = (src) => {
    try {
        const url = new URL(src, window.location.href);
        return ["http:", "https:"].includes(url.protocol) ? url.toString() : "";
    } catch {
        return "";
    }
};

const pickSource = (img) => {
    // currentSrc is the real file the browser picked (works with next/image and srcset).
    const raw = img.currentSrc || img.src || "";
    if (!raw || raw.startsWith("data:") || raw.startsWith("blob:")) return "";
    // Next.js optimizer URLs: /_next/image?url=<original>&w=..
    try {
        const parsed = new URL(raw, window.location.href);
        if (parsed.pathname === "/_next/image" && parsed.searchParams.get("url")) {
            return absoluteUrl(parsed.searchParams.get("url"));
        }
    } catch {
        /* fall through */
    }
    return absoluteUrl(raw);
};

export default function PinterestSaveOverlay() {
    const pathname = usePathname();
    const [enabled, setEnabled] = useState(false);
    const [target, setTarget] = useState(null); // { img, top, left }
    const hideTimer = useRef(null);

    // 1. Is the feature switched on in CMS > Pinterest?
    useEffect(() => {
        if (!pathname || !ALLOWED_PATHS.test(pathname)) {
            setEnabled(false);
            return undefined;
        }
        let cancelled = false;
        api
            .get("/site-settings")
            .then((res) => {
                const data = res?.data?.data ?? res?.data ?? {};
                if (!cancelled) setEnabled(!!data.pinterest_save_enabled);
            })
            .catch(() => {
                if (!cancelled) setEnabled(false);
            });
        return () => {
            cancelled = true;
        };
    }, [pathname]);

    // 2. Hover handling (event delegation - works for images rendered later, sliders and lightboxes too)
    useEffect(() => {
        if (!enabled) {
            setTarget(null);
            return undefined;
        }

        const show = (img) => {
            const rect = img.getBoundingClientRect();
            setTarget({
                img,
                top: Math.max(rect.top, 0) + 10,
                left: Math.min(rect.right, window.innerWidth) - BUTTON_SIZE.w - 10,
            });
        };

        const onOver = (event) => {
            const img = event.target instanceof Element ? event.target.closest("img") : null;
            if (!img) return;
            if (img.closest("[data-pin-save-button]")) return;
            if (img.dataset.pinNopin === "true" || img.closest("[data-pin-nopin='true']")) return;
            if (img.closest("header, nav, footer")) return;
            const rect = img.getBoundingClientRect();
            if (rect.width < MIN_SIZE || rect.height < MIN_SIZE) return;
            if (!pickSource(img)) return;
            clearTimeout(hideTimer.current);
            show(img);
        };

        const onOut = (event) => {
            if (event.relatedTarget instanceof Element && event.relatedTarget.closest("[data-pin-save-button]")) return;
            clearTimeout(hideTimer.current);
            hideTimer.current = setTimeout(() => setTarget(null), 250);
        };

        const hide = () => setTarget(null);

        document.addEventListener("mouseover", onOver);
        document.addEventListener("mouseout", onOut);
        window.addEventListener("scroll", hide, { passive: true });
        window.addEventListener("resize", hide);
        return () => {
            document.removeEventListener("mouseover", onOver);
            document.removeEventListener("mouseout", onOut);
            window.removeEventListener("scroll", hide);
            window.removeEventListener("resize", hide);
            clearTimeout(hideTimer.current);
        };
    }, [enabled]);

    if (!enabled || !target) return null;

    const save = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const media = pickSource(target.img);
        if (!media) return;
        // Link back to the page the visitor is on (without hash).
        const pageUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
        const description = (target.img.getAttribute("alt") || document.title || "").trim().slice(0, 500);
        const pinUrl =
            "https://www.pinterest.com/pin/create/button/" +
            `?url=${encodeURIComponent(pageUrl)}` +
            `&media=${encodeURIComponent(media)}` +
            `&description=${encodeURIComponent(description)}`;
        window.open(pinUrl, "pinterest_save", "popup=yes,width=750,height=650,noopener,noreferrer");
    };

    return (
        <button
            type="button"
            data-pin-save-button
            aria-label="Save this image to Pinterest"
            onClick={save}
            onMouseEnter={() => clearTimeout(hideTimer.current)}
            onMouseLeave={() => {
                hideTimer.current = setTimeout(() => setTarget(null), 250);
            }}
            style={{
                position: "fixed",
                top: target.top,
                left: target.left,
                width: BUTTON_SIZE.w,
                height: BUTTON_SIZE.h,
                zIndex: 9000,
                border: 0,
                borderRadius: 16,
                background: "#e60023",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                lineHeight: "32px",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,.3)",
            }}
        >
            Save
        </button>
    );
}
