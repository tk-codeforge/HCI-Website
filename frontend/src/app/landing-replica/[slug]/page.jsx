// // import { Suspense } from "react";
// // import { notFound } from "next/navigation";
// // import HCILandingPage from "../../design-your-dream-space/HCILandingPage";
// // import EstimatorClient from "../../estimator-for-home/EstimatorClient";
// // import MainLayout from "../../layouts/MainLayout";
// // import BrandPartnersSlider from "@/app/components/BrandPartnersSlider";
// // import ReplicaCustomCode from "../../common/ReplicaCustomCode";
// // import { getCanonicalUrl } from "@/utils/seoHelpers";
// // import { DEFAULT_CONTENT, mergeContent } from "@/utils/hciLandingContent";
// // import { NO_TRACKING_META, applyPhoneOverride, fetchReplicaBySlug, formatIndianPhone } from "@/utils/landingReplica";

// // // Public pages of the replicas. The middleware rewrites /<replica-slug> to /landing-replica/<replica-slug>;
// // // the original pages (/design-your-dream-space and /estimator-for-home) are not involved at all.
// // export const revalidate = 30;

// // const FALLBACK_SEO = {
// //   "design-your-dream-space": {
// //     title: "Creating Better Homes | HC Interior",
// //     description:
// //       "Explore personalised interior design, custom interiors, furniture and décor, and kitchen design with HC Interior across Delhi NCR.",
// //   },
// //   "estimator-for-home": {
// //     title: "Easy-to-Use Interior Designing Cost Calculator | Home Estimator",
// //     description:
// //       "Calculate your interior design costs in minutes! Our easy-to-use interior designing cost calculator helps you estimate and plan your project effectively.",
// //   },
// // };

// // export async function generateMetadata({ params }) {
// //   const { slug } = await params;
// //   const replica = await fetchReplicaBySlug(slug);
// //   if (!replica) return { title: "Page not found", robots: { index: false, follow: false } };

// //   const fallback = FALLBACK_SEO[replica.source_page] || FALLBACK_SEO["design-your-dream-space"];
// //   const title = replica.meta_title || fallback.title;
// //   const description = replica.meta_description || fallback.description;
// //   const canonical = getCanonicalUrl({ fallbackPath: `/${replica.slug}` });
// //   const noindex = replica.noindex === true || replica.noindex === 1;

// //   return {
// //     title,
// //     description,
// //     alternates: { canonical },
// //     robots: { index: !noindex, follow: !noindex },
// //     openGraph: { title, description, url: canonical, type: "website", images: [{ url: "/images/new_hc_logo.png" }] },
// //     // Tells the site-wide Meta Pixel / Google tag loaders not to run on this page.
// //     other: { [NO_TRACKING_META]: "1" },
// //   };
// // }

// // export default async function LandingReplicaPage({ params }) {
// //   const { slug } = await params;
// //   const replica = await fetchReplicaBySlug(slug);
// //   if (!replica) notFound();

// //   const customCode = <ReplicaCustomCode headCode={replica.head_code || ""} bodyCode={replica.body_code || ""} />;

// //   if (replica.source_page === "design-your-dream-space") {
// //     const merged = mergeContent(DEFAULT_CONTENT, replica.page_content);
// //     const content = applyPhoneOverride(merged, replica.phone, replica.whatsapp);
// //     return (
// //       <>
// //         {customCode}
// //         <HCILandingPage content={content} />
// //       </>
// //     );
// //   }

// //   const whatsapp = replica.whatsapp || replica.phone;
// //   return (
// //     <>
// //       {customCode}
// //       <MainLayout
// //         callNumber={`91${replica.phone}`}
// //         whatsappNumber={`91${whatsapp}`}
// //         footerPhones={[formatIndianPhone(replica.phone)]}
// //         showPopup={false}
// //       >
// //         <Suspense fallback={<div className="text-center p-5 mt-5"> </div>}>
// //           <EstimatorClient cms={replica.content} thankYouUrl={null} />
// //         </Suspense>
// //         <BrandPartnersSlider path="/estimator-for-home" />
// //       </MainLayout>
// //     </>
// //   );
// // }



