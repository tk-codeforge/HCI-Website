// // // import BackgroundImageWithHeading from "../../components/BackgroundImageWithHeading";
// // // import MainLayout from "../../layouts/MainLayout";
// // // import ServicesRowLeft from "../../components/ServicesRowLeft";
// // // import api from "@/utils/api";
// // // import { defaultAltText } from "@/utils/helper";
// // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // import { notFound } from "next/navigation";
// // // import { getPageSEO } from "@/utils/getSEO"; // 👈 1. Import getPageSEO
// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const safeTag = (t, fallback) => (HEADING_TAGS.includes(t) ? t : fallback);

// // // // --- GSC FIX: ISR (Update content every hour) ---
// // // export const revalidate = 3600; 

// // // // --- GSC FIX: Generate Metadata for correct Indexing & Canonical ---
// // // export async function generateMetadata({ params }) {
// // //   // Next.js 15+ supplies params as a Promise; await also works with older versions.
// // //   const resolvedParams = await params;
// // //   const city = resolvedParams?.city;
// // //   try {
// // //     // 👈 2. Fetch both City Data and Global SEO Data concurrently
// // //     const [cityRes, seoData] = await Promise.all([
// // //       api.get(`cms-city/${city}`).catch(() => null),
// // //       getPageSEO(`/services-detail/${city}`)
// // //     ]);

// // //     const data = cityRes?.data;

// // //     if (!data) {
// // //       return {
// // //         title: "Service Not Found",
// // //         robots: { index: false, follow: true },
// // //       };
// // //     }

// // //     // 👈 3. Merge canonicals, prioritizing the SEO Tag CMS
// // //     const canonicalUrl = getCanonicalUrl({
// // //       canonicalUrl: seoData?.alternates?.canonical || data?.seo_content?.canonical_url,
// // //       fallbackPath: `/services-detail/${city}`,
// // //     });

// // //     // 👈 4. Return merged metadata
// // //     return {
// // //       title: seoData?.title || data?.seo_content?.meta_title || `${city} Interior Design Services`,
// // //       description: seoData?.description || data?.seo_content?.meta_description,
// // //       keywords: seoData?.keywords || data?.seo_content?.meta_keywords,
// // //       alternates: {
// // //         canonical: canonicalUrl,
// // //       },
// // //       robots: seoData?.robots || getRobotsDirectives(data?.seo_content),
// // //       openGraph: seoData?.openGraph || {
// // //         title: data?.main_title,
// // //         description: data?.main_description?.substring(0, 160),
// // //         images: [data?.location_image || "/images/services/1-min.png"],
// // //       },
// // //       twitter: seoData?.twitter || null,
// // //     };
// // //   } catch (error) {
// // //     return {
// // //       title: "Error",
// // //       robots: { index: false, follow: true },
// // //     };
// // //   }
// // // }

// // // // Helper to fetch data on Server
// // // async function getCityData(city) {
// // //   try {
// // //     const response = await api.get(`cms-city/${city}`);
// // //     return response.data;
// // //   } catch (error) {
// // //     console.error("Error fetching city data: ", error);
// // //     return null;
// // //   }
// // // }

// // // // --- GSC FIX: Converted to Server Component ---
// // // export default async function ServicesDetail({ params }) {
// // //   // Resolve dynamic route params before using the city slug in API requests.
// // //   const resolvedParams = await params;
// // //   const city = resolvedParams?.city;
  
// // //   // 👈 5. Fetch City Data AND SEO Data for the actual page component
// // //   const [pageData, seoData] = await Promise.all([
// // //     getCityData(city),
// // //     // getPageSEO(`/services-detail/${city}`)
// // //     getPageSEO(`/interior-designers-in-${city}`).catch(() => null)
// // //   ]);

// // //   // If API returns no data, return a REAL 404. 
// // //   if (!pageData) {
// // //     notFound();
// // //   }

// // //   // 👈 6. Extract the custom schema if the SEO team added one
// // //   const customSchema = seoData?.custom_schema;
// // //   const MainTag = safeTag(pageData?.main_title_tag, "h3");
// // // const bannerTag = pageData?.banner_title_tag ? safeTag(pageData.banner_title_tag, "h1") : undefined;

// // //   return (
// // //     <MainLayout>
// // //       {/* 👈 7. Safely inject the Custom Schema into the DOM */}
// // //       {customSchema && (
// // //         <script
// // //           type="application/ld+json"
// // //           dangerouslySetInnerHTML={{ 
// // //             __html: typeof customSchema === 'string' 
// // //               ? customSchema.replace(/<script[^>]*>/gi, '').replace(/<\/script>/gi, '') 
// // //               : JSON.stringify(customSchema)
// // //           }}
// // //         />
// // //       )}

// // //       <main>
// // //         <BackgroundImageWithHeading
// // //           sectionBgImages={"contact_wrapper services"}
// // //           sectionBgHeading={pageData?.banner_title || pageData?.main_title}
// // //           headingTag={bannerTag}
// // //           secBgHeadingClass="sec_bgheading_lass"
// // //           sectionBgDescription={pageData?.banner_subtitle || ""}
// // //           secBgDesClass={"text-center bg-transparent"}
// // //         />
// // //         <section className="my-5 mb-0">
// // //           <div className="container">
// // //             <div className="mx-0 row justify-content-center">
// // //               <div className="col-lg-8">
// // //                 <center>
// // //                   {/* <h3>{pageData?.main_title}</h3> */}
// // //                   <MainTag>{pageData?.main_title}</MainTag>
// // //                   <div
// // //                     className="team_description"
// // //                     dangerouslySetInnerHTML={{
// // //                       __html: pageData?.main_description,
// // //                     }}
// // //                   />

