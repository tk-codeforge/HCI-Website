// // // // // // "use client"; 
// // // // // // import { useState, useEffect, useRef } from "react";
// // // // // // import { IoIosCall } from "react-icons/io";
// // // // // // import Image from "next/image";
// // // // // // import api from "@/utils/api";


// // // // // // const DEFAULT_MENU = [
// // // // // //   {
// // // // // //     label: "Design Ideas",
// // // // // //     dropdown: [
// // // // // //       { label: "Design Gallery", href: "/design-idea/" },
// // // // // //       { label: "Product", href: "/product/" },
// // // // // //     ],
// // // // // //   },
// // // // // //   {
// // // // // //     label: "Portfolio",
// // // // // //     dropdown: [
// // // // // //       { label: "Residential Projects", href: "/residential-projects/" },
// // // // // //       { label: "Luxury Projects", href: "/luxury-projects/" },
// // // // // //     ],
// // // // // //   },
// // // // // //   {
// // // // // //     label: "Experience Center",
// // // // // //     dropdown: [
// // // // // //       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
// // // // // //       { label: "Experience Center Noida", href: "/experience-center/" },
// // // // // //       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
// // // // // //       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
// // // // // //       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
// // // // // //     ],
// // // // // //   },
// // // // // //   {
// // // // // //     label: "Exclusive Design",
// // // // // //     dropdown: [
// // // // // //       { label: "Ready To Go Design", href: "/ready-togo-design/" },
// // // // // //       { label: "Wallpapers", href: "/wallpaper/" },
// // // // // //       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
// // // // // //       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
// // // // // //       { label: "Furniture", href: "/furniture/" },
// // // // // //     ],
// // // // // //   },
// // // // // //   {
// // // // // //     label: "Serving Areas",
// // // // // //     dropdown: [
// // // // // //       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida" },
// // // // // //       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
// // // // // //       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida" },
// // // // // //       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
// // // // // //       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka" },
// // // // // //       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad" },
// // // // // //       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon" },
// // // // // //       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar" },
// // // // // //       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon" },
// // // // // //       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension" },
// // // // // //     ],
// // // // // //   },
// // // // // //   {
// // // // // //     label: "More",
// // // // // //     dropdown: [
// // // // // //       { label: "About Us", href: "/about-us/" },
// // // // // //       { label: "How It Works", href: "/how-its-works/" },
// // // // // //       { label: "Serving Areas", href: "/services/" },
// // // // // //       { label: "Team", href: "/team/" },
// // // // // //       { label: "Contact Us", href: "/contact/" },
// // // // // //       { label: "Blogs", href: "/blog/" },
// // // // // //       { label: "Awards Gallery", href: "/awards/" },
// // // // // //     ],
// // // // // //   },
// // // // // // ];


// // // // // //   const Header = ({ initialMenu = null }) => {
// // // // // //   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);

// // // // // //   useEffect(() => {
// // // // // //   if (initialMenu) return; // already server-rendered from CMS
// // // // // //   const fetchMenu = async () => {
// // // // // //     try {
// // // // // //       const res = await api.get("/cms-content/navbar_header_menu");
// // // // // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // // // // //       const items = record?.json_content?.menu;
// // // // // //       if (items && items.length > 0) setMenu(items);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to load CMS header menu:", err);
// // // // // //     }
// // // // // //   };
// // // // // //   fetchMenu();
// // // // // // }, [initialMenu]);


// // // // // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // // // // //   const [activeDropdown, setActiveDropdown] = useState(null);
// // // // // //   const navRef = useRef(null);

// // // // // //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

// // // // // //   const handleDropdown = (e, menuName) => {
// // // // // //     e.preventDefault();
// // // // // //     setActiveDropdown(activeDropdown === menuName ? null : menuName);
// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     window.addEventListener('toggleMobileMenu', toggleMenu);
// // // // // //     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
// // // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     const closeDropdowns = (e) => {
// // // // // //       if (navRef.current && !navRef.current.contains(e.target)) {
// // // // // //         setActiveDropdown(null);
// // // // // //       }
// // // // // //     };
// // // // // //     document.addEventListener("mousedown", closeDropdowns);
// // // // // //     return () => document.removeEventListener("mousedown", closeDropdowns);
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <>
// // // // // //       <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
// // // // // //         <div className="container-fluid px-4">
          
// // // // // //           <nav className="navbar navbar-expand-lg p-0">
            
// // // // // //             {/* 1. LEFT: Logo (Sleeker look) */}
// // // // // //             <a className="navbar-brand" href="/" aria-label="Home">
// // // // // //               <Image
// // // // // //                 src="/images/new_hc_logo.png"
// // // // // //                 width={70} 
// // // // // //                 height={70}
// // // // // //                 alt="High Creation Interior Logo"
// // // // // //                 priority
// // // // // //                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
// // // // // //               />
// // // // // //             </a>
            
// // // // // //             {/* Mobile Toggle Button */}
// // // // // //             <button 
// // // // // //               className="navbar-toggler border-0 shadow-none" 
// // // // // //               type="button" 
// // // // // //               onClick={toggleMenu}
// // // // // //               aria-expanded={isMenuOpen}
// // // // // //               aria-label="Toggle navigation"
// // // // // //             >
// // // // // //               <span className="navbar-toggler-icon"></span>
// // // // // //             </button>

// // // // // //             {/* 2. CENTER: Navigation Links */}
// // // // // //             <div className={`collapse navbar-collapse justify-content-center ${isMenuOpen ? "show" : ""}`}>
// // // // // //               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// // // // // // {menu.map((heading, index) => {
// // // // // //   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
// // // // // //   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;

// // // // // //   return (
// // // // // //     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
// // // // // //     <button
// // // // // //   type="button"
// // // // // //   className="nav-link dropdown-toggle text-dark"
// // // // // //   onClick={(e) => handleDropdown(e, key)}
// // // // // //   aria-expanded={activeDropdown === key}
// // // // // // >
// // // // // //   {heading.label}
// // // // // // </button>
// // // // // //       <ul className={`dropdown-menu border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}>
// // // // // //         {(heading.dropdown || []).map((item, i) => (
// // // // // //           <li key={i}>
// // // // // //             <a className="dropdown-item py-2" href={item.href}>
// // // // // //               {item.label}
// // // // // //             </a>
// // // // // //           </li>
// // // // // //         ))}
// // // // // //       </ul>
// // // // // //     </li>
// // // // // //   );
// // // // // // })}
                
// // // // // //               </ul>
// // // // // //             </div>

// // // // // //             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
// // // // // //             <div className="d-none d-lg-flex ms-auto align-items-center">
// // // // // //               <a href="/estimator-for-home" className="get_btn text-nowrap">
// // // // // //                 Get Estimate <IoIosCall className="callicon" />
// // // // // //               </a>
// // // // // //             </div>

// // // // // //           </nav>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </>
// // // // // //   );
// // // // // // };

// // // // // // export default Header;



// // // // // "use client"; 
// // // // // import { useState, useEffect, useRef } from "react";
// // // // // import { IoIosCall } from "react-icons/io";
// // // // // import Image from "next/image";
// // // // // import api from "@/utils/api";


// // // // // const DEFAULT_MENU = [
// // // // //   {
// // // // //     label: "Design Ideas",
// // // // //     dropdown: [
// // // // //       { label: "Design Gallery", href: "/design-idea/" },
// // // // //       { label: "Product", href: "/product/" },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: "Portfolio",
// // // // //     dropdown: [
// // // // //       { label: "Residential Projects", href: "/residential-projects/" },
// // // // //       { label: "Luxury Projects", href: "/luxury-projects/" },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: "Experience Center",
// // // // //     dropdown: [
// // // // //       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
// // // // //       { label: "Experience Center Noida", href: "/experience-center/" },
// // // // //       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
// // // // //       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
// // // // //       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: "Exclusive Design",
// // // // //     dropdown: [
// // // // //       { label: "Ready To Go Design", href: "/ready-togo-design/" },
// // // // //       { label: "Wallpapers", href: "/wallpaper/" },
// // // // //       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
// // // // //       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
// // // // //       { label: "Furniture", href: "/furniture/" },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: "Serving Areas",
// // // // //     dropdown: [
// // // // //       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida" },
// // // // //       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
// // // // //       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida" },
// // // // //       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
// // // // //       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka" },
// // // // //       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad" },
// // // // //       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon" },
// // // // //       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar" },
// // // // //       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon" },
// // // // //       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension" },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     label: "More",
// // // // //     dropdown: [
// // // // //       { label: "About Us", href: "/about-us/" },
// // // // //       { label: "How It Works", href: "/how-its-works/" },
// // // // //       { label: "Serving Areas", href: "/services/" },
// // // // //       { label: "Team", href: "/team/" },
// // // // //       { label: "Contact Us", href: "/contact/" },
// // // // //       { label: "Blogs", href: "/blog/" },
// // // // //       { label: "Awards Gallery", href: "/awards/" },
// // // // //     ],
// // // // //   },
// // // // // ];


// // // // // // CTA button defaults = the old hard-coded button. CMS > Manage Header can override every field.
// // // // // const DEFAULT_CTA = {
// // // // //   text: "Get Estimate",
// // // // //   link: "/estimator-for-home",
// // // // //   new_tab: false,
// // // // //   show_icon: true,
// // // // //   use_custom_colour: false,
// // // // //   bg: "#ff914d",
// // // // //   text_color: "#ffffff",
// // // // //   hover_bg: "#e07a38",
// // // // // };
// // // // // const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
// // // // // const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
// // // // // // Only same-site paths, anchors, http(s), tel: and mailto: links are accepted (blocks javascript: etc).
// // // // // const safeLink = (v, fb) => {
// // // // //   const s = String(v ?? "").trim();
// // // // //   return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
// // // // // };
// // // // // const resolveCta = (raw) => {
// // // // //   const c = raw && typeof raw === "object" ? raw : {};
// // // // //   const text = String(c.text ?? "").trim();
// // // // //   return {
// // // // //     text: text || DEFAULT_CTA.text,
// // // // //     link: safeLink(c.link, DEFAULT_CTA.link),
// // // // //     new_tab: c.new_tab === true || c.new_tab === "true",
// // // // //     show_icon: !(c.show_icon === false || c.show_icon === "false"),
// // // // //     use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
// // // // //     bg: safeColour(c.bg, DEFAULT_CTA.bg),
// // // // //     text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
// // // // //     hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
// // // // //   };
// // // // // };

