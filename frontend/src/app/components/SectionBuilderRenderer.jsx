// // // // Public renderer for ONE section made with the CMS Section Builder (Task 8).
// // // // Server component (no hooks) - the page wraps it in its own <Block> / <BlogBlock> so the
// // // // desktop / mobile order keeps working. Put at: src/app/components/SectionBuilderRenderer.jsx
// // // //
// // // //   <Block id={sectionKey(section)}>
// // // //     <SectionBuilderRenderer section={section} fill={t} slug={slug} pageKey={pageData.id} />
// // // //   </Block>
// // // import React from "react";
// // // import Link from "next/link";
// // // import DOMPurify from "isomorphic-dompurify";
// // // import { FaPlus, FaMinus, FaQuoteLeft } from "react-icons/fa";
// // // import { SidebarForm } from "@/app/services-detail/CityForms";
// // // import MobileSlider from "@/app/services-detail/MobileSlider";
// // // import { getBackendImageUrl } from "@/utils/helper";
// // // import { HEADING_TAGS, safeUrl } from "@/utils/sectionBuilder";

// // // const Tag = ({ as, fallback = "h2", ...props }) => {
// // //     const Component = HEADING_TAGS.includes(as) ? as : fallback;
// // //     return <Component {...props} />;
// // // };

// // // const img = (url) => getBackendImageUrl(url);
// // // const identity = (value) => value;

// // // function Heading({ data, fill, className = "" }) {
// // //     if (!data.heading) return null;
// // //     return <Tag as={data.headingTag} className={`font-outfit fw-bold h3 mb-4 text-dark ${className}`.trim()}>{fill(data.heading)}</Tag>;
// // // }

// // // function Banner({ data, fill }) {
// // //     const heights = { sm: 220, md: 320, lg: 460 };
// // //     const center = data.align === "center";
// // //     const href = safeUrl(data.buttonUrl);
// // //     return (
// // //         <div className="sb-banner position-relative overflow-hidden rounded-4 mb-4" style={{ minHeight: heights[data.height] || 320, background: "#2b2b2b" }}>
// // //             {data.image && (
// // //                 <img
// // //                     src={img(data.image)}
// // //                     alt={data.alt || fill(data.heading) || ""}
// // //                     width={1600}
// // //                     height={700}
// // //                     loading="lazy"
// // //                     decoding="async"
// // //                     style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
// // //                 />
// // //             )}
// // //             <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(data.overlay ?? 40) / 100})` }} />
// // //             <div
// // //                 className={`position-relative d-flex flex-column justify-content-center p-4 p-md-5 text-white ${center ? "align-items-center text-center" : "align-items-start"}`}
// // //                 style={{ minHeight: heights[data.height] || 320 }}
// // //             >
// // //                 {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", textShadow: "0 2px 10px rgba(0,0,0,.45)" }}>{fill(data.heading)}</Tag>}
// // //                 {data.subheading && <p className="font-poppins mb-3" style={{ maxWidth: 620, textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>{fill(data.subheading)}</p>}
// // //                 {data.buttonText && href && <Link href={href} className="hc-btn-primary btn btn-primary">{fill(data.buttonText)}</Link>}
// // //             </div>
// // //         </div>
// // //     );
// // // }

// // // function TextSection({ data, fill }) {
// // //     const html = data.html ? DOMPurify.sanitize(fill(data.html)) : "";
// // //     if (!data.heading && !html) return null;
// // //     return (
// // //         <div className="premium-card mb-4">
// // //             <Heading data={data} fill={fill} />
// // //             {html && <div className="rich-text-content ck-content font-poppins" dangerouslySetInnerHTML={{ __html: html }} />}
// // //         </div>
// // //     );
// // // }

// // // function Gallery({ data, fill }) {
// // //     const images = data.images.filter((item) => item.url);
// // //     if (!images.length) return null;
// // //     const cols = data.columns === 2 ? 6 : data.columns === 4 ? 3 : 4;
// // //     return (
// // //         <div className="premium-card bg-white border-0 mb-4">
// // //             <Heading data={data} fill={fill} />
// // //             <MobileSlider label={fill(data.heading) || "Gallery"} className="row g-3 mobile-slider-wrapper">
// // //                 {images.map((item, index) => (
// // //                     <div className={`col-md-${cols}`} key={`${item.url}-${index}`}>
// // //                         <figure className="m-0">
// // //                             <img
// // //                                 src={img(item.url)}
// // //                                 alt={item.alt || item.caption || ""}
// // //                                 width={800}
// // //                                 height={600}
// // //                                 loading="lazy"
// // //                                 decoding="async"
// // //                                 className="rounded-3 w-100"
// // //                                 style={{ aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
// // //                             />
// // //                             {item.caption && <figcaption className="small text-muted font-poppins mt-2">{fill(item.caption)}</figcaption>}
// // //                         </figure>
// // //                     </div>
// // //                 ))}
// // //             </MobileSlider>
// // //         </div>
// // //     );
// // // }

