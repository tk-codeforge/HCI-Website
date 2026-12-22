// // // // // // import { format } from "date-fns"; 
// // // // // // import MainLayout from "../layouts/MainLayout";
// // // // // // import Image from "next/image";
// // // // // // import Link from "next/link";
// // // // // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // // // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // // // // import { buildTextShadow } from "@/utils/textShadow";
// // // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // // import { MediaImg } from "../components/MediaImage";
// // // // // // import JsonLd from "../components/JsonLd";
// // // // // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // // // // export const dynamic = "force-dynamic";
// // // // // // export const revalidate = 60; 

// // // // // // const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // // // // const getBaseUrl = () =>
// // // // // //   process.env.NODE_ENV === "development"
// // // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;

// // // // // // async function getSeoData() {
// // // // // //   try {
// // // // // //     const baseURL = getBaseUrl();
// // // // // //     const res = await fetch(
// // // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // // // // //       { next: { revalidate: 60 } }
// // // // // //     );
// // // // // //     if (!res.ok) return null;
// // // // // //     return await res.json();
// // // // // //   } catch (err) {
// // // // // //     console.error("SEO Fetch Error:", err);
// // // // // //     return null;
// // // // // //   }
// // // // // // }

// // // // // // export async function generateMetadata() {
// // // // // //   const seo = await getSeoData();

// // // // // //   const title =
// // // // // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // // // // //   const description =
// // // // // //     seo?.meta_description ||
// // // // // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // // // // //     const ogTitle = seo?.og_title || title;
// // // // // // const ogDescription = seo?.og_description || description;

// // // // // //   const canonical = getCanonicalUrl({
// // // // // //     canonicalUrl: seo?.canonical_url,
// // // // // //     fallbackPath: "/blog",
// // // // // //   });
// // // // // //   const { index, follow } = seo
// // // // // //     ? getRobotsDirectives(seo)
// // // // // //     : { index: true, follow: true };

// // // // // //   return {
// // // // // //     title,
// // // // // //     description,
// // // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // // //     alternates: { canonical },
// // // // // //     robots: { index, follow },
// // // // // //         openGraph: {
// // // // // //       title: ogTitle,
// // // // // //       description: ogDescription,
// // // // // //       url: canonical,
// // // // // //       type: "website",
// // // // // //       images: seo?.og_image
// // // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // // //     },
// // // // // //   };
// // // // // // }

// // // // // // // --- HELPER: Fetch Blogs Data ---
// // // // // // async function getBlogsData(page) {
// // // // // //   try {
// // // // // //     const res = await fetch(`${API_BASE_URL}/cms-blog?page=${page}`, { 
// // // // // //       next: { revalidate: 60 } 
// // // // // //     });
// // // // // //     if (!res.ok) return [];
// // // // // //     const data = await res.json();
// // // // // //     return Array.isArray(data) ? data : [];
// // // // // //   } catch (err) {
// // // // // //     console.error("Blogs Fetch Error:", err);
// // // // // //     return [];
// // // // // //   }
// // // // // // }

// // // // // // async function getHeadingDescriptionData() {
// // // // // //   try {
// // // // // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // // // // //       next: { revalidate: 60 },
// // // // // //     });

// // // // // //     if (!res.ok) return null;

// // // // // //     const record = await res.json();
// // // // // //     const data = Array.isArray(record) ? record[0] : record;
// // // // // //     return data?.json_content?.sections?.blogs || null;
// // // // // //   } catch (err) {
// // // // // //     console.error("Heading/Description Fetch Error:", err);
// // // // // //     return null;
// // // // // //   }
// // // // // // }

// // // // // // // --- MAIN SERVER COMPONENT ---
// // // // // // export default async function Blog({ searchParams }) {
// // // // // //   const page = searchParams?.page || "1";
// // // // // //   // SEO, blogs and heading data are independent: fetch them together.
// // // // // //   const [seo, rawBlogs, headingData] = await Promise.all([
// // // // // //     getSeoData(),
// // // // // //     getBlogsData(page),
// // // // // //     getHeadingDescriptionData(),
// // // // // //   ]);

// // // // // //   // Filter out draft/inactive blogs
// // // // // //   const allBlogs = rawBlogs.filter(blog => {
// // // // // //     if (blog.status === undefined || blog.status === null) return true;
// // // // // //     const status = String(blog.status).toLowerCase().trim();
// // // // // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // // // // //   });

// // // // // //   // Featured blog logic (only show featured post on page 1)
// // // // // //   const isPageOne = page === "1";
// // // // // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // // // // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // // // // const HeadingTag = headingData?.headingTag || "h1";
// // // // // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // // // // const headingStyle = {
// // // // // //   textShadow: buildTextShadow(
// // // // // //     headingData?.headingShadowEnabled,
// // // // // //     headingData?.headingShadowIntensity
// // // // // //   ),
// // // // // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // // // // };

// // // // // // const descriptionText =
// // // // // //   headingData?.descriptionText ||
// // // // // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // // // // const descriptionStyle = {
// // // // // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // // // // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // // // // //   textShadow: buildTextShadow(
// // // // // //     headingData?.descriptionShadowEnabled,
// // // // // //     headingData?.descriptionShadowIntensity
// // // // // //   ),
// // // // // // };

// // // // // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // // // // const badgeStyle = {
// // // // // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // // // // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // // // // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // // // // };

// // // // // // const bannerImage = headingData?.bannerImage || "";
// // // // // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // // // // the same file as a CSS background (that was a second full-size download).
// // // // // // const bannerStyle = bannerImage
// // // // // //   ? {
// // // // // //       aspectRatio: "1900 / 441",
// // // // // //       padding: 0,
// // // // // //       position: "relative",
// // // // // //     }
// // // // // //   : {};

// // // // // //   return (
// // // // // //     <MainLayout>
// // // // // //       <JsonLd data={seo?.custom_schema} />
// // // // // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // // // // //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// // // // // //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// // // // // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // // // // //         .blog-hero-section {
// // // // // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // // // // //           padding: 5rem 0 3rem;
// // // // // //           border-bottom: 1px solid #e2e8f0;
// // // // // //           text-align: center;
// // // // // //         }

// // // // // //         .featured-blog-card {
// // // // // //           background: #ffffff;
// // // // // //           border-radius: 24px;
// // // // // //           overflow: hidden;
// // // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // // // // //         }
// // // // // //         .featured-blog-card:hover {
// // // // // //           transform: translateY(-5px);
// // // // // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // // // // //         }

// // // // // //         .modern-blog-card {
// // // // // //           background: #ffffff;
// // // // // //           border-radius: 16px;
// // // // // //           overflow: hidden;
// // // // // //           border: 1px solid #f1f5f9;
// // // // // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // // // // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // // // // //           height: 100%;
// // // // // //           display: flex;
// // // // // //           flex-direction: column;
// // // // // //         }
// // // // // //         .modern-blog-card:hover {
// // // // // //           transform: translateY(-8px);
// // // // // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // // // // //           border-color: #e2e8f0;
// // // // // //         }

// // // // // //         .card-img-wrapper {
// // // // // //           position: relative;
// // // // // //           width: 100%;
// // // // // //           aspect-ratio: 22/12;
// // // // // //           overflow: hidden;
// // // // // //         }
// // // // // //         .card-img-wrapper img {
// // // // // //           transition: transform 0.6s ease;
// // // // // //         }
// // // // // //         .modern-blog-card:hover .card-img-wrapper img,
// // // // // //         .featured-blog-card:hover .card-img-wrapper img {
// // // // // //           transform: scale(1.02);
// // // // // //         }

// // // // // //         .line-clamp-2 {
// // // // // //           display: -webkit-box;
// // // // // //           -webkit-line-clamp: 2;
// // // // // //           -webkit-box-orient: vertical;
// // // // // //           overflow: hidden;
// // // // // //         }
// // // // // //         .line-clamp-3 {
// // // // // //           display: -webkit-box;
// // // // // //           -webkit-line-clamp: 3;
// // // // // //           -webkit-box-orient: vertical;
// // // // // //           overflow: hidden;
// // // // // //         }

// // // // // //         .read-article-btn {
// // // // // //           color: var(--hc-dark);
// // // // // //           font-weight: 700;
// // // // // //           text-decoration: none;
// // // // // //           font-family: var(--dynamic-paragraph-font);
// // // // // //           font-size: 14px;
// // // // // //           display: inline-flex;
// // // // // //           align-items: center;
// // // // // //           gap: 6px;
// // // // // //           transition: color 0.3s ease;
// // // // // //         }
// // // // // //         .read-article-btn svg {
// // // // // //           transition: transform 0.3s ease;
// // // // // //         }
// // // // // //         .modern-blog-card:hover .read-article-btn,
// // // // // //         .featured-blog-card:hover .read-article-btn {
// // // // // //           color: var(--hc-primary);
// // // // // //         }
// // // // // //         .modern-blog-card:hover .read-article-btn svg,
// // // // // //         .featured-blog-card:hover .read-article-btn svg {
// // // // // //           transform: translateX(5px);
// // // // // //         }

// // // // // //         .meta-text {
// // // // // //           font-size: 13px;
// // // // // //           color: #64748b;
// // // // // //           font-family: var(--dynamic-paragraph-font);
// // // // // //         }
// // // // // //       `}} />

// // // // // //       <main className="bg-light pb-5">
        
// // // // // //         {/* --- HERO SECTION --- */}
// // // // // //         <section
// // // // // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center" : "blog-hero-section"}
// // // // // //   style={bannerStyle}
// // // // // // >
// // // // // //     {bannerImage && (
// // // // // //     <MediaImg
// // // // // //       src={bannerImage}
// // // // // //       srcSet={optimizedSrcSet(bannerImage)}
// // // // // //       sizes="100vw"
// // // // // //       alt={headingData?.bannerAlt}
// // // // // //       fallbackAlt={headingText}
// // // // // //        width={1900}
// // // // // //       height={441}
// // // // // //       loading="eager"
// // // // // //       fetchPriority="high"
// // // // // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // // // // //     />
// // // // // //   )}
// // // // // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // // // // //     <span
// // // // // //       id="blog-hero-badge"
// // // // // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // // // // //       style={badgeStyle}
// // // // // //     >
// // // // // //       {badgeText}
// // // // // //     </span>
// // // // // //     <HeadingTag
// // // // // //       id="blog-hero-heading"
// // // // // //       className="font-outfit fw-bold text-dark mb-3"
// // // // // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // // // // //     >
// // // // // //       {headingText}
// // // // // //     </HeadingTag>
// // // // // //     <p
// // // // // //       id="blog-hero-description"
// // // // // //       className="font-poppins text-muted mx-auto fs-5"
// // // // // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // // // // //     >
// // // // // //       {descriptionText}
// // // // // //     </p>
// // // // // //     <style>{`
// // // // // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // // // // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // // // // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // // // // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // // // // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // // // // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // // // // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // // // // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // // // // //     `}</style>
// // // // // //   </div>
// // // // // // </section>

// // // // // //         <div className="container py-5">
// // // // // //           {allBlogs.length === 0 ? (
// // // // // //             <div className="text-center py-5">
// // // // // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // // // // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             <>
// // // // // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // // // // //               {featuredBlog && (
// // // // // //                 <div className="row mb-5 pb-4">
// // // // // //                   <div className="col-12">
// // // // // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // // // // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // // // // //                       <div className="featured-blog-card row g-0 align-items-center">
// // // // // //                         <div className="col-lg-7">
// // // // // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // // // // //                                                         <Image 
// // // // // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // // // // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // // // // //                               width={1000}
// // // // // //                               height={600}
// // // // // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // // // // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // // //                               priority
// // // // // //                             />
// // // // // //                           </div>
// // // // // //                         </div>
// // // // // //                         <div className="col-lg-5 p-4 p-lg-5">
// // // // // //                           <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase fw-bold">
// // // // // //                             Featured Post
// // // // // //                           </span>
// // // // // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // // // // //                             {featuredBlog.title}
// // // // // //                           </h2>
                          
// // // // // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // // // // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // // // // //                             <span>•</span>
// // // // // //                             <span className="d-flex align-items-center gap-1">
// // // // // //                               <FaCalendarAlt size={14}/> 
// // // // // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // // //                             </span>
// // // // // //                           </div>

// // // // // //                           <div 
// // // // // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // // // // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // // // // //                           />
                          
// // // // // //                           <span className="read-article-btn">
// // // // // //                             Read Full Article <FaArrowRight />
// // // // // //                           </span>
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </Link>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               )}

// // // // // //               {/* --- REGULAR BLOGS GRID --- */}
// // // // // //               {regularBlogs.length > 0 && (
// // // // // //                 <>
// // // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // // // // //                   <div className="row g-4">
// // // // // //                     {regularBlogs.map((blog, index) => (
// // // // // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // // // // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // // // // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // // // // //                           <div className="modern-blog-card">
// // // // // //                             <div className="card-img-wrapper">


// // // // // //                                                             <Image 
// // // // // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // // // // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // // // // //                                 width={1100}
// // // // // //                                 height={600}
// // // // // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // // // // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // // //                               />
// // // // // //                             </div>
// // // // // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // // // // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // // // // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // // // // //                                   {blog.category || "Design"}
// // // // // //                                 </span>
// // // // // //                                 <span>
// // // // // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // // //                                 </span>
// // // // // //                               </div>
                              
// // // // // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // // // // //                                 {blog.title}
// // // // // //                               </h4>
                              
// // // // // //                               <div className="mt-auto pt-3 border-top">
// // // // // //                                 <span className="read-article-btn">
// // // // // //                                   Continue Reading <FaArrowRight />
// // // // // //                                 </span>
// // // // // //                               </div>
// // // // // //                             </div>
// // // // // //                           </div>
// // // // // //                         </Link>
// // // // // //                       </div>
// // // // // //                     ))}
// // // // // //                   </div>
                  
// // // // // //                   {/* Basic Pagination Logic Note: Depending on your API, you might map out page links here */}
// // // // // //                   <div className="d-flex justify-content-center mt-5">
// // // // // //                       {page !== "1" && (
// // // // // //                           <Link href={`/blog?page=${Number(page) - 1}`} className="btn btn-outline-dark rounded-pill px-4 mx-2">Previous Page</Link>
// // // // // //                       )}
// // // // // //                       {/* You can show a Next button if regularBlogs.length matches your API page size (e.g., 9 or 10) */}
// // // // // //                       {regularBlogs.length >= 8 && (
// // // // // //                           <Link href={`/blog?page=${Number(page) + 1}`} className="btn btn-dark rounded-pill px-4 mx-2">Next Page</Link>
// // // // // //                       )}
// // // // // //                   </div>
// // // // // //                 </>
// // // // // //               )}
// // // // // //             </>
// // // // // //           )}
// // // // // //         </div>

// // // // // //       </main>
// // // // // //       <hr className="m-0" />
// // // // // //     </MainLayout>
// // // // // //   );
// // // // // // }




// // // // // // import { format } from "date-fns"; 
// // // // // // import MainLayout from "../layouts/MainLayout";
// // // // // // import Image from "next/image";
// // // // // // import Link from "next/link";
// // // // // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // // // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // // // // import { buildTextShadow } from "@/utils/textShadow";
// // // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // // import { MediaImg } from "../components/MediaImage";
// // // // // // import JsonLd from "../components/JsonLd";
// // // // // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // // // // export const dynamic = "force-dynamic";
// // // // // // export const revalidate = 60; 

// // // // // // const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // // // // const getBaseUrl = () =>
// // // // // //   process.env.NODE_ENV === "development"
// // // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;

// // // // // // async function getSeoData() {
// // // // // //   try {
// // // // // //     const baseURL = getBaseUrl();
// // // // // //     const res = await fetch(
// // // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // // // // //       { next: { revalidate: 60 } }
// // // // // //     );
// // // // // //     if (!res.ok) return null;
// // // // // //     return await res.json();
// // // // // //   } catch (err) {
// // // // // //     console.error("SEO Fetch Error:", err);
// // // // // //     return null;
// // // // // //   }
// // // // // // }

// // // // // // export async function generateMetadata() {
// // // // // //   const seo = await getSeoData();

// // // // // //   const title =
// // // // // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // // // // //   const description =
// // // // // //     seo?.meta_description ||
// // // // // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // // // // //     const ogTitle = seo?.og_title || title;
// // // // // // const ogDescription = seo?.og_description || description;

// // // // // //   const canonical = getCanonicalUrl({
// // // // // //     canonicalUrl: seo?.canonical_url,
// // // // // //     fallbackPath: "/blog",
// // // // // //   });
// // // // // //   const { index, follow } = seo
// // // // // //     ? getRobotsDirectives(seo)
// // // // // //     : { index: true, follow: true };

// // // // // //   return {
// // // // // //     title,
// // // // // //     description,
// // // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // // //     alternates: { canonical },
// // // // // //     robots: { index, follow },
// // // // // //         openGraph: {
// // // // // //       title: ogTitle,
// // // // // //       description: ogDescription,
// // // // // //       url: canonical,
// // // // // //       type: "website",
// // // // // //       images: seo?.og_image
// // // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // // //     },
// // // // // //   };
// // // // // // }