// // // // //   const Header = ({ initialMenu = null, initialCta = null }) => {
// // // // //   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
// // // // //   const [cta, setCta] = useState(() => resolveCta(initialCta));

// // // // //   useEffect(() => {
// // // // //   if (initialMenu) return; // already server-rendered from CMS
// // // // //   const fetchMenu = async () => {
// // // // //     try {
// // // // //       const res = await api.get("/cms-content/navbar_header_menu");
// // // // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // // // //       const items = record?.json_content?.menu;
// // // // //       if (items && items.length > 0) setMenu(items);
// // // // //       if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
// // // // //     } catch (err) {
// // // // //       console.error("Failed to load CMS header menu:", err);
// // // // //     }
// // // // //   };
// // // // //   fetchMenu();
// // // // // }, [initialMenu]);


// // // // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // // // //   const [activeDropdown, setActiveDropdown] = useState(null);
// // // // //   const navRef = useRef(null);

// // // // //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

// // // // //   const handleDropdown = (e, menuName) => {
// // // // //     e.preventDefault();
// // // // //     setActiveDropdown(activeDropdown === menuName ? null : menuName);
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     window.addEventListener('toggleMobileMenu', toggleMenu);
// // // // //     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     const closeDropdowns = (e) => {
// // // // //       if (navRef.current && !navRef.current.contains(e.target)) {
// // // // //         setActiveDropdown(null);
// // // // //       }
// // // // //     };
// // // // //     document.addEventListener("mousedown", closeDropdowns);
// // // // //     return () => document.removeEventListener("mousedown", closeDropdowns);
// // // // //   }, []);

// // // // //   return (
// // // // //     <>
// // // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // // //         /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
// // // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom {
// // // // //           background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
// // // // //           border-color: var(--hc-cta-bg) !important; background-image: none !important;
// // // // //         }
// // // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
// // // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
// // // // //           background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
// // // // //           color: var(--hc-cta-text) !important;
// // // // //         }
// // // // //         /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
// // // // //         @media (max-width: 991.98px) {
// // // // //           .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
// // // // //           .fixed-top a.hc-header-cta {
// // // // //             padding: 7px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
// // // // //             max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
// // // // //           }
// // // // //           /* long menus stay scrollable inside the fixed header */
// // // // //           .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
// // // // //         }
// // // // //       `}} />
// // // // //       <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
// // // // //         <div className="container-fluid px-4">
          
// // // // //           <nav className="navbar navbar-expand-lg p-0">
            
// // // // //             {/* 1. LEFT: Logo (Sleeker look) */}
// // // // //             <a className="navbar-brand" href="/" aria-label="Home">
// // // // //               <Image
// // // // //                 src="/images/new_hc_logo.png"
// // // // //                 width={70} 
// // // // //                 height={70}
// // // // //                 alt="High Creation Interior Logo"
// // // // //                 priority
// // // // //                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
// // // // //               />
// // // // //             </a>
            
// // // // //             {/* Mobile Toggle Button */}
// // // // //             <button 
// // // // //               className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
// // // // //               type="button" 
// // // // //               onClick={toggleMenu}
// // // // //               aria-expanded={isMenuOpen}
// // // // //               aria-label="Toggle navigation"
// // // // //             >
// // // // //               <span className="navbar-toggler-icon"></span>
// // // // //             </button>

// // // // //             {/* 2. CENTER: Navigation Links */}
// // // // //             <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
// // // // //               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// // // // // {menu.map((heading, index) => {
// // // // //   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
// // // // //   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;

// // // // //   return (
// // // // //     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
// // // // //     <button
// // // // //   type="button"
// // // // //   className="nav-link dropdown-toggle text-dark"
// // // // //   onClick={(e) => handleDropdown(e, key)}
// // // // //   aria-expanded={activeDropdown === key}
// // // // // >
// // // // //   {heading.label}
// // // // // </button>
// // // // //       <ul className={`dropdown-menu border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}>
// // // // //         {(heading.dropdown || []).map((item, i) => (
// // // // //           <li key={i}>
// // // // //             <a className="dropdown-item py-2" href={item.href}>
// // // // //               {item.label}
// // // // //             </a>
// // // // //           </li>
// // // // //         ))}
// // // // //       </ul>
// // // // //     </li>
// // // // //   );
// // // // // })}
                
// // // // //               </ul>
// // // // //             </div>

// // // // //             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
// // // // //             {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
// // // // //             <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
// // // // //               <a
// // // // //                 href={cta.link}
// // // // //                 className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
// // // // //                 style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
// // // // //                 {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
// // // // //               >
// // // // //                 {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
// // // // //               </a>
// // // // //             </div>

// // // // //           </nav>
// // // // //         </div>
// // // // //       </div>
// // // // //     </>
// // // // //   );
// // // // // };

// // // // // export default Header;




// // // // "use client"; 
// // // // import { useState, useEffect, useRef } from "react";
// // // // import { IoIosCall, IoIosArrowDown } from "react-icons/io";
// // // // import Image from "next/image";
// // // // import api from "@/utils/api";


// // // // const DEFAULT_MENU = [
// // // //   {
// // // //     label: "Design Ideas",
// // // //     dropdown: [
// // // //       { label: "Design Gallery", href: "/design-idea/" },
// // // //       { label: "Product", href: "/product/" },
// // // //     ],
// // // //   },
// // // //   {
// // // //     label: "Portfolio",
// // // //     dropdown: [
// // // //       { label: "Residential Projects", href: "/residential-projects/" },
// // // //       { label: "Luxury Projects", href: "/luxury-projects/" },
// // // //     ],
// // // //   },
// // // //   {
// // // //     label: "Experience Center",
// // // //     dropdown: [
// // // //       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
// // // //       { label: "Experience Center Noida", href: "/experience-center/" },
// // // //       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
// // // //       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
// // // //       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
// // // //     ],
// // // //   },
// // // //   {
// // // //     label: "Exclusive Design",
// // // //     dropdown: [
// // // //       { label: "Ready To Go Design", href: "/ready-togo-design/" },
// // // //       { label: "Wallpapers", href: "/wallpaper/" },
// // // //       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
// // // //       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
// // // //       { label: "Furniture", href: "/furniture/" },
// // // //     ],
// // // //   },
// // // //   {
// // // //     label: "Serving Areas",
// // // //     dropdown: [
// // // //       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi", group: "Delhi" },
// // // //       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka", group: "Delhi" },
// // // //       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida", group: "Noida & Greater Noida" },
// // // //       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida", group: "Noida & Greater Noida" },
// // // //       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension", group: "Noida & Greater Noida" },
// // // //       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad", group: "Ghaziabad" },
// // // //       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon", group: "Gurugram" },
// // // //       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar", group: "Gurugram" },
// // // //       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon", group: "Gurugram" },
// // // //       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad", group: "Faridabad" },
// // // //     ],
// // // //   },
// // // //   {
// // // //     label: "More",
// // // //     dropdown: [
// // // //       { label: "About Us", href: "/about-us/" },
// // // //       { label: "How It Works", href: "/how-its-works/" },
// // // //       { label: "Serving Areas", href: "/services/" },
// // // //       { label: "Team", href: "/team/" },
// // // //       { label: "Contact Us", href: "/contact/" },
// // // //       { label: "Blogs", href: "/blog/" },
// // // //       { label: "Awards Gallery", href: "/awards/" },
// // // //     ],
// // // //   },
// // // // ];


// // // // // CTA button defaults = the old hard-coded button. CMS > Manage Header can override every field.
// // // // const DEFAULT_CTA = {
// // // //   text: "Get Estimate",
// // // //   link: "/estimator-for-home",
// // // //   new_tab: false,
// // // //   show_icon: true,
// // // //   use_custom_colour: false,
// // // //   bg: "#ff914d",
// // // //   text_color: "#ffffff",
// // // //   hover_bg: "#e07a38",
// // // // };
// // // // const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
// // // // const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
// // // // // Only same-site paths, anchors, http(s), tel: and mailto: links are accepted (blocks javascript: etc).
// // // // const safeLink = (v, fb) => {
// // // //   const s = String(v ?? "").trim();
// // // //   return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
// // // // };
// // // // const resolveCta = (raw) => {
// // // //   const c = raw && typeof raw === "object" ? raw : {};
// // // //   const text = String(c.text ?? "").trim();
// // // //   return {
// // // //     text: text || DEFAULT_CTA.text,
// // // //     link: safeLink(c.link, DEFAULT_CTA.link),
// // // //     new_tab: c.new_tab === true || c.new_tab === "true",
// // // //     show_icon: !(c.show_icon === false || c.show_icon === "false"),
// // // //     use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
// // // //     bg: safeColour(c.bg, DEFAULT_CTA.bg),
// // // //     text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
// // // //     hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
// // // //   };
// // // // };

// // // // // ---- Dropdown layout (Task 24) -------------------------------------------------------------
// // // // // Data stays backward compatible: `dropdown` is still a flat [{label, href}] list.
// // // // // Optional extras saved by CMS > Manage Header:
// // // // //   item.group     -> column title (e.g. a region). Items with the same group share one column.
// // // // //   heading.columns -> "auto" | 1 | 2 | 3 | 4  (used only when no item has a group)
// // // // const AUTO_MAX_PER_COLUMN = 6; // "auto" starts a new column after this many items
// // // // const MAX_COLUMNS = 4;
// // // // const buildDropdownColumns = (heading) => {
// // // //   const items = Array.isArray(heading?.dropdown) ? heading.dropdown.filter(Boolean) : [];
// // // //   if (items.length === 0) return { columns: [], count: 1 };
// // // //   const requested = parseInt(heading?.columns, 10);
// // // //   const validRequested = requested >= 1 && requested <= MAX_COLUMNS ? requested : null;

// // // //   if (items.some((i) => String(i?.group ?? "").trim())) {
// // // //     const order = [];
// // // //     const map = new Map();
// // // //     items.forEach((item) => {
// // // //       const g = String(item?.group ?? "").trim();
// // // //       if (!map.has(g)) { map.set(g, []); order.push(g); }
// // // //       map.get(g).push(item);
// // // //     });
// // // //     const columns = order.map((g) => ({ title: g, items: map.get(g) }));
// // // //     return { columns, count: Math.min(validRequested || MAX_COLUMNS, columns.length) };
// // // //   }

