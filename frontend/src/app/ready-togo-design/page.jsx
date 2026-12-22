// import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";
// import MainLayout from "../layouts/MainLayout";
// import { defaultAltText } from "@/utils/helper";
// import Link from "next/link";
// import { FaArrowRight } from "react-icons/fa";
// import { buildTextShadow } from "@/utils/textShadow";
// import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// import { MediaBg, MediaImg } from "../components/MediaImage";
// import JsonLd from "../components/JsonLd";
// import { canOptimize, optimizedUrl, optimizedSrcSet } from "@/utils/optimizedImage";

// // --- CONFIGURATION ---
// export const revalidate = 60; // Regenerate page every 60 seconds

// // --- HELPER: Base URL Logic ---
// const getBaseUrl = () => {
//   return process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;
// };

// // CMS descriptions are saved as HTML (CKEditor). Cards expect plain text.
// const stripHtml = (html = "") =>
//   String(html ?? "")
//     .replace(/<br\s*\/?>/gi, " ")
//     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
//     .replace(/<[^>]*>/g, "")
//     .replace(/&nbsp;/g, " ")
//     .replace(/&lt;/g, "<")
//     .replace(/&gt;/g, ">")
//     .replace(/&quot;/g, '"')
//     .replace(/&#39;/g, "'")
//     .replace(/&amp;/g, "&")
//     .replace(/\s+/g, " ")
//     .trim();

// // The card images are full-size CMS uploads. Serve resized versions (PageSpeed measured
// // about 3.3 MB of savings on this page); the originals stay as the fallback src.
// const cardImgProps = (src) =>
//   canOptimize(src)
//     ? {
//         src: optimizedUrl(src, 828),
//         srcSet: optimizedSrcSet(src, [384, 640, 828, 1080]),
//         sizes: "(min-width: 768px) 50vw, 100vw",
//       }
//     : { src };

// // --- HELPER: Fetch Ready To Go Design Data ---
// async function getReadyToGoDesignData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(`${baseURL}/cms-parent-child/ready_to_go_design`, {
//       next: { revalidate: 60 },
//     });

//     if (!res.ok) {
//       console.error(`Failed to fetch ready-to-go design data: ${res.status}`);
//       return [];
//     }

//     return await res.json();
//   } catch (err) {
//     console.error("Ready To Go Design Data Fetch Error:", err);
//     return [];
//   }
// }

// // --- HELPER: Fetch SEO Data ---
// async function getSeoData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(
//       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/ready-togo-design")}`,
//       { next: { revalidate: 60 } }
//     );
//     if (!res.ok) return null;
//     return await res.json();
//   } catch (err) {
//     console.error("SEO Fetch Error:", err);
//     return null;
//   }
// }

// async function getHeadingDescriptionData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(`${baseURL}/cms-content/manage_heading_description`, {
//       next: { revalidate: 60 },
//     });

//     if (!res.ok) return null;

//     const record = await res.json();
//     const data = Array.isArray(record) ? record[0] : record;
//     return data?.json_content?.sections?.ready_to_go_design || null;
//   } catch (err) {
//     console.error("Heading/Description Fetch Error:", err);
//     return null;
//   }
// }

// export async function generateMetadata() {
//   const seo = await getSeoData();

//   const title =
//     seo?.meta_title || "Ready To Go Interior Design : High Creation Interior";
//   const description =
//     seo?.meta_description ||
//    "Explore our Ready-To-Go Interior Design solutions, offering stylish, pre-designed spaces that blend functionality and aesthetics for a hassle-free transformation.";

//    const ogTitle = seo?.og_title || title;
// const ogDescription = seo?.og_description || description;

//   const canonical = getCanonicalUrl({
//     canonicalUrl: seo?.canonical_url,
//     fallbackPath: "/ready-togo-design",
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
// // --- MAIN SERVER COMPONENT ---
// export default async function ReadyToGoDesign() {
//   // Independent requests run together instead of one after another.
//   const [seo, slugMap, exclusiveDesignData, headingData] = await Promise.all([
//     getSeoData(),
//     getGallerySlugMap("ready-togo-design"),
//     getReadyToGoDesignData(),
//     getHeadingDescriptionData(),
//   ]);

//   const HeadingTag = headingData?.headingTag || "h1";
// const headingText = headingData?.headingText || "Ready To Go Design";
// const headingStyle = {
//   textShadow: buildTextShadow(
//     headingData?.headingShadowEnabled,
//     headingData?.headingShadowIntensity
//   ),
//   fontFamily: "inherit",
//   ...(headingData?.headingColor && { color: headingData.headingColor }),
// };

