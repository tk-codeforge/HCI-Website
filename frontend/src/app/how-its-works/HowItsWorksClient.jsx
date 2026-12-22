// // import React from "react";
// // import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";
// // import HashScroll from "./HashScroll";
// // import { canOptimize, optimizedUrl, optimizedSrcSet } from "@/utils/optimizedImage";

// // // No "use client": this renders on the server, so the steps, the CMS HTML and the CSS are
// // // not hydrated or duplicated in the JS payload. Only <HashScroll /> runs in the browser.

// // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // const hasHtml = (s) => /<[a-z][\s\S]*>/i.test(s || "");

// // // Expected ratio of the step illustrations. Only reserves space until the image has
// // // loaded (the real ratio takes over afterwards).
// // const STEP_IMAGE_RATIO = "1 / 1";

// // // Resized through /_next/image, space reserved while loading, only the first (above the
// // // fold) image is eager + high priority, the rest are lazy.
// // function StepImage({ src, alt, size, priority }) {
// //   const optimizable = canOptimize(src);
// //   return (
// //     <img
// //       src={optimizable ? optimizedUrl(src, 640) : src}
// //       srcSet={optimizedSrcSet(src, [384, 640, 828, 1080])}
// //       sizes={optimizable ? "(max-width: 767px) 280px, 450px" : undefined}
// //       alt={alt}
// //       className="step-img"
// //       width={800}
// //       height={800}
// //       style={{
// //         width: size ? size + "%" : "100%",
// //         aspectRatio: `auto ${STEP_IMAGE_RATIO}`,
// //       }}
// //       loading={priority ? "eager" : "lazy"}
// //       fetchPriority={priority ? "high" : undefined}
// //       decoding="async"
// //     />
// //   );
// // }

// // const css = `
// //   .how-it-works-section {
// //     overflow: hidden;
// //     background-color: #ffffff;
// //   }
// //   .step-row-wrapper { padding: 4rem 0; }
// //   .step-row-light { background-color: #ffffff; }
// //   .step-row-light .step-title { color: #222222; }
// //   .step-row-light .step-list li { color: #555555; }
// //   .step-row-dark { background-color: #1a1a1a; }
// //   .step-row-dark .step-title { color: #ffffff !important; }
// //   .step-row-dark .step-list li { color: #e0e0e0; }
// //   .step-badge {
// //     display: inline-block;
// //     background-color: rgba(255, 145, 77, 0.1);
// //     color: #ff914d;
// //     font-family: var(--font-outfit), sans-serif;
// //     font-weight: 700;
// //     font-size: 0.9rem;
// //     letter-spacing: 2px;
// //     text-transform: uppercase;
// //     padding: 8px 20px;
// //     border-radius: 50px;
// //     margin-bottom: 1rem;
// //     border: 1px solid rgba(255, 145, 77, 0.3);
// //   }
// //   .step-title {
// //     font-family: var(--font-outfit), sans-serif;
// //     font-size: 2.2rem;
// //     font-weight: 700;
// //     margin-bottom: 1.5rem;
// //     line-height: 1.2;
// //   }
// //   .step-list { list-style: none; padding: 0; margin: 0; }
// //   .step-list li,
// //   .step-desc ul li {
// //     position: relative;
// //     padding-left: 35px;
// //     margin-bottom: 1rem;
// //     font-family: var(--font-poppins), sans-serif;
// //     font-size: 1.05rem;
// //     line-height: 1.6;
// //   }
// //   .step-list li::before,
// //   .step-desc ul li::before,
// //   .step-desc p:has(img[alt="Tick icon"])::before {
// //     content: '✔';
// //     position: absolute;
// //     left: 0;
// //     top: 2px;
// //     color: #ff914d;
// //     font-size: 1.1rem;
// //     background: rgba(255, 145, 77, 0.15);
// //     width: 24px;
// //     height: 24px;
// //     display: flex;
// //     align-items: center;
// //     justify-content: center;
// //     border-radius: 50%;
// //   }
// //   .step-img-container { text-align: center; padding: 1rem; }
// //   .step-img {
// //     width: 100%;
// //     max-width: 450px;
// //     height: auto;
// //     object-fit: contain;
// //     transition: transform 0.4s ease;
// //   }
// //   .step-img:hover { transform: translateY(-10px); }
// //   .how-it-works-section .force-white-heading {
// //     color: var(--hiw-heading-color, #ffffff) !important;
// //     text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
// //   }
// //   .how-it-works-section .text-center.bg-transparent {
// //     color: var(--hiw-description-color, #ffffff) !important;
// //     text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
// //   }
// //   /* The banner picture is drawn by the <img> inside the section, so the section's CSS
// //      background is switched off to avoid downloading/painting the same image twice. */
// //   .how-it-works-section.hiw-custom-bg .contact_wrapper.services {
// //     background-image: none !important;
// //   }

