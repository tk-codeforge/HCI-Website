// // "use client";
// // import MainLayout from "../layouts/MainLayout";
// // import PortfolioCard from "../components/PortfolioCard";
// // import BackgroundImageRow from "../components/BackgroundImageRow";
// // import { useEffect, useState } from "react";
// // import api from "@/utils/api";
// // import Head from "next/head";

// // const Designidea = () => {
// //   const [designIdea, setDesignIdea] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [seoData, setSeoData] = useState({});
// //   const [bannerRecord, setBannerRecord] = useState(null);
// //     const [slugMap, setSlugMap] = useState({});

// //   useEffect(() => {
// //     setLoading(true);
// //     const fetchDesignIdea = async () => {
// //       try {
// //         const response = await api.get("/cms-parent-child/award_gallery");
// //         setDesignIdea(response.data);
// //       } catch (err) {
// //         console.error("Error fetching design idea:", err);
// //         setError("Failed to load design ideas. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchDesignIdea();
// //   }, []);

// //     useEffect(() => {
// //     api
// //       .get("/slug-edit/map", { params: { entityType: "design-idea-gallery" } })
// //       .then((res) => setSlugMap(res.data || {}))
// //       .catch(() => {});
// //   }, []);

// //   useEffect(() => {
// //     const fetchSeoData = async () => {
// //       try {
// //         const response = await api.get("/content-manager/slug/award-gallery");
// //         setSeoData(response.data);
// //       } catch (err) {
// //         console.error("Error fetching SEO data:", err);
// //       }
// //     };

// //     fetchSeoData();
// //   }, []);

// //   useEffect(() => {
// //   const fetchBanner = async () => {
// //     try {
// //       const response = await api.get("/cms-gallery-design/manage-banner?key=award_galleries");
// //       setBannerRecord(response.data);
// //     } catch (err) {
// //       console.error("Banner Fetch Error:", err);
// //     }
// //   };
// //   fetchBanner();
// // }, []);

// // const bgHeading = bannerRecord?.banner_heading || "Design Gallery";
// // const bgDescription = bannerRecord?.banner_description || "Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design.";

// //   // Sort records by ID in descending order (newest first)
// //   const sortedDesignIdea = [...designIdea].sort((a, b) => b.id - a.id);

// //   // Get the 8 oldest records
// //   const staticRecords = sortedDesignIdea.slice(-8); // Last 8 records (oldest)

// //   // Get the latest records (excluding the last 8)
// //   const latestRecords = sortedDesignIdea.slice(0, -8); // Everything except last 8
// //     const designIdeaHref = (id) =>
// //     slugMap[id] ? `/design-idea/gallery/${slugMap[id]}` : `/design-idea/gallery?id=${id}`;
// //  console.log('latestRecords',latestRecords);
// //   return (
// //     <div>
// //       <Head>
// //         <title>{seoData?.title ?? "High Creation Interior - Interior Design Gallery"}</title>
// //         <meta name="title" content={seoData?.metaTitle ?? "High Creation Interior - Interior Design Gallery"} />
// //         <meta
// //           name="description"
// //           content={seoData?.metaDescription ?? "Explore Interior Design gallery designed by Top interior designers at High Creation Interior."}
// //         />
// //         <meta
// //           name="keywords"
// //           content={seoData?.metaKeywords ?? "design idea, living room interior, living room design, living room decor"}
// //         />
// //       </Head>
// //       <MainLayout>
// //         <main>
// //           {/* <BackgroundImageRow
// //             sectionBgImages={"contact_wrapper design_gallery_banner"}
// //             sectionBgHeading="Design Gallery"
// //             secBgHeadingClass="sec_bgheading_lass"
// //             sectionBgDescription="Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design."
// //             secBgDesClass="secbgbesclass"
// //           /> */}
// //           {/* <BackgroundImageRow
// //   sectionBgImages={"contact_wrapper design_gallery_banner"}
// //   sectionBgHeading={bgHeading} 
// //   secBgHeadingClass="sec_bgheading_lass"
// //   sectionBgDescription={bgDescription} 
// //   secBgDesClass="secbgbesclass"
// //   bgImageUrl={bannerRecord?.banner_image} 
// // /> */}