// // //                   <div>
// // //                     <img
// // //                       src={
// // //                         pageData?.location_image ??
// // //                         "/images/services/1-min.png"
// // //                       }
// // //                       height={500}
// // //                       width={700}
// // //                       alt={pageData?.location_image_alt?.trim() || pageData?.main_title || defaultAltText}
// // //                       className="pt-0 pt-lg-5 w-100 object-fit-contain"
// // //                       decoding="async"  loading="lazy" 
// // //                     />
// // //                   </div>
// // //                 </center>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </section>
// // //         <ServicesRowLeft
// // //           column1="col-lg-6"
// // //           ServicesImgUrl={
// // //             pageData?.side_image ?? "/images/services/2-min.png"
// // //           }
// // //           servicesImgAlt={pageData?.side_image_alt?.trim() || pageData?.side_title || defaultAltText}
// // //           servicesImgClass="interior_img2 mt-5 mt-lg-0"
// // //           column2="col-lg-6"
// // //           ServicesHeading={pageData?.side_title}
// // //           ServicesDescription={pageData?.side_description}
// // //           textBtnServices="Get a free consultation"
// // //           linkBtnServices="/contact"
// // //         />
// // //         <section className="pb-3">
// // //           <div className="container">
// // //             <div className="mx-0 row g-4 justify-content-center">
// // //               <div className="col-10">
// // //                 <div className="mx-0 row g-4 justify-content-center">
// // //                   {/* Static Cards */}
// // //                   <div className="col-lg-4 col-md-6 col-12">
// // //                     <div className="interior_inner_card">
// // //                       <img
// // //                         src="/images/interior/icon1.png"
// // //                         className="w-100 object-fit-contain"
// // //                         height={150}
// // //                         alt="Warranty Icon"
// // //                         decoding="async"  loading="lazy" 
// // //                       />
// // //                       <div className="pt-3 text-center card-body">
// // //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// // //                           India&apos;s only full home warranty* up to 10-yrs
// // //                           for products & services
// // //                         </h4>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                   <div className="col-lg-4 col-md-6 col-12">
// // //                     <div className="interior_inner_card">
// // //                       <img
// // //                         src="/images/interior/icon2.png"
// // //                         className="w-100 object-fit-contain"
// // //                         height={150}
// // //                         alt="Quality Check Icon"
// // //                         decoding="async"  loading="lazy" 
// // //                       />
// // //                       <div className="pt-3 text-center card-body">
// // //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// // //                           150+ quality checks to give your home the best
// // //                         </h4>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                   <div className="col-lg-4 col-md-6 col-12">
// // //                     <div className="interior_inner_card">
// // //                       <img
// // //                         src="/images/interior/icon3.png"
// // //                         className="w-100 object-fit-contain"
// // //                         height={150}
// // //                         alt="Installation Icon"
// // //                         decoding="async"  loading="lazy" 
// // //                       />
// // //                       <div className="pt-3 text-center card-body">
// // //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// // //                           45-day installation swift kitchens, wardrobes &
// // //                           storage
// // //                         </h4>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </section>
// // //       </main>
// // //       <hr />
// // //     </MainLayout>
// // //   );
// // // }


// // import BackgroundImageWithHeading from "../../components/BackgroundImageWithHeading";
// // import MainLayout from "../../layouts/MainLayout";
// // import ServicesRowLeft from "../../components/ServicesRowLeft";
// // import api from "@/utils/api";
// // import { defaultAltText, getBackendImageUrl } from "@/utils/helper";
// // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // import { notFound } from "next/navigation";
// // import { getPageSEO } from "@/utils/getSEO"; // 👈 1. Import getPageSEO
// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const safeTag = (t, fallback) => (HEADING_TAGS.includes(t) ? t : fallback);

// // const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";
// // const parseRecordJson = (value) => {
// //   if (!value) return {};
// //   if (typeof value === "object") return value;
// //   try { return JSON.parse(value); } catch { return {}; }
// // };

// // async function getCityMobileBanner(city) {
// //   try {
// //     const response = await fetch(`${API_BASE_URL}/cms-content/city_page_media`, { next: { revalidate: 60 } });
// //     if (!response.ok) return "";
// //     const raw = await response.json();
// //     const records = Array.isArray(raw) ? raw : raw ? [raw] : [];
// //     const record = records.find((entry) => {
// //       const meta = parseRecordJson(entry?.json_content ?? entry?.jsonContent);
// //       return String(meta.city_type || "").toLowerCase() === String(city || "").toLowerCase()
// //         && meta.slot === "mobile_banner";
// //     });
// //     if (!record) return "";
// //     const meta = parseRecordJson(record.json_content ?? record.jsonContent);
// //     return record.image || record.image_url || meta.image || "";
// //   } catch {
// //     return "";
// //   }
// // }

// // // --- GSC FIX: ISR (Update content every hour) ---
// // export const revalidate = 3600; 

// // // --- GSC FIX: Generate Metadata for correct Indexing & Canonical ---
// // export async function generateMetadata({ params }) {
// //   // Next.js 15+ supplies params as a Promise; await also works with older versions.
// //   const resolvedParams = await params;
// //   const city = resolvedParams?.city;
// //   try {
// //     // 👈 2. Fetch both City Data and Global SEO Data concurrently
// //     const [cityRes, seoData] = await Promise.all([
// //       api.get(`cms-city/${city}`).catch(() => null),
// //       getPageSEO(`/services-detail/${city}`)
// //     ]);

// //     const data = cityRes?.data;

// //     if (!data) {
// //       return {
// //         title: "Service Not Found",
// //         robots: { index: false, follow: true },
// //       };
// //     }