// // // function Faq({ data, fill, domId }) {
// // //     const items = data.items.filter((item) => item.question && item.answer);
// // //     if (!items.length) return null;
// // //     return (
// // //         <div className="premium-card border-0 faq-split mb-4">
// // //             <div className="faq-split-head">
// // //                 {data.heading && <Tag as={data.headingTag} className="faq-split-title font-outfit">{fill(data.heading)}</Tag>}
// // //                 {data.intro && <p className="faq-split-intro font-poppins">{fill(data.intro)}</p>}
// // //             </div>
// // //             <div className="faq-split-list accordion font-poppins" id={`sb-faq-${domId}`}>
// // //                 {items.map((faq, index) => (
// // //                     <div className="faq-split-item" key={index}>
// // //                         <h3 className="faq-split-q">
// // //                             <button
// // //                                 className={`faq-split-btn ${index !== 0 ? "collapsed" : ""}`}
// // //                                 type="button"
// // //                                 data-bs-toggle="collapse"
// // //                                 data-bs-target={`#sb-faq-${domId}-${index}`}
// // //                                 aria-expanded={index === 0 ? "true" : "false"}
// // //                                 aria-controls={`sb-faq-${domId}-${index}`}
// // //                             >
// // //                                 <span>{fill(faq.question)}</span>
// // //                                 <span className="faq-split-toggle" aria-hidden="true"><FaPlus className="faq-plus" /><FaMinus className="faq-minus" /></span>
// // //                             </button>
// // //                         </h3>
// // //                         <div id={`sb-faq-${domId}-${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} data-bs-parent={`#sb-faq-${domId}`}>
// // //                             <div className="faq-split-body">{fill(faq.answer)}</div>
// // //                         </div>
// // //                     </div>
// // //                 ))}
// // //             </div>
// // //         </div>
// // //     );
// // // }

// // // function Testimonials({ data, fill }) {
// // //     const items = data.items.filter((item) => item.review);
// // //     if (!items.length) return null;
// // //     const cols = items.length >= 3 ? 4 : items.length === 2 ? 6 : 12;
// // //     return (
// // //         <div className="premium-card bg-transparent border-0 shadow-none px-0 py-0 mb-4">
// // //             <Heading data={data} fill={fill} />
// // //             <MobileSlider label={fill(data.heading) || "Testimonials"} className="row g-4 mobile-slider-wrapper">
// // //                 {items.map((item, index) => (
// // //                     <div className={`col-md-6 col-lg-${cols}`} key={index}>
// // //                         <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex flex-column">
// // //                             <FaQuoteLeft className="mb-3" style={{ color: "var(--hc-primary, #ff914d)" }} />
// // //                             <p className="font-poppins text-muted flex-grow-1" style={{ whiteSpace: "pre-line" }}>{fill(item.review)}</p>
// // //                             <div className="d-flex align-items-center gap-3 mt-3">
// // //                                 {item.image && <img src={img(item.image)} alt={item.imageAlt || item.name || ""} width={48} height={48} loading="lazy" decoding="async" className="rounded-circle" style={{ objectFit: "cover" }} />}
// // //                                 <div>
// // //                                     <div className="fw-bold font-outfit">{item.name}</div>
// // //                                     {item.designation && <div className="small text-muted">{item.designation}</div>}
// // //                                 </div>
// // //                             </div>
// // //                         </div>
// // //                     </div>
// // //                 ))}
// // //             </MobileSlider>
// // //         </div>
// // //     );
// // // }

// // // function Cta({ data, fill }) {
// // //     const palette = {
// // //         orange: { background: "linear-gradient(135deg, #ff914d, #ff7a24)", color: "#fff" },
// // //         dark: { background: "#2b2b2b", color: "#fff" },
// // //         light: { background: "#fff1e8", color: "#2b2b2b" },
// // //     }[data.style] || {};
// // //     const center = data.align === "center";
// // //     const primary = safeUrl(data.buttonUrl);
// // //     const secondary = safeUrl(data.secondaryUrl);
// // //     return (
// // //         <div className={`rounded-4 p-4 p-md-5 mb-4 ${center ? "text-center" : ""}`} style={palette}>
// // //             {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ color: "inherit" }}>{fill(data.heading)}</Tag>}
// // //             {data.text && <p className="font-poppins mb-4" style={{ opacity: 0.92 }}>{fill(data.text)}</p>}
// // //             <div className={`d-flex flex-wrap gap-3 ${center ? "justify-content-center" : ""}`}>
// // //                 {data.buttonText && primary && <Link href={primary} className={data.style === "light" ? "hc-btn-primary btn btn-primary" : "btn btn-light fw-bold"}>{fill(data.buttonText)}</Link>}
// // //                 {data.secondaryText && secondary && <Link href={secondary} className={data.style === "light" ? "hc-btn-secondary btn btn-secondary" : "btn btn-outline-light fw-bold"}>{fill(data.secondaryText)}</Link>}
// // //             </div>
// // //         </div>
// // //     );
// // // }

// // // function FormSection({ data, fill, slug }) {
// // //     return (
// // //         <div className="mb-4">
// // //             {data.heading && <Tag as={data.headingTag} fallback="h3" className="font-outfit fw-bold mb-2">{fill(data.heading)}</Tag>}
// // //             {data.text && <p className="font-poppins text-muted small mb-3">{fill(data.text)}</p>}
// // //             <SidebarForm city={slug} />
// // //         </div>
// // //     );
// // // }