// // // //   const count = validRequested || Math.min(MAX_COLUMNS, Math.ceil(items.length / AUTO_MAX_PER_COLUMN));
// // // //   const per = Math.ceil(items.length / count);
// // // //   const columns = [];
// // // //   for (let i = 0; i < items.length; i += per) columns.push({ title: "", items: items.slice(i, i + per) });
// // // //   return { columns, count: columns.length };
// // // // };

// // // // // Navbar size from CMS > Manage Header. Only "compact" / "extra" change anything (desktop only).
// // // // const NAV_SIZES = ["default", "compact", "extra"];
// // // // const resolveNavSize = (v) => (NAV_SIZES.includes(v) ? v : "default");

// // // //   const Header = ({ initialMenu = null, initialCta = null, initialNavSize = null }) => {
// // // //   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
// // // //   const [cta, setCta] = useState(() => resolveCta(initialCta));
// // // //   const [navSize, setNavSize] = useState(() => resolveNavSize(initialNavSize));
// // // //   const [openGroups, setOpenGroups] = useState({}); // dropdown sub-groups the visitor opened / closed

// // // //   useEffect(() => {
// // // //   if (initialMenu) return; // already server-rendered from CMS
// // // //   const fetchMenu = async () => {
// // // //     try {
// // // //       const res = await api.get("/cms-content/navbar_header_menu");
// // // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // // //       const items = record?.json_content?.menu;
// // // //       if (items && items.length > 0) setMenu(items);
// // // //       if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
// // // //       if (record?.json_content?.nav_size) setNavSize(resolveNavSize(record.json_content.nav_size));
// // // //     } catch (err) {
// // // //       console.error("Failed to load CMS header menu:", err);
// // // //     }
// // // //   };
// // // //   fetchMenu();
// // // // }, [initialMenu]);


// // // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // // //   const [activeDropdown, setActiveDropdown] = useState(null);
// // // //   const navRef = useRef(null);

// // // //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
// // // //   const toggleGroup = (groupKey, defaultOpen) =>
// // // //     setOpenGroups((prev) => ({ ...prev, [groupKey]: !(groupKey in prev ? prev[groupKey] : defaultOpen) }));

// // // //   const handleDropdown = (e, menuName) => {
// // // //     e.preventDefault();
// // // //     setActiveDropdown(activeDropdown === menuName ? null : menuName);
// // // //   };

// // // //   useEffect(() => {
// // // //     window.addEventListener('toggleMobileMenu', toggleMenu);
// // // //     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     const closeDropdowns = (e) => {
// // // //       if (navRef.current && !navRef.current.contains(e.target)) {
// // // //         setActiveDropdown(null);
// // // //       }
// // // //     };
// // // //     document.addEventListener("mousedown", closeDropdowns);
// // // //     return () => document.removeEventListener("mousedown", closeDropdowns);
// // // //   }, []);

// // // //   return (
// // // //     <>
// // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // //         /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
// // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom {
// // // //           background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
// // // //           border-color: var(--hc-cta-bg) !important; background-image: none !important;
// // // //         }
// // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
// // // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
// // // //           background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
// // // //           color: var(--hc-cta-text) !important;
// // // //         }

// // // //         /* Compact / multi-column dropdowns (CMS > Manage Header controls grouping + columns) */
// // // //         .fixed-top .hc-dd { padding: 6px !important; font-size: 13px; }
// // // //         .fixed-top .hc-dd .hc-dd-col { list-style: none; min-width: 0; margin: 0 !important; padding: 0 !important; }
// // // //         .fixed-top .hc-dd .hc-dd-list { list-style: none; margin: 0 !important; padding: 0 !important; }
// // // //         .fixed-top .hc-dd .hc-dd-list > li { margin: 0 !important; padding: 0 !important; }
// // // //         /* Every row (plain link OR sub-group header) shares one box model, so they line up on the same left edge */
// // // //         .fixed-top .hc-dd .dropdown-item {
// // // //           box-sizing: border-box; display: block; width: 100%; margin: 0 !important; text-indent: 0;
// // // //           padding: 5px 12px !important; font-size: 13px; line-height: 1.35; border-radius: 6px;
// // // //           white-space: nowrap; text-align: left;
// // // //         }
// // // //         /* Sub-group header: looks like a normal item, arrow on the right opens its items */
// // // //         .fixed-top .hc-dd .dropdown-item.hc-dd-group-btn {
// // // //           display: flex; align-items: center; justify-content: space-between; gap: 10px;
// // // //           background: transparent; border: 0; color: inherit;
// // // //         }
// // // //         .fixed-top .hc-dd .hc-dd-caret { flex: none; margin-left: auto; font-size: 14px; transition: transform .2s ease; }
// // // //         .fixed-top .hc-dd .hc-dd-caret.is-open { transform: rotate(180deg); }
// // // //         .fixed-top .hc-dd .hc-dd-sub .dropdown-item { padding-left: 26px !important; }
// // // //         @media (min-width: 992px) {
// // // //           .fixed-top .hc-dd.show {
// // // //             display: grid; grid-template-columns: repeat(var(--hc-cols, 1), minmax(160px, max-content));
// // // //             column-gap: 8px; row-gap: 8px; max-width: calc(100vw - 24px);
// // // //           }
// // // //           .fixed-top .hc-dd.show { left: 0; right: auto; } /* every dropdown opens to the right of its heading */
// // // //         }
// // // //         @media (max-width: 991.98px) {
// // // //           .fixed-top .hc-dd .dropdown-item { white-space: normal; }
// // // //           .fixed-top .hc-dd .hc-dd-col + .hc-dd-col { margin-top: 6px; }
// // // //         }
// // // //         /* Navbar size (CMS > Manage Header). Desktop only; the page content is pulled up by the same
// // // //            amount the header shrinks, so no gap appears under it. */
// // // //         @media (min-width: 992px) {
// // // //           .fixed-top.hc-nav--compact .navbar-brand img { width: 52px !important; height: 52px !important; }
// // // //           .fixed-top.hc-nav--compact .navbar-nav .nav-link { font-size: 17px !important; }
// // // //           .fixed-top.hc-nav--extra .navbar-brand img { width: 42px !important; height: 42px !important; }
// // // //           .fixed-top.hc-nav--extra .navbar-nav .nav-link { font-size: 15px !important; }
// // // //           ${navSize === "compact" ? "main { margin-top: -18px; }" : ""}
// // // //           ${navSize === "extra" ? "main { margin-top: -28px; }" : ""}
// // // //         }
// // // //         /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
// // // //         @media (max-width: 991.98px) {
// // // //           .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
// // // //           .fixed-top a.hc-header-cta {
// // // //             padding: 7px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
// // // //             max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
// // // //           }
// // // //           /* long menus stay scrollable inside the fixed header */
// // // //           .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
// // // //         }
// // // //       `}} />
// // // //       <div className={`fixed-top bg-white shadow-sm py-1${navSize !== "default" ? ` hc-nav--${navSize}` : ""}`} ref={navRef}>
// // // //         <div className="container-fluid px-4">
          
// // // //           <nav className="navbar navbar-expand-lg p-0">
            
// // // //             {/* 1. LEFT: Logo (Sleeker look) */}
// // // //             <a className="navbar-brand" href="/" aria-label="Home">
// // // //               <Image
// // // //                 src="/images/new_hc_logo.png"
// // // //                 width={70} 
// // // //                 height={70}
// // // //                 alt="High Creation Interior Logo"
// // // //                 priority
// // // //                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
// // // //               />
// // // //             </a>
            
// // // //             {/* Mobile Toggle Button */}
// // // //             <button 
// // // //               className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
// // // //               type="button" 
// // // //               onClick={toggleMenu}
// // // //               aria-expanded={isMenuOpen}
// // // //               aria-label="Toggle navigation"
// // // //             >
// // // //               <span className="navbar-toggler-icon"></span>
// // // //             </button>

// // // //             {/* 2. CENTER: Navigation Links */}
// // // //             <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
// // // //               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// // // // {menu.map((heading, index) => {
// // // //   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
// // // //   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;
// // // //   const dd = buildDropdownColumns(heading);

// // // //   return (
// // // //     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
// // // //     <button
// // // //   type="button"
// // // //   className="nav-link dropdown-toggle text-dark"
// // // //   onClick={(e) => handleDropdown(e, key)}
// // // //   aria-expanded={activeDropdown === key}
// // // // >
// // // //   {heading.label}
// // // // </button>
// // // //       <ul
// // // //         className={`dropdown-menu hc-dd border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}
// // // //         style={{ "--hc-cols": dd.count }}
// // // //       >
// // // //         {dd.columns.map((col, c) => {
// // // //           const gKey = `${key}::${col.title}`;
// // // //           const isGroup = !!col.title;
// // // //           const open = !isGroup || (gKey in openGroups ? openGroups[gKey] : !!heading.groups_open);
// // // //           return (
// // // //             <li className="hc-dd-col" key={c}>
// // // //               {isGroup && (
// // // //                 <button
// // // //                   type="button"
// // // //                   className="dropdown-item hc-dd-group-btn"
// // // //                   aria-expanded={open}
// // // //                   onClick={() => toggleGroup(gKey, !!heading.groups_open)}
// // // //                 >
// // // //                   <span>{col.title}</span>
// // // //                   <IoIosArrowDown className={`hc-dd-caret${open ? " is-open" : ""}`} aria-hidden="true" />
// // // //                 </button>
// // // //               )}
// // // //               {open && (
// // // //                 <ul className={`hc-dd-list${isGroup ? " hc-dd-sub" : ""}`}>
// // // //                   {col.items.map((item, i) => (
// // // //                     <li key={i}>
// // // //                       <a className="dropdown-item" href={item.href}>
// // // //                         {item.label}
// // // //                       </a>
// // // //                     </li>
// // // //                   ))}
// // // //                 </ul>
// // // //               )}
// // // //             </li>
// // // //           );
// // // //         })}
// // // //       </ul>
// // // //     </li>
// // // //   );
// // // // })}
                
// // // //               </ul>
// // // //             </div>

// // // //             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
// // // //             {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
// // // //             <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
// // // //               <a
// // // //                 href={cta.link}
// // // //                 className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
// // // //                 style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
// // // //                 {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
// // // //               >
// // // //                 {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
// // // //               </a>
// // // //             </div>

// // // //           </nav>
// // // //         </div>
// // // //       </div>
// // // //     </>
// // // //   );
// // // // };

// // // // export default Header;



// // // "use client"; 
// // // import { useState, useEffect, useRef } from "react";
// // // import { IoIosCall, IoIosArrowDown } from "react-icons/io";
// // // import Image from "next/image";
// // // import api from "@/utils/api";