// //   .step-desc {
// //     font-family: var(--font-poppins), sans-serif;
// //     font-size: 1.05rem;
// //     line-height: 1.6;
// //   }
// //   .step-desc p { margin: 0 0 1rem; }
// //   .step-row-light .step-desc { color: #555555; }
// //   .step-row-dark .step-desc { color: #e0e0e0; }
// //   .step-desc ul { list-style: none; padding: 0; margin: 0 0 1rem; }
// //   /* Tick button lines: draw the same badge and hide the image */
// //   .step-desc p:has(img[alt="Tick icon"]) { position: relative; padding-left: 35px; margin-bottom: 1rem; }
// //   .step-desc p:has(img[alt="Tick icon"]) img[alt="Tick icon"] { display: none; }

// //   @media (max-width: 767px) {
// //     .step-row-wrapper { padding: 3rem 0; }
// //     .step-title { font-size: 1.6rem; }
// //     .step-list li { font-size: 0.95rem; margin-bottom: 0.8rem; }
// //     .step-desc, .step-desc ul li { font-size: 0.95rem; }
// //     .step-img { max-width: 280px; }
// //   }
// // `;

// // export default function HowItsWorksClient({ displaySteps, bannerData }) {
// //   const hasCustomBg =
// //     Boolean(bannerData.image) && bannerData.image !== "contact_wrapper services";

// //   return (
// //     <>
// //       <style dangerouslySetInnerHTML={{ __html: css }} />
// //       <HashScroll />

// //       <main
// //         className={`how-it-works-section ${hasCustomBg ? "hiw-custom-bg" : ""}`}
// //         style={{
// //           "--hiw-heading-color": bannerData.headingColor || "#ffffff",
// //           "--hiw-description-color": bannerData.descriptionColor || "#ffffff",
// //         }}
// //       >
// //         <BackgroundImageWithHeading
// //           sectionBgImages={"contact_wrapper services"}
// //           sectionBgHeading={bannerData.heading}
// //           headingTag={safeTag(bannerData.headingTag, "h1")}
// //           descriptionFontSize={bannerData.descriptionSize}
// //           secBgHeadingClass="sec_bgheading_lass force-white-heading"
// //           sectionBgDescription={bannerData.description}
// //           secBgDesClass={"text-center bg-transparent"}
// //           bgImageUrl={hasCustomBg ? bannerData.image : undefined}
// //           bgImageAlt={bannerData.imageAlt || bannerData.heading}
// //         />

// //         {displaySteps.map((step, index) => {
// //           const isImageLeft = index % 2 === 0;
// //           const isDarkTheme = index % 2 !== 0;

// //           const isHtmlDesc = hasHtml(step.description);
// //           const pointsToRender = isHtmlDesc
// //             ? []
// //             : step.points
// //               ? step.points
// //               : step.description
// //                 ? step.description.split("\n").filter((p) => p.trim() !== "")
// //                 : [];

// //           const stepNumDisplay =
// //             step.stepNumber || (index + 1 < 10 ? "0" + (index + 1) : index + 1);
// //           const targetId = step.id || `step-${index + 1}`;
// //           const StepTag = safeTag(step.headingTag, "h2");

// //           return (
// //             <div
// //               className={`step-row-wrapper ${isDarkTheme ? "step-row-dark" : "step-row-light"}`}
// //               id={targetId}
// //               key={index}
// //             >
// //               <div className="container">
// //                 <div className="row align-items-center">
// //                   {/* IMAGE COLUMN */}
// //                   <div className={`col-12 col-md-5 ${isImageLeft ? "order-1 order-md-1" : "order-1 order-md-2"}`}>
// //                     <div className="step-img-container">
// //                       <StepImage
// //                         src={step.img || step.image}
// //                         alt={step.image_alt || step.title || ""}
// //                         size={step.image_size}
// //                         priority={index === 0}
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* SPACING COLUMN FOR DESKTOP */}
// //                   <div className="d-none d-md-block col-md-1 order-md-1"></div>