// // // export default function SectionBuilderRenderer({ section, fill = identity, slug = "", pageKey = "page" }) {
// // //     if (!section || section.hidden) return null;
// // //     const { type, data } = section;
// // //     const domId = `${pageKey}-${section.id}`;
// // //     return (
// // //         <div className="lazy-render" data-section-type={type}>
// // //             {type === "banner" && <Banner data={data} fill={fill} />}
// // //             {type === "text" && <TextSection data={data} fill={fill} />}
// // //             {type === "gallery" && <Gallery data={data} fill={fill} />}
// // //             {type === "faq" && <Faq data={data} fill={fill} domId={domId} />}
// // //             {type === "testimonials" && <Testimonials data={data} fill={fill} />}
// // //             {type === "cta" && <Cta data={data} fill={fill} />}
// // //             {type === "form" && <FormSection data={data} fill={fill} slug={slug} />}
// // //         </div>
// // //     );
// // // }




// // // Public renderer for ONE section made with the CMS Section Builder (Task 8).
// // // Server component (no hooks) - the page wraps it in its own <Block> / <BlogBlock> so the
// // // desktop / mobile order keeps working. Put at: src/app/components/SectionBuilderRenderer.jsx
// // //
// // //   <Block id={sectionKey(section)}>
// // //     <SectionBuilderRenderer section={section} fill={t} slug={slug} pageKey={pageData.id} />
// // //   </Block>
// // import React from "react";
// // import Link from "next/link";
// // import DOMPurify from "isomorphic-dompurify";
// // import { FaPlus, FaMinus, FaQuoteLeft } from "react-icons/fa";
// // import { SidebarForm } from "@/app/services-detail/CityForms";
// // import MobileSlider from "@/app/services-detail/MobileSlider";
// // import { getBackendImageUrl } from "@/utils/helper";
// // import { HEADING_TAGS, safeUrl } from "@/utils/sectionBuilder";
// // import { visibilityDataAttributes } from "@/utils/deviceVisibility";

// // const Tag = ({ as, fallback = "h2", ...props }) => {
// //     const Component = HEADING_TAGS.includes(as) ? as : fallback;
// //     return <Component {...props} />;
// // };

// // const img = (url) => getBackendImageUrl(url);
// // const identity = (value) => value;

// // function Heading({ data, fill, className = "" }) {
// //     if (!data.heading) return null;
// //     return <Tag as={data.headingTag} className={`font-outfit fw-bold h3 mb-4 text-dark ${className}`.trim()}>{fill(data.heading)}</Tag>;
// // }

// // function Banner({ data, fill }) {
// //     const heights = { sm: 220, md: 320, lg: 460 };
// //     const center = data.align === "center";
// //     const href = safeUrl(data.buttonUrl);
// //     return (
// //         <div className="sb-banner position-relative overflow-hidden rounded-4 mb-4" style={{ minHeight: heights[data.height] || 320, background: "#2b2b2b" }}>
// //             {data.image && (
// //                 <picture className="sb-banner-picture">
// //                     {data.mobileImage && <source media="(max-width: 767px)" srcSet={img(data.mobileImage)} />}
// //                     <img
// //                         src={img(data.image)}
// //                         alt={data.alt || fill(data.heading) || ""}
// //                         width={1600}
// //                         height={700}
// //                         loading="lazy"
// //                         decoding="async"
// //                         style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
// //                     />
// //                 </picture>
// //             )}
// //             <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(data.overlay ?? 40) / 100})` }} />
// //             <div
// //                 className={`position-relative d-flex flex-column justify-content-center p-4 p-md-5 text-white ${center ? "align-items-center text-center" : "align-items-start"}`}
// //                 style={{ minHeight: heights[data.height] || 320 }}
// //             >
// //                 {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", textShadow: "0 2px 10px rgba(0,0,0,.45)" }}>{fill(data.heading)}</Tag>}
// //                 {data.subheading && <p className="font-poppins mb-3" style={{ maxWidth: 620, textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>{fill(data.subheading)}</p>}
// //                 {data.buttonText && href && <Link href={href} className="hc-btn-primary btn btn-primary">{fill(data.buttonText)}</Link>}
// //             </div>
// //         </div>
// //     );
// // }

// // function TextSection({ data, fill }) {
// //     const html = data.html ? DOMPurify.sanitize(fill(data.html)) : "";
// //     if (!data.heading && !html) return null;
// //     return (
// //         <div className="premium-card mb-4">
// //             <Heading data={data} fill={fill} />
// //             {html && <div className="rich-text-content ck-content font-poppins" dangerouslySetInnerHTML={{ __html: html }} />}
// //         </div>
// //     );
// // }

// // function Gallery({ data, fill }) {
// //     const images = data.images.filter((item) => item.url);
// //     if (!images.length) return null;
// //     const cols = data.columns === 2 ? 6 : data.columns === 4 ? 3 : 4;
// //     return (
// //         <div className="premium-card bg-white border-0 mb-4">
// //             <Heading data={data} fill={fill} />
// //             <MobileSlider label={fill(data.heading) || "Gallery"} className="row g-3 mobile-slider-wrapper">
// //                 {images.map((item, index) => (
// //                     <div className={`col-md-${cols}`} key={`${item.url}-${index}`} {...visibilityDataAttributes(item.visibleOn)}>
// //                         <figure className="m-0">
// //                             <img
// //                                 src={img(item.url)}
// //                                 alt={item.alt || item.caption || ""}
// //                                 width={800}
// //                                 height={600}
// //                                 loading="lazy"
// //                                 decoding="async"
// //                                 className="rounded-3 w-100"
// //                                 style={{ aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
// //                             />
// //                             {item.caption && <figcaption className="small text-muted font-poppins mt-2">{fill(item.caption)}</figcaption>}
// //                         </figure>
// //                     </div>
// //                 ))}
// //             </MobileSlider>
// //         </div>
// //     );
// // }