// const descriptionText =
//   headingData?.descriptionText ||
//   "Why wait to create your dream space? Our ready-to-go interior design solutions deliver thoughtfully crafted interiors that combine stunning aesthetics with smart functionality. Designed for effortless living, every space is ready to elevate your home with style and comfort."
// const descriptionStyle = {
//   ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
//   textShadow: buildTextShadow(
//     headingData?.descriptionShadowEnabled,
//     headingData?.descriptionShadowIntensity
//   ),
// };

// const bannerImage = headingData?.bannerImage || "";


//     const headingBlock = (
//     <>
//       <HeadingTag id="ready-to-go-design-heading" className="wallpaperHeading" style={headingStyle}>
//         {headingText}
//       </HeadingTag>
//       <p id="ready-to-go-design-description" className="rtd-header-text fs-6 text-muted mx-auto" style={descriptionStyle}>
//         {descriptionText}
//       </p>
//       <style>{`
//   ${headingData?.headingColor ? `#ready-to-go-design-heading { color: ${headingData.headingColor} !important; }` : ""}
//   ${headingData?.descriptionColor ? `#ready-to-go-design-description { color: ${headingData.descriptionColor} !important; }` : ""}
//   ${headingData?.descriptionFontSize ? `#ready-to-go-design-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
//   #ready-to-go-design-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
//   #ready-to-go-design-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
// `}</style>
//     </>
//   );

//   return (
//     <MainLayout>
//       <JsonLd data={seo?.custom_schema} />
//       <style dangerouslySetInnerHTML={{__html: `
//         /* Premium Card Layout */
//         .premium-rtd-card {
//           background: #ffffff;
//           border-radius: 16px;
//           border: 1px solid #f1f5f9;
//           box-shadow: 0 4px 15px rgba(0,0,0,0.02);
//           overflow: hidden;
//           transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
//           display: flex;
//           flex-direction: column;
//         }

//         .premium-rtd-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.08);
//           border-color: #ff914d;
//         }

//         /* Image Zoom Effect */
//         .rtd-img-wrapper {
//           width: 100%;
//           height: 280px;
//           overflow: hidden;
//           position: relative;
//         }

//         .rtd-img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
//         }

//         .premium-rtd-card:hover .rtd-img {
//           transform: scale(1.08);
//         }

//         /* Content Area */
//         .rtd-content {
//           padding: 24px;
//           flex-grow: 1;
//           display: flex;
//           flex-direction: column;
//         }

//         /* Call to Action Button */
//         .rtd-btn {
//           margin-top: auto;
//           color: #c2500a;
//           display: inline-flex;
//           align-items: center;
//           transition: color 0.3s ease;
//         }

//         .rtd-arrow {
//           transition: transform 0.3s ease;
//         }

//         .premium-rtd-card:hover .rtd-arrow {
//           transform: translateX(6px);
//         }

//         /* Header Restructuring */
//         .rtd-header-text {
//           max-width: 800px;
//           margin: 0 auto;
//           line-height: 1.8;
//           color: #475569;
//         }
//       `}} />

//       <main className="bg-light pb-5">
        
//         {/* --- PREMIUM HEADER SECTION --- */}
//                 {bannerImage ? (
//                     <MediaBg src={bannerImage} alt={headingData?.bannerAlt} fallbackAlt={headingText}
//             className="py-5 border-bottom shadow-sm mb-5 d-flex align-items-center justify-content-center"
//             style={{ aspectRatio: "1900 / 441" }}
//             priority
//             optimizeImage
//           >
//             <div className="container text-center">{headingBlock}</div>
//           </MediaBg>
//         ) : (
//           <section className="py-5 bg-white border-bottom shadow-sm mb-5">
//             <div className="container text-center">{headingBlock}</div>
//           </section>
//         )}

//         {/* --- PREMIUM GRID SECTION --- */}
//         <section className="container">
//           <div className="row g-4 mx-0">
//             {exclusiveDesignData && exclusiveDesignData.length > 0 ? (
//               exclusiveDesignData.map((design, index) => (
//                 <div key={index} className="col-lg-6 col-md-6 col-12">
//                   <Link 
//                     href={pageGalleryHref("ready-togo-design", slugMap, design?.id)} 
//                     className="premium-rtd-card text-decoration-none h-100"
//                   >
                    
//                     {/* the first card is the LCP image, unless a banner sits above it */}
//                     <div className="rtd-img-wrapper">
//                       <MediaImg
//                         {...cardImgProps(design?.child_content?.image ?? "/images/Bhk/1bhk.png")}
//                         alt={design?.child_content?.image_alt}
//                         fallbackAlt={design?.child_content?.title ?? defaultAltText}
//                         width={1200}
//                         height={800}
//                         className="rtd-img"
//                         {...(!bannerImage && index === 0
//                           ? { loading: "eager", fetchPriority: "high" }
//                           : {})}
//                       />
//                     </div>
                    