// // // // // // // --- HELPER: Fetch Blogs Data ---
// // // // // // async function getBlogsData(page) {
// // // // // //   try {
// // // // // //     const res = await fetch(`${API_BASE_URL}/cms-blog?page=${page}`, { 
// // // // // //       next: { revalidate: 60 } 
// // // // // //     });
// // // // // //     if (!res.ok) return [];
// // // // // //     const data = await res.json();
// // // // // //     return Array.isArray(data) ? data : [];
// // // // // //   } catch (err) {
// // // // // //     console.error("Blogs Fetch Error:", err);
// // // // // //     return [];
// // // // // //   }
// // // // // // }

// // // // // // async function getHeadingDescriptionData() {
// // // // // //   try {
// // // // // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // // // // //       next: { revalidate: 60 },
// // // // // //     });

// // // // // //     if (!res.ok) return null;

// // // // // //     const record = await res.json();
// // // // // //     const data = Array.isArray(record) ? record[0] : record;
// // // // // //     return data?.json_content?.sections?.blogs || null;
// // // // // //   } catch (err) {
// // // // // //     console.error("Heading/Description Fetch Error:", err);
// // // // // //     return null;
// // // // // //   }
// // // // // // }

// // // // // // // --- MAIN SERVER COMPONENT ---
// // // // // // export default async function Blog({ searchParams }) {
// // // // // //   const page = searchParams?.page || "1";
// // // // // //   // SEO, blogs and heading data are independent: fetch them together.
// // // // // //   const [seo, rawBlogs, headingData] = await Promise.all([
// // // // // //     getSeoData(),
// // // // // //     getBlogsData(page),
// // // // // //     getHeadingDescriptionData(),
// // // // // //   ]);

// // // // // //   // Filter out draft/inactive blogs
// // // // // //   const allBlogs = rawBlogs.filter(blog => {
// // // // // //     if (blog.status === undefined || blog.status === null) return true;
// // // // // //     const status = String(blog.status).toLowerCase().trim();
// // // // // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // // // // //   });

// // // // // //   // Featured blog logic (only show featured post on page 1)
// // // // // //   const isPageOne = page === "1";
// // // // // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // // // // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // // // // const HeadingTag = headingData?.headingTag || "h1";
// // // // // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // // // // const headingStyle = {
// // // // // //   textShadow: buildTextShadow(
// // // // // //     headingData?.headingShadowEnabled,
// // // // // //     headingData?.headingShadowIntensity
// // // // // //   ),
// // // // // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // // // // };

// // // // // // const descriptionText =
// // // // // //   headingData?.descriptionText ||
// // // // // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // // // // const descriptionStyle = {
// // // // // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // // // // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // // // // //   textShadow: buildTextShadow(
// // // // // //     headingData?.descriptionShadowEnabled,
// // // // // //     headingData?.descriptionShadowIntensity
// // // // // //   ),
// // // // // // };

// // // // // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // // // // const badgeStyle = {
// // // // // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // // // // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // // // // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // // // // };

// // // // // // const bannerImage = headingData?.bannerImage || "";
// // // // // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // // // // the same file as a CSS background (that was a second full-size download).
// // // // // // const bannerStyle = bannerImage
// // // // // //   ? {
// // // // // //       aspectRatio: "1900 / 441",
// // // // // //       padding: 0,
// // // // // //       position: "relative",
// // // // // //     }
// // // // // //   : {};

// // // // // //   return (
// // // // // //     <MainLayout>
// // // // // //       <JsonLd data={seo?.custom_schema} />
// // // // // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // // // // //         .font-outfit { font-family: var(--font-outfit), sans-serif; }
// // // // // //         .font-poppins { font-family: var(--font-poppins), sans-serif; }
// // // // // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // // // // //         .blog-hero-section {
// // // // // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // // // // //           padding: 5rem 0 3rem;
// // // // // //           border-bottom: 1px solid #e2e8f0;
// // // // // //           text-align: center;
// // // // // //         }

// // // // // //         .featured-blog-card {
// // // // // //           background: #ffffff;
// // // // // //           border-radius: 24px;
// // // // // //           overflow: hidden;
// // // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // // // // //         }
// // // // // //         .featured-blog-card:hover {
// // // // // //           transform: translateY(-5px);
// // // // // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // // // // //         }

// // // // // //         .modern-blog-card {
// // // // // //           background: #ffffff;
// // // // // //           border-radius: 16px;
// // // // // //           overflow: hidden;
// // // // // //           border: 1px solid #f1f5f9;
// // // // // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // // // // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // // // // //           height: 100%;
// // // // // //           display: flex;
// // // // // //           flex-direction: column;
// // // // // //         }
// // // // // //         .modern-blog-card:hover {
// // // // // //           transform: translateY(-8px);
// // // // // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // // // // //           border-color: #e2e8f0;
// // // // // //         }

// // // // // //         .card-img-wrapper {
// // // // // //           position: relative;
// // // // // //           width: 100%;
// // // // // //           aspect-ratio: 22/12;
// // // // // //           overflow: hidden;
// // // // // //         }
// // // // // //         .card-img-wrapper img {
// // // // // //           transition: transform 0.6s ease;
// // // // // //         }
// // // // // //         .modern-blog-card:hover .card-img-wrapper img,
// // // // // //         .featured-blog-card:hover .card-img-wrapper img {
// // // // // //           transform: scale(1.02);
// // // // // //         }

// // // // // //         .line-clamp-2 {
// // // // // //           display: -webkit-box;
// // // // // //           -webkit-line-clamp: 2;
// // // // // //           -webkit-box-orient: vertical;
// // // // // //           overflow: hidden;
// // // // // //         }
// // // // // //         .line-clamp-3 {
// // // // // //           display: -webkit-box;
// // // // // //           -webkit-line-clamp: 3;
// // // // // //           -webkit-box-orient: vertical;
// // // // // //           overflow: hidden;
// // // // // //         }

// // // // // //         .read-article-btn {
// // // // // //           color: var(--hc-dark);
// // // // // //           font-weight: 700;
// // // // // //           text-decoration: none;
// // // // // //           font-family: var(--font-poppins);
// // // // // //           font-size: 14px;
// // // // // //           display: inline-flex;
// // // // // //           align-items: center;
// // // // // //           gap: 6px;
// // // // // //           transition: color 0.3s ease;
// // // // // //         }
// // // // // //         .read-article-btn svg {
// // // // // //           transition: transform 0.3s ease;
// // // // // //         }
// // // // // //         .modern-blog-card:hover .read-article-btn,
// // // // // //         .featured-blog-card:hover .read-article-btn {
// // // // // //           color: var(--hc-primary);
// // // // // //         }
// // // // // //         .modern-blog-card:hover .read-article-btn svg,
// // // // // //         .featured-blog-card:hover .read-article-btn svg {
// // // // // //           transform: translateX(5px);
// // // // // //         }

// // // // // //         .meta-text {
// // // // // //           font-size: 13px;
// // // // // //           color: #64748b;
// // // // // //           font-family: var(--font-poppins);
// // // // // //         }
// // // // // //       `}} />

// // // // // //       <main className="bg-light pb-5">
        
// // // // // //         {/* --- HERO SECTION --- */}
// // // // // //         <section
// // // // // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center" : "blog-hero-section"}
// // // // // //   style={bannerStyle}
// // // // // // >
// // // // // //     {bannerImage && (
// // // // // //     <MediaImg
// // // // // //       src={bannerImage}
// // // // // //       srcSet={optimizedSrcSet(bannerImage)}
// // // // // //       sizes="100vw"
// // // // // //       alt={headingData?.bannerAlt}
// // // // // //       fallbackAlt={headingText}
// // // // // //        width={1900}
// // // // // //       height={441}
// // // // // //       loading="eager"
// // // // // //       fetchPriority="high"
// // // // // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // // // // //     />
// // // // // //   )}
// // // // // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // // // // //     <span
// // // // // //       id="blog-hero-badge"
// // // // // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // // // // //       style={badgeStyle}
// // // // // //     >
// // // // // //       {badgeText}
// // // // // //     </span>
// // // // // //     <HeadingTag
// // // // // //       id="blog-hero-heading"
// // // // // //       className="font-outfit fw-bold text-dark mb-3"
// // // // // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // // // // //     >
// // // // // //       {headingText}
// // // // // //     </HeadingTag>
// // // // // //     <p
// // // // // //       id="blog-hero-description"
// // // // // //       className="font-poppins text-muted mx-auto fs-5"
// // // // // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // // // // //     >
// // // // // //       {descriptionText}
// // // // // //     </p>
// // // // // //     <style>{`
// // // // // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // // // // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // // // // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // // // // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // // // // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // // // // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // // // // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // // // // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // // // // //     `}</style>
// // // // // //   </div>
// // // // // // </section>

// // // // // //         <div className="container py-5">
// // // // // //           {allBlogs.length === 0 ? (
// // // // // //             <div className="text-center py-5">
// // // // // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // // // // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             <>
// // // // // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // // // // //               {featuredBlog && (
// // // // // //                 <div className="row mb-5 pb-4">
// // // // // //                   <div className="col-12">
// // // // // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // // // // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // // // // //                       <div className="featured-blog-card row g-0 align-items-center">
// // // // // //                         <div className="col-lg-7">
// // // // // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // // // // //                                                         <Image 
// // // // // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // // // // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // // // // //                               width={1000}
// // // // // //                               height={600}
// // // // // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // // // // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // // //                               priority
// // // // // //                             />
// // // // // //                           </div>
// // // // // //                         </div>
// // // // // //                         <div className="col-lg-5 p-4 p-lg-5">
// // // // // //                           <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase fw-bold">
// // // // // //                             Featured Post
// // // // // //                           </span>
// // // // // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // // // // //                             {featuredBlog.title}
// // // // // //                           </h2>
                          
// // // // // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // // // // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // // // // //                             <span>•</span>
// // // // // //                             <span className="d-flex align-items-center gap-1">
// // // // // //                               <FaCalendarAlt size={14}/> 
// // // // // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // // //                             </span>
// // // // // //                           </div>

// // // // // //                           <div 
// // // // // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // // // // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // // // // //                           />
                          
// // // // // //                           <span className="read-article-btn">
// // // // // //                             Read Full Article <FaArrowRight />
// // // // // //                           </span>
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </Link>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               )}

// // // // // //               {/* --- REGULAR BLOGS GRID --- */}
// // // // // //               {regularBlogs.length > 0 && (
// // // // // //                 <>
// // // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // // // // //                   <div className="row g-4">
// // // // // //                     {regularBlogs.map((blog, index) => (
// // // // // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // // // // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // // // // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // // // // //                           <div className="modern-blog-card">
// // // // // //                             <div className="card-img-wrapper">


// // // // // //                                                             <Image 
// // // // // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // // // // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // // // // //                                 width={1100}
// // // // // //                                 height={600}
// // // // // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // // // // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // // //                               />
// // // // // //                             </div>
// // // // // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // // // // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // // // // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // // // // //                                   {blog.category || "Design"}
// // // // // //                                 </span>
// // // // // //                                 <span>
// // // // // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // // //                                 </span>
// // // // // //                               </div>
                              
// // // // // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // // // // //                                 {blog.title}
// // // // // //                               </h4>
                              
// // // // // //                               <div className="mt-auto pt-3 border-top">
// // // // // //                                 <span className="read-article-btn">
// // // // // //                                   Continue Reading <FaArrowRight />
// // // // // //                                 </span>
// // // // // //                               </div>
// // // // // //                             </div>
// // // // // //                           </div>
// // // // // //                         </Link>
// // // // // //                       </div>
// // // // // //                     ))}
// // // // // //                   </div>
                  
// // // // // //                   {/* Basic Pagination Logic Note: Depending on your API, you might map out page links here */}
// // // // // //                   <div className="d-flex justify-content-center mt-5">
// // // // // //                       {page !== "1" && (
// // // // // //                           <Link href={`/blog?page=${Number(page) - 1}`} className="btn btn-outline-dark rounded-pill px-4 mx-2">Previous Page</Link>
// // // // // //                       )}
// // // // // //                       {/* You can show a Next button if regularBlogs.length matches your API page size (e.g., 9 or 10) */}
// // // // // //                       {regularBlogs.length >= 8 && (
// // // // // //                           <Link href={`/blog?page=${Number(page) + 1}`} className="btn btn-dark rounded-pill px-4 mx-2">Next Page</Link>
// // // // // //                       )}
// // // // // //                   </div>
// // // // // //                 </>
// // // // // //               )}
// // // // // //             </>
// // // // // //           )}
// // // // // //         </div>

// // // // // //       </main>
// // // // // //       <hr className="m-0" />
// // // // // //     </MainLayout>
// // // // // //   );
// // // // // // }



// // // // // import { format } from "date-fns"; 
// // // // // import MainLayout from "../layouts/MainLayout";
// // // // // import Image from "next/image";
// // // // // import Link from "next/link";
// // // // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // // // import { buildTextShadow } from "@/utils/textShadow";
// // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // import { MediaImg } from "../components/MediaImage";
// // // // // import JsonLd from "../components/JsonLd";
// // // // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // // // export const dynamic = "force-dynamic";
// // // // // export const revalidate = 60; 

// // // // // const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // // // const getBaseUrl = () =>
// // // // //   process.env.NODE_ENV === "development"
// // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;

// // // // // async function getSeoData() {
// // // // //   try {
// // // // //     const baseURL = getBaseUrl();
// // // // //     const res = await fetch(
// // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // // // //       { next: { revalidate: 60 } }
// // // // //     );
// // // // //     if (!res.ok) return null;
// // // // //     return await res.json();
// // // // //   } catch (err) {
// // // // //     console.error("SEO Fetch Error:", err);
// // // // //     return null;
// // // // //   }
// // // // // }

// // // // // export async function generateMetadata() {
// // // // //   const seo = await getSeoData();

// // // // //   const title =
// // // // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // // // //   const description =
// // // // //     seo?.meta_description ||
// // // // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // // // //     const ogTitle = seo?.og_title || title;
// // // // // const ogDescription = seo?.og_description || description;

// // // // //   const canonical = getCanonicalUrl({
// // // // //     canonicalUrl: seo?.canonical_url,
// // // // //     fallbackPath: "/blog",
// // // // //   });
// // // // //   const { index, follow } = seo
// // // // //     ? getRobotsDirectives(seo)
// // // // //     : { index: true, follow: true };

// // // // //   return {
// // // // //     title,
// // // // //     description,
// // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // //     alternates: { canonical },
// // // // //     robots: { index, follow },
// // // // //         openGraph: {
// // // // //       title: ogTitle,
// // // // //       description: ogDescription,
// // // // //       url: canonical,
// // // // //       type: "website",
// // // // //       images: seo?.og_image
// // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // //     },
// // // // //   };
// // // // // }

// // // // // // --- HELPER: Fetch Blogs Data ---
// // // // // async function getBlogsData(page) {
// // // // //   try {
// // // // //     const res = await fetch(`${API_BASE_URL}/cms-blog?page=${page}`, { 
// // // // //       next: { revalidate: 60 } 
// // // // //     });
// // // // //     if (!res.ok) return [];
// // // // //     const data = await res.json();
// // // // //     return Array.isArray(data) ? data : [];
// // // // //   } catch (err) {
// // // // //     console.error("Blogs Fetch Error:", err);
// // // // //     return [];
// // // // //   }
// // // // // }

// // // // // async function getHeadingDescriptionData() {
// // // // //   try {
// // // // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // // // //       next: { revalidate: 60 },
// // // // //     });

// // // // //     if (!res.ok) return null;

// // // // //     const record = await res.json();
// // // // //     const data = Array.isArray(record) ? record[0] : record;
// // // // //     return data?.json_content?.sections?.blogs || null;
// // // // //   } catch (err) {
// // // // //     console.error("Heading/Description Fetch Error:", err);
// // // // //     return null;
// // // // //   }
// // // // // }

// // // // // // --- MAIN SERVER COMPONENT ---
// // // // // export default async function Blog({ searchParams }) {
// // // // //   const page = searchParams?.page || "1";
// // // // //   // SEO, blogs and heading data are independent: fetch them together.
// // // // //   const [seo, rawBlogs, headingData] = await Promise.all([
// // // // //     getSeoData(),
// // // // //     getBlogsData(page),
// // // // //     getHeadingDescriptionData(),
// // // // //   ]);

// // // // //   // Filter out draft/inactive blogs
// // // // //   const allBlogs = rawBlogs.filter(blog => {
// // // // //     if (blog.status === undefined || blog.status === null) return true;
// // // // //     const status = String(blog.status).toLowerCase().trim();
// // // // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // // // //   });

// // // // //   // Featured blog logic (only show featured post on page 1)
// // // // //   const isPageOne = page === "1";
// // // // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // // // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // // // const HeadingTag = headingData?.headingTag || "h1";
// // // // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // // // const headingStyle = {
// // // // //   textShadow: buildTextShadow(
// // // // //     headingData?.headingShadowEnabled,
// // // // //     headingData?.headingShadowIntensity
// // // // //   ),
// // // // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // // // };

// // // // // const descriptionText =
// // // // //   headingData?.descriptionText ||
// // // // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // // // const descriptionStyle = {
// // // // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // // // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // // // //   textShadow: buildTextShadow(
// // // // //     headingData?.descriptionShadowEnabled,
// // // // //     headingData?.descriptionShadowIntensity
// // // // //   ),
// // // // // };

// // // // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // // // const badgeStyle = {
// // // // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // // // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // // // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // // // };

// // // // // const bannerImage = headingData?.bannerImage || "";
// // // // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // // // the same file as a CSS background (that was a second full-size download).
// // // // // const bannerStyle = bannerImage
// // // // //   ? {
// // // // //       aspectRatio: "1900 / 441",
// // // // //       padding: 0,
// // // // //       position: "relative",
// // // // //     }
// // // // //   : {};

// // // // //   return (
// // // // //     <MainLayout>
// // // // //       <JsonLd data={seo?.custom_schema} />
// // // // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // // // //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// // // // //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// // // // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // // // //         .blog-hero-section {
// // // // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // // // //           padding: 5rem 0 3rem;
// // // // //           border-bottom: 1px solid #e2e8f0;
// // // // //           text-align: center;
// // // // //         }

// // // // //         .featured-blog-card {
// // // // //           background: #ffffff;
// // // // //           border-radius: 24px;
// // // // //           overflow: hidden;
// // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // // // //         }
// // // // //         .featured-blog-card:hover {
// // // // //           transform: translateY(-5px);
// // // // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // // // //         }

// // // // //         .modern-blog-card {
// // // // //           background: #ffffff;
// // // // //           border-radius: 16px;
// // // // //           overflow: hidden;
// // // // //           border: 1px solid #f1f5f9;
// // // // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // // // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // // // //           height: 100%;
// // // // //           display: flex;
// // // // //           flex-direction: column;
// // // // //         }
// // // // //         .modern-blog-card:hover {
// // // // //           transform: translateY(-8px);
// // // // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // // // //           border-color: #e2e8f0;
// // // // //         }

// // // // //         .card-img-wrapper {
// // // // //           position: relative;
// // // // //           width: 100%;
// // // // //           aspect-ratio: 22/12;
// // // // //           overflow: hidden;
// // // // //         }
// // // // //         .card-img-wrapper img {
// // // // //           transition: transform 0.6s ease;
// // // // //         }
// // // // //         .modern-blog-card:hover .card-img-wrapper img,
// // // // //         .featured-blog-card:hover .card-img-wrapper img {
// // // // //           transform: scale(1.02);
// // // // //         }

// // // // //         .line-clamp-2 {
// // // // //           display: -webkit-box;
// // // // //           -webkit-line-clamp: 2;
// // // // //           -webkit-box-orient: vertical;
// // // // //           overflow: hidden;
// // // // //         }
// // // // //         .line-clamp-3 {
// // // // //           display: -webkit-box;
// // // // //           -webkit-line-clamp: 3;
// // // // //           -webkit-box-orient: vertical;
// // // // //           overflow: hidden;
// // // // //         }

// // // // //         .read-article-btn {
// // // // //           color: var(--hc-dark);
// // // // //           font-weight: 700;
// // // // //           text-decoration: none;
// // // // //           font-family: var(--dynamic-paragraph-font);
// // // // //           font-size: 14px;
// // // // //           display: inline-flex;
// // // // //           align-items: center;
// // // // //           gap: 6px;
// // // // //           transition: color 0.3s ease;
// // // // //         }
// // // // //         .read-article-btn svg {
// // // // //           transition: transform 0.3s ease;
// // // // //         }
// // // // //         .modern-blog-card:hover .read-article-btn,
// // // // //         .featured-blog-card:hover .read-article-btn {
// // // // //           color: var(--hc-primary);
// // // // //         }
// // // // //         .modern-blog-card:hover .read-article-btn svg,
// // // // //         .featured-blog-card:hover .read-article-btn svg {
// // // // //           transform: translateX(5px);
// // // // //         }

// // // // //         .meta-text {
// // // // //           font-size: 13px;
// // // // //           color: #64748b;
// // // // //           font-family: var(--dynamic-paragraph-font);
// // // // //         }
// // // // //       `}} />

// // // // //       <main className="bg-light pb-5">
        
// // // // //         {/* --- HERO SECTION --- */}
// // // // //         <section
// // // // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
// // // // //   style={bannerStyle}
// // // // // >
// // // // //     {bannerImage && (
// // // // //     <MediaImg
// // // // //       src={bannerImage}
// // // // //       srcSet={optimizedSrcSet(bannerImage)}
// // // // //       sizes="100vw"
// // // // //       alt={headingData?.bannerAlt}
// // // // //       fallbackAlt={headingText}
// // // // //        width={1900}
// // // // //       height={441}
// // // // //       loading="eager"
// // // // //       fetchPriority="high"
// // // // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // // // //     />
// // // // //   )}
// // // // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // // // //     <span
// // // // //       id="blog-hero-badge"
// // // // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // // // //       style={badgeStyle}
// // // // //     >
// // // // //       {badgeText}
// // // // //     </span>
// // // // //     <HeadingTag
// // // // //       id="blog-hero-heading"
// // // // //       className="font-outfit fw-bold text-dark mb-3"
// // // // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // // // //     >
// // // // //       {headingText}
// // // // //     </HeadingTag>
// // // // //     <p
// // // // //       id="blog-hero-description"
// // // // //       className="font-poppins text-muted mx-auto fs-5"
// // // // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // // // //     >
// // // // //       {descriptionText}
// // // // //     </p>
// // // // //     <style>{`
// // // // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // // // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // // // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // // // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // // // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // // // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // // // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // // // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // // // //     `}</style>
// // // // //   </div>
// // // // // </section>

// // // // //         <div className="container py-5">
// // // // //           {allBlogs.length === 0 ? (
// // // // //             <div className="text-center py-5">
// // // // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // // // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // // // //             </div>
// // // // //           ) : (
// // // // //             <>
// // // // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // // // //               {featuredBlog && (
// // // // //                 <div className="row mb-5 pb-4">
// // // // //                   <div className="col-12">
// // // // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // // // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // // // //                       <div className="featured-blog-card row g-0 align-items-center">
// // // // //                         <div className="col-lg-7">
// // // // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // // // //                                                         <Image 
// // // // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // // // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // // // //                               width={1000}
// // // // //                               height={600}
// // // // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // // // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // //                               priority
// // // // //                             />
// // // // //                           </div>
// // // // //                         </div>
// // // // //                         <div className="col-lg-5 p-4 p-lg-5">
// // // // //                           <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase fw-bold">
// // // // //                             Featured Post
// // // // //                           </span>
// // // // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // // // //                             {featuredBlog.title}
// // // // //                           </h2>
                          
// // // // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // // // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // // // //                             <span>•</span>
// // // // //                             <span className="d-flex align-items-center gap-1">
// // // // //                               <FaCalendarAlt size={14}/> 
// // // // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // //                             </span>
// // // // //                           </div>

// // // // //                           <div 
// // // // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // // // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // // // //                           />
                          
// // // // //                           <span className="read-article-btn">
// // // // //                             Read Full Article <FaArrowRight />
// // // // //                           </span>
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </Link>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               )}

// // // // //               {/* --- REGULAR BLOGS GRID --- */}
// // // // //               {regularBlogs.length > 0 && (
// // // // //                 <>
// // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // // // //                   <div className="row g-4">
// // // // //                     {regularBlogs.map((blog, index) => (
// // // // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // // // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // // // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // // // //                           <div className="modern-blog-card">
// // // // //                             <div className="card-img-wrapper">


// // // // //                                                             <Image 
// // // // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // // // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // // // //                                 width={1100}
// // // // //                                 height={600}
// // // // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // // // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // // //                               />
// // // // //                             </div>
// // // // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // // // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // // // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // // // //                                   {blog.category || "Design"}
// // // // //                                 </span>
// // // // //                                 <span>
// // // // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // // // //                                 </span>
// // // // //                               </div>
                              
// // // // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // // // //                                 {blog.title}
// // // // //                               </h4>
                              
// // // // //                               <div className="mt-auto pt-3 border-top">
// // // // //                                 <span className="read-article-btn">
// // // // //                                   Continue Reading <FaArrowRight />
// // // // //                                 </span>
// // // // //                               </div>
// // // // //                             </div>
// // // // //                           </div>
// // // // //                         </Link>
// // // // //                       </div>
// // // // //                     ))}
// // // // //                   </div>
                  
// // // // //                   {/* Basic Pagination Logic Note: Depending on your API, you might map out page links here */}
// // // // //                   <div className="d-flex justify-content-center mt-5">
// // // // //                       {page !== "1" && (
// // // // //                           <Link href={`/blog?page=${Number(page) - 1}`} className="btn btn-outline-dark rounded-pill px-4 mx-2">Previous Page</Link>
// // // // //                       )}
// // // // //                       {/* You can show a Next button if regularBlogs.length matches your API page size (e.g., 9 or 10) */}
// // // // //                       {regularBlogs.length >= 8 && (
// // // // //                           <Link href={`/blog?page=${Number(page) + 1}`} className="btn btn-dark rounded-pill px-4 mx-2">Next Page</Link>
// // // // //                       )}
// // // // //                   </div>
// // // // //                 </>
// // // // //               )}
// // // // //             </>
// // // // //           )}
// // // // //         </div>

// // // // //       </main>
// // // // //       <hr className="m-0" />
// // // // //     </MainLayout>
// // // // //   );
// // // // // }




// // // // import { format } from "date-fns"; 
// // // // import MainLayout from "../layouts/MainLayout";
// // // // import Image from "next/image";
// // // // import Link from "next/link";
// // // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // // import { buildTextShadow } from "@/utils/textShadow";
// // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // import { MediaImg } from "../components/MediaImage";
// // // // import JsonLd from "../components/JsonLd";
// // // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // // export const dynamic = "force-dynamic";
// // // // export const revalidate = 60; 

// // // // const API_BASE_URL = (
// // // //   process.env.NODE_ENV === "development"
// // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // // // ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // // const getBaseUrl = () => API_BASE_URL;

// // // // async function getSeoData() {
// // // //   try {
// // // //     const baseURL = getBaseUrl();
// // // //     const res = await fetch(
// // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // // //       { next: { revalidate: 60 } }
// // // //     );
// // // //     if (!res.ok) return null;
// // // //     return await res.json();
// // // //   } catch (err) {
// // // //     console.error("SEO Fetch Error:", err);
// // // //     return null;
// // // //   }
// // // // }

// // // // export async function generateMetadata() {
// // // //   const seo = await getSeoData();

// // // //   const title =
// // // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // // //   const description =
// // // //     seo?.meta_description ||
// // // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // // //     const ogTitle = seo?.og_title || title;
// // // // const ogDescription = seo?.og_description || description;

// // // //   const canonical = getCanonicalUrl({
// // // //     canonicalUrl: seo?.canonical_url,
// // // //     fallbackPath: "/blog",
// // // //   });
// // // //   const { index, follow } = seo
// // // //     ? getRobotsDirectives(seo)
// // // //     : { index: true, follow: true };

// // // //   return {
// // // //     title,
// // // //     description,
// // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // //     alternates: { canonical },
// // // //     robots: { index, follow },
// // // //         openGraph: {
// // // //       title: ogTitle,
// // // //       description: ogDescription,
// // // //       url: canonical,
// // // //       type: "website",
// // // //       images: seo?.og_image
// // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // //     },
// // // //   };
// // // // }

// // // // // --- HELPER: Fetch Blogs Data ---
// // // // async function getBlogsData(page) {
// // // //   try {
// // // //     const res = await fetch(`${API_BASE_URL}/cms-blog?page=${page}`, { 
// // // //       next: { revalidate: 60 } 
// // // //     });
// // // //     if (!res.ok) return [];
// // // //     const data = await res.json();
// // // //     return Array.isArray(data) ? data : [];
// // // //   } catch (err) {
// // // //     console.error("Blogs Fetch Error:", err);
// // // //     return [];
// // // //   }
// // // // }

// // // // // Public taxonomy endpoint. The tabs are limited to categories used by published posts.
// // // // async function getBlogCategories() {
// // // //   try {
// // // //     const res = await fetch(`${API_BASE_URL}/blog-taxonomy/categories`, {
// // // //       next: { revalidate: 60 },
// // // //     });
// // // //     if (!res.ok) return [];
// // // //     const data = await res.json();
// // // //     return Array.isArray(data) ? data : [];
// // // //   } catch (err) {
// // // //     console.error("Blog Categories Fetch Error:", err);
// // // //     return [];
// // // //   }
// // // // }

// // // // async function getHeadingDescriptionData() {
// // // //   try {
// // // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // // //       next: { revalidate: 60 },
// // // //     });

// // // //     if (!res.ok) return null;

// // // //     const record = await res.json();
// // // //     const data = Array.isArray(record) ? record[0] : record;
// // // //     return data?.json_content?.sections?.blogs || null;
// // // //   } catch (err) {
// // // //     console.error("Heading/Description Fetch Error:", err);
// // // //     return null;
// // // //   }
// // // // }

// // // // // --- MAIN SERVER COMPONENT ---
// // // // export default async function Blog({ searchParams }) {
// // // //   const page = searchParams?.page || "1";
// // // //   // SEO, blogs and heading data are independent: fetch them together.
// // // //   const [seo, rawBlogs, headingData, rawCategories] = await Promise.all([
// // // //     getSeoData(),
// // // //     getBlogsData(page),
// // // //     getHeadingDescriptionData(),
// // // //     getBlogCategories(),
// // // //   ]);

// // // //   // Filter out draft/inactive blogs
// // // //   const allBlogs = rawBlogs.filter(blog => {
// // // //     if (blog.status === undefined || blog.status === null) return true;
// // // //     const status = String(blog.status).toLowerCase().trim();
// // // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // // //   });

// // // //   const categoriesInUse = new Set(
// // // //     allBlogs
// // // //       .map((blog) => blog?.category?.slug || blog?.category_slug)
// // // //       .filter(Boolean)
// // // //   );
// // // //   const visibleCategories = (Array.isArray(rawCategories) ? rawCategories : [])
// // // //     .filter((category) => category?.slug && categoriesInUse.has(category.slug));

// // // //   // Featured blog logic (only show featured post on page 1)
// // // //   const isPageOne = page === "1";
// // // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // // const HeadingTag = headingData?.headingTag || "h1";
// // // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // // const headingStyle = {
// // // //   textShadow: buildTextShadow(
// // // //     headingData?.headingShadowEnabled,
// // // //     headingData?.headingShadowIntensity
// // // //   ),
// // // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // // };

// // // // const descriptionText =
// // // //   headingData?.descriptionText ||
// // // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // // const descriptionStyle = {
// // // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // // //   textShadow: buildTextShadow(
// // // //     headingData?.descriptionShadowEnabled,
// // // //     headingData?.descriptionShadowIntensity
// // // //   ),
// // // // };

// // // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // // const badgeStyle = {
// // // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // // };

// // // // const bannerImage = headingData?.bannerImage || "";
// // // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // // the same file as a CSS background (that was a second full-size download).
// // // // const bannerStyle = bannerImage
// // // //   ? {
// // // //       aspectRatio: "1900 / 441",
// // // //       padding: 0,
// // // //       position: "relative",
// // // //     }
// // // //   : {};

// // // //   return (
// // // //     <MainLayout>
// // // //       <JsonLd data={seo?.custom_schema} />
// // // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // // //       <style dangerouslySetInnerHTML={{__html: `
// // // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // // //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// // // //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// // // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // // //         .blog-hero-section {
// // // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // // //           padding: 5rem 0 3rem;
// // // //           border-bottom: 1px solid #e2e8f0;
// // // //           text-align: center;
// // // //         }

// // // //         .featured-blog-card {
// // // //           background: #ffffff;
// // // //           border-radius: 24px;
// // // //           overflow: hidden;
// // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // //           border: 1px solid rgba(0,0,0,0.02);
// // // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // // //         }
// // // //         .featured-blog-card:hover {
// // // //           transform: translateY(-5px);
// // // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // // //         }

// // // //         .modern-blog-card {
// // // //           background: #ffffff;
// // // //           border-radius: 16px;
// // // //           overflow: hidden;
// // // //           border: 1px solid #f1f5f9;
// // // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // // //           height: 100%;
// // // //           display: flex;
// // // //           flex-direction: column;
// // // //         }
// // // //         .modern-blog-card:hover {
// // // //           transform: translateY(-8px);
// // // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // // //           border-color: #e2e8f0;
// // // //         }

// // // //         .card-img-wrapper {
// // // //           position: relative;
// // // //           width: 100%;
// // // //           aspect-ratio: 22/12;
// // // //           overflow: hidden;
// // // //         }
// // // //         .card-img-wrapper img {
// // // //           transition: transform 0.6s ease;
// // // //         }
// // // //         .modern-blog-card:hover .card-img-wrapper img,
// // // //         .featured-blog-card:hover .card-img-wrapper img {
// // // //           transform: scale(1.02);
// // // //         }

// // // //         .line-clamp-2 {
// // // //           display: -webkit-box;
// // // //           -webkit-line-clamp: 2;
// // // //           -webkit-box-orient: vertical;
// // // //           overflow: hidden;
// // // //         }
// // // //         .line-clamp-3 {
// // // //           display: -webkit-box;
// // // //           -webkit-line-clamp: 3;
// // // //           -webkit-box-orient: vertical;
// // // //           overflow: hidden;
// // // //         }