// // function Faq({ data, fill, domId }) {
// //     const items = data.items.filter((item) => item.question && item.answer);
// //     if (!items.length) return null;
// //     return (
// //         <div className="premium-card border-0 faq-split mb-4">
// //             <div className="faq-split-head">
// //                 {data.heading && <Tag as={data.headingTag} className="faq-split-title font-outfit">{fill(data.heading)}</Tag>}
// //                 {data.intro && <p className="faq-split-intro font-poppins">{fill(data.intro)}</p>}
// //             </div>
// //             <div className="faq-split-list accordion font-poppins" id={`sb-faq-${domId}`}>
// //                 {items.map((faq, index) => (
// //                     <div className="faq-split-item" key={index}>
// //                         <h3 className="faq-split-q">
// //                             <button
// //                                 className={`faq-split-btn ${index !== 0 ? "collapsed" : ""}`}
// //                                 type="button"
// //                                 data-bs-toggle="collapse"
// //                                 data-bs-target={`#sb-faq-${domId}-${index}`}
// //                                 aria-expanded={index === 0 ? "true" : "false"}
// //                                 aria-controls={`sb-faq-${domId}-${index}`}
// //                             >
// //                                 <span>{fill(faq.question)}</span>
// //                                 <span className="faq-split-toggle" aria-hidden="true"><FaPlus className="faq-plus" /><FaMinus className="faq-minus" /></span>
// //                             </button>
// //                         </h3>
// //                         <div id={`sb-faq-${domId}-${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} data-bs-parent={`#sb-faq-${domId}`}>
// //                             <div className="faq-split-body">{fill(faq.answer)}</div>
// //                         </div>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // }

// // function Testimonials({ data, fill }) {
// //     const items = data.items.filter((item) => item.review);
// //     if (!items.length) return null;
// //     const cols = items.length >= 3 ? 4 : items.length === 2 ? 6 : 12;
// //     return (
// //         <div className="premium-card bg-transparent border-0 shadow-none px-0 py-0 mb-4">
// //             <Heading data={data} fill={fill} />
// //             <MobileSlider label={fill(data.heading) || "Testimonials"} className="row g-4 mobile-slider-wrapper">
// //                 {items.map((item, index) => (
// //                     <div className={`col-md-6 col-lg-${cols}`} key={index}>
// //                         <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex flex-column">
// //                             <FaQuoteLeft className="mb-3" style={{ color: "var(--hc-primary, #ff914d)" }} />
// //                             <p className="font-poppins text-muted flex-grow-1" style={{ whiteSpace: "pre-line" }}>{fill(item.review)}</p>
// //                             <div className="d-flex align-items-center gap-3 mt-3">
// //                                 {item.image && (
// //                                     <span {...visibilityDataAttributes(item.imageVisibleOn)}>
// //                                         <img src={img(item.image)} alt={item.imageAlt || item.name || ""} width={48} height={48} loading="lazy" decoding="async" className="rounded-circle" style={{ objectFit: "cover" }} />
// //                                     </span>
// //                                 )}
// //                                 <div>
// //                                     <div className="fw-bold font-outfit">{item.name}</div>
// //                                     {item.designation && <div className="small text-muted">{item.designation}</div>}
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 ))}
// //             </MobileSlider>
// //         </div>
// //     );
// // }

// // function Cta({ data, fill }) {
// //     const palette = {
// //         orange: { background: "linear-gradient(135deg, #ff914d, #ff7a24)", color: "#fff" },
// //         dark: { background: "#2b2b2b", color: "#fff" },
// //         light: { background: "#fff1e8", color: "#2b2b2b" },
// //     }[data.style] || {};
// //     const center = data.align === "center";
// //     const primary = safeUrl(data.buttonUrl);
// //     const secondary = safeUrl(data.secondaryUrl);
// //     return (
// //         <div className={`rounded-4 p-4 p-md-5 mb-4 ${center ? "text-center" : ""}`} style={palette}>
// //             {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ color: "inherit" }}>{fill(data.heading)}</Tag>}
// //             {data.text && <p className="font-poppins mb-4" style={{ opacity: 0.92 }}>{fill(data.text)}</p>}
// //             <div className={`d-flex flex-wrap gap-3 ${center ? "justify-content-center" : ""}`}>
// //                 {data.buttonText && primary && <Link href={primary} className={data.style === "light" ? "hc-btn-primary btn btn-primary" : "btn btn-light fw-bold"}>{fill(data.buttonText)}</Link>}
// //                 {data.secondaryText && secondary && <Link href={secondary} className={data.style === "light" ? "hc-btn-secondary btn btn-secondary" : "btn btn-outline-light fw-bold"}>{fill(data.secondaryText)}</Link>}
// //             </div>
// //         </div>
// //     );
// // }

// // function FormSection({ data, fill, slug }) {
// //     return (
// //         <div className="mb-4">
// //             {data.heading && <Tag as={data.headingTag} fallback="h3" className="font-outfit fw-bold mb-2">{fill(data.heading)}</Tag>}
// //             {data.text && <p className="font-poppins text-muted small mb-3">{fill(data.text)}</p>}
// //             <SidebarForm city={slug} />
// //         </div>
// //     );
// // }

