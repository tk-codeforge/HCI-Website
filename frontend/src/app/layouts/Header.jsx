// "use client"; 
// import { useState, useEffect, useRef } from "react";
// import { IoIosCall } from "react-icons/io";
// import Image from "next/image";
// import api from "@/utils/api";


// const DEFAULT_MENU = [
//   {
//     label: "Design Ideas",
//     dropdown: [
//       { label: "Design Gallery", href: "/design-idea/" },
//       { label: "Product", href: "/product/" },
//     ],
//   },
//   {
//     label: "Portfolio",
//     dropdown: [
//       { label: "Residential Projects", href: "/residential-projects/" },
//       { label: "Luxury Projects", href: "/luxury-projects/" },
//     ],
//   },
//   {
//     label: "Experience Center",
//     dropdown: [
//       { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
//       { label: "Experience Center Noida", href: "/experience-center/" },
//       { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
//       { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
//       { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
//     ],
//   },
//   {
//     label: "Exclusive Design",
//     dropdown: [
//       { label: "Ready To Go Design", href: "/ready-togo-design/" },
//       { label: "Wallpapers", href: "/wallpaper/" },
//       { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
//       { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
//       { label: "Furniture", href: "/furniture/" },
//     ],
//   },
//   {
//     label: "Serving Areas",
//     dropdown: [
//       { label: "Interior Designers In Noida", href: "/interior-designers-in-noida" },
//       { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
//       { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida" },
//       { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
//       { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka" },
//       { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad" },
//       { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon" },
//       { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar" },
//       { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon" },
//       { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension" },
//     ],
//   },
//   {
//     label: "More",
//     dropdown: [
//       { label: "About Us", href: "/about-us/" },
//       { label: "How It Works", href: "/how-its-works/" },
//       { label: "Serving Areas", href: "/services/" },
//       { label: "Team", href: "/team/" },
//       { label: "Contact Us", href: "/contact/" },
//       { label: "Blogs", href: "/blog/" },
//       { label: "Awards Gallery", href: "/awards/" },
//     ],
//   },
// ];


//   const Header = ({ initialMenu = null }) => {
//   const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);

//   useEffect(() => {
//   if (initialMenu) return; // already server-rendered from CMS
//   const fetchMenu = async () => {
//     try {
//       const res = await api.get("/cms-content/navbar_header_menu");
//       const record = Array.isArray(res.data) ? res.data[0] : res.data;
//       const items = record?.json_content?.menu;
//       if (items && items.length > 0) setMenu(items);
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

//   const handleDropdown = (e, menuName) => {
//     e.preventDefault();
//     setActiveDropdown(activeDropdown === menuName ? null : menuName);
//   };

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
//       <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
//         <div className="container-fluid px-4">
          
//           <nav className="navbar navbar-expand-lg p-0">
            
//             {/* 1. LEFT: Logo (Sleeker look) */}
//             <a className="navbar-brand" href="/" aria-label="Home">
//               <Image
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
//               className="navbar-toggler border-0 shadow-none" 
//               type="button" 
//               onClick={toggleMenu}
//               aria-expanded={isMenuOpen}
//               aria-label="Toggle navigation"
//             >
//               <span className="navbar-toggler-icon"></span>
//             </button>

//             {/* 2. CENTER: Navigation Links */}
//             <div className={`collapse navbar-collapse justify-content-center ${isMenuOpen ? "show" : ""}`}>
//               <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-3 fw-medium">
                
// {menu.map((heading, index) => {
//   const key = heading.label?.toLowerCase().replace(/\s+/g, "-") || `menu-${index}`;
//   const hasDropdown = Array.isArray(heading.dropdown) && heading.dropdown.length > 0;

//   return (
//     <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
//     <button
//   type="button"
//   className="nav-link dropdown-toggle text-dark"
//   onClick={(e) => handleDropdown(e, key)}
//   aria-expanded={activeDropdown === key}
// >
//   {heading.label}
// </button>
//       <ul className={`dropdown-menu border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}>
//         {(heading.dropdown || []).map((item, i) => (
//           <li key={i}>
//             <a className="dropdown-item py-2" href={item.href}>
//               {item.label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </li>
//   );
// })}
                
//               </ul>
//             </div>