// // // //         .read-article-btn {
// // // //           color: var(--hc-dark);
// // // //           font-weight: 700;
// // // //           text-decoration: none;
// // // //           font-family: var(--dynamic-paragraph-font);
// // // //           font-size: 14px;
// // // //           display: inline-flex;
// // // //           align-items: center;
// // // //           gap: 6px;
// // // //           transition: color 0.3s ease;
// // // //         }
// // // //         .read-article-btn svg {
// // // //           transition: transform 0.3s ease;
// // // //         }
// // // //         .modern-blog-card:hover .read-article-btn,
// // // //         .featured-blog-card:hover .read-article-btn {
// // // //           color: var(--hc-primary);
// // // //         }
// // // //         .modern-blog-card:hover .read-article-btn svg,
// // // //         .featured-blog-card:hover .read-article-btn svg {
// // // //           transform: translateX(5px);
// // // //         }

// // // //         .meta-text {
// // // //           font-size: 13px;
// // // //           color: #64748b;
// // // //           font-family: var(--dynamic-paragraph-font);
// // // //         }
// // // //       `}} />

// // // //       <main className="bg-light pb-5">
        
// // // //         {/* --- HERO SECTION --- */}
// // // //         <section
// // // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
// // // //   style={bannerStyle}
// // // // >
// // // //     {bannerImage && (
// // // //     <MediaImg
// // // //       src={bannerImage}
// // // //       srcSet={optimizedSrcSet(bannerImage)}
// // // //       sizes="100vw"
// // // //       alt={headingData?.bannerAlt}
// // // //       fallbackAlt={headingText}
// // // //        width={1900}
// // // //       height={441}
// // // //       loading="eager"
// // // //       fetchPriority="high"
// // // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // // //     />
// // // //   )}
// // // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // // //     <span
// // // //       id="blog-hero-badge"
// // // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // // //       style={badgeStyle}
// // // //     >
// // // //       {badgeText}
// // // //     </span>
// // // //     <HeadingTag
// // // //       id="blog-hero-heading"
// // // //       className="font-outfit fw-bold text-dark mb-3"
// // // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // // //     >
// // // //       {headingText}
// // // //     </HeadingTag>
// // // //     <p
// // // //       id="blog-hero-description"
// // // //       className="font-poppins text-muted mx-auto fs-5"
// // // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // // //     >
// // // //       {descriptionText}
// // // //     </p>
// // // //     <style>{`
// // // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // // //     `}</style>
// // // //   </div>
// // // // </section>

// // // //         <nav className="container pt-4" aria-label="Blog categories">
// // // //           <div className="d-flex flex-wrap justify-content-center gap-2">
// // // //             <Link
// // // //               href="/blog"
// // // //               className="btn btn-sm rounded-pill px-4"
// // // //               aria-current="page"
// // // //               style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
// // // //             >
// // // //               All
// // // //             </Link>
// // // //             {visibleCategories.map((category) => (
// // // //               <Link
// // // //                 key={category.id || category.slug}
// // // //                 href={`/blog/category/${encodeURIComponent(category.slug)}`}
// // // //                 className="btn btn-sm btn-outline-dark rounded-pill px-4"
// // // //               >
// // // //                 {category.name}
// // // //               </Link>
// // // //             ))}
// // // //           </div>
// // // //         </nav>

// // // //         <div className="container py-5">
// // // //           {allBlogs.length === 0 ? (
// // // //             <div className="text-center py-5">
// // // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // // //             </div>
// // // //           ) : (
// // // //             <>
// // // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // // //               {featuredBlog && (
// // // //                 <div className="row mb-5 pb-4">
// // // //                   <div className="col-12">
// // // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // // //                       <div className="featured-blog-card row g-0 align-items-center">
// // // //                         <div className="col-lg-7">
// // // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // // //                                                         <Image 
// // // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // // //                               width={1000}
// // // //                               height={600}
// // // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // //                               priority
// // // //                             />
// // // //                           </div>
// // // //                         </div>
// // // //                         <div className="col-lg-5 p-4 p-lg-5">
// // // //                           <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
// // // //                             <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
// // // //                               Featured Post
// // // //                             </span>
// // // //                             {(featuredBlog.category?.name || featuredBlog.category_name) && (
// // // //                               <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
// // // //                                 {featuredBlog.category?.name || featuredBlog.category_name}
// // // //                               </span>
// // // //                             )}
// // // //                           </div>
// // // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // // //                             {featuredBlog.title}
// // // //                           </h2>
                          
// // // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // // //                             <span>•</span>
// // // //                             <span className="d-flex align-items-center gap-1">
// // // //                               <FaCalendarAlt size={14}/> 
// // // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // // //                             </span>
// // // //                           </div>

// // // //                           <div 
// // // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // // //                           />
                          
// // // //                           <span className="read-article-btn">
// // // //                             Read Full Article <FaArrowRight />
// // // //                           </span>
// // // //                         </div>
// // // //                       </div>
// // // //                     </Link>
// // // //                   </div>
// // // //                 </div>
// // // //               )}

// // // //               {/* --- REGULAR BLOGS GRID --- */}
// // // //               {regularBlogs.length > 0 && (
// // // //                 <>
// // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // // //                   <div className="row g-4">
// // // //                     {regularBlogs.map((blog, index) => (
// // // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // // //                           <div className="modern-blog-card">
// // // //                             <div className="card-img-wrapper">


// // // //                                                             <Image 
// // // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // // //                                 width={1100}
// // // //                                 height={600}
// // // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // // //                               />
// // // //                             </div>
// // // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // // //                                   {blog.category || "Design"}
// // // //                                 </span>
// // // //                                 <span>
// // // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // // //                                 </span>
// // // //                               </div>
                              
// // // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // // //                                 {blog.title}
// // // //                               </h4>
                              
// // // //                               <div className="mt-auto pt-3 border-top">
// // // //                                 <span className="read-article-btn">
// // // //                                   Continue Reading <FaArrowRight />
// // // //                                 </span>
// // // //                               </div>
// // // //                             </div>
// // // //                           </div>
// // // //                         </Link>
// // // //                       </div>
// // // //                     ))}
// // // //                   </div>
                  
// // // //                   {/* Basic Pagination Logic Note: Depending on your API, you might map out page links here */}
// // // //                   <div className="d-flex justify-content-center mt-5">
// // // //                       {page !== "1" && (
// // // //                           <Link href={`/blog?page=${Number(page) - 1}`} className="btn btn-outline-dark rounded-pill px-4 mx-2">Previous Page</Link>
// // // //                       )}
// // // //                       {/* You can show a Next button if regularBlogs.length matches your API page size (e.g., 9 or 10) */}
// // // //                       {regularBlogs.length >= 8 && (
// // // //                           <Link href={`/blog?page=${Number(page) + 1}`} className="btn btn-dark rounded-pill px-4 mx-2">Next Page</Link>
// // // //                       )}
// // // //                   </div>
// // // //                 </>
// // // //               )}
// // // //             </>
// // // //           )}
// // // //         </div>

// // // //       </main>
// // // //       <hr className="m-0" />
// // // //     </MainLayout>
// // // //   );
// // // // }



// // // import { format } from "date-fns"; 
// // // import MainLayout from "../layouts/MainLayout";
// // // import Image from "next/image";
// // // import Link from "next/link";
// // // import { notFound } from "next/navigation";
// // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // import { buildTextShadow } from "@/utils/textShadow";
// // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // import { MediaImg } from "../components/MediaImage";
// // // import JsonLd from "../components/JsonLd";
// // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // export const dynamic = "force-dynamic";
// // // export const revalidate = 60; 

// // // const API_BASE_URL = (
// // //   process.env.NODE_ENV === "development"
// // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // // ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // const getBaseUrl = () => API_BASE_URL;

// // // async function getSeoData() {
// // //   try {
// // //     const baseURL = getBaseUrl();
// // //     const res = await fetch(
// // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // //       { next: { revalidate: 60 } }
// // //     );
// // //     if (!res.ok) return null;
// // //     return await res.json();
// // //   } catch (err) {
// // //     console.error("SEO Fetch Error:", err);
// // //     return null;
// // //   }
// // // }

// // // export async function generateMetadata() {
// // //   const seo = await getSeoData();

// // //   const title =
// // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // //   const description =
// // //     seo?.meta_description ||
// // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // //     const ogTitle = seo?.og_title || title;
// // // const ogDescription = seo?.og_description || description;

// // //   const canonical = getCanonicalUrl({
// // //     canonicalUrl: seo?.canonical_url,
// // //     fallbackPath: "/blog",
// // //   });
// // //   const { index, follow } = seo
// // //     ? getRobotsDirectives(seo)
// // //     : { index: true, follow: true };

// // //   return {
// // //     title,
// // //     description,
// // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // //     alternates: { canonical },
// // //     robots: { index, follow },
// // //         openGraph: {
// // //       title: ogTitle,
// // //       description: ogDescription,
// // //       url: canonical,
// // //       type: "website",
// // //       images: seo?.og_image
// // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // //         : [{ url: "/images/new_hc_logo.png" }],
// // //     },
// // //   };
// // // }

// // // // --- HELPER: Fetch one CMS-configured listing page ---
// // // // The backend only knows the page numbers the admin added in the CMS.
// // // // A 404 from the API means "this /blog?page=N does not exist".
// // // async function getBlogListing(page) {
// // //   try {
// // //     const res = await fetch(
// // //       `${API_BASE_URL}/cms-blog/listing?page=${encodeURIComponent(page)}`,
// // //       { next: { revalidate: 60 } }
// // //     );
// // //     if (res.status === 404) return { notFound: true };
// // //     if (!res.ok) return { error: true };
// // //     const data = await res.json();
// // //     return {
// // //       page: Number(data?.page) || 1,
// // //       pages: Array.isArray(data?.pages) ? data.pages.map(Number).filter(Boolean) : [],
// // //       posts: Array.isArray(data?.posts) ? data.posts : [],
// // //       categories: Array.isArray(data?.categories) ? data.categories : [],
// // //     };
// // //   } catch (err) {
// // //     console.error("Blogs Fetch Error:", err);
// // //     return { error: true };
// // //   }
// // // }

// // // async function getHeadingDescriptionData() {
// // //   try {
// // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // //       next: { revalidate: 60 },
// // //     });

// // //     if (!res.ok) return null;

// // //     const record = await res.json();
// // //     const data = Array.isArray(record) ? record[0] : record;
// // //     return data?.json_content?.sections?.blogs || null;
// // //   } catch (err) {
// // //     console.error("Heading/Description Fetch Error:", err);
// // //     return null;
// // //   }
// // // }

// // // // --- MAIN SERVER COMPONENT ---
// // // export default async function Blog({ searchParams }) {
// // //   const rawPage = Array.isArray(searchParams?.page) ? searchParams.page[0] : searchParams?.page;
// // //   const pageParam = rawPage === undefined ? "1" : String(rawPage);

// // //   // SEO, blogs and heading data are independent: fetch them together.
// // //   const [seo, listing, headingData] = await Promise.all([
// // //     getSeoData(),
// // //     getBlogListing(pageParam),
// // //     getHeadingDescriptionData(),
// // //   ]);

// // //   // Pages that were not added in the CMS (e.g. ?page=99, ?page=abc) are 404.
// // //   if (listing.notFound) notFound();

// // //   const page = String(listing.page || 1);
// // //   const configuredPages = [...(listing.pages || [])].sort((x, y) => x - y);
// // //   const currentPageNumber = Number(page);
// // //   const prevPage = [...configuredPages].reverse().find((n) => n < currentPageNumber);
// // //   const nextPage = configuredPages.find((n) => n > currentPageNumber);
// // //   const pageHref = (n) => (n === 1 ? "/blog" : `/blog?page=${n}`);

// // //   // Filter out draft/inactive blogs
// // //   const allBlogs = (listing.posts || []).filter(blog => {
// // //     if (blog.status === undefined || blog.status === null) return true;
// // //     const status = String(blog.status).toLowerCase().trim();
// // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // //   });

// // //   // Tabs: every category that has a published post (not only this page's posts).
// // //   const visibleCategories = listing.categories.filter((category) => category?.slug);

// // //   // Featured blog logic (only show featured post on page 1)
// // //   const isPageOne = page === "1";
// // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // const HeadingTag = headingData?.headingTag || "h1";
// // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // const headingStyle = {
// // //   textShadow: buildTextShadow(
// // //     headingData?.headingShadowEnabled,
// // //     headingData?.headingShadowIntensity
// // //   ),
// // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // };

// // // const descriptionText =
// // //   headingData?.descriptionText ||
// // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // const descriptionStyle = {
// // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // //   textShadow: buildTextShadow(
// // //     headingData?.descriptionShadowEnabled,
// // //     headingData?.descriptionShadowIntensity
// // //   ),
// // // };

// // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // const badgeStyle = {
// // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // };

// // // const bannerImage = headingData?.bannerImage || "";
// // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // the same file as a CSS background (that was a second full-size download).
// // // const bannerStyle = bannerImage
// // //   ? {
// // //       aspectRatio: "1900 / 441",
// // //       padding: 0,
// // //       position: "relative",
// // //     }
// // //   : {};

// // //   return (
// // //     <MainLayout>
// // //       <JsonLd data={seo?.custom_schema} />
// // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // //       <style dangerouslySetInnerHTML={{__html: `
// // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// // //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // //         .blog-hero-section {
// // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // //           padding: 5rem 0 3rem;
// // //           border-bottom: 1px solid #e2e8f0;
// // //           text-align: center;
// // //         }

// // //         .featured-blog-card {
// // //           background: #ffffff;
// // //           border-radius: 24px;
// // //           overflow: hidden;
// // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // //           border: 1px solid rgba(0,0,0,0.02);
// // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // //         }
// // //         .featured-blog-card:hover {
// // //           transform: translateY(-5px);
// // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // //         }

// // //         .modern-blog-card {
// // //           background: #ffffff;
// // //           border-radius: 16px;
// // //           overflow: hidden;
// // //           border: 1px solid #f1f5f9;
// // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // //           height: 100%;
// // //           display: flex;
// // //           flex-direction: column;
// // //         }
// // //         .modern-blog-card:hover {
// // //           transform: translateY(-8px);
// // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // //           border-color: #e2e8f0;
// // //         }

// // //         .card-img-wrapper {
// // //           position: relative;
// // //           width: 100%;
// // //           aspect-ratio: 22/12;
// // //           overflow: hidden;
// // //         }
// // //         .card-img-wrapper img {
// // //           transition: transform 0.6s ease;
// // //         }
// // //         .modern-blog-card:hover .card-img-wrapper img,
// // //         .featured-blog-card:hover .card-img-wrapper img {
// // //           transform: scale(1.02);
// // //         }

// // //         .line-clamp-2 {
// // //           display: -webkit-box;
// // //           -webkit-line-clamp: 2;
// // //           -webkit-box-orient: vertical;
// // //           overflow: hidden;
// // //         }
// // //         .line-clamp-3 {
// // //           display: -webkit-box;
// // //           -webkit-line-clamp: 3;
// // //           -webkit-box-orient: vertical;
// // //           overflow: hidden;
// // //         }

// // //         .read-article-btn {
// // //           color: var(--hc-dark);
// // //           font-weight: 700;
// // //           text-decoration: none;
// // //           font-family: var(--dynamic-paragraph-font);
// // //           font-size: 14px;
// // //           display: inline-flex;
// // //           align-items: center;
// // //           gap: 6px;
// // //           transition: color 0.3s ease;
// // //         }
// // //         .read-article-btn svg {
// // //           transition: transform 0.3s ease;
// // //         }
// // //         .modern-blog-card:hover .read-article-btn,
// // //         .featured-blog-card:hover .read-article-btn {
// // //           color: var(--hc-primary);
// // //         }
// // //         .modern-blog-card:hover .read-article-btn svg,
// // //         .featured-blog-card:hover .read-article-btn svg {
// // //           transform: translateX(5px);
// // //         }

// // //         .meta-text {
// // //           font-size: 13px;
// // //           color: #64748b;
// // //           font-family: var(--dynamic-paragraph-font);
// // //         }
// // //       `}} />

// // //       <main className="bg-light pb-5">
        
// // //         {/* --- HERO SECTION --- */}
// // //         <section
// // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
// // //   style={bannerStyle}
// // // >
// // //     {bannerImage && (
// // //     <MediaImg
// // //       src={bannerImage}
// // //       srcSet={optimizedSrcSet(bannerImage)}
// // //       sizes="100vw"
// // //       alt={headingData?.bannerAlt}
// // //       fallbackAlt={headingText}
// // //        width={1900}
// // //       height={441}
// // //       loading="eager"
// // //       fetchPriority="high"
// // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // //     />
// // //   )}
// // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // //     <span
// // //       id="blog-hero-badge"
// // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // //       style={badgeStyle}
// // //     >
// // //       {badgeText}
// // //     </span>
// // //     <HeadingTag
// // //       id="blog-hero-heading"
// // //       className="font-outfit fw-bold text-dark mb-3"
// // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // //     >
// // //       {headingText}
// // //     </HeadingTag>
// // //     <p
// // //       id="blog-hero-description"
// // //       className="font-poppins text-muted mx-auto fs-5"
// // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // //     >
// // //       {descriptionText}
// // //     </p>
// // //     <style>{`
// // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // //     `}</style>
// // //   </div>
// // // </section>

// // //         <nav className="container pt-4" aria-label="Blog categories">
// // //           <div className="d-flex flex-wrap justify-content-center gap-2">
// // //             <Link
// // //               href="/blog"
// // //               className="btn btn-sm rounded-pill px-4"
// // //               aria-current="page"
// // //               style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
// // //             >
// // //               All
// // //             </Link>
// // //             {visibleCategories.map((category) => (
// // //               <Link
// // //                 key={category.id || category.slug}
// // //                 href={`/blog/category/${encodeURIComponent(category.slug)}`}
// // //                 className="btn btn-sm btn-outline-dark rounded-pill px-4"
// // //               >
// // //                 {category.name}
// // //               </Link>
// // //             ))}
// // //           </div>
// // //         </nav>