// // export default function SectionBuilderRenderer({ section, fill = identity, slug = "", pageKey = "page" }) {
// //     if (!section || section.hidden) return null;
// //     const { type, data } = section;
// //     const domId = `${pageKey}-${section.id}`;
// //     return (
// //         <div className="lazy-render" data-section-type={type} {...visibilityDataAttributes(section.visibleOn)}>
// //             {type === "banner" && <Banner data={data} fill={fill} />}
// //             {type === "text" && <TextSection data={data} fill={fill} />}
// //             {type === "gallery" && <Gallery data={data} fill={fill} />}
// //             {type === "faq" && <Faq data={data} fill={fill} domId={domId} />}
// //             {type === "testimonials" && <Testimonials data={data} fill={fill} />}
// //             {type === "cta" && <Cta data={data} fill={fill} />}
// //             {type === "form" && <FormSection data={data} fill={fill} slug={slug} />}
// //         </div>
// //     );
// // }




// // Public renderer for ONE section made with the CMS Section Builder (Task 8).
// // Server component (no hooks) - the page wraps it in its own <Block> / <BlogBlock> so the
// // desktop / mobile order keeps working. Put at: src/app/components/SectionBuilderRenderer.jsx
// //
// //   <Block id={sectionKey(section)}>
// //     <SectionBuilderRenderer section={section} fill={t} slug={slug} pageKey={pageData.id} />
// //   </Block>
// import { SeoImg } from "@/app/components/SeoImg";
// import React from "react";
// import Link from "next/link";
// import DOMPurify from "isomorphic-dompurify";
// import { FaPlus, FaMinus, FaQuoteLeft } from "react-icons/fa";
// import { SidebarForm } from "@/app/services-detail/CityForms";
// import MobileSlider from "@/app/services-detail/MobileSlider";
// import { getBackendImageUrl } from "@/utils/helper";
// import { HEADING_TAGS, safeUrl } from "@/utils/sectionBuilder";
// import { visibilityDataAttributes } from "@/utils/deviceVisibility";

// const Tag = ({ as, fallback = "h2", ...props }) => {
//     const Component = HEADING_TAGS.includes(as) ? as : fallback;
//     return <Component {...props} />;
// };

// const img = (url) => getBackendImageUrl(url);
// const identity = (value) => value;

// function Heading({ data, fill, className = "" }) {
//     if (!data.heading) return null;
//     return <Tag as={data.headingTag} className={`font-outfit fw-bold h3 mb-4 text-dark ${className}`.trim()}>{fill(data.heading)}</Tag>;
// }

// function Banner({ data, fill }) {
//     const heights = { sm: 220, md: 320, lg: 460 };
//     const center = data.align === "center";
//     const href = safeUrl(data.buttonUrl);
//     return (
//         <div className="sb-banner position-relative overflow-hidden rounded-4 mb-4" style={{ minHeight: heights[data.height] || 320, background: "#2b2b2b" }}>
//             {data.image && (
//                 <picture className="sb-banner-picture">
//                     {data.mobileImage && <source media="(max-width: 767px)" srcSet={img(data.mobileImage)} />}
//                     <SeoImg
//                         src={img(data.image)}
//                         alt={data.alt || fill(data.heading) || ""}
//                         width={1600}
//                         height={700}
//                         loading="lazy"
//                         decoding="async"
//                         style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
//                     />
//                 </picture>
//             )}
//             <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(data.overlay ?? 40) / 100})` }} />
//             <div
//                 className={`position-relative d-flex flex-column justify-content-center p-4 p-md-5 text-white ${center ? "align-items-center text-center" : "align-items-start"}`}
//                 style={{ minHeight: heights[data.height] || 320 }}
//             >
//                 {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", textShadow: "0 2px 10px rgba(0,0,0,.45)" }}>{fill(data.heading)}</Tag>}
//                 {data.subheading && <p className="font-poppins mb-3" style={{ maxWidth: 620, textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>{fill(data.subheading)}</p>}
//                 {data.buttonText && href && <Link href={href} className="hc-btn-primary btn btn-primary">{fill(data.buttonText)}</Link>}
//             </div>
//         </div>
//     );
// }

// function TextSection({ data, fill }) {
//     const html = data.html ? DOMPurify.sanitize(fill(data.html)) : "";
//     if (!data.heading && !html) return null;
//     return (
//         <div className="premium-card mb-4">
//             <Heading data={data} fill={fill} />
//             {html && <div className="rich-text-content ck-content font-poppins" dangerouslySetInnerHTML={{ __html: html }} />}
//         </div>
//     );
// }

// function Gallery({ data, fill }) {
//     const images = data.images.filter((item) => item.url);
//     if (!images.length) return null;
//     const cols = data.columns === 2 ? 6 : data.columns === 4 ? 3 : 4;
//     return (
//         <div className="premium-card bg-white border-0 mb-4">
//             <Heading data={data} fill={fill} />
//             <MobileSlider label={fill(data.heading) || "Gallery"} className="row g-3 mobile-slider-wrapper">
//                 {images.map((item, index) => (
//                     <div className={`col-md-${cols}`} key={`${item.url}-${index}`} {...visibilityDataAttributes(item.visibleOn)}>
//                         <figure className="m-0">
//                             <SeoImg
//                                 src={img(item.url)}
//                                 alt={item.alt || item.caption || ""}
//                                 width={800}
//                                 height={600}
//                                 loading="lazy"
//                                 decoding="async"
//                                 className="rounded-3 w-100"
//                                 style={{ aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
//                             />
//                             {item.caption && <figcaption className="small text-muted font-poppins mt-2">{fill(item.caption)}</figcaption>}
//                         </figure>
//                     </div>
//                 ))}
//             </MobileSlider>
//         </div>
//     );
// }