// // // const DEFAULT_MENU = [
// // //   {
// // //     label: "Design Ideas",
// // //     dropdown: [
// // //       { label: "Design Gallery", href: "/design-idea/" },
// // //       { label: "Product", href: "/product/" },
// // //     ],
// // //   },
// // //   {
// // //     label: "Portfolio",
// // //     dropdown: [
// // //       { label: "Residential Projects", href: "/residential-projects/" },
// // //       { label: "Luxury Projects", href: "/luxury-projects/" },
// // //     ],
// // //   },
// // //   {
// // //     label: "Experience Center",
// // //     dropdown: [
// // //       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
// // //       { label: "Experience Center Noida", href: "/experience-center/" },
// // //       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
// // //       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
// // //       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
// // //     ],
// // //   },
// // //   {
// // //     label: "Exclusive Design",
// // //     dropdown: [
// // //       { label: "Ready To Go Design", href: "/ready-togo-design/" },
// // //       { label: "Wallpapers", href: "/wallpaper/" },
// // //       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
// // //       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
// // //       { label: "Furniture", href: "/furniture/" },
// // //     ],
// // //   },
// // //   {
// // //     label: "Serving Areas",
// // //     dropdown: [
// // //       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi", group: "Delhi" },
// // //       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka", group: "Delhi" },
// // //       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida", group: "Noida & Greater Noida" },
// // //       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida", group: "Noida & Greater Noida" },
// // //       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension", group: "Noida & Greater Noida" },
// // //       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad", group: "Ghaziabad" },
// // //       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon", group: "Gurugram" },
// // //       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar", group: "Gurugram" },
// // //       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon", group: "Gurugram" },
// // //       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad", group: "Faridabad" },
// // //     ],
// // //   },
// // //   {
// // //     label: "More",
// // //     dropdown: [
// // //       { label: "About Us", href: "/about-us/" },
// // //       { label: "How It Works", href: "/how-its-works/" },
// // //       { label: "Serving Areas", href: "/services/" },
// // //       { label: "Team", href: "/team/" },
// // //       { label: "Contact Us", href: "/contact/" },
// // //       { label: "Blogs", href: "/blog/" },
// // //       { label: "Awards Gallery", href: "/awards/" },
// // //     ],
// // //   },
// // // ];


// // // // CTA button defaults = the old hard-coded button. CMS > Manage Header can override every field.
// // // const DEFAULT_CTA = {
// // //   text: "Get Estimate",
// // //   link: "/estimator-for-home",
// // //   new_tab: false,
// // //   show_icon: true,
// // //   use_custom_colour: false,
// // //   bg: "#ff914d",
// // //   text_color: "#ffffff",
// // //   hover_bg: "#e07a38",
// // // };
// // // const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
// // // const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
// // // // Only same-site paths, anchors, http(s), tel: and mailto: links are accepted (blocks javascript: etc).
// // // const safeLink = (v, fb) => {
// // //   const s = String(v ?? "").trim();
// // //   return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
// // // };
// // // const resolveCta = (raw) => {
// // //   const c = raw && typeof raw === "object" ? raw : {};
// // //   const text = String(c.text ?? "").trim();
// // //   return {
// // //     text: text || DEFAULT_CTA.text,
// // //     link: safeLink(c.link, DEFAULT_CTA.link),
// // //     new_tab: c.new_tab === true || c.new_tab === "true",
// // //     show_icon: !(c.show_icon === false || c.show_icon === "false"),
// // //     use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
// // //     bg: safeColour(c.bg, DEFAULT_CTA.bg),
// // //     text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
// // //     hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
// // //   };
// // // };

// // // // ---- Dropdown layout (Task 24) -------------------------------------------------------------
// // // // Data stays backward compatible: `dropdown` is still a flat [{label, href}] list.
// // // // Optional extras saved by CMS > Manage Header:
// // // //   item.group     -> column title (e.g. a region). Items with the same group share one column.
// // // //   heading.columns -> "auto" | 1 | 2 | 3 | 4  (used only when no item has a group)
// // // const AUTO_MAX_PER_COLUMN = 6; // "auto" starts a new column after this many items
// // // const MAX_COLUMNS = 4;
// // // const buildDropdownColumns = (heading) => {
// // //   const items = Array.isArray(heading?.dropdown) ? heading.dropdown.filter(Boolean) : [];
// // //   if (items.length === 0) return { columns: [], count: 1 };
// // //   const requested = parseInt(heading?.columns, 10);
// // //   const validRequested = requested >= 1 && requested <= MAX_COLUMNS ? requested : null;

// // //   if (items.some((i) => String(i?.group ?? "").trim())) {
// // //     const order = [];
// // //     const map = new Map();
// // //     items.forEach((item) => {
// // //       const g = String(item?.group ?? "").trim();
// // //       if (!map.has(g)) { map.set(g, []); order.push(g); }
// // //       map.get(g).push(item);
// // //     });
// // //     const columns = order.map((g) => ({ title: g, items: map.get(g) }));
// // //     return { columns, count: Math.min(validRequested || MAX_COLUMNS, columns.length) };
// // //   }

// // //   const count = validRequested || Math.min(MAX_COLUMNS, Math.ceil(items.length / AUTO_MAX_PER_COLUMN));
// // //   const per = Math.ceil(items.length / count);
// // //   const columns = [];
// // //   for (let i = 0; i < items.length; i += per) columns.push({ title: "", items: items.slice(i, i + per) });
// // //   return { columns, count: columns.length };
// // // };

// // // // Navbar size from CMS > Manage Header. Only "compact" / "extra" change anything (desktop only).
// // // const NAV_SIZES = ["default", "compact", "extra"];
// // // const resolveNavSize = (v) => (NAV_SIZES.includes(v) ? v : "default");

// // //   const Header = ({ initialMenu = null, initialCta = null, initialNavSize = null }) => {
// // //   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
// // //   const [cta, setCta] = useState(() => resolveCta(initialCta));
// // //   const [navSize, setNavSize] = useState(() => resolveNavSize(initialNavSize));
// // //   const [openGroups, setOpenGroups] = useState({}); // dropdown sub-groups the visitor opened / closed

// // //   useEffect(() => {
// // //   if (initialMenu) return; // already server-rendered from CMS
// // //   const fetchMenu = async () => {
// // //     try {
// // //       const res = await api.get("/cms-content/navbar_header_menu");
// // //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// // //       const items = record?.json_content?.menu;
// // //       if (items && items.length > 0) setMenu(items);
// // //       if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
// // //       if (record?.json_content?.nav_size) setNavSize(resolveNavSize(record.json_content.nav_size));
// // //     } catch (err) {
// // //       console.error("Failed to load CMS header menu:", err);
// // //     }
// // //   };
// // //   fetchMenu();
// // // }, [initialMenu]);


// // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // //   const [activeDropdown, setActiveDropdown] = useState(null);
// // //   const navRef = useRef(null);

// // //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
// // //   const toggleGroup = (groupKey, defaultOpen) =>
// // //     setOpenGroups((prev) => ({ ...prev, [groupKey]: !(groupKey in prev ? prev[groupKey] : defaultOpen) }));

// // //   const handleDropdown = (e, menuName) => {
// // //     e.preventDefault();
// // //     setActiveDropdown(activeDropdown === menuName ? null : menuName);
// // //   };

// // //   useEffect(() => {
// // //     window.addEventListener('toggleMobileMenu', toggleMenu);
// // //     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
// // //   }, []);

// // //   useEffect(() => {
// // //     const closeDropdowns = (e) => {
// // //       if (navRef.current && !navRef.current.contains(e.target)) {
// // //         setActiveDropdown(null);
// // //       }
// // //     };
// // //     document.addEventListener("mousedown", closeDropdowns);
// // //     return () => document.removeEventListener("mousedown", closeDropdowns);
// // //   }, []);

// // //   return (
// // //     <>
// // //       <style dangerouslySetInnerHTML={{ __html: `
// // //         /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
// // //         .fixed-top a.hc-header-cta.hc-header-cta--custom {
// // //           background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
// // //           border-color: var(--hc-cta-bg) !important; background-image: none !important;
// // //         }
// // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
// // //         .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
// // //           background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
// // //           color: var(--hc-cta-text) !important;
// // //         }

// // //         /* Compact / multi-column dropdowns (CMS > Manage Header controls grouping + columns) */
// // //         .fixed-top .hc-dd { padding: 6px !important; font-size: 13px; }
// // //         .fixed-top .hc-dd .hc-dd-col { list-style: none; min-width: 0; margin: 0 !important; padding: 0 !important; }
// // //         .fixed-top .hc-dd .hc-dd-list { list-style: none; margin: 0 !important; padding: 0 !important; }
// // //         .fixed-top .hc-dd .hc-dd-list > li { margin: 0 !important; padding: 0 !important; }
// // //         /* Every row (plain link OR sub-group header) shares one box model, so they line up on the same left edge */
// // //         .fixed-top .hc-dd .dropdown-item {
// // //           box-sizing: border-box; display: block; width: 100%; margin: 0 !important; text-indent: 0;
// // //           padding: 5px 12px !important; font-size: 13px; line-height: 1.35; border-radius: 6px;
// // //           white-space: nowrap; text-align: left;
// // //         }
// // //         /* Sub-group header: looks like a normal item, arrow on the right opens its items */
// // //         .fixed-top .hc-dd .dropdown-item.hc-dd-group-btn {
// // //           display: flex; align-items: center; justify-content: space-between; gap: 10px;
// // //           background: transparent; border: 0; color: inherit;
// // //         }
// // //         .fixed-top .hc-dd .hc-dd-caret { flex: none; margin-left: auto; font-size: 14px; transition: transform .2s ease; }
// // //         .fixed-top .hc-dd .hc-dd-caret.is-open { transform: rotate(180deg); }
// // //         .fixed-top .hc-dd .hc-dd-sub .dropdown-item { padding-left: 26px !important; }
// // //         @media (min-width: 992px) {
// // //           .fixed-top .hc-dd.show {
// // //             display: grid; grid-template-columns: repeat(var(--hc-cols, 1), minmax(160px, max-content));
// // //             column-gap: 8px; row-gap: 8px; max-width: calc(100vw - 24px);
// // //           }
// // //           .fixed-top .hc-dd.show { left: 0; right: auto; } /* every dropdown opens to the right of its heading */
// // //         }
// // //         @media (max-width: 991.98px) {
// // //           .fixed-top .hc-dd .dropdown-item { white-space: normal; }
// // //           .fixed-top .hc-dd .hc-dd-col + .hc-dd-col { margin-top: 6px; }
// // //         }
// // //         /* Navbar size (CMS > Manage Header). Desktop only; the page content is pulled up by the same
// // //            amount the header shrinks, so no gap appears under it. */
// // //         @media (min-width: 992px) {
// // //           .fixed-top.hc-nav--compact .navbar-brand img { width: 52px !important; height: 52px !important; }
// // //           .fixed-top.hc-nav--compact .navbar-nav .nav-link { font-size: 17px !important; }
// // //           .fixed-top.hc-nav--extra .navbar-brand img { width: 42px !important; height: 42px !important; }
// // //           .fixed-top.hc-nav--extra .navbar-nav .nav-link { font-size: 15px !important; }
// // //           ${navSize === "compact" ? "main { margin-top: -18px; }" : ""}
// // //           ${navSize === "extra" ? "main { margin-top: -28px; }" : ""}
// // //         }
// // //         /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
// // //         @media (max-width: 991.98px) {
// // //           .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
// // //           .fixed-top a.hc-header-cta {
// // //             padding: 13px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
// // //             max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
// // //           }
// // //           /* MOB-02: 44px touch targets in the mobile menu */
// // //           .fixed-top .navbar-nav .nav-link { display: flex; align-items: center; width: 100%; min-height: 44px; padding-top: 12px; padding-bottom: 12px; }
// // //           .fixed-top .hc-dd .dropdown-item { display: flex; align-items: center; min-height: 44px; padding-top: 12px !important; padding-bottom: 12px !important; }
// // //           /* long menus stay scrollable inside the fixed header */
// // //           .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
// // //         }
// // //       `}} />
// // //       <div className={`fixed-top bg-white shadow-sm py-1${navSize !== "default" ? ` hc-nav--${navSize}` : ""}`} ref={navRef}>
// // //         <div className="container-fluid px-4">
          
