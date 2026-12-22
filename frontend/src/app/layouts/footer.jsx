// // // // "use client";
// // // // import Image from "next/image";
// // // // import {
// // // //   FaFacebookF,
// // // //   FaInstagram,
// // // //   FaLinkedin,
// // // //   FaTwitter,
// // // //   FaYoutube,
// // // //   FaPinterest,
// // // //   FaWhatsapp
// // // // } from "react-icons/fa";
// // // // import api from "@/utils/api";
// // // // import { useEffect, useState } from "react";
// // // // import { usePathname } from "next/navigation";


// // // // const Footer = ({
// // // //   initialProfiles = {},
// // // //   initialRules = [],
// // // //   initialLinks = [],
// // // //   initialSettings = {},
// // // // }) => {
// // // //   const [footerlink, setData] = useState(initialLinks);
// // // //   const [settings, setSettings] = useState(initialSettings);
// // // //   const currentYear = new Date().getFullYear();

// // // //   const [allProfilesData, setAllProfilesData] = useState(initialProfiles);
// // // //   const [visibilityRules, setVisibilityRules] = useState(initialRules);
// // // //   const pathname = usePathname();

// // // //   useEffect(() => {
// // // //   const fetchFooterProfiles = async () => {
// // // //     try {
// // // //       const res = await api.get("/cms-content/footer_profiles");
// // // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // // //       let parsed = record?.json_content;
// // // //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// // // //         parsed = JSON.parse(parsed.json_content);
// // // //       } else if (typeof parsed === "string") {
// // // //         try { parsed = JSON.parse(parsed); } catch { parsed = {}; }
// // // //       }
// // // //       setAllProfilesData(parsed || {});
// // // //     } catch (err) { console.error("Error fetching footer profiles:", err); }
// // // //   };

// // // //   const fetchVisibilityRules = async () => {
// // // //     try {
// // // //       const res = await api.get("/cms-content/footer_page_rules");
// // // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // // //       let parsed = record?.json_content;
// // // //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// // // //         parsed = JSON.parse(parsed.json_content);
// // // //       } else if (typeof parsed === "string") {
// // // //         try { parsed = JSON.parse(parsed); } catch { parsed = []; }
// // // //       }
// // // //       setVisibilityRules(Array.isArray(parsed) ? parsed : []);
// // // //     } catch (err) { console.error("Error fetching visibility rules:", err); }
// // // //   };

// // // //     if (Object.keys(initialProfiles).length === 0) fetchFooterProfiles();
// // // //   if (initialRules.length === 0) fetchVisibilityRules();
// // // //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // // // }, []);

// // // // const matchesPattern = (pattern, path) =>
// // // //   pattern === "/" ? path === "/" :
// // // //   pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -2)) :
// // // //   path === pattern;

// // // // const matchedRule = visibilityRules.find(r => matchesPattern(r.pattern, pathname));
// // // // const shouldHide = matchedRule?.type === "hidden";
// // // // const resolvedProfileKey = matchedRule?.profileKey || "default";
// // // // const cmsFooter = allProfilesData[resolvedProfileKey] || allProfilesData["default"] || null;

  
// // // //   useEffect(() => {
// // // //   const fetchfooterlink = async () => {
// // // //     try {
// // // //       const response = await api.get("/footer-link");
// // // //       const priorityOrder = ["Noida","Ghaziabad","Greater Noida","Delhi","Dwarka","Faridabad","Gurugram","Manesar"];
// // // //       const rank = (t) => {
// // // //         const i = priorityOrder.findIndex((c) => t.toLowerCase().includes(c.toLowerCase()));
// // // //         return i === -1 ? 999 : i;
// // // //       };
// // // //       setData([...response.data].sort((a, b) => rank(a.title) - rank(b.title)));
// // // //     } catch (err) {
// // // //       console.error("Error fetching footer links:", err);
// // // //     }
// // // //   };

// // // //   const fetchSiteSettings = async () => {
// // // //     try {
// // // //       const response = await api.get("/site-settings");
// // // //       const rawData = response.data?.data || response.data;
// // // //       const settingsData = Array.isArray(rawData) ? rawData[0] : rawData;
// // // //       if (settingsData) setSettings(settingsData);
// // // //     } catch (err) {
// // // //       console.error("Error fetching Site Settings:", err);
// // // //     }
// // // //   };

// // // //     if (initialLinks.length === 0) fetchfooterlink();
// // // //   if (Object.keys(initialSettings).length === 0) fetchSiteSettings();
// // // //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // // // }, []);

// // // //     const verticalColumns = cmsFooter?.verticalColumns || [];
// // // //   const horizontalSections = cmsFooter?.horizontalSections || [];
// // // //   const bottomBar = cmsFooter?.bottomBar || {};
// // // //   const footerSettings = cmsFooter?.footerSettings || { backgroundColor: "#ffffff" };

// // // //   if (shouldHide) return null;

// // // //   const hasVerticalColumns = verticalColumns.length > 0;
// // // // const hasBottomBarContent = !!(
// // // //   bottomBar.copyright ||
// // // //   (bottomBar.legalLinks?.length > 0) ||
// // // //   bottomBar.socials?.facebook || settings?.facebook_url ||
// // // //   bottomBar.socials?.instagram || settings?.instagram_url ||
// // // //   bottomBar.socials?.twitter || settings?.twitter_url ||
// // // //   bottomBar.socials?.linkedin || settings?.linkedin_url ||
// // // //   bottomBar.socials?.whatsapp || settings?.whatsapp_url ||
// // // //   bottomBar.socials?.pinterest || settings?.pinterest_url ||
// // // //   bottomBar.socials?.youtube || settings?.youtube_url
// // // // );
// // // // const hasHorizontalSections = horizontalSections.length > 0;
// // // // const hasAnythingAboveHorizontal = hasVerticalColumns || hasBottomBarContent;
// // // //   return (
// // // //     <>
// // // //       <style dangerouslySetInnerHTML={{__html: `

// // // //       .footer-desc-content ul { list-style: disc; padding-left: 1.2rem; margin-bottom: 0; }
// // // // .footer-desc-content ol { list-style: decimal; padding-left: 1.2rem; margin-bottom: 0; }
// // // // .footer-desc-content p { margin-bottom: 0.5rem; }
// // // // .footer-desc-content a { color: inherit !important; text-decoration: none; }
// // // // .footer-desc-content a:hover { color: #ff914d !important; }

// // // //       .footer_wrapper h1, 
// // // // .footer_wrapper h2, 
// // // // .footer_wrapper h3, 
// // // // .footer_wrapper h4, 
// // // // .footer_wrapper h5, 
// // // // .footer_wrapper h6 {
// // // //   font-weight: 600; 
// // // //     margin-bottom: 0.15rem;
// // // //     color: var(--dynamic-footer-text);
// // // // }

// // // // .footer_wrapper h1 { font-size: 1.5rem; }
// // // //   .footer_wrapper h2 { font-size: 1.35rem; }
// // // //   .footer_wrapper h3 { font-size: 1.2rem; }
// // // //   .footer_wrapper h4 { font-size: 1.1rem; font-weight: 600; }
// // // //   .footer_wrapper h5 { font-size: 0.95rem; font-weight: 600; }
// // // //   .footer_wrapper h6 { font-size: 0.875rem; font-weight: 600; }

// // // //   .footer_wrapper p.footer_title_p {
// // // //     font-size: 13.5px !important;
// // // //     font-weight: 600 !important;
// // // //     margin-bottom: 0.25rem !important;
// // // //     color: var(--dynamic-footer-text);
// // // //   }

// // // //   .footer_li a, 
// // // //   .footer_wrapper .font-quicksand a, 
// // // //   .footer_wrapper .font-quicksand p, 
// // // //   .footer_wrapper .font-quicksand div {
// // // //     font-size: 13.5px !important;
// // // //     font-weight: 400 !important;
// // // //     line-height: 1.4;
// // // //   }


// // // //   /* Prevent contact details from inheriting bold weights */
// // // //   .footer_contact_link {
// // // //     font-size: 13.5px !important;
// // // //     font-weight: 400 !important;
// // // //     color: var(--dynamic-footer-text) !important;
// // // //   }

// // // //   .footer-social-btn {
// // // //     display: flex;
// // // //     align-items: center;
// // // //     justify-content: center;
// // // //     width: 36px;
// // // //     height: 36px;
// // // //     border-radius: 50%;
// // // //     background-color: #f1f5f9;
// // // //     color: #475569;
// // // //     text-decoration: none !important;
// // // //     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // // //   }
// // // //   .footer-social-btn:hover { transform: translateY(-3px); }

// // // //   @media (min-width: 992px) {

// // // //   .footer_wrapper .section-divider {
// // // //     width: 100vw;
// // // //     max-width: 100vw;
// // // //     margin-left: calc(50% - 50vw);
// // // //     margin-right: calc(50% - 50vw);
// // // //   }

// // // //   /* --- 1. PERFECT CENTERING & EQUAL GAPS --- */
// // // //     .footer-bottom-bar {
// // // //       display: grid !important;
// // // //       grid-template-columns: 1fr auto 1fr !important;
// // // //       align-items: center !important;
// // // //       width: 100%;
// // // //     }
// // // //     .footer-bottom-bar > div:nth-child(1) { justify-self: start !important; }
// // // //     .footer-bottom-bar > div:nth-child(2) { justify-self: center !important; }
// // // //     .footer-bottom-bar > div:nth-child(3) { justify-self: end !important; }

// // // //     /* --- 2. ALIGN PRIVACY & CANCELLATION POLICIES --- */
// // // //     .footer-legal-links-col ul {
// // // //       display: grid !important;
// // // //       grid-template-columns: max-content max-content !important;
// // // //       row-gap: 6px !important;
// // // //       column-gap: 14px !important;
// // // //     }
    
// // // //     /* Strip the mobile inline borders & margins that cause misalignment */
// // // //     .footer-legal-links-col ul li {
// // // //       border-left: none !important;
// // // //       padding-left: 0 !important;
// // // //       margin-left: 0 !important;
// // // //     }
    
// // // //     /* Re-apply the vertical divider line ONLY to the right-column items (even) */
// // // //     .footer-legal-links-col ul li:nth-child(even) {
// // // //       border-left: 1px solid #dee2e6 !important;
// // // //       padding-left: 14px !important;
// // // //     }

// // // //     .footer-legal-links-col + div p,
// // // //     .footer-legal-links-col ~ div .social-links {
// // // //       white-space: nowrap;
// // // //     }
// // // //     .footer-legal-links-col ~ div .social-links {
// // // //       flex-wrap: nowrap !important;
// // // //     }
// // // // }
  
// // // //   /* 1. Added !important to colors so they override any global link hover colors */
// // // //   .footer-social-btn.fb:hover { background-color: #1877F2 !important; color: white !important; box-shadow: 0 6px 12px rgba(24, 119, 242, 0.3); }
// // // //   .footer-social-btn.ig:hover { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important; color: white !important; box-shadow: 0 6px 12px rgba(214, 36, 159, 0.3); }
// // // //   .footer-social-btn.tw:hover { background-color: #000000 !important; color: white !important; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
// // // //   .footer-social-btn.in:hover { background-color: #0A66C2 !important; color: white !important; box-shadow: 0 6px 12px rgba(10, 102, 194, 0.3); }
// // // //   .footer-social-btn.pi:hover { background-color: #E60023 !important; color: white !important; box-shadow: 0 6px 12px rgba(230, 0, 35, 0.3); }
// // // //   .footer-social-btn.yt:hover { background-color: #FF0000 !important; color: white !important; box-shadow: 0 6px 12px rgba(255, 0, 0, 0.3); }
// // // //   .footer-social-btn.wa:hover { background-color: #25D366 !important; color: white !important; box-shadow: 0 6px 12px rgba(37, 211, 102, 0.3); }
  
// // // //   .footer_wrapper {
// // // //     background-color: var(--dynamic-footer-bg) !important;
// // // //     color: var(--dynamic-footer-text) !important;
// // // //     overflow-x: hidden;
// // // //   }

// // // //   /* 2. Global Hover effect - strictly excluding underlines and social/policy classes */
// // // //   .footer_wrapper a {
// // // //     text-decoration: none !important;
// // // //     color: var(--dynamic-footer-text);
// // // //   }
// // // //   .footer_wrapper a:not(.btn):not(.footer-social-btn):not(.footer-policy-link):not(.designed-by-link):hover {
// // // //     color: #ff914d !important;
// // // //     text-decoration: none !important;
// // // //   }

// // // //   /* 3. Updated Policy Links to turn black on hover with no underline */
// // // //   .footer-policy-link {
// // // //     color: #ff4d4d !important;
// // // //     text-decoration: none !important;
// // // //   }
// // // //   .footer-policy-link:hover {
// // // //     color: #000000 !important;
// // // //     text-decoration: none !important;
// // // //   }

// // // //   .footer_wrapper h1, 
// // // //   .footer_wrapper h2, 
// // // //   .footer_wrapper h3, 
// // // //   .footer_wrapper h4, 
// // // //   .footer_wrapper h5, 
// // // //   .footer_wrapper h6, 
// // // //   .footer_wrapper p, 
// // // //   .footer_wrapper span, 
// // // //   .footer_wrapper div {
// // // //     color: var(--dynamic-footer-text);
// // // //   }

// // // //   .footer_wrapper .footer_heading,
// // // // .footer_wrapper .footer_heading_link,
// // // // .footer_wrapper .footer_title_p,
// // // // .footer_wrapper .footer_title_p a,
// // // // .footer_wrapper .footer_title_p span,
// // // // .footer_wrapper .footer_heading a,
// // // // .footer_wrapper h1, .footer_wrapper h1 a,
// // // // .footer_wrapper h2, .footer_wrapper h2 a,
// // // // .footer_wrapper h3, .footer_wrapper h3 a,
// // // // .footer_wrapper h4, .footer_wrapper h4 a,
// // // // .footer_wrapper h5, .footer_wrapper h5 a,
// // // // .footer_wrapper h6, .footer_wrapper h6 a {
// // // //   color: var(--dynamic-footer-text) !important;
// // // // }
// // // //   /* 4. Ensure horizontal section action words have no underline on hover */
// // // //   .action-word-link {
// // // //     font-weight: 400 !important;
// // // //     color: inherit !important;
// // // //     text-decoration: none !important;
// // // //   }
// // // //   .action-word-link:hover {
// // // //     color: #ff914d !important;
// // // //     text-decoration: none !important; 
// // // //   }
// // // //     .footer_li, 
// // // //   .footer_li a {
// // // //     font-size: 13.5px !important;
// // // //     font-weight: 400 !important; /* Overrides bold font weights */
// // // //     line-height: 1.4 !important;
// // // //   }

// // // //   .designed-by-link {
// // // //     color: var(--dynamic-footer-text) !important;
// // // //     transition: color 0.3s ease;
// // // //   }
  
// // // //  .footer_wrapper .designed-by-link:hover {
// // // //     color: #000000 !important;
// // // //   }

// // // //   .footer_wrapper .hz-section-heading {
// // // //   font-size: 15px !important;
// // // //   font-weight: 700 !important;
// // // //   line-height: 1.4 !important;
// // // // }


// // // // .footer-linkcloud-container {
// // // //   margin: 0;
// // // //   line-height: 2.0; /* Adjust this value for vertical spacing between lines */
// // // // }

// // // // .cloud-link-item {
// // // //   display: inline; /* Keeps them flowing together like a paragraph */
// // // //   word-break: break-word;
// // // // }


// // // // .cloud-link-item::before {
// // // //   content: "\\2022";
// // // //   display: inline-block;
// // // //   font-size: 18px; /* Increases the bullet size */
// // // //   margin: 0 8px 0 0; /* Spacing around the bullet */
// // // //   color: inherit;
// // // //   opacity: 0.6;
// // // //   vertical-align: middle; /* Keeps the larger bullet aligned with the text */
// // // //   line-height: 1; /* Prevents the bullet from altering paragraph line height */
// // // //   position: relative;
// // // //   top: -1px;  
// // // // }

// // // // .cloud-link-item a {
// // // //   margin-right: 8px;   /* space after the link text, before the next bullet */
// // // // }
// // // //   .cloud-link-item:last-child a {
// // // //   margin-right: 0;     /* no trailing space after the last link */
// // // // }

// // // //   @media (max-width: 991px) {
// // // //   .footer_wrapper {
// // // //     padding-bottom: 80px !important; /* Adjust height based on your bottom nav bar */
// // // //   }
// // // // }

// // // // `}} />

// // // //       <div className="footer_wrapper pb-0 position-relative" style={{ "--dynamic-footer-bg": footerSettings?.backgroundColor || "#ffffff", "--dynamic-footer-text": footerSettings?.textColor || "#171717" }}>
// // // //         <div className="container">
          
// // // //           {/* ==================== 1. VERTICAL SECTION ==================== */}
// // // //           {hasVerticalColumns && (
// // // //           <div className="py-5 pb-0 mx-0 row justify-content-center">
// // // //             <div className="col-lg-12">
// // // //               <div className="row justify-content-lg-center g-4">
                
// // // //                 {verticalColumns.length > 0 ? (
// // // //                   verticalColumns.map((col, index) => (
// // // //                     <div key={col.id || index} className="col-lg-3 col-md-4 col-6">
                      
// // // //                       {/* Column 1 Brand Logo */}
// // // //                       {index === 0 && col.logoUrl && (
// // // //                         <div style={{ marginBottom: "40px" }}>
// // // //                             <Image
// // // //                               src={col.logoUrl}
// // // //                               alt="High Creation Interior Logo"
// // // //                               className="img-fluid"
// // // //                               width={150}
// // // //                               height={150}
// // // //                               data-no-lazy="1"
// // // //                               style={{ maxWidth: "180px", mixBlendMode: "multiply" }}
// // // //                             />
// // // //                         </div>
// // // //                       )}

// // // //                         {(col.blocks || []).map((block, bIndex) => {
// // // //   const isTextTag =
// // // //     block.headingTag === "p" ||
// // // //     block.headingTag === "span" ||
// // // //     block.headingTag === "text";