// function Faq({ data, fill, domId }) {
//     const items = data.items.filter((item) => item.question && item.answer);
//     if (!items.length) return null;
//     return (
//         <div className="premium-card border-0 faq-split mb-4">
//             <div className="faq-split-head">
//                 {data.heading && <Tag as={data.headingTag} className="faq-split-title font-outfit">{fill(data.heading)}</Tag>}
//                 {data.intro && <p className="faq-split-intro font-poppins">{fill(data.intro)}</p>}
//             </div>
//             <div className="faq-split-list accordion font-poppins" id={`sb-faq-${domId}`}>
//                 {items.map((faq, index) => (
//                     <div className="faq-split-item" key={index}>
//                         <h3 className="faq-split-q">
//                             <button
//                                 className={`faq-split-btn ${index !== 0 ? "collapsed" : ""}`}
//                                 type="button"
//                                 data-bs-toggle="collapse"
//                                 data-bs-target={`#sb-faq-${domId}-${index}`}
//                                 aria-expanded={index === 0 ? "true" : "false"}
//                                 aria-controls={`sb-faq-${domId}-${index}`}
//                             >
//                                 <span>{fill(faq.question)}</span>
//                                 <span className="faq-split-toggle" aria-hidden="true"><FaPlus className="faq-plus" /><FaMinus className="faq-minus" /></span>
//                             </button>
//                         </h3>
//                         <div id={`sb-faq-${domId}-${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} data-bs-parent={`#sb-faq-${domId}`}>
//                             <div className="faq-split-body">{fill(faq.answer)}</div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function Testimonials({ data, fill }) {
//     const items = data.items.filter((item) => item.review);
//     if (!items.length) return null;
//     const cols = items.length >= 3 ? 4 : items.length === 2 ? 6 : 12;
//     return (
//         <div className="premium-card bg-transparent border-0 shadow-none px-0 py-0 mb-4">
//             <Heading data={data} fill={fill} />
//             <MobileSlider label={fill(data.heading) || "Testimonials"} className="row g-4 mobile-slider-wrapper">
//                 {items.map((item, index) => (
//                     <div className={`col-md-6 col-lg-${cols}`} key={index}>
//                         <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex flex-column">
//                             <FaQuoteLeft className="mb-3" style={{ color: "var(--hc-primary, #ff914d)" }} />
//                             <p className="font-poppins text-muted flex-grow-1" style={{ whiteSpace: "pre-line" }}>{fill(item.review)}</p>
//                             <div className="d-flex align-items-center gap-3 mt-3">
//                                 {item.image && (
//                                     <span {...visibilityDataAttributes(item.imageVisibleOn)}>
//                                         <SeoImg src={img(item.image)} alt={item.imageAlt || item.name || ""} width={48} height={48} loading="lazy" decoding="async" className="rounded-circle" style={{ objectFit: "cover" }} />
//                                     </span>
//                                 )}
//                                 <div>
//                                     <div className="fw-bold font-outfit">{item.name}</div>
//                                     {item.designation && <div className="small text-muted">{item.designation}</div>}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </MobileSlider>
//         </div>
//     );
// }

// function Cta({ data, fill }) {
//     const palette = {
//         orange: { background: "linear-gradient(135deg, #ff914d, #ff7a24)", color: "#fff" },
//         dark: { background: "#2b2b2b", color: "#fff" },
//         light: { background: "#fff1e8", color: "#2b2b2b" },
//     }[data.style] || {};
//     const center = data.align === "center";
//     const primary = safeUrl(data.buttonUrl);
//     const secondary = safeUrl(data.secondaryUrl);
//     return (
//         <div className={`rounded-4 p-4 p-md-5 mb-4 ${center ? "text-center" : ""}`} style={palette}>
//             {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ color: "inherit" }}>{fill(data.heading)}</Tag>}
//             {data.text && <p className="font-poppins mb-4" style={{ opacity: 0.92 }}>{fill(data.text)}</p>}
//             <div className={`d-flex flex-wrap gap-3 ${center ? "justify-content-center" : ""}`}>
//                 {data.buttonText && primary && <Link href={primary} className={data.style === "light" ? "hc-btn-primary btn btn-primary" : "btn btn-light fw-bold"}>{fill(data.buttonText)}</Link>}
//                 {data.secondaryText && secondary && <Link href={secondary} className={data.style === "light" ? "hc-btn-secondary btn btn-secondary" : "btn btn-outline-light fw-bold"}>{fill(data.secondaryText)}</Link>}
//             </div>
//         </div>
//     );
// }

// function FormSection({ data, fill, slug }) {
//     return (
//         <div className="mb-4">
//             {data.heading && <Tag as={data.headingTag} fallback="h3" className="font-outfit fw-bold mb-2">{fill(data.heading)}</Tag>}
//             {data.text && <p className="font-poppins text-muted small mb-3">{fill(data.text)}</p>}
//             <SidebarForm city={slug} />
//         </div>
//     );
// }

