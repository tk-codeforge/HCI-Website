// // // Material brand partner logo slider (Task 10). SERVER component: fetches the logos from the CMS and
// // // renders plain HTML + CSS - no client JavaScript. Put at: src/app/components/BrandPartnersSlider.jsx
// // //
// // // Usage (inside the page, normally just before the footer / at the end of the page content):
// // //   <BrandPartnersSlider path="/about-us" />
// // // `path` is the page's own public path; the section only appears when that path is ticked in
// // // CMS > Brand Partners > "Show on these pages" and at least one logo is active. Otherwise it renders nothing.
// // import React from "react";
// // import styles from "./BrandPartnersSlider.module.css";

// // const getBaseUrl = () =>
// //     process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL;

// // async function getBrandPartners(path) {
// //     try {
// //         const res = await fetch(`${getBaseUrl()}/brand-partners/public?path=${encodeURIComponent(path)}`, { next: { revalidate: 60 } });
// //         if (!res.ok) return null;
// //         const data = await res.json();
// //         return data?.show && Array.isArray(data.logos) && data.logos.length ? data : null;
// //     } catch {
// //         return null; // never break the page because of this section
// //     }
// // }

// // // only http(s) links are ever rendered
// // const safeLink = (url) => (/^https?:\/\//i.test(String(url || "")) ? url : "");

// // function Logo({ brand, clone = false }) {
// //     const href = safeLink(brand.website_url);
// //     const image = (
// //         <img
// //             src={brand.logo_url}
// //             alt={clone ? "" : brand.logo_alt || brand.name}
// //             width={160}
// //             height={64}
// //             loading="lazy"
// //             decoding="async"
// //             className={styles.logo}
// //         />
// //     );
// //     return (
// //         <li className={`${styles.item} ${clone ? styles.clone : ""}`} aria-hidden={clone ? "true" : undefined}>
// //             {href ? (
// //                 <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} (opens in a new tab)`} tabIndex={clone ? -1 : undefined}>
// //                     {image}
// //                 </a>
// //             ) : image}
// //         </li>
// //     );
// // }

// // export default async function BrandPartnersSlider({ path = "/" }) {
// //     const data = await getBrandPartners(path);
// //     if (!data) return null;

// //     const logos = data.logos.filter((brand) => brand.logo_url);
// //     if (!logos.length) return null;
// //     const scrolls = logos.length >= 6; // fewer logos than that fit on screen: no scrolling needed

// //     return (
// //         <section className={styles.section} aria-label={data.heading || "Our brand partners"}>
// //             <div className="container">
// //                 {(data.heading || data.subheading) && (
// //                     <div className={styles.head}>
// //                         {data.heading && <h2 className={`${styles.title} font-outfit`}>{data.heading}</h2>}
// //                         {data.subheading && <p className={`${styles.sub} font-poppins`}>{data.subheading}</p>}
// //                     </div>
// //                 )}
// //             </div>
// //             {scrolls ? (
// //                 <div className={styles.viewport}>
// //                     <ul className={styles.track} style={{ listStyle: "none", margin: 0, "--hc-brand-duration": `${Math.max(20, logos.length * 4)}s` }}>
// //                         {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
// //                         {logos.map((brand) => <Logo key={`c-${brand.id}`} brand={brand} clone />)}
// //                     </ul>
// //                 </div>
// //             ) : (
// //                 <ul className={styles.static} style={{ listStyle: "none", margin: 0 }}>
// //                     {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
// //                 </ul>
// //             )}
// //         </section>
// //     );
// // }




// // Material brand partner logo slider (Task 10). SERVER component: fetches the logos from the CMS and
// // renders plain HTML + CSS - no client JavaScript. Put at: src/app/components/BrandPartnersSlider.jsx
// //
// // Usage (inside the page, normally just before the footer / at the end of the page content):
// //   <BrandPartnersSlider path="/about-us" />
// // `path` is the page's own public path; the section only appears when that path is ticked in
// // CMS > Brand Partners > "Show on these pages" and at least one logo is active. Otherwise it renders nothing.
// import { SeoImg } from "@/app/components/SeoImg";
// import React from "react";
// import styles from "./BrandPartnersSlider.module.css";

// const getBaseUrl = () =>
//     process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL;

// async function getBrandPartners(path) {
//     try {
//         const res = await fetch(`${getBaseUrl()}/brand-partners/public?path=${encodeURIComponent(path)}`, { next: { revalidate: 60 } });
//         if (!res.ok) return null;
//         const data = await res.json();
//         return data?.show && Array.isArray(data.logos) && data.logos.length ? data : null;
//     } catch {
//         return null; // never break the page because of this section
//     }
// }

// // only http(s) links are ever rendered
// const safeLink = (url) => (/^https?:\/\//i.test(String(url || "")) ? url : "");

// function Logo({ brand, clone = false }) {
//     const href = safeLink(brand.website_url);
//     const image = (
//         <SeoImg
//             src={brand.logo_url}
//             alt={clone ? "" : brand.logo_alt || brand.name}
//             width={160}
//             height={64}
//             loading="lazy"
//             decoding="async"
//             className={styles.logo}
//         />
//     );
//     return (
//         <li className={`${styles.item} ${clone ? styles.clone : ""}`} aria-hidden={clone ? "true" : undefined}>
//             {href ? (
//                 <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} (opens in a new tab)`} tabIndex={clone ? -1 : undefined}>
//                     {image}
//                 </a>
//             ) : image}
//         </li>
//     );
// }