// // // //   const HeadingTag = isTextTag
// // // //     ? "p"
// // // //     : (block.headingTag || "h4");
// // // //   const firstLinksIndex = (col.blocks || []).findIndex(
// // // //     (b) => b.type === "links"
// // // //   );

// // // //   const shouldShowTitle =
// // // //     index !== 1 &&
// // // //     index !== 2
// // // //       ? !!block.title
// // // //       : (
// // // //           !!block.title &&
// // // //           (block.type !== "links" || bIndex === firstLinksIndex)
// // // //         );

// // // //   return (
// // // //     <div key={block.id || bIndex} className={index === 3 ? "" : "mb-3"} style={index === 3 ? { marginBottom: "16px" } : {}}>
// // // //       {shouldShowTitle && (
// // // //         isTextTag ? (
// // // //           <p className="footer_title_p font-poppins" style={{ marginBottom: index === 3 ? "4px" : "2px", color: footerSettings?.textColor || "#171717" }}>
// // // //             {block.url ? (
// // // //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// // // //                 {block.title}
// // // //               </a>
// // // //             ) : (
// // // //               <span className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>{block.title}</span>
// // // //             )}
// // // //           </p>
// // // //         ) : (
// // // //           <HeadingTag className="footer_heading font-outfit fw-bold" style={{ color: footerSettings?.textColor || "#171717", marginBottom: index === 3 ? "4px" : "" }}>
// // // //             {block.url ? (
// // // //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// // // //                 {block.title}
// // // //               </a>
// // // //             ) : (
// // // //               block.title
// // // //             )}
// // // //           </HeadingTag>
// // // //         )
// // // //       )}

// // // //       {/* TYPE 1: Contact Details */}
// // // //       {block.type === "contact" && (
// // // //         <div className="pt-0 font-quicksand" style={{ marginTop: "-8px", paddingBottom: (block.emails || []).some(Boolean) ? "2px" : "0px"}}>
// // // //           {(block.emails || []).map((email, eIdx) => email && (
// // // //             <p key={eIdx} style={{ paddingTop: eIdx === 0 && (block.emails || []).some(Boolean) ? "20px" : "0px" }}>
// // // //               <a href={`mailto:${email}`} className="footer_contact_link d-inline-block">
// // // //                 {email}
// // // //               </a>
// // // //             </p>
// // // //           ))}
// // // //           {(block.phones || []).map((phone, pIdx) => phone && (
// // // //             <p key={pIdx} style={{ paddingTop: pIdx === 0 && (block.phones || []).some(Boolean) ? "20px" : "0px" }}>
// // // //               <a href={`tel:${phone.trim()}`} className="text-black footer_contact_link d-inline-block">
// // // //                 {phone.trim()}
// // // //               </a>
// // // //             </p>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* TYPE 2: Navigation Links */}
// // // //       {block.type === "links" && (
// // // //         <ul className="list-unstyled ps-0 font-quicksand mt-0" style={{ marginBottom: 0 }}>
// // // //           {(block.links || []).map((link, lIdx) => (
// // // //             <li key={lIdx} className="footer_li" style={{ 
// // // //               marginBottom: index === 3 
// // // //                 ? (lIdx === (block.links || []).length - 1 ? "0px" : "16px") 
// // // //                 : ((index === 1 || index === 2) ? "14px" : "0px") 
// // // //             }}>
// // // //               {index === 3 && (!link.url || link.url.trim() === "") ? (
// // // //                 <span className="fw-normal" style={{ color: "inherit", display: "inline-block" }}>
// // // //                   {link.label}
// // // //                 </span>
// // // //               ) : (
// // // //                 <a href={link.url || "#"} className="fw-normal">
// // // //                   {link.label}
// // // //                 </a>
// // // //               )}
// // // //             </li>
// // // //           ))}
// // // //         </ul>
// // // //       )}

// // // //       {/* TYPE 3: Text / Address Content */}
// // // //       {block.type === "text" && (
// // // //         <div className="font-quicksand pt-0" style={{ whiteSpace: "pre-line", fontSize: "13.5px", lineHeight: "1.4" }}>
// // // //           {block.content}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // //                       })}
// // // //                     </div>
// // // //                   ))
// // // //                 ) :  null}

// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // // )}

// // // //           {/* LINE DIVIDER 1 */}
// // // // {hasVerticalColumns && hasBottomBarContent && (
// // // //   // <div className="col-lg-10 mx-auto">
// // // //     <hr className="my-4 section-divider" />
// // // //   // </div>
// // // // )}

// // // //           {/* ==================== 2. BOTTOM BAR & SOCIAL LINKS ==================== */}
// // // //           {hasBottomBarContent && (
// // // //           <div className="col-lg-12 mx-auto px-3 px-lg-0">
// // // //             <div className="footer-bottom-bar d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center gap-2 py-2 text-center">
              
// // // //               {/* Left: Legal Links */}
// // // //               <div className="footer-legal-links-col" style={{ minWidth: 0 }}>
// // // //                 <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-0 font-quicksand align-items-center">
// // // //                   {bottomBar.legalLinks?.length > 0 &&
// // // //   bottomBar.legalLinks.map((lLink, idx) => (
// // // //     <li key={idx} className={`footer_li  ${idx > 0 ? "border-start ps-2 ms-2 " : ""}`}>
// // // //       <a href={lLink.url} className="footer-policy-link">
// // // //         {lLink.label}
// // // //       </a>
// // // //     </li>
// // // //   ))
// // // // }
// // // //                 </ul>
// // // //               </div>

// // // //               {/* Center: Copyright Text */}
// // // //              <div className="flex-lg-shrink-0">
// // // //                 {bottomBar.copyright && (
// // // //   <p className="mb-0 team_description font-quicksand text-center" style={{ fontSize: "12px" }}>
// // // //     {bottomBar.copyright}
// // // //   </p>
// // // // )}
// // // //               </div>

// // // //               {/* Right: Social Icons */}
// // // //               <div className="flex-lg-shrink-0">
// // // //                 <div className="social-links d-flex flex-wrap gap-2 my-0">
// // // //                     {(bottomBar.socials?.facebook || settings?.facebook_url) && (
// // // //                         <a href={bottomBar.socials?.facebook || settings?.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn fb" aria-label="Facebook">
// // // //                             <FaFacebookF size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {(bottomBar.socials?.instagram || settings?.instagram_url) && (
// // // //                         <a href={bottomBar.socials?.instagram || settings?.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn ig" aria-label="Instagram">
// // // //                             <FaInstagram size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {(bottomBar.socials?.twitter || settings?.twitter_url) && (
// // // //                         <a href={bottomBar.socials?.twitter || settings?.twitter_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn tw" aria-label="X (Twitter)">
// // // //                             <FaTwitter size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {(bottomBar.socials?.linkedin || settings?.linkedin_url) && (
// // // //                         <a href={bottomBar.socials?.linkedin || settings?.linkedin_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn in" aria-label="LinkedIn">
// // // //                             <FaLinkedin size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {bottomBar.socials?.pinterest && (
// // // //                         <a href={bottomBar.socials.pinterest} target="_blank" rel="noopener noreferrer" className="footer-social-btn pi" aria-label="Pinterest">
// // // //                             <FaPinterest size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {bottomBar.socials?.youtube && (
// // // //                         <a href={bottomBar.socials.youtube} target="_blank" rel="noopener noreferrer" className="footer-social-btn yt" aria-label="YouTube">
// // // //                             <FaYoutube size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                     {bottomBar.socials?.whatsapp && (
// // // //                         <a href={bottomBar.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-social-btn wa" aria-label="WhatsApp">
// // // //                             <FaWhatsapp size={14} />
// // // //                         </a>
// // // //                     )}
// // // //                 </div>
// // // //               </div>

// // // //             </div>
// // // //           </div>
// // // //           )}

// // // //          {/* LINE DIVIDER 2 */}
// // // // {hasBottomBarContent && hasHorizontalSections && (
// // // //   // <div className="col-lg-10 mx-auto">
// // // //     <hr className="my-3 section-divider" />
// // // //   // </div>
// // // // )}

// // // //           {/* ==================== 3. HORIZONTAL SECTION ==================== */}
// // // //           {horizontalSections.length > 0 && (
// // // //             <div className="col-lg-12 mx-auto mb-4 font-quicksand">
// // // //               {horizontalSections.map((sec, idx) => {
// // // //                 const validTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // //                 const rawTag = sec.headingTag ? String(sec.headingTag).toLowerCase() : "h6";
// // // //                 const HorizontalHeading = validTags.includes(rawTag) ? rawTag : "h6";

// // // //                 return (
// // // //                   <div key={sec.id || idx} className="mb-3">
// // // //                     {sec.type === "standard" && (
// // // //                       <div>
// // // //                         {sec.title && (
// // // //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717", fontSize: "15px", fontWeight: 700, lineHeight: 1.4 }}>
// // // //                             {sec.title}
// // // //                           </HorizontalHeading>
// // // //                         )}

// // // // {sec.description && (
// // // //   <div
// // // //     className="mb-1 footer-desc-content"
// // // //     dangerouslySetInnerHTML={{ __html: sec.description }}
// // // //   />
// // // // )}
// // // //                       </div>
// // // //                     )}

// // // //                     {sec.type === "linkCloud" && (
// // // //                       <div>
// // // //                         {sec.title && (
// // // //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717" }}>
// // // //                             {sec.title}
// // // //                           </HorizontalHeading>
// // // //                         )}
            

// // // //                         <div className="footer-linkcloud-container mb-0">
// // // //   {(sec.cloudLinks || []).map((cLink, cIdx) => (
// // // //     <span key={cIdx} className="cloud-link-item">
// // // //       <a href={cLink.url} className="small">
// // // //         {cLink.label}
// // // //       </a>
// // // //     </span>
// // // //   ))}
// // // // </div>
                    
// // // //                       </div>
// // // //                     )}
// // // //                     {idx < horizontalSections.length - 1 && <hr className="my-3 text-muted opacity-50 section-divider" />}
// // // //                   </div>
// // // //                 );
// // // //               })}
// // // //             </div>
// // // //           )}

// // // //           {bottomBar.designedBy && <hr className="section-divider" />} 

// // // //           {/* ==================== 4. DESIGNED BY CREDIT ==================== */}
// // // //           {bottomBar.designedBy && (
// // // //   <div className="col-lg-12 mx-auto pb-4">
// // // //     <p className="text-center text-lg-end team_description font-quicksand mb-0" style={{ fontSize: "13px" }}>
// // // //       {`Designed By `}
// // // //       <a href="#" className="fw-bold text-decoration-none designed-by-link">
// // // //         {bottomBar.designedBy}
// // // //       </a>
// // // //     </p>
// // // //   </div>
// // // // )}

// // // //         </div>
// // // //       </div>
// // // //     </>
// // // //   );
// // // // };

// // // // export default Footer;




// // // "use client";
// // // import Image from "next/image";
// // // import {
// // //   FaFacebookF,
// // //   FaInstagram,
// // //   FaLinkedin,
// // //   FaTwitter,
// // //   FaYoutube,
// // //   FaPinterest,
// // //   FaWhatsapp
// // // } from "react-icons/fa";
// // // import api from "@/utils/api";
// // // import { useEffect, useState } from "react";
// // // import { usePathname } from "next/navigation";


// // // const Footer = ({
// // //   initialProfiles = {},
// // //   initialRules = [],
// // //   initialLinks = [],
// // //   initialSettings = {},
// // //   phonesOverride = null, // landing-page replicas show their own number instead of the CMS footer phones
// // // }) => {
// // //   const [footerlink, setData] = useState(initialLinks);
// // //   const [settings, setSettings] = useState(initialSettings);
// // //   const currentYear = new Date().getFullYear();

// // //   const [allProfilesData, setAllProfilesData] = useState(initialProfiles);
// // //   const [visibilityRules, setVisibilityRules] = useState(initialRules);
// // //   const pathname = usePathname();

// // //   useEffect(() => {
// // //   const fetchFooterProfiles = async () => {
// // //     try {
// // //       const res = await api.get("/cms-content/footer_profiles");
// // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // //       let parsed = record?.json_content;
// // //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// // //         parsed = JSON.parse(parsed.json_content);
// // //       } else if (typeof parsed === "string") {
// // //         try { parsed = JSON.parse(parsed); } catch { parsed = {}; }
// // //       }
// // //       setAllProfilesData(parsed || {});
// // //     } catch (err) { console.error("Error fetching footer profiles:", err); }
// // //   };

// // //   const fetchVisibilityRules = async () => {
// // //     try {
// // //       const res = await api.get("/cms-content/footer_page_rules");
// // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // //       let parsed = record?.json_content;
// // //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// // //         parsed = JSON.parse(parsed.json_content);
// // //       } else if (typeof parsed === "string") {
// // //         try { parsed = JSON.parse(parsed); } catch { parsed = []; }
// // //       }
// // //       setVisibilityRules(Array.isArray(parsed) ? parsed : []);
// // //     } catch (err) { console.error("Error fetching visibility rules:", err); }
// // //   };

// // //     if (Object.keys(initialProfiles).length === 0) fetchFooterProfiles();
// // //   if (initialRules.length === 0) fetchVisibilityRules();
// // //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // // }, []);

// // // const matchesPattern = (pattern, path) =>
// // //   pattern === "/" ? path === "/" :
// // //   pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -2)) :
// // //   path === pattern;

// // // const matchedRule = visibilityRules.find(r => matchesPattern(r.pattern, pathname));
// // // const shouldHide = matchedRule?.type === "hidden";
// // // const resolvedProfileKey = matchedRule?.profileKey || "default";
// // // const cmsFooter = allProfilesData[resolvedProfileKey] || allProfilesData["default"] || null;

  
// // //   useEffect(() => {
// // //   const fetchfooterlink = async () => {
// // //     try {
// // //       const response = await api.get("/footer-link");
// // //       const priorityOrder = ["Noida","Ghaziabad","Greater Noida","Delhi","Dwarka","Faridabad","Gurugram","Manesar"];
// // //       const rank = (t) => {
// // //         const i = priorityOrder.findIndex((c) => t.toLowerCase().includes(c.toLowerCase()));
// // //         return i === -1 ? 999 : i;
// // //       };
// // //       setData([...response.data].sort((a, b) => rank(a.title) - rank(b.title)));
// // //     } catch (err) {
// // //       console.error("Error fetching footer links:", err);
// // //     }
// // //   };

// // //   const fetchSiteSettings = async () => {
// // //     try {
// // //       const response = await api.get("/site-settings");
// // //       const rawData = response.data?.data || response.data;
// // //       const settingsData = Array.isArray(rawData) ? rawData[0] : rawData;
// // //       if (settingsData) setSettings(settingsData);
// // //     } catch (err) {
// // //       console.error("Error fetching Site Settings:", err);
// // //     }
// // //   };

// // //     if (initialLinks.length === 0) fetchfooterlink();
// // //   if (Object.keys(initialSettings).length === 0) fetchSiteSettings();
// // //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // // }, []);

// // //     const verticalColumns = cmsFooter?.verticalColumns || [];
// // //   const horizontalSections = cmsFooter?.horizontalSections || [];
// // //   const bottomBar = cmsFooter?.bottomBar || {};
// // //   const footerSettings = cmsFooter?.footerSettings || { backgroundColor: "#ffffff" };

// // //   if (shouldHide) return null;

// // //   const hasVerticalColumns = verticalColumns.length > 0;
// // // const hasBottomBarContent = !!(
// // //   bottomBar.copyright ||
// // //   (bottomBar.legalLinks?.length > 0) ||
// // //   bottomBar.socials?.facebook || settings?.facebook_url ||
// // //   bottomBar.socials?.instagram || settings?.instagram_url ||
// // //   bottomBar.socials?.twitter || settings?.twitter_url ||
// // //   bottomBar.socials?.linkedin || settings?.linkedin_url ||
// // //   bottomBar.socials?.whatsapp || settings?.whatsapp_url ||
// // //   bottomBar.socials?.pinterest || settings?.pinterest_url ||
// // //   bottomBar.socials?.youtube || settings?.youtube_url
// // // );
// // // const hasHorizontalSections = horizontalSections.length > 0;
// // // const hasAnythingAboveHorizontal = hasVerticalColumns || hasBottomBarContent;
// // //   return (
// // //     <>
// // //       <style dangerouslySetInnerHTML={{__html: `

// // //       .footer-desc-content ul { list-style: disc; padding-left: 1.2rem; margin-bottom: 0; }
// // // .footer-desc-content ol { list-style: decimal; padding-left: 1.2rem; margin-bottom: 0; }
// // // .footer-desc-content p { margin-bottom: 0.5rem; }
// // // .footer-desc-content a { color: inherit !important; text-decoration: none; }
// // // .footer-desc-content a:hover { color: #ff914d !important; }

// // //       .footer_wrapper h1, 
// // // .footer_wrapper h2, 
// // // .footer_wrapper h3, 
// // // .footer_wrapper h4, 
// // // .footer_wrapper h5, 
// // // .footer_wrapper h6 {
// // //   font-weight: 600; 
// // //     margin-bottom: 0.15rem;
// // //     color: var(--dynamic-footer-text);
// // // }

// // // .footer_wrapper h1 { font-size: 1.5rem; }
// // //   .footer_wrapper h2 { font-size: 1.35rem; }
// // //   .footer_wrapper h3 { font-size: 1.2rem; }
// // //   .footer_wrapper h4 { font-size: 1.1rem; font-weight: 600; }
// // //   .footer_wrapper h5 { font-size: 0.95rem; font-weight: 600; }
// // //   .footer_wrapper h6 { font-size: 0.875rem; font-weight: 600; }

// // //   .footer_wrapper p.footer_title_p {
// // //     font-size: 13.5px !important;
// // //     font-weight: 600 !important;
// // //     margin-bottom: 0.25rem !important;
// // //     color: var(--dynamic-footer-text);
// // //   }