// // <BackgroundImageRow
// //   sectionBgImages={"contact_wrapper design_gallery_banner"}
// //   sectionBgHeading={bgHeading}
// //   secBgHeadingClass="sec_bgheading_lass"
// //   sectionBgDescription={bgDescription}
// //   secBgDesClass="secbgbesclass"
// //   bgImageUrl={bannerRecord?.banner_image}
// //             bgImageAlt={bannerRecord?.banner_alt}
// //   headingTag={bannerRecord?.banner_heading_tag || "h1"}
// //   descriptionFontSize={bannerRecord?.banner_description_font_size || 16}
// //   sectionBgHeadingStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
// //   sectionBgDescriptionStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
// // />

// //           {loading ? (
// //             <div className="text-center">Loading...</div>
// //           ) : error ? (
// //             <div className="text-center alert alert-danger">{error}</div>
// //           ) : (
// //             <section className="container my-5">
              
// //                 {/* Check if static records exist */}
// //                 {staticRecords.length > 0 ? (
// //               <div className="row mx-0">
// //                     <div className="col-lg-7">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[0]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg1"}
// //                         portfolioImg={staticRecords[0]?.child_content?.image}
// //                         portfolioTitle={staticRecords[0]?.child_content?.title}
// //                       />
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[1]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg2"}
// //                         portfolioImg={staticRecords[1]?.child_content?.image}
// //                         portfolioTitle={staticRecords[1]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-5">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[2]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg3"}
// //                         portfolioImg={staticRecords[2]?.child_content?.image}
// //                         portfolioTitle={staticRecords[2]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-12">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[3]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg4"}
// //                         portfolioImg={staticRecords[3]?.child_content?.image}
// //                         portfolioTitle={staticRecords[3]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-9">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[4]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg5"}
// //                         portfolioImg={staticRecords[4]?.child_content?.image}
// //                         portfolioTitle={staticRecords[4]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-3">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[5]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg6"}
// //                         portfolioImg={staticRecords[5]?.child_content?.image}
// //                         portfolioTitle={staticRecords[5]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[6]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg7"}
// //                         portfolioImg={staticRecords[6]?.child_content?.image}
// //                         portfolioTitle={staticRecords[6]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[7]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg8"}
// //                         portfolioImg={staticRecords[7]?.child_content?.image}
// //                         portfolioTitle={staticRecords[7]?.child_content?.title}
// //                       />
// //                     </div>
// //                   </div>
// //                 ) : (
// //                   <></>
// //                 )}
             
// //              <div className="row mx-0">
// //                   {latestRecords.map((item) => (
// //                     <div key={item.id} className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(item.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={`portfolioimgall desig_gal_bg8`}
// //                         portfolioImg={item.child_content?.image}
// //                         portfolioTitle={item.child_content?.title}
// //                       />
// //                     </div>
// //                   ))}
// //                 </div>
// //             </section>
// //           )}
// //           <hr className="mt-5" />
// //         </main>
// //       </MainLayout>
// //     </div>
// //   );
// // };

// // export default Designidea;


// // "use client";
// // import MainLayout from "../layouts/MainLayout";
// // import PortfolioCard from "../components/PortfolioCard";
// // import BackgroundImageRow from "../components/BackgroundImageRow";
// // import { useEffect, useState } from "react";
// // import api from "@/utils/api";
// // import Head from "next/head";

// // const Designidea = () => {
// //   const [designIdea, setDesignIdea] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [seoData, setSeoData] = useState({});
// //   const [bannerRecord, setBannerRecord] = useState(null);
// //     const [slugMap, setSlugMap] = useState({});

// //   useEffect(() => {
// //     setLoading(true);
// //     const fetchDesignIdea = async () => {
// //       try {
// //         const response = await api.get("/cms-parent-child/award_gallery");
// //         setDesignIdea(response.data);
// //       } catch (err) {
// //         console.error("Error fetching design idea:", err);
// //         setError("Failed to load design ideas. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchDesignIdea();
// //   }, []);

