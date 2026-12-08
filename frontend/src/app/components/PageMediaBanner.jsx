// "use client";
// // Rendered inside the <picture> of the shared page banner (BackgroundImageWithHeading).
// // If "Page Images & Devices" has a Desktop / Mobile banner or device rule for this page, it is applied here.
// // When nothing is set it renders a harmless "not all" <source> and the banner looks exactly as before.
// import { useEffect, useRef, useState } from "react";
// import { usePathname } from "next/navigation";
// import { normalizePagePath } from "@/utils/pageMedia";

// const cache = new Map();

// async function loadPageMedia(path) {
//     if (cache.has(path)) return cache.get(path);
//     const request = (async () => {
//         try {
//             const base =
//                 process.env.NODE_ENV === "development"
//                     ? process.env.NEXT_PUBLIC_API_DEV_URL
//                     : process.env.NEXT_PUBLIC_API_BASE_URL;
//             if (!base) return null;
//             const res = await fetch(`${base}/page-media/route?path=${encodeURIComponent(path)}`);
//             if (!res.ok) return null;
//             const data = await res.json();
//             return data && data.id ? data : null;
//         } catch {
//             return null;
//         }
//     })();
//     cache.set(path, request);
//     return request;
// }

// const DEVICES = ["desktop", "tablet", "mobile"];

// export default function PageMediaBanner() {
//     const pathname = usePathname();
//     const anchor = useRef(null);
//     const [media, setMedia] = useState(null);

//     useEffect(() => {
//         let alive = true;
//         loadPageMedia(normalizePagePath(pathname || "/")).then((data) => alive && setMedia(data));
//         return () => {
//             alive = false;
//         };
//     }, [pathname]);

//     // Show-on-devices rule for the whole banner (uses the global data-visible-* CSS).
//     useEffect(() => {
//         const wrapper = anchor.current?.closest?.(".hc-banner-nocopy");
//         if (!wrapper) return undefined;
//         const visibleOn = Array.isArray(media?.banner_visible_on) ? media.banner_visible_on : null;
//         const touched = [];
//         if (visibleOn) {
//             DEVICES.filter((device) => !visibleOn.includes(device)).forEach((device) => {
//                 wrapper.setAttribute(`data-visible-${device}`, "false");
//                 touched.push(device);
//             });
//         }
//         return () => touched.forEach((device) => wrapper.removeAttribute(`data-visible-${device}`));
//     }, [media]);

//     return (
//         <>
//             {media?.banner_desktop ? <source media="(min-width: 768px)" srcSet={media.banner_desktop} /> : null}
//             {media?.banner_mobile ? <source media="(max-width: 767px)" srcSet={media.banner_mobile} /> : null}
//             <source ref={anchor} media="not all" srcSet="data:," />
//         </>
//     );
// }



"use client";
// Rendered inside the <picture> of the shared page banners (BackgroundImageWithHeading and BackgroundImageRow).
// If CMS > Featured Image has a Desktop / Mobile banner or device rule for this page, it is applied here.
// When nothing is set it renders a harmless "not all" <source> and the banner looks exactly as before.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { fetchPageMedia, normalizePagePath } from "@/utils/pageMedia";

const DEVICES = ["desktop", "tablet", "mobile"];

export default function PageMediaBanner() {
    const pathname = usePathname();
    const anchor = useRef(null);
    const [media, setMedia] = useState(null);

    useEffect(() => {
        let alive = true;
        fetchPageMedia(normalizePagePath(pathname || "/")).then((data) => alive && setMedia(data));
        return () => {
            alive = false;
        };
    }, [pathname]);

    useEffect(() => {
        const wrapper = anchor.current?.closest?.(".hc-banner-nocopy");
        if (!wrapper || !media) return undefined;
        const visibleOn = Array.isArray(media.banner_visible_on) ? media.banner_visible_on : null;
        const touched = [];
        wrapper.setAttribute("data-page-media", "1"); // tells the site-wide applier this banner is already handled
        if (visibleOn) {
            DEVICES.filter((device) => !visibleOn.includes(device)).forEach((device) => {
                wrapper.setAttribute(`data-visible-${device}`, "false");
                touched.push(device);
            });
        }
        return () => {
            wrapper.removeAttribute("data-page-media");
            touched.forEach((device) => wrapper.removeAttribute(`data-visible-${device}`));
        };
    }, [media]);

    return (
        <>
            {media?.banner_desktop ? <source media="(min-width: 768px)" srcSet={media.banner_desktop} /> : null}
            {media?.banner_mobile ? <source media="(max-width: 767px)" srcSet={media.banner_mobile} /> : null}
            <source ref={anchor} media="not all" srcSet="data:," />
        </>
    );
}