// export default function SectionBuilderRenderer({ section, fill = identity, slug = "", pageKey = "page" }) {
//     if (!section || section.hidden) return null;
//     const { type, data } = section;
//     const domId = `${pageKey}-${section.id}`;
//     return (
//         <div className="lazy-render" data-section-type={type} {...visibilityDataAttributes(section.visibleOn)}>
//             {type === "banner" && <Banner data={data} fill={fill} />}
//             {type === "text" && <TextSection data={data} fill={fill} />}
//             {type === "gallery" && <Gallery data={data} fill={fill} />}
//             {type === "faq" && <Faq data={data} fill={fill} domId={domId} />}
//             {type === "testimonials" && <Testimonials data={data} fill={fill} />}
//             {type === "cta" && <Cta data={data} fill={fill} />}
//             {type === "form" && <FormSection data={data} fill={fill} slug={slug} />}
//         </div>
//     );
// }




// Public renderer for ONE section made with the CMS Section Builder (Task 8).
// Server component (no hooks) - the page wraps it in its own <Block> / <BlogBlock> so the
// desktop / mobile order keeps working. Put at: src/app/components/SectionBuilderRenderer.jsx
//
//   <Block id={sectionKey(section)}>
//     <SectionBuilderRenderer section={section} fill={t} slug={slug} pageKey={pageData.id} />
//   </Block>
import { SeoImg } from "@/app/components/SeoImg";
import React from "react";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { FaPlus, FaMinus, FaQuoteLeft } from "react-icons/fa";
import { SidebarForm } from "@/app/services-detail/CityForms";
import MobileSlider from "@/app/services-detail/MobileSlider";
import { getBackendImageUrl } from "@/utils/helper";
import { HEADING_TAGS, safeUrl } from "@/utils/sectionBuilder";
import { visibilityDataAttributes } from "@/utils/deviceVisibility";

const Tag = ({ as, fallback = "h2", ...props }) => {
    const Component = HEADING_TAGS.includes(as) ? as : fallback;
    return <Component {...props} />;
};

const img = (url) => getBackendImageUrl(url);
const identity = (value) => value;

function Heading({ data, fill, className = "" }) {
    if (!data.heading) return null;
    return <Tag as={data.headingTag} className={`font-outfit fw-bold h3 mb-4 text-dark ${className}`.trim()}>{fill(data.heading)}</Tag>;
}