// // //         <div className="container py-5">
// // //           {allBlogs.length === 0 ? (
// // //             <div className="text-center py-5">
// // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // //             </div>
// // //           ) : (
// // //             <>
// // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // //               {featuredBlog && (
// // //                 <div className="row mb-5 pb-4">
// // //                   <div className="col-12">
// // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // //                       <div className="featured-blog-card row g-0 align-items-center">
// // //                         <div className="col-lg-7">
// // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // //                                                         <Image 
// // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // //                               width={1000}
// // //                               height={600}
// // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // //                               priority
// // //                             />
// // //                           </div>
// // //                         </div>
// // //                         <div className="col-lg-5 p-4 p-lg-5">
// // //                           <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
// // //                             <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
// // //                               Featured Post
// // //                             </span>
// // //                             {(featuredBlog.category?.name || featuredBlog.category_name) && (
// // //                               <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
// // //                                 {featuredBlog.category?.name || featuredBlog.category_name}
// // //                               </span>
// // //                             )}
// // //                           </div>
// // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // //                             {featuredBlog.title}
// // //                           </h2>
                          
// // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // //                             <span>•</span>
// // //                             <span className="d-flex align-items-center gap-1">
// // //                               <FaCalendarAlt size={14}/> 
// // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // //                             </span>
// // //                           </div>

// // //                           <div 
// // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // //                           />
                          
// // //                           <span className="read-article-btn">
// // //                             Read Full Article <FaArrowRight />
// // //                           </span>
// // //                         </div>
// // //                       </div>
// // //                     </Link>
// // //                   </div>
// // //                 </div>
// // //               )}

// // //               {/* --- REGULAR BLOGS GRID --- */}
// // //               {regularBlogs.length > 0 && (
// // //                 <>
// // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // //                   <div className="row g-4">
// // //                     {regularBlogs.map((blog, index) => (
// // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // //                           <div className="modern-blog-card">
// // //                             <div className="card-img-wrapper">


// // //                                                             <Image 
// // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // //                                 width={1100}
// // //                                 height={600}
// // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // //                               />
// // //                             </div>
// // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // //                                   {blog.category?.name || blog.category_name || "Design"}
// // //                                 </span>
// // //                                 <span>
// // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // //                                 </span>
// // //                               </div>
                              
// // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // //                                 {blog.title}
// // //                               </h4>
                              
// // //                               <div className="mt-auto pt-3 border-top">
// // //                                 <span className="read-article-btn">
// // //                                   Continue Reading <FaArrowRight />
// // //                                 </span>
// // //                               </div>
// // //                             </div>
// // //                           </div>
// // //                         </Link>
// // //                       </div>
// // //                     ))}
// // //                   </div>
                  
// // //                 </>
// // //               )}
// // //                   {/* Pagination: only pages added in the CMS are linked */}
// // //                   {configuredPages.length > 1 && (
// // //                     <nav className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5" aria-label="Blog pages">
// // //                       {prevPage && (
// // //                         <Link href={pageHref(prevPage)} rel="prev" className="btn btn-outline-dark rounded-pill px-4">Previous Page</Link>
// // //                       )}
// // //                       {configuredPages.map((n) => (
// // //                         <Link
// // //                           key={n}
// // //                           href={pageHref(n)}
// // //                           className={`btn rounded-circle ${n === currentPageNumber ? "btn-dark" : "btn-outline-dark"}`}
// // //                           aria-current={n === currentPageNumber ? "page" : undefined}
// // //                           aria-label={`Page ${n}`}
// // //                         >
// // //                           {n}
// // //                         </Link>
// // //                       ))}
// // //                       {nextPage && (
// // //                         <Link href={pageHref(nextPage)} rel="next" className="btn btn-dark rounded-pill px-4">Next Page</Link>
// // //                       )}
// // //                     </nav>
// // //                   )}
// // //             </>
// // //           )}
// // //         </div>

// // //       </main>
// // //       <hr className="m-0" />
// // //     </MainLayout>
// // //   );
// // // }




// // // import { format } from "date-fns"; 
// // // import MainLayout from "../layouts/MainLayout";
// // // import Image from "next/image";
// // // import Link from "next/link";
// // // import { notFound } from "next/navigation";
// // // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // // import { buildTextShadow } from "@/utils/textShadow";
// // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // import { MediaImg } from "../components/MediaImage";
// // // import JsonLd from "../components/JsonLd";
// // // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // // export const dynamic = "force-dynamic";
// // // export const revalidate = 60; 

// // // const API_BASE_URL = (
// // //   process.env.NODE_ENV === "development"
// // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // // ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // // const getBaseUrl = () => API_BASE_URL;

// // // async function getSeoData() {
// // //   try {
// // //     const baseURL = getBaseUrl();
// // //     const res = await fetch(
// // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// // //       { next: { revalidate: 60 } }
// // //     );
// // //     if (!res.ok) return null;
// // //     return await res.json();
// // //   } catch (err) {
// // //     console.error("SEO Fetch Error:", err);
// // //     return null;
// // //   }
// // // }

// // // export async function generateMetadata() {
// // //   const seo = await getSeoData();

// // //   const title =
// // //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// // //   const description =
// // //     seo?.meta_description ||
// // //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// // //     const ogTitle = seo?.og_title || title;
// // // const ogDescription = seo?.og_description || description;

// // //   const canonical = getCanonicalUrl({
// // //     canonicalUrl: seo?.canonical_url,
// // //     fallbackPath: "/blog",
// // //   });
// // //   const { index, follow } = seo
// // //     ? getRobotsDirectives(seo)
// // //     : { index: true, follow: true };

// // //   return {
// // //     title,
// // //     description,
// // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // //     alternates: { canonical },
// // //     robots: { index, follow },
// // //         openGraph: {
// // //       title: ogTitle,
// // //       description: ogDescription,
// // //       url: canonical,
// // //       type: "website",
// // //       images: seo?.og_image
// // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // //         : [{ url: "/images/new_hc_logo.png" }],
// // //     },
// // //   };
// // // }

// // // // --- HELPER: Fetch one CMS-configured listing page ---
// // // // The backend only knows the page numbers the admin added in the CMS.
// // // // A 404 from the API means "this /blog?page=N does not exist".
// // // async function getBlogListing(page) {
// // //   try {
// // //     const res = await fetch(
// // //       `${API_BASE_URL}/cms-blog/listing?page=${encodeURIComponent(page)}`,
// // //       { next: { revalidate: 60 } }
// // //     );
// // //     if (res.status === 404) return { notFound: true };
// // //     if (!res.ok) {
// // //       console.error("Blog listing API failed:", res.status, await res.text().catch(() => ""));
// // //       return { error: true };
// // //     }
// // //     const data = await res.json();
// // //     return {
// // //       page: Number(data?.page) || 1,
// // //       pages: Array.isArray(data?.pages) ? data.pages.map(Number).filter(Boolean) : [],
// // //       posts: Array.isArray(data?.posts) ? data.posts : [],
// // //       categories: Array.isArray(data?.categories) ? data.categories : [],
// // //     };
// // //   } catch (err) {
// // //     console.error("Blogs Fetch Error:", err);
// // //     return { error: true };
// // //   }
// // // }

// // // async function getHeadingDescriptionData() {
// // //   try {
// // //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// // //       next: { revalidate: 60 },
// // //     });

// // //     if (!res.ok) return null;

// // //     const record = await res.json();
// // //     const data = Array.isArray(record) ? record[0] : record;
// // //     return data?.json_content?.sections?.blogs || null;
// // //   } catch (err) {
// // //     console.error("Heading/Description Fetch Error:", err);
// // //     return null;
// // //   }
// // // }

// // // // --- MAIN SERVER COMPONENT ---
// // // export default async function Blog({ searchParams }) {
// // //   const rawPage = Array.isArray(searchParams?.page) ? searchParams.page[0] : searchParams?.page;
// // //   const pageParam = rawPage === undefined ? "1" : String(rawPage);

// // //   // SEO, blogs and heading data are independent: fetch them together.
// // //   const [seo, listing, headingData] = await Promise.all([
// // //     getSeoData(),
// // //     getBlogListing(pageParam),
// // //     getHeadingDescriptionData(),
// // //   ]);

// // //   // Pages that were not added in the CMS (e.g. ?page=99, ?page=abc) are 404.
// // //   if (listing.notFound) notFound();

// // //   const page = String(listing.page || Number(pageParam) || 1);
// // //   const configuredPages = [...(listing.pages || [])].sort((x, y) => x - y);
// // //   const currentPageNumber = Number(page);
// // //   const prevPage = [...configuredPages].reverse().find((n) => n < currentPageNumber);
// // //   const nextPage = configuredPages.find((n) => n > currentPageNumber);
// // //   const pageHref = (n) => (n === 1 ? "/blog" : `/blog?page=${n}`);

// // //   // Filter out draft/inactive blogs
// // //   const allBlogs = (listing.posts || []).filter(blog => {
// // //     if (blog.status === undefined || blog.status === null) return true;
// // //     const status = String(blog.status).toLowerCase().trim();
// // //     return status !== "draft" && status !== "inactive" && status !== "0";
// // //   });

// // //   // Tabs: every category that has a published post (not only this page's posts).
// // //   const visibleCategories = (Array.isArray(listing.categories) ? listing.categories : []).filter((category) => category?.slug);

// // //   // Featured blog logic (only show featured post on page 1)
// // //   const isPageOne = page === "1";
// // //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// // //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // // const HeadingTag = headingData?.headingTag || "h1";
// // // const headingText = headingData?.headingText || "Latest News & Updates";
// // // const headingStyle = {
// // //   textShadow: buildTextShadow(
// // //     headingData?.headingShadowEnabled,
// // //     headingData?.headingShadowIntensity
// // //   ),
// // //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // // };

// // // const descriptionText =
// // //   headingData?.descriptionText ||
// // //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // // const descriptionStyle = {
// // //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// // //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// // //   textShadow: buildTextShadow(
// // //     headingData?.descriptionShadowEnabled,
// // //     headingData?.descriptionShadowIntensity
// // //   ),
// // // };

// // // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // // const badgeStyle = {
// // //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// // //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// // //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // // };

// // // const bannerImage = headingData?.bannerImage || "";
// // // // The banner <img> below covers the whole section, so the section no longer also loads
// // // // the same file as a CSS background (that was a second full-size download).
// // // const bannerStyle = bannerImage
// // //   ? {
// // //       aspectRatio: "1900 / 441",
// // //       padding: 0,
// // //       position: "relative",
// // //     }
// // //   : {};

// // //   return (
// // //     <MainLayout>
// // //       <JsonLd data={seo?.custom_schema} />
// // //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// // //       <style dangerouslySetInnerHTML={{__html: `
// // //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// // //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// // //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// // //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// // //         .blog-hero-section {
// // //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// // //           padding: 5rem 0 3rem;
// // //           border-bottom: 1px solid #e2e8f0;
// // //           text-align: center;
// // //         }

// // //         .featured-blog-card {
// // //           background: #ffffff;
// // //           border-radius: 24px;
// // //           overflow: hidden;
// // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // //           border: 1px solid rgba(0,0,0,0.02);
// // //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// // //         }
// // //         .featured-blog-card:hover {
// // //           transform: translateY(-5px);
// // //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// // //         }

// // //         .modern-blog-card {
// // //           background: #ffffff;
// // //           border-radius: 16px;
// // //           overflow: hidden;
// // //           border: 1px solid #f1f5f9;
// // //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// // //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // //           height: 100%;
// // //           display: flex;
// // //           flex-direction: column;
// // //         }
// // //         .modern-blog-card:hover {
// // //           transform: translateY(-8px);
// // //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// // //           border-color: #e2e8f0;
// // //         }

// // //         .card-img-wrapper {
// // //           position: relative;
// // //           width: 100%;
// // //           aspect-ratio: 22/12;
// // //           overflow: hidden;
// // //         }
// // //         .card-img-wrapper img {
// // //           transition: transform 0.6s ease;
// // //         }
// // //         .modern-blog-card:hover .card-img-wrapper img,
// // //         .featured-blog-card:hover .card-img-wrapper img {
// // //           transform: scale(1.02);
// // //         }

// // //         .line-clamp-2 {
// // //           display: -webkit-box;
// // //           -webkit-line-clamp: 2;
// // //           -webkit-box-orient: vertical;
// // //           overflow: hidden;
// // //         }
// // //         .line-clamp-3 {
// // //           display: -webkit-box;
// // //           -webkit-line-clamp: 3;
// // //           -webkit-box-orient: vertical;
// // //           overflow: hidden;
// // //         }

// // //         .read-article-btn {
// // //           color: var(--hc-dark);
// // //           font-weight: 700;
// // //           text-decoration: none;
// // //           font-family: var(--dynamic-paragraph-font);
// // //           font-size: 14px;
// // //           display: inline-flex;
// // //           align-items: center;
// // //           gap: 6px;
// // //           transition: color 0.3s ease;
// // //         }
// // //         .read-article-btn svg {
// // //           transition: transform 0.3s ease;
// // //         }
// // //         .modern-blog-card:hover .read-article-btn,
// // //         .featured-blog-card:hover .read-article-btn {
// // //           color: var(--hc-primary);
// // //         }
// // //         .modern-blog-card:hover .read-article-btn svg,
// // //         .featured-blog-card:hover .read-article-btn svg {
// // //           transform: translateX(5px);
// // //         }

// // //         .meta-text {
// // //           font-size: 13px;
// // //           color: #64748b;
// // //           font-family: var(--dynamic-paragraph-font);
// // //         }
// // //       `}} />

// // //       <main className="bg-light pb-5">
        
// // //         {/* --- HERO SECTION --- */}
// // //         <section
// // //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
// // //   style={bannerStyle}
// // // >
// // //     {bannerImage && (
// // //     <MediaImg
// // //       src={bannerImage}
// // //       srcSet={optimizedSrcSet(bannerImage)}
// // //       sizes="100vw"
// // //       alt={headingData?.bannerAlt}
// // //       fallbackAlt={headingText}
// // //        width={1900}
// // //       height={441}
// // //       loading="eager"
// // //       fetchPriority="high"
// // //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// // //     />
// // //   )}
// // //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// // //     <span
// // //       id="blog-hero-badge"
// // //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// // //       style={badgeStyle}
// // //     >
// // //       {badgeText}
// // //     </span>
// // //     <HeadingTag
// // //       id="blog-hero-heading"
// // //       className="font-outfit fw-bold text-dark mb-3"
// // //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// // //     >
// // //       {headingText}
// // //     </HeadingTag>
// // //     <p
// // //       id="blog-hero-description"
// // //       className="font-poppins text-muted mx-auto fs-5"
// // //       style={{ maxWidth: '600px', ...descriptionStyle }}
// // //     >
// // //       {descriptionText}
// // //     </p>
// // //     <style>{`
// // //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// // //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// // //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// // //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// // //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// // //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// // //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// // //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// // //     `}</style>
// // //   </div>
// // // </section>

// // //         <nav className="container pt-4" aria-label="Blog categories">
// // //           <div className="d-flex flex-wrap justify-content-center gap-2">
// // //             <Link
// // //               href="/blog"
// // //               className="btn btn-sm rounded-pill px-4"
// // //               aria-current="page"
// // //               style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
// // //             >
// // //               All
// // //             </Link>
// // //             {visibleCategories.map((category) => (
// // //               <Link
// // //                 key={category.id || category.slug}
// // //                 href={`/blog/category/${encodeURIComponent(category.slug)}`}
// // //                 className="btn btn-sm btn-outline-dark rounded-pill px-4"
// // //               >
// // //                 {category.name}
// // //               </Link>
// // //             ))}
// // //           </div>
// // //         </nav>

// // //         <div className="container py-5">
// // //           {allBlogs.length === 0 ? (
// // //             <div className="text-center py-5">
// // //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// // //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// // //             </div>
// // //           ) : (
// // //             <>
// // //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// // //               {featuredBlog && (
// // //                 <div className="row mb-5 pb-4">
// // //                   <div className="col-12">
// // //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// // //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// // //                       <div className="featured-blog-card row g-0 align-items-center">
// // //                         <div className="col-lg-7">
// // //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// // //                                                         <Image 
// // //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// // //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// // //                               width={1000}
// // //                               height={600}
// // //                               sizes="(max-width: 992px) 100vw, 60vw"
// // //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // //                               priority
// // //                             />
// // //                           </div>
// // //                         </div>
// // //                         <div className="col-lg-5 p-4 p-lg-5">
// // //                           <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
// // //                             <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
// // //                               Featured Post
// // //                             </span>
// // //                             {(featuredBlog.category?.name || featuredBlog.category_name) && (
// // //                               <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
// // //                                 {featuredBlog.category?.name || featuredBlog.category_name}
// // //                               </span>
// // //                             )}
// // //                           </div>
// // //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// // //                             {featuredBlog.title}
// // //                           </h2>
                          
// // //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// // //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// // //                             <span>•</span>
// // //                             <span className="d-flex align-items-center gap-1">
// // //                               <FaCalendarAlt size={14}/> 
// // //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// // //                             </span>
// // //                           </div>