// // //           <nav className="navbar navbar-expand-lg p-0">
            
// // //             {/* 1. LEFT: Logo (Sleeker look) */}
// // //             <a className="navbar-brand" href="/" aria-label="Home">
// // //               <Image
// // //                 src="/images/new_hc_logo.png"
// // //                 width={70} 
// // //                 height={70}
// // //                 alt="High Creation Interior Logo"
// // //                 priority
// // //                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
// // //               />
// // //             </a>
            
// // //             {/* Mobile Toggle Button */}
// // //             <button 
// // //               className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
// // //               type="button" 
// // //               onClick={toggleMenu}
// // //               aria-expanded={isMenuOpen}
// // //               aria-label="Toggle navigation"
// // //             >
// // //               <span className="navbar-toggler-icon"></span>
// // //             </button>

// // //             {/* 2. CENTER: Navigation Links */}
// // //             <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
// // //               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// // // {menu.map((heading, index) => {
// // //   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
// // //   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;
// // //   const dd = buildDropdownColumns(heading);

// // //   return (
// // //     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
// // //     <button
// // //   type="button"
// // //   className="nav-link dropdown-toggle text-dark"
// // //   onClick={(e) => handleDropdown(e, key)}
// // //   aria-expanded={activeDropdown === key}
// // // >
// // //   {heading.label}
// // // </button>
// // //       <ul
// // //         className={`dropdown-menu hc-dd border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}
// // //         style={{ "--hc-cols": dd.count }}
// // //       >
// // //         {dd.columns.map((col, c) => {
// // //           const gKey = `${key}::${col.title}`;
// // //           const isGroup = !!col.title;
// // //           const open = !isGroup || (gKey in openGroups ? openGroups[gKey] : !!heading.groups_open);
// // //           return (
// // //             <li className="hc-dd-col" key={c}>
// // //               {isGroup && (
// // //                 <button
// // //                   type="button"
// // //                   className="dropdown-item hc-dd-group-btn"
// // //                   aria-expanded={open}
// // //                   onClick={() => toggleGroup(gKey, !!heading.groups_open)}
// // //                 >
// // //                   <span>{col.title}</span>
// // //                   <IoIosArrowDown className={`hc-dd-caret${open ? " is-open" : ""}`} aria-hidden="true" />
// // //                 </button>
// // //               )}
// // //               {open && (
// // //                 <ul className={`hc-dd-list${isGroup ? " hc-dd-sub" : ""}`}>
// // //                   {col.items.map((item, i) => (
// // //                     <li key={i}>
// // //                       <a className="dropdown-item" href={item.href}>
// // //                         {item.label}
// // //                       </a>
// // //                     </li>
// // //                   ))}
// // //                 </ul>
// // //               )}
// // //             </li>
// // //           );
// // //         })}
// // //       </ul>
// // //     </li>
// // //   );
// // // })}
                
// // //               </ul>
// // //             </div>

// // //             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
// // //             {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
// // //             <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
// // //               <a
// // //                 href={cta.link}
// // //                 className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
// // //                 style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
// // //                 {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
// // //               >
// // //                 {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
// // //               </a>
// // //             </div>

// // //           </nav>
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Header;




// // "use client"; 
// // import { SeoImage } from "@/app/components/SeoImg";
// // import { useState, useEffect, useRef } from "react";
// // import { IoIosCall, IoIosArrowDown } from "react-icons/io";
// // import Image from "next/image";
// // import api from "@/utils/api";


// // const DEFAULT_MENU = [
// //   {
// //     label: "Design Ideas",
// //     dropdown: [
// //       { label: "Design Gallery", href: "/design-idea/" },
// //       { label: "Product", href: "/product/" },
// //     ],
// //   },
// //   {
// //     label: "Portfolio",
// //     dropdown: [
// //       { label: "Residential Projects", href: "/residential-projects/" },
// //       { label: "Luxury Projects", href: "/luxury-projects/" },
// //     ],
// //   },
// //   {
// //     label: "Experience Center",
// //     dropdown: [
// //       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
// //       { label: "Experience Center Noida", href: "/experience-center/" },
// //       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
// //       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
// //       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
// //     ],
// //   },
// //   {
// //     label: "Exclusive Design",
// //     dropdown: [
// //       { label: "Ready To Go Design", href: "/ready-togo-design/" },
// //       { label: "Wallpapers", href: "/wallpaper/" },
// //       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
// //       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
// //       { label: "Furniture", href: "/furniture/" },
// //     ],
// //   },
// //   {
// //     label: "Serving Areas",
// //     dropdown: [
// //       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi", group: "Delhi" },
// //       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka", group: "Delhi" },
// //       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida", group: "Noida & Greater Noida" },
// //       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida", group: "Noida & Greater Noida" },
// //       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension", group: "Noida & Greater Noida" },
// //       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad", group: "Ghaziabad" },
// //       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon", group: "Gurugram" },
// //       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar", group: "Gurugram" },
// //       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon", group: "Gurugram" },
// //       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad", group: "Faridabad" },
// //     ],
// //   },
// //   {
// //     label: "More",
// //     dropdown: [
// //       { label: "About Us", href: "/about-us/" },
// //       { label: "How It Works", href: "/how-its-works/" },
// //       { label: "Serving Areas", href: "/services/" },
// //       { label: "Team", href: "/team/" },
// //       { label: "Contact Us", href: "/contact/" },
// //       { label: "Blogs", href: "/blog/" },
// //       { label: "Awards Gallery", href: "/awards/" },
// //     ],
// //   },
// // ];


// // // CTA button defaults = the old hard-coded button. CMS > Manage Header can override every field.
// // const DEFAULT_CTA = {
// //   text: "Get Estimate",
// //   link: "/estimator-for-home",
// //   new_tab: false,
// //   show_icon: true,
// //   use_custom_colour: false,
// //   bg: "#ff914d",
// //   text_color: "#ffffff",
// //   hover_bg: "#e07a38",
// // };
// // const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
// // const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
// // // Only same-site paths, anchors, http(s), tel: and mailto: links are accepted (blocks javascript: etc).
// // const safeLink = (v, fb) => {
// //   const s = String(v ?? "").trim();
// //   return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
// // };
// // const resolveCta = (raw) => {
// //   const c = raw && typeof raw === "object" ? raw : {};
// //   const text = String(c.text ?? "").trim();
// //   return {
// //     text: text || DEFAULT_CTA.text,
// //     link: safeLink(c.link, DEFAULT_CTA.link),
// //     new_tab: c.new_tab === true || c.new_tab === "true",
// //     show_icon: !(c.show_icon === false || c.show_icon === "false"),
// //     use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
// //     bg: safeColour(c.bg, DEFAULT_CTA.bg),
// //     text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
// //     hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
// //   };
// // };

// // // ---- Dropdown layout (Task 24) -------------------------------------------------------------
// // // Data stays backward compatible: `dropdown` is still a flat [{label, href}] list.
// // // Optional extras saved by CMS > Manage Header:
// // //   item.group     -> column title (e.g. a region). Items with the same group share one column.
// // //   heading.columns -> "auto" | 1 | 2 | 3 | 4  (used only when no item has a group)
// // const AUTO_MAX_PER_COLUMN = 6; // "auto" starts a new column after this many items
// // const MAX_COLUMNS = 4;
// // const buildDropdownColumns = (heading) => {
// //   const items = Array.isArray(heading?.dropdown) ? heading.dropdown.filter(Boolean) : [];
// //   if (items.length === 0) return { columns: [], count: 1 };
// //   const requested = parseInt(heading?.columns, 10);
// //   const validRequested = requested >= 1 && requested <= MAX_COLUMNS ? requested : null;

// //   if (items.some((i) => String(i?.group ?? "").trim())) {
// //     const order = [];
// //     const map = new Map();
// //     items.forEach((item) => {
// //       const g = String(item?.group ?? "").trim();
// //       if (!map.has(g)) { map.set(g, []); order.push(g); }
// //       map.get(g).push(item);
// //     });
// //     const columns = order.map((g) => ({ title: g, items: map.get(g) }));
// //     return { columns, count: Math.min(validRequested || MAX_COLUMNS, columns.length) };
// //   }

// //   const count = validRequested || Math.min(MAX_COLUMNS, Math.ceil(items.length / AUTO_MAX_PER_COLUMN));
// //   const per = Math.ceil(items.length / count);
// //   const columns = [];
// //   for (let i = 0; i < items.length; i += per) columns.push({ title: "", items: items.slice(i, i + per) });
// //   return { columns, count: columns.length };
// // };

