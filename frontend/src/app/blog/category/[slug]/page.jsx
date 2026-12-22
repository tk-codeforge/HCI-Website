// // import MainLayout from "../../../layouts/MainLayout";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { notFound } from "next/navigation";
// // import { format } from "date-fns";
// // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // import { getCanonicalUrl, SITE_URL } from "@/utils/seoHelpers";

// // export const dynamic = "force-dynamic";
// // export const revalidate = 0;

// // const API_BASE_URL = (
// //   process.env.NODE_ENV === "development"
// //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // const PAGE_SIZE = 9;

// // async function getCategoryPage(slug, page = 1) {
// //   try {
// //     const url = `${API_BASE_URL}/cms-blog/category/${encodeURIComponent(slug)}?page=${page}&limit=${PAGE_SIZE}`;
// //     const response = await fetch(url, { next: { revalidate: 60 } });
// //     if (!response.ok) return null;
// //     const data = await response.json();
// //     if (!data || !data.category || !Array.isArray(data.posts)) return null;
// //     return data;
// //   } catch (error) {
// //     console.error("Blog category fetch failed:", error);
// //     return null;
// //   }
// // }

// // const getPlainText = (value) =>
// //   String(value || "")
// //     .replace(/<!--([\s\S]*?)-->/g, " ")
// //     .replace(/<[^>]*>/g, " ")
// //     .replace(/&nbsp;/gi, " ")
// //     .replace(/&amp;/gi, "&")
// //     .replace(/\s+/g, " ")
// //     .trim();

// // const getPublishedDate = (value) => {
// //   if (!value) return "Recent";
// //   const date = new Date(value);
// //   return Number.isNaN(date.getTime()) ? "Recent" : format(date, "MMM dd, yyyy");
// // };

// // export async function generateMetadata({ params }) {
// //   const resolvedParams = await params;
// //   const slug = resolvedParams?.slug;
// //   if (!slug) return { title: "Blog Category | High Creation Interior" };

// //   const data = await getCategoryPage(slug, 1);
// //   const category = data?.category;
// //   if (!category) {
// //     return {
// //       title: "Category Not Found | High Creation Interior",
// //       robots: { index: false, follow: true },
// //     };
// //   }

// //   const title =
// //     category.meta_title ||
// //     category.h1 ||
// //     `${category.name} Blogs | High Creation Interior`;
// //   const description =
// //     category.meta_description ||
// //     category.intro ||
// //     `Explore the latest ${category.name} articles, ideas and expert insights from High Creation Interior.`;
// //   const canonical = getCanonicalUrl({
// //     fallbackPath: `/blog/category/${slug}`,
// //     siteUrl: SITE_URL,
// //   });

// //   return {
// //     title,
// //     description,
// //     alternates: { canonical },
// //     robots: { index: true, follow: true },
// //     openGraph: {
// //       title,
// //       description,
// //       url: canonical,
// //       type: "website",
// //       images: [{ url: "/images/new_hc_logo.png" }],
// //     },
// //   };
// // }

// // export default async function BlogCategoryPage({ params, searchParams }) {
// //   const resolvedParams = await params;
// //   const resolvedSearchParams = await searchParams;
// //   const slug = resolvedParams?.slug;
// //   // Strict page number: "abc", "0", "1.5", "01" are 404, not silently page 1.
// //   const rawPage = Array.isArray(resolvedSearchParams?.page) ? resolvedSearchParams.page[0] : resolvedSearchParams?.page;
// //   if (rawPage !== undefined && !/^[1-9]\d{0,3}$/.test(String(rawPage))) notFound();
// //   const page = rawPage === undefined ? 1 : Number(rawPage);

// //   if (!slug) notFound();

// //   const data = await getCategoryPage(slug, page);
// //   if (!data?.category) notFound();

// //   const category = data.category;
// //   const posts = data.posts;
// //   const totalPages = Math.max(1, Number(data.totalPages) || 1);
// //   // Pages past the last real page (e.g. ?page=100) do not exist.
// //   if (page > totalPages) notFound();
// //   const currentPage = Number(data.page) || page;
// //   const heading = category.h1 || `${category.name} Blogs`;
// //   const intro = category.intro || `Explore our latest ${category.name} ideas, inspiration and expert advice.`;