// // //   .footer_li a, 
// // //   .footer_wrapper .font-quicksand a, 
// // //   .footer_wrapper .font-quicksand p, 
// // //   .footer_wrapper .font-quicksand div {
// // //     font-size: 13.5px !important;
// // //     font-weight: 400 !important;
// // //     line-height: 1.4;
// // //   }


// // //   /* Prevent contact details from inheriting bold weights */
// // //   .footer_contact_link {
// // //     font-size: 13.5px !important;
// // //     font-weight: 400 !important;
// // //     color: var(--dynamic-footer-text) !important;
// // //   }

// // //   .footer-social-btn {
// // //     display: flex;
// // //     align-items: center;
// // //     justify-content: center;
// // //     width: 36px;
// // //     height: 36px;
// // //     border-radius: 50%;
// // //     background-color: #f1f5f9;
// // //     color: #475569;
// // //     text-decoration: none !important;
// // //     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// // //   }
// // //   .footer-social-btn:hover { transform: translateY(-3px); }

// // //   @media (min-width: 992px) {

// // //   .footer_wrapper .section-divider {
// // //     width: 100vw;
// // //     max-width: 100vw;
// // //     margin-left: calc(50% - 50vw);
// // //     margin-right: calc(50% - 50vw);
// // //   }

// // //   /* --- 1. PERFECT CENTERING & EQUAL GAPS --- */
// // //     .footer-bottom-bar {
// // //       display: grid !important;
// // //       grid-template-columns: 1fr auto 1fr !important;
// // //       align-items: center !important;
// // //       width: 100%;
// // //     }
// // //     .footer-bottom-bar > div:nth-child(1) { justify-self: start !important; }
// // //     .footer-bottom-bar > div:nth-child(2) { justify-self: center !important; }
// // //     .footer-bottom-bar > div:nth-child(3) { justify-self: end !important; }

// // //     /* --- 2. ALIGN PRIVACY & CANCELLATION POLICIES --- */
// // //     .footer-legal-links-col ul {
// // //       display: grid !important;
// // //       grid-template-columns: max-content max-content !important;
// // //       row-gap: 6px !important;
// // //       column-gap: 14px !important;
// // //     }
    
// // //     /* Strip the mobile inline borders & margins that cause misalignment */
// // //     .footer-legal-links-col ul li {
// // //       border-left: none !important;
// // //       padding-left: 0 !important;
// // //       margin-left: 0 !important;
// // //     }
    
// // //     /* Re-apply the vertical divider line ONLY to the right-column items (even) */
// // //     .footer-legal-links-col ul li:nth-child(even) {
// // //       border-left: 1px solid #dee2e6 !important;
// // //       padding-left: 14px !important;
// // //     }

// // //     .footer-legal-links-col + div p,
// // //     .footer-legal-links-col ~ div .social-links {
// // //       white-space: nowrap;
// // //     }
// // //     .footer-legal-links-col ~ div .social-links {
// // //       flex-wrap: nowrap !important;
// // //     }
// // // }
  
// // //   /* 1. Added !important to colors so they override any global link hover colors */
// // //   .footer-social-btn.fb:hover { background-color: #1877F2 !important; color: white !important; box-shadow: 0 6px 12px rgba(24, 119, 242, 0.3); }
// // //   .footer-social-btn.ig:hover { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important; color: white !important; box-shadow: 0 6px 12px rgba(214, 36, 159, 0.3); }
// // //   .footer-social-btn.tw:hover { background-color: #000000 !important; color: white !important; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
// // //   .footer-social-btn.in:hover { background-color: #0A66C2 !important; color: white !important; box-shadow: 0 6px 12px rgba(10, 102, 194, 0.3); }
// // //   .footer-social-btn.pi:hover { background-color: #E60023 !important; color: white !important; box-shadow: 0 6px 12px rgba(230, 0, 35, 0.3); }
// // //   .footer-social-btn.yt:hover { background-color: #FF0000 !important; color: white !important; box-shadow: 0 6px 12px rgba(255, 0, 0, 0.3); }
// // //   .footer-social-btn.wa:hover { background-color: #25D366 !important; color: white !important; box-shadow: 0 6px 12px rgba(37, 211, 102, 0.3); }
  
// // //   .footer_wrapper {
// // //     background-color: var(--dynamic-footer-bg) !important;
// // //     color: var(--dynamic-footer-text) !important;
// // //     overflow-x: hidden;
// // //   }

// // //   /* 2. Global Hover effect - strictly excluding underlines and social/policy classes */
// // //   .footer_wrapper a {
// // //     text-decoration: none !important;
// // //     color: var(--dynamic-footer-text);
// // //   }
// // //   .footer_wrapper a:not(.btn):not(.footer-social-btn):not(.footer-policy-link):not(.designed-by-link):hover {
// // //     color: #ff914d !important;
// // //     text-decoration: none !important;
// // //   }

// // //   /* 3. Updated Policy Links to turn black on hover with no underline */
// // //   .footer-policy-link {
// // //     color: #ff4d4d !important;
// // //     text-decoration: none !important;
// // //   }
// // //   .footer-policy-link:hover {
// // //     color: #000000 !important;
// // //     text-decoration: none !important;
// // //   }

// // //   .footer_wrapper h1, 
// // //   .footer_wrapper h2, 
// // //   .footer_wrapper h3, 
// // //   .footer_wrapper h4, 
// // //   .footer_wrapper h5, 
// // //   .footer_wrapper h6, 
// // //   .footer_wrapper p, 
// // //   .footer_wrapper span, 
// // //   .footer_wrapper div {
// // //     color: var(--dynamic-footer-text);
// // //   }

// // //   .footer_wrapper .footer_heading,
// // // .footer_wrapper .footer_heading_link,
// // // .footer_wrapper .footer_title_p,
// // // .footer_wrapper .footer_title_p a,
// // // .footer_wrapper .footer_title_p span,
// // // .footer_wrapper .footer_heading a,
// // // .footer_wrapper h1, .footer_wrapper h1 a,
// // // .footer_wrapper h2, .footer_wrapper h2 a,
// // // .footer_wrapper h3, .footer_wrapper h3 a,
// // // .footer_wrapper h4, .footer_wrapper h4 a,
// // // .footer_wrapper h5, .footer_wrapper h5 a,
// // // .footer_wrapper h6, .footer_wrapper h6 a {
// // //   color: var(--dynamic-footer-text) !important;
// // // }
// // //   /* 4. Ensure horizontal section action words have no underline on hover */
// // //   .action-word-link {
// // //     font-weight: 400 !important;
// // //     color: inherit !important;
// // //     text-decoration: none !important;
// // //   }
// // //   .action-word-link:hover {
// // //     color: #ff914d !important;
// // //     text-decoration: none !important; 
// // //   }
// // //     .footer_li, 
// // //   .footer_li a {
// // //     font-size: 13.5px !important;
// // //     font-weight: 400 !important; /* Overrides bold font weights */
// // //     line-height: 1.4 !important;
// // //   }

// // //   .designed-by-link {
// // //     color: var(--dynamic-footer-text) !important;
// // //     transition: color 0.3s ease;
// // //   }
  
// // //  .footer_wrapper .designed-by-link:hover {
// // //     color: #000000 !important;
// // //   }

// // //   .footer_wrapper .hz-section-heading {
// // //   font-size: 15px !important;
// // //   font-weight: 700 !important;
// // //   line-height: 1.4 !important;
// // // }


// // // .footer-linkcloud-container {
// // //   margin: 0;
// // //   line-height: 2.0; /* Adjust this value for vertical spacing between lines */
// // // }

// // // .cloud-link-item {
// // //   display: inline; /* Keeps them flowing together like a paragraph */
// // //   word-break: break-word;
// // // }


// // // .cloud-link-item::before {
// // //   content: "\\2022";
// // //   display: inline-block;
// // //   font-size: 18px; /* Increases the bullet size */
// // //   margin: 0 8px 0 0; /* Spacing around the bullet */
// // //   color: inherit;
// // //   opacity: 0.6;
// // //   vertical-align: middle; /* Keeps the larger bullet aligned with the text */
// // //   line-height: 1; /* Prevents the bullet from altering paragraph line height */
// // //   position: relative;
// // //   top: -1px;  
// // // }

// // // .cloud-link-item a {
// // //   margin-right: 8px;   /* space after the link text, before the next bullet */
// // // }
// // //   .cloud-link-item:last-child a {
// // //   margin-right: 0;     /* no trailing space after the last link */
// // // }

// // //   @media (max-width: 991px) {
// // //   .footer_wrapper {
// // //     padding-bottom: 80px !important; /* Adjust height based on your bottom nav bar */
// // //   }
// // // }

// // // `}} />

// // //       <div className="footer_wrapper pb-0 position-relative" style={{ "--dynamic-footer-bg": footerSettings?.backgroundColor || "#ffffff", "--dynamic-footer-text": footerSettings?.textColor || "#171717" }}>
// // //         <div className="container">
          
// // //           {/* ==================== 1. VERTICAL SECTION ==================== */}
// // //           {hasVerticalColumns && (
// // //           <div className="py-5 pb-0 mx-0 row justify-content-center">
// // //             <div className="col-lg-12">
// // //               <div className="row justify-content-lg-center g-4">
                
// // //                 {verticalColumns.length > 0 ? (
// // //                   verticalColumns.map((col, index) => (
// // //                     <div key={col.id || index} className="col-lg-3 col-md-4 col-6">
                      
// // //                       {/* Column 1 Brand Logo */}
// // //                       {index === 0 && col.logoUrl && (
// // //                         <div style={{ marginBottom: "40px" }}>
// // //                             <Image
// // //                               src={col.logoUrl}
// // //                               alt="High Creation Interior Logo"
// // //                               className="img-fluid"
// // //                               width={150}
// // //                               height={150}
// // //                               data-no-lazy="1"
// // //                               style={{ maxWidth: "180px", mixBlendMode: "multiply" }}
// // //                             />
// // //                         </div>
// // //                       )}

// // //                         {(col.blocks || []).map((block, bIndex) => {
// // //   const isTextTag =
// // //     block.headingTag === "p" ||
// // //     block.headingTag === "span" ||
// // //     block.headingTag === "text";

// // //   const HeadingTag = isTextTag
// // //     ? "p"
// // //     : (block.headingTag || "h4");
// // //   const firstLinksIndex = (col.blocks || []).findIndex(
// // //     (b) => b.type === "links"
// // //   );

// // //   const shouldShowTitle =
// // //     index !== 1 &&
// // //     index !== 2
// // //       ? !!block.title
// // //       : (
// // //           !!block.title &&
// // //           (block.type !== "links" || bIndex === firstLinksIndex)
// // //         );

// // //   return (
// // //     <div key={block.id || bIndex} className={index === 3 ? "" : "mb-3"} style={index === 3 ? { marginBottom: "16px" } : {}}>
// // //       {shouldShowTitle && (
// // //         isTextTag ? (
// // //           <p className="footer_title_p font-poppins" style={{ marginBottom: index === 3 ? "4px" : "2px", color: footerSettings?.textColor || "#171717" }}>
// // //             {block.url ? (
// // //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// // //                 {block.title}
// // //               </a>
// // //             ) : (
// // //               <span className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>{block.title}</span>
// // //             )}
// // //           </p>
// // //         ) : (
// // //           <HeadingTag className="footer_heading font-outfit fw-bold" style={{ color: footerSettings?.textColor || "#171717", marginBottom: index === 3 ? "4px" : "" }}>
// // //             {block.url ? (
// // //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// // //                 {block.title}
// // //               </a>
// // //             ) : (
// // //               block.title
// // //             )}
// // //           </HeadingTag>
// // //         )
// // //       )}

// // //       {/* TYPE 1: Contact Details */}
// // //       {block.type === "contact" && (
// // //         <div className="pt-0 font-quicksand" style={{ marginTop: "-8px", paddingBottom: (block.emails || []).some(Boolean) ? "2px" : "0px"}}>
// // //           {(block.emails || []).map((email, eIdx) => email && (
// // //             <p key={eIdx} style={{ paddingTop: eIdx === 0 && (block.emails || []).some(Boolean) ? "20px" : "0px" }}>
// // //               <a href={`mailto:${email}`} className="footer_contact_link d-inline-block">
// // //                 {email}
// // //               </a>
// // //             </p>
// // //           ))}
// // //           {(phonesOverride?.length ? phonesOverride : block.phones || []).map((phone, pIdx) => phone && (
// // //             <p key={pIdx} style={{ paddingTop: pIdx === 0 && (phonesOverride?.length ? phonesOverride : block.phones || []).some(Boolean) ? "20px" : "0px" }}>
// // //               <a href={`tel:${phone.trim()}`} className="text-black footer_contact_link d-inline-block">
// // //                 {phone.trim()}
// // //               </a>
// // //             </p>
// // //           ))}
// // //         </div>
// // //       )}

// // //       {/* TYPE 2: Navigation Links */}
// // //       {block.type === "links" && (
// // //         <ul className="list-unstyled ps-0 font-quicksand mt-0" style={{ marginBottom: 0 }}>
// // //           {(block.links || []).map((link, lIdx) => (
// // //             <li key={lIdx} className="footer_li" style={{ 
// // //               marginBottom: index === 3 
// // //                 ? (lIdx === (block.links || []).length - 1 ? "0px" : "16px") 
// // //                 : ((index === 1 || index === 2) ? "14px" : "0px") 
// // //             }}>
// // //               {index === 3 && (!link.url || link.url.trim() === "") ? (
// // //                 <span className="fw-normal" style={{ color: "inherit", display: "inline-block" }}>
// // //                   {link.label}
// // //                 </span>
// // //               ) : (
// // //                 <a href={link.url || "#"} className="fw-normal">
// // //                   {link.label}
// // //                 </a>
// // //               )}
// // //             </li>
// // //           ))}
// // //         </ul>
// // //       )}

// // //       {/* TYPE 3: Text / Address Content */}
// // //       {block.type === "text" && (
// // //         <div className="font-quicksand pt-0" style={{ whiteSpace: "pre-line", fontSize: "13.5px", lineHeight: "1.4" }}>
// // //           {block.content}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // //                       })}
// // //                     </div>
// // //                   ))
// // //                 ) :  null}

// // //               </div>
// // //             </div>
// // //           </div>
// // // )}

// // //           {/* LINE DIVIDER 1 */}
// // // {hasVerticalColumns && hasBottomBarContent && (
// // //   // <div className="col-lg-10 mx-auto">
// // //     <hr className="my-4 section-divider" />
// // //   // </div>
// // // )}

// // //           {/* ==================== 2. BOTTOM BAR & SOCIAL LINKS ==================== */}
// // //           {hasBottomBarContent && (
// // //           <div className="col-lg-12 mx-auto px-3 px-lg-0">
// // //             <div className="footer-bottom-bar d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center gap-2 py-2 text-center">
              
// // //               {/* Left: Legal Links */}
// // //               <div className="footer-legal-links-col" style={{ minWidth: 0 }}>
// // //                 <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-0 font-quicksand align-items-center">
// // //                   {bottomBar.legalLinks?.length > 0 &&
// // //   bottomBar.legalLinks.map((lLink, idx) => (
// // //     <li key={idx} className={`footer_li  ${idx > 0 ? "border-start ps-2 ms-2 " : ""}`}>
// // //       <a href={lLink.url} className="footer-policy-link">
// // //         {lLink.label}
// // //       </a>
// // //     </li>
// // //   ))
// // // }
// // //                 </ul>
// // //               </div>

// // //               {/* Center: Copyright Text */}
// // //              <div className="flex-lg-shrink-0">
// // //                 {bottomBar.copyright && (
// // //   <p className="mb-0 team_description font-quicksand text-center" style={{ fontSize: "12px" }}>
// // //     {bottomBar.copyright}
// // //   </p>
// // // )}
// // //               </div>

// // //               {/* Right: Social Icons */}
// // //               <div className="flex-lg-shrink-0">
// // //                 <div className="social-links d-flex flex-wrap gap-2 my-0">
// // //                     {(bottomBar.socials?.facebook || settings?.facebook_url) && (
// // //                         <a href={bottomBar.socials?.facebook || settings?.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn fb" aria-label="Facebook">
// // //                             <FaFacebookF size={14} />
// // //                         </a>
// // //                     )}
// // //                     {(bottomBar.socials?.instagram || settings?.instagram_url) && (
// // //                         <a href={bottomBar.socials?.instagram || settings?.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn ig" aria-label="Instagram">
// // //                             <FaInstagram size={14} />
// // //                         </a>
// // //                     )}
// // //                     {(bottomBar.socials?.twitter || settings?.twitter_url) && (
// // //                         <a href={bottomBar.socials?.twitter || settings?.twitter_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn tw" aria-label="X (Twitter)">
// // //                             <FaTwitter size={14} />
// // //                         </a>
// // //                     )}
// // //                     {(bottomBar.socials?.linkedin || settings?.linkedin_url) && (
// // //                         <a href={bottomBar.socials?.linkedin || settings?.linkedin_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn in" aria-label="LinkedIn">
// // //                             <FaLinkedin size={14} />
// // //                         </a>
// // //                     )}
// // //                     {bottomBar.socials?.pinterest && (
// // //                         <a href={bottomBar.socials.pinterest} target="_blank" rel="noopener noreferrer" className="footer-social-btn pi" aria-label="Pinterest">
// // //                             <FaPinterest size={14} />
// // //                         </a>
// // //                     )}
// // //                     {bottomBar.socials?.youtube && (
// // //                         <a href={bottomBar.socials.youtube} target="_blank" rel="noopener noreferrer" className="footer-social-btn yt" aria-label="YouTube">
// // //                             <FaYoutube size={14} />
// // //                         </a>
// // //                     )}
// // //                     {bottomBar.socials?.whatsapp && (
// // //                         <a href={bottomBar.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-social-btn wa" aria-label="WhatsApp">
// // //                             <FaWhatsapp size={14} />
// // //                         </a>
// // //                     )}
// // //                 </div>
// // //               </div>

// // //             </div>
// // //           </div>
// // //           )}