// //                   {/* TEXT COLUMN */}
// //                   <div className={`col-12 col-md-6 mt-4 mt-md-0 ${isImageLeft ? "order-2 order-md-2" : "order-2 order-md-1"}`}>
// //                     <div className="step-content px-2 px-md-0">
// //                       <span className="step-badge">Step {stepNumDisplay}</span>

// //                       <StepTag className="step-title">{step.title}</StepTag>

// //                       {isHtmlDesc ? (
// //                         <div
// //                           className="step-desc"
// //                           dangerouslySetInnerHTML={{ __html: step.descriptionHtml || "" }}
// //                         />
// //                       ) : (
// //                         <ul className="step-list">
// //                           {pointsToRender.map((point, i) => (
// //                             <li key={i}>{point}</li>
// //                           ))}
// //                         </ul>
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </main>
// //     </>
// //   );
// // }



// import React from "react";
// import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";
// import HashScroll from "./HashScroll";
// import { canOptimize, optimizedUrl, optimizedSrcSet } from "@/utils/optimizedImage";

// // No "use client": this renders on the server, so the steps, the CMS HTML and the CSS are
// // not hydrated or duplicated in the JS payload. Only <HashScroll /> runs in the browser.

// const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// const hasHtml = (s) => /<[a-z][\s\S]*>/i.test(s || "");

// // Expected ratio of the step illustrations. Only reserves space until the image has
// // loaded (the real ratio takes over afterwards).
// const STEP_IMAGE_RATIO = "1 / 1";

// // Resized through /_next/image, space reserved while loading, only the first (above the
// // fold) image is eager + high priority, the rest are lazy.
// function StepImage({ src, alt, size, priority }) {
//   const optimizable = canOptimize(src);
//   return (
//     <img
//       src={optimizable ? optimizedUrl(src, 640) : src}
//       srcSet={optimizedSrcSet(src, [384, 640, 828, 1080])}
//       sizes={optimizable ? "(max-width: 767px) 280px, 450px" : undefined}
//       alt={alt}
//       className="step-img"
//       width={800}
//       height={800}
//       style={{
//         width: size ? size + "%" : "100%",
//         aspectRatio: `auto ${STEP_IMAGE_RATIO}`,
//       }}
//       loading={priority ? "eager" : "lazy"}
//       fetchPriority={priority ? "high" : undefined}
//       decoding="async"
//     />
//   );
// }

// const css = `
//   .how-it-works-section {
//     overflow: hidden;
//     background-color: #ffffff;
//   }
//   .step-row-wrapper { padding: 4rem 0; }
//   .step-row-light { background-color: #ffffff; }
//   .step-row-light .step-title { color: #222222; }
//   .step-row-light .step-list li { color: #555555; }
//   .step-row-dark { background-color: #1a1a1a; }
//   .step-row-dark .step-title { color: #ffffff !important; }
//   .step-row-dark .step-list li { color: #e0e0e0; }
//   .step-badge {
//     display: inline-block;
//     background-color: rgba(255, 145, 77, 0.1);
//     color: #ff914d;
//     font-family: var(--dynamic-heading-font), sans-serif;
//     font-weight: 700;
//     font-size: 0.9rem;
//     letter-spacing: 2px;
//     text-transform: uppercase;
//     padding: 8px 20px;
//     border-radius: 50px;
//     margin-bottom: 1rem;
//     border: 1px solid rgba(255, 145, 77, 0.3);
//   }
//   .step-title {
//     font-family: var(--dynamic-heading-font), sans-serif;
//     font-size: 2.2rem;
//     font-weight: 700;
//     margin-bottom: 1.5rem;
//     line-height: 1.2;
//   }
//   .step-list { list-style: none; padding: 0; margin: 0; }
//   .step-list li,
//   .step-desc ul li {
//     position: relative;
//     padding-left: 35px;
//     margin-bottom: 1rem;
//     font-family: var(--dynamic-paragraph-font), sans-serif;
//     font-size: 1.05rem;
//     line-height: 1.6;
//   }
//   .step-list li::before,
//   .step-desc ul li::before,
//   .step-desc p:has(img[alt="Tick icon"])::before {
//     content: '✔';
//     position: absolute;
//     left: 0;
//     top: 2px;
//     color: #ff914d;
//     font-size: 1.1rem;
//     background: rgba(255, 145, 77, 0.15);
//     width: 24px;
//     height: 24px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     border-radius: 50%;
//   }
//   .step-img-container { text-align: center; padding: 1rem; }
//   .step-img {
//     width: 100%;
//     max-width: 450px;
//     height: auto;
//     object-fit: contain;
//     transition: transform 0.4s ease;
//   }
//   .step-img:hover { transform: translateY(-10px); }
//   .how-it-works-section .force-white-heading {
//     color: var(--hiw-heading-color, #ffffff) !important;
//     text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
//   }
//   .how-it-works-section .text-center.bg-transparent {
//     color: var(--hiw-description-color, #ffffff) !important;
//     text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
//   }
//   /* The banner picture is drawn by the <img> inside the section, so the section's CSS
//      background is switched off to avoid downloading/painting the same image twice. */
//   .how-it-works-section.hiw-custom-bg .contact_wrapper.services {
//     background-image: none !important;
//   }

