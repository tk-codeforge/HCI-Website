// import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";
// import MainLayout from "../layouts/MainLayout";
// import WallpaperCard from "../components/WallpaperCard";
// import { defaultAltText } from "@/utils/helper";
// import { buildTextShadow } from "@/utils/textShadow";
// import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// import { MediaBg } from "../components/MediaImage";
// import JsonLd from "../components/JsonLd";

// // --- CONFIGURATION ---
// export const revalidate = 60; // Regenerate page every 60 seconds

// // --- HELPER: Base URL Logic ---
// const getBaseUrl = () => {
//   return process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;
// };

// // --- HELPER: Strip HTML to prevent Hydration Mismatches ---
// const stripHtml = (html) => {
//   if (!html) return "";
//   return html.replace(/<[^>]*>?/gm, "");
// };

// // --- HELPER: Fetch Furniture Data ---
// async function getFurnitureData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(`${baseURL}/cms-parent-child/furniture`, {
//       // Explicit cache window, same as the other fetches on this page.
//       next: { revalidate: 60 },
//     });
//     if (!res.ok) {
//       console.error(`Failed to fetch furniture data: ${res.status}`);
//       return [];
//     }
//     return await res.json();
//   } catch (err) {
//     console.error("Furniture Data Fetch Error:", err);
//     return [];
//   }
// }

// async function getSeoData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(
//       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/furniture")}`,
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
//     return data?.json_content?.sections?.furniture || null;
//   } catch (err) {
//     console.error("Heading/Description Fetch Error:", err);
//     return null;
//   }
// }

// export async function generateMetadata() {
//   const seo = await getSeoData();

//   const title =
//     seo?.meta_title || "Explore customized furniture design for your dream home";
//   const description =
//     seo?.meta_description ||
//     "Discover customized furniture designs tailored for your dream home, blending style, functionality, and personalization to create spaces you'll love.";

//   const ogTitle = seo?.og_title || title;
//   const ogDescription = seo?.og_description || description;

//   const canonical = getCanonicalUrl({
//     canonicalUrl: seo?.canonical_url,
//     fallbackPath: "/furniture",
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
//     openGraph: {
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
// export default async function Furniture() {
//   // Four independent fetches: run them together instead of one after another.
//   const [seo, slugMap, rawData, headingData] = await Promise.all([
//     getSeoData(),
//     getGallerySlugMap("furniture"),
//     getFurnitureData(),
//     getHeadingDescriptionData(),
//   ]);

//   // Strictly ensure it's an array so .map() never triggers a TypeError
//   const exclusiveDesignData = Array.isArray(rawData) ? rawData : rawData?.data || [];

//   const HeadingTag = headingData?.headingTag || "h1";
//   const headingText = headingData?.headingText || "Furniture";
//   const headingShadow = buildTextShadow(
//     headingData?.headingShadowEnabled,
//     headingData?.headingShadowIntensity
//   );
//   const descriptionShadow = buildTextShadow(
//     headingData?.descriptionShadowEnabled,
//     headingData?.descriptionShadowIntensity
//   );
//   const headingStyle = {
//     textShadow: headingShadow,
//     fontFamily: "inherit",
//     ...(headingData?.headingColor && { color: headingData.headingColor }),
//   };

//   const descriptionText =
//     headingData?.descriptionText ||
//     "Why settle for ordinary when your home can be one of a kind? Our customized furniture is designed around your space, your style, and your story. Thoughtfully crafted for a flawless fit, every piece transforms everyday living into a personalized experience of comfort, elegance, and functionality.";
//   const descriptionStyle = {
//     ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
//     textShadow: descriptionShadow,
//   };

//   const bannerImage = headingData?.bannerImage || "";

//   const headingBlock = (
//     <>
//       <HeadingTag id="furniture-heading" className="wallpaperHeading" style={headingStyle}>
//         {headingText}
//       </HeadingTag>
//       <p id="furniture-description" className="px-lg-5 fs-6 text-muted" style={descriptionStyle}>
//         {descriptionText}
//       </p>
//       <style>{`
//   ${headingData?.headingColor ? `#furniture-heading { color: ${headingData.headingColor} !important; }` : ""}
//   ${headingData?.descriptionColor ? `#furniture-description { color: ${headingData.descriptionColor} !important; }` : ""}
//   ${headingData?.descriptionFontSize ? `#furniture-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
//   #furniture-heading { text-shadow: ${headingShadow} !important; }
//   #furniture-description { text-shadow: ${descriptionShadow} !important; }
// `}</style>
//     </>
//   );