function Banner({ data, fill }) {
    const heights = { sm: 220, md: 320, lg: 460 };
    const center = data.align === "center";
    const href = safeUrl(data.buttonUrl);
    return (
        <div className="sb-banner position-relative overflow-hidden rounded-4 mb-4" style={{ minHeight: heights[data.height] || 320, background: "#2b2b2b" }}>
            {data.image && (
                <picture className="sb-banner-picture">
                    {data.mobileImage && <source media="(max-width: 767px)" srcSet={img(data.mobileImage)} />}
                    <SeoImg
                        src={img(data.image)}
                        alt={data.alt || fill(data.heading) || ""}
                        width={1600}
                        height={700}
                        loading="lazy"
                        decoding="async"
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    />
                </picture>
            )}
            <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(data.overlay ?? 40) / 100})` }} />
            <div
                className={`position-relative d-flex flex-column justify-content-center p-4 p-md-5 text-white ${center ? "align-items-center text-center" : "align-items-start"}`}
                style={{ minHeight: heights[data.height] || 320 }}
            >
                {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", textShadow: "0 2px 10px rgba(0,0,0,.45)" }}>{fill(data.heading)}</Tag>}
                {data.subheading && <p className="font-poppins mb-3" style={{ maxWidth: 620, textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>{fill(data.subheading)}</p>}
                {data.buttonText && href && <Link href={href} className="hc-btn-primary btn btn-primary">{fill(data.buttonText)}</Link>}
            </div>
        </div>
    );
}

function TextSection({ data, fill }) {
    const html = data.html ? DOMPurify.sanitize(fill(data.html)) : "";
    if (!data.heading && !html) return null;
    return (
        <div className="premium-card mb-4">
            <Heading data={data} fill={fill} />
            {html && <div className="rich-text-content ck-content font-poppins" dangerouslySetInnerHTML={{ __html: html }} />}
        </div>
    );
}

function Gallery({ data, fill }) {
    const images = data.images.filter((item) => item.url);
    if (!images.length) return null;
    const cols = data.columns === 2 ? 6 : data.columns === 4 ? 3 : 4;
    return (
        <div className="premium-card bg-white border-0 mb-4">
            <Heading data={data} fill={fill} />
            <MobileSlider label={fill(data.heading) || "Gallery"} className="row g-3 mobile-slider-wrapper">
                {images.map((item, index) => (
                    <div className={`col-md-${cols}`} key={`${item.url}-${index}`} {...visibilityDataAttributes(item.visibleOn)}>
                        <figure className="m-0">
                            <SeoImg
                                src={img(item.url)}
                                alt={item.alt || item.caption || ""}
                                width={800}
                                height={600}
                                loading="lazy"
                                decoding="async"
                                className="rounded-3 w-100"
                                style={{ aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                            />
                            {item.caption && <figcaption className="small text-muted font-poppins mt-2">{fill(item.caption)}</figcaption>}
                        </figure>
                    </div>
                ))}
            </MobileSlider>
        </div>
    );
}

function Faq({ data, fill, domId }) {
    const items = data.items.filter((item) => item.question && item.answer);
    if (!items.length) return null;
    return (
        <div className="premium-card border-0 faq-split mb-4">
            <div className="faq-split-head">
                {data.heading && <Tag as={data.headingTag} className="faq-split-title font-outfit">{fill(data.heading)}</Tag>}
                {data.intro && <p className="faq-split-intro font-poppins">{fill(data.intro)}</p>}
            </div>
            <div className="faq-split-list accordion font-poppins" id={`sb-faq-${domId}`}>
                {items.map((faq, index) => (
                    <div className="faq-split-item" key={index}>
                        <Tag as={data.questionTag} fallback="h3" className="faq-split-q">
                            <button
                                className={`faq-split-btn ${index !== 0 ? "collapsed" : ""}`}
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#sb-faq-${domId}-${index}`}
                                aria-expanded={index === 0 ? "true" : "false"}
                                aria-controls={`sb-faq-${domId}-${index}`}
                            >
                                <span>{fill(faq.question)}</span>
                                <span className="faq-split-toggle" aria-hidden="true"><FaPlus className="faq-plus" /><FaMinus className="faq-minus" /></span>
                            </button>
                        </Tag>
                        <div id={`sb-faq-${domId}-${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} data-bs-parent={`#sb-faq-${domId}`}>
                            <div className="faq-split-body">
                                {fill(faq.answer)}
                                {safeUrl(faq.linkUrl) && <><br /><Link href={safeUrl(faq.linkUrl)}>{fill(faq.linkText) || "Read more"}</Link></>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Testimonials({ data, fill }) {
    const items = data.items.filter((item) => item.review);
    if (!items.length) return null;
    const cols = items.length >= 3 ? 4 : items.length === 2 ? 6 : 12;
    return (
        <div className="premium-card bg-transparent border-0 shadow-none px-0 py-0 mb-4">
            <Heading data={data} fill={fill} />
            <MobileSlider label={fill(data.heading) || "Testimonials"} className="row g-4 mobile-slider-wrapper">
                {items.map((item, index) => (
                    <div className={`col-md-6 col-lg-${cols}`} key={index}>
                        <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex flex-column">
                            <FaQuoteLeft className="mb-3" style={{ color: "var(--hc-primary, #ff914d)" }} />
                            <p className="font-poppins text-muted flex-grow-1" style={{ whiteSpace: "pre-line" }}>{fill(item.review)}</p>
                            <div className="d-flex align-items-center gap-3 mt-3">
                                {item.image && (
                                    <span {...visibilityDataAttributes(item.imageVisibleOn)}>
                                        <SeoImg src={img(item.image)} alt={item.imageAlt || item.name || ""} width={48} height={48} loading="lazy" decoding="async" className="rounded-circle" style={{ objectFit: "cover" }} />
                                    </span>
                                )}
                                <div>
                                    <div className="fw-bold font-outfit">{item.name}</div>
                                    {item.designation && <div className="small text-muted">{item.designation}</div>}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </MobileSlider>
        </div>
    );
}

function Cta({ data, fill }) {
    const palette = {
        orange: { background: "linear-gradient(135deg, #ff914d, #ff7a24)", color: "#fff" },
        dark: { background: "#2b2b2b", color: "#fff" },
        light: { background: "#fff1e8", color: "#2b2b2b" },
    }[data.style] || {};
    const center = data.align === "center";
    const primary = safeUrl(data.buttonUrl);
    const secondary = safeUrl(data.secondaryUrl);
    return (
        <div className={`rounded-4 p-4 p-md-5 mb-4 ${center ? "text-center" : ""}`} style={palette}>
            {data.heading && <Tag as={data.headingTag} className="font-outfit fw-bold mb-2" style={{ color: "inherit" }}>{fill(data.heading)}</Tag>}
            {data.text && <p className="font-poppins mb-4" style={{ opacity: 0.92 }}>{fill(data.text)}</p>}
            <div className={`d-flex flex-wrap gap-3 ${center ? "justify-content-center" : ""}`}>
                {data.buttonText && primary && <Link href={primary} className={data.style === "light" ? "hc-btn-primary btn btn-primary" : "btn btn-light fw-bold"}>{fill(data.buttonText)}</Link>}
                {data.secondaryText && secondary && <Link href={secondary} className={data.style === "light" ? "hc-btn-secondary btn btn-secondary" : "btn btn-outline-light fw-bold"}>{fill(data.secondaryText)}</Link>}
            </div>
        </div>
    );
}

function FormSection({ data, fill, slug }) {
    return (
        <div className="mb-4">
            {data.heading && <Tag as={data.headingTag} fallback="h3" className="font-outfit fw-bold mb-2">{fill(data.heading)}</Tag>}
            {data.text && <p className="font-poppins text-muted small mb-3">{fill(data.text)}</p>}
            <SidebarForm city={slug} />
        </div>
    );
}

export default function SectionBuilderRenderer({ section, fill = identity, slug = "", pageKey = "page" }) {
    if (!section || section.hidden) return null;
    const { type, data } = section;
    const domId = `${pageKey}-${section.id}`;
    return (
        <div className="lazy-render" data-section-type={type} {...visibilityDataAttributes(section.visibleOn)}>
            {type === "banner" && <Banner data={data} fill={fill} />}
            {type === "text" && <TextSection data={data} fill={fill} />}
            {type === "gallery" && <Gallery data={data} fill={fill} />}
            {type === "faq" && <Faq data={data} fill={fill} domId={domId} />}
            {type === "testimonials" && <Testimonials data={data} fill={fill} />}
            {type === "cta" && <Cta data={data} fill={fill} />}
            {type === "form" && <FormSection data={data} fill={fill} slug={slug} />}
        </div>
    );
}