// import { Suspense } from "react";
// import { notFound } from "next/navigation";
// import HCILandingPage from "../../design-your-dream-space/HCILandingPage";
// import EstimatorClient from "../../estimator-for-home/EstimatorClient";
// import MainLayout from "../../layouts/MainLayout";
// import BrandPartnersSlider from "@/app/components/BrandPartnersSlider";
// import ReplicaCustomCode from "../../common/ReplicaCustomCode";
// import { getCanonicalUrl } from "@/utils/seoHelpers";
// import { DEFAULT_CONTENT, mergeContent } from "@/utils/hciLandingContent";
// import { NO_TRACKING_META, applyPhoneOverride, fetchReplicaBySlug, formatIndianPhone } from "@/utils/landingReplica";

// // Public pages of the replicas. The middleware rewrites /<replica-slug> to /landing-replica/<replica-slug>;
// // the original pages (/design-your-dream-space and /estimator-for-home) are not involved at all.
// export const revalidate = 30;

// const FALLBACK_SEO = {
//   "design-your-dream-space": {
//     title: "Creating Better Homes | HC Interior",
//     description:
//       "Explore personalised interior design, custom interiors, furniture and décor, and kitchen design with HC Interior across Delhi NCR.",
//   },
//   "estimator-for-home": {
//     title: "Easy-to-Use Interior Designing Cost Calculator | Home Estimator",
//     description:
//       "Calculate your interior design costs in minutes! Our easy-to-use interior designing cost calculator helps you estimate and plan your project effectively.",
//   },
// };

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const replica = await fetchReplicaBySlug(slug);
//   if (!replica) return { title: "Page not found", robots: { index: false, follow: false } };

//   const fallback = FALLBACK_SEO[replica.source_page] || FALLBACK_SEO["design-your-dream-space"];
//   const title = replica.meta_title || fallback.title;
//   const description = replica.meta_description || fallback.description;
//   const canonical = getCanonicalUrl({ fallbackPath: `/${replica.slug}` });
//   const noindex = replica.noindex === true || replica.noindex === 1;

//   return {
//     title,
//     description,
//     alternates: { canonical },
//     robots: { index: !noindex, follow: !noindex },
//     openGraph: { title, description, url: canonical, type: "website", images: [{ url: "/images/new_hc_logo.png" }] },
//     // Tells the site-wide Meta Pixel / Google tag loaders not to run on this page.
//     other: { [NO_TRACKING_META]: "1" },
//   };
// }

// export default async function LandingReplicaPage({ params }) {
//   const { slug } = await params;
//   const replica = await fetchReplicaBySlug(slug);
//   if (!replica) notFound();

//   const customCode = (
//     <ReplicaCustomCode
//       headCode={replica.head_code || ""}
//       bodyCode={replica.body_code || ""}
//       tracking={{
//         googleAnalyticsEnabled: replica.google_analytics_enabled,
//         googleAnalyticsCode: replica.google_analytics_code || "",
//         metaPixelEnabled: replica.meta_pixel_enabled,
//         metaPixelCode: replica.meta_pixel_code || "",
//         conversionApiEnabled: replica.conversion_api_enabled,
//         conversionApiCode: replica.conversion_api_code || "",
//       }}
//     />
//   );

//   if (replica.source_page === "design-your-dream-space") {
//     const merged = mergeContent(DEFAULT_CONTENT, replica.page_content);
//     const content = applyPhoneOverride(merged, replica.phone, replica.whatsapp);
//     return (
//       <>
//         {customCode}
//         <HCILandingPage content={content} />
//       </>
//     );
//   }

//   const whatsapp = replica.whatsapp || replica.phone;
//   return (
//     <>
//       {customCode}
//       <MainLayout
//         callNumber={`91${replica.phone}`}
//         whatsappNumber={`91${whatsapp}`}
//         footerPhones={[formatIndianPhone(replica.phone)]}
//         showPopup={false}
//       >
//         <Suspense fallback={<div className="text-center p-5 mt-5"> </div>}>
//           <EstimatorClient cms={replica.content} thankYouUrl={null} />
//         </Suspense>
//         <BrandPartnersSlider path="/estimator-for-home" />
//       </MainLayout>
//     </>
//   );
// }