// // // Navbar size from CMS > Manage Header. Only "compact" / "extra" change anything (desktop only).
// // const NAV_SIZES = ["default", "compact", "extra"];
// // const resolveNavSize = (v) => (NAV_SIZES.includes(v) ? v : "default");

// //   const Header = ({ initialMenu = null, initialCta = null, initialNavSize = null }) => {
// //   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
// //   const [cta, setCta] = useState(() => resolveCta(initialCta));
// //   const [navSize, setNavSize] = useState(() => resolveNavSize(initialNavSize));
// //   const [openGroups, setOpenGroups] = useState({}); // dropdown sub-groups the visitor opened / closed

// //   useEffect(() => {
// //   if (initialMenu) return; // already server-rendered from CMS
// //   const fetchMenu = async () => {
// //     try {
// //       const res = await api.get("/cms-content/navbar_header_menu");
// //       const record = Array.isArray(res.data) ? res.data[0] : res.data;
// //       const items = record?.json_content?.menu;
// //       if (items && items.length > 0) setMenu(items);
// //       if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
// //       if (record?.json_content?.nav_size) setNavSize(resolveNavSize(record.json_content.nav_size));
// //     } catch (err) {
// //       console.error("Failed to load CMS header menu:", err);
// //     }
// //   };
// //   fetchMenu();
// // }, [initialMenu]);


// //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// //   const [activeDropdown, setActiveDropdown] = useState(null);
// //   const navRef = useRef(null);

// //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
// //   const toggleGroup = (groupKey, defaultOpen) =>
// //     setOpenGroups((prev) => ({ ...prev, [groupKey]: !(groupKey in prev ? prev[groupKey] : defaultOpen) }));

// //   const handleDropdown = (e, menuName) => {
// //     e.preventDefault();
// //     setActiveDropdown(activeDropdown === menuName ? null : menuName);
// //   };

// //   useEffect(() => {
// //     window.addEventListener('toggleMobileMenu', toggleMenu);
// //     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
// //   }, []);

// //   useEffect(() => {
// //     const closeDropdowns = (e) => {
// //       if (navRef.current && !navRef.current.contains(e.target)) {
// //         setActiveDropdown(null);
// //       }
// //     };
// //     document.addEventListener("mousedown", closeDropdowns);
// //     return () => document.removeEventListener("mousedown", closeDropdowns);
// //   }, []);

// //   return (
// //     <>
// //       <style dangerouslySetInnerHTML={{ __html: `
// //         /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
// //         .fixed-top a.hc-header-cta.hc-header-cta--custom {
// //           background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
// //           border-color: var(--hc-cta-bg) !important; background-image: none !important;
// //         }
// //         .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
// //         .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
// //           background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
// //           color: var(--hc-cta-text) !important;
// //         }

// //         /* Compact / multi-column dropdowns (CMS > Manage Header controls grouping + columns) */
// //         .fixed-top .hc-dd { padding: 6px !important; font-size: 13px; }
// //         .fixed-top .hc-dd .hc-dd-col { list-style: none; min-width: 0; margin: 0 !important; padding: 0 !important; }
// //         .fixed-top .hc-dd .hc-dd-list { list-style: none; margin: 0 !important; padding: 0 !important; }
// //         .fixed-top .hc-dd .hc-dd-list > li { margin: 0 !important; padding: 0 !important; }
// //         /* Every row (plain link OR sub-group header) shares one box model, so they line up on the same left edge */
// //         .fixed-top .hc-dd .dropdown-item {
// //           box-sizing: border-box; display: block; width: 100%; margin: 0 !important; text-indent: 0;
// //           padding: 5px 12px !important; font-size: 13px; line-height: 1.35; border-radius: 6px;
// //           white-space: nowrap; text-align: left;
// //         }
// //         /* Sub-group header: looks like a normal item, arrow on the right opens its items */
// //         .fixed-top .hc-dd .dropdown-item.hc-dd-group-btn {
// //           display: flex; align-items: center; justify-content: space-between; gap: 10px;
// //           background: transparent; border: 0; color: inherit;
// //         }
// //         .fixed-top .hc-dd .hc-dd-caret { flex: none; margin-left: auto; font-size: 14px; transition: transform .2s ease; }
// //         .fixed-top .hc-dd .hc-dd-caret.is-open { transform: rotate(180deg); }
// //         .fixed-top .hc-dd .hc-dd-sub .dropdown-item { padding-left: 26px !important; }
// //         @media (min-width: 992px) {
// //           .fixed-top .hc-dd.show {
// //             display: grid; grid-template-columns: repeat(var(--hc-cols, 1), minmax(160px, max-content));
// //             column-gap: 8px; row-gap: 8px; max-width: calc(100vw - 24px);
// //           }
// //           .fixed-top .hc-dd.show { left: 0; right: auto; } /* every dropdown opens to the right of its heading */
// //         }
// //         @media (max-width: 991.98px) {
// //           .fixed-top .hc-dd .dropdown-item { white-space: normal; }
// //           .fixed-top .hc-dd .hc-dd-col + .hc-dd-col { margin-top: 6px; }
// //         }
// //         /* Navbar size (CMS > Manage Header). Desktop only; the page content is pulled up by the same
// //            amount the header shrinks, so no gap appears under it. */
// //         @media (min-width: 992px) {
// //           .fixed-top.hc-nav--compact .navbar-brand img { width: 52px !important; height: 52px !important; }
// //           .fixed-top.hc-nav--compact .navbar-nav .nav-link { font-size: 17px !important; }
// //           .fixed-top.hc-nav--extra .navbar-brand img { width: 42px !important; height: 42px !important; }
// //           .fixed-top.hc-nav--extra .navbar-nav .nav-link { font-size: 15px !important; }
// //           ${navSize === "compact" ? "main { margin-top: -18px; }" : ""}
// //           ${navSize === "extra" ? "main { margin-top: -28px; }" : ""}
// //         }
// //         /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
// //         @media (max-width: 991.98px) {
// //           .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
// //           .fixed-top a.hc-header-cta {
// //             padding: 13px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
// //             max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
// //           }
// //           /* MOB-02: 44px touch targets in the mobile menu */
// //           .fixed-top .navbar-nav .nav-link { display: flex; align-items: center; width: 100%; min-height: 44px; padding-top: 12px; padding-bottom: 12px; }
// //           .fixed-top .hc-dd .dropdown-item { display: flex; align-items: center; min-height: 44px; padding-top: 12px !important; padding-bottom: 12px !important; }
// //           /* long menus stay scrollable inside the fixed header */
// //           .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
// //         }
// //       `}} />
// //       <div className={`fixed-top bg-white shadow-sm py-1${navSize !== "default" ? ` hc-nav--${navSize}` : ""}`} ref={navRef}>
// //         <div className="container-fluid px-4">
          
// //           <nav className="navbar navbar-expand-lg p-0">
            
// //             {/* 1. LEFT: Logo (Sleeker look) */}
// //             <a className="navbar-brand" href="/" aria-label="Home">
// //               <SeoImage
// //                 src="/images/new_hc_logo.png"
// //                 width={70} 
// //                 height={70}
// //                 alt="High Creation Interior Logo"
// //                 priority
// //                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
// //               />
// //             </a>
            
// //             {/* Mobile Toggle Button */}
// //             <button 
// //               className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
// //               type="button" 
// //               onClick={toggleMenu}
// //               aria-expanded={isMenuOpen}
// //               aria-label="Toggle navigation"
// //             >
// //               <span className="navbar-toggler-icon"></span>
// //             </button>

// //             {/* 2. CENTER: Navigation Links */}
// //             <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
// //               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// // {menu.map((heading, index) => {
// //   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
// //   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;
// //   const dd = buildDropdownColumns(heading);

// //   return (
// //     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
// //     <button
// //   type="button"
// //   className="nav-link dropdown-toggle text-dark"
// //   onClick={(e) => handleDropdown(e, key)}
// //   aria-expanded={activeDropdown === key}
// // >
// //   {heading.label}
// // </button>
// //       <ul
// //         className={`dropdown-menu hc-dd border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}
// //         style={{ "--hc-cols": dd.count }}
// //       >
// //         {dd.columns.map((col, c) => {
// //           const gKey = `${key}::${col.title}`;
// //           const isGroup = !!col.title;
// //           const open = !isGroup || (gKey in openGroups ? openGroups[gKey] : !!heading.groups_open);
// //           return (
// //             <li className="hc-dd-col" key={c}>
// //               {isGroup && (
// //                 <button
// //                   type="button"
// //                   className="dropdown-item hc-dd-group-btn"
// //                   aria-expanded={open}
// //                   onClick={() => toggleGroup(gKey, !!heading.groups_open)}
// //                 >
// //                   <span>{col.title}</span>
// //                   <IoIosArrowDown className={`hc-dd-caret${open ? " is-open" : ""}`} aria-hidden="true" />
// //                 </button>
// //               )}
// //               {open && (
// //                 <ul className={`hc-dd-list${isGroup ? " hc-dd-sub" : ""}`}>
// //                   {col.items.map((item, i) => (
// //                     <li key={i}>
// //                       <a className="dropdown-item" href={item.href}>
// //                         {item.label}
// //                       </a>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </li>
// //           );
// //         })}
// //       </ul>
// //     </li>
// //   );
// // })}
                
// //               </ul>
// //             </div>

// //             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
// //             {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
// //             <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
// //               <a
// //                 href={cta.link}
// //                 className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
// //                 style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
// //                 {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
// //               >
// //                 {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
// //               </a>
// //             </div>

// //           </nav>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Header;



// "use client"; 
// import { SeoImage } from "@/app/components/SeoImg";
// import { useState, useEffect, useLayoutEffect, useRef } from "react";
// import { IoIosCall, IoIosArrowDown } from "react-icons/io";
// import Image from "next/image";
// import api from "@/utils/api";
// import { DEFAULT_MENU, resolveScale } from "@/utils/headerMenu";