// //     // 👈 3. Merge canonicals, prioritizing the SEO Tag CMS
// //     const canonicalUrl = getCanonicalUrl({
// //       canonicalUrl: seoData?.alternates?.canonical || data?.seo_content?.canonical_url,
// //       fallbackPath: `/services-detail/${city}`,
// //     });

// //     // 👈 4. Return merged metadata
// //     return {
// //       title: seoData?.title || data?.seo_content?.meta_title || `${city} Interior Design Services`,
// //       description: seoData?.description || data?.seo_content?.meta_description,
// //       keywords: seoData?.keywords || data?.seo_content?.meta_keywords,
// //       alternates: {
// //         canonical: canonicalUrl,
// //       },
// //       robots: seoData?.robots || getRobotsDirectives(data?.seo_content),
// //       openGraph: seoData?.openGraph || {
// //         title: data?.main_title,
// //         description: data?.main_description?.substring(0, 160),
// //         images: [data?.location_image || "/images/services/1-min.png"],
// //       },
// //       twitter: seoData?.twitter || null,
// //     };
// //   } catch (error) {
// //     return {
// //       title: "Error",
// //       robots: { index: false, follow: true },
// //     };
// //   }
// // }

// // // Helper to fetch data on Server
// // async function getCityData(city) {
// //   try {
// //     const response = await api.get(`cms-city/${city}`);
// //     return response.data;
// //   } catch (error) {
// //     console.error("Error fetching city data: ", error);
// //     return null;
// //   }
// // }

// // // --- GSC FIX: Converted to Server Component ---
// // export default async function ServicesDetail({ params }) {
// //   // Resolve dynamic route params before using the city slug in API requests.
// //   const resolvedParams = await params;
// //   const city = resolvedParams?.city;
  
// //   // 👈 5. Fetch City Data AND SEO Data for the actual page component
// //   const [pageData, seoData, mobileBanner] = await Promise.all([
// //     getCityData(city),
// //     // getPageSEO(`/services-detail/${city}`)
// //     getPageSEO(`/interior-designers-in-${city}`).catch(() => null),
// //     getCityMobileBanner(city),
// //   ]);

// //   // If API returns no data, return a REAL 404. 
// //   if (!pageData) {
// //     notFound();
// //   }

// //   // 👈 6. Extract the custom schema if the SEO team added one
// //   const customSchema = seoData?.custom_schema;
// //   const MainTag = safeTag(pageData?.main_title_tag, "h3");
// // const bannerTag = pageData?.banner_title_tag ? safeTag(pageData.banner_title_tag, "h1") : undefined;

// //   return (
// //     <MainLayout>
// //       {/* 👈 7. Safely inject the Custom Schema into the DOM */}
// //       {customSchema && (
// //         <script
// //           type="application/ld+json"
// //           dangerouslySetInnerHTML={{ 
// //             __html: typeof customSchema === 'string' 
// //               ? customSchema.replace(/<script[^>]*>/gi, '').replace(/<\/script>/gi, '') 
// //               : JSON.stringify(customSchema)
// //           }}
// //         />
// //       )}

// //       <main>
// //         <BackgroundImageWithHeading
// //           sectionBgImages={"contact_wrapper services"}
// //           bgImageUrl={pageData?.banner_image ? getBackendImageUrl(pageData.banner_image) : undefined}
// //           mobileBgImageUrl={mobileBanner ? getBackendImageUrl(mobileBanner) : (pageData?.mobile_banner_image ? getBackendImageUrl(pageData.mobile_banner_image) : undefined)}
// //           bgImageAlt={pageData?.banner_image_alt?.trim() || pageData?.banner_title || pageData?.main_title || defaultAltText}
// //           sectionBgHeading={pageData?.banner_title || pageData?.main_title}
// //           headingTag={bannerTag}
// //           secBgHeadingClass="sec_bgheading_lass"
// //           sectionBgDescription={pageData?.banner_subtitle || ""}
// //           secBgDesClass={"text-center bg-transparent"}
// //         />
// //         <section className="my-5 mb-0">
// //           <div className="container">
// //             <div className="mx-0 row justify-content-center">
// //               <div className="col-lg-8">
// //                 <center>
// //                   {/* <h3>{pageData?.main_title}</h3> */}
// //                   <MainTag>{pageData?.main_title}</MainTag>
// //                   <div
// //                     className="team_description"
// //                     dangerouslySetInnerHTML={{
// //                       __html: pageData?.main_description,
// //                     }}
// //                   />

// //                   <div>
// //                     <img
// //                       src={
// //                         pageData?.location_image ??
// //                         "/images/services/1-min.png"
// //                       }
// //                       height={500}
// //                       width={700}
// //                       alt={pageData?.location_image_alt?.trim() || pageData?.main_title || defaultAltText}
// //                       className="pt-0 pt-lg-5 w-100 object-fit-contain"
// //                       decoding="async"  loading="lazy" 
// //                     />
// //                   </div>
// //                 </center>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //         <ServicesRowLeft
// //           column1="col-lg-6"
// //           ServicesImgUrl={
// //             pageData?.side_image ?? "/images/services/2-min.png"
// //           }
// //           servicesImgAlt={pageData?.side_image_alt?.trim() || pageData?.side_title || defaultAltText}
// //           servicesImgClass="interior_img2 mt-5 mt-lg-0"
// //           column2="col-lg-6"
// //           ServicesHeading={pageData?.side_title}
// //           ServicesDescription={pageData?.side_description}
// //           textBtnServices="Get a free consultation"
// //           linkBtnServices="/contact"
// //         />
// //         <section className="pb-3">
// //           <div className="container">
// //             <div className="mx-0 row g-4 justify-content-center">
// //               <div className="col-10">
// //                 <div className="mx-0 row g-4 justify-content-center">
// //                   {/* Static Cards */}
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon1.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Warranty Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           India&apos;s only full home warranty* up to 10-yrs
// //                           for products & services
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon2.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Quality Check Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           150+ quality checks to give your home the best
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon3.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Installation Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           45-day installation swift kitchens, wardrobes &
// //                           storage
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       </main>
// //       <hr />
// //     </MainLayout>
// //   );
// // }