//   .step-desc {
//     font-family: var(--dynamic-paragraph-font), sans-serif;
//     font-size: 1.05rem;
//     line-height: 1.6;
//   }
//   .step-desc p { margin: 0 0 1rem; }
//   .step-row-light .step-desc { color: #555555; }
//   .step-row-dark .step-desc { color: #e0e0e0; }
//   .step-desc ul { list-style: none; padding: 0; margin: 0 0 1rem; }
//   /* Tick button lines: draw the same badge and hide the image */
//   .step-desc p:has(img[alt="Tick icon"]) { position: relative; padding-left: 35px; margin-bottom: 1rem; }
//   .step-desc p:has(img[alt="Tick icon"]) img[alt="Tick icon"] { display: none; }

//   @media (max-width: 767px) {
//     .step-row-wrapper { padding: 3rem 0; }
//     .step-title { font-size: 1.6rem; }
//     .step-list li { font-size: 0.95rem; margin-bottom: 0.8rem; }
//     .step-desc, .step-desc ul li { font-size: 0.95rem; }
//     .step-img { max-width: 280px; }
//   }
// `;

// export default function HowItsWorksClient({ displaySteps, bannerData }) {
//   const hasCustomBg =
//     Boolean(bannerData.image) && bannerData.image !== "contact_wrapper services";

//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: css }} />
//       <HashScroll />

//       <main
//         className={`how-it-works-section ${hasCustomBg ? "hiw-custom-bg" : ""}`}
//         style={{
//           "--hiw-heading-color": bannerData.headingColor || "#ffffff",
//           "--hiw-description-color": bannerData.descriptionColor || "#ffffff",
//         }}
//       >
//         <BackgroundImageWithHeading
//           sectionBgImages={"contact_wrapper services"}
//           sectionBgHeading={bannerData.heading}
//           headingTag={safeTag(bannerData.headingTag, "h1")}
//           descriptionFontSize={bannerData.descriptionSize}
//           secBgHeadingClass="sec_bgheading_lass force-white-heading"
//           sectionBgDescription={bannerData.description}
//           secBgDesClass={"text-center bg-transparent"}
//           bgImageUrl={hasCustomBg ? bannerData.image : undefined}
//           bgImageAlt={bannerData.imageAlt || bannerData.heading}
//         />

//         {displaySteps.map((step, index) => {
//           const isImageLeft = index % 2 === 0;
//           const isDarkTheme = index % 2 !== 0;

//           const isHtmlDesc = hasHtml(step.description);
//           const pointsToRender = isHtmlDesc
//             ? []
//             : step.points
//               ? step.points
//               : step.description
//                 ? step.description.split("\n").filter((p) => p.trim() !== "")
//                 : [];

//           const stepNumDisplay =
//             step.stepNumber || (index + 1 < 10 ? "0" + (index + 1) : index + 1);
//           const targetId = step.id || `step-${index + 1}`;
//           const StepTag = safeTag(step.headingTag, "h2");

//           return (
//             <div
//               className={`step-row-wrapper ${isDarkTheme ? "step-row-dark" : "step-row-light"}`}
//               id={targetId}
//               key={index}
//             >
//               <div className="container">
//                 <div className="row align-items-center">
//                   {/* IMAGE COLUMN */}
//                   <div className={`col-12 col-md-5 ${isImageLeft ? "order-1 order-md-1" : "order-1 order-md-2"}`}>
//                     <div className="step-img-container">
//                       <StepImage
//                         src={step.img || step.image}
//                         alt={step.image_alt || step.title || ""}
//                         size={step.image_size}
//                         priority={index === 0}
//                       />
//                     </div>
//                   </div>