// const DEFAULT_CTA = {
//   text: "Get Estimate",
//   link: "/estimator-for-home",
//   new_tab: false,
//   show_icon: true,
//   use_custom_colour: false,
//   bg: "#ff914d",
//   text_color: "#ffffff",
//   hover_bg: "#e07a38",
// };
// const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
// const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
// const safeLink = (v, fb) => {
//   const s = String(v ?? "").trim();
//   return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
// };
// const resolveCta = (raw) => {
//   const c = raw && typeof raw === "object" ? raw : {};
//   const text = String(c.text ?? "").trim();
//   return {
//     text: text || DEFAULT_CTA.text,
//     link: safeLink(c.link, DEFAULT_CTA.link),
//     new_tab: c.new_tab === true || c.new_tab === "true",
//     show_icon: !(c.show_icon === false || c.show_icon === "false"),
//     use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
//     bg: safeColour(c.bg, DEFAULT_CTA.bg),
//     text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
//     hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
//   };
// };

// // One list per dropdown. Items that share a Group / Region sit together under that group's row.
// const buildDropdownSections = (heading) => {
//   const items = Array.isArray(heading?.dropdown) ? heading.dropdown.filter(Boolean) : [];
//   const sections = new Map();
//   items.forEach((item) => {
//     const title = String(item.group ?? "").trim();
//     if (!sections.has(title)) sections.set(title, []);
//     sections.get(title).push(item);
//   });
//   return Array.from(sections, ([title, list]) => ({ title, items: list }));
// };

// const Header = ({ initialMenu = null, initialCta = null, initialScale = null }) => {
//   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
//   const [cta, setCta] = useState(() => resolveCta(initialCta));
//   const [menuScale, setMenuScale] = useState(() => resolveScale(initialScale?.menu));
//   const [submenuScale, setSubmenuScale] = useState(() => resolveScale(initialScale?.submenu));
//   const [openGroups, setOpenGroups] = useState({}); // dropdown sub-groups the visitor opened / closed

//   useEffect(() => {
//   if (initialMenu) return; // already server-rendered from CMS
//   const fetchMenu = async () => {
//     try {
//       const res = await api.get("/cms-content/navbar_header_menu");
//       const record = Array.isArray(res.data) ? res.data[0] : res.data;
//       const items = record?.json_content?.menu;
//       if (items && items.length > 0) setMenu(items);
//       if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
//       setMenuScale(resolveScale(record?.json_content?.menu_scale));
//       setSubmenuScale(resolveScale(record?.json_content?.submenu_scale));
//     } catch (err) {
//       console.error("Failed to load CMS header menu:", err);
//     }
//   };
//   fetchMenu();
// }, [initialMenu]);

//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const navRef = useRef(null);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleGroup = (groupKey, defaultOpen) =>
//     setOpenGroups((prev) => ({ ...prev, [groupKey]: !(groupKey in prev ? prev[groupKey] : defaultOpen) }));

//   // desktop with a mouse: the dropdown opens on hover
//   const canHover = () => window.matchMedia("(hover: hover) and (min-width: 992px)").matches;

//   const handleDropdown = (e, menuName) => {
//     e.preventDefault();
//     // a mouse click must not close what hover has just opened (e.detail is 0 for keyboard)
//     if (canHover() && e.detail !== 0) return setActiveDropdown(menuName);
//     setActiveDropdown(activeDropdown === menuName ? null : menuName);
//   };

//   // Keep the open dropdown under its heading, and shift it left only if it would leave the screen
//   useLayoutEffect(() => {
//     const place = () => {
//       const el = navRef.current?.querySelector(".dropdown-menu.show");
//       if (!el) return;
//       el.style.marginLeft = "";
//       if (window.innerWidth < 992) return;
//       const rect = el.getBoundingClientRect();
//       const overflow = rect.right - (document.documentElement.clientWidth - 12);
//       if (overflow > 0) el.style.marginLeft = `-${Math.min(overflow, rect.left - 12)}px`;
//     };
//     place();
//     window.addEventListener("resize", place);
//     return () => window.removeEventListener("resize", place);
//   }, [activeDropdown, openGroups, submenuScale]);

//   useEffect(() => {
//     window.addEventListener('toggleMobileMenu', toggleMenu);
//     return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
//   }, []);

//   useEffect(() => {
//     const closeDropdowns = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeDropdowns);
//     return () => document.removeEventListener("mousedown", closeDropdowns);
//   }, []);

//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: `
//         /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
//         .fixed-top a.hc-header-cta.hc-header-cta--custom {
//           background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
//           border-color: var(--hc-cta-bg) !important; background-image: none !important;
//         }
//         .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
//         .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
//           background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
//           color: var(--hc-cta-text) !important;
//         }

//         /* Dropdowns are a single list; groups / regions are rows inside it.
//            Text size and spacing are the default ones; CMS percentages scale the text. */
//         .fixed-top .hc-dd .hc-dd-section { list-style: none; margin: 0 !important; padding: 0 !important; }
//         .fixed-top .hc-dd .hc-dd-list { list-style: none; margin: 0 !important; padding: 0 !important; }
//         .fixed-top .hc-dd .hc-dd-list > li { margin: 0 !important; padding: 0 !important; }
//         /* plain links and sub-group headers share one box model, so they line up on the same left edge */
//         .fixed-top .hc-dd .dropdown-item {
//           box-sizing: border-box; display: block; width: 100%; margin: 0 !important; text-indent: 0; text-align: left;
//         }
//         .fixed-top .hc-dd .dropdown-item.hc-dd-group-btn {
//           display: flex; align-items: center; justify-content: space-between; gap: 10px;
//           background: transparent; border: 0; color: inherit;
//         }
//         .fixed-top .hc-dd .hc-dd-caret { flex: none; margin-left: auto; font-size: 14px; transition: transform .2s ease; }
//         .fixed-top .hc-dd .hc-dd-caret.is-open { transform: rotate(180deg); }
//         .fixed-top .hc-dd .hc-dd-sub .dropdown-item { padding-left: 28px !important; }
//         @media (min-width: 992px) {
//           .fixed-top .hc-dd { top: 100%; left: 0; right: auto; margin-top: 0; }
//           .fixed-top .hc-dd.show {
//             width: max-content; min-width: 220px; max-width: calc(100vw - 24px);
//             max-height: calc(100vh - 100px); overflow-y: auto; /* long lists scroll */
//           }
//         }
//         @media (max-width: 991.98px) {
//           .fixed-top .hc-dd .dropdown-item { white-space: normal; }
//         }

//         /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
//         @media (max-width: 991.98px) {
//           .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
//           .fixed-top a.hc-header-cta {
//             padding: 13px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
//             max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
//           }
//           /* MOB-02: 44px touch targets in the mobile menu */
//           .fixed-top .navbar-nav .nav-link { display: flex; align-items: center; width: 100%; min-height: 44px; padding-top: 12px; padding-bottom: 12px; }
//           .fixed-top .hc-dd .dropdown-item { display: flex; align-items: center; min-height: 44px; padding-top: 12px !important; padding-bottom: 12px !important; }
//           /* long menus stay scrollable inside the fixed header */
//           .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
//         }
//       `}} />
//       <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
//         <div className="container-fluid px-4">
          
//           <nav className="navbar navbar-expand-lg p-0">
            
//             {/* 1. LEFT: Logo (Sleeker look) */}
//             <a className="navbar-brand" href="/" aria-label="Home">
//               <SeoImage
//                 src="/images/new_hc_logo.png"
//                 width={70} 
//                 height={70}
//                 alt="High Creation Interior Logo"
//                 priority
//                 style={{ width: '70px', height: '70px', objectFit: 'contain' }}
//               />
//             </a>
            
//             {/* Mobile Toggle Button */}
//             <button 
//               className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
//               type="button" 
//               onClick={toggleMenu}
//               aria-expanded={isMenuOpen}
//               aria-label="Toggle navigation"
//             >
//               <span className="navbar-toggler-icon"></span>
//             </button>

//             {/* 2. CENTER: Navigation Links */}
//             <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
//               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// {menu.map((heading, index) => {
//   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
//   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;
//   const sections = buildDropdownSections(heading);

//   return (
//     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}
//       onPointerEnter={(e) => e.pointerType === "mouse" && canHover() && setActiveDropdown(key)}
//       onPointerLeave={(e) => e.pointerType === "mouse" && canHover() && setActiveDropdown(null)}
//     >
  
//     <button
//   type="button"
//   className="nav-link dropdown-toggle text-dark"
//   onClick={(e) => handleDropdown(e, key)}
//   aria-expanded={activeDropdown === key}
// >
//   <span style={{ fontSize: `${menuScale}%` }}>{heading.label}</span>
// </button>
//       <ul
//         className={`dropdown-menu hc-dd border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}
//       >
//         {sections.map((col, c) => {
//           const gKey = `${key}::${col.title}`;
//           const isGroup = !!col.title;
//           const open = !isGroup || (gKey in openGroups ? openGroups[gKey] : !!heading.groups_open);
//           return (
//             <li className="hc-dd-section" key={c}>
//               {isGroup && (
//                 <button
//                   type="button"
//                   className="dropdown-item py-2 hc-dd-group-btn"
//                   aria-expanded={open}
//                   onClick={() => toggleGroup(gKey, !!heading.groups_open)}
//                 >
//                   <span style={{ fontSize: `${submenuScale}%` }}>{col.title}</span>
//                   <IoIosArrowDown className={`hc-dd-caret${open ? " is-open" : ""}`} aria-hidden="true" />
//                 </button>
//               )}
//               {open && (
//                 <ul className={`hc-dd-list${isGroup ? " hc-dd-sub" : ""}`}>
//                   {col.items.map((item, i) => (
//                     <li key={i}>
//                       <a className="dropdown-item py-2" href={item.href}>
//                         <span style={{ fontSize: `${submenuScale}%` }}>{item.label}</span>
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           );
//         })}
//       </ul>
//     </li>
//   );
// })}
                
//               </ul>
//             </div>

//             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
//             {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
//             <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
//               <a
//                 href={cta.link}
//                 className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
//                 style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
//                 {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
//               >
//                 {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
//               </a>
//             </div>

//           </nav>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Header;




"use client"; 
import { SeoImage } from "@/app/components/SeoImg";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { IoIosCall, IoIosArrowDown } from "react-icons/io";
import Image from "next/image";
import api from "@/utils/api";
import { DEFAULT_MENU, resolveScale } from "@/utils/headerMenu";