// // import BackgroundImageWithHeading from "../../components/BackgroundImageWithHeading";
// // import MainLayout from "../../layouts/MainLayout";
// // import ServicesRowLeft from "../../components/ServicesRowLeft";
// // import api from "@/utils/api";
// // import { defaultAltText } from "@/utils/helper";
// // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // import { notFound } from "next/navigation";
// // import { getPageSEO } from "@/utils/getSEO"; // 👈 1. Import getPageSEO
// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const safeTag = (t, fallback) => (HEADING_TAGS.includes(t) ? t : fallback);

// // // --- GSC FIX: ISR (Update content every hour) ---
// // export const revalidate = 3600; 

// // // --- GSC FIX: Generate Metadata for correct Indexing & Canonical ---
// // export async function generateMetadata({ params }) {
// //   // Next.js 15+ supplies params as a Promise; await also works with older versions.
// //   const resolvedParams = await params;
// //   const city = resolvedParams?.city;
// //   try {
// //     // 👈 2. Fetch both City Data and Global SEO Data concurrently
// //     const [cityRes, seoData] = await Promise.all([
// //       api.get(`cms-city/${city}`).catch(() => null),
// //       getPageSEO(`/services-detail/${city}`)
// //     ]);

// //     const data = cityRes?.data;

// //     if (!data) {
// //       return {
// //         title: "Service Not Found",
// //         robots: { index: false, follow: true },
// //       };
// //     }

// //     // 👈 3. Merge canonicals, prioritizing the SEO Tag CMS
// //     const canonicalUrl = getCanonicalUrl({
// //       canonicalUrl: seoData?.alternates?.canonical || data?.seo_content?.canonical_url,
// //       fallbackPath: `/services-detail/${city}`,
// //     });

// //     // 👈 4. Return merged metadata
// //     return {
// //       title: seoData?.title || data?.seo_content?.meta_title || `${city} Interior Design Services`,
// //       description: seoData?.description || data?.seo_content?.meta_description,
// //       keywords: seoData?.keywords || data?.seo_content?.meta_keywords,
// //       alternates: {
// //         canonical: canonicalUrl,
// //       },
// //       robots: seoData?.robots || getRobotsDirectives(data?.seo_content),
// //       openGraph: seoData?.openGraph || {
// //         title: data?.main_title,
// //         description: data?.main_description?.substring(0, 160),
// //         images: [data?.location_image || "/images/services/1-min.png"],
// //       },
// //       twitter: seoData?.twitter || null,
// //     };
// //   } catch (error) {
// //     return {
// //       title: "Error",
// //       robots: { index: false, follow: true },
// //     };
// //   }
// // }

// // // Helper to fetch data on Server
// // async function getCityData(city) {
// //   try {
// //     const response = await api.get(`cms-city/${city}`);
// //     return response.data;
// //   } catch (error) {
// //     console.error("Error fetching city data: ", error);
// //     return null;
// //   }
// // }

// // // --- GSC FIX: Converted to Server Component ---
// // export default async function ServicesDetail({ params }) {
// //   // Resolve dynamic route params before using the city slug in API requests.
// //   const resolvedParams = await params;
// //   const city = resolvedParams?.city;
  
// //   // 👈 5. Fetch City Data AND SEO Data for the actual page component
// //   const [pageData, seoData] = await Promise.all([
// //     getCityData(city),
// //     // getPageSEO(`/services-detail/${city}`)
// //     getPageSEO(`/interior-designers-in-${city}`).catch(() => null)
// //   ]);

// //   // If API returns no data, return a REAL 404. 
// //   if (!pageData) {
// //     notFound();
// //   }

// //   // 👈 6. Extract the custom schema if the SEO team added one
// //   const customSchema = seoData?.custom_schema;
// //   const MainTag = safeTag(pageData?.main_title_tag, "h3");
// // const bannerTag = pageData?.banner_title_tag ? safeTag(pageData.banner_title_tag, "h1") : undefined;

// //   return (
// //     <MainLayout>
// //       {/* 👈 7. Safely inject the Custom Schema into the DOM */}
// //       {customSchema && (
// //         <script
// //           type="application/ld+json"
// //           dangerouslySetInnerHTML={{ 
// //             __html: typeof customSchema === 'string' 
// //               ? customSchema.replace(/<script[^>]*>/gi, '').replace(/<\/script>/gi, '') 
// //               : JSON.stringify(customSchema)
// //           }}
// //         />
// //       )}

// //       <main>
// //         <BackgroundImageWithHeading
// //           sectionBgImages={"contact_wrapper services"}
// //           sectionBgHeading={pageData?.banner_title || pageData?.main_title}
// //           headingTag={bannerTag}
// //           secBgHeadingClass="sec_bgheading_lass"
// //           sectionBgDescription={pageData?.banner_subtitle || ""}
// //           secBgDesClass={"text-center bg-transparent"}
// //         />
// //         <section className="my-5 mb-0">
// //           <div className="container">
// //             <div className="mx-0 row justify-content-center">
// //               <div className="col-lg-8">
// //                 <center>
// //                   {/* <h3>{pageData?.main_title}</h3> */}
// //                   <MainTag>{pageData?.main_title}</MainTag>
// //                   <div
// //                     className="team_description"
// //                     dangerouslySetInnerHTML={{
// //                       __html: pageData?.main_description,
// //                     }}
// //                   />