//                     <div className="rtd-content">
//                       <h3 className="font-outfit fw-bold text-dark h4 mb-2">
//                         {design?.child_content?.title}
//                       </h3>
                      
//                       <p className="font-poppins text-muted small mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
//                         {stripHtml(design?.child_content?.description)}
//                       </p>
                      
//                       <div className="rtd-btn font-poppins fw-bold text-uppercase" style={{ fontSize: '13px', letterSpacing: '1px' }}>
//                         View Designs <FaArrowRight className="rtd-arrow ms-2" />
//                       </div>
//                     </div>

//                   </Link>
//                 </div>
//               ))
//             ) : (
//               <div className="col-12 text-center py-5">
//                 <p className="font-poppins text-muted">Loading exclusive designs...</p>
//               </div>
//             )}
//           </div>
//         </section>

//       </main>
//     </MainLayout>
//   );
// }




import { GalleryPageContent } from "../components/GalleryContent";
import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";
import MainLayout from "../layouts/MainLayout";
import { defaultAltText } from "@/utils/helper";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { buildTextShadow } from "@/utils/textShadow";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { MediaBg, MediaImg } from "../components/MediaImage";
import JsonLd from "../components/JsonLd";
import { canOptimize, optimizedUrl, optimizedSrcSet } from "@/utils/optimizedImage";

// --- CONFIGURATION ---
export const revalidate = 60; // Regenerate page every 60 seconds

// --- HELPER: Base URL Logic ---
const getBaseUrl = () => {
  return process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;
};

// CMS descriptions are saved as HTML (CKEditor). Cards expect plain text.
const stripHtml = (html = "") =>
  String(html ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

// The card images are full-size CMS uploads. Serve resized versions (PageSpeed measured
// about 3.3 MB of savings on this page); the originals stay as the fallback src.
const cardImgProps = (src) =>
  canOptimize(src)
    ? {
        src: optimizedUrl(src, 828),
        srcSet: optimizedSrcSet(src, [384, 640, 828, 1080]),
        sizes: "(min-width: 768px) 50vw, 100vw",
      }
    : { src };

// --- HELPER: Fetch Ready To Go Design Data ---
async function getReadyToGoDesignData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(`${baseURL}/cms-parent-child/ready_to_go_design`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`Failed to fetch ready-to-go design data: ${res.status}`);
      return [];
    }

    return await res.json();
  } catch (err) {
    console.error("Ready To Go Design Data Fetch Error:", err);
    return [];
  }
}