// // //          {/* LINE DIVIDER 2 */}
// // // {hasBottomBarContent && hasHorizontalSections && (
// // //   // <div className="col-lg-10 mx-auto">
// // //     <hr className="my-3 section-divider" />
// // //   // </div>
// // // )}

// // //           {/* ==================== 3. HORIZONTAL SECTION ==================== */}
// // //           {horizontalSections.length > 0 && (
// // //             <div className="col-lg-12 mx-auto mb-4 font-quicksand">
// // //               {horizontalSections.map((sec, idx) => {
// // //                 const validTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // //                 const rawTag = sec.headingTag ? String(sec.headingTag).toLowerCase() : "h6";
// // //                 const HorizontalHeading = validTags.includes(rawTag) ? rawTag : "h6";

// // //                 return (
// // //                   <div key={sec.id || idx} className="mb-3">
// // //                     {sec.type === "standard" && (
// // //                       <div>
// // //                         {sec.title && (
// // //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717", fontSize: "15px", fontWeight: 700, lineHeight: 1.4 }}>
// // //                             {sec.title}
// // //                           </HorizontalHeading>
// // //                         )}

// // // {sec.description && (
// // //   <div
// // //     className="mb-1 footer-desc-content"
// // //     dangerouslySetInnerHTML={{ __html: sec.description }}
// // //   />
// // // )}
// // //                       </div>
// // //                     )}

// // //                     {sec.type === "linkCloud" && (
// // //                       <div>
// // //                         {sec.title && (
// // //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717" }}>
// // //                             {sec.title}
// // //                           </HorizontalHeading>
// // //                         )}
            

// // //                         <div className="footer-linkcloud-container mb-0">
// // //   {(sec.cloudLinks || []).map((cLink, cIdx) => (
// // //     <span key={cIdx} className="cloud-link-item">
// // //       <a href={cLink.url} className="small">
// // //         {cLink.label}
// // //       </a>
// // //     </span>
// // //   ))}
// // // </div>
                    
// // //                       </div>
// // //                     )}
// // //                     {idx < horizontalSections.length - 1 && <hr className="my-3 text-muted opacity-50 section-divider" />}
// // //                   </div>
// // //                 );
// // //               })}
// // //             </div>
// // //           )}

// // //           {bottomBar.designedBy && <hr className="section-divider" />} 

// // //           {/* ==================== 4. DESIGNED BY CREDIT ==================== */}
// // //           {bottomBar.designedBy && (
// // //   <div className="col-lg-12 mx-auto pb-4">
// // //     <p className="text-center text-lg-end team_description font-quicksand mb-0" style={{ fontSize: "13px" }}>
// // //       {`Designed By `}
// // //       <a href="#" className="fw-bold text-decoration-none designed-by-link">
// // //         {bottomBar.designedBy}
// // //       </a>
// // //     </p>
// // //   </div>
// // // )}

// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Footer;




// // "use client";
// // import Image from "next/image";
// // import {
// //   FaFacebookF,
// //   FaInstagram,
// //   FaLinkedin,
// //   FaTwitter,
// //   FaYoutube,
// //   FaPinterest
// // } from "react-icons/fa";
// // import api from "@/utils/api";
// // import { useEffect, useState } from "react";
// // import { usePathname } from "next/navigation";
// // import { mergeGlobalContact } from "@/utils/globalContact"; // Task 33


// // const Footer = ({
// //   initialProfiles = {},
// //   initialRules = [],
// //   initialLinks = [],
// //   initialSettings = {},
// //   phonesOverride = null, // landing-page replicas show their own number instead of the CMS footer phones
// // }) => {
// //   const [footerlink, setData] = useState(initialLinks);
// //   const [settings, setSettings] = useState(initialSettings);
// //   const currentYear = new Date().getFullYear();

// //   const [allProfilesData, setAllProfilesData] = useState(initialProfiles);
// //   const [visibilityRules, setVisibilityRules] = useState(initialRules);
// //   const pathname = usePathname();

// //   useEffect(() => {
// //   const fetchFooterProfiles = async () => {
// //     try {
// //       const res = await api.get("/cms-content/footer_profiles");
// //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// //       let parsed = record?.json_content;
// //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// //         parsed = JSON.parse(parsed.json_content);
// //       } else if (typeof parsed === "string") {
// //         try { parsed = JSON.parse(parsed); } catch { parsed = {}; }
// //       }
// //       setAllProfilesData(parsed || {});
// //     } catch (err) { console.error("Error fetching footer profiles:", err); }
// //   };

// //   const fetchVisibilityRules = async () => {
// //     try {
// //       const res = await api.get("/cms-content/footer_page_rules");
// //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// //       let parsed = record?.json_content;
// //       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
// //         parsed = JSON.parse(parsed.json_content);
// //       } else if (typeof parsed === "string") {
// //         try { parsed = JSON.parse(parsed); } catch { parsed = []; }
// //       }
// //       setVisibilityRules(Array.isArray(parsed) ? parsed : []);
// //     } catch (err) { console.error("Error fetching visibility rules:", err); }
// //   };

// //     if (Object.keys(initialProfiles).length === 0) fetchFooterProfiles();
// //   if (initialRules.length === 0) fetchVisibilityRules();
// //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // }, []);

// // const matchesPattern = (pattern, path) =>
// //   pattern === "/" ? path === "/" :
// //   pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -2)) :
// //   path === pattern;

// // const matchedRule = visibilityRules.find(r => matchesPattern(r.pattern, pathname));
// // const shouldHide = matchedRule?.type === "hidden";
// // const resolvedProfileKey = matchedRule?.profileKey || "default";
// // const cmsFooter = allProfilesData[resolvedProfileKey] || allProfilesData["default"] || null;

  
// //   useEffect(() => {
// //   const fetchfooterlink = async () => {
// //     try {
// //       const response = await api.get("/footer-link");
// //       const priorityOrder = ["Noida","Ghaziabad","Greater Noida","Delhi","Dwarka","Faridabad","Gurugram","Manesar"];
// //       const rank = (t) => {
// //         const i = priorityOrder.findIndex((c) => t.toLowerCase().includes(c.toLowerCase()));
// //         return i === -1 ? 999 : i;
// //       };
// //       setData([...response.data].sort((a, b) => rank(a.title) - rank(b.title)));
// //     } catch (err) {
// //       console.error("Error fetching footer links:", err);
// //     }
// //   };

// //   const fetchSiteSettings = async () => {
// //     try {
// //       const response = await api.get("/site-settings");
// //       const rawData = response.data?.data || response.data;
// //       const settingsData = Array.isArray(rawData) ? rawData[0] : rawData;
// //       if (settingsData) setSettings(settingsData);
// //     } catch (err) {
// //       console.error("Error fetching Site Settings:", err);
// //     }
// //   };

// //     if (initialLinks.length === 0) fetchfooterlink();
// //   if (Object.keys(initialSettings).length === 0) fetchSiteSettings();
// //   // eslint-disable-next-line react-hooks/exhaustive-deps
// // }, []);

// //   // Task 33: when "Footer" is switched on in CMS > Global Site Settings, the contact column and the
// //   // social icons use the global details; otherwise the Manage Footer values stay exactly as before.
// //   const globalContact = mergeGlobalContact(settings);
// //   const syncFooter = globalContact.sync.footer;
// //   const cmsVerticalColumns = cmsFooter?.verticalColumns || [];
// //   const globalEmails = [globalContact.email, globalContact.care_email].filter(Boolean);
// //   const globalPhones = [globalContact.phone, globalContact.toll_free].filter(Boolean);
// //   let globalEmailsAssigned = false;
// //   let globalPhonesAssigned = false;

// //   // Address blocks in Manage Footer are configured as text blocks with their own
// //   // headings (Corporate Office, Experience Center, Workshop). When footer sync is
// //   // enabled, keep those headings/layouts but source the displayed addresses from
// //   // the same Global Site Settings fields used by the Contact page.
// //   const getGlobalFooterAddressContent = (block) => {
// //     const title = String(block.title || "").trim().toLowerCase();
// //     const content = String(block.content || "").trim().toLowerCase();
// //     const label = `${title} ${content}`;
// //     const offices = globalContact.offices || [];

// //     // Match Contact page behavior: first office = Corporate Office, second = Workshop.
// //     if (/\bworkshop\b/.test(label)) {
// //       return offices[1]?.address || block.content;
// //     }

// //     if (/\b(corporate|head)\s*office\b/.test(label)) {
// //       return offices[0]?.address || block.content;
// //     }

// //     // The footer shows the experience-center addresses under one heading, so retain
// //     // that presentation while updating the full list from Global Site Settings.
// //     if (/\bexperience\s*cent(?:er|re)s?\b/.test(label)) {
// //       const addresses = (globalContact.experience_centers || [])
// //         .map((center) => String(center?.address || "").trim())
// //         .filter(Boolean);
// //       return addresses.length ? addresses.join("\n\n") : block.content;
// //     }

// //     return block.content;
// //   };

// //   // Keep the contact layout configured in Manage Footer. For example, an "EMAIL US"
// //   // block that only had email entries should receive global emails only, while a
// //   // "FOR QUERY" block that only had phone entries should receive global phones only.
// //   // Assign each global list once so multiple contact blocks cannot repeat the same details.
// //   const verticalColumns = !syncFooter ? cmsVerticalColumns : cmsVerticalColumns.map((col) => ({
// //     ...col,
// //     blocks: (col.blocks || []).map((block) => {
// //       if (block.type === "text") {
// //         return { ...block, content: getGlobalFooterAddressContent(block) };
// //       }
// //       if (block.type !== "contact") return block;

// //       const hasEmailSlot = (block.emails || []).some((email) => String(email ?? "").trim());
// //       const hasPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
// //       const emails = hasEmailSlot && !globalEmailsAssigned ? globalEmails : [];
// //       const phones = hasPhoneSlot && !globalPhonesAssigned ? globalPhones : [];

// //       if (hasEmailSlot) globalEmailsAssigned = true;
// //       if (hasPhoneSlot) globalPhonesAssigned = true;

// //       return { ...block, emails, phones };
// //     }),
// //   }));
// //   const horizontalSections = cmsFooter?.horizontalSections || [];
// //   const cmsBottomBar = cmsFooter?.bottomBar || {};
// //   const bottomBar = !syncFooter ? cmsBottomBar : {
// //     ...cmsBottomBar,
// //     socials: {
// //       ...(cmsBottomBar.socials || {}),
// //       facebook: globalContact.socials.facebook_url,
// //       instagram: globalContact.socials.instagram_url,
// //       twitter: globalContact.socials.twitter_url,
// //       linkedin: globalContact.socials.linkedin_url,
// //       pinterest: globalContact.socials.pinterest_url,
// //       youtube: globalContact.socials.youtube_url,
// //     },
// //   };
// //   const footerSettings = cmsFooter?.footerSettings || { backgroundColor: "#ffffff" };

// //   if (shouldHide) return null;

// //   const hasVerticalColumns = verticalColumns.length > 0;
// // const hasBottomBarContent = !!(
// //   bottomBar.copyright ||
// //   (bottomBar.legalLinks?.length > 0) ||
// //   bottomBar.socials?.facebook || settings?.facebook_url ||
// //   bottomBar.socials?.instagram || settings?.instagram_url ||
// //   bottomBar.socials?.twitter || settings?.twitter_url ||
// //   bottomBar.socials?.linkedin || settings?.linkedin_url ||
// //   bottomBar.socials?.pinterest || settings?.pinterest_url ||
// //   bottomBar.socials?.youtube || settings?.youtube_url
// // );
// // const hasHorizontalSections = horizontalSections.length > 0;
// // const hasAnythingAboveHorizontal = hasVerticalColumns || hasBottomBarContent;
// //   return (
// //     <>
// //       <style dangerouslySetInnerHTML={{__html: `

// //       .footer-desc-content ul { list-style: disc; padding-left: 1.2rem; margin-bottom: 0; }
// // .footer-desc-content ol { list-style: decimal; padding-left: 1.2rem; margin-bottom: 0; }
// // .footer-desc-content p { margin-bottom: 0.5rem; }
// // .footer-desc-content a { color: inherit !important; text-decoration: none; }
// // .footer-desc-content a:hover { color: #ff914d !important; }

// //       .footer_wrapper h1, 
// // .footer_wrapper h2, 
// // .footer_wrapper h3, 
// // .footer_wrapper h4, 
// // .footer_wrapper h5, 
// // .footer_wrapper h6 {
// //   font-weight: 600; 
// //     margin-bottom: 0.15rem;
// //     color: var(--dynamic-footer-text);
// // }

// // .footer_wrapper h1 { font-size: 1.5rem; }
// //   .footer_wrapper h2 { font-size: 1.35rem; }
// //   .footer_wrapper h3 { font-size: 1.2rem; }
// //   .footer_wrapper h4 { font-size: 1.1rem; font-weight: 600; }
// //   .footer_wrapper h5 { font-size: 0.95rem; font-weight: 600; }
// //   .footer_wrapper h6 { font-size: 0.875rem; font-weight: 600; }

// //   .footer_wrapper p.footer_title_p {
// //     font-size: 13.5px !important;
// //     font-weight: 600 !important;
// //     margin-bottom: 0.25rem !important;
// //     color: var(--dynamic-footer-text);
// //   }

// //   .footer_li a, 
// //   .footer_wrapper .font-quicksand a, 
// //   .footer_wrapper .font-quicksand p, 
// //   .footer_wrapper .font-quicksand div {
// //     font-size: 13.5px !important;
// //     font-weight: 400 !important;
// //     line-height: 1.4;
// //   }


// //   /* Prevent contact details from inheriting bold weights */
// //   .footer_contact_link {
// //     font-size: 13.5px !important;
// //     font-weight: 400 !important;
// //     color: var(--dynamic-footer-text) !important;
// //   }

// //   .footer-social-btn {
// //     display: flex;
// //     align-items: center;
// //     justify-content: center;
// //     width: 36px;
// //     height: 36px;
// //     border-radius: 50%;
// //     background-color: #f1f5f9;
// //     color: #475569;
// //     text-decoration: none !important;
// //     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
// //   }
// //   .footer-social-btn:hover { transform: translateY(-3px); }

// //   @media (min-width: 992px) {

// //   .footer_wrapper .section-divider {
// //     width: 100vw;
// //     max-width: 100vw;
// //     margin-left: calc(50% - 50vw);
// //     margin-right: calc(50% - 50vw);
// //   }

// //   /* --- 1. PERFECT CENTERING & EQUAL GAPS --- */
// //     .footer-bottom-bar {
// //       display: grid !important;
// //       grid-template-columns: 1fr auto 1fr !important;
// //       align-items: center !important;
// //       width: 100%;
// //     }
// //     .footer-bottom-bar > div:nth-child(1) { justify-self: start !important; }
// //     .footer-bottom-bar > div:nth-child(2) { justify-self: center !important; }
// //     .footer-bottom-bar > div:nth-child(3) { justify-self: end !important; }

// //     /* --- 2. ALIGN PRIVACY & CANCELLATION POLICIES --- */
// //     .footer-legal-links-col ul {
// //       display: grid !important;
// //       grid-template-columns: max-content max-content !important;
// //       row-gap: 6px !important;
// //       column-gap: 14px !important;
// //     }
    
// //     /* Strip the mobile inline borders & margins that cause misalignment */
// //     .footer-legal-links-col ul li {
// //       border-left: none !important;
// //       padding-left: 0 !important;
// //       margin-left: 0 !important;
// //     }
    
// //     /* Re-apply the vertical divider line ONLY to the right-column items (even) */
// //     .footer-legal-links-col ul li:nth-child(even) {
// //       border-left: 1px solid #dee2e6 !important;
// //       padding-left: 14px !important;
// //     }

// //     .footer-legal-links-col + div p,
// //     .footer-legal-links-col ~ div .social-links {
// //       white-space: nowrap;
// //     }
// //     .footer-legal-links-col ~ div .social-links {
// //       flex-wrap: nowrap !important;
// //     }
// // }
  
// //   /* 1. Added !important to colors so they override any global link hover colors */
// //   .footer-social-btn.fb:hover { background-color: #1877F2 !important; color: white !important; box-shadow: 0 6px 12px rgba(24, 119, 242, 0.3); }
// //   .footer-social-btn.ig:hover { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important; color: white !important; box-shadow: 0 6px 12px rgba(214, 36, 159, 0.3); }
// //   .footer-social-btn.tw:hover { background-color: #000000 !important; color: white !important; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
// //   .footer-social-btn.in:hover { background-color: #0A66C2 !important; color: white !important; box-shadow: 0 6px 12px rgba(10, 102, 194, 0.3); }
// //   .footer-social-btn.pi:hover { background-color: #E60023 !important; color: white !important; box-shadow: 0 6px 12px rgba(230, 0, 35, 0.3); }
// //   .footer-social-btn.yt:hover { background-color: #FF0000 !important; color: white !important; box-shadow: 0 6px 12px rgba(255, 0, 0, 0.3); }
  
// //   .footer_wrapper {
// //     background-color: var(--dynamic-footer-bg) !important;
// //     color: var(--dynamic-footer-text) !important;
// //     overflow-x: hidden;
// //   }

// //   /* 2. Global Hover effect - strictly excluding underlines and social/policy classes */
// //   .footer_wrapper a {
// //     text-decoration: none !important;
// //     color: var(--dynamic-footer-text);
// //   }
// //   .footer_wrapper a:not(.btn):not(.footer-social-btn):not(.footer-policy-link):not(.designed-by-link):hover {
// //     color: #ff914d !important;
// //     text-decoration: none !important;
// //   }

// //   /* 3. Updated Policy Links to turn black on hover with no underline */
// //   .footer-policy-link {
// //     color: #ff4d4d !important;
// //     text-decoration: none !important;
// //   }
// //   .footer-policy-link:hover {
// //     color: #000000 !important;
// //     text-decoration: none !important;
// //   }