// //                   <div>
// //                     <img
// //                       src={
// //                         pageData?.location_image ??
// //                         "/images/services/1-min.png"
// //                       }
// //                       height={500}
// //                       width={700}
// //                       alt={pageData?.location_image_alt?.trim() || pageData?.main_title || defaultAltText}
// //                       className="pt-0 pt-lg-5 w-100 object-fit-contain"
// //                       decoding="async"  loading="lazy" 
// //                     />
// //                   </div>
// //                 </center>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //         <ServicesRowLeft
// //           column1="col-lg-6"
// //           ServicesImgUrl={
// //             pageData?.side_image ?? "/images/services/2-min.png"
// //           }
// //           servicesImgAlt={pageData?.side_image_alt?.trim() || pageData?.side_title || defaultAltText}
// //           servicesImgClass="interior_img2 mt-5 mt-lg-0"
// //           column2="col-lg-6"
// //           ServicesHeading={pageData?.side_title}
// //           ServicesDescription={pageData?.side_description}
// //           textBtnServices="Get a free consultation"
// //           linkBtnServices="/contact"
// //         />
// //         <section className="pb-3">
// //           <div className="container">
// //             <div className="mx-0 row g-4 justify-content-center">
// //               <div className="col-10">
// //                 <div className="mx-0 row g-4 justify-content-center">
// //                   {/* Static Cards */}
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon1.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Warranty Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           India&apos;s only full home warranty* up to 10-yrs
// //                           for products & services
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon2.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Quality Check Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           150+ quality checks to give your home the best
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="col-lg-4 col-md-6 col-12">
// //                     <div className="interior_inner_card">
// //                       <img
// //                         src="/images/interior/icon3.png"
// //                         className="w-100 object-fit-contain"
// //                         height={150}
// //                         alt="Installation Icon"
// //                         decoding="async"  loading="lazy" 
// //                       />
// //                       <div className="pt-3 text-center card-body">
// //                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
// //                           45-day installation swift kitchens, wardrobes &
// //                           storage
// //                         </h4>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       </main>
// //       <hr />
// //     </MainLayout>
// //   );
// // }


// import BackgroundImageWithHeading from "../../components/BackgroundImageWithHeading";
// import MainLayout from "../../layouts/MainLayout";
// import ServicesRowLeft from "../../components/ServicesRowLeft";
// import api from "@/utils/api";
// import { defaultAltText, getBackendImageUrl } from "@/utils/helper";
// import { visibilityDataAttributes } from "@/utils/deviceVisibility";
// import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// import { notFound } from "next/navigation";
// import { getPageSEO } from "@/utils/getSEO"; // 👈 1. Import getPageSEO
// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const safeTag = (t, fallback) => (HEADING_TAGS.includes(t) ? t : fallback);

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";
// const parseRecordJson = (value) => {
//   if (!value) return {};
//   if (typeof value === "object") return value;
//   try { return JSON.parse(value); } catch { return {}; }
// };

// async function getCityMobileBanner(city) {
//   try {
//     const response = await fetch(`${API_BASE_URL}/cms-content/city_page_media`, { next: { revalidate: 60 } });
//     if (!response.ok) return "";
//     const raw = await response.json();
//     const records = Array.isArray(raw) ? raw : raw ? [raw] : [];
//     const record = records.find((entry) => {
//       const meta = parseRecordJson(entry?.json_content ?? entry?.jsonContent);
//       return String(meta.city_type || "").toLowerCase() === String(city || "").toLowerCase()
//         && meta.slot === "mobile_banner";
//     });
//     if (!record) return "";
//     const meta = parseRecordJson(record.json_content ?? record.jsonContent);
//     return record.image || record.image_url || meta.image || "";
//   } catch {
//     return "";
//   }
// }

// // --- GSC FIX: ISR (Update content every hour) ---
// export const revalidate = 3600; 

// export async function generateStaticParams() {
//   return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
// }


// // --- GSC FIX: Generate Metadata for correct Indexing & Canonical ---
// export async function generateMetadata({ params }) {
//   // Next.js 15+ supplies params as a Promise; await also works with older versions.
//   const resolvedParams = await params;
//   const city = resolvedParams?.city;
//   try {
//     // 👈 2. Fetch both City Data and Global SEO Data concurrently
//     const [cityRes, seoData] = await Promise.all([
//       api.get(`cms-city/${city}`).catch(() => null),
//       getPageSEO(`/services-detail/${city}`)
//     ]);

//     const data = cityRes?.data;

//     if (!data) {
//       return {
//         title: "Service Not Found",
//         robots: { index: false, follow: true },
//       };
//     }

//     // 👈 3. Merge canonicals, prioritizing the SEO Tag CMS
//     const canonicalUrl = getCanonicalUrl({
//       canonicalUrl: seoData?.alternates?.canonical || data?.seo_content?.canonical_url,
//       fallbackPath: `/services-detail/${city}`,
//     });

//     // 👈 4. Return merged metadata
//     return {
//       title: seoData?.title || data?.seo_content?.meta_title || `${city} Interior Design Services`,
//       description: seoData?.description || data?.seo_content?.meta_description,
//       keywords: seoData?.keywords || data?.seo_content?.meta_keywords,
//       alternates: {
//         canonical: canonicalUrl,
//       },
//       robots: seoData?.robots || getRobotsDirectives(data?.seo_content),
//       openGraph: seoData?.openGraph || {
//         title: data?.main_title,
//         description: data?.main_description?.substring(0, 160),
//         images: [data?.location_image || "/images/services/1-min.png"],
//       },
//       twitter: seoData?.twitter || null,
//     };
//   } catch (error) {
//     return {
//       title: "Error",
//       robots: { index: false, follow: true },
//     };
//   }
// }