// --- HELPER: Fetch SEO Data ---
async function getSeoData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(
      `${baseURL}/seo-tag/route?path=${encodeURIComponent("/ready-togo-design")}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("SEO Fetch Error:", err);
    return null;
  }
}

async function getHeadingDescriptionData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(`${baseURL}/cms-content/manage_heading_description`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;

    const record = await res.json();
    const data = Array.isArray(record) ? record[0] : record;
    return data?.json_content?.sections?.ready_to_go_design || null;
  } catch (err) {
    console.error("Heading/Description Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();

  const title =
    seo?.meta_title || "Ready To Go Interior Design : High Creation Interior";
  const description =
    seo?.meta_description ||
   "Explore our Ready-To-Go Interior Design solutions, offering stylish, pre-designed spaces that blend functionality and aesthetics for a hassle-free transformation.";

   const ogTitle = seo?.og_title || title;
const ogDescription = seo?.og_description || description;

  const canonical = getCanonicalUrl({
    canonicalUrl: seo?.canonical_url,
    fallbackPath: "/ready-togo-design",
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
// --- MAIN SERVER COMPONENT ---
export default async function ReadyToGoDesign() {
  // Independent requests run together instead of one after another.
  const [seo, slugMap, exclusiveDesignData, headingData] = await Promise.all([
    getSeoData(),
    getGallerySlugMap("ready-togo-design"),
    getReadyToGoDesignData(),
    getHeadingDescriptionData(),
  ]);

  const HeadingTag = headingData?.headingTag || "h1";
const headingText = headingData?.headingText || "Ready To Go Design";
const headingStyle = {
  textShadow: buildTextShadow(
    headingData?.headingShadowEnabled,
    headingData?.headingShadowIntensity
  ),
  fontFamily: "inherit",
  ...(headingData?.headingColor && { color: headingData.headingColor }),
};

const descriptionText =
  headingData?.descriptionText ||
  "Why wait to create your dream space? Our ready-to-go interior design solutions deliver thoughtfully crafted interiors that combine stunning aesthetics with smart functionality. Designed for effortless living, every space is ready to elevate your home with style and comfort."
const descriptionStyle = {
  ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
  textShadow: buildTextShadow(
    headingData?.descriptionShadowEnabled,
    headingData?.descriptionShadowIntensity
  ),
};

const bannerImage = headingData?.bannerImage || "";


    const headingBlock = (
    <>
      <HeadingTag id="ready-to-go-design-heading" className="wallpaperHeading" style={headingStyle}>
        {headingText}
      </HeadingTag>
      <p id="ready-to-go-design-description" className="rtd-header-text fs-6 text-muted mx-auto" style={descriptionStyle}>
        {descriptionText}
      </p>
      <style>{`
  ${headingData?.headingColor ? `#ready-to-go-design-heading { color: ${headingData.headingColor} !important; }` : ""}
  ${headingData?.descriptionColor ? `#ready-to-go-design-description { color: ${headingData.descriptionColor} !important; }` : ""}
  ${headingData?.descriptionFontSize ? `#ready-to-go-design-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
  #ready-to-go-design-heading { text-shadow: ${buildTextShadow(headingData?.headingShadowEnabled, headingData?.headingShadowIntensity)} !important; }
  #ready-to-go-design-description { text-shadow: ${buildTextShadow(headingData?.descriptionShadowEnabled, headingData?.descriptionShadowIntensity)} !important; }
`}</style>
    </>
  );

  return (
    <MainLayout>
      <JsonLd data={seo?.custom_schema} />
      <style dangerouslySetInnerHTML={{__html: `
        /* Premium Card Layout */
        .premium-rtd-card {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
          display: flex;
          flex-direction: column;
        }

        .premium-rtd-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
          border-color: #ff914d;
        }

        /* Image Zoom Effect */
        .rtd-img-wrapper {
          width: 100%;
          height: 280px;
          overflow: hidden;
          position: relative;
        }

        .rtd-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .premium-rtd-card:hover .rtd-img {
          transform: scale(1.08);
        }

        /* Content Area */
        .rtd-content {
          padding: 24px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        /* Call to Action Button */
        .rtd-btn {
          margin-top: auto;
          color: #c2500a;
          display: inline-flex;
          align-items: center;
          transition: color 0.3s ease;
        }

        .rtd-arrow {
          transition: transform 0.3s ease;
        }

        .premium-rtd-card:hover .rtd-arrow {
          transform: translateX(6px);
        }

        /* Header Restructuring */
        .rtd-header-text {
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
          color: #475569;
        }
      `}} />

      <main className="bg-light pb-5">
        
        {/* --- PREMIUM HEADER SECTION --- */}
                {bannerImage ? (
                    <MediaBg src={bannerImage} alt={headingData?.bannerAlt} fallbackAlt={headingText}
            className="py-5 border-bottom shadow-sm mb-5 d-flex align-items-center justify-content-center"
            style={{ aspectRatio: "1900 / 441" }}
            priority
            optimizeImage
          >
            <div className="container text-center">{headingBlock}</div>
          </MediaBg>
        ) : (
          <section className="py-5 bg-white border-bottom shadow-sm mb-5">
            <div className="container text-center">{headingBlock}</div>
          </section>
        )}

        {/* --- PREMIUM GRID SECTION --- */}
        <section className="container">
          <GalleryPageContent pageKey="gallery_page_ready_to_go_design" />
          <div className="row g-4 mx-0">
            {exclusiveDesignData && exclusiveDesignData.length > 0 ? (
              exclusiveDesignData.map((design, index) => (
                <div key={index} className="col-lg-6 col-md-6 col-12">
                  <Link 
                    href={pageGalleryHref("ready-togo-design", slugMap, design?.id)} 
                    className="premium-rtd-card text-decoration-none h-100"
                  >
                    
                    {/* the first card is the LCP image, unless a banner sits above it */}
                    <div className="rtd-img-wrapper">
                      <MediaImg
                        {...cardImgProps(design?.child_content?.image ?? "/images/Bhk/1bhk.png")}
                        alt={design?.child_content?.image_alt}
                        fallbackAlt={design?.child_content?.title ?? defaultAltText}
                        width={1200}
                        height={800}
                        className="rtd-img"
                        {...(!bannerImage && index === 0
                          ? { loading: "eager", fetchPriority: "high" }
                          : {})}
                      />
                    </div>
                    
                    <div className="rtd-content">
                      <h3 className="font-outfit fw-bold text-dark h4 mb-2">
                        {design?.child_content?.title}
                      </h3>
                      
                      <p className="font-poppins text-muted small mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {stripHtml(design?.child_content?.description)}
                      </p>
                      
                      <div className="rtd-btn font-poppins fw-bold text-uppercase" style={{ fontSize: '13px', letterSpacing: '1px' }}>
                        View Designs <FaArrowRight className="rtd-arrow ms-2" />
                      </div>
                    </div>

                  </Link>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="font-poppins text-muted">Loading exclusive designs...</p>
              </div>
            )}
          </div>
        </section>

      </main>
    </MainLayout>
  );
}