// //   .footer_wrapper h1, 
// //   .footer_wrapper h2, 
// //   .footer_wrapper h3, 
// //   .footer_wrapper h4, 
// //   .footer_wrapper h5, 
// //   .footer_wrapper h6, 
// //   .footer_wrapper p, 
// //   .footer_wrapper span, 
// //   .footer_wrapper div {
// //     color: var(--dynamic-footer-text);
// //   }

// //   .footer_wrapper .footer_heading,
// // .footer_wrapper .footer_heading_link,
// // .footer_wrapper .footer_title_p,
// // .footer_wrapper .footer_title_p a,
// // .footer_wrapper .footer_title_p span,
// // .footer_wrapper .footer_heading a,
// // .footer_wrapper h1, .footer_wrapper h1 a,
// // .footer_wrapper h2, .footer_wrapper h2 a,
// // .footer_wrapper h3, .footer_wrapper h3 a,
// // .footer_wrapper h4, .footer_wrapper h4 a,
// // .footer_wrapper h5, .footer_wrapper h5 a,
// // .footer_wrapper h6, .footer_wrapper h6 a {
// //   color: var(--dynamic-footer-text) !important;
// // }
// //   /* 4. Ensure horizontal section action words have no underline on hover */
// //   .action-word-link {
// //     font-weight: 400 !important;
// //     color: inherit !important;
// //     text-decoration: none !important;
// //   }
// //   .action-word-link:hover {
// //     color: #ff914d !important;
// //     text-decoration: none !important; 
// //   }
// //     .footer_li, 
// //   .footer_li a {
// //     font-size: 13.5px !important;
// //     font-weight: 400 !important; /* Overrides bold font weights */
// //     line-height: 1.4 !important;
// //   }

// //   .designed-by-link {
// //     color: var(--dynamic-footer-text) !important;
// //     transition: color 0.3s ease;
// //   }
  
// //  .footer_wrapper .designed-by-link:hover {
// //     color: #000000 !important;
// //   }

// //   .footer_wrapper .hz-section-heading {
// //   font-size: 15px !important;
// //   font-weight: 700 !important;
// //   line-height: 1.4 !important;
// // }


// // .footer-linkcloud-container {
// //   margin: 0;
// //   line-height: 2.0; /* Adjust this value for vertical spacing between lines */
// // }

// // .cloud-link-item {
// //   display: inline; /* Keeps them flowing together like a paragraph */
// //   word-break: break-word;
// // }


// // .cloud-link-item::before {
// //   content: "\\2022";
// //   display: inline-block;
// //   font-size: 18px; /* Increases the bullet size */
// //   margin: 0 8px 0 0; /* Spacing around the bullet */
// //   color: inherit;
// //   opacity: 0.6;
// //   vertical-align: middle; /* Keeps the larger bullet aligned with the text */
// //   line-height: 1; /* Prevents the bullet from altering paragraph line height */
// //   position: relative;
// //   top: -1px;  
// // }

// // .cloud-link-item a {
// //   margin-right: 8px;   /* space after the link text, before the next bullet */
// // }
// //   .cloud-link-item:last-child a {
// //   margin-right: 0;     /* no trailing space after the last link */
// // }

// //   @media (max-width: 991px) {
// //   .footer_wrapper {
// //     padding-bottom: 80px !important; /* Adjust height based on your bottom nav bar */
// //   }
// // }

// // `}} />

// //       <div className="footer_wrapper pb-0 position-relative" style={{ "--dynamic-footer-bg": footerSettings?.backgroundColor || "#ffffff", "--dynamic-footer-text": footerSettings?.textColor || "#171717" }}>
// //         <div className="container">
          
// //           {/* ==================== 1. VERTICAL SECTION ==================== */}
// //           {hasVerticalColumns && (
// //           <div className="py-5 pb-0 mx-0 row justify-content-center">
// //             <div className="col-lg-12">
// //               <div className="row justify-content-lg-center g-4">
                
// //                 {verticalColumns.length > 0 ? (
// //                   verticalColumns.map((col, index) => (
// //                     <div key={col.id || index} className="col-lg-3 col-md-4 col-6">
                      
// //                       {/* Column 1 Brand Logo */}
// //                       {index === 0 && col.logoUrl && (
// //                         <div style={{ marginBottom: "40px" }}>
// //                             <Image
// //                               src={col.logoUrl}
// //                               alt="High Creation Interior Logo"
// //                               className="img-fluid"
// //                               width={150}
// //                               height={150}
// //                               data-no-lazy="1"
// //                               style={{ maxWidth: "180px", mixBlendMode: "multiply" }}
// //                             />
// //                         </div>
// //                       )}

// //                         {(col.blocks || []).map((block, bIndex) => {
// //   const hasConfiguredPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
// //   const renderedPhones = hasConfiguredPhoneSlot && phonesOverride?.length
// //     ? phonesOverride
// //     : (block.phones || []);
// //   const isTextTag =
// //     block.headingTag === "p" ||
// //     block.headingTag === "span" ||
// //     block.headingTag === "text";

// //   const HeadingTag = isTextTag
// //     ? "p"
// //     : (block.headingTag || "h4");
// //   const firstLinksIndex = (col.blocks || []).findIndex(
// //     (b) => b.type === "links"
// //   );

// //   const shouldShowTitle =
// //     index !== 1 &&
// //     index !== 2
// //       ? !!block.title
// //       : (
// //           !!block.title &&
// //           (block.type !== "links" || bIndex === firstLinksIndex)
// //         );

// //   return (
// //     <div key={block.id || bIndex} className={index === 3 ? "" : "mb-3"} style={index === 3 ? { marginBottom: "16px" } : {}}>
// //       {shouldShowTitle && (
// //         isTextTag ? (
// //           <p className="footer_title_p font-poppins" style={{ marginBottom: index === 3 ? "4px" : "2px", color: footerSettings?.textColor || "#171717" }}>
// //             {block.url ? (
// //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// //                 {block.title}
// //               </a>
// //             ) : (
// //               <span className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>{block.title}</span>
// //             )}
// //           </p>
// //         ) : (
// //           <HeadingTag className="footer_heading font-outfit fw-bold" style={{ color: footerSettings?.textColor || "#171717", marginBottom: index === 3 ? "4px" : "" }}>
// //             {block.url ? (
// //               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
// //                 {block.title}
// //               </a>
// //             ) : (
// //               block.title
// //             )}
// //           </HeadingTag>
// //         )
// //       )}

// //       {/* TYPE 1: Contact Details */}
// //       {block.type === "contact" && (
// //         <div className="pt-0 font-quicksand" style={{ marginTop: "-8px", paddingBottom: (block.emails || []).some(Boolean) ? "2px" : "0px"}}>
// //           {(block.emails || []).map((email, eIdx) => email && (
// //             <p key={eIdx} style={{ paddingTop: eIdx === 0 && (block.emails || []).some(Boolean) ? "20px" : "0px" }}>
// //               <a href={`mailto:${email}`} className="footer_contact_link d-inline-block">
// //                 {email}
// //               </a>
// //             </p>
// //           ))}
// //           {renderedPhones.map((phone, pIdx) => phone && (
// //             <p key={pIdx} style={{ paddingTop: pIdx === 0 && renderedPhones.some(Boolean) ? "20px" : "0px" }}>
// //               <a href={`tel:${phone.trim()}`} className="text-black footer_contact_link d-inline-block">
// //                 {phone.trim()}
// //               </a>
// //             </p>
// //           ))}
// //         </div>
// //       )}

// //       {/* TYPE 2: Navigation Links */}
// //       {block.type === "links" && (
// //         <ul className="list-unstyled ps-0 font-quicksand mt-0" style={{ marginBottom: 0 }}>
// //           {(block.links || []).map((link, lIdx) => (
// //             <li key={lIdx} className="footer_li" style={{ 
// //               marginBottom: index === 3 
// //                 ? (lIdx === (block.links || []).length - 1 ? "0px" : "16px") 
// //                 : ((index === 1 || index === 2) ? "14px" : "0px") 
// //             }}>
// //               {index === 3 && (!link.url || link.url.trim() === "") ? (
// //                 <span className="fw-normal" style={{ color: "inherit", display: "inline-block" }}>
// //                   {link.label}
// //                 </span>
// //               ) : (
// //                 <a href={link.url || "#"} className="fw-normal">
// //                   {link.label}
// //                 </a>
// //               )}
// //             </li>
// //           ))}
// //         </ul>
// //       )}

// //       {/* TYPE 3: Text / Address Content */}
// //       {block.type === "text" && (
// //         <div className="font-quicksand pt-0" style={{ whiteSpace: "pre-line", fontSize: "13.5px", lineHeight: "1.4" }}>
// //           {block.content}
// //         </div>
// //       )}
// //     </div>
// //   );
// //                       })}
// //                     </div>
// //                   ))
// //                 ) :  null}

// //               </div>
// //             </div>
// //           </div>
// // )}

// //           {/* LINE DIVIDER 1 */}
// // {hasVerticalColumns && hasBottomBarContent && (
// //   // <div className="col-lg-10 mx-auto">
// //     <hr className="my-4 section-divider" />
// //   // </div>
// // )}

// //           {/* ==================== 2. BOTTOM BAR & SOCIAL LINKS ==================== */}
// //           {hasBottomBarContent && (
// //           <div className="col-lg-12 mx-auto px-3 px-lg-0">
// //             <div className="footer-bottom-bar d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center gap-2 py-2 text-center">
              
// //               {/* Left: Legal Links */}
// //               <div className="footer-legal-links-col" style={{ minWidth: 0 }}>
// //                 <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-0 font-quicksand align-items-center">
// //                   {bottomBar.legalLinks?.length > 0 &&
// //   bottomBar.legalLinks.map((lLink, idx) => (
// //     <li key={idx} className={`footer_li  ${idx > 0 ? "border-start ps-2 ms-2 " : ""}`}>
// //       <a href={lLink.url} className="footer-policy-link">
// //         {lLink.label}
// //       </a>
// //     </li>
// //   ))
// // }
// //                 </ul>
// //               </div>

// //               {/* Center: Copyright Text */}
// //              <div className="flex-lg-shrink-0">
// //                 {bottomBar.copyright && (
// //   <p className="mb-0 team_description font-quicksand text-center" style={{ fontSize: "12px" }}>
// //     {bottomBar.copyright}
// //   </p>
// // )}
// //               </div>

// //               {/* Right: Social Icons */}
// //               <div className="flex-lg-shrink-0">
// //                 <div className="social-links d-flex flex-wrap gap-2 my-0">
// //                     {(bottomBar.socials?.facebook || settings?.facebook_url) && (
// //                         <a href={bottomBar.socials?.facebook || settings?.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn fb" aria-label="Facebook">
// //                             <FaFacebookF size={14} />
// //                         </a>
// //                     )}
// //                     {(bottomBar.socials?.instagram || settings?.instagram_url) && (
// //                         <a href={bottomBar.socials?.instagram || settings?.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn ig" aria-label="Instagram">
// //                             <FaInstagram size={14} />
// //                         </a>
// //                     )}
// //                     {(bottomBar.socials?.twitter || settings?.twitter_url) && (
// //                         <a href={bottomBar.socials?.twitter || settings?.twitter_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn tw" aria-label="X (Twitter)">
// //                             <FaTwitter size={14} />
// //                         </a>
// //                     )}
// //                     {(bottomBar.socials?.linkedin || settings?.linkedin_url) && (
// //                         <a href={bottomBar.socials?.linkedin || settings?.linkedin_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn in" aria-label="LinkedIn">
// //                             <FaLinkedin size={14} />
// //                         </a>
// //                     )}
// //                     {bottomBar.socials?.pinterest && (
// //                         <a href={bottomBar.socials.pinterest} target="_blank" rel="noopener noreferrer" className="footer-social-btn pi" aria-label="Pinterest">
// //                             <FaPinterest size={14} />
// //                         </a>
// //                     )}
// //                     {bottomBar.socials?.youtube && (
// //                         <a href={bottomBar.socials.youtube} target="_blank" rel="noopener noreferrer" className="footer-social-btn yt" aria-label="YouTube">
// //                             <FaYoutube size={14} />
// //                         </a>
// //                     )}
// //                 </div>
// //               </div>

// //             </div>
// //           </div>
// //           )}

// //          {/* LINE DIVIDER 2 */}
// // {hasBottomBarContent && hasHorizontalSections && (
// //   // <div className="col-lg-10 mx-auto">
// //     <hr className="my-3 section-divider" />
// //   // </div>
// // )}

// //           {/* ==================== 3. HORIZONTAL SECTION ==================== */}
// //           {horizontalSections.length > 0 && (
// //             <div className="col-lg-12 mx-auto mb-4 font-quicksand">
// //               {horizontalSections.map((sec, idx) => {
// //                 const validTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
// //                 const rawTag = sec.headingTag ? String(sec.headingTag).toLowerCase() : "h6";
// //                 const HorizontalHeading = validTags.includes(rawTag) ? rawTag : "h6";

// //                 return (
// //                   <div key={sec.id || idx} className="mb-3">
// //                     {sec.type === "standard" && (
// //                       <div>
// //                         {sec.title && (
// //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717", fontSize: "15px", fontWeight: 700, lineHeight: 1.4 }}>
// //                             {sec.title}
// //                           </HorizontalHeading>
// //                         )}

// // {sec.description && (
// //   <div
// //     className="mb-1 footer-desc-content"
// //     dangerouslySetInnerHTML={{ __html: sec.description }}
// //   />
// // )}
// //                       </div>
// //                     )}

// //                     {sec.type === "linkCloud" && (
// //                       <div>
// //                         {sec.title && (
// //                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717" }}>
// //                             {sec.title}
// //                           </HorizontalHeading>
// //                         )}
            

// //                         <div className="footer-linkcloud-container mb-0">
// //   {(sec.cloudLinks || []).map((cLink, cIdx) => (
// //     <span key={cIdx} className="cloud-link-item">
// //       <a href={cLink.url} className="small">
// //         {cLink.label}
// //       </a>
// //     </span>
// //   ))}
// // </div>
                    
// //                       </div>
// //                     )}
// //                     {idx < horizontalSections.length - 1 && <hr className="my-3 text-muted opacity-50 section-divider" />}
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           )}

// //           {bottomBar.designedBy && <hr className="section-divider" />} 

// //           {/* ==================== 4. DESIGNED BY CREDIT ==================== */}
// //           {bottomBar.designedBy && (
// //   <div className="col-lg-12 mx-auto pb-4">
// //     <p className="text-center text-lg-end team_description font-quicksand mb-0" style={{ fontSize: "13px" }}>
// //       {`Designed By `}
// //       <a href="#" className="fw-bold text-decoration-none designed-by-link">
// //         {bottomBar.designedBy}
// //       </a>
// //     </p>
// //   </div>
// // )}

// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Footer;




// "use client";
// import Image from "next/image";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedin,
//   FaTwitter,
//   FaYoutube,
//   FaPinterest
// } from "react-icons/fa";
// import api from "@/utils/api";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { mergeGlobalContact } from "@/utils/globalContact"; // Task 33


// const Footer = ({
//   initialProfiles = {},
//   initialRules = [],
//   initialLinks = [],
//   initialSettings = {},
//   phonesOverride = null, // landing-page replicas show their own number instead of the CMS footer phones
// }) => {
//   const [footerlink, setData] = useState(initialLinks);
//   const [settings, setSettings] = useState(initialSettings);
//   const currentYear = new Date().getFullYear();

//   const [allProfilesData, setAllProfilesData] = useState(initialProfiles);
//   const [visibilityRules, setVisibilityRules] = useState(initialRules);
//   const pathname = usePathname();

//   useEffect(() => {
//   const fetchFooterProfiles = async () => {
//     try {
//       const res = await api.get("/cms-content/footer_profiles");
//       const record = Array.isArray(res.data) ? res.data[0] : res.data;
//       let parsed = record?.json_content;
//       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
//         parsed = JSON.parse(parsed.json_content);
//       } else if (typeof parsed === "string") {
//         try { parsed = JSON.parse(parsed); } catch { parsed = {}; }
//       }
//       setAllProfilesData(parsed || {});
//     } catch (err) { console.error("Error fetching footer profiles:", err); }
//   };

//   const fetchVisibilityRules = async () => {
//     try {
//       const res = await api.get("/cms-content/footer_page_rules");
//       const record = Array.isArray(res.data) ? res.data[0] : res.data;
//       let parsed = record?.json_content;
//       if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
//         parsed = JSON.parse(parsed.json_content);
//       } else if (typeof parsed === "string") {
//         try { parsed = JSON.parse(parsed); } catch { parsed = []; }
//       }
//       setVisibilityRules(Array.isArray(parsed) ? parsed : []);
//     } catch (err) { console.error("Error fetching visibility rules:", err); }
//   };

//     if (Object.keys(initialProfiles).length === 0) fetchFooterProfiles();
//   if (initialRules.length === 0) fetchVisibilityRules();
//   // eslint-disable-next-line react-hooks/exhaustive-deps
// }, []);

// const matchesPattern = (pattern, path) =>
//   pattern === "/" ? path === "/" :
//   pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -2)) :
//   path === pattern;

// const matchedRule = visibilityRules.find(r => matchesPattern(r.pattern, pathname));
// const shouldHide = matchedRule?.type === "hidden";
// const resolvedProfileKey = matchedRule?.profileKey || "default";
// const cmsFooter = allProfilesData[resolvedProfileKey] || allProfilesData["default"] || null;

  
//   useEffect(() => {
//   const fetchfooterlink = async () => {
//     try {
//       const response = await api.get("/footer-link");
//       const priorityOrder = ["Noida","Ghaziabad","Greater Noida","Delhi","Dwarka","Faridabad","Gurugram","Manesar"];
//       const rank = (t) => {
//         const i = priorityOrder.findIndex((c) => t.toLowerCase().includes(c.toLowerCase()));
//         return i === -1 ? 999 : i;
//       };
//       setData([...response.data].sort((a, b) => rank(a.title) - rank(b.title)));
//     } catch (err) {
//       console.error("Error fetching footer links:", err);
//     }
//   };

