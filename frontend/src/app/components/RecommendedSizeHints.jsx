// "use client";
// // CMS-wide helper: under every banner / featured-image upload field it shows the recommended size and,
// // after a file is chosen, warns (never blocks) when the picture has the wrong shape or is too small.
// // It only adds small text next to the field - it does not change any form, value or save logic.
// // To switch it off for one field, add the attribute data-no-size-hint to the <input type="file">.
// import { useEffect } from "react";
// import { IMAGE_SPECS, specText, readImageSize } from "@/utils/pageMedia";

// const PROCESSED = "data-size-hint";

// function labelTextFor(input) {
//     if (input.id) {
//         try {
//             const exact = document.querySelector(`label[for="${CSS.escape(input.id)}"]`);
//             if (exact) return exact.textContent || "";
//         } catch {
//             /* ignore */
//         }
//     }
//     // otherwise: the closest label written before the field
//     let el = input;
//     for (let depth = 0; depth < 3 && el; depth += 1) {
//         let sibling = el.previousElementSibling;
//         while (sibling) {
//             if (sibling.tagName === "LABEL") return sibling.textContent || "";
//             const inner = sibling.querySelector?.("label");
//             if (inner) return inner.textContent || "";
//             sibling = sibling.previousElementSibling;
//         }
//         el = el.parentElement;
//     }
//     return "";
// }

// function slotFor(input) {
//     const text = `${input.name || ""} ${input.id || ""} ${labelTextFor(input)}`.toLowerCase();
//     if (/mobile/.test(text) && /(banner|hero|bg|background|cover|image)/.test(text)) return IMAGE_SPECS.bannerMobile;
//     if (/featured/.test(text)) return IMAGE_SPECS.featured;
//     if (/(banner|hero)/.test(text)) return IMAGE_SPECS.bannerDesktop;
//     return null;
// }

// function decorate(input) {
//     if (input.hasAttribute(PROCESSED) || input.hasAttribute("data-no-size-hint")) return;
//     const accept = String(input.getAttribute("accept") || "").toLowerCase();
//     if (!/image|webp|jpe?g|png/.test(accept)) return;
//     const spec = slotFor(input);
//     input.setAttribute(PROCESSED, "1");
//     if (!spec) return;

//     const holderText = input.parentElement?.textContent || "";
//     if (!/recommended|\d{3,4}\s*[x×]\s*\d{3,4}/i.test(holderText)) {
//         const hint = document.createElement("small");
//         hint.className = "hci-size-hint d-block text-primary mt-1";
//         hint.textContent = specText(spec);
//         input.insertAdjacentElement("afterend", hint);
//     }

//     input.addEventListener(
//         "change",
//         async () => {
//             const old = input.parentElement?.querySelector?.(".hci-size-warn");
//             old?.remove();
//             const file = input.files?.[0];
//             if (!file || !file.type.startsWith("image/")) return;
//             const size = await readImageSize(file);
//             if (!size) return;
//             const wanted = spec.width / spec.height;
//             const off = Math.abs(size.width / size.height - wanted) / wanted > 0.2 || size.width < spec.width * 0.6;
//             if (!off) return;
//             const warn = document.createElement("small");
//             warn.className = "hci-size-warn d-block text-danger mt-1";
//             warn.textContent = `This image is ${size.width} × ${size.height} px; ${spec.width} × ${spec.height} px (${spec.shape}) is recommended, so it may look cropped or blurry.`;
//             input.insertAdjacentElement("afterend", warn);
//         },
//         { passive: true }
//     );
// }

// export default function RecommendedSizeHints() {
//     useEffect(() => {
//         let frame = 0;
//         const scan = () => {
//             frame = 0;
//             try {
//                 document.querySelectorAll(`input[type="file"]:not([${PROCESSED}])`).forEach(decorate);
//             } catch {
//                 /* hints are optional */
//             }
//         };
//         const queue = () => {
//             if (!frame) frame = requestAnimationFrame(scan);
//         };
//         scan();
//         const observer = new MutationObserver(queue);
//         observer.observe(document.body, { childList: true, subtree: true });
//         return () => {
//             observer.disconnect();
//             if (frame) cancelAnimationFrame(frame);
//         };
//     }, []);
//     return null;
// }