// //   return (
// //     <MainLayout>
// //       <main className="bg-light pb-5">
// //         <section
// //           className="py-5 text-center"
// //           style={{
// //             background: "linear-gradient(135deg, #fff7f1 0%, #f8fafc 100%)",
// //             borderBottom: "1px solid #e2e8f0",
// //           }}
// //         >
// //           <div className="container">
// //             <nav aria-label="Breadcrumb" className="small mb-3">
// //               <Link href="/blog" className="text-decoration-none text-muted">Blog</Link>
// //               <span className="mx-2 text-muted">/</span>
// //               <span className="text-dark" aria-current="page">{category.name}</span>
// //             </nav>
// //             <h1 className="fw-bold text-dark mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
// //               {heading}
// //             </h1>
// //             <p className="text-muted mx-auto mb-0 fs-5" style={{ maxWidth: 760 }}>
// //               {intro}
// //             </p>
// //           </div>
// //         </section>

// //         <section className="container py-5" aria-label={`${category.name} articles`}>
// //           <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
// //             <h2 className="h3 fw-bold mb-0">{category.name} Articles</h2>
// //             <Link href="/blog" className="btn btn-outline-dark rounded-pill px-4">
// //               All Articles
// //             </Link>
// //           </div>

// //           {posts.length === 0 ? (
// //             <div className="text-center py-5 bg-white rounded-4 border">
// //               <h2 className="h4 text-muted">No published articles in this category yet.</h2>
// //               <Link href="/blog" className="btn btn-dark rounded-pill mt-3 px-4">Browse all blogs</Link>
// //             </div>
// //           ) : (
// //             <>
// //               <div className="row g-4">
// //                 {posts.map((post) => {
// //                   const imageSrc = post.image || "/images/Blog/blo_img1.webp";
// //                   const categoryLabel = post.category?.name || post.category_name || category.name;
// //                   const description = getPlainText(post.description);
// //                   return (
// //                     <div className="col-md-6 col-lg-4" key={post.id}>
// //                       <Link href={getBlogHref(post)} className="text-decoration-none h-100 d-block">
// //                         <article className="h-100 bg-white rounded-4 overflow-hidden border shadow-sm d-flex flex-column">
// //                           <div style={{ position: "relative", width: "100%", aspectRatio: "22 / 12" }}>
// //                             <Image
// //                               src={imageSrc}
// //                               alt={post.image_alt || post.title || defaultAltText}
// //                               fill
// //                               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// //                               style={{ objectFit: "cover" }}
// //                             />
// //                           </div>
// //                           <div className="p-4 d-flex flex-column flex-grow-1">
// //                             <div className="d-flex justify-content-between align-items-center gap-2 mb-3 small">
// //                               <span className="text-uppercase fw-bold" style={{ color: "#c45a1a", letterSpacing: ".05em" }}>
// //                                 {categoryLabel}
// //                               </span>
// //                               <span className="text-muted text-nowrap">{getPublishedDate(post.published_on)}</span>
// //                             </div>
// //                             <h3 className="h5 fw-bold text-dark mb-3">{post.title}</h3>
// //                             {description && <p className="text-muted small mb-3">{description.slice(0, 150)}{description.length > 150 ? "…" : ""}</p>}
// //                             <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
// //                               <span className="small text-muted">
// //                                 <FaUserCircle className="me-1" /> {post.author?.name || post.writer_name || "HC Team"}
// //                               </span>
// //                               <span className="small fw-bold text-dark">Read article <FaArrowRight /></span>
// //                             </div>
// //                           </div>
// //                         </article>
// //                       </Link>
// //                     </div>
// //                   );
// //                 })}
// //               </div>