//   const fetchSiteSettings = async () => {
//     try {
//       const response = await api.get("/site-settings");
//       const rawData = response.data?.data || response.data;
//       const settingsData = Array.isArray(rawData) ? rawData[0] : rawData;
//       if (settingsData) setSettings(settingsData);
//     } catch (err) {
//       console.error("Error fetching Site Settings:", err);
//     }
//   };

//     if (initialLinks.length === 0) fetchfooterlink();
//   if (Object.keys(initialSettings).length === 0) fetchSiteSettings();
//   // eslint-disable-next-line react-hooks/exhaustive-deps
// }, []);

//   // Task 33: when "Footer" is switched on in CMS > Global Site Settings, the contact column and the
//   // social icons use the global details; otherwise the Manage Footer values stay exactly as before.
//   const globalContact = mergeGlobalContact(settings);
//   const syncFooter = globalContact.sync.footer;
//   const cmsVerticalColumns = cmsFooter?.verticalColumns || [];
//   const globalEmails = [globalContact.email, globalContact.care_email].filter(Boolean);
//   const globalPhones = [globalContact.phone, globalContact.toll_free].filter(Boolean);
//   let globalEmailsAssigned = false;
//   let globalPhonesAssigned = false;

//   // Address blocks in Manage Footer are configured as text blocks with their own
//   // headings (Corporate Office, Experience Center, Workshop). When footer sync is
//   // enabled, keep those headings/layouts but source the displayed addresses from
//   // the same Global Site Settings fields used by the Contact page.
//   const getGlobalFooterAddressContent = (block) => {
//     const title = String(block.title || "").trim().toLowerCase();
//     const content = String(block.content || "").trim().toLowerCase();
//     const label = `${title} ${content}`;
//     const offices = globalContact.offices || [];

//     // Match Contact page behavior: first office = Corporate Office, second = Workshop.
//     if (/\bworkshop\b/.test(label)) {
//       return offices[1]?.address || block.content;
//     }

//     if (/\b(corporate|head)\s*office\b/.test(label)) {
//       return offices[0]?.address || block.content;
//     }

//     // The footer shows the experience-center addresses under one heading, so retain
//     // that presentation while updating the full list from Global Site Settings.
//     if (/\bexperience\s*cent(?:er|re)s?\b/.test(label)) {
//       const addresses = (globalContact.experience_centers || [])
//         .map((center) => String(center?.address || "").trim())
//         .filter(Boolean);
//       return addresses.length ? addresses.join("\n\n") : block.content;
//     }

//     return block.content;
//   };

//   // Keep the contact layout configured in Manage Footer. For example, an "EMAIL US"
//   // block that only had email entries should receive global emails only, while a
//   // "FOR QUERY" block that only had phone entries should receive global phones only.
//   // Assign each global list once so multiple contact blocks cannot repeat the same details.
//   const verticalColumns = !syncFooter ? cmsVerticalColumns : cmsVerticalColumns.map((col) => ({
//     ...col,
//     blocks: (col.blocks || []).map((block) => {
//       if (block.type === "text") {
//         return { ...block, content: getGlobalFooterAddressContent(block) };
//       }
//       if (block.type !== "contact") return block;

//       const hasEmailSlot = (block.emails || []).some((email) => String(email ?? "").trim());
//       const hasPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
//       const emails = hasEmailSlot && !globalEmailsAssigned ? globalEmails : [];
//       const phones = hasPhoneSlot && !globalPhonesAssigned ? globalPhones : [];

//       if (hasEmailSlot) globalEmailsAssigned = true;
//       if (hasPhoneSlot) globalPhonesAssigned = true;

//       return { ...block, emails, phones };
//     }),
//   }));
//   const horizontalSections = cmsFooter?.horizontalSections || [];
//   const cmsBottomBar = cmsFooter?.bottomBar || {};
//   const bottomBar = !syncFooter ? cmsBottomBar : {
//     ...cmsBottomBar,
//     socials: {
//       ...(cmsBottomBar.socials || {}),
//       facebook: globalContact.socials.facebook_url,
//       instagram: globalContact.socials.instagram_url,
//       twitter: globalContact.socials.twitter_url,
//       linkedin: globalContact.socials.linkedin_url,
//       pinterest: globalContact.socials.pinterest_url,
//       youtube: globalContact.socials.youtube_url,
//     },
//   };
//   const footerSettings = cmsFooter?.footerSettings || { backgroundColor: "#ffffff" };

//   if (shouldHide) return null;

//   const hasVerticalColumns = verticalColumns.length > 0;
// const hasBottomBarContent = !!(
//   bottomBar.copyright ||
//   (bottomBar.legalLinks?.length > 0) ||
//   bottomBar.socials?.facebook || settings?.facebook_url ||
//   bottomBar.socials?.instagram || settings?.instagram_url ||
//   bottomBar.socials?.twitter || settings?.twitter_url ||
//   bottomBar.socials?.linkedin || settings?.linkedin_url ||
//   bottomBar.socials?.pinterest || settings?.pinterest_url ||
//   bottomBar.socials?.youtube || settings?.youtube_url
// );
// const hasHorizontalSections = horizontalSections.length > 0;
// const hasAnythingAboveHorizontal = hasVerticalColumns || hasBottomBarContent;
//   return (
//     <>
//       <style dangerouslySetInnerHTML={{__html: `

//       .footer-desc-content ul { list-style: disc; padding-left: 1.2rem; margin-bottom: 0; }
// .footer-desc-content ol { list-style: decimal; padding-left: 1.2rem; margin-bottom: 0; }
// .footer-desc-content p { margin-bottom: 0.5rem; }
// .footer-desc-content a { color: inherit !important; text-decoration: none; }
// .footer-desc-content a:hover { color: #ff914d !important; }

//       .footer_wrapper h1, 
// .footer_wrapper h2, 
// .footer_wrapper h3, 
// .footer_wrapper h4, 
// .footer_wrapper h5, 
// .footer_wrapper h6 {
//   font-weight: 600; 
//     margin-bottom: 0.15rem;
//     color: var(--dynamic-footer-text);
// }

// .footer_wrapper h1 { font-size: 1.5rem; }
//   .footer_wrapper h2 { font-size: 1.35rem; }
//   .footer_wrapper h3 { font-size: 1.2rem; }
//   .footer_wrapper h4 { font-size: 1.1rem; font-weight: 600; }
//   .footer_wrapper h5 { font-size: 0.95rem; font-weight: 600; }
//   .footer_wrapper h6 { font-size: 0.875rem; font-weight: 600; }

//   .footer_wrapper p.footer_title_p {
//     font-size: 13.5px !important;
//     font-weight: 600 !important;
//     margin-bottom: 0.25rem !important;
//     color: var(--dynamic-footer-text);
//   }

//   .footer_li a, 
//   .footer_wrapper .font-quicksand a, 
//   .footer_wrapper .font-quicksand p, 
//   .footer_wrapper .font-quicksand div {
//     font-size: 13.5px !important;
//     font-weight: 400 !important;
//     line-height: 1.4;
//   }


//   /* Prevent contact details from inheriting bold weights */
//   .footer_contact_link {
//     font-size: 13.5px !important;
//     font-weight: 400 !important;
//     color: var(--dynamic-footer-text) !important;
//   }

//   .footer-social-btn {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     width: 36px;
//     height: 36px;
//     border-radius: 50%;
//     background-color: #f1f5f9;
//     color: #475569;
//     text-decoration: none !important;
//     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//   }
//   .footer-social-btn:hover { transform: translateY(-3px); }

//   @media (min-width: 992px) {

//   .footer_wrapper .section-divider {
//     width: 100vw;
//     max-width: 100vw;
//     margin-left: calc(50% - 50vw);
//     margin-right: calc(50% - 50vw);
//   }

//   /* --- 1. PERFECT CENTERING & EQUAL GAPS --- */
//     .footer-bottom-bar {
//       display: grid !important;
//       grid-template-columns: 1fr auto 1fr !important;
//       align-items: center !important;
//       width: 100%;
//     }
//     .footer-bottom-bar > div:nth-child(1) { justify-self: start !important; }
//     .footer-bottom-bar > div:nth-child(2) { justify-self: center !important; }
//     .footer-bottom-bar > div:nth-child(3) { justify-self: end !important; }

//     /* --- 2. ALIGN PRIVACY & CANCELLATION POLICIES --- */
//     .footer-legal-links-col ul {
//       display: grid !important;
//       grid-template-columns: max-content max-content !important;
//       row-gap: 6px !important;
//       column-gap: 14px !important;
//     }
    
//     /* Strip the mobile inline borders & margins that cause misalignment */
//     .footer-legal-links-col ul li {
//       border-left: none !important;
//       padding-left: 0 !important;
//       margin-left: 0 !important;
//     }
    
//     /* Re-apply the vertical divider line ONLY to the right-column items (even) */
//     .footer-legal-links-col ul li:nth-child(even) {
//       border-left: 1px solid #dee2e6 !important;
//       padding-left: 14px !important;
//     }

//     .footer-legal-links-col + div p,
//     .footer-legal-links-col ~ div .social-links {
//       white-space: nowrap;
//     }
//     .footer-legal-links-col ~ div .social-links {
//       flex-wrap: nowrap !important;
//     }
// }
  
//   /* 1. Added !important to colors so they override any global link hover colors */
//   .footer-social-btn.fb:hover { background-color: #1877F2 !important; color: white !important; box-shadow: 0 6px 12px rgba(24, 119, 242, 0.3); }
//   .footer-social-btn.ig:hover { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important; color: white !important; box-shadow: 0 6px 12px rgba(214, 36, 159, 0.3); }
//   .footer-social-btn.tw:hover { background-color: #000000 !important; color: white !important; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
//   .footer-social-btn.in:hover { background-color: #0A66C2 !important; color: white !important; box-shadow: 0 6px 12px rgba(10, 102, 194, 0.3); }
//   .footer-social-btn.pi:hover { background-color: #E60023 !important; color: white !important; box-shadow: 0 6px 12px rgba(230, 0, 35, 0.3); }
//   .footer-social-btn.yt:hover { background-color: #FF0000 !important; color: white !important; box-shadow: 0 6px 12px rgba(255, 0, 0, 0.3); }
  
//   .footer_wrapper {
//     background-color: var(--dynamic-footer-bg) !important;
//     color: var(--dynamic-footer-text) !important;
//     overflow-x: hidden;
//   }

//   /* 2. Global Hover effect - strictly excluding underlines and social/policy classes */
//   .footer_wrapper a {
//     text-decoration: none !important;
//     color: var(--dynamic-footer-text);
//   }
//   .footer_wrapper a:not(.btn):not(.footer-social-btn):not(.footer-policy-link):not(.designed-by-link):hover {
//     color: #ff914d !important;
//     text-decoration: none !important;
//   }

//   /* 3. Updated Policy Links to turn black on hover with no underline */
//   .footer-policy-link {
//     color: #ff4d4d !important;
//     text-decoration: none !important;
//   }
//   .footer-policy-link:hover {
//     color: #000000 !important;
//     text-decoration: none !important;
//   }

//   .footer_wrapper h1, 
//   .footer_wrapper h2, 
//   .footer_wrapper h3, 
//   .footer_wrapper h4, 
//   .footer_wrapper h5, 
//   .footer_wrapper h6, 
//   .footer_wrapper p, 
//   .footer_wrapper span, 
//   .footer_wrapper div {
//     color: var(--dynamic-footer-text);
//   }

//   .footer_wrapper .footer_heading,
// .footer_wrapper .footer_heading_link,
// .footer_wrapper .footer_title_p,
// .footer_wrapper .footer_title_p a,
// .footer_wrapper .footer_title_p span,
// .footer_wrapper .footer_heading a,
// .footer_wrapper h1, .footer_wrapper h1 a,
// .footer_wrapper h2, .footer_wrapper h2 a,
// .footer_wrapper h3, .footer_wrapper h3 a,
// .footer_wrapper h4, .footer_wrapper h4 a,
// .footer_wrapper h5, .footer_wrapper h5 a,
// .footer_wrapper h6, .footer_wrapper h6 a {
//   color: var(--dynamic-footer-text) !important;
// }
//   /* 4. Ensure horizontal section action words have no underline on hover */
//   .action-word-link {
//     font-weight: 400 !important;
//     color: inherit !important;
//     text-decoration: none !important;
//   }
//   .action-word-link:hover {
//     color: #ff914d !important;
//     text-decoration: none !important; 
//   }
//     .footer_li, 
//   .footer_li a {
//     font-size: 13.5px !important;
//     font-weight: 400 !important; /* Overrides bold font weights */
//     line-height: 1.4 !important;
//   }

//   .designed-by-link {
//     color: var(--dynamic-footer-text) !important;
//     transition: color 0.3s ease;
//   }
  
//  .footer_wrapper .designed-by-link:hover {
//     color: #000000 !important;
//   }

//   .footer_wrapper .hz-section-heading {
//   font-size: 15px !important;
//   font-weight: 700 !important;
//   line-height: 1.4 !important;
// }


// .footer-linkcloud-container {
//   margin: 0;
//   line-height: 2.0; /* Adjust this value for vertical spacing between lines */
// }

// .cloud-link-item {
//   display: inline; /* Keeps them flowing together like a paragraph */
//   word-break: break-word;
// }


// .cloud-link-item::before {
//   content: "\\2022";
//   display: inline-block;
//   font-size: 18px; /* Increases the bullet size */
//   margin: 0 8px 0 0; /* Spacing around the bullet */
//   color: inherit;
//   opacity: 0.6;
//   vertical-align: middle; /* Keeps the larger bullet aligned with the text */
//   line-height: 1; /* Prevents the bullet from altering paragraph line height */
//   position: relative;
//   top: -1px;  
// }

// .cloud-link-item a {
//   margin-right: 8px;   /* space after the link text, before the next bullet */
// }
//   .cloud-link-item:last-child a {
//   margin-right: 0;     /* no trailing space after the last link */
// }

//   @media (max-width: 991px) {
//   .footer_wrapper {
//     padding-bottom: 80px !important; /* Adjust height based on your bottom nav bar */
//   }

//   /* MOB-02: 44px touch targets for footer links on phones / tablets */
//   .footer_wrapper ul.list-unstyled:not(.d-flex) > .footer_li { margin-bottom: 8px !important; }
//   .footer_wrapper .footer-legal-links-col .footer_li { margin-bottom: 0 !important; }
//   .footer_wrapper .footer-legal-links-col ul { row-gap: 8px; }
//   .footer_wrapper .footer_li a {
//     display: inline-flex; align-items: center; min-height: 32px; padding: 5px 0;
//   }
//   .footer_wrapper a.footer_heading_link {
//     display: inline-flex; align-items: center; min-height: 32px;
//   }
//   /* phone and email links: full-width tappable rows */
//   .footer_wrapper .footer_contact_link {
//     display: flex !important; align-items: center; width: 100%;
//     min-height: 32px; padding: 5px 0; overflow-wrap: anywhere;
//   }
//   /* link cloud: keep the paragraph look, but each link gets a 44px tap area */
//   .footer_wrapper .font-quicksand .footer-linkcloud-container { line-height: 34px; }
//   .footer_wrapper .cloud-link-item a { padding: 8px 0; }
//   .footer_wrapper .designed-by-link { display: inline-block; padding: 5px 0; }
//   .footer-social-btn { width: 44px; height: 44px; }
// }

// `}} />

//       <div className="footer_wrapper pb-0 position-relative" style={{ "--dynamic-footer-bg": footerSettings?.backgroundColor || "#ffffff", "--dynamic-footer-text": footerSettings?.textColor || "#171717" }}>
//         <div className="container">
          
//           {/* ==================== 1. VERTICAL SECTION ==================== */}
//           {hasVerticalColumns && (
//           <div className="py-5 pb-0 mx-0 row justify-content-center">
//             <div className="col-lg-12">
//               <div className="row justify-content-lg-center g-4">
                
//                 {verticalColumns.length > 0 ? (
//                   verticalColumns.map((col, index) => (
//                     <div key={col.id || index} className="col-lg-3 col-md-4 col-6">
                      
//                       {/* Column 1 Brand Logo */}
//                       {index === 0 && col.logoUrl && (
//                         <div style={{ marginBottom: "40px" }}>
//                             <Image
//                               src={col.logoUrl}
//                               alt="High Creation Interior Logo"
//                               className="img-fluid"
//                               width={150}
//                               height={150}
//                               data-no-lazy="1"
//                               style={{ maxWidth: "180px", mixBlendMode: "multiply" }}
//                             />
//                         </div>
//                       )}

//                         {(col.blocks || []).map((block, bIndex) => {
//   const hasConfiguredPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
//   const renderedPhones = hasConfiguredPhoneSlot && phonesOverride?.length
//     ? phonesOverride
//     : (block.phones || []);
//   const isTextTag =
//     block.headingTag === "p" ||
//     block.headingTag === "span" ||
//     block.headingTag === "text";

//   const HeadingTag = isTextTag
//     ? "p"
//     : (block.headingTag || "h4");
//   const firstLinksIndex = (col.blocks || []).findIndex(
//     (b) => b.type === "links"
//   );

//   const shouldShowTitle =
//     index !== 1 &&
//     index !== 2
//       ? !!block.title
//       : (
//           !!block.title &&
//           (block.type !== "links" || bIndex === firstLinksIndex)
//         );

//   return (
//     <div key={block.id || bIndex} className={index === 3 ? "" : "mb-3"} style={index === 3 ? { marginBottom: "16px" } : {}}>
//       {shouldShowTitle && (
//         isTextTag ? (
//           <p className="footer_title_p font-poppins" style={{ marginBottom: index === 3 ? "4px" : "2px", color: footerSettings?.textColor || "#171717" }}>
//             {block.url ? (
//               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
//                 {block.title}
//               </a>
//             ) : (
//               <span className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>{block.title}</span>
//             )}
//           </p>
//         ) : (
//           <HeadingTag className="footer_heading font-outfit fw-bold" style={{ color: footerSettings?.textColor || "#171717", marginBottom: index === 3 ? "4px" : "" }}>
//             {block.url ? (
//               <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
//                 {block.title}
//               </a>
//             ) : (
//               block.title
//             )}
//           </HeadingTag>
//         )
//       )}