// // //                           <div 
// // //                             className="text-muted font-poppins line-clamp-3 mb-4 fs-6" 
// // //                             dangerouslySetInnerHTML={{ __html: featuredBlog.description || "" }} 
// // //                           />
                          
// // //                           <span className="read-article-btn">
// // //                             Read Full Article <FaArrowRight />
// // //                           </span>
// // //                         </div>
// // //                       </div>
// // //                     </Link>
// // //                   </div>
// // //                 </div>
// // //               )}

// // //               {/* --- REGULAR BLOGS GRID --- */}
// // //               {regularBlogs.length > 0 && (
// // //                 <>
// // //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// // //                   <div className="row g-4">
// // //                     {regularBlogs.map((blog, index) => (
// // //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// // //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// // //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// // //                           <div className="modern-blog-card">
// // //                             <div className="card-img-wrapper">


// // //                                                             <Image 
// // //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// // //                                 alt={blog.image_alt || blog.title || defaultAltText}
// // //                                 width={1100}
// // //                                 height={600}
// // //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// // //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// // //                               />
// // //                             </div>
// // //                             <div className="p-4 d-flex flex-column flex-grow-1">
// // //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// // //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// // //                                   {blog.category?.name || blog.category_name || "Design"}
// // //                                 </span>
// // //                                 <span>
// // //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// // //                                 </span>
// // //                               </div>
                              
// // //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// // //                                 {blog.title}
// // //                               </h4>
                              
// // //                               <div className="mt-auto pt-3 border-top">
// // //                                 <span className="read-article-btn">
// // //                                   Continue Reading <FaArrowRight />
// // //                                 </span>
// // //                               </div>
// // //                             </div>
// // //                           </div>
// // //                         </Link>
// // //                       </div>
// // //                     ))}
// // //                   </div>
                  
// // //                 </>
// // //               )}
// // //                   {/* Pagination: only pages added in the CMS are linked */}
// // //                   {configuredPages.length > 1 && (
// // //                     <nav className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5" aria-label="Blog pages">
// // //                       {prevPage && (
// // //                         <Link href={pageHref(prevPage)} rel="prev" className="btn btn-outline-dark rounded-pill px-4">Previous Page</Link>
// // //                       )}
// // //                       {configuredPages.map((n) => (
// // //                         <Link
// // //                           key={n}
// // //                           href={pageHref(n)}
// // //                           className={`btn rounded-circle ${n === currentPageNumber ? "btn-dark" : "btn-outline-dark"}`}
// // //                           aria-current={n === currentPageNumber ? "page" : undefined}
// // //                           aria-label={`Page ${n}`}
// // //                         >
// // //                           {n}
// // //                         </Link>
// // //                       ))}
// // //                       {nextPage && (
// // //                         <Link href={pageHref(nextPage)} rel="next" className="btn btn-dark rounded-pill px-4">Next Page</Link>
// // //                       )}
// // //                     </nav>
// // //                   )}
// // //             </>
// // //           )}
// // //         </div>

// // //       </main>
// // //       <hr className="m-0" />
// // //     </MainLayout>
// // //   );
// // // }




// // import { format } from "date-fns"; 
// // import MainLayout from "../layouts/MainLayout";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { notFound } from "next/navigation";
// // import { defaultAltText, getBlogHref } from "@/utils/helper";
// // import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// // import { buildTextShadow } from "@/utils/textShadow";
// // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // import { MediaImg } from "../components/MediaImage";
// // import JsonLd from "../components/JsonLd";
// // import { optimizedSrcSet } from "@/utils/optimizedImage";

// // export const dynamic = "force-dynamic";
// // export const revalidate = 60; 

// // const API_BASE_URL = (
// //   process.env.NODE_ENV === "development"
// //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// // const getBaseUrl = () => API_BASE_URL;

// // async function getSeoData() {
// //   try {
// //     const baseURL = getBaseUrl();
// //     const res = await fetch(
// //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
// //       { next: { revalidate: 60 } }
// //     );
// //     if (!res.ok) return null;
// //     return await res.json();
// //   } catch (err) {
// //     console.error("SEO Fetch Error:", err);
// //     return null;
// //   }
// // }

// // export async function generateMetadata() {
// //   const seo = await getSeoData();

// //   const title =
// //     seo?.meta_title || "Latest News And Updates | High Creation Interior";
// //   const description =
// //     seo?.meta_description ||
// //     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

// //     const ogTitle = seo?.og_title || title;
// // const ogDescription = seo?.og_description || description;

// //   const canonical = getCanonicalUrl({
// //     canonicalUrl: seo?.canonical_url,
// //     fallbackPath: "/blog",
// //   });
// //   const { index, follow } = seo
// //     ? getRobotsDirectives(seo)
// //     : { index: true, follow: true };

// //   return {
// //     title,
// //     description,
// //     ...(seo?.keywords && { keywords: seo.keywords }),
// //     alternates: { canonical },
// //     robots: { index, follow },
// //         openGraph: {
// //       title: ogTitle,
// //       description: ogDescription,
// //       url: canonical,
// //       type: "website",
// //       images: seo?.og_image
// //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// //         : [{ url: "/images/new_hc_logo.png" }],
// //     },
// //   };
// // }

// // // --- HELPER: Fetch one CMS-configured listing page ---
// // // The backend only knows the page numbers the admin added in the CMS.
// // // A 404 from the API means "this /blog?page=N does not exist".
// // async function getBlogListing(page) {
// //   try {
// //     const res = await fetch(
// //       `${API_BASE_URL}/cms-blog/listing?page=${encodeURIComponent(page)}`,
// //       { next: { revalidate: 60 } }
// //     );
// //     if (res.status === 404) return { notFound: true };
// //     if (!res.ok) {
// //       console.error("Blog listing API failed:", res.status, await res.text().catch(() => ""));
// //       return { error: true };
// //     }
// //     const data = await res.json();
// //     return {
// //       page: Number(data?.page) || 1,
// //       pages: Array.isArray(data?.pages) ? data.pages.map(Number).filter(Boolean) : [],
// //       posts: Array.isArray(data?.posts) ? data.posts : [],
// //       categories: Array.isArray(data?.categories) ? data.categories : [],
// //     };
// //   } catch (err) {
// //     console.error("Blogs Fetch Error:", err);
// //     return { error: true };
// //   }
// // }

// // async function getHeadingDescriptionData() {
// //   try {
// //     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
// //       next: { revalidate: 60 },
// //     });

// //     if (!res.ok) return null;

// //     const record = await res.json();
// //     const data = Array.isArray(record) ? record[0] : record;
// //     return data?.json_content?.sections?.blogs || null;
// //   } catch (err) {
// //     console.error("Heading/Description Fetch Error:", err);
// //     return null;
// //   }
// // }

// // // --- MAIN SERVER COMPONENT ---
// // // JS-01: the Featured Post card sits inside one <Link>, so its excerpt must be plain text.
// // // The CMS description is HTML and can contain its own <a> links; a link inside a link is invalid HTML
// // // and caused React hydration error #418. Strip the tags, decode entities, and cut to ~160 characters.
// // function toPlainText(html, maxLength = 160) {
// //   const text = String(html || "")
// //     .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
// //     .replace(/<\/?(a|b|i|u|em|strong|span|small|mark|sup|sub)(\s[^>]*)?>/gi, "")
// //     .replace(/<[^>]*>/g, " ")
// //     .replace(/&nbsp;/gi, " ")
// //     .replace(/&amp;/gi, "&")
// //     .replace(/&lt;/gi, "<")
// //     .replace(/&gt;/gi, ">")
// //     .replace(/&quot;/gi, '"')
// //     .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
// //     .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
// //     .replace(/\s+/g, " ")
// //     .trim();
// //   if (text.length <= maxLength) return text;
// //   const cut = text.slice(0, maxLength);
// //   const lastSpace = cut.lastIndexOf(" ");
// //   return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
// // }

// // export default async function Blog({ searchParams }) {
// //   const rawPage = Array.isArray(searchParams?.page) ? searchParams.page[0] : searchParams?.page;
// //   const pageParam = rawPage === undefined ? "1" : String(rawPage);

// //   // SEO, blogs and heading data are independent: fetch them together.
// //   const [seo, listing, headingData] = await Promise.all([
// //     getSeoData(),
// //     getBlogListing(pageParam),
// //     getHeadingDescriptionData(),
// //   ]);

// //   // Pages that were not added in the CMS (e.g. ?page=99, ?page=abc) are 404.
// //   if (listing.notFound) notFound();

// //   const page = String(listing.page || Number(pageParam) || 1);
// //   const configuredPages = [...(listing.pages || [])].sort((x, y) => x - y);
// //   const currentPageNumber = Number(page);
// //   const prevPage = [...configuredPages].reverse().find((n) => n < currentPageNumber);
// //   const nextPage = configuredPages.find((n) => n > currentPageNumber);
// //   const pageHref = (n) => (n === 1 ? "/blog" : `/blog?page=${n}`);

// //   // Filter out draft/inactive blogs
// //   const allBlogs = (listing.posts || []).filter(blog => {
// //     if (blog.status === undefined || blog.status === null) return true;
// //     const status = String(blog.status).toLowerCase().trim();
// //     return status !== "draft" && status !== "inactive" && status !== "0";
// //   });

// //   // Tabs: every category that has a published post (not only this page's posts).
// //   const visibleCategories = (Array.isArray(listing.categories) ? listing.categories : []).filter((category) => category?.slug);

// //   // Featured blog logic (only show featured post on page 1)
// //   const isPageOne = page === "1";
// //   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
// //   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// // const HeadingTag = headingData?.headingTag || "h1";
// // const headingText = headingData?.headingText || "Latest News & Updates";
// // const headingStyle = {
// //   textShadow: buildTextShadow(
// //     headingData?.headingShadowEnabled,
// //     headingData?.headingShadowIntensity
// //   ),
// //   ...(headingData?.headingColor && { color: headingData.headingColor }),
// // };

// // const descriptionText =
// //   headingData?.descriptionText ||
// //   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// // const descriptionStyle = {
// //   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
// //   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
// //   textShadow: buildTextShadow(
// //     headingData?.descriptionShadowEnabled,
// //     headingData?.descriptionShadowIntensity
// //   ),
// // };

// // const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// // const badgeStyle = {
// //   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
// //   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
// //   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// // };

// // const bannerImage = headingData?.bannerImage || "";
// // // The banner <img> below covers the whole section, so the section no longer also loads
// // // the same file as a CSS background (that was a second full-size download).
// // const bannerStyle = bannerImage
// //   ? {
// //       aspectRatio: "1900 / 441",
// //       padding: 0,
// //       position: "relative",
// //     }
// //   : {};

// //   return (
// //     <MainLayout>
// //       <JsonLd data={seo?.custom_schema} />
// //       {/* --- INJECT PREMIUM MODERN STYLES --- */}
// //       <style dangerouslySetInnerHTML={{__html: `
// //         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
// //         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
// //         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
// //         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
// //         .blog-hero-section {
// //           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
// //           padding: 5rem 0 3rem;
// //           border-bottom: 1px solid #e2e8f0;
// //           text-align: center;
// //         }

// //         .featured-blog-card {
// //           background: #ffffff;
// //           border-radius: 24px;
// //           overflow: hidden;
// //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// //           border: 1px solid rgba(0,0,0,0.02);
// //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// //         }
// //         .featured-blog-card:hover {
// //           transform: translateY(-5px);
// //           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
// //         }

// //         .modern-blog-card {
// //           background: #ffffff;
// //           border-radius: 16px;
// //           overflow: hidden;
// //           border: 1px solid #f1f5f9;
// //           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
// //           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// //           height: 100%;
// //           display: flex;
// //           flex-direction: column;
// //         }
// //         .modern-blog-card:hover {
// //           transform: translateY(-8px);
// //           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
// //           border-color: #e2e8f0;
// //         }

// //         .card-img-wrapper {
// //           position: relative;
// //           width: 100%;
// //           aspect-ratio: 22/12;
// //           overflow: hidden;
// //         }
// //         .card-img-wrapper img {
// //           transition: transform 0.6s ease;
// //         }
// //         .modern-blog-card:hover .card-img-wrapper img,
// //         .featured-blog-card:hover .card-img-wrapper img {
// //           transform: scale(1.02);
// //         }

// //         .line-clamp-2 {
// //           display: -webkit-box;
// //           -webkit-line-clamp: 2;
// //           -webkit-box-orient: vertical;
// //           overflow: hidden;
// //         }
// //         .line-clamp-3 {
// //           display: -webkit-box;
// //           -webkit-line-clamp: 3;
// //           -webkit-box-orient: vertical;
// //           overflow: hidden;
// //         }

// //         .read-article-btn {
// //           color: var(--hc-dark);
// //           font-weight: 700;
// //           text-decoration: none;
// //           font-family: var(--dynamic-paragraph-font);
// //           font-size: 14px;
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 6px;
// //           transition: color 0.3s ease;
// //         }
// //         .read-article-btn svg {
// //           transition: transform 0.3s ease;
// //         }
// //         .modern-blog-card:hover .read-article-btn,
// //         .featured-blog-card:hover .read-article-btn {
// //           color: var(--hc-primary);
// //         }
// //         .modern-blog-card:hover .read-article-btn svg,
// //         .featured-blog-card:hover .read-article-btn svg {
// //           transform: translateX(5px);
// //         }

// //         .meta-text {
// //           font-size: 13px;
// //           color: #64748b;
// //           font-family: var(--dynamic-paragraph-font);
// //         }
// //       `}} />

// //       <main className="bg-light pb-5">
        
// //         {/* --- HERO SECTION --- */}
// //         <section
// //   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
// //   style={bannerStyle}
// // >
// //     {bannerImage && (
// //     <MediaImg
// //       src={bannerImage}
// //       srcSet={optimizedSrcSet(bannerImage)}
// //       sizes="100vw"
// //       alt={headingData?.bannerAlt}
// //       fallbackAlt={headingText}
// //        width={1900}
// //       height={441}
// //       loading="eager"
// //       fetchPriority="high"
// //       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
// //     />
// //   )}
// //     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
// //     <span
// //       id="blog-hero-badge"
// //       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
// //       style={badgeStyle}
// //     >
// //       {badgeText}
// //     </span>
// //     <HeadingTag
// //       id="blog-hero-heading"
// //       className="font-outfit fw-bold text-dark mb-3"
// //       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
// //     >
// //       {headingText}
// //     </HeadingTag>
// //     <p
// //       id="blog-hero-description"
// //       className="font-poppins text-muted mx-auto fs-5"
// //       style={{ maxWidth: '600px', ...descriptionStyle }}
// //     >
// //       {descriptionText}
// //     </p>
// //     <style>{`
// //       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
// //       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
// //       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
// //       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
// //       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
// //       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
// //             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
// //       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// //     `}</style>
// //   </div>
// // </section>

// //         <nav className="container pt-4" aria-label="Blog categories">
// //           <div className="d-flex flex-wrap justify-content-center gap-2">
// //             <Link
// //               href="/blog"
// //               className="btn btn-sm rounded-pill px-4"
// //               aria-current="page"
// //               style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
// //             >
// //               All
// //             </Link>
// //             {visibleCategories.map((category) => (
// //               <Link
// //                 key={category.id || category.slug}
// //                 href={`/blog/category/${encodeURIComponent(category.slug)}`}
// //                 className="btn btn-sm btn-outline-dark rounded-pill px-4"
// //               >
// //                 {category.name}
// //               </Link>
// //             ))}
// //           </div>
// //         </nav>

// //         <div className="container py-5">
// //           {allBlogs.length === 0 ? (
// //             <div className="text-center py-5">
// //               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
// //               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
// //             </div>
// //           ) : (
// //             <>
// //               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
// //               {featuredBlog && (
// //                 <div className="row mb-5 pb-4">
// //                   <div className="col-12">
// //                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
// //                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
// //                       <div className="featured-blog-card row g-0 align-items-center">
// //                         <div className="col-lg-7">
// //                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
// //                                                         <Image 
// //                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
// //                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
// //                               width={1000}
// //                               height={600}
// //                               sizes="(max-width: 992px) 100vw, 60vw"
// //                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// //                               priority
// //                             />
// //                           </div>
// //                         </div>
// //                         <div className="col-lg-5 p-4 p-lg-5">
// //                           <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
// //                             <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
// //                               Featured Post
// //                             </span>
// //                             {(featuredBlog.category?.name || featuredBlog.category_name) && (
// //                               <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
// //                                 {featuredBlog.category?.name || featuredBlog.category_name}
// //                               </span>
// //                             )}
// //                           </div>
// //                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
// //                             {featuredBlog.title}
// //                           </h2>
                          
// //                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
// //                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
// //                             <span>•</span>
// //                             <span className="d-flex align-items-center gap-1">
// //                               <FaCalendarAlt size={14}/> 
// //                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
// //                             </span>
// //                           </div>

// //                           <p className="text-muted font-poppins line-clamp-3 mb-4 fs-6">
// //                             {toPlainText(featuredBlog.description)}
// //                           </p>
                          