// export default async function BrandPartnersSlider({ path = "/" }) {
//     const data = await getBrandPartners(path);
//     if (!data) return null;

//     const logos = data.logos.filter((brand) => brand.logo_url);
//     if (!logos.length) return null;
//     const scrolls = logos.length >= 6; // fewer logos than that fit on screen: no scrolling needed

//     return (
//         <section className={styles.section} aria-label={data.heading || "Our brand partners"}>
//             <div className="container">
//                 {(data.heading || data.subheading) && (
//                     <div className={styles.head}>
//                         {data.heading && <h2 className={`${styles.title} font-outfit`}>{data.heading}</h2>}
//                         {data.subheading && <p className={`${styles.sub} font-poppins`}>{data.subheading}</p>}
//                     </div>
//                 )}
//             </div>
//             {scrolls ? (
//                 <div className={styles.viewport}>
//                     <ul className={styles.track} style={{ listStyle: "none", margin: 0, "--hc-brand-duration": `${Math.max(20, logos.length * 4)}s` }}>
//                         {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
//                         {logos.map((brand) => <Logo key={`c-${brand.id}`} brand={brand} clone />)}
//                     </ul>
//                 </div>
//             ) : (
//                 <ul className={styles.static} style={{ listStyle: "none", margin: 0 }}>
//                     {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
//                 </ul>
//             )}
//         </section>
//     );
// }



// Material brand partner logo slider (Task 10). SERVER component: fetches the logos from the CMS and
// renders plain HTML + CSS - no client JavaScript. Put at: src/app/components/BrandPartnersSlider.jsx
//
// Usage (inside the page, normally just before the footer / at the end of the page content):
//   <BrandPartnersSlider path="/about-us" />
// `path` is the page's own public path; the section only appears when that path is ticked in
// CMS > Brand Partners > "Show on these pages" and at least one logo is active. Otherwise it renders nothing.
import { SeoImg } from "@/app/components/SeoImg";
import React from "react";
import DOMPurify from "isomorphic-dompurify";
import styles from "./BrandPartnersSlider.module.css";

const getBaseUrl = () =>
    process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL;

async function getBrandPartners(path) {
    try {
        const res = await fetch(`${getBaseUrl()}/brand-partners/public?path=${encodeURIComponent(path)}`, { next: { revalidate: 60 } });
        if (!res.ok) return null;
        const data = await res.json();
        return data?.show && Array.isArray(data.logos) && data.logos.length ? data : null;
    } catch {
        return null; // never break the page because of this section
    }
}

// only http(s) links are ever rendered
const safeLink = (url) => (/^https?:\/\//i.test(String(url || "")) ? url : "");

function Logo({ brand, clone = false }) {
    const href = safeLink(brand.website_url);
    const image = (
        <SeoImg
            src={brand.logo_url}
            alt={clone ? "" : brand.logo_alt || brand.name}
            width={160}
            height={64}
            loading="lazy"
            decoding="async"
            className={styles.logo}
        />
    );
    return (
        <li className={`${styles.item} ${clone ? styles.clone : ""}`} aria-hidden={clone ? "true" : undefined}>
            {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} (opens in a new tab)`} tabIndex={clone ? -1 : undefined}>
                    {image}
                </a>
            ) : image}
        </li>
    );
}

// Saved from the editor -> show that HTML; never edited (null) -> show the old plain heading
function RichText({ html, fallback }) {
    if (typeof html !== "string") return fallback;
    if (!html) return null;
    return <div className={`${styles.rich} font-outfit`} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html, { FORCE_BODY: true }) }} />;
}

export default async function BrandPartnersSlider({ path = "/" }) {
    const data = await getBrandPartners(path);
    if (!data) return null;

    const logos = data.logos.filter((brand) => brand.logo_url);
    if (!logos.length) return null;
    const scrolls = logos.length >= 6; // fewer logos than that fit on screen: no scrolling needed

    return (
        <section className={styles.section} aria-label={data.heading || "Our brand partners"}>
            <div className="container">
                {(data.heading || data.subheading) && (
                    <div className={styles.head}>
                        <RichText html={data.heading_html} fallback={data.heading && <h2 className={`${styles.title} font-outfit`}>{data.heading}</h2>} />
                        <RichText html={data.subheading_html} fallback={data.subheading && <p className={`${styles.sub} font-poppins`}>{data.subheading}</p>} />
                    </div>
                )}
            </div>
            {scrolls ? (
                <div className={styles.viewport}>
                    <ul className={styles.track} style={{ listStyle: "none", margin: 0, "--hc-brand-duration": `${Math.max(20, logos.length * 4)}s` }}>
                        {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
                        {logos.map((brand) => <Logo key={`c-${brand.id}`} brand={brand} clone />)}
                    </ul>
                </div>
            ) : (
                <ul className={styles.static} style={{ listStyle: "none", margin: 0 }}>
                    {logos.map((brand) => <Logo key={brand.id} brand={brand} />)}
                </ul>
            )}
        </section>
    );
}