//       {/* TYPE 1: Contact Details */}
//       {block.type === "contact" && (
//         <div className="pt-0 font-quicksand" style={{ marginTop: "-8px", paddingBottom: (block.emails || []).some(Boolean) ? "2px" : "0px"}}>
//           {(block.emails || []).map((email, eIdx) => email && (
//             <p key={eIdx} style={{ paddingTop: eIdx === 0 && (block.emails || []).some(Boolean) ? "20px" : "0px" }}>
//               <a href={`mailto:${email}`} className="footer_contact_link d-inline-block">
//                 {email}
//               </a>
//             </p>
//           ))}
//           {renderedPhones.map((phone, pIdx) => phone && (
//             <p key={pIdx} style={{ paddingTop: pIdx === 0 && renderedPhones.some(Boolean) ? "20px" : "0px" }}>
//               <a href={`tel:${phone.trim()}`} className="text-black footer_contact_link d-inline-block">
//                 {phone.trim()}
//               </a>
//             </p>
//           ))}
//         </div>
//       )}

//       {/* TYPE 2: Navigation Links */}
//       {block.type === "links" && (
//         <ul className="list-unstyled ps-0 font-quicksand mt-0" style={{ marginBottom: 0 }}>
//           {(block.links || []).map((link, lIdx) => (
//             <li key={lIdx} className="footer_li" style={{ 
//               marginBottom: index === 3 
//                 ? (lIdx === (block.links || []).length - 1 ? "0px" : "16px") 
//                 : ((index === 1 || index === 2) ? "14px" : "0px") 
//             }}>
//               {index === 3 && (!link.url || link.url.trim() === "") ? (
//                 <span className="fw-normal" style={{ color: "inherit", display: "inline-block" }}>
//                   {link.label}
//                 </span>
//               ) : (
//                 <a href={link.url || "#"} className="fw-normal">
//                   {link.label}
//                 </a>
//               )}
//             </li>
//           ))}
//         </ul>
//       )}

//       {/* TYPE 3: Text / Address Content */}
//       {block.type === "text" && (
//         <div className="font-quicksand pt-0" style={{ whiteSpace: "pre-line", fontSize: "13.5px", lineHeight: "1.4" }}>
//           {block.content}
//         </div>
//       )}
//     </div>
//   );
//                       })}
//                     </div>
//                   ))
//                 ) :  null}

//               </div>
//             </div>
//           </div>
// )}

//           {/* LINE DIVIDER 1 */}
// {hasVerticalColumns && hasBottomBarContent && (
//   // <div className="col-lg-10 mx-auto">
//     <hr className="my-4 section-divider" />
//   // </div>
// )}

//           {/* ==================== 2. BOTTOM BAR & SOCIAL LINKS ==================== */}
//           {hasBottomBarContent && (
//           <div className="col-lg-12 mx-auto px-3 px-lg-0">
//             <div className="footer-bottom-bar d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center gap-2 py-2 text-center">
              
//               {/* Left: Legal Links */}
//               <div className="footer-legal-links-col" style={{ minWidth: 0 }}>
//                 <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-0 font-quicksand align-items-center">
//                   {bottomBar.legalLinks?.length > 0 &&
//   bottomBar.legalLinks.map((lLink, idx) => (
//     <li key={idx} className={`footer_li  ${idx > 0 ? "border-start ps-2 ms-2 " : ""}`}>
//       <a href={lLink.url} className="footer-policy-link">
//         {lLink.label}
//       </a>
//     </li>
//   ))
// }
//                 </ul>
//               </div>

//               {/* Center: Copyright Text */}
//              <div className="flex-lg-shrink-0">
//                 {bottomBar.copyright && (
//   <p className="mb-0 team_description font-quicksand text-center" style={{ fontSize: "12px" }}>
//     {bottomBar.copyright}
//   </p>
// )}
//               </div>

//               {/* Right: Social Icons */}
//               <div className="flex-lg-shrink-0">
//                 <div className="social-links d-flex flex-wrap gap-2 my-0">
//                     {(bottomBar.socials?.facebook || settings?.facebook_url) && (
//                         <a href={bottomBar.socials?.facebook || settings?.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn fb" aria-label="Facebook">
//                             <FaFacebookF size={14} />
//                         </a>
//                     )}
//                     {(bottomBar.socials?.instagram || settings?.instagram_url) && (
//                         <a href={bottomBar.socials?.instagram || settings?.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn ig" aria-label="Instagram">
//                             <FaInstagram size={14} />
//                         </a>
//                     )}
//                     {(bottomBar.socials?.twitter || settings?.twitter_url) && (
//                         <a href={bottomBar.socials?.twitter || settings?.twitter_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn tw" aria-label="X (Twitter)">
//                             <FaTwitter size={14} />
//                         </a>
//                     )}
//                     {(bottomBar.socials?.linkedin || settings?.linkedin_url) && (
//                         <a href={bottomBar.socials?.linkedin || settings?.linkedin_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn in" aria-label="LinkedIn">
//                             <FaLinkedin size={14} />
//                         </a>
//                     )}
//                     {bottomBar.socials?.pinterest && (
//                         <a href={bottomBar.socials.pinterest} target="_blank" rel="noopener noreferrer" className="footer-social-btn pi" aria-label="Pinterest">
//                             <FaPinterest size={14} />
//                         </a>
//                     )}
//                     {bottomBar.socials?.youtube && (
//                         <a href={bottomBar.socials.youtube} target="_blank" rel="noopener noreferrer" className="footer-social-btn yt" aria-label="YouTube">
//                             <FaYoutube size={14} />
//                         </a>
//                     )}
//                 </div>
//               </div>

//             </div>
//           </div>
//           )}

//          {/* LINE DIVIDER 2 */}
// {hasBottomBarContent && hasHorizontalSections && (
//   // <div className="col-lg-10 mx-auto">
//     <hr className="my-3 section-divider" />
//   // </div>
// )}

//           {/* ==================== 3. HORIZONTAL SECTION ==================== */}
//           {horizontalSections.length > 0 && (
//             <div className="col-lg-12 mx-auto mb-4 font-quicksand">
//               {horizontalSections.map((sec, idx) => {
//                 const validTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
//                 const rawTag = sec.headingTag ? String(sec.headingTag).toLowerCase() : "h6";
//                 const HorizontalHeading = validTags.includes(rawTag) ? rawTag : "h6";

//                 return (
//                   <div key={sec.id || idx} className="mb-3">
//                     {sec.type === "standard" && (
//                       <div>
//                         {sec.title && (
//                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717", fontSize: "15px", fontWeight: 700, lineHeight: 1.4 }}>
//                             {sec.title}
//                           </HorizontalHeading>
//                         )}

// {sec.description && (
//   <div
//     className="mb-1 footer-desc-content"
//     dangerouslySetInnerHTML={{ __html: sec.description }}
//   />
// )}
//                       </div>
//                     )}

//                     {sec.type === "linkCloud" && (
//                       <div>
//                         {sec.title && (
//                           <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717" }}>
//                             {sec.title}
//                           </HorizontalHeading>
//                         )}
            

//                         <div className="footer-linkcloud-container mb-0">
//   {(sec.cloudLinks || []).map((cLink, cIdx) => (
//     <span key={cIdx} className="cloud-link-item">
//       <a href={cLink.url} className="small">
//         {cLink.label}
//       </a>
//     </span>
//   ))}
// </div>
                    
//                       </div>
//                     )}
//                     {idx < horizontalSections.length - 1 && <hr className="my-3 text-muted opacity-50 section-divider" />}
//                   </div>
//                 );
//               })}
//             </div>
//           )}

//           {bottomBar.designedBy && <hr className="section-divider" />} 

//           {/* ==================== 4. DESIGNED BY CREDIT ==================== */}
//           {bottomBar.designedBy && (
//   <div className="col-lg-12 mx-auto pb-4">
//     <p className="text-center text-lg-end team_description font-quicksand mb-0" style={{ fontSize: "13px" }}>
//       {`Designed By `}
//       <a href="#" className="fw-bold text-decoration-none designed-by-link">
//         {bottomBar.designedBy}
//       </a>
//     </p>
//   </div>
// )}

//         </div>
//       </div>
//     </>
//   );
// };

// export default Footer;





"use client";
import { SeoImage } from "@/app/components/SeoImg";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
  FaPinterest
} from "react-icons/fa";
import api from "@/utils/api";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mergeGlobalContact } from "@/utils/globalContact"; // Task 33


const Footer = ({
  initialProfiles = {},
  initialRules = [],
  initialLinks = [],
  initialSettings = {},
  phonesOverride = null, // landing-page replicas show their own number instead of the CMS footer phones
}) => {
  const [footerlink, setData] = useState(initialLinks);
  const [settings, setSettings] = useState(initialSettings);
  const currentYear = new Date().getFullYear();

  const [allProfilesData, setAllProfilesData] = useState(initialProfiles);
  const [visibilityRules, setVisibilityRules] = useState(initialRules);
  const pathname = usePathname();

  useEffect(() => {
  const fetchFooterProfiles = async () => {
    try {
      const res = await api.get("/cms-content/footer_profiles");
      const record = Array.isArray(res.data) ? res.data[0] : res.data;
      let parsed = record?.json_content;
      if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
        parsed = JSON.parse(parsed.json_content);
      } else if (typeof parsed === "string") {
        try { parsed = JSON.parse(parsed); } catch { parsed = {}; }
      }
      setAllProfilesData(parsed || {});
    } catch (err) { console.error("Error fetching footer profiles:", err); }
  };

  const fetchVisibilityRules = async () => {
    try {
      const res = await api.get("/cms-content/footer_page_rules");
      const record = Array.isArray(res.data) ? res.data[0] : res.data;
      let parsed = record?.json_content;
      if (parsed && typeof parsed === "object" && typeof parsed.json_content === "string") {
        parsed = JSON.parse(parsed.json_content);
      } else if (typeof parsed === "string") {
        try { parsed = JSON.parse(parsed); } catch { parsed = []; }
      }
      setVisibilityRules(Array.isArray(parsed) ? parsed : []);
    } catch (err) { console.error("Error fetching visibility rules:", err); }
  };

    if (Object.keys(initialProfiles).length === 0) fetchFooterProfiles();
  if (initialRules.length === 0) fetchVisibilityRules();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

const matchesPattern = (pattern, path) =>
  pattern === "/" ? path === "/" :
  pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -2)) :
  path === pattern;