const DEFAULT_CTA = {
  text: "Get Estimate",
  link: "/estimator-for-home",
  new_tab: false,
  show_icon: true,
  use_custom_colour: false,
  bg: "#ff914d",
  text_color: "#ffffff",
  hover_bg: "#e07a38",
};
const HEX_RE = /^#[0-9a-fA-F]{3,8}$/;
const safeColour = (v, fb) => (typeof v === "string" && HEX_RE.test(v.trim()) ? v.trim() : fb);
const safeLink = (v, fb) => {
  const s = String(v ?? "").trim();
  return s && /^(\/|#|https?:\/\/|tel:|mailto:)/i.test(s) ? s : fb;
};
const resolveCta = (raw) => {
  const c = raw && typeof raw === "object" ? raw : {};
  const text = String(c.text ?? "").trim();
  return {
    text: text || DEFAULT_CTA.text,
    link: safeLink(c.link, DEFAULT_CTA.link),
    new_tab: c.new_tab === true || c.new_tab === "true",
    show_icon: !(c.show_icon === false || c.show_icon === "false"),
    use_custom_colour: c.use_custom_colour === true || c.use_custom_colour === "true",
    bg: safeColour(c.bg, DEFAULT_CTA.bg),
    text_color: safeColour(c.text_color, DEFAULT_CTA.text_color),
    hover_bg: safeColour(c.hover_bg, DEFAULT_CTA.hover_bg),
  };
};

// One list per dropdown. Items that share a Group / Region sit together under that group's row.
const buildDropdownSections = (heading) => {
  const items = Array.isArray(heading?.dropdown) ? heading.dropdown.filter(Boolean) : [];
  const sections = new Map();
  items.forEach((item) => {
    const title = String(item.group ?? "").trim();
    if (!sections.has(title)) sections.set(title, []);
    sections.get(title).push(item);
  });
  return Array.from(sections, ([title, list]) => ({ title, items: list }));
};

const Header = ({ initialMenu = null, initialCta = null, initialScale = null }) => {
  const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
  const [cta, setCta] = useState(() => resolveCta(initialCta));
  const [menuScale, setMenuScale] = useState(() => resolveScale(initialScale?.menu));
  const [submenuScale, setSubmenuScale] = useState(() => resolveScale(initialScale?.submenu));
  const [openGroups, setOpenGroups] = useState({}); // dropdown sub-groups the visitor opened / closed

  useEffect(() => {
  if (initialMenu) return; // already server-rendered from CMS
  const fetchMenu = async () => {
    try {
      const res = await api.get("/cms-content/navbar_header_menu");
      const record = Array.isArray(res.data) ? res.data[0] : res.data;
      const items = record?.json_content?.menu;
      if (items && items.length > 0) setMenu(items);
      if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
      setMenuScale(resolveScale(record?.json_content?.menu_scale));
      setSubmenuScale(resolveScale(record?.json_content?.submenu_scale));
    } catch (err) {
      console.error("Failed to load CMS header menu:", err);
    }
  };
  fetchMenu();
}, [initialMenu]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const toggleGroup = (groupKey, defaultOpen) =>
    setOpenGroups((prev) => ({ ...prev, [groupKey]: !(groupKey in prev ? prev[groupKey] : defaultOpen) }));

  // desktop with a mouse: the dropdown opens on hover
  const canHover = () => window.matchMedia("(hover: hover) and (min-width: 992px)").matches;

  const handleDropdown = (e, menuName) => {
    e.preventDefault();
    // a mouse click must not close what hover has just opened (e.detail is 0 for keyboard)
    if (canHover() && e.detail !== 0) return setActiveDropdown(menuName);
    setActiveDropdown(activeDropdown === menuName ? null : menuName);
  };

  // Keep the open dropdown under its heading, and shift it left only if it would leave the screen
  useLayoutEffect(() => {
    const place = () => {
      const el = navRef.current?.querySelector(".dropdown-menu.show");
      if (!el) return;
      el.style.marginLeft = "";
      if (window.innerWidth < 992) return;
      const rect = el.getBoundingClientRect();
      const overflow = rect.right - (document.documentElement.clientWidth - 12);
      if (overflow > 0) el.style.marginLeft = `-${Math.min(overflow, rect.left - 12)}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeDropdown, openGroups, submenuScale]);

  useEffect(() => {
    window.addEventListener('toggleMobileMenu', toggleMenu);
    return () => window.removeEventListener('toggleMobileMenu', toggleMenu);
  }, []);

  useEffect(() => {
    const closeDropdowns = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", closeDropdowns);
    return () => document.removeEventListener("mousedown", closeDropdowns);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Header CTA: custom colours from CMS > Manage Header (only when switched on) */
        .fixed-top a.hc-header-cta.hc-header-cta--custom {
          background-color: var(--hc-cta-bg) !important; color: var(--hc-cta-text) !important;
          border-color: var(--hc-cta-bg) !important; background-image: none !important;
        }
        .fixed-top a.hc-header-cta.hc-header-cta--custom:hover,
        .fixed-top a.hc-header-cta.hc-header-cta--custom:focus-visible {
          background-color: var(--hc-cta-hover) !important; border-color: var(--hc-cta-hover) !important;
          color: var(--hc-cta-text) !important;
        }

        /* Dropdowns are a single list; groups / regions are rows inside it.
           Text size and spacing are the default ones; CMS percentages scale the text. */
        .fixed-top .hc-dd .hc-dd-section { list-style: none; margin: 0 !important; padding: 0 !important; }
        .fixed-top .hc-dd .hc-dd-list { list-style: none; margin: 0 !important; padding: 0 !important; }
        .fixed-top .hc-dd .hc-dd-list > li { margin: 0 !important; padding: 0 !important; }
        /* plain links and sub-group headers share one box model, so they line up on the same left edge */
        .fixed-top .hc-dd .dropdown-item {
          box-sizing: border-box; display: block; width: 100%; margin: 0 !important; text-indent: 0; text-align: left;
        }
        .fixed-top .hc-dd .dropdown-item.hc-dd-group-btn {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
          background: transparent; border: 0; color: inherit;
        }
        .fixed-top .hc-dd .hc-dd-caret { flex: none; margin-left: auto; font-size: 14px; transition: transform .2s ease; }
        .fixed-top .hc-dd .hc-dd-caret.is-open { transform: rotate(180deg); }
        .fixed-top .hc-dd .hc-dd-sub .dropdown-item { padding-left: 28px !important; }
        @media (min-width: 992px) {
          .fixed-top .hc-dd { top: 100%; left: 0; right: auto; margin-top: 0; }
          .fixed-top .hc-dd.show {
            width: max-content !important; min-width: 100% !important; max-width: calc(100vw - 24px); /* at least as wide as its heading + arrow, wider for longer text */
            max-height: calc(100vh - 100px); overflow-y: auto; /* long lists scroll */
          }
        }
        @media (max-width: 991.98px) {
          .fixed-top .hc-dd .dropdown-item { white-space: normal; }
        }

        /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
        @media (max-width: 991.98px) {
          .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
          .fixed-top a.hc-header-cta {
            padding: 13px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
            max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
          }
          /* MOB-02: 44px touch targets in the mobile menu */
          .fixed-top .navbar-nav .nav-link { display: flex; align-items: center; width: 100%; min-height: 44px; padding-top: 12px; padding-bottom: 12px; }
          .fixed-top .hc-dd .dropdown-item { display: flex; align-items: center; min-height: 44px; padding-top: 12px !important; padding-bottom: 12px !important; }
          /* long menus stay scrollable inside the fixed header */
          .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
        }
      `}} />
      <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
        <div className="container-fluid px-4">
          
          <nav className="navbar navbar-expand-lg p-0">
            
            {/* 1. LEFT: Logo (Sleeker look) */}
            <a className="navbar-brand" href="/" aria-label="Home">
              <SeoImage
                src="/images/new_hc_logo.png"
                width={70} 
                height={70}
                alt="High Creation Interior Logo"
                priority
                style={{ width: '70px', height: '70px', objectFit: 'contain' }}
              />
            </a>
            
            {/* Mobile Toggle Button */}
            <button 
              className="navbar-toggler border-0 shadow-none order-2 order-lg-0" 
              type="button" 
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* 2. CENTER: Navigation Links */}
            <div className={`collapse navbar-collapse justify-content-center order-3 order-lg-0 ${isMenuOpen ? "show" : ""}`}>
              <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
{menu.map((heading, index) => {
  const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
  const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;
  const sections = buildDropdownSections(heading);

  return (
    <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}
      onPointerEnter={(e) => e.pointerType === "mouse" && canHover() && setActiveDropdown(key)}
      onPointerLeave={(e) => e.pointerType === "mouse" && canHover() && setActiveDropdown(null)}
    >
  
    <button
  type="button"
  className="nav-link dropdown-toggle text-dark"
  onClick={(e) => handleDropdown(e, key)}
  aria-expanded={activeDropdown === key}
>
  <span style={{ fontSize: `${menuScale}%` }}>{heading.label}</span>
</button>
      <ul
        className={`dropdown-menu hc-dd border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}
      >
        {sections.map((col, c) => {
          const gKey = `${key}::${col.title}`;
          const isGroup = !!col.title;
          const open = !isGroup || (gKey in openGroups ? openGroups[gKey] : !!heading.groups_open);
          return (
            <li className="hc-dd-section" key={c}>
              {isGroup && (
                <button
                  type="button"
                  className="dropdown-item py-2 hc-dd-group-btn"
                  aria-expanded={open}
                  onClick={() => toggleGroup(gKey, !!heading.groups_open)}
                >
                  <span style={{ fontSize: `${submenuScale}%` }}>{col.title}</span>
                  <IoIosArrowDown className={`hc-dd-caret${open ? " is-open" : ""}`} aria-hidden="true" />
                </button>
              )}
              {open && (
                <ul className={`hc-dd-list${isGroup ? " hc-dd-sub" : ""}`}>
                  {col.items.map((item, i) => (
                    <li key={i}>
                      <a className="dropdown-item py-2" href={item.href}>
                        <span style={{ fontSize: `${submenuScale}%` }}>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </li>
  );
})}
                
              </ul>
            </div>

            {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
            {/* Always visible (desktop + mobile). Text / link / colours come from CMS > Manage Header. */}
            <div className="d-flex ms-auto align-items-center order-1 order-lg-last hc-header-cta-wrap">
              <a
                href={cta.link}
                className={`get_btn text-nowrap hc-header-cta${cta.use_custom_colour ? " hc-header-cta--custom" : ""}`}
                style={cta.use_custom_colour ? { "--hc-cta-bg": cta.bg, "--hc-cta-text": cta.text_color, "--hc-cta-hover": cta.hover_bg } : undefined}
                {...(cta.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cta.text}{cta.show_icon && <> <IoIosCall className="callicon" /></>}
              </a>
            </div>

          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;