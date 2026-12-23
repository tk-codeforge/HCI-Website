// // // Use client is optional, but good if you add interactivity later
// // import Link from "next/link";
// // import MainLayout from "./layouts/MainLayout";
// // import NotFoundLogger from "./components/NotFoundLogger";

// // export const metadata = {
// //   title: "Page Not Found - High Creation Interior",
// //   description: "The page you are looking for does not exist.",
// // };

// // export default function NotFound() {
// //   return (
// //     <MainLayout>
// //             <NotFoundLogger />
// //       <div 
// //         className="container d-flex flex-column justify-content-center align-items-center text-center" 
// //         style={{ minHeight: "60vh", padding: "50px 15px" }}
// //       >
// //         <h1 
// //           className="display-1 fw-bold" 
// //           style={{ color: "#ff914d", fontSize: "6rem" }}
// //         >
// //           404
// //         </h1>
// //         <h2 className="mb-3 text-dark fw-bold">Oops! Page Not Found</h2>
// //         <p className="mb-5 text-muted" style={{ maxWidth: "500px" }}>
// //           The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
// //         </p>
// //         <Link 
// //           href="/" 
// //           className="know_more px-4 py-2 text-decoration-none"
// //         >
// //           Go Back to Homepage
// //         </Link>
// //       </div>
// //     </MainLayout>
// //   );
// // }




// // Task 45: the "Page not found" screen. Content: CMS > 404 Page. SEO: Global SEO Tag "/404".
// // Next.js sends this with a real 404 status.
// import MainLayout from "./layouts/MainLayout";
// import NotFoundLogger from "./components/NotFoundLogger";
// import JsonLd from "./components/JsonLd";
// import { getRobotsDirectives } from "@/utils/seoHelpers";
// import {
//   DEFAULT_NOT_FOUND_HTML,
//   NOT_FOUND_CACHE_TAG,
//   NOT_FOUND_CONTENT_TYPE,
//   NOT_FOUND_ROUTE,
//   NOT_FOUND_SEO_DEFAULTS,
//   hasNotFoundContent,
// } from "@/utils/notFoundPage";

// const getBaseUrl = () =>
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;

// // Next.js prepares this screen along with other routes, so these requests must stay cached
// // (never "no-store") and must give up quickly if the API hangs. CMS saves refresh the tag.
// async function getJson(path) {
//   try {
//     const res = await fetch(`${getBaseUrl()}${path}`, {
//       next: { revalidate: 3600, tags: [NOT_FOUND_CACHE_TAG] },
//       signal: AbortSignal.timeout(4000),
//     });
//     if (!res.ok) return null;
//     const text = await res.text();
//     return text ? JSON.parse(text) : null;
//   } catch (err) {
//     console.error(`404 page fetch error (${path}):`, err?.message || err);
//     return null;
//   }
// }

// const getSeoData = () => getJson(`/seo-tag/route?path=${encodeURIComponent(NOT_FOUND_ROUTE)}`);

// async function getPageHtml() {
//   const raw = await getJson(`/cms-content/${NOT_FOUND_CONTENT_TYPE}`);
//   const record = Array.isArray(raw) ? raw[0] : raw;
//   const html = record?.json_content?.html;
//   return hasNotFoundContent(html) ? html : DEFAULT_NOT_FOUND_HTML;
// }

// export async function generateMetadata() {
//   const seo = await getSeoData();
//   const title = seo?.meta_title || NOT_FOUND_SEO_DEFAULTS.meta_title;
//   const description = seo?.meta_description || NOT_FOUND_SEO_DEFAULTS.meta_description;

//   return {
//     title,
//     description,
//     ...(seo?.keywords && { keywords: seo.keywords }),
//     // A missing URL must not claim to be another page (the root layout sets "/").
//     alternates: { canonical: null },
//     robots: getRobotsDirectives(seo || NOT_FOUND_SEO_DEFAULTS),
//     openGraph: {
//       title: seo?.og_title || title,
//       description: seo?.og_description || description,
//       type: "website",
//       images: [{ url: seo?.og_image || "/images/new_hc_logo.png" }],
//     },
//   };
// }

// export default async function NotFound() {
//   const [seo, html] = await Promise.all([getSeoData(), getPageHtml()]);

//   return (
//     <MainLayout>
//       <NotFoundLogger />
//       <JsonLd data={seo?.custom_schema} />
//       <section className="py-5" style={{ minHeight: "60vh" }}>
//         <div className="container" dangerouslySetInnerHTML={{ __html: html }} />
//       </section>
//     </MainLayout>
//   );
// }




// Task 45: the "Page not found" screen. Content: CMS > 404 Page. SEO: Global SEO Tag "/404".
// Next.js sends this with a real 404 status.
import MainLayout from "./layouts/MainLayout";
import NotFoundLogger from "./components/NotFoundLogger";
import JsonLd from "./components/JsonLd";
import { getRobotsDirectives } from "@/utils/seoHelpers";
import {
  DEFAULT_NOT_FOUND_HTML,
  NOT_FOUND_CACHE_TAG,
  NOT_FOUND_CONTENT_TYPE,
  NOT_FOUND_ROUTE,
  NOT_FOUND_SEO_DEFAULTS,
  hasNotFoundContent,
} from "@/utils/notFoundPage";

const getBaseUrl = () =>
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

// Next.js prepares this screen along with other routes, so these requests must stay cached
// (never "no-store") and must give up quickly if the API hangs. CMS saves refresh the tag.
async function getJson(path) {
  try {
    const res = await fetch(`${getBaseUrl()}${path}`, {
      next: { revalidate: 3600, tags: [NOT_FOUND_CACHE_TAG] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch (err) {
    console.error(`404 page fetch error (${path}):`, err?.message || err);
    return null;
  }
}

const getSeoData = () => getJson(`/seo-tag/route?path=${encodeURIComponent(NOT_FOUND_ROUTE)}`);

async function getPageHtml() {
  const raw = await getJson(`/cms-content/${NOT_FOUND_CONTENT_TYPE}`);
  const record = Array.isArray(raw) ? raw[0] : raw;
  const html = record?.json_content?.html;
  return hasNotFoundContent(html) ? html : DEFAULT_NOT_FOUND_HTML;
}

export async function generateMetadata() {
  const seo = await getSeoData();
  const title = seo?.meta_title || NOT_FOUND_SEO_DEFAULTS.meta_title;
  const description = seo?.meta_description || NOT_FOUND_SEO_DEFAULTS.meta_description;

  return {
    title,
    description,
    ...(seo?.keywords && { keywords: seo.keywords }),
    // A missing URL must not claim to be another page (the root layout sets "/").
    alternates: { canonical: null },
    // a 404 page is never indexable, whatever the /404 SEO record says
    robots: { index: false, follow: getRobotsDirectives(seo || NOT_FOUND_SEO_DEFAULTS).follow },
    openGraph: {
      title: seo?.og_title || title,
      description: seo?.og_description || description,
      type: "website",
      images: [{ url: seo?.og_image || "/images/new_hc_logo.png" }],
    },
  };
}

export default async function NotFound() {
  const [seo, html] = await Promise.all([getSeoData(), getPageHtml()]);

  return (
    <MainLayout>
      <NotFoundLogger />
      <JsonLd data={seo?.custom_schema} />
      <section className="py-5" style={{ minHeight: "60vh" }}>
        <div className="container" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </MainLayout>
  );
}