// //                           <span className="read-article-btn">
// //                             Read Full Article <FaArrowRight />
// //                           </span>
// //                         </div>
// //                       </div>
// //                     </Link>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* --- REGULAR BLOGS GRID --- */}
// //               {regularBlogs.length > 0 && (
// //                 <>
// //                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
// //                   <div className="row g-4">
// //                     {regularBlogs.map((blog, index) => (
// //                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
// //                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
// //                         <Link href={getBlogHref(blog)} className="text-decoration-none">
// //                           <div className="modern-blog-card">
// //                             <div className="card-img-wrapper">


// //                                                             <Image 
// //                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
// //                                 alt={blog.image_alt || blog.title || defaultAltText}
// //                                 width={1100}
// //                                 height={600}
// //                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// //                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// //                               />
// //                             </div>
// //                             <div className="p-4 d-flex flex-column flex-grow-1">
// //                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
// //                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
// //                                   {blog.category?.name || blog.category_name || "Design"}
// //                                 </span>
// //                                 <span>
// //                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
// //                                 </span>
// //                               </div>
                              
// //                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
// //                                 {blog.title}
// //                               </h4>
                              
// //                               <div className="mt-auto pt-3 border-top">
// //                                 <span className="read-article-btn">
// //                                   Continue Reading <FaArrowRight />
// //                                 </span>
// //                               </div>
// //                             </div>
// //                           </div>
// //                         </Link>
// //                       </div>
// //                     ))}
// //                   </div>
                  
// //                 </>
// //               )}
// //                   {/* Pagination: only pages added in the CMS are linked */}
// //                   {configuredPages.length > 1 && (
// //                     <nav className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5" aria-label="Blog pages">
// //                       {prevPage && (
// //                         <Link href={pageHref(prevPage)} rel="prev" className="btn btn-outline-dark rounded-pill px-4">Previous Page</Link>
// //                       )}
// //                       {configuredPages.map((n) => (
// //                         <Link
// //                           key={n}
// //                           href={pageHref(n)}
// //                           className={`btn rounded-circle ${n === currentPageNumber ? "btn-dark" : "btn-outline-dark"}`}
// //                           aria-current={n === currentPageNumber ? "page" : undefined}
// //                           aria-label={`Page ${n}`}
// //                         >
// //                           {n}
// //                         </Link>
// //                       ))}
// //                       {nextPage && (
// //                         <Link href={pageHref(nextPage)} rel="next" className="btn btn-dark rounded-pill px-4">Next Page</Link>
// //                       )}
// //                     </nav>
// //                   )}
// //             </>
// //           )}
// //         </div>

// //       </main>
// //       <hr className="m-0" />
// //     </MainLayout>
// //   );
// // }



// import { format } from "date-fns"; 
// import MainLayout from "../layouts/MainLayout";
// import Image from "next/image";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { defaultAltText, getBlogHref } from "@/utils/helper";
// import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
// import { buildTextShadow } from "@/utils/textShadow";
// import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// import { MediaImg } from "../components/MediaImage";
// import JsonLd from "../components/JsonLd";
// import { optimizedSrcSet } from "@/utils/optimizedImage";

// export const revalidate = 60; 

// const API_BASE_URL = (
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL
// ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// const getBaseUrl = () => API_BASE_URL;

// async function getSeoData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(
//       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
//       { next: { revalidate: 60 } }
//     );
//     if (!res.ok) return null;
//     return await res.json();
//   } catch (err) {
//     console.error("SEO Fetch Error:", err);
//     return null;
//   }
// }

// export async function generateMetadata() {
//   const seo = await getSeoData();

//   const title =
//     seo?.meta_title || "Latest News And Updates | High Creation Interior";
//   const description =
//     seo?.meta_description ||
//     "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

//     const ogTitle = seo?.og_title || title;
// const ogDescription = seo?.og_description || description;

//   const canonical = getCanonicalUrl({
//     canonicalUrl: seo?.canonical_url,
//     fallbackPath: "/blog",
//   });
//   const { index, follow } = seo
//     ? getRobotsDirectives(seo)
//     : { index: true, follow: true };

//   return {
//     title,
//     description,
//     ...(seo?.keywords && { keywords: seo.keywords }),
//     alternates: { canonical },
//     robots: { index, follow },
//         openGraph: {
//       title: ogTitle,
//       description: ogDescription,
//       url: canonical,
//       type: "website",
//       images: seo?.og_image
//         ? [{ url: seo.og_image, width: 1200, height: 630 }]
//         : [{ url: "/images/new_hc_logo.png" }],
//     },
//   };
// }

// // --- HELPER: Fetch one CMS-configured listing page ---
// // The backend only knows the page numbers the admin added in the CMS.
// // A 404 from the API means "this /blog?page=N does not exist".
// async function getBlogListing(page) {
//   try {
//     const res = await fetch(
//       `${API_BASE_URL}/cms-blog/listing?page=${encodeURIComponent(page)}`,
//       { next: { revalidate: 60 } }
//     );
//     if (res.status === 404) return { notFound: true };
//     if (!res.ok) {
//       console.error("Blog listing API failed:", res.status, await res.text().catch(() => ""));
//       return { error: true };
//     }
//     const data = await res.json();
//     return {
//       page: Number(data?.page) || 1,
//       pages: Array.isArray(data?.pages) ? data.pages.map(Number).filter(Boolean) : [],
//       posts: Array.isArray(data?.posts) ? data.posts : [],
//       categories: Array.isArray(data?.categories) ? data.categories : [],
//     };
//   } catch (err) {
//     console.error("Blogs Fetch Error:", err);
//     return { error: true };
//   }
// }

// async function getHeadingDescriptionData() {
//   try {
//     const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
//       next: { revalidate: 60 },
//     });

//     if (!res.ok) return null;

//     const record = await res.json();
//     const data = Array.isArray(record) ? record[0] : record;
//     return data?.json_content?.sections?.blogs || null;
//   } catch (err) {
//     console.error("Heading/Description Fetch Error:", err);
//     return null;
//   }
// }

// // --- MAIN SERVER COMPONENT ---
// // JS-01: the Featured Post card sits inside one <Link>, so its excerpt must be plain text.
// // The CMS description is HTML and can contain its own <a> links; a link inside a link is invalid HTML
// // and caused React hydration error #418. Strip the tags, decode entities, and cut to ~160 characters.
// function toPlainText(html, maxLength = 160) {
//   const text = String(html || "")
//     .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
//     .replace(/<\/?(a|b|i|u|em|strong|span|small|mark|sup|sub)(\s[^>]*)?>/gi, "")
//     .replace(/<[^>]*>/g, " ")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
//     .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
//     .replace(/\s+/g, " ")
//     .trim();
//   if (text.length <= maxLength) return text;
//   const cut = text.slice(0, maxLength);
//   const lastSpace = cut.lastIndexOf(" ");
//   return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
// }

// export async function BlogListing({ searchParams }) {
//   const rawPage = Array.isArray(searchParams?.page) ? searchParams.page[0] : searchParams?.page;
//   const pageParam = rawPage === undefined ? "1" : String(rawPage);

//   // SEO, blogs and heading data are independent: fetch them together.
//   const [seo, listing, headingData] = await Promise.all([
//     getSeoData(),
//     getBlogListing(pageParam),
//     getHeadingDescriptionData(),
//   ]);

//   // Pages that were not added in the CMS (e.g. ?page=99, ?page=abc) are 404.
//   if (listing.notFound) notFound();

//   const page = String(listing.page || Number(pageParam) || 1);
//   const configuredPages = [...(listing.pages || [])].sort((x, y) => x - y);
//   const currentPageNumber = Number(page);
//   const prevPage = [...configuredPages].reverse().find((n) => n < currentPageNumber);
//   const nextPage = configuredPages.find((n) => n > currentPageNumber);
//   const pageHref = (n) => (n === 1 ? "/blog" : `/blog?page=${n}`);

//   // Filter out draft/inactive blogs
//   const allBlogs = (listing.posts || []).filter(blog => {
//     if (blog.status === undefined || blog.status === null) return true;
//     const status = String(blog.status).toLowerCase().trim();
//     return status !== "draft" && status !== "inactive" && status !== "0";
//   });

//   // Tabs: every category that has a published post (not only this page's posts).
//   const visibleCategories = (Array.isArray(listing.categories) ? listing.categories : []).filter((category) => category?.slug);

//   // Featured blog logic (only show featured post on page 1)
//   const isPageOne = page === "1";
//   const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
//   const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

// const HeadingTag = headingData?.headingTag || "h1";
// const headingText = headingData?.headingText || "Latest News & Updates";
// const headingStyle = {
//   textShadow: buildTextShadow(
//     headingData?.headingShadowEnabled,
//     headingData?.headingShadowIntensity
//   ),
//   ...(headingData?.headingColor && { color: headingData.headingColor }),
// };

// const descriptionText =
//   headingData?.descriptionText ||
//   "Explore our curated library of interior design trends, expert advice, and home styling tips.";
// const descriptionStyle = {
//   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
//   ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
//   textShadow: buildTextShadow(
//     headingData?.descriptionShadowEnabled,
//     headingData?.descriptionShadowIntensity
//   ),
// };

// const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
// const badgeStyle = {
//   ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
//   ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
//   ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
// };

// const bannerImage = headingData?.bannerImage || "";
// // The banner <img> below covers the whole section, so the section no longer also loads
// // the same file as a CSS background (that was a second full-size download).
// const bannerStyle = bannerImage
//   ? {
//       aspectRatio: "1900 / 441",
//       padding: 0,
//       position: "relative",
//     }
//   : {};

//   return (
//     <MainLayout>
//       <JsonLd data={seo?.custom_schema} />
//       {/* --- INJECT PREMIUM MODERN STYLES --- */}
//       <style dangerouslySetInnerHTML={{__html: `
//         :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
//         .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
//         .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
//         .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
//         .blog-hero-section {
//           background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
//           padding: 5rem 0 3rem;
//           border-bottom: 1px solid #e2e8f0;
//           text-align: center;
//         }

//         .featured-blog-card {
//           background: #ffffff;
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
//           border: 1px solid rgba(0,0,0,0.02);
//           transition: transform 0.3s ease, box-shadow 0.3s ease;
//         }
//         .featured-blog-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 25px 50px rgba(0,0,0,0.1);
//         }

//         .modern-blog-card {
//           background: #ffffff;
//           border-radius: 16px;
//           overflow: hidden;
//           border: 1px solid #f1f5f9;
//           box-shadow: 0 4px 15px rgba(0,0,0,0.03);
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           height: 100%;
//           display: flex;
//           flex-direction: column;
//         }
//         .modern-blog-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 15px 30px rgba(0,0,0,0.08);
//           border-color: #e2e8f0;
//         }

//         .card-img-wrapper {
//           position: relative;
//           width: 100%;
//           aspect-ratio: 22/12;
//           overflow: hidden;
//         }
//         .card-img-wrapper img {
//           transition: transform 0.6s ease;
//         }
//         .modern-blog-card:hover .card-img-wrapper img,
//         .featured-blog-card:hover .card-img-wrapper img {
//           transform: scale(1.02);
//         }

//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//         .line-clamp-3 {
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .read-article-btn {
//           color: var(--hc-dark);
//           font-weight: 700;
//           text-decoration: none;
//           font-family: var(--dynamic-paragraph-font);
//           font-size: 14px;
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           transition: color 0.3s ease;
//         }
//         .read-article-btn svg {
//           transition: transform 0.3s ease;
//         }
//         .modern-blog-card:hover .read-article-btn,
//         .featured-blog-card:hover .read-article-btn {
//           color: var(--hc-primary);
//         }
//         .modern-blog-card:hover .read-article-btn svg,
//         .featured-blog-card:hover .read-article-btn svg {
//           transform: translateX(5px);
//         }

//         .meta-text {
//           font-size: 13px;
//           color: #64748b;
//           font-family: var(--dynamic-paragraph-font);
//         }
//       `}} />

//       <main className="bg-light pb-5">
        
//         {/* --- HERO SECTION --- */}
//         <section
//   className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
//   style={bannerStyle}
// >
//     {bannerImage && (
//     <MediaImg
//       src={bannerImage}
//       srcSet={optimizedSrcSet(bannerImage)}
//       sizes="100vw"
//       alt={headingData?.bannerAlt}
//       fallbackAlt={headingText}
//        width={1900}
//       height={441}
//       loading="eager"
//       fetchPriority="high"
//       style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
//     />
//   )}
//     <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
//     <span
//       id="blog-hero-badge"
//       className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
//       style={badgeStyle}
//     >
//       {badgeText}
//     </span>
//     <HeadingTag
//       id="blog-hero-heading"
//       className="font-outfit fw-bold text-dark mb-3"
//       style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
//     >
//       {headingText}
//     </HeadingTag>
//     <p
//       id="blog-hero-description"
//       className="font-poppins text-muted mx-auto fs-5"
//       style={{ maxWidth: '600px', ...descriptionStyle }}
//     >
//       {descriptionText}
//     </p>
//     <style>{`
//       ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
//       ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
//       ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
//       ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
//       ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
//       ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
//             #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
//       #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
//     `}</style>
//   </div>
// </section>

//         <nav className="container pt-4" aria-label="Blog categories">
//           <div className="d-flex flex-wrap justify-content-center gap-2">
//             <Link
//               href="/blog"
//               className="btn btn-sm rounded-pill px-4"
//               aria-current="page"
//               style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
//             >
//               All
//             </Link>
//             {visibleCategories.map((category) => (
//               <Link
//                 key={category.id || category.slug}
//                 href={`/blog/category/${encodeURIComponent(category.slug)}`}
//                 className="btn btn-sm btn-outline-dark rounded-pill px-4"
//               >
//                 {category.name}
//               </Link>
//             ))}
//           </div>
//         </nav>

//         <div className="container py-5">
//           {allBlogs.length === 0 ? (
//             <div className="text-center py-5">
//               <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
//               <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
//             </div>
//           ) : (
//             <>
//               {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
//               {featuredBlog && (
//                 <div className="row mb-5 pb-4">
//                   <div className="col-12">
//                     {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
//                     <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
//                       <div className="featured-blog-card row g-0 align-items-center">
//                         <div className="col-lg-7">
//                           <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
//                                                         <Image 
//                               src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
//                               alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
//                               width={1000}
//                               height={600}
//                               sizes="(max-width: 992px) 100vw, 60vw"
//                               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
//                               priority
//                             />
//                           </div>
//                         </div>
//                         <div className="col-lg-5 p-4 p-lg-5">
//                           <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
//                             <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
//                               Featured Post
//                             </span>
//                             {(featuredBlog.category?.name || featuredBlog.category_name) && (
//                               <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
//                                 {featuredBlog.category?.name || featuredBlog.category_name}
//                               </span>
//                             )}
//                           </div>
//                           <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
//                             {featuredBlog.title}
//                           </h2>
                          
//                           <div className="meta-text d-flex align-items-center gap-3 mb-4">
//                             <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
//                             <span>•</span>
//                             <span className="d-flex align-items-center gap-1">
//                               <FaCalendarAlt size={14}/> 
//                               {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
//                             </span>
//                           </div>

//                           <p className="text-muted font-poppins line-clamp-3 mb-4 fs-6">
//                             {featuredBlog.excerpt ?? toPlainText(featuredBlog.description)}
//                           </p>
                          
//                           <span className="read-article-btn">
//                             Read Full Article <FaArrowRight />
//                           </span>
//                         </div>
//                       </div>
//                     </Link>
//                   </div>
//                 </div>
//               )}

//               {/* --- REGULAR BLOGS GRID --- */}
//               {regularBlogs.length > 0 && (
//                 <>
//                   <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
//                   <div className="row g-4">
//                     {regularBlogs.map((blog, index) => (
//                       <div className="col-md-6 col-lg-4" key={blog.id || index}>
//                         {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
//                         <Link href={getBlogHref(blog)} className="text-decoration-none">
//                           <div className="modern-blog-card">
//                             <div className="card-img-wrapper">


//                                                             <Image 
//                                 src={blog.image || "/images/Blog/blo_img1.webp"} 
//                                 alt={blog.image_alt || blog.title || defaultAltText}
//                                 width={1100}
//                                 height={600}
//                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
//                               />
//                             </div>
//                             <div className="p-4 d-flex flex-column flex-grow-1">
//                               <div className="meta-text d-flex justify-content-between align-items-center mb-3">
//                                 <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
//                                   {blog.category?.name || blog.category_name || "Design"}
//                                 </span>
//                                 <span>
//                                   {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
//                                 </span>
//                               </div>
                              
//                               <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
//                                 {blog.title}
//                               </h4>
                              
//                               <div className="mt-auto pt-3 border-top">
//                                 <span className="read-article-btn">
//                                   Continue Reading <FaArrowRight />
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         </Link>
//                       </div>
//                     ))}
//                   </div>
                  
//                 </>
//               )}
//                   {/* Pagination: only pages added in the CMS are linked */}
//                   {configuredPages.length > 1 && (
//                     <nav className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5" aria-label="Blog pages">
//                       {prevPage && (
//                         <Link href={pageHref(prevPage)} rel="prev" className="btn btn-outline-dark rounded-pill px-4">Previous Page</Link>
//                       )}
//                       {configuredPages.map((n) => (
//                         <Link
//                           key={n}
//                           href={pageHref(n)}
//                           className={`btn rounded-circle ${n === currentPageNumber ? "btn-dark" : "btn-outline-dark"}`}
//                           aria-current={n === currentPageNumber ? "page" : undefined}
//                           aria-label={`Page ${n}`}
//                         >
//                           {n}
//                         </Link>
//                       ))}
//                       {nextPage && (
//                         <Link href={pageHref(nextPage)} rel="next" className="btn btn-dark rounded-pill px-4">Next Page</Link>
//                       )}
//                     </nav>
//                   )}
//             </>
//           )}
//         </div>

//       </main>
//       <hr className="m-0" />
//     </MainLayout>
//   );
// }

// // SPD-02: the page itself no longer reads searchParams (which forces dynamic rendering).
// // "?page=N" is served by ./pagination/[n] (also ISR); middleware.js rewrites internally, URLs are unchanged.
// export default async function Blog() {
//   return BlogListing({ searchParams: {} });
// }




import { SeoImage } from "@/app/components/SeoImg";
import { format } from "date-fns"; 
import MainLayout from "../layouts/MainLayout";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { defaultAltText, getBlogHref } from "@/utils/helper";
import { FaArrowRight, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { buildTextShadow } from "@/utils/textShadow";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { MediaImg } from "../components/MediaImage";
import JsonLd from "../components/JsonLd";
import { optimizedSrcSet } from "@/utils/optimizedImage";

export const revalidate = 60; 

const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

const getBaseUrl = () => API_BASE_URL;

async function getSeoData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(
      `${baseURL}/seo-tag/route?path=${encodeURIComponent("/blog")}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("SEO Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();

  const title =
    seo?.meta_title || "Latest News And Updates | High Creation Interior";
  const description =
    seo?.meta_description ||
    "Latest News & Updates From High Creation Interior In Noida. Discover premium interior design blogs and insights.";

    const ogTitle = seo?.og_title || title;
const ogDescription = seo?.og_description || description;

  const canonical = getCanonicalUrl({
    canonicalUrl: seo?.canonical_url,
    fallbackPath: "/blog",
  });
  const { index, follow } = seo
    ? getRobotsDirectives(seo)
    : { index: true, follow: true };

  return {
    title,
    description,
    ...(seo?.keywords && { keywords: seo.keywords }),
    alternates: { canonical },
    robots: { index, follow },
        openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      type: "website",
      images: seo?.og_image
        ? [{ url: seo.og_image, width: 1200, height: 630 }]
        : [{ url: "/images/new_hc_logo.png" }],
    },
  };
}

// --- HELPER: Fetch one CMS-configured listing page ---
// The backend only knows the page numbers the admin added in the CMS.
// A 404 from the API means "this /blog?page=N does not exist".
async function getBlogListing(page) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/cms-blog/listing?page=${encodeURIComponent(page)}`,
      { next: { revalidate: 60 } }
    );
    if (res.status === 404) return { notFound: true };
    if (!res.ok) {
      console.error("Blog listing API failed:", res.status, await res.text().catch(() => ""));
      return { error: true };
    }
    const data = await res.json();
    return {
      page: Number(data?.page) || 1,
      pages: Array.isArray(data?.pages) ? data.pages.map(Number).filter(Boolean) : [],
      posts: Array.isArray(data?.posts) ? data.posts : [],
      categories: Array.isArray(data?.categories) ? data.categories : [],
    };
  } catch (err) {
    console.error("Blogs Fetch Error:", err);
    return { error: true };
  }
}