// //               {totalPages > 1 && (
// //                 <nav className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-5" aria-label="Category pagination">
// //                   {currentPage > 1 && (
// //                     <Link
// //                       href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage - 1}`}
// //                       className="btn btn-outline-dark rounded-pill px-4"
// //                     >
// //                       Previous
// //                     </Link>
// //                   )}
// //                   {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
// //                     <Link
// //                       key={pageNumber}
// //                       href={`/blog/category/${encodeURIComponent(slug)}?page=${pageNumber}`}
// //                       className={`btn rounded-circle ${pageNumber === currentPage ? "btn-dark" : "btn-outline-dark"}`}
// //                       aria-current={pageNumber === currentPage ? "page" : undefined}
// //                       aria-label={`Page ${pageNumber}`}
// //                       style={{ width: 42, height: 42, padding: 0, display: "inline-flex", justifyContent: "center", alignItems: "center" }}
// //                     >
// //                       {pageNumber}
// //                     </Link>
// //                   ))}
// //                   {currentPage < totalPages && (
// //                     <Link
// //                       href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage + 1}`}
// //                       className="btn btn-outline-dark rounded-pill px-4"
// //                     >
// //                       Next
// //                     </Link>
// //                   )}
// //                 </nav>
// //               )}
// //             </>
// //           )}
// //         </section>
// //       </main>
// //     </MainLayout>
// //   );
// // }




// import MainLayout from "../../../layouts/MainLayout";
// import Image from "next/image";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { format } from "date-fns";
// import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// import { defaultAltText, getBlogHref } from "@/utils/helper";
// import { getCanonicalUrl, SITE_URL } from "@/utils/seoHelpers";

// export const revalidate = 300; // SPD-02: ISR (was force-dynamic + revalidate 0)
// export async function generateStaticParams() {
//   return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
// }


// const API_BASE_URL = (
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL
// ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// const PAGE_SIZE = 9;

// async function getCategoryPage(slug, page = 1) {
//   try {
//     const url = `${API_BASE_URL}/cms-blog/category/${encodeURIComponent(slug)}?page=${page}&limit=${PAGE_SIZE}`;
//     const response = await fetch(url, { next: { revalidate: 60 } });
//     if (!response.ok) return null;
//     const data = await response.json();
//     if (!data || !data.category || !Array.isArray(data.posts)) return null;
//     return data;
//   } catch (error) {
//     console.error("Blog category fetch failed:", error);
//     return null;
//   }
// }

// const getPlainText = (value) =>
//   String(value || "")
//     .replace(/<!--([\s\S]*?)-->/g, " ")
//     .replace(/<[^>]*>/g, " ")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/\s+/g, " ")
//     .trim();

// const getPublishedDate = (value) => {
//   if (!value) return "Recent";
//   const date = new Date(value);
//   return Number.isNaN(date.getTime()) ? "Recent" : format(date, "MMM dd, yyyy");
// };

// export async function generateMetadata({ params }) {
//   const resolvedParams = await params;
//   const slug = resolvedParams?.slug;
//   if (!slug) return { title: "Blog Category | High Creation Interior" };

//   const data = await getCategoryPage(slug, 1);
//   const category = data?.category;
//   if (!category) {
//     return {
//       title: "Category Not Found | High Creation Interior",
//       robots: { index: false, follow: true },
//     };
//   }

//   const title =
//     category.meta_title ||
//     category.h1 ||
//     `${category.name} Blogs | High Creation Interior`;
//   const description =
//     category.meta_description ||
//     category.intro ||
//     `Explore the latest ${category.name} articles, ideas and expert insights from High Creation Interior.`;
//   const canonical = getCanonicalUrl({
//     fallbackPath: `/blog/category/${slug}`,
//     siteUrl: SITE_URL,
//   });

//   return {
//     title,
//     description,
//     alternates: { canonical },
//     robots: { index: true, follow: true },
//     openGraph: {
//       title,
//       description,
//       url: canonical,
//       type: "website",
//       images: [{ url: "/images/new_hc_logo.png" }],
//     },
//   };
// }

// export async function BlogCategoryListing({ params, searchParams }) {
//   const resolvedParams = await params;
//   const resolvedSearchParams = await searchParams;
//   const slug = resolvedParams?.slug;
//   // Strict page number: "abc", "0", "1.5", "01" are 404, not silently page 1.
//   const rawPage = Array.isArray(resolvedSearchParams?.page) ? resolvedSearchParams.page[0] : resolvedSearchParams?.page;
//   if (rawPage !== undefined && !/^[1-9]\d{0,3}$/.test(String(rawPage))) notFound();
//   const page = rawPage === undefined ? 1 : Number(rawPage);

//   if (!slug) notFound();

//   const data = await getCategoryPage(slug, page);
//   if (!data?.category) notFound();