// // Helper to fetch data on Server
// async function getCityData(city) {
//   try {
//     const response = await api.get(`cms-city/${city}`);
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching city data: ", error);
//     return null;
//   }
// }

// // --- GSC FIX: Converted to Server Component ---
// export default async function ServicesDetail({ params }) {
//   // Resolve dynamic route params before using the city slug in API requests.
//   const resolvedParams = await params;
//   const city = resolvedParams?.city;
  
//   // 👈 5. Fetch City Data AND SEO Data for the actual page component
//   const [pageData, seoData, mobileBanner] = await Promise.all([
//     getCityData(city),
//     // getPageSEO(`/services-detail/${city}`)
//     getPageSEO(`/interior-designers-in-${city}`).catch(() => null),
//     getCityMobileBanner(city),
//   ]);

//   // If API returns no data, return a REAL 404. 
//   if (!pageData) {
//     notFound();
//   }

//   // 👈 6. Extract the custom schema if the SEO team added one
//   const customSchema = seoData?.custom_schema;
//   const citySettings = parseRecordJson(pageData?.city_settings ?? pageData?.city_settings_json);
//   const deviceVisibility = citySettings?.sectionVisibility || {};
//   const MainTag = safeTag(pageData?.main_title_tag, "h3");
// const bannerTag = pageData?.banner_title_tag ? safeTag(pageData.banner_title_tag, "h1") : undefined;

//   return (
//     <MainLayout>
//       {/* 👈 7. Safely inject the Custom Schema into the DOM */}
//       {customSchema && (
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ 
//             __html: typeof customSchema === 'string' 
//               ? customSchema.replace(/<script[^>]*>/gi, '').replace(/<\/script>/gi, '') 
//               : JSON.stringify(customSchema)
//           }}
//         />
//       )}

//       <main>
//         <style dangerouslySetInnerHTML={{ __html: `
//           @media (max-width: 767.98px) { [data-visible-mobile="false"] { display: none !important; } }
//           @media (min-width: 768px) and (max-width: 991.98px) { [data-visible-tablet="false"] { display: none !important; } }
//           @media (min-width: 992px) { [data-visible-desktop="false"] { display: none !important; } }
//         ` }} />
//         <div {...visibilityDataAttributes(deviceVisibility.hero)}>
//         <BackgroundImageWithHeading
//           sectionBgImages={"contact_wrapper services"}
//           bgImageUrl={pageData?.banner_image ? getBackendImageUrl(pageData.banner_image) : undefined}
//           mobileBgImageUrl={mobileBanner ? getBackendImageUrl(mobileBanner) : (pageData?.mobile_banner_image ? getBackendImageUrl(pageData.mobile_banner_image) : undefined)}
//           bgImageAlt={pageData?.banner_image_alt?.trim() || pageData?.banner_title || pageData?.main_title || defaultAltText}
//           sectionBgHeading={pageData?.banner_title || pageData?.main_title}
//           headingTag={bannerTag}
//           secBgHeadingClass="sec_bgheading_lass"
//           sectionBgDescription={pageData?.banner_subtitle || ""}
//           secBgDesClass={"text-center bg-transparent"}
//         />
//         </div>
//         <section className="my-5 mb-0" {...visibilityDataAttributes(deviceVisibility.mainContent)}>
//           <div className="container">
//             <div className="mx-0 row justify-content-center">
//               <div className="col-lg-8">
//                 <center>
//                   {/* <h3>{pageData?.main_title}</h3> */}
//                   <MainTag>{pageData?.main_title}</MainTag>
//                   <div
//                     className="team_description"
//                     dangerouslySetInnerHTML={{
//                       __html: pageData?.main_description,
//                     }}
//                   />

//                   <div {...visibilityDataAttributes(deviceVisibility.locationImage)}>
//                     <img
//                       src={
//                         pageData?.location_image ??
//                         "/images/services/1-min.png"
//                       }
//                       height={500}
//                       width={700}
//                       alt={pageData?.location_image_alt?.trim() || pageData?.main_title || defaultAltText}
//                       className="pt-0 pt-lg-5 w-100 object-fit-contain"
//                       decoding="async"  loading="lazy" 
//                     />
//                   </div>
//                 </center>
//               </div>
//             </div>
//           </div>
//         </section>
//         <div {...visibilityDataAttributes(deviceVisibility.sideContent)}>
//         <ServicesRowLeft
//           column1="col-lg-6"
//           ServicesImgUrl={
//             pageData?.side_image ?? "/images/services/2-min.png"
//           }
//           servicesImgAlt={pageData?.side_image_alt?.trim() || pageData?.side_title || defaultAltText}
//           servicesImgVisibleOn={citySettings?.sectionVisibility?.sideImage}
//           servicesImgClass="interior_img2 mt-5 mt-lg-0"
//           column2="col-lg-6"
//           ServicesHeading={pageData?.side_title}
//           ServicesDescription={pageData?.side_description}
//           textBtnServices="Get a free consultation"
//           linkBtnServices="/contact"
//         />
//         </div>
//         <section className="pb-3" {...visibilityDataAttributes(deviceVisibility.benefits)}>
//           <div className="container">
//             <div className="mx-0 row g-4 justify-content-center">
//               <div className="col-10">
//                 <div className="mx-0 row g-4 justify-content-center">
//                   {/* Static Cards */}
//                   <div className="col-lg-4 col-md-6 col-12">
//                     <div className="interior_inner_card">
//                       <img
//                         src="/images/interior/icon1.png"
//                         className="w-100 object-fit-contain"
//                         height={150}
//                         alt="Warranty Icon"
//                         decoding="async"  loading="lazy" 
//                       />
//                       <div className="pt-3 text-center card-body">
//                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
//                           India&apos;s only full home warranty* up to 10-yrs
//                           for products & services
//                         </h4>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-lg-4 col-md-6 col-12">
//                     <div className="interior_inner_card">
//                       <img
//                         src="/images/interior/icon2.png"
//                         className="w-100 object-fit-contain"
//                         height={150}
//                         alt="Quality Check Icon"
//                         decoding="async"  loading="lazy" 
//                       />
//                       <div className="pt-3 text-center card-body">
//                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
//                           150+ quality checks to give your home the best
//                         </h4>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-lg-4 col-md-6 col-12">
//                     <div className="interior_inner_card">
//                       <img
//                         src="/images/interior/icon3.png"
//                         className="w-100 object-fit-contain"
//                         height={150}
//                         alt="Installation Icon"
//                         decoding="async"  loading="lazy" 
//                       />
//                       <div className="pt-3 text-center card-body">
//                         <h4 className="px-4 py-3 text-center card-title card_Services_heading">
//                           45-day installation swift kitchens, wardrobes &
//                           storage
//                         </h4>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//       <hr />
//     </MainLayout>
//   );
// }