// import { Suspense } from "react";
// import { notFound } from "next/navigation";
// import HCILandingPage from "../../design-your-dream-space/HCILandingPage";
// import EstimatorClient from "../../estimator-for-home/EstimatorClient";
// import MainLayout from "../../layouts/MainLayout";
// import BrandPartnersSlider from "@/app/components/BrandPartnersSlider";
// import ReplicaCustomCode from "../../common/ReplicaCustomCode";
// import { getCanonicalUrl } from "@/utils/seoHelpers";
// import { DEFAULT_CONTENT, mergeContent } from "@/utils/hciLandingContent";
// import { NO_TRACKING_META, applyPhoneOverride, fetchReplicaBySlug, formatIndianPhone } from "@/utils/landingReplica";

// // Public pages of the replicas. The middleware rewrites /<replica-slug> to /landing-replica/<replica-slug>;
// // the original pages (/design-your-dream-space and /estimator-for-home) are not involved at all.
// export const revalidate = 30;

// const FALLBACK_SEO = {
//   "design-your-dream-space": {
//     title: "Creating Better Homes | HC Interior",
//     description:
//       "Explore personalised interior design, custom interiors, furniture and décor, and kitchen design with HC Interior across Delhi NCR.",
//   },
//   "estimator-for-home": {
//     title: "Easy-to-Use Interior Designing Cost Calculator | Home Estimator",
//     description:
//       "Calculate your interior design costs in minutes! Our easy-to-use interior designing cost calculator helps you estimate and plan your project effectively.",
//   },
// };

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const replica = await fetchReplicaBySlug(slug);
//   if (!replica) return { title: "Page not found", robots: { index: false, follow: false } };

//   const fallback = FALLBACK_SEO[replica.source_page] || FALLBACK_SEO["design-your-dream-space"];
//   const title = replica.meta_title || fallback.title;
//   const description = replica.meta_description || fallback.description;
//   const canonical = getCanonicalUrl({ fallbackPath: `/${replica.slug}` });
//   const noindex = replica.noindex === true || replica.noindex === 1;

//   return {
//     title,
//     description,
//     alternates: { canonical },
//     robots: { index: !noindex, follow: !noindex },
//     openGraph: { title, description, url: canonical, type: "website", images: [{ url: "/images/new_hc_logo.png" }] },
//     // Tells the site-wide Meta Pixel / Google tag loaders not to run on this page.
//     other: { [NO_TRACKING_META]: "1" },
//   };
// }

// export default async function LandingReplicaPage({ params }) {
//   const { slug } = await params;
//   const replica = await fetchReplicaBySlug(slug);
//   if (!replica) notFound();

//   const customCode = <ReplicaCustomCode headCode={replica.head_code || ""} bodyCode={replica.body_code || ""} />;

//   if (replica.source_page === "design-your-dream-space") {
//     const merged = mergeContent(DEFAULT_CONTENT, replica.page_content);
//     const content = applyPhoneOverride(merged, replica.phone, replica.whatsapp);
//     return (
//       <>
//         {customCode}
//         <HCILandingPage content={content} />
//       </>
//     );
//   }

//   const whatsapp = replica.whatsapp || replica.phone;
//   return (
//     <>
//       {customCode}
//       <MainLayout
//         callNumber={`91${replica.phone}`}
//         whatsappNumber={`91${whatsapp}`}
//         footerPhones={[formatIndianPhone(replica.phone)]}
//         showPopup={false}
//       >
//         <Suspense fallback={<div className="text-center p-5 mt-5"> </div>}>
//           <EstimatorClient cms={replica.content} thankYouUrl={replica.thank_you_redirect_url || null} />
//         </Suspense>
//         <BrandPartnersSlider path="/estimator-for-home" />
//       </MainLayout>
//     </>
//   );
// }