//   const category = data.category;
//   const posts = data.posts;
//   const totalPages = Math.max(1, Number(data.totalPages) || 1);
//   // Pages past the last real page (e.g. ?page=100) do not exist.
//   if (page > totalPages) notFound();
//   const currentPage = Number(data.page) || page;
//   const heading = category.h1 || `${category.name} Blogs`;
//   const intro = category.intro || `Explore our latest ${category.name} ideas, inspiration and expert advice.`;

//   return (
//     <MainLayout>
//       <main className="bg-light pb-5">
//         <section
//           className="py-5 text-center"
//           style={{
//             background: "linear-gradient(135deg, #fff7f1 0%, #f8fafc 100%)",
//             borderBottom: "1px solid #e2e8f0",
//           }}
//         >
//           <div className="container">
//             <nav aria-label="Breadcrumb" className="small mb-3">
//               <Link href="/blog" className="text-decoration-none text-muted">Blog</Link>
//               <span className="mx-2 text-muted">/</span>
//               <span className="text-dark" aria-current="page">{category.name}</span>
//             </nav>
//             <h1 className="fw-bold text-dark mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
//               {heading}
//             </h1>
//             <p className="text-muted mx-auto mb-0 fs-5" style={{ maxWidth: 760 }}>
//               {intro}
//             </p>
//           </div>
//         </section>

//         <section className="container py-5" aria-label={`${category.name} articles`}>
//           <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
//             <h2 className="h3 fw-bold mb-0">{category.name} Articles</h2>
//             <Link href="/blog" className="btn btn-outline-dark rounded-pill px-4">
//               All Articles
//             </Link>
//           </div>

//           {posts.length === 0 ? (
//             <div className="text-center py-5 bg-white rounded-4 border">
//               <h2 className="h4 text-muted">No published articles in this category yet.</h2>
//               <Link href="/blog" className="btn btn-dark rounded-pill mt-3 px-4">Browse all blogs</Link>
//             </div>
//           ) : (
//             <>
//               <div className="row g-4">
//                 {posts.map((post) => {
//                   const imageSrc = post.image || "/images/Blog/blo_img1.webp";
//                   const categoryLabel = post.category?.name || post.category_name || category.name;
//                   const description = post.excerpt ?? getPlainText(post.description);
//                   return (
//                     <div className="col-md-6 col-lg-4" key={post.id}>
//                       <Link href={getBlogHref(post)} className="text-decoration-none h-100 d-block">
//                         <article className="h-100 bg-white rounded-4 overflow-hidden border shadow-sm d-flex flex-column">
//                           <div style={{ position: "relative", width: "100%", aspectRatio: "22 / 12" }}>
//                             <Image
//                               src={imageSrc}
//                               alt={post.image_alt || post.title || defaultAltText}
//                               fill
//                               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                               style={{ objectFit: "cover" }}
//                             />
//                           </div>
//                           <div className="p-4 d-flex flex-column flex-grow-1">
//                             <div className="d-flex justify-content-between align-items-center gap-2 mb-3 small">
//                               <span className="text-uppercase fw-bold" style={{ color: "#c45a1a", letterSpacing: ".05em" }}>
//                                 {categoryLabel}
//                               </span>
//                               <span className="text-muted text-nowrap">{getPublishedDate(post.published_on)}</span>
//                             </div>
//                             <h3 className="h5 fw-bold text-dark mb-3">{post.title}</h3>
//                             {description && <p className="text-muted small mb-3">{description.slice(0, 150)}{description.length > 150 ? "…" : ""}</p>}
//                             <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
//                               <span className="small text-muted">
//                                 <FaUserCircle className="me-1" /> {post.author?.name || post.writer_name || "HC Team"}
//                               </span>
//                               <span className="small fw-bold text-dark">Read article <FaArrowRight /></span>
//                             </div>
//                           </div>
//                         </article>
//                       </Link>
//                     </div>
//                   );
//                 })}
//               </div>