"use client";
// CMS-wide helper: under every banner / featured-image upload field it shows the recommended size and,
// after a file is chosen, warns (never blocks) when the picture has the wrong shape or is too small.
// It only adds small text next to the field - it does not change any form, value or save logic.
// To switch it off for one field, add the attribute data-no-size-hint to the <input type="file">.
import { useEffect } from "react";
import { IMAGE_SPECS, specText, readImageSize } from "@/utils/pageMedia";

const PROCESSED = "data-size-hint";

function labelTextFor(input) {
    if (input.id) {
        try {
            const exact = document.querySelector(`label[for="${CSS.escape(input.id)}"]`);
            if (exact) return exact.textContent || "";
        } catch {
            /* ignore */
        }
    }
    // otherwise: the closest label written before the field
    let el = input;
    for (let depth = 0; depth < 3 && el; depth += 1) {
        let sibling = el.previousElementSibling;
        while (sibling) {
            if (sibling.tagName === "LABEL") return sibling.textContent || "";
            const inner = sibling.querySelector?.("label");
            if (inner) return inner.textContent || "";
            sibling = sibling.previousElementSibling;
        }
        el = el.parentElement;
    }
    return "";
}

function slotFor(input) {
    const text = `${input.name || ""} ${input.id || ""} ${labelTextFor(input)}`.toLowerCase();
    if (/mobile/.test(text) && /(banner|hero|bg|background|cover|image)/.test(text)) return IMAGE_SPECS.bannerMobile;
    if (/featured/.test(text)) return IMAGE_SPECS.featured;
    if (/(banner|hero)/.test(text)) return IMAGE_SPECS.bannerDesktop;
    return null;
}

function decorate(input) {
    if (input.hasAttribute(PROCESSED) || input.hasAttribute("data-no-size-hint")) return;
    const accept = String(input.getAttribute("accept") || "").toLowerCase();
    if (!/image|webp|jpe?g|png/.test(accept)) return;
    const spec = slotFor(input);
    input.setAttribute(PROCESSED, "1");
    if (!spec) return;

    const holderText = input.parentElement?.textContent || "";
    if (!/recommended|\d{3,4}\s*[x×]\s*\d{3,4}/i.test(holderText)) {
        const hint = document.createElement("small");
        hint.className = "hci-size-hint d-block text-primary mt-1";
        hint.textContent = specText(spec);
        input.insertAdjacentElement("afterend", hint);
    }

    input.addEventListener(
        "change",
        async () => {
            const old = input.parentElement?.querySelector?.(".hci-size-warn");
            old?.remove();
            const file = input.files?.[0];
            if (!file || !file.type.startsWith("image/")) return;
            const size = await readImageSize(file);
            if (!size) return;
            const wanted = spec.width / spec.height;
            const off = Math.abs(size.width / size.height - wanted) / wanted > 0.2 || size.width < spec.width * 0.6;
            if (!off) return;
            const warn = document.createElement("small");
            warn.className = "hci-size-warn d-block text-danger mt-1";
            warn.textContent = `This image is ${size.width} × ${size.height} px; ${spec.width} × ${spec.height} px (${spec.shape}) is recommended, so it may look cropped or blurry.`;
            input.insertAdjacentElement("afterend", warn);
        },
        { passive: true }
    );
}

export default function RecommendedSizeHints() {
    useEffect(() => {
        let frame = 0;
        const scan = () => {
            frame = 0;
            try {
                document.querySelectorAll(`input[type="file"]:not([${PROCESSED}])`).forEach(decorate);
            } catch {
                /* hints are optional */
            }
        };
        const queue = () => {
            if (!frame) frame = requestAnimationFrame(scan);
        };
        scan();
        const observer = new MutationObserver(queue);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => {
            observer.disconnect();
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);
    return null;
}