//             {/* 3. RIGHT: Call to Action (Reverted back to your original styling) */}
//             <div className="d-none d-lg-flex ms-auto align-items-center">
//               <a href="/estimator-for-home" className="get_btn text-nowrap">
//                 Get Estimate <IoIosCall className="callicon" />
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
import { useState, useEffect, useRef } from "react";
import { IoIosCall } from "react-icons/io";
import Image from "next/image";
import api from "@/utils/api";


const DEFAULT_MENU = [
  {
    label: "Design Ideas",
    dropdown: [
      { label: "Design Gallery", href: "/design-idea/" },
      { label: "Product", href: "/product/" },
    ],
  },
  {
    label: "Portfolio",
    dropdown: [
      { label: "Residential Projects", href: "/residential-projects/" },
      { label: "Luxury Projects", href: "/luxury-projects/" },
    ],
  },
  {
    label: "Experience Center",
    dropdown: [
      { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
      { label: "Experience Center Noida", href: "/experience-center/" },
      { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
      { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
      { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
    ],
  },
  {
    label: "Exclusive Design",
    dropdown: [
      { label: "Ready To Go Design", href: "/ready-togo-design/" },
      { label: "Wallpapers", href: "/wallpaper/" },
      { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
      { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
      { label: "Furniture", href: "/furniture/" },
    ],
  },
  {
    label: "Serving Areas",
    dropdown: [
      { label: "Interior Designers In Noida", href: "/interior-designers-in-noida" },
      { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
      { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida" },
      { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
      { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka" },
      { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad" },
      { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon" },
      { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar" },
      { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon" },
      { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension" },
    ],
  },
  {
    label: "More",
    dropdown: [
      { label: "About Us", href: "/about-us/" },
      { label: "How It Works", href: "/how-its-works/" },
      { label: "Serving Areas", href: "/services/" },
      { label: "Team", href: "/team/" },
      { label: "Contact Us", href: "/contact/" },
      { label: "Blogs", href: "/blog/" },
      { label: "Awards Gallery", href: "/awards/" },
    ],
  },
];


// CTA button defaults = the old hard-coded button. CMS > Manage Header can override every field.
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
// Only same-site paths, anchors, http(s), tel: and mailto: links are accepted (blocks javascript: etc).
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

  const Header = ({ initialMenu = null, initialCta = null }) => {
  const [menu, setMenu] = useState(initialMenu || DEFAULT_MENU);
  const [cta, setCta] = useState(() => resolveCta(initialCta));

  useEffect(() => {
  if (initialMenu) return; // already server-rendered from CMS
  const fetchMenu = async () => {
    try {
      const res = await api.get("/cms-content/navbar_header_menu");
      const record = Array.isArray(res.data) ? res.data[0] : res.data;
      const items = record?.json_content?.menu;
      if (items && items.length > 0) setMenu(items);
      if (record?.json_content?.cta) setCta(resolveCta(record.json_content.cta));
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

  const handleDropdown = (e, menuName) => {
    e.preventDefault();
    setActiveDropdown(activeDropdown === menuName ? null : menuName);
  };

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
        /* Mobile / tablet: button stays visible next to the menu icon, compact so it fits */
        @media (max-width: 991.98px) {
          .fixed-top .hc-header-cta-wrap { margin-right: .25rem; min-width: 0; }
          .fixed-top a.hc-header-cta {
            padding: 7px 14px !important; font-size: 13px !important; line-height: 1.3 !important;
            max-width: 52vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
          }
          /* long menus stay scrollable inside the fixed header */
          .fixed-top .navbar-collapse.show { max-height: calc(100vh - 90px); overflow-y: auto; }
        }
      `}} />
      <div className="fixed-top bg-white shadow-sm py-1" ref={navRef}>
        <div className="container-fluid px-4">
          
          <nav className="navbar navbar-expand-lg p-0">
            
            {/* 1. LEFT: Logo (Sleeker look) */}
            <a className="navbar-brand" href="/" aria-label="Home">
              <Image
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

  return (
    <li className={`nav-item dropdown ${activeDropdown === key ? "show" : ""}`} key={key}>
  
    <button
  type="button"
  className="nav-link dropdown-toggle text-dark"
  onClick={(e) => handleDropdown(e, key)}
  aria-expanded={activeDropdown === key}
>
  {heading.label}
</button>
      <ul className={`dropdown-menu border-0 shadow-sm ${activeDropdown === key ? "show" : ""}`}>
        {(heading.dropdown || []).map((item, i) => (
          <li key={i}>
            <a className="dropdown-item py-2" href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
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