const matchedRule = visibilityRules.find(r => matchesPattern(r.pattern, pathname));
const shouldHide = matchedRule?.type === "hidden";
const resolvedProfileKey = matchedRule?.profileKey || "default";
const cmsFooter = allProfilesData[resolvedProfileKey] || allProfilesData["default"] || null;

  
  useEffect(() => {
  const fetchfooterlink = async () => {
    try {
      const response = await api.get("/footer-link");
      const priorityOrder = ["Noida","Ghaziabad","Greater Noida","Delhi","Dwarka","Faridabad","Gurugram","Manesar"];
      const rank = (t) => {
        const i = priorityOrder.findIndex((c) => t.toLowerCase().includes(c.toLowerCase()));
        return i === -1 ? 999 : i;
      };
      setData([...response.data].sort((a, b) => rank(a.title) - rank(b.title)));
    } catch (err) {
      console.error("Error fetching footer links:", err);
    }
  };

  const fetchSiteSettings = async () => {
    try {
      const response = await api.get("/site-settings");
      const rawData = response.data?.data || response.data;
      const settingsData = Array.isArray(rawData) ? rawData[0] : rawData;
      if (settingsData) setSettings(settingsData);
    } catch (err) {
      console.error("Error fetching Site Settings:", err);
    }
  };

    if (initialLinks.length === 0) fetchfooterlink();
  if (Object.keys(initialSettings).length === 0) fetchSiteSettings();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  // Task 33: when "Footer" is switched on in CMS > Global Site Settings, the contact column and the
  // social icons use the global details; otherwise the Manage Footer values stay exactly as before.
  const globalContact = mergeGlobalContact(settings);
  const syncFooter = globalContact.sync.footer;
  const cmsVerticalColumns = cmsFooter?.verticalColumns || [];
  const globalEmails = [globalContact.email, globalContact.care_email].filter(Boolean);
  const globalPhones = [globalContact.phone, globalContact.toll_free].filter(Boolean);
  let globalEmailsAssigned = false;
  let globalPhonesAssigned = false;

  // Address blocks in Manage Footer are configured as text blocks with their own
  // headings (Corporate Office, Experience Center, Workshop). When footer sync is
  // enabled, keep those headings/layouts but source the displayed addresses from
  // the same Global Site Settings fields used by the Contact page.
  const getGlobalFooterAddressContent = (block) => {
    const title = String(block.title || "").trim().toLowerCase();
    const content = String(block.content || "").trim().toLowerCase();
    const label = `${title} ${content}`;
    const offices = globalContact.offices || [];

    // Match Contact page behavior: first office = Corporate Office, second = Workshop.
    if (/\bworkshop\b/.test(label)) {
      return offices[1]?.address || block.content;
    }

    if (/\b(corporate|head)\s*office\b/.test(label)) {
      return offices[0]?.address || block.content;
    }

    // The footer shows the experience-center addresses under one heading, so retain
    // that presentation while updating the full list from Global Site Settings.
    if (/\bexperience\s*cent(?:er|re)s?\b/.test(label)) {
      const addresses = (globalContact.experience_centers || [])
        .map((center) => String(center?.address || "").trim())
        .filter(Boolean);
      return addresses.length ? addresses.join("\n\n") : block.content;
    }

    return block.content;
  };

  // Keep the contact layout configured in Manage Footer. For example, an "EMAIL US"
  // block that only had email entries should receive global emails only, while a
  // "FOR QUERY" block that only had phone entries should receive global phones only.
  // Assign each global list once so multiple contact blocks cannot repeat the same details.
  const verticalColumns = !syncFooter ? cmsVerticalColumns : cmsVerticalColumns.map((col) => ({
    ...col,
    blocks: (col.blocks || []).map((block) => {
      if (block.type === "text") {
        return { ...block, content: getGlobalFooterAddressContent(block) };
      }
      if (block.type !== "contact") return block;

      const hasEmailSlot = (block.emails || []).some((email) => String(email ?? "").trim());
      const hasPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
      const emails = hasEmailSlot && !globalEmailsAssigned ? globalEmails : [];
      const phones = hasPhoneSlot && !globalPhonesAssigned ? globalPhones : [];

      if (hasEmailSlot) globalEmailsAssigned = true;
      if (hasPhoneSlot) globalPhonesAssigned = true;

      return { ...block, emails, phones };
    }),
  }));
  const horizontalSections = cmsFooter?.horizontalSections || [];
  const cmsBottomBar = cmsFooter?.bottomBar || {};
  const bottomBar = !syncFooter ? cmsBottomBar : {
    ...cmsBottomBar,
    socials: {
      ...(cmsBottomBar.socials || {}),
      facebook: globalContact.socials.facebook_url,
      instagram: globalContact.socials.instagram_url,
      twitter: globalContact.socials.twitter_url,
      linkedin: globalContact.socials.linkedin_url,
      pinterest: globalContact.socials.pinterest_url,
      youtube: globalContact.socials.youtube_url,
    },
  };
  const footerSettings = cmsFooter?.footerSettings || { backgroundColor: "#ffffff" };

  if (shouldHide) return null;

  const hasVerticalColumns = verticalColumns.length > 0;
const hasBottomBarContent = !!(
  bottomBar.copyright ||
  (bottomBar.legalLinks?.length > 0) ||
  bottomBar.socials?.facebook || settings?.facebook_url ||
  bottomBar.socials?.instagram || settings?.instagram_url ||
  bottomBar.socials?.twitter || settings?.twitter_url ||
  bottomBar.socials?.linkedin || settings?.linkedin_url ||
  bottomBar.socials?.pinterest || settings?.pinterest_url ||
  bottomBar.socials?.youtube || settings?.youtube_url
);
const hasHorizontalSections = horizontalSections.length > 0;
const hasAnythingAboveHorizontal = hasVerticalColumns || hasBottomBarContent;
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `

      .footer-desc-content ul { list-style: disc; padding-left: 1.2rem; margin-bottom: 0; }
.footer-desc-content ol { list-style: decimal; padding-left: 1.2rem; margin-bottom: 0; }
.footer-desc-content p { margin-bottom: 0.5rem; }
.footer-desc-content a { color: inherit !important; text-decoration: none; }
.footer-desc-content a:hover { color: #ff914d !important; }

      .footer_wrapper h1, 
.footer_wrapper h2, 
.footer_wrapper h3, 
.footer_wrapper h4, 
.footer_wrapper h5, 
.footer_wrapper h6 {
  font-weight: 600; 
    margin-bottom: 0.15rem;
    color: var(--dynamic-footer-text);
}

.footer_wrapper h1 { font-size: 1.5rem; }
  .footer_wrapper h2 { font-size: 1.35rem; }
  .footer_wrapper h3 { font-size: 1.2rem; }
  .footer_wrapper h4 { font-size: 1.1rem; font-weight: 600; }
  .footer_wrapper h5 { font-size: 0.95rem; font-weight: 600; }
  .footer_wrapper h6 { font-size: 0.875rem; font-weight: 600; }

  .footer_wrapper p.footer_title_p {
    font-size: 13.5px !important;
    font-weight: 600 !important;
    margin-bottom: 0.25rem !important;
    color: var(--dynamic-footer-text);
  }

  .footer_li a, 
  .footer_wrapper .font-quicksand a, 
  .footer_wrapper .font-quicksand p, 
  .footer_wrapper .font-quicksand div {
    font-size: 13.5px !important;
    font-weight: 400 !important;
    line-height: 1.4;
  }


  /* Prevent contact details from inheriting bold weights */
  .footer_contact_link {
    font-size: 13.5px !important;
    font-weight: 400 !important;
    color: var(--dynamic-footer-text) !important;
  }

  .footer-social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: #f1f5f9;
    color: #475569;
    text-decoration: none !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .footer-social-btn:hover { transform: translateY(-3px); }

  @media (min-width: 992px) {

  .footer_wrapper .section-divider {
    width: 100vw;
    max-width: 100vw;
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
  }

  /* --- 1. PERFECT CENTERING & EQUAL GAPS --- */
    .footer-bottom-bar {
      display: grid !important;
      grid-template-columns: 1fr auto 1fr !important;
      align-items: center !important;
      width: 100%;
    }
    .footer-bottom-bar > div:nth-child(1) { justify-self: start !important; }
    .footer-bottom-bar > div:nth-child(2) { justify-self: center !important; }
    .footer-bottom-bar > div:nth-child(3) { justify-self: end !important; }

    /* --- 2. ALIGN PRIVACY & CANCELLATION POLICIES --- */
    .footer-legal-links-col ul {
      display: grid !important;
      grid-template-columns: max-content max-content !important;
      row-gap: 6px !important;
      column-gap: 14px !important;
    }
    
    /* Strip the mobile inline borders & margins that cause misalignment */
    .footer-legal-links-col ul li {
      border-left: none !important;
      padding-left: 0 !important;
      margin-left: 0 !important;
    }
    
    /* Re-apply the vertical divider line ONLY to the right-column items (even) */
    .footer-legal-links-col ul li:nth-child(even) {
      border-left: 1px solid #dee2e6 !important;
      padding-left: 14px !important;
    }

    .footer-legal-links-col + div p,
    .footer-legal-links-col ~ div .social-links {
      white-space: nowrap;
    }
    .footer-legal-links-col ~ div .social-links {
      flex-wrap: nowrap !important;
    }
}
  
  /* 1. Added !important to colors so they override any global link hover colors */
  .footer-social-btn.fb:hover { background-color: #1877F2 !important; color: white !important; box-shadow: 0 6px 12px rgba(24, 119, 242, 0.3); }
  .footer-social-btn.ig:hover { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important; color: white !important; box-shadow: 0 6px 12px rgba(214, 36, 159, 0.3); }
  .footer-social-btn.tw:hover { background-color: #000000 !important; color: white !important; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
  .footer-social-btn.in:hover { background-color: #0A66C2 !important; color: white !important; box-shadow: 0 6px 12px rgba(10, 102, 194, 0.3); }
  .footer-social-btn.pi:hover { background-color: #E60023 !important; color: white !important; box-shadow: 0 6px 12px rgba(230, 0, 35, 0.3); }
  .footer-social-btn.yt:hover { background-color: #FF0000 !important; color: white !important; box-shadow: 0 6px 12px rgba(255, 0, 0, 0.3); }
  
  .footer_wrapper {
    background-color: var(--dynamic-footer-bg) !important;
    color: var(--dynamic-footer-text) !important;
    overflow-x: hidden;
  }

  /* 2. Global Hover effect - strictly excluding underlines and social/policy classes */
  .footer_wrapper a {
    text-decoration: none !important;
    color: var(--dynamic-footer-text);
  }
  .footer_wrapper a:not(.btn):not(.footer-social-btn):not(.footer-policy-link):not(.designed-by-link):hover {
    color: #ff914d !important;
    text-decoration: none !important;
  }

  /* 3. Updated Policy Links to turn black on hover with no underline */
  .footer-policy-link {
    color: #ff4d4d !important;
    text-decoration: none !important;
  }
  .footer-policy-link:hover {
    color: #000000 !important;
    text-decoration: none !important;
  }

  .footer_wrapper h1, 
  .footer_wrapper h2, 
  .footer_wrapper h3, 
  .footer_wrapper h4, 
  .footer_wrapper h5, 
  .footer_wrapper h6, 
  .footer_wrapper p, 
  .footer_wrapper span, 
  .footer_wrapper div {
    color: var(--dynamic-footer-text);
  }

  .footer_wrapper .footer_heading,
.footer_wrapper .footer_heading_link,
.footer_wrapper .footer_title_p,
.footer_wrapper .footer_title_p a,
.footer_wrapper .footer_title_p span,
.footer_wrapper .footer_heading a,
.footer_wrapper h1, .footer_wrapper h1 a,
.footer_wrapper h2, .footer_wrapper h2 a,
.footer_wrapper h3, .footer_wrapper h3 a,
.footer_wrapper h4, .footer_wrapper h4 a,
.footer_wrapper h5, .footer_wrapper h5 a,
.footer_wrapper h6, .footer_wrapper h6 a {
  color: var(--dynamic-footer-text) !important;
}
  /* 4. Ensure horizontal section action words have no underline on hover */
  .action-word-link {
    font-weight: 400 !important;
    color: inherit !important;
    text-decoration: none !important;
  }
  .action-word-link:hover {
    color: #ff914d !important;
    text-decoration: none !important; 
  }
    .footer_li, 
  .footer_li a {
    font-size: 13.5px !important;
    font-weight: 400 !important; /* Overrides bold font weights */
    line-height: 1.4 !important;
  }

  .designed-by-link {
    color: var(--dynamic-footer-text) !important;
    transition: color 0.3s ease;
  }
  
 .footer_wrapper .designed-by-link:hover {
    color: #000000 !important;
  }

  .footer_wrapper .hz-section-heading {
  font-size: 15px !important;
  font-weight: 700 !important;
  line-height: 1.4 !important;
}


.footer-linkcloud-container {
  margin: 0;
  line-height: 2.0; /* Adjust this value for vertical spacing between lines */
}

.cloud-link-item {
  display: inline; /* Keeps them flowing together like a paragraph */
  word-break: break-word;
}


.cloud-link-item::before {
  content: "\\2022";
  display: inline-block;
  font-size: 18px; /* Increases the bullet size */
  margin: 0 8px 0 0; /* Spacing around the bullet */
  color: inherit;
  opacity: 0.6;
  vertical-align: middle; /* Keeps the larger bullet aligned with the text */
  line-height: 1; /* Prevents the bullet from altering paragraph line height */
  position: relative;
  top: -1px;  
}

.cloud-link-item a {
  margin-right: 8px;   /* space after the link text, before the next bullet */
}
  .cloud-link-item:last-child a {
  margin-right: 0;     /* no trailing space after the last link */
}

  @media (max-width: 991px) {
  .footer_wrapper {
    padding-bottom: 80px !important; /* Adjust height based on your bottom nav bar */
  }

  /* MOB-02: 44px touch targets for footer links on phones / tablets */
  .footer_wrapper ul.list-unstyled:not(.d-flex) > .footer_li { margin-bottom: 8px !important; }
  .footer_wrapper .footer-legal-links-col .footer_li { margin-bottom: 0 !important; }
  .footer_wrapper .footer-legal-links-col ul { row-gap: 8px; }
  .footer_wrapper .footer_li a {
    display: inline-flex; align-items: center; min-height: 32px; padding: 5px 0;
  }
  .footer_wrapper a.footer_heading_link {
    display: inline-flex; align-items: center; min-height: 32px;
  }
  /* phone and email links: full-width tappable rows */
  .footer_wrapper .footer_contact_link {
    display: flex !important; align-items: center; width: 100%;
    min-height: 32px; padding: 5px 0; overflow-wrap: anywhere;
  }
  /* link cloud: keep the paragraph look, but each link gets a 44px tap area */
  .footer_wrapper .font-quicksand .footer-linkcloud-container { line-height: 34px; }
  .footer_wrapper .cloud-link-item a { padding: 8px 0; }
  .footer_wrapper .designed-by-link { display: inline-block; padding: 5px 0; }
  .footer-social-btn { width: 44px; height: 44px; }
}

`}} />

      <div className="footer_wrapper pb-0 position-relative" style={{ "--dynamic-footer-bg": footerSettings?.backgroundColor || "#ffffff", "--dynamic-footer-text": footerSettings?.textColor || "#171717" }}>
        <div className="container">
          
          {/* ==================== 1. VERTICAL SECTION ==================== */}
          {hasVerticalColumns && (
          <div className="py-5 pb-0 mx-0 row justify-content-center">
            <div className="col-lg-12">
              <div className="row justify-content-lg-center g-4">
                
                {verticalColumns.length > 0 ? (
                  verticalColumns.map((col, index) => (
                    <div key={col.id || index} className="col-lg-3 col-md-4 col-6">
                      
                      {/* Column 1 Brand Logo */}
                      {index === 0 && col.logoUrl && (
                        <div style={{ marginBottom: "40px" }}>
                            <SeoImage
                              src={col.logoUrl}
                              alt="High Creation Interior Logo"
                              className="img-fluid"
                              width={150}
                              height={150}
                              data-no-lazy="1"
                              style={{ maxWidth: "180px", mixBlendMode: "multiply" }}
                            />
                        </div>
                      )}

                        {(col.blocks || []).map((block, bIndex) => {
  const hasConfiguredPhoneSlot = (block.phones || []).some((phone) => String(phone ?? "").trim());
  const renderedPhones = hasConfiguredPhoneSlot && phonesOverride?.length
    ? phonesOverride
    : (block.phones || []);
  const isTextTag =
    block.headingTag === "p" ||
    block.headingTag === "span" ||
    block.headingTag === "text";

  const HeadingTag = isTextTag
    ? "p"
    : (block.headingTag || "h4");
  const firstLinksIndex = (col.blocks || []).findIndex(
    (b) => b.type === "links"
  );

  const shouldShowTitle =
    index !== 1 &&
    index !== 2
      ? !!block.title
      : (
          !!block.title &&
          (block.type !== "links" || bIndex === firstLinksIndex)
        );

  return (
    <div key={block.id || bIndex} className={index === 3 ? "" : "mb-3"} style={index === 3 ? { marginBottom: "16px" } : {}}>
      {shouldShowTitle && (
        isTextTag ? (
          <p className="footer_title_p font-poppins" style={{ marginBottom: index === 3 ? "4px" : "2px", color: footerSettings?.textColor || "#171717" }}>
            {block.url ? (
              <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
                {block.title}
              </a>
            ) : (
              <span className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>{block.title}</span>
            )}
          </p>
        ) : (
          <HeadingTag className="footer_heading font-outfit fw-bold" style={{ color: footerSettings?.textColor || "#171717", marginBottom: index === 3 ? "4px" : "" }}>
            {block.url ? (
              <a href={block.url} className="footer_heading_link" style={{ color: footerSettings?.textColor || "#171717" }}>
                {block.title}
              </a>
            ) : (
              block.title
            )}
          </HeadingTag>
        )
      )}

      {/* TYPE 1: Contact Details */}
      {block.type === "contact" && (
        <div className="pt-0 font-quicksand" style={{ marginTop: "-8px", paddingBottom: (block.emails || []).some(Boolean) ? "2px" : "0px"}}>
          {(block.emails || []).map((email, eIdx) => email && (
            <p key={eIdx} style={{ paddingTop: eIdx === 0 && (block.emails || []).some(Boolean) ? "20px" : "0px" }}>
              <a href={`mailto:${email}`} className="footer_contact_link d-inline-block">
                {email}
              </a>
            </p>
          ))}
          {renderedPhones.map((phone, pIdx) => phone && (
            <p key={pIdx} style={{ paddingTop: pIdx === 0 && renderedPhones.some(Boolean) ? "20px" : "0px" }}>
              <a href={`tel:${phone.trim()}`} className="text-black footer_contact_link d-inline-block">
                {phone.trim()}
              </a>
            </p>
          ))}
        </div>
      )}

      {/* TYPE 2: Navigation Links */}
      {block.type === "links" && (
        <ul className="list-unstyled ps-0 font-quicksand mt-0" style={{ marginBottom: 0 }}>
          {(block.links || []).map((link, lIdx) => (
            <li key={lIdx} className="footer_li" style={{ 
              marginBottom: index === 3 
                ? (lIdx === (block.links || []).length - 1 ? "0px" : "16px") 
                : ((index === 1 || index === 2) ? "14px" : "0px") 
            }}>
              {index === 3 && (!link.url || link.url.trim() === "") ? (
                <span className="fw-normal" style={{ color: "inherit", display: "inline-block" }}>
                  {link.label}
                </span>
              ) : (
                <a href={link.url || "#"} className="fw-normal">
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* TYPE 3: Text / Address Content */}
      {block.type === "text" && (
        <div className="font-quicksand pt-0" style={{ whiteSpace: "pre-line", fontSize: "13.5px", lineHeight: "1.4" }}>
          {block.content}
        </div>
      )}
    </div>
  );
                      })}
                    </div>
                  ))
                ) :  null}

              </div>
            </div>
          </div>
)}

          {/* LINE DIVIDER 1 */}
{hasVerticalColumns && hasBottomBarContent && (
  // <div className="col-lg-10 mx-auto">
    <hr className="my-4 section-divider" />
  // </div>
)}

          {/* ==================== 2. BOTTOM BAR & SOCIAL LINKS ==================== */}
          {hasBottomBarContent && (
          <div className="col-lg-12 mx-auto px-3 px-lg-0">
            <div className="footer-bottom-bar d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center gap-2 py-2 text-center">
              
              {/* Left: Legal Links */}
              <div className="footer-legal-links-col" style={{ minWidth: 0 }}>
                <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-0 font-quicksand align-items-center">
                  {bottomBar.legalLinks?.length > 0 &&
  bottomBar.legalLinks.map((lLink, idx) => (
    <li key={idx} className={`footer_li  ${idx > 0 ? "border-start ps-2 ms-2 " : ""}`}>
      <a href={lLink.url} className="footer-policy-link">
        {lLink.label}
      </a>
    </li>
  ))
}
                </ul>
              </div>

              {/* Center: Copyright Text */}
             <div className="flex-lg-shrink-0">
                {bottomBar.copyright && (
  <p className="mb-0 team_description font-quicksand text-center" style={{ fontSize: "12px" }}>
    {bottomBar.copyright}
  </p>
)}
              </div>

              {/* Right: Social Icons */}
              <div className="flex-lg-shrink-0">
                <div className="social-links d-flex flex-wrap gap-2 my-0">
                    {(bottomBar.socials?.facebook || settings?.facebook_url) && (
                        <a href={bottomBar.socials?.facebook || settings?.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn fb" aria-label="Facebook">
                            <FaFacebookF size={14} />
                        </a>
                    )}
                    {(bottomBar.socials?.instagram || settings?.instagram_url) && (
                        <a href={bottomBar.socials?.instagram || settings?.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn ig" aria-label="Instagram">
                            <FaInstagram size={14} />
                        </a>
                    )}
                    {(bottomBar.socials?.twitter || settings?.twitter_url) && (
                        <a href={bottomBar.socials?.twitter || settings?.twitter_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn tw" aria-label="X (Twitter)">
                            <FaTwitter size={14} />
                        </a>
                    )}
                    {(bottomBar.socials?.linkedin || settings?.linkedin_url) && (
                        <a href={bottomBar.socials?.linkedin || settings?.linkedin_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn in" aria-label="LinkedIn">
                            <FaLinkedin size={14} />
                        </a>
                    )}
                    {bottomBar.socials?.pinterest && (
                        <a href={bottomBar.socials.pinterest} target="_blank" rel="noopener noreferrer" className="footer-social-btn pi" aria-label="Pinterest">
                            <FaPinterest size={14} />
                        </a>
                    )}
                    {bottomBar.socials?.youtube && (
                        <a href={bottomBar.socials.youtube} target="_blank" rel="noopener noreferrer" className="footer-social-btn yt" aria-label="YouTube">
                            <FaYoutube size={14} />
                        </a>
                    )}
                </div>
              </div>

            </div>
          </div>
          )}

         {/* LINE DIVIDER 2 */}
{hasBottomBarContent && hasHorizontalSections && (
  // <div className="col-lg-10 mx-auto">
    <hr className="my-3 section-divider" />
  // </div>
)}

          {/* ==================== 3. HORIZONTAL SECTION ==================== */}
          {horizontalSections.length > 0 && (
            <div className="col-lg-12 mx-auto mb-4 font-quicksand">
              {horizontalSections.map((sec, idx) => {
                const validTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
                const rawTag = sec.headingTag ? String(sec.headingTag).toLowerCase() : "h6";
                const HorizontalHeading = validTags.includes(rawTag) ? rawTag : "h6";

                return (
                  <div key={sec.id || idx} className="mb-3">
                    {sec.type === "standard" && (
                      <div>
                        {sec.title && (
                          <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717", fontSize: "15px", fontWeight: 700, lineHeight: 1.4 }}>
                            {sec.title}
                          </HorizontalHeading>
                        )}

{sec.description && (
  <div
    className="mb-1 footer-desc-content"
    dangerouslySetInnerHTML={{ __html: sec.description }}
  />
)}
                      </div>
                    )}

                    {sec.type === "linkCloud" && (
                      <div>
                        {sec.title && (
                          <HorizontalHeading className="hz-section-heading footer_heading fw-bold mb-0" style={{ color: footerSettings?.textColor || "#171717" }}>
                            {sec.title}
                          </HorizontalHeading>
                        )}
            

                        <div className="footer-linkcloud-container mb-0">
  {(sec.cloudLinks || []).map((cLink, cIdx) => (
    <span key={cIdx} className="cloud-link-item">
      <a href={cLink.url} className="small">
        {cLink.label}
      </a>
    </span>
  ))}
</div>
                    
                      </div>
                    )}
                    {idx < horizontalSections.length - 1 && <hr className="my-3 text-muted opacity-50 section-divider" />}
                  </div>
                );
              })}
            </div>
          )}

          {bottomBar.designedBy && <hr className="section-divider" />} 

          {/* ==================== 4. DESIGNED BY CREDIT ==================== */}
          {bottomBar.designedBy && (
  <div className="col-lg-12 mx-auto pb-4">
    <p className="text-center text-lg-end team_description font-quicksand mb-0" style={{ fontSize: "13px" }}>
      {`Designed By `}
      <a href="#" className="fw-bold text-decoration-none designed-by-link">
        {bottomBar.designedBy}
      </a>
    </p>
  </div>
)}

        </div>
      </div>
    </>
  );
};

export default Footer;