//                   {/* SPACING COLUMN FOR DESKTOP */}
//                   <div className="d-none d-md-block col-md-1 order-md-1"></div>

//                   {/* TEXT COLUMN */}
//                   <div className={`col-12 col-md-6 mt-4 mt-md-0 ${isImageLeft ? "order-2 order-md-2" : "order-2 order-md-1"}`}>
//                     <div className="step-content px-2 px-md-0">
//                       <span className="step-badge">Step {stepNumDisplay}</span>

//                       <StepTag className="step-title">{step.title}</StepTag>

//                       {isHtmlDesc ? (
//                         <div
//                           className="step-desc"
//                           dangerouslySetInnerHTML={{ __html: step.descriptionHtml || "" }}
//                         />
//                       ) : (
//                         <ul className="step-list">
//                           {pointsToRender.map((point, i) => (
//                             <li key={i}>{point}</li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </main>
//     </>
//   );
// }




import { SeoImg } from "@/app/components/SeoImg";
import React from "react";
import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";
import HashScroll from "./HashScroll";
import { canOptimize, optimizedUrl, optimizedSrcSet } from "@/utils/optimizedImage";

// No "use client": this renders on the server, so the steps, the CMS HTML and the CSS are
// not hydrated or duplicated in the JS payload. Only <HashScroll /> runs in the browser.

const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
const hasHtml = (s) => /<[a-z][\s\S]*>/i.test(s || "");

// Expected ratio of the step illustrations. Only reserves space until the image has
// loaded (the real ratio takes over afterwards).
const STEP_IMAGE_RATIO = "1 / 1";