//               {totalPages > 1 && (
//                 <nav className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-5" aria-label="Category pagination">
//                   {currentPage > 1 && (
//                     <Link
//                       href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage - 1}`}
//                       className="btn btn-outline-dark rounded-pill px-4"
//                     >
//                       Previous
//                     </Link>
//                   )}
//                   {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
//                     <Link
//                       key={pageNumber}
//                       href={`/blog/category/${encodeURIComponent(slug)}?page=${pageNumber}`}
//                       className={`btn rounded-circle ${pageNumber === currentPage ? "btn-dark" : "btn-outline-dark"}`}
//                       aria-current={pageNumber === currentPage ? "page" : undefined}
//                       aria-label={`Page ${pageNumber}`}
//                       style={{ width: 42, height: 42, padding: 0, display: "inline-flex", justifyContent: "center", alignItems: "center" }}
//                     >
//                       {pageNumber}
//                     </Link>
//                   ))}
//                   {currentPage < totalPages && (
//                     <Link
//                       href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage + 1}`}
//                       className="btn btn-outline-dark rounded-pill px-4"
//                     >
//                       Next
//                     </Link>
//                   )}
//                 </nav>
//               )}
//             </>
//           )}
//         </section>
//       </main>
//     </MainLayout>
//   );
// }

// // SPD-02: the page itself no longer reads searchParams (which forces dynamic rendering).
// // "?page=N" is served by ./pagination/[n] (also ISR); middleware.js rewrites internally, URLs are unchanged.
// export default async function BlogCategoryPage({ params }) {
//   return BlogCategoryListing({ params, searchParams: {} });
// }




import { SeoImage } from "@/app/components/SeoImg";
import MainLayout from "../../../layouts/MainLayout";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { defaultAltText, getBlogHref } from "@/utils/helper";
import { getCanonicalUrl, SITE_URL } from "@/utils/seoHelpers";

export const revalidate = 300; // SPD-02: ISR (was force-dynamic + revalidate 0)
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

const PAGE_SIZE = 9;

async function getCategoryPage(slug, page = 1) {
  try {
    const url = `${API_BASE_URL}/cms-blog/category/${encodeURIComponent(slug)}?page=${page}&limit=${PAGE_SIZE}`;
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || !data.category || !Array.isArray(data.posts)) return null;
    return data;
  } catch (error) {
    console.error("Blog category fetch failed:", error);
    return null;
  }
}

const getPlainText = (value) =>
  String(value || "")
    .replace(/<!--([\s\S]*?)-->/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();

const getPublishedDate = (value) => {
  if (!value) return "Recent";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Recent" : format(date, "MMM dd, yyyy");
};

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) return { title: "Blog Category | High Creation Interior" };

  const data = await getCategoryPage(slug, 1);
  const category = data?.category;
  if (!category) {
    return {
      title: "Category Not Found | High Creation Interior",
      robots: { index: false, follow: true },
    };
  }

  const title =
    category.meta_title ||
    category.h1 ||
    `${category.name} Blogs | High Creation Interior`;
  const description =
    category.meta_description ||
    category.intro ||
    `Explore the latest ${category.name} articles, ideas and expert insights from High Creation Interior.`;
  const canonical = getCanonicalUrl({
    fallbackPath: `/blog/category/${slug}`,
    siteUrl: SITE_URL,
  });

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: "/images/new_hc_logo.png" }],
    },
  };
}