// //     useEffect(() => {
// //     api
// //       .get("/slug-edit/map", { params: { entityType: "award-gallery-gallery" } })
// //       .then((res) => setSlugMap(res.data || {}))
// //       .catch(() => {});
// //   }, []);

// //   useEffect(() => {
// //     const fetchSeoData = async () => {
// //       try {
// //         const response = await api.get("/content-manager/slug/award-gallery");
// //         setSeoData(response.data);
// //       } catch (err) {
// //         console.error("Error fetching SEO data:", err);
// //       }
// //     };

// //     fetchSeoData();
// //   }, []);

// //   useEffect(() => {
// //   const fetchBanner = async () => {
// //     try {
// //       const response = await api.get("/cms-gallery-design/manage-banner?key=award_galleries");
// //       setBannerRecord(response.data);
// //     } catch (err) {
// //       console.error("Banner Fetch Error:", err);
// //     }
// //   };
// //   fetchBanner();
// // }, []);

// // const bgHeading = bannerRecord?.banner_heading || "Design Gallery";
// // const bgDescription = bannerRecord?.banner_description || "Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design.";

// //   // Sort records by ID in descending order (newest first)
// //   const sortedDesignIdea = [...designIdea].sort((a, b) => b.id - a.id);

// //   // Get the 8 oldest records
// //   const staticRecords = sortedDesignIdea.slice(-8); // Last 8 records (oldest)

// //   // Get the latest records (excluding the last 8)
// //   const latestRecords = sortedDesignIdea.slice(0, -8); // Everything except last 8
// //     const designIdeaHref = (id) =>
// //     slugMap[id] ? `/award-gallery/${slugMap[id]}` : `/award-gallery/gallery?id=${id}`;
// //  console.log('latestRecords',latestRecords);
// //   return (
// //     <div>
// //       <Head>
// //         <title>{seoData?.title ?? "High Creation Interior - Interior Design Gallery"}</title>
// //         <meta name="title" content={seoData?.metaTitle ?? "High Creation Interior - Interior Design Gallery"} />
// //         <meta
// //           name="description"
// //           content={seoData?.metaDescription ?? "Explore Interior Design gallery designed by Top interior designers at High Creation Interior."}
// //         />
// //         <meta
// //           name="keywords"
// //           content={seoData?.metaKeywords ?? "design idea, living room interior, living room design, living room decor"}
// //         />
// //       </Head>
// //       <MainLayout>
// //         <main>
// //           {/* <BackgroundImageRow
// //             sectionBgImages={"contact_wrapper design_gallery_banner"}
// //             sectionBgHeading="Design Gallery"
// //             secBgHeadingClass="sec_bgheading_lass"
// //             sectionBgDescription="Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design."
// //             secBgDesClass="secbgbesclass"
// //           /> */}
// //           {/* <BackgroundImageRow
// //   sectionBgImages={"contact_wrapper design_gallery_banner"}
// //   sectionBgHeading={bgHeading} 
// //   secBgHeadingClass="sec_bgheading_lass"
// //   sectionBgDescription={bgDescription} 
// //   secBgDesClass="secbgbesclass"
// //   bgImageUrl={bannerRecord?.banner_image} 
// // /> */}

// // <BackgroundImageRow
// //   sectionBgImages={"contact_wrapper design_gallery_banner"}
// //   sectionBgHeading={bgHeading}
// //   secBgHeadingClass="sec_bgheading_lass"
// //   sectionBgDescription={bgDescription}
// //   secBgDesClass="secbgbesclass"
// //   bgImageUrl={bannerRecord?.banner_image}
// //             bgImageAlt={bannerRecord?.banner_alt}
// //   headingTag={bannerRecord?.banner_heading_tag || "h1"}
// //   descriptionFontSize={bannerRecord?.banner_description_font_size || 16}
// //   sectionBgHeadingStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
// //   sectionBgDescriptionStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
// // />

// //           {loading ? (
// //             <div className="text-center">Loading...</div>
// //           ) : error ? (
// //             <div className="text-center alert alert-danger">{error}</div>
// //           ) : (
// //             <section className="container my-5">
              