import { Suspense } from "react";
import { notFound } from "next/navigation";
import HCILandingPage from "../../design-your-dream-space/HCILandingPage";
import EstimatorClient from "../../estimator-for-home/EstimatorClient";
import MainLayout from "../../layouts/MainLayout";
import BrandPartnersSlider from "@/app/components/BrandPartnersSlider";
import ReplicaCustomCode from "../../common/ReplicaCustomCode";
import { getCanonicalUrl } from "@/utils/seoHelpers";
import { DEFAULT_CONTENT, mergeContent } from "@/utils/hciLandingContent";
import { NO_TRACKING_META, applyPhoneOverride, fetchReplicaBySlug, formatIndianPhone } from "@/utils/landingReplica";

// Public pages of the replicas. The middleware rewrites /<replica-slug> to /landing-replica/<replica-slug>;
// the original pages (/design-your-dream-space and /estimator-for-home) are not involved at all.
export const revalidate = 30;

const FALLBACK_SEO = {
  "design-your-dream-space": {
    title: "Creating Better Homes | HC Interior",
    description:
      "Explore personalised interior design, custom interiors, furniture and décor, and kitchen design with HC Interior across Delhi NCR.",
  },
  "estimator-for-home": {
    title: "Easy-to-Use Interior Designing Cost Calculator | Home Estimator",
    description:
      "Calculate your interior design costs in minutes! Our easy-to-use interior designing cost calculator helps you estimate and plan your project effectively.",
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const replica = await fetchReplicaBySlug(slug);
  if (!replica) return { title: "Page not found", robots: { index: false, follow: false } };

  const fallback = FALLBACK_SEO[replica.source_page] || FALLBACK_SEO["design-your-dream-space"];
  const title = replica.meta_title || fallback.title;
  const description = replica.meta_description || fallback.description;
  const canonical = getCanonicalUrl({ fallbackPath: `/${replica.slug}` });
  const noindex = replica.noindex === true || replica.noindex === 1;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: !noindex, follow: !noindex },
    openGraph: { title, description, url: canonical, type: "website", images: [{ url: "/images/new_hc_logo.png" }] },
    // Tells the site-wide Meta Pixel / Google tag loaders not to run on this page.
    other: { [NO_TRACKING_META]: "1" },
  };
}

export default async function LandingReplicaPage({ params }) {
  const { slug } = await params;
  const replica = await fetchReplicaBySlug(slug);
  if (!replica) notFound();

  const customCode = (
    <ReplicaCustomCode
      headCode={replica.head_code || ""}
      bodyCode={replica.body_code || ""}
      restrictPixelEvents
      tracking={{
        googleAnalyticsEnabled: replica.google_analytics_enabled,
        googleAnalyticsCode: replica.google_analytics_code || "",
        metaPixelEnabled: replica.meta_pixel_enabled,
        metaPixelCode: replica.meta_pixel_code || "",
        conversionApiEnabled: replica.conversion_api_enabled,
        conversionApiCode: replica.conversion_api_code || "",
      }}
    />
  );

  if (replica.source_page === "design-your-dream-space") {
    const merged = mergeContent(DEFAULT_CONTENT, replica.page_content);
    const content = applyPhoneOverride(merged, replica.phone, replica.whatsapp);
    return (
      <>
        {customCode}
        <HCILandingPage content={content} thankYouUrl={replica.thank_you_redirect_url || null} />
      </>
    );
  }

  const whatsapp = replica.whatsapp || replica.phone;
  return (
    <>
      {customCode}
      <MainLayout
        callNumber={`91${replica.phone}`}
        whatsappNumber={`91${whatsapp}`}
        footerPhones={[formatIndianPhone(replica.phone)]}
        showPopup={false}
      >
        <Suspense fallback={<div className="text-center p-5 mt-5"> </div>}>
          <EstimatorClient cms={replica.content} thankYouUrl={replica.thank_you_redirect_url || null} autoRedirectOnSubmit={Boolean(replica.thank_you_redirect_url)} />
        </Suspense>
        <BrandPartnersSlider path="/estimator-for-home" />
      </MainLayout>
    </>
  );
}