export async function BlogCategoryListing({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const slug = resolvedParams?.slug;
  // Strict page number: "abc", "0", "1.5", "01" are 404, not silently page 1.
  const rawPage = Array.isArray(resolvedSearchParams?.page) ? resolvedSearchParams.page[0] : resolvedSearchParams?.page;
  if (rawPage !== undefined && !/^[1-9]\d{0,3}$/.test(String(rawPage))) notFound();
  const page = rawPage === undefined ? 1 : Number(rawPage);

  if (!slug) notFound();

  const data = await getCategoryPage(slug, page);
  if (!data?.category) notFound();

  const category = data.category;
  const posts = data.posts;
  const totalPages = Math.max(1, Number(data.totalPages) || 1);
  // Pages past the last real page (e.g. ?page=100) do not exist.
  if (page > totalPages) notFound();
  const currentPage = Number(data.page) || page;
  const heading = category.h1 || `${category.name} Blogs`;
  const intro = category.intro || `Explore our latest ${category.name} ideas, inspiration and expert advice.`;

  return (
    <MainLayout>
      <main className="bg-light pb-5">
        <section
          className="py-5 text-center"
          style={{
            background: "linear-gradient(135deg, #fff7f1 0%, #f8fafc 100%)",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div className="container">
            <nav aria-label="Breadcrumb" className="small mb-3">
              <Link href="/blog" className="text-decoration-none text-muted">Blog</Link>
              <span className="mx-2 text-muted">/</span>
              <span className="text-dark" aria-current="page">{category.name}</span>
            </nav>
            <h1 className="fw-bold text-dark mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
              {heading}
            </h1>
            <p className="text-muted mx-auto mb-0 fs-5" style={{ maxWidth: 760 }}>
              {intro}
            </p>
          </div>
        </section>

        <section className="container py-5" aria-label={`${category.name} articles`}>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <h2 className="h3 fw-bold mb-0">{category.name} Articles</h2>
            <Link href="/blog" className="btn btn-outline-dark rounded-pill px-4">
              All Articles
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 border">
              <h2 className="h4 text-muted">No published articles in this category yet.</h2>
              <Link href="/blog" className="btn btn-dark rounded-pill mt-3 px-4">Browse all blogs</Link>
            </div>
          ) : (
            <>
              <div className="row g-4">
                {posts.map((post) => {
                  const imageSrc = post.image || "/images/Blog/blo_img1.webp";
                  const categoryLabel = post.category?.name || post.category_name || category.name;
                  const description = post.excerpt ?? getPlainText(post.description);
                  return (
                    <div className="col-md-6 col-lg-4" key={post.id}>
                      <Link href={getBlogHref(post)} className="text-decoration-none h-100 d-block">
                        <article className="h-100 bg-white rounded-4 overflow-hidden border shadow-sm d-flex flex-column">
                          <div style={{ position: "relative", width: "100%", aspectRatio: "22 / 12" }}>
                            <SeoImage
                              src={imageSrc}
                              alt={post.image_alt || post.title || defaultAltText}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                          <div className="p-4 d-flex flex-column flex-grow-1">
                            <div className="d-flex justify-content-between align-items-center gap-2 mb-3 small">
                              <span className="text-uppercase fw-bold" style={{ color: "#c45a1a", letterSpacing: ".05em" }}>
                                {categoryLabel}
                              </span>
                              <span className="text-muted text-nowrap">{getPublishedDate(post.published_on)}</span>
                            </div>
                            <h3 className="h5 fw-bold text-dark mb-3">{post.title}</h3>
                            {description && <p className="text-muted small mb-3">{description.slice(0, 150)}{description.length > 150 ? "…" : ""}</p>}
                            <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                              <span className="small text-muted">
                                <FaUserCircle className="me-1" /> {post.author?.name || post.writer_name || "HC Team"}
                              </span>
                              <span className="small fw-bold text-dark">Read article <FaArrowRight /></span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-5" aria-label="Category pagination">
                  {currentPage > 1 && (
                    <Link
                      href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage - 1}`}
                      className="btn btn-outline-dark rounded-pill px-4"
                    >
                      Previous
                    </Link>
                  )}
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                    <Link
                      key={pageNumber}
                      href={`/blog/category/${encodeURIComponent(slug)}?page=${pageNumber}`}
                      className={`btn rounded-circle ${pageNumber === currentPage ? "btn-dark" : "btn-outline-dark"}`}
                      aria-current={pageNumber === currentPage ? "page" : undefined}
                      aria-label={`Page ${pageNumber}`}
                      style={{ width: 42, height: 42, padding: 0, display: "inline-flex", justifyContent: "center", alignItems: "center" }}
                    >
                      {pageNumber}
                    </Link>
                  ))}
                  {currentPage < totalPages && (
                    <Link
                      href={`/blog/category/${encodeURIComponent(slug)}?page=${currentPage + 1}`}
                      className="btn btn-outline-dark rounded-pill px-4"
                    >
                      Next
                    </Link>
                  )}
                </nav>
              )}
            </>
          )}
        </section>
      </main>
    </MainLayout>
  );
}

// SPD-02: the page itself no longer reads searchParams (which forces dynamic rendering).
// "?page=N" is served by ./pagination/[n] (also ISR); middleware.js rewrites internally, URLs are unchanged.
export default async function BlogCategoryPage({ params }) {
  return BlogCategoryListing({ params, searchParams: {} });
}