// Resized through /_next/image, space reserved while loading, only the first (above the
// fold) image is eager + high priority, the rest are lazy.
function StepImage({ src, alt, size, priority }) {
  const optimizable = canOptimize(src);
  return (
    <SeoImg
      src={optimizable ? optimizedUrl(src, 640) : src}
      srcSet={optimizedSrcSet(src, [384, 640, 828, 1080])}
      sizes={optimizable ? "(max-width: 767px) 280px, 450px" : undefined}
      alt={alt}
      className="step-img"
      width={800}
      height={800}
      style={{
        width: size ? size + "%" : "100%",
        aspectRatio: `auto ${STEP_IMAGE_RATIO}`,
      }}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

const css = `
  .how-it-works-section {
    overflow: hidden;
    background-color: #ffffff;
  }
  .step-row-wrapper { padding: 4rem 0; }
  .step-row-light { background-color: #ffffff; }
  .step-row-light .step-title { color: #222222; }
  .step-row-light .step-list li { color: #555555; }
  .step-row-dark { background-color: #1a1a1a; }
  .step-row-dark .step-title { color: #ffffff !important; }
  .step-row-dark .step-list li { color: #e0e0e0; }
  .step-badge {
    display: inline-block;
    background-color: rgba(255, 145, 77, 0.1);
    color: #ff914d;
    font-family: var(--dynamic-heading-font), sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 8px 20px;
    border-radius: 50px;
    margin-bottom: 1rem;
    border: 1px solid rgba(255, 145, 77, 0.3);
  }
  .step-title {
    font-family: var(--dynamic-heading-font), sans-serif;
    font-size: 2.2rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    line-height: 1.2;
  }
  .step-list { list-style: none; padding: 0; margin: 0; }
  .step-list li,
  .step-desc ul li {
    position: relative;
    padding-left: 35px;
    margin-bottom: 1rem;
    font-family: var(--dynamic-paragraph-font), sans-serif;
    font-size: 1.05rem;
    line-height: 1.6;
  }
  .step-list li::before,
  .step-desc ul li::before,
  .step-desc p:has(img[alt="Tick icon"])::before {
    content: '✔';
    position: absolute;
    left: 0;
    top: 2px;
    color: #ff914d;
    font-size: 1.1rem;
    background: rgba(255, 145, 77, 0.15);
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }
  .step-img-container { text-align: center; padding: 1rem; }
  .step-img {
    width: 100%;
    max-width: 450px;
    height: auto;
    object-fit: contain;
    transition: transform 0.4s ease;
  }
  .step-img:hover { transform: translateY(-10px); }
  .how-it-works-section .force-white-heading {
    color: var(--hiw-heading-color, #ffffff) !important;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
  }
  .how-it-works-section .text-center.bg-transparent {
    color: var(--hiw-description-color, #ffffff) !important;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9), 0 3px 12px rgba(0, 0, 0, 0.75);
  }
  /* The banner picture is drawn by the <img> inside the section, so the section's CSS
     background is switched off to avoid downloading/painting the same image twice. */
  .how-it-works-section.hiw-custom-bg .contact_wrapper.services {
    background-image: none !important;
  }

  .step-desc {
    font-family: var(--dynamic-paragraph-font), sans-serif;
    font-size: 1.05rem;
    line-height: 1.6;
  }
  .step-desc p { margin: 0 0 1rem; }
  .step-row-light .step-desc { color: #555555; }
  .step-row-dark .step-desc { color: #e0e0e0; }
  .step-desc ul { list-style: none; padding: 0; margin: 0 0 1rem; }
  /* Tick button lines: draw the same badge and hide the image */
  .step-desc p:has(img[alt="Tick icon"]) { position: relative; padding-left: 35px; margin-bottom: 1rem; }
  .step-desc p:has(img[alt="Tick icon"]) img[alt="Tick icon"] { display: none; }

  @media (max-width: 767px) {
    .step-row-wrapper { padding: 3rem 0; }
    .step-title { font-size: 1.6rem; }
    .step-list li { font-size: 0.95rem; margin-bottom: 0.8rem; }
    .step-desc, .step-desc ul li { font-size: 0.95rem; }
    .step-img { max-width: 280px; }
  }
`;

export default function HowItsWorksClient({ displaySteps, bannerData }) {
  const hasCustomBg =
    Boolean(bannerData.image) && bannerData.image !== "contact_wrapper services";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <HashScroll />

      <main
        className={`how-it-works-section ${hasCustomBg ? "hiw-custom-bg" : ""}`}
        style={{
          "--hiw-heading-color": bannerData.headingColor || "#ffffff",
          "--hiw-description-color": bannerData.descriptionColor || "#ffffff",
        }}
      >
        <BackgroundImageWithHeading
          sectionBgImages={"contact_wrapper services"}
          sectionBgHeading={bannerData.heading}
          headingTag={safeTag(bannerData.headingTag, "h1")}
          descriptionFontSize={bannerData.descriptionSize}
          secBgHeadingClass="sec_bgheading_lass force-white-heading"
          sectionBgDescription={bannerData.description}
          secBgDesClass={"text-center bg-transparent"}
          bgImageUrl={hasCustomBg ? bannerData.image : undefined}
          bgImageAlt={bannerData.imageAlt || bannerData.heading}
        />

        {displaySteps.map((step, index) => {
          const isImageLeft = index % 2 === 0;
          const isDarkTheme = index % 2 !== 0;

          const isHtmlDesc = hasHtml(step.description);
          const pointsToRender = isHtmlDesc
            ? []
            : step.points
              ? step.points
              : step.description
                ? step.description.split("\n").filter((p) => p.trim() !== "")
                : [];

          const stepNumDisplay =
            step.stepNumber || (index + 1 < 10 ? "0" + (index + 1) : index + 1);
          const targetId = step.id || `step-${index + 1}`;
          const StepTag = safeTag(step.headingTag, "h2");

          return (
            <div
              className={`step-row-wrapper ${isDarkTheme ? "step-row-dark" : "step-row-light"}`}
              id={targetId}
              key={index}
            >
              <div className="container">
                <div className="row align-items-center">
                  {/* IMAGE COLUMN */}
                  <div className={`col-12 col-md-5 ${isImageLeft ? "order-1 order-md-1" : "order-1 order-md-2"}`}>
                    <div className="step-img-container">
                      <StepImage
                        src={step.img || step.image}
                        alt={step.image_alt || step.title || ""}
                        size={step.image_size}
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  {/* SPACING COLUMN FOR DESKTOP */}
                  <div className="d-none d-md-block col-md-1 order-md-1"></div>

                  {/* TEXT COLUMN */}
                  <div className={`col-12 col-md-6 mt-4 mt-md-0 ${isImageLeft ? "order-2 order-md-2" : "order-2 order-md-1"}`}>
                    <div className="step-content px-2 px-md-0">
                      <span className="step-badge">Step {stepNumDisplay}</span>

                      <StepTag className="step-title">{step.title}</StepTag>

                      {isHtmlDesc ? (
                        <div
                          className="step-desc"
                          dangerouslySetInnerHTML={{ __html: step.descriptionHtml || "" }}
                        />
                      ) : (
                        <ul className="step-list">
                          {pointsToRender.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </main>
    </>
  );
}