// //                 {/* Check if static records exist */}
// //                 {staticRecords.length > 0 ? (
// //               <div className="row mx-0">
// //                     <div className="col-lg-7">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[0]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg1"}
// //                         portfolioImg={staticRecords[0]?.child_content?.image}
// //                         portfolioTitle={staticRecords[0]?.child_content?.title}
// //                       />
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[1]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg2"}
// //                         portfolioImg={staticRecords[1]?.child_content?.image}
// //                         portfolioTitle={staticRecords[1]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-5">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[2]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg3"}
// //                         portfolioImg={staticRecords[2]?.child_content?.image}
// //                         portfolioTitle={staticRecords[2]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-12">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[3]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg4"}
// //                         portfolioImg={staticRecords[3]?.child_content?.image}
// //                         portfolioTitle={staticRecords[3]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-9">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[4]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg5"}
// //                         portfolioImg={staticRecords[4]?.child_content?.image}
// //                         portfolioTitle={staticRecords[4]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-3">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[5]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg6"}
// //                         portfolioImg={staticRecords[5]?.child_content?.image}
// //                         portfolioTitle={staticRecords[5]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[6]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg7"}
// //                         portfolioImg={staticRecords[6]?.child_content?.image}
// //                         portfolioTitle={staticRecords[6]?.child_content?.title}
// //                       />
// //                     </div>
// //                     <div className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(staticRecords[7]?.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={"portfolioimgall desig_gal_bg8"}
// //                         portfolioImg={staticRecords[7]?.child_content?.image}
// //                         portfolioTitle={staticRecords[7]?.child_content?.title}
// //                       />
// //                     </div>
// //                   </div>
// //                 ) : (
// //                   <></>
// //                 )}
             
// //              <div className="row mx-0">
// //                   {latestRecords.map((item) => (
// //                     <div key={item.id} className="col-lg-6">
// //                       <PortfolioCard
// //                         cardDetailLink={designIdeaHref(item.id)}
// //                         portCard={"card_portfolio portfolio_1"}
// //                         portfolioImgBg={`portfolioimgall desig_gal_bg8`}
// //                         portfolioImg={item.child_content?.image}
// //                         portfolioTitle={item.child_content?.title}
// //                       />
// //                     </div>
// //                   ))}
// //                 </div>
// //             </section>
// //           )}
// //           <hr className="mt-5" />
// //         </main>
// //       </MainLayout>
// //     </div>
// //   );
// // };

// // export default Designidea;



// "use client";
// import MainLayout from "../layouts/MainLayout";
// import PortfolioCard from "../components/PortfolioCard";
// import BackgroundImageRow from "../components/BackgroundImageRow";
// import { useEffect, useState } from "react";
// import api from "@/utils/api";
// import Head from "next/head";
// import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";

// const Designidea = () => {
//   const [designIdea, setDesignIdea] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [seoData, setSeoData] = useState({});
//   const [bannerRecord, setBannerRecord] = useState(null);
//     const [slugMap, setSlugMap] = useState({});

//   useEffect(() => {
//     setLoading(true);
//     const fetchDesignIdea = async () => {
//       try {
//         const response = await api.get("/cms-parent-child/award_gallery");
//         setDesignIdea(response.data);
//       } catch (err) {
//         console.error("Error fetching design idea:", err);
//         setError("Failed to load design ideas. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDesignIdea();
//   }, []);

//     useEffect(() => {
//     let cancelled = false;
//     getGallerySlugMap("award-gallery")
//       .then((map) => {
//         if (!cancelled) setSlugMap(map || {});
//       })
//       .catch(() => {});
//     return () => { cancelled = true; };
//   }, []);

//   useEffect(() => {
//     const fetchSeoData = async () => {
//       try {
//         const response = await api.get("/content-manager/slug/award-gallery");
//         setSeoData(response.data);
//       } catch (err) {
//         console.error("Error fetching SEO data:", err);
//       }
//     };

//     fetchSeoData();
//   }, []);

//   useEffect(() => {
//   const fetchBanner = async () => {
//     try {
//       const response = await api.get("/cms-gallery-design/manage-banner?key=award_galleries");
//       setBannerRecord(response.data);
//     } catch (err) {
//       console.error("Banner Fetch Error:", err);
//     }
//   };
//   fetchBanner();
// }, []);

