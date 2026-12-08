// Applies a page's Desktop / Mobile banner and device rule to pages that do NOT use the shared banner
// components (those pages draw their own hero). Pure DOM code, no React.
// It only runs for pages that have a banner or device rule saved in CMS > Featured Image, so every other
// page is never touched. Returns a cleanup function.

const MOBILE_QUERY = "(max-width: 767px)";
const DEVICES = ["desktop", "tablet", "mobile"];

const isSkipped = (el) => !!el.closest("header, nav, footer, [data-no-page-banner], .modal, .admin-layout-container");

// The page's hero = the first wide, tall picture (or CSS background) near the top of the page.
export function findBanner(doc = document, win = window) {
    const root = doc.querySelector("main") || doc.body;
    const wide = win.innerWidth * 0.8;
    const nearTop = (rect) => rect.top + win.scrollY < 900;

    for (const img of root.querySelectorAll("img")) {
        if (isSkipped(img)) continue;
        const rect = img.getBoundingClientRect();
        if (rect.width >= wide && rect.height >= 120 && nearTop(rect)) return { type: "img", el: img };
    }
    let checked = 0;
    for (const el of root.querySelectorAll("section, div")) {
        if (++checked > 400) break;
        if (isSkipped(el)) continue;
        const bg = win.getComputedStyle(el).backgroundImage || "";
        if (!bg.includes("url(")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width >= wide && rect.height >= 120 && nearTop(rect)) return { type: "bg", el };
    }
    return null;
}

function hideOnDevices(wrapper, visibleOn) {
    const touched = [];
    if (Array.isArray(visibleOn)) {
        DEVICES.filter((d) => !visibleOn.includes(d)).forEach((d) => {
            wrapper.setAttribute(`data-visible-${d}`, "false");
            touched.push(d);
        });
    }
    return () => touched.forEach((d) => wrapper.removeAttribute(`data-visible-${d}`));
}

export function applyBanner(media, doc = document, win = window, { allowInsert = false } = {}) {
    const hasImages = !!(media.banner_desktop || media.banner_mobile);
    const found = findBanner(doc, win);
    const cleanups = [];

    if (found?.type === "img") {
        const img = found.el;
        const wrapper = img.closest("section") || img.parentElement || img;
        wrapper.setAttribute("data-page-media", "1");
        cleanups.push(() => wrapper.removeAttribute("data-page-media"));
        cleanups.push(hideOnDevices(wrapper, media.banner_visible_on));

        if (hasImages) {
            const picture = img.closest("picture");
            if (picture) {
                const made = [];
                if (media.banner_desktop) made.push(Object.assign(doc.createElement("source"), { media: "(min-width: 768px)", srcset: media.banner_desktop }));
                if (media.banner_mobile) made.push(Object.assign(doc.createElement("source"), { media: MOBILE_QUERY, srcset: media.banner_mobile }));
                made.reverse().forEach((source) => picture.insertBefore(source, picture.firstChild));
                cleanups.push(() => made.forEach((source) => source.remove()));
            } else {
                const original = { src: img.getAttribute("src"), srcset: img.getAttribute("srcset"), sizes: img.getAttribute("sizes"), alt: img.getAttribute("alt") };
                const mq = win.matchMedia(MOBILE_QUERY);
                const pick = () => {
                    const url = mq.matches ? media.banner_mobile : media.banner_desktop;
                    if (url) {
                        img.removeAttribute("srcset");
                        img.removeAttribute("sizes");
                        img.setAttribute("src", url);
                    } else {
                        if (original.srcset) img.setAttribute("srcset", original.srcset);
                        if (original.sizes) img.setAttribute("sizes", original.sizes);
                        if (original.src) img.setAttribute("src", original.src);
                    }
                };
                pick();
                mq.addEventListener?.("change", pick);
                cleanups.push(() => {
                    mq.removeEventListener?.("change", pick);
                    ["src", "srcset", "sizes", "alt"].forEach((name) => (original[name] === null ? img.removeAttribute(name) : img.setAttribute(name, original[name])));
                });
            }
            if (media.banner_alt) img.setAttribute("alt", media.banner_alt);
        }
        return () => cleanups.reverse().forEach((fn) => fn());
    }

    if (found?.type === "bg") {
        const el = found.el;
        el.setAttribute("data-page-media", "1");
        cleanups.push(() => el.removeAttribute("data-page-media"));
        cleanups.push(hideOnDevices(el, media.banner_visible_on));
        if (hasImages) {
            el.setAttribute("data-pm-bg", "1");
            const style = doc.createElement("style");
            style.setAttribute("data-pm-style", "1");
            const desktop = media.banner_desktop ? `[data-pm-bg]{background-image:url("${media.banner_desktop}") !important;}` : "";
            const mobile = media.banner_mobile ? `@media ${MOBILE_QUERY}{[data-pm-bg]{background-image:url("${media.banner_mobile}") !important;}}` : "";
            style.textContent = desktop + mobile;
            doc.head.appendChild(style);
            cleanups.push(() => {
                style.remove();
                el.removeAttribute("data-pm-bg");
            });
        }
        return () => cleanups.reverse().forEach((fn) => fn());
    }

    // The page has no banner of its own: add one at the top of the page content.
    if (allowInsert && hasImages) {
        const main = doc.querySelector("main");
        if (!main) return null;
        const box = doc.createElement("div");
        box.setAttribute("data-page-media", "1");
        box.className = "hc-banner-nocopy";
        const picture = doc.createElement("picture");
        if (media.banner_desktop) picture.appendChild(Object.assign(doc.createElement("source"), { media: "(min-width: 768px)", srcset: media.banner_desktop }));
        if (media.banner_mobile) picture.appendChild(Object.assign(doc.createElement("source"), { media: MOBILE_QUERY, srcset: media.banner_mobile }));
        const img = doc.createElement("img");
        img.src = media.banner_desktop || media.banner_mobile;
        img.alt = media.banner_alt || "";
        img.decoding = "async";
        img.style.cssText = "display:block;width:100%;height:auto;max-height:600px;object-fit:cover;";
        picture.appendChild(img);
        box.appendChild(picture);
        main.insertBefore(box, main.firstChild);
        cleanups.push(hideOnDevices(box, media.banner_visible_on));
        cleanups.push(() => box.remove());
        return () => cleanups.reverse().forEach((fn) => fn());
    }
    return null;
}