import { SeoImg } from "@/app/components/SeoImg";
import BackgroundImageWithHeading from "../../components/BackgroundImageWithHeading";
import MainLayout from "../../layouts/MainLayout";
import ServicesRowLeft from "../../components/ServicesRowLeft";
import api from "@/utils/api";
import { defaultAltText, getBackendImageUrl } from "@/utils/helper";
import { visibilityDataAttributes } from "@/utils/deviceVisibility";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { notFound } from "next/navigation";
import { getPageSEO } from "@/utils/getSEO"; // 👈 1. Import getPageSEO
const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const safeTag = (t, fallback) => (HEADING_TAGS.includes(t) ? t : fallback);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";
const parseRecordJson = (value) => {
  if (!value) return {};
  if (typeof value === "object") return value;
  try { return JSON.parse(value); } catch { return {}; }
};

async function getCityMobileBanner(city) {
  try {
    const response = await fetch(`${API_BASE_URL}/cms-content/city_page_media`, { next: { revalidate: 60 } });
    if (!response.ok) return "";
    const raw = await response.json();
    const records = Array.isArray(raw) ? raw : raw ? [raw] : [];
    const record = records.find((entry) => {
      const meta = parseRecordJson(entry?.json_content ?? entry?.jsonContent);
      return String(meta.city_type || "").toLowerCase() === String(city || "").toLowerCase()
        && meta.slot === "mobile_banner";
    });
    if (!record) return "";
    const meta = parseRecordJson(record.json_content ?? record.jsonContent);
    return record.image || record.image_url || meta.image || "";
  } catch {
    return "";
  }
}

// --- GSC FIX: ISR (Update content every hour) ---
export const revalidate = 3600; 

export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


// --- GSC FIX: Generate Metadata for correct Indexing & Canonical ---
export async function generateMetadata({ params }) {
  // Next.js 15+ supplies params as a Promise; await also works with older versions.
  const resolvedParams = await params;
  const city = resolvedParams?.city;
  try {
    // 👈 2. Fetch both City Data and Global SEO Data concurrently
    const [cityRes, seoData] = await Promise.all([
      api.get(`cms-city/${city}`).catch(() => null),
      getPageSEO(`/services-detail/${city}`)
    ]);

    const data = cityRes?.data;

    if (!data) {
      return {
        title: "Service Not Found",
        robots: { index: false, follow: true },
      };
    }

    // 👈 3. Merge canonicals, prioritizing the SEO Tag CMS
    const canonicalUrl = getCanonicalUrl({
      canonicalUrl: seoData?.alternates?.canonical || data?.seo_content?.canonical_url,
      fallbackPath: `/services-detail/${city}`,
    });

    // 👈 4. Return merged metadata
    return {
      title: seoData?.title || data?.seo_content?.meta_title || `${city} Interior Design Services`,
      description: seoData?.description || data?.seo_content?.meta_description,
      keywords: seoData?.keywords || data?.seo_content?.meta_keywords,
      alternates: {
        canonical: canonicalUrl,
      },
      robots: seoData?.robots || getRobotsDirectives(data?.seo_content),
      openGraph: seoData?.openGraph || {
        title: data?.main_title,
        description: data?.main_description?.substring(0, 160),
        images: [data?.location_image || "/images/services/1-min.png"],
      },
      twitter: seoData?.twitter || null,
    };
  } catch (error) {
    return {
      title: "Error",
      robots: { index: false, follow: true },
    };
  }
}