async function getHeadingDescriptionData() {
  try {
    const res = await fetch(`${API_BASE_URL}/cms-content/manage_heading_description`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;

    const record = await res.json();
    const data = Array.isArray(record) ? record[0] : record;
    return data?.json_content?.sections?.blogs || null;
  } catch (err) {
    console.error("Heading/Description Fetch Error:", err);
    return null;
  }
}

// --- MAIN SERVER COMPONENT ---
// JS-01: the Featured Post card sits inside one <Link>, so its excerpt must be plain text.
// The CMS description is HTML and can contain its own <a> links; a link inside a link is invalid HTML
// and caused React hydration error #418. Strip the tags, decode entities, and cut to ~160 characters.
function toPlainText(html, maxLength = 160) {
  const text = String(html || "")
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(a|b|i|u|em|strong|span|small|mark|sup|sub)(\s[^>]*)?>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export async function BlogListing({ searchParams }) {
  const rawPage = Array.isArray(searchParams?.page) ? searchParams.page[0] : searchParams?.page;
  const pageParam = rawPage === undefined ? "1" : String(rawPage);

  // SEO, blogs and heading data are independent: fetch them together.
  const [seo, listing, headingData] = await Promise.all([
    getSeoData(),
    getBlogListing(pageParam),
    getHeadingDescriptionData(),
  ]);

  // Pages that were not added in the CMS (e.g. ?page=99, ?page=abc) are 404.
  if (listing.notFound) notFound();

  const page = String(listing.page || Number(pageParam) || 1);
  const configuredPages = [...(listing.pages || [])].sort((x, y) => x - y);
  const currentPageNumber = Number(page);
  const prevPage = [...configuredPages].reverse().find((n) => n < currentPageNumber);
  const nextPage = configuredPages.find((n) => n > currentPageNumber);
  const pageHref = (n) => (n === 1 ? "/blog" : `/blog?page=${n}`);

  // Filter out draft/inactive blogs
  const allBlogs = (listing.posts || []).filter(blog => {
    if (blog.status === undefined || blog.status === null) return true;
    const status = String(blog.status).toLowerCase().trim();
    return status !== "draft" && status !== "inactive" && status !== "0";
  });

  // Tabs: every category that has a published post (not only this page's posts).
  const visibleCategories = (Array.isArray(listing.categories) ? listing.categories : []).filter((category) => category?.slug);

  // Featured blog logic (only show featured post on page 1)
  const isPageOne = page === "1";
  const featuredBlog = (isPageOne && allBlogs.length > 0) ? allBlogs[0] : null;
  const regularBlogs = featuredBlog ? allBlogs.slice(1) : allBlogs;

const HeadingTag = headingData?.headingTag || "h1";
const headingText = headingData?.headingText || "Latest News & Updates";
const headingStyle = {
  textShadow: buildTextShadow(
    headingData?.headingShadowEnabled,
    headingData?.headingShadowIntensity
  ),
  ...(headingData?.headingColor && { color: headingData.headingColor }),
};

const descriptionText =
  headingData?.descriptionText ||
  "Explore our curated library of interior design trends, expert advice, and home styling tips.";
const descriptionStyle = {
  ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
  ...(headingData?.descriptionFontSize && { fontSize: `${headingData.descriptionFontSize}px` }),
  textShadow: buildTextShadow(
    headingData?.descriptionShadowEnabled,
    headingData?.descriptionShadowIntensity
  ),
};

const badgeText = headingData?.badgeText || (isPageOne ? "Design Insights" : `Page ${page}`);
const badgeStyle = {
  ...(headingData?.badgeTextColor && { color: headingData.badgeTextColor }),
  ...(headingData?.badgeBgColor && { backgroundColor: headingData.badgeBgColor }),
  ...(headingData?.badgeFontSize && { fontSize: `${headingData.badgeFontSize}px` }),
};

const bannerImage = headingData?.bannerImage || "";
// The banner <img> below covers the whole section, so the section no longer also loads
// the same file as a CSS background (that was a second full-size download).
const bannerStyle = bannerImage
  ? {
      aspectRatio: "1900 / 441",
      padding: 0,
      position: "relative",
    }
  : {};

  return (
    <MainLayout>
      <JsonLd data={seo?.custom_schema} />
      {/* --- INJECT PREMIUM MODERN STYLES --- */}
      <style dangerouslySetInnerHTML={{__html: `
        :root { --hc-primary: #ff914d; --hc-dark: #0f172a; }
        .font-outfit { font-family: var(--dynamic-heading-font), sans-serif; }
        .font-poppins { font-family: var(--dynamic-paragraph-font), sans-serif; }
        .text-gradient { background: linear-gradient(135deg, #c2500a 0%, #bf3a0a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .blog-hero-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          padding: 5rem 0 3rem;
          border-bottom: 1px solid #e2e8f0;
          text-align: center;
        }

        .featured-blog-card {
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.06);
          border: 1px solid rgba(0,0,0,0.02);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .featured-blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0,0,0,0.1);
        }

        .modern-blog-card {
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #f1f5f9;
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .modern-blog-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.08);
          border-color: #e2e8f0;
        }

        .card-img-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 22/12;
          overflow: hidden;
        }
        .card-img-wrapper img {
          transition: transform 0.6s ease;
        }
        .modern-blog-card:hover .card-img-wrapper img,
        .featured-blog-card:hover .card-img-wrapper img {
          transform: scale(1.02);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .read-article-btn {
          color: var(--hc-dark);
          font-weight: 700;
          text-decoration: none;
          font-family: var(--dynamic-paragraph-font);
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.3s ease;
        }
        .read-article-btn svg {
          transition: transform 0.3s ease;
        }
        .modern-blog-card:hover .read-article-btn,
        .featured-blog-card:hover .read-article-btn {
          color: var(--hc-primary);
        }
        .modern-blog-card:hover .read-article-btn svg,
        .featured-blog-card:hover .read-article-btn svg {
          transform: translateX(5px);
        }

        .meta-text {
          font-size: 13px;
          color: #64748b;
          font-family: var(--dynamic-paragraph-font);
        }
      `}} />

      <main className="bg-light pb-5">
        
        {/* --- HERO SECTION --- */}
        <section
  className={bannerImage ? "blog-hero-section d-flex align-items-center justify-content-center hc-banner-nocopy" : "blog-hero-section hc-banner-nocopy"}
  style={bannerStyle}
>
    {bannerImage && (
    <MediaImg
      src={bannerImage}
      srcSet={optimizedSrcSet(bannerImage)}
      sizes="100vw"
      alt={headingData?.bannerAlt}
      fallbackAlt={headingText}
       width={1900}
      height={441}
      loading="eager"
      fetchPriority="high"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", zIndex: 0 }}
    />
  )}
    <div className={bannerImage ? "container py-5" : "container"} style={bannerImage ? { position: "relative", zIndex: 1 } : undefined}>
    <span
      id="blog-hero-badge"
      className="badge bg-dark px-3 py-2 rounded-pill mb-3 font-poppins text-uppercase tracking-wider"
      style={badgeStyle}
    >
      {badgeText}
    </span>
    <HeadingTag
      id="blog-hero-heading"
      className="font-outfit fw-bold text-dark mb-3"
      style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', ...headingStyle }}
    >
      {headingText}
    </HeadingTag>
    <p
      id="blog-hero-description"
      className="font-poppins text-muted mx-auto fs-5"
      style={{ maxWidth: '600px', ...descriptionStyle }}
    >
      {descriptionText}
    </p>
    <style>{`
      ${headingData?.headingColor ? `#blog-hero-heading { color: ${headingData.headingColor} !important; }` : ""}
      ${headingData?.descriptionColor ? `#blog-hero-description { color: ${headingData.descriptionColor} !important; }` : ""}
      ${headingData?.descriptionFontSize ? `#blog-hero-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
      ${headingData?.badgeTextColor ? `#blog-hero-badge { color: ${headingData.badgeTextColor} !important; }` : ""}
      ${headingData?.badgeBgColor ? `#blog-hero-badge { background-color: ${headingData.badgeBgColor} !important; }` : ""}
      ${headingData?.badgeFontSize ? `#blog-hero-badge { font-size: ${headingData.badgeFontSize}px !important; }` : ""}
            #blog-hero-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
      #blog-hero-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
    `}</style>
  </div>
</section>

        <nav className="container pt-4" aria-label="Blog categories">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link
              href="/blog"
              className="btn btn-sm rounded-pill px-4"
              aria-current="page"
              style={{ background: "#ff914d", borderColor: "#ff914d", color: "#fff" }}
            >
              All
            </Link>
            {visibleCategories.map((category) => (
              <Link
                key={category.id || category.slug}
                href={`/blog/category/${encodeURIComponent(category.slug)}`}
                className="btn btn-sm btn-outline-dark rounded-pill px-4"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </nav>

        <div className="container py-5">
          {allBlogs.length === 0 ? (
            <div className="text-center py-5">
              <h3 className="font-outfit text-muted">No blogs found on this page. Check back later!</h3>
              <Link href="/blog" className="btn btn-outline-dark mt-3 rounded-pill px-4">Return to First Page</Link>
            </div>
          ) : (
            <>
              {/* --- FEATURED BLOG POST (ONLY ON PAGE 1) --- */}
              {featuredBlog && (
                <div className="row mb-5 pb-4">
                  <div className="col-12">
                    {/* <Link href={`/${featuredBlog.seo_content?.slug || `blog-detail?id=${featuredBlog.id}`}`} className="text-decoration-none"> */}
                    <Link href={getBlogHref(featuredBlog)} className="text-decoration-none">
                      <div className="featured-blog-card row g-0 align-items-center">
                        <div className="col-lg-7">
                          <div className="card-img-wrapper" style={{ aspectRatio: '10/6' }}>
    
                                                        <SeoImage 
                              src={featuredBlog.image || "/images/Blog/blo_img1.webp"} 
                              alt={featuredBlog.image_alt || featuredBlog.title || defaultAltText}
                              width={1000}
                              height={600}
                              sizes="(max-width: 992px) 100vw, 60vw"
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                              priority
                            />
                          </div>
                        </div>
                        <div className="col-lg-5 p-4 p-lg-5">
                          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill font-poppins text-uppercase fw-bold">
                              Featured Post
                            </span>
                            {(featuredBlog.category?.name || featuredBlog.category_name) && (
                              <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
                                {featuredBlog.category?.name || featuredBlog.category_name}
                              </span>
                            )}
                          </div>
                          <h2 className="font-outfit fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', lineHeight: '1.2' }}>
                            {featuredBlog.title}
                          </h2>
                          
                          <div className="meta-text d-flex align-items-center gap-3 mb-4">
                            <span className="d-flex align-items-center gap-1"><FaUserCircle size={16}/> {featuredBlog.writer_name || "HC Team"}</span>
                            <span>•</span>
                            <span className="d-flex align-items-center gap-1">
                              <FaCalendarAlt size={14}/> 
                              {featuredBlog.published_on ? format(new Date(featuredBlog.published_on), "MMM dd, yyyy") : "Recent"}
                            </span>
                          </div>

                          <p className="text-muted font-poppins line-clamp-3 mb-4 fs-6">
                            {featuredBlog.excerpt ?? toPlainText(featuredBlog.description)}
                          </p>
                          
                          <span className="read-article-btn">
                            Read Full Article <FaArrowRight />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}

              {/* --- REGULAR BLOGS GRID --- */}
              {regularBlogs.length > 0 && (
                <>
                  <h3 className="font-outfit fw-bold text-dark mb-4 h2">More Articles</h3>
                  <div className="row g-4">
                    {regularBlogs.map((blog, index) => (
                      <div className="col-md-6 col-lg-4" key={blog.id || index}>
                        {/* <Link href={`/${blog.seo_content?.slug || `blog-detail?id=${blog.id}`}`} className="text-decoration-none"> */}
                        <Link href={getBlogHref(blog)} className="text-decoration-none">
                          <div className="modern-blog-card">
                            <div className="card-img-wrapper">


                                                            <SeoImage 
                                src={blog.image || "/images/Blog/blo_img1.webp"} 
                                alt={blog.image_alt || blog.title || defaultAltText}
                                width={1100}
                                height={600}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            </div>
                            <div className="p-4 d-flex flex-column flex-grow-1">
                              <div className="meta-text d-flex justify-content-between align-items-center mb-3">
                                <span className="text-uppercase fw-bold text-gradient" style={{ fontSize: '11px', letterSpacing: '1px' }}>
                                  {blog.category?.name || blog.category_name || "Design"}
                                </span>
                                <span>
                                  {blog.published_on ? format(new Date(blog.published_on), "MMM dd, yyyy") : "Recent"}
                                </span>
                              </div>
                              
                              <h4 className="font-outfit fw-bold text-dark h5 mb-3 line-clamp-2" style={{ lineHeight: '1.4' }}>
                                {blog.title}
                              </h4>
                              
                              <div className="mt-auto pt-3 border-top">
                                <span className="read-article-btn">
                                  Continue Reading <FaArrowRight />
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                  
                </>
              )}
                  {/* Pagination: only pages added in the CMS are linked */}
                  {configuredPages.length > 1 && (
                    <nav className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5" aria-label="Blog pages">
                      {prevPage && (
                        <Link href={pageHref(prevPage)} rel="prev" className="btn btn-outline-dark rounded-pill px-4">Previous Page</Link>
                      )}
                      {configuredPages.map((n) => (
                        <Link
                          key={n}
                          href={pageHref(n)}
                          className={`btn rounded-circle ${n === currentPageNumber ? "btn-dark" : "btn-outline-dark"}`}
                          aria-current={n === currentPageNumber ? "page" : undefined}
                          aria-label={`Page ${n}`}
                        >
                          {n}
                        </Link>
                      ))}
                      {nextPage && (
                        <Link href={pageHref(nextPage)} rel="next" className="btn btn-dark rounded-pill px-4">Next Page</Link>
                      )}
                    </nav>
                  )}
            </>
          )}
        </div>

      </main>
      <hr className="m-0" />
    </MainLayout>
  );
}

// SPD-02: the page itself no longer reads searchParams (which forces dynamic rendering).
// "?page=N" is served by ./pagination/[n] (also ISR); middleware.js rewrites internally, URLs are unchanged.
export default async function Blog() {
  return BlogListing({ searchParams: {} });
}