// const bgHeading = bannerRecord?.banner_heading || "Design Gallery";
// const bgDescription = bannerRecord?.banner_description || "Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design.";

//   // Sort records by ID in descending order (newest first)
//   const sortedDesignIdea = [...designIdea].sort((a, b) => b.id - a.id);

//   // Get the 8 oldest records
//   const staticRecords = sortedDesignIdea.slice(-8); // Last 8 records (oldest)

//   // Get the latest records (excluding the last 8)
//   const latestRecords = sortedDesignIdea.slice(0, -8); // Everything except last 8
//     const designIdeaHref = (id) =>
//     pageGalleryHref("award-gallery", slugMap, id);
//  console.log('latestRecords',latestRecords);
//   return (
//     <div>
//       <Head>
//         <title>{seoData?.title ?? "High Creation Interior - Interior Design Gallery"}</title>
//         <meta name="title" content={seoData?.metaTitle ?? "High Creation Interior - Interior Design Gallery"} />
//         <meta
//           name="description"
//           content={seoData?.metaDescription ?? "Explore Interior Design gallery designed by Top interior designers at High Creation Interior."}
//         />
//         <meta
//           name="keywords"
//           content={seoData?.metaKeywords ?? "design idea, living room interior, living room design, living room decor"}
//         />
//       </Head>
//       <MainLayout>
//         <main>
//           {/* <BackgroundImageRow
//             sectionBgImages={"contact_wrapper design_gallery_banner"}
//             sectionBgHeading="Design Gallery"
//             secBgHeadingClass="sec_bgheading_lass"
//             sectionBgDescription="Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design."
//             secBgDesClass="secbgbesclass"
//           /> */}
//           {/* <BackgroundImageRow
//   sectionBgImages={"contact_wrapper design_gallery_banner"}
//   sectionBgHeading={bgHeading} 
//   secBgHeadingClass="sec_bgheading_lass"
//   sectionBgDescription={bgDescription} 
//   secBgDesClass="secbgbesclass"
//   bgImageUrl={bannerRecord?.banner_image} 
// /> */}

// <BackgroundImageRow
//   sectionBgImages={"contact_wrapper design_gallery_banner"}
//   sectionBgHeading={bgHeading}
//   secBgHeadingClass="sec_bgheading_lass"
//   sectionBgDescription={bgDescription}
//   secBgDesClass="secbgbesclass"
//   bgImageUrl={bannerRecord?.banner_image}
//             bgImageAlt={bannerRecord?.banner_alt}
//   headingTag={bannerRecord?.banner_heading_tag || "h1"}
//   descriptionFontSize={bannerRecord?.banner_description_font_size || 16}
//   sectionBgHeadingStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
//   sectionBgDescriptionStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
// />

//           {loading ? (
//             <div className="text-center">Loading...</div>
//           ) : error ? (
//             <div className="text-center alert alert-danger">{error}</div>
//           ) : (
//             <section className="container my-5">
              
//                 {/* Check if static records exist */}
//                 {staticRecords.length > 0 ? (
//               <div className="row mx-0">
//                     <div className="col-lg-7">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[0]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg1"}
//                         portfolioImg={staticRecords[0]?.child_content?.image}
//                         portfolioTitle={staticRecords[0]?.child_content?.title}
//                       />
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[1]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg2"}
//                         portfolioImg={staticRecords[1]?.child_content?.image}
//                         portfolioTitle={staticRecords[1]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-5">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[2]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg3"}
//                         portfolioImg={staticRecords[2]?.child_content?.image}
//                         portfolioTitle={staticRecords[2]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-12">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[3]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg4"}
//                         portfolioImg={staticRecords[3]?.child_content?.image}
//                         portfolioTitle={staticRecords[3]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-9">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[4]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg5"}
//                         portfolioImg={staticRecords[4]?.child_content?.image}
//                         portfolioTitle={staticRecords[4]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-3">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[5]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg6"}
//                         portfolioImg={staticRecords[5]?.child_content?.image}
//                         portfolioTitle={staticRecords[5]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-6">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[6]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg7"}
//                         portfolioImg={staticRecords[6]?.child_content?.image}
//                         portfolioTitle={staticRecords[6]?.child_content?.title}
//                       />
//                     </div>
//                     <div className="col-lg-6">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(staticRecords[7]?.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={"portfolioimgall desig_gal_bg8"}
//                         portfolioImg={staticRecords[7]?.child_content?.image}
//                         portfolioTitle={staticRecords[7]?.child_content?.title}
//                       />
//                     </div>
//                   </div>
//                 ) : (
//                   <></>
//                 )}
             