// Helper to fetch data on Server
async function getCityData(city) {
  try {
    const response = await api.get(`cms-city/${city}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching city data: ", error);
    return null;
  }
}

// --- GSC FIX: Converted to Server Component ---
export default async function ServicesDetail({ params }) {
  // Resolve dynamic route params before using the city slug in API requests.
  const resolvedParams = await params;
  const city = resolvedParams?.city;
  
  // 👈 5. Fetch City Data AND SEO Data for the actual page component
  const [pageData, seoData, mobileBanner] = await Promise.all([
    getCityData(city),
    // getPageSEO(`/services-detail/${city}`)
    getPageSEO(`/interior-designers-in-${city}`).catch(() => null),
    getCityMobileBanner(city),
  ]);

  // If API returns no data, return a REAL 404. 
  if (!pageData) {
    notFound();
  }

  // 👈 6. Extract the custom schema if the SEO team added one
  const customSchema = seoData?.custom_schema;
  const citySettings = parseRecordJson(pageData?.city_settings ?? pageData?.city_settings_json);
  const deviceVisibility = citySettings?.sectionVisibility || {};
  const MainTag = safeTag(pageData?.main_title_tag, "h3");
const bannerTag = pageData?.banner_title_tag ? safeTag(pageData.banner_title_tag, "h1") : undefined;

  return (
    <MainLayout>
      {/* 👈 7. Safely inject the Custom Schema into the DOM */}
      {customSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ 
            __html: typeof customSchema === 'string' 
              ? customSchema.replace(/<script[^>]*>/gi, '').replace(/<\/script>/gi, '') 
              : JSON.stringify(customSchema)
          }}
        />
      )}

      <main>
        <style dangerouslySetInnerHTML={{ __html: `
          @media (max-width: 767.98px) { [data-visible-mobile="false"] { display: none !important; } }
          @media (min-width: 768px) and (max-width: 991.98px) { [data-visible-tablet="false"] { display: none !important; } }
          @media (min-width: 992px) { [data-visible-desktop="false"] { display: none !important; } }
        ` }} />
        <div {...visibilityDataAttributes(deviceVisibility.hero)}>
        <BackgroundImageWithHeading
          sectionBgImages={"contact_wrapper services"}
          bgImageUrl={pageData?.banner_image ? getBackendImageUrl(pageData.banner_image) : undefined}
          mobileBgImageUrl={mobileBanner ? getBackendImageUrl(mobileBanner) : (pageData?.mobile_banner_image ? getBackendImageUrl(pageData.mobile_banner_image) : undefined)}
          bgImageAlt={pageData?.banner_image_alt?.trim() || pageData?.banner_title || pageData?.main_title || defaultAltText}
          sectionBgHeading={pageData?.banner_title || pageData?.main_title}
          headingTag={bannerTag}
          secBgHeadingClass="sec_bgheading_lass"
          sectionBgDescription={pageData?.banner_subtitle || ""}
          secBgDesClass={"text-center bg-transparent"}
        />
        </div>
        <section className="my-5 mb-0" {...visibilityDataAttributes(deviceVisibility.mainContent)}>
          <div className="container">
            <div className="mx-0 row justify-content-center">
              <div className="col-lg-8">
                <center>
                  {/* <h3>{pageData?.main_title}</h3> */}
                  <MainTag>{pageData?.main_title}</MainTag>
                  <div
                    className="team_description"
                    dangerouslySetInnerHTML={{
                      __html: pageData?.main_description,
                    }}
                  />

                  <div {...visibilityDataAttributes(deviceVisibility.locationImage)}>
                    <SeoImg
                      src={
                        pageData?.location_image ??
                        "/images/services/1-min.png"
                      }
                      height={500}
                      width={700}
                      alt={pageData?.location_image_alt?.trim() || pageData?.main_title || defaultAltText}
                      className="pt-0 pt-lg-5 w-100 object-fit-contain"
                      decoding="async"  loading="lazy" 
                    />
                  </div>
                </center>
              </div>
            </div>
          </div>
        </section>
        <div {...visibilityDataAttributes(deviceVisibility.sideContent)}>
        <ServicesRowLeft
          column1="col-lg-6"
          ServicesImgUrl={
            pageData?.side_image ?? "/images/services/2-min.png"
          }
          servicesImgAlt={pageData?.side_image_alt?.trim() || pageData?.side_title || defaultAltText}
          servicesImgVisibleOn={citySettings?.sectionVisibility?.sideImage}
          servicesImgClass="interior_img2 mt-5 mt-lg-0"
          column2="col-lg-6"
          ServicesHeading={pageData?.side_title}
          ServicesDescription={pageData?.side_description}
          textBtnServices="Get a free consultation"
          linkBtnServices="/contact"
        />
        </div>
        <section className="pb-3" {...visibilityDataAttributes(deviceVisibility.benefits)}>
          <div className="container">
            <div className="mx-0 row g-4 justify-content-center">
              <div className="col-10">
                <div className="mx-0 row g-4 justify-content-center">
                  {/* Static Cards */}
                  <div className="col-lg-4 col-md-6 col-12">
                    <div className="interior_inner_card">
                      <SeoImg
                        src="/images/interior/icon1.png"
                        className="w-100 object-fit-contain"
                        height={150}
                        alt="Warranty Icon"
                        decoding="async"  loading="lazy" 
                      />
                      <div className="pt-3 text-center card-body">
                        <h4 className="px-4 py-3 text-center card-title card_Services_heading">
                          India&apos;s only full home warranty* up to 10-yrs
                          for products & services
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 col-12">
                    <div className="interior_inner_card">
                      <SeoImg
                        src="/images/interior/icon2.png"
                        className="w-100 object-fit-contain"
                        height={150}
                        alt="Quality Check Icon"
                        decoding="async"  loading="lazy" 
                      />
                      <div className="pt-3 text-center card-body">
                        <h4 className="px-4 py-3 text-center card-title card_Services_heading">
                          150+ quality checks to give your home the best
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 col-12">
                    <div className="interior_inner_card">
                      <SeoImg
                        src="/images/interior/icon3.png"
                        className="w-100 object-fit-contain"
                        height={150}
                        alt="Installation Icon"
                        decoding="async"  loading="lazy" 
                      />
                      <div className="pt-3 text-center card-body">
                        <h4 className="px-4 py-3 text-center card-title card_Services_heading">
                          45-day installation swift kitchens, wardrobes &
                          storage
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <hr />
    </MainLayout>
  );
}