//   return (
//     <MainLayout>
//       <JsonLd data={seo?.custom_schema} />
//       <main>
//         {bannerImage ? (
//           <MediaBg
//             src={bannerImage}
//             alt={headingData?.bannerAlt}
//             fallbackAlt={headingText}
//             className="w-100 d-flex align-items-center justify-content-center"
//             style={{ aspectRatio: "1900 / 441" }}
//           >
//             <div className="container text-center py-5">{headingBlock}</div>
//           </MediaBg>
//         ) : (
//           <div className="container mt-5">
//             <div className="text-center row mx-0 mb-3 mb-lg-5">{headingBlock}</div>
//           </div>
//         )}
//         <section className={bannerImage ? "container my-5" : "container mb-5"}>
//           <div className="row g-4 mx-0">
//             {exclusiveDesignData.length > 0 ? (
//               exclusiveDesignData.map((design, index) => {
//                 // Safe fallbacks using || to strictly prevent empty string crashes
//                 const safeImage = design?.child_content?.image || "/images/Bhk/1bhk.png";
//                 const safeTitle = design?.child_content?.title || defaultAltText;
//                 const safeDescription = stripHtml(design?.child_content?.description);
//                 const safeId = design?.id || index;
//                 // First card is the LCP element only when there is no hero banner.
//                 const isLcpCard = index === 0 && !bannerImage;

//                 return (
//                   <div key={index} className="col-lg-6 col-md-6 col-12">
//                     <WallpaperCard
//                       linkTagWallpaper={pageGalleryHref("furniture", slugMap, safeId)}
//                       wallpaperCard="wallpapercard"
//                       imgWallpaper={safeImage}
//                       wallpaperImgClass="wallpaperclass"
//                       // Request a resized rendition instead of the original CMS file.
//                       optimizeImage
//                       imgSizes="(min-width: 1200px) 570px, (min-width: 992px) 480px, (min-width: 768px) 50vw, 100vw"
//                       imgPriority={isLcpCard}
//                       // Everything else loads lazily (the browser default is eager).
//                       imgLazy={!isLcpCard}
//                       altWallpaper={safeTitle}
//                       cmsAltWallpaper={design?.child_content?.image_alt}
//                       portfolioTitle={safeTitle !== defaultAltText ? safeTitle : "Furniture Design"}
//                       wallpaperDescriptiion={safeDescription}
//                       descriptionClass="team_description mb-0"
//                       textBtnWallpaper="View Design"
//                       btnHrefWallpaper={pageGalleryHref("furniture", slugMap, safeId)}
//                     />
//                   </div>
//                 );
//               })
//             ) : (
//               <div className="col-12 text-center">
//                 <p className="text-muted">Loading furniture items...</p>
//               </div>
//             )}
//           </div>
//         </section>
//         <hr />
//       </main>
//     </MainLayout>
//   );
// }




import { GalleryPageContent } from "../components/GalleryContent";
import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";
import MainLayout from "../layouts/MainLayout";
import WallpaperCard from "../components/WallpaperCard";
import { defaultAltText } from "@/utils/helper";
import { buildTextShadow } from "@/utils/textShadow";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { MediaBg } from "../components/MediaImage";
import JsonLd from "../components/JsonLd";

// --- CONFIGURATION ---
export const revalidate = 60; // Regenerate page every 60 seconds

// --- HELPER: Base URL Logic ---
const getBaseUrl = () => {
  return process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;
};

// --- HELPER: Strip HTML to prevent Hydration Mismatches ---
const stripHtml = (html) => {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "");
};