//              <div className="row mx-0">
//                   {latestRecords.map((item) => (
//                     <div key={item.id} className="col-lg-6">
//                       <PortfolioCard
//                         cardDetailLink={designIdeaHref(item.id)}
//                         portCard={"card_portfolio portfolio_1"}
//                         portfolioImgBg={`portfolioimgall desig_gal_bg8`}
//                         portfolioImg={item.child_content?.image}
//                         portfolioTitle={item.child_content?.title}
//                       />
//                     </div>
//                   ))}
//                 </div>
//             </section>
//           )}
//           <hr className="mt-5" />
//         </main>
//       </MainLayout>
//     </div>
//   );
// };

// export default Designidea;





"use client";
import { GalleryPageContent } from "../components/GalleryContent";
import MainLayout from "../layouts/MainLayout";
import PortfolioCard from "../components/PortfolioCard";
import BackgroundImageRow from "../components/BackgroundImageRow";
import { useEffect, useState } from "react";
import api from "@/utils/api";
import Head from "next/head";
import { getGallerySlugMap, pageGalleryHref } from "@/utils/slugEdit";

const Designidea = () => {
  const [designIdea, setDesignIdea] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [seoData, setSeoData] = useState({});
  const [bannerRecord, setBannerRecord] = useState(null);
    const [slugMap, setSlugMap] = useState({});

  useEffect(() => {
    setLoading(true);
    const fetchDesignIdea = async () => {
      try {
        const response = await api.get("/cms-parent-child/award_gallery");
        setDesignIdea(response.data);
      } catch (err) {
        console.error("Error fetching design idea:", err);
        setError("Failed to load design ideas. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDesignIdea();
  }, []);

    useEffect(() => {
    let cancelled = false;
    getGallerySlugMap("award-gallery")
      .then((map) => {
        if (!cancelled) setSlugMap(map || {});
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const fetchSeoData = async () => {
      try {
        const response = await api.get("/content-manager/slug/award-gallery");
        setSeoData(response.data);
      } catch (err) {
        console.error("Error fetching SEO data:", err);
      }
    };

    fetchSeoData();
  }, []);

  useEffect(() => {
  const fetchBanner = async () => {
    try {
      const response = await api.get("/cms-gallery-design/manage-banner?key=award_galleries");
      setBannerRecord(response.data);
    } catch (err) {
      console.error("Banner Fetch Error:", err);
    }
  };
  fetchBanner();
}, []);

const bgHeading = bannerRecord?.banner_heading || "Design Gallery";
const bgDescription = bannerRecord?.banner_description || "Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design.";

  // Sort records by ID in descending order (newest first)
  const sortedDesignIdea = [...designIdea].sort((a, b) => b.id - a.id);

  // Get the 8 oldest records
  const staticRecords = sortedDesignIdea.slice(-8); // Last 8 records (oldest)

  // Get the latest records (excluding the last 8)
  const latestRecords = sortedDesignIdea.slice(0, -8); // Everything except last 8
    const designIdeaHref = (id) =>
    pageGalleryHref("award-gallery", slugMap, id);
 console.log('latestRecords',latestRecords);
  return (
    <div>
      <Head>
        <title>{seoData?.title ?? "High Creation Interior - Interior Design Gallery"}</title>
        <meta name="title" content={seoData?.metaTitle ?? "High Creation Interior - Interior Design Gallery"} />
        <meta
          name="description"
          content={seoData?.metaDescription ?? "Explore Interior Design gallery designed by Top interior designers at High Creation Interior."}
        />
        <meta
          name="keywords"
          content={seoData?.metaKeywords ?? "design idea, living room interior, living room design, living room decor"}
        />
      </Head>
      <MainLayout>
        <main>
          {/* <BackgroundImageRow
            sectionBgImages={"contact_wrapper design_gallery_banner"}
            sectionBgHeading="Design Gallery"
            secBgHeadingClass="sec_bgheading_lass"
            sectionBgDescription="Designs That Speak Before Words Do—Explore Our Most Inspiring Creations, spaces that blend beauty, functionality, and timeless design."
            secBgDesClass="secbgbesclass"
          /> */}
          {/* <BackgroundImageRow
  sectionBgImages={"contact_wrapper design_gallery_banner"}
  sectionBgHeading={bgHeading} 
  secBgHeadingClass="sec_bgheading_lass"
  sectionBgDescription={bgDescription} 
  secBgDesClass="secbgbesclass"
  bgImageUrl={bannerRecord?.banner_image} 
/> */}

<BackgroundImageRow
  sectionBgImages={"contact_wrapper design_gallery_banner"}
  sectionBgHeading={bgHeading}
  secBgHeadingClass="sec_bgheading_lass"
  sectionBgDescription={bgDescription}
  secBgDesClass="secbgbesclass"
  bgImageUrl={bannerRecord?.banner_image}
            bgImageAlt={bannerRecord?.banner_alt}
  headingTag={bannerRecord?.banner_heading_tag || "h1"}
  descriptionFontSize={bannerRecord?.banner_description_font_size || 16}
  sectionBgHeadingStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
  sectionBgDescriptionStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
/>

          <GalleryPageContent pageKey="gallery_page_award" />
        {loading ? (
            <div className="text-center">Loading...</div>
          ) : error ? (
            <div className="text-center alert alert-danger">{error}</div>
          ) : (
            <section className="container my-5">
              
                {/* Check if static records exist */}
                {staticRecords.length > 0 ? (
              <div className="row mx-0">
                    <div className="col-lg-7">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[0]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg1"}
                        portfolioImg={staticRecords[0]?.child_content?.image}
                        portfolioTitle={staticRecords[0]?.child_content?.title}
                      />
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[1]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg2"}
                        portfolioImg={staticRecords[1]?.child_content?.image}
                        portfolioTitle={staticRecords[1]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-5">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[2]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg3"}
                        portfolioImg={staticRecords[2]?.child_content?.image}
                        portfolioTitle={staticRecords[2]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-12">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[3]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg4"}
                        portfolioImg={staticRecords[3]?.child_content?.image}
                        portfolioTitle={staticRecords[3]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-9">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[4]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg5"}
                        portfolioImg={staticRecords[4]?.child_content?.image}
                        portfolioTitle={staticRecords[4]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-3">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[5]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg6"}
                        portfolioImg={staticRecords[5]?.child_content?.image}
                        portfolioTitle={staticRecords[5]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-6">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[6]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg7"}
                        portfolioImg={staticRecords[6]?.child_content?.image}
                        portfolioTitle={staticRecords[6]?.child_content?.title}
                      />
                    </div>
                    <div className="col-lg-6">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(staticRecords[7]?.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={"portfolioimgall desig_gal_bg8"}
                        portfolioImg={staticRecords[7]?.child_content?.image}
                        portfolioTitle={staticRecords[7]?.child_content?.title}
                      />
                    </div>
                  </div>
                ) : (
                  <></>
                )}
             
             <div className="row mx-0">
                  {latestRecords.map((item) => (
                    <div key={item.id} className="col-lg-6">
                      <PortfolioCard
                        cardDetailLink={designIdeaHref(item.id)}
                        portCard={"card_portfolio portfolio_1"}
                        portfolioImgBg={`portfolioimgall desig_gal_bg8`}
                        portfolioImg={item.child_content?.image}
                        portfolioTitle={item.child_content?.title}
                      />
                    </div>
                  ))}
                </div>
            </section>
          )}
          <hr className="mt-5" />
        </main>
      </MainLayout>
    </div>
  );
};

export default Designidea;