// --- HELPER: Fetch Furniture Data ---
async function getFurnitureData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(`${baseURL}/cms-parent-child/furniture`, {
      // Explicit cache window, same as the other fetches on this page.
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch furniture data: ${res.status}`);
      return [];
    }
    return await res.json();
  } catch (err) {
    console.error("Furniture Data Fetch Error:", err);
    return [];
  }
}

async function getSeoData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(
      `${baseURL}/seo-tag/route?path=${encodeURIComponent("/furniture")}`,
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
    return data?.json_content?.sections?.furniture || null;
  } catch (err) {
    console.error("Heading/Description Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();

  const title =
    seo?.meta_title || "Explore customized furniture design for your dream home";
  const description =
    seo?.meta_description ||
    "Discover customized furniture designs tailored for your dream home, blending style, functionality, and personalization to create spaces you'll love.";

  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;

  const canonical = getCanonicalUrl({
    canonicalUrl: seo?.canonical_url,
    fallbackPath: "/furniture",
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
export default async function Furniture() {
  // Four independent fetches: run them together instead of one after another.
  const [seo, slugMap, rawData, headingData] = await Promise.all([
    getSeoData(),
    getGallerySlugMap("furniture"),
    getFurnitureData(),
    getHeadingDescriptionData(),
  ]);

  // Strictly ensure it's an array so .map() never triggers a TypeError
  const exclusiveDesignData = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const HeadingTag = headingData?.headingTag || "h1";
  const headingText = headingData?.headingText || "Furniture";
  const headingShadow = buildTextShadow(
    headingData?.headingShadowEnabled,
    headingData?.headingShadowIntensity
  );
  const descriptionShadow = buildTextShadow(
    headingData?.descriptionShadowEnabled,
    headingData?.descriptionShadowIntensity
  );
  const headingStyle = {
    textShadow: headingShadow,
    fontFamily: "inherit",
    ...(headingData?.headingColor && { color: headingData.headingColor }),
  };

  const descriptionText =
    headingData?.descriptionText ||
    "Why settle for ordinary when your home can be one of a kind? Our customized furniture is designed around your space, your style, and your story. Thoughtfully crafted for a flawless fit, every piece transforms everyday living into a personalized experience of comfort, elegance, and functionality.";
  const descriptionStyle = {
    ...(headingData?.descriptionColor && { color: headingData.descriptionColor }),
    textShadow: descriptionShadow,
  };

  const bannerImage = headingData?.bannerImage || "";

  const headingBlock = (
    <>
      <HeadingTag id="furniture-heading" className="wallpaperHeading" style={headingStyle}>
        {headingText}
      </HeadingTag>
      <p id="furniture-description" className="px-lg-5 fs-6 text-muted" style={descriptionStyle}>
        {descriptionText}
      </p>
      <style>{`
  ${headingData?.headingColor ? `#furniture-heading { color: ${headingData.headingColor} !important; }` : ""}
  ${headingData?.descriptionColor ? `#furniture-description { color: ${headingData.descriptionColor} !important; }` : ""}
  ${headingData?.descriptionFontSize ? `#furniture-description { font-size: ${headingData.descriptionFontSize}px !important; }` : ""}
  #furniture-heading { text-shadow: ${headingShadow} !important; }
  #furniture-description { text-shadow: ${descriptionShadow} !important; }
`}</style>
    </>
  );

  return (
    <MainLayout>
      <JsonLd data={seo?.custom_schema} />
      <main>
        {bannerImage ? (
          <MediaBg
            src={bannerImage}
            alt={headingData?.bannerAlt}
            fallbackAlt={headingText}
            className="w-100 d-flex align-items-center justify-content-center"
            style={{ aspectRatio: "1900 / 441" }}
          >
            <div className="container text-center py-5">{headingBlock}</div>
          </MediaBg>
        ) : (
          <div className="container mt-5">
            <div className="text-center row mx-0 mb-3 mb-lg-5">{headingBlock}</div>
          </div>
        )}
        <section className={bannerImage ? "container my-5" : "container mb-5"}>
          <GalleryPageContent pageKey="gallery_page_furniture" />
          <div className="row g-4 mx-0">
            {exclusiveDesignData.length > 0 ? (
              exclusiveDesignData.map((design, index) => {
                // Safe fallbacks using || to strictly prevent empty string crashes
                const safeImage = design?.child_content?.image || "/images/Bhk/1bhk.png";
                const safeTitle = design?.child_content?.title || defaultAltText;
                const safeDescription = stripHtml(design?.child_content?.description);
                const safeId = design?.id || index;
                // First card is the LCP element only when there is no hero banner.
                const isLcpCard = index === 0 && !bannerImage;

                return (
                  <div key={index} className="col-lg-6 col-md-6 col-12">
                    <WallpaperCard
                      linkTagWallpaper={pageGalleryHref("furniture", slugMap, safeId)}
                      wallpaperCard="wallpapercard"
                      imgWallpaper={safeImage}
                      wallpaperImgClass="wallpaperclass"
                      // Request a resized rendition instead of the original CMS file.
                      optimizeImage
                      imgSizes="(min-width: 1200px) 570px, (min-width: 992px) 480px, (min-width: 768px) 50vw, 100vw"
                      imgPriority={isLcpCard}
                      // Everything else loads lazily (the browser default is eager).
                      imgLazy={!isLcpCard}
                      altWallpaper={safeTitle}
                      cmsAltWallpaper={design?.child_content?.image_alt}
                      portfolioTitle={safeTitle !== defaultAltText ? safeTitle : "Furniture Design"}
                      wallpaperDescriptiion={safeDescription}
                      descriptionClass="team_description mb-0"
                      textBtnWallpaper="View Design"
                      btnHrefWallpaper={pageGalleryHref("furniture", slugMap, safeId)}
                    />
                  </div>
                );
              })
            ) : (
              <div className="col-12 text-center">
                <p className="text-muted">Loading furniture items...</p>
              </div>
            )}
          </div>
        </section>
        <hr />
      </main>
    </MainLayout>
  );
}
