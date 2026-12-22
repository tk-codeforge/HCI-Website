// // "use client";
// // import React, { useState, useEffect, useRef, useCallback } from 'react';
// // import { useRouter } from 'next/navigation';
// // import DOMPurify from "isomorphic-dompurify";

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const SPAN_TAGS = ["span", "strong", "em"];
// // const HIDE_DELAY_MS = 3000;

// // export default function EstimateCalculator({ estimateSectionData }) {
// //     const router = useRouter();
// //     const [submittingId, setSubmittingId] = useState(null);

// //     const gridRef = useRef(null);
// //     const hideTimerRef = useRef(null);
// //     const [showArrows, setShowArrows] = useState(false);

// //     const revealArrows = useCallback(() => {
// //         setShowArrows(true);
// //         if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
// //         hideTimerRef.current = setTimeout(() => setShowArrows(false), HIDE_DELAY_MS);
// //     }, []);

// //     useEffect(() => {
// //         return () => {
// //             if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
// //         };
// //     }, []);

// //     const scrollGrid = (dir) => {
// //         const el = gridRef.current;
// //         if (!el) return;
// //         const amount = el.clientWidth * 0.85;
// //         el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
// //         revealArrows();
// //     };

// //     const handleKeyDown = (e, dir) => {
// //         if (e.key === "Enter" || e.key === " ") {
// //             e.preventDefault();
// //             scrollGrid(dir);
// //         }
// //     };

// //     const handleCalculateClick = async (propertyType) => {
// //         setSubmittingId(propertyType);
// //         await new Promise(resolve => setTimeout(resolve, 600));
// //         setSubmittingId(null);
// //         router.push('/estimator-for-home');
// //     };

// //     const headingBase = estimateSectionData?.heading || "Get an estimate for your";
// //     const subHeading = estimateSectionData?.sub_heading || "Select your property type to calculate the cost of your interiors.";

// //     const HeadingTag = HEADING_TAGS.includes(estimateSectionData?.heading_tag) ? estimateSectionData.heading_tag : "h2";
// //     const RotatingTag = SPAN_TAGS.includes(estimateSectionData?.span_tag) ? estimateSectionData.span_tag : "span";

// //     const defaultPropertyCards = [
// //         {
// //             id: '2BHK', title: '2 BHK', description: 'Perfect for small families. Get a tailored estimate for your cozy space.',
// //             icon: (
// //                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
// //                     <path d="M3 21h18"></path><path d="M5 21V8l7-5 7 5v13"></path><rect x="9" y="14" width="6" height="7"></rect>
// //                 </svg>
// //             )
// //         },
// //         {
// //             id: '3BHK', title: '3 BHK', description: 'Ideal for growing families needing that extra room and spacious layout.',
// //             icon: (
// //                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
// //                     <path d="M2 21h20"></path><path d="M4 21V8l8-5 8 5v13"></path><rect x="7" y="13" width="4" height="8"></rect><rect x="13" y="13" width="4" height="8"></rect><path d="M12 8v13"></path>
// //                 </svg>
// //             )
// //         },
// //         {
// //             id: '4BHK', title: '4 BHK', description: 'Luxurious space with plenty of room for guests, a home office, and more.',
// //             icon: (
// //                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
// //                     <path d="M2 21h20"></path><path d="M4 21V6l8-4 8 4v15"></path><rect x="6" y="10" width="4" height="4"></rect><rect x="14" y="10" width="4" height="4"></rect><path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"></path>
// //                 </svg>
// //             )
// //         },
// //         {
// //             id: 'Villa', title: 'Villa', description: 'Ultimate premium living. Calculate interiors for expansive, multi-floor spaces.',
// //             icon: (
// //                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
// //                     <path d="M2 21h20"></path><path d="M12 3L2 11h3v10h14V11h3L12 3z"></path><path d="M10 21v-5a2 2 0 0 1 4 0v5"></path><path d="M14 9h-4"></path><path d="M7 11v3"></path><path d="M17 11v3"></path>
// //                 </svg>
// //             )
// //         }
// //     ];

// //     const cmsCards = Array.isArray(estimateSectionData?.cards)
// //         ? estimateSectionData.cards.filter(card => card?.is_active !== false)
// //         : [];

// //     const propertyCards = cmsCards.length > 0 ? cmsCards : defaultPropertyCards;
// //     const rotatingWords = propertyCards.length > 0 ? propertyCards.map(card => card?.title).filter(Boolean) : [];
// //     const [currentWordIndex, setCurrentWordIndex] = useState(0);

// //     useEffect(() => {
// //         if (rotatingWords.length <= 1) return;
// //         const interval = setInterval(() => {
// //             setCurrentWordIndex(prevIndex => (prevIndex + 1) % rotatingWords.length);
// //         }, 4000);
// //         return () => clearInterval(interval);
// //     }, [rotatingWords.length]);

// //     return (
// //         <section className="estimate-wrapper w-100 position-relative">
// //             <style dangerouslySetInnerHTML={{
// //                 __html: `
// //                 .estimate-wrapper { background-color: #fafafa; padding: 5rem 0; font-family: var(--font-poppins), sans-serif; }
// //                 .estimate-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; text-align: center; }
// //                 .estimate-section-title { font-family: var(--font-outfit), sans-serif; font-size: 2.8rem; font-weight: 600; color: #111; margin-bottom: 0.5rem; }
// //                 .estimate-subheading { font-size: 1.1rem; color: #666; margin-bottom: 3.5rem; font-weight: 400; }
// //                 .rotating-text-wrapper { display: inline-block; min-width: 120px; text-align: left; vertical-align: bottom; overflow: hidden; height: 1.2em; position: relative; top: 5px; }
// //                 .rotating-text { color: #ff914d; display: block; font-weight: 600; animation: slideUp 4s infinite cubic-bezier(0.25, 1, 0.5, 1); }
// //                 @keyframes slideUp {
// //                     0% { transform: translateY(100%); opacity: 0; }
// //                     15% { transform: translateY(0); opacity: 1; }
// //                     85% { transform: translateY(0); opacity: 1; }
// //                     100% { transform: translateY(-100%); opacity: 0; }
// //                 }
// //                 .property-grid-wrap { position: relative; }
// //                 .property-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
// //                 .property-card { background: #ffffff; border: 1px solid #eaeaea; border-radius: 16px; padding: 35px 25px; transition: all 0.3s ease; display: flex; flex-direction: column; align-items: center; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.02); }
// //                 .property-card:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.08); border-color: #ffc099; }
// //                 .card-icon-wrapper { width: 80px; height: 80px; border-radius: 50%; background: var(--icon-bg-color, #fff6f0); color: #ff914d; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; transition: all 0.3s ease; }
// //                 .property-card:hover .card-icon-wrapper { background: #ff914d; color: #ffffff; transform: scale(1.05); }
// //                 .card-title { font-family: var(--font-outfit), sans-serif; font-size: 1.5rem; font-weight: 700; color: #222; margin-bottom: 0.75rem; }
// //                 .card-description { font-size: 0.9rem; color: #666; line-height: 1.5; margin-bottom: 2rem; flex-grow: 1; }
// //                 .btn-card-action { width: 100%; background: transparent; color: #ff914d; border: 2px solid #ff914d; padding: 12px 20px; border-radius: 8px; font-family: var(--font-outfit), sans-serif; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s ease; }
// //                 .property-card:hover .btn-card-action { background: #ff914d; color: #ffffff; }
// //                 .btn-card-action:disabled { background: #ffc099 !important; border-color: #ffc099 !important; color: #fff !important; cursor: not-allowed; }
// //                 @media (max-width: 1024px) { .property-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; } }
// //                 @media (max-width: 768px) { 
// //                     .estimate-section-title { font-size: 2.2rem; } 
// //                     .estimate-container { padding: 0 15px !important; overflow: hidden; }
// //                     .rotating-text-wrapper { min-width: auto; text-align: center; }
// //                     .property-grid { 
// //                         display: flex !important; 
// //                         flex-wrap: nowrap !important; 
// //                         overflow-x: auto !important; 
// //                         overflow-y: visible !important; 
// //                         scroll-snap-type: x mandatory; 
// //                         padding-top: 10px !important; 
// //                         padding-bottom: 25px !important; 
// //                         -webkit-overflow-scrolling: touch; 
// //                         scrollbar-width: none; 
// //                         padding-left: 20px !important; 
// //                         padding-right: 20px !important; 
// //                         margin-left: -20px; 
// //                         margin-right: -20px; 
// //                         gap: 15px;
// //                     }
// //                     .property-grid::-webkit-scrollbar { display: none; }
// //                     .property-card { flex: 0 0 100% !important; max-width: 100% !important; scroll-snap-align: start !important; padding: 30px 20px; }
// //                     .estimate-wrapper { padding: 4rem 0; }
// //                     .estimate-arrow {
// //                         position: absolute;
// //                         top: 50%;
// //                         transform: translateY(-50%);
// //                         z-index: 10;
// //                         cursor: pointer;
// //                         background: #fff;
// //                         border-radius: 50%;
// //                         box-shadow: 0 2px 8px rgba(0,0,0,0.2);
// //                         display: flex;
// //                         align-items: center;
// //                         justify-content: center;
// //                         width: 45px;
// //                         height: 45px;
// //                         opacity: 0;
// //                         pointer-events: none;
// //                         transition: opacity 0.25s ease;
// //                     }
// //                     .estimate-arrow:focus-visible { outline: 2px solid #ff914d; outline-offset: 2px; }
// //                     .estimate-arrow-left { left: 4px; }
// //                     .estimate-arrow-right { right: 4px; }
// //                     .property-grid-wrap.estimate-arrows-active .estimate-arrow { opacity: 1; pointer-events: auto; }
// //                 }
// //                 @media (min-width: 769px) { .estimate-arrow { display: none; } }
// //                 .rotating-text { font-style: normal; }
// //                 .estimate-subheading p { margin: 0 0 0.5rem; }
// //                 .estimate-subheading p:last-child { margin-bottom: 0; }
// //             `}} />
// //             <div className="estimate-container">
// //                 <HeadingTag className="estimate-section-title">
// //                     {headingBase} <span className="rotating-text-wrapper">
// //                         <RotatingTag key={currentWordIndex} className="rotating-text">
// //                             {rotatingWords[currentWordIndex]}
// //                         </RotatingTag>
// //                     </span>
// //                 </HeadingTag>
// //                 <div
// //                     className="estimate-subheading"
// //                     dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subHeading) }}
// //                 />

// //                 <div className={`property-grid-wrap ${showArrows ? "estimate-arrows-active" : ""}`}>
// //                     <div
// //                         role="button"
// //                         tabIndex={0}
// //                         aria-label="Scroll estimate options left"
// //                         className="estimate-arrow estimate-arrow-left"
// //                         onClick={() => scrollGrid("left")}
// //                         onKeyDown={(e) => handleKeyDown(e, "left")}
// //                     >
// //                         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
// //                     </div>

// //                     <div
// //                         className="property-grid"
// //                         ref={gridRef}
// //                         onTouchStart={revealArrows}
// //                         onPointerDown={revealArrows}
// //                         onScroll={revealArrows}
// //                     >
// //                         {propertyCards.map((card) => {
// //                             const isThisCardLoading = submittingId === card.id;
// //                             return (
// //                                 <div key={card.id} className="property-card">
// //                                     <div
// //                                         className="card-icon-wrapper"
// //                                         style={{ "--icon-bg-color": card?.icon_bg_color || "#fff6f0" }}
// //                                     >
// //                                         {card?.image ? (
// //                                             <img
// //                                                 src={card.image}
// //                                                 alt={card?.image_alt || card?.title || "Estimate icon"}
// //                                                 width="48"
// //                                                 height="48"
// //                                                 style={{ width: "48px", height: "48px", objectFit: "contain" }}
// //                                             />
// //                                         ) : (
// //                                             card?.icon
// //                                         )}
// //                                     </div>
// //                                     <h3 className="card-title">{card.title}</h3>
// //                                     <p className="card-description">{card.description}</p>
                                    
// //                                     <button onClick={() => handleCalculateClick(card.id)} className="btn-card-action" disabled={isThisCardLoading}>
// //                                         {isThisCardLoading ? 'Processing...' : 'Calculate Estimate'}
// //                                     </button>
// //                                 </div>
// //                             );
// //                         })}
// //                     </div>

// //                     <div
// //                         role="button"
// //                         tabIndex={0}
// //                         aria-label="Scroll estimate options right"
// //                         className="estimate-arrow estimate-arrow-right"
// //                         onClick={() => scrollGrid("right")}
// //                         onKeyDown={(e) => handleKeyDown(e, "right")}
// //                     >
// //                         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
// //                     </div>
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }



// "use client";
// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import { useRouter } from 'next/navigation';
// import DOMPurify from "isomorphic-dompurify";

// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const SPAN_TAGS = ["span", "strong", "em"];
// const HIDE_DELAY_MS = 3000;

// export default function EstimateCalculator({ estimateSectionData }) {
//     const router = useRouter();
//     const [submittingId, setSubmittingId] = useState(null);

//     const gridRef = useRef(null);
//     const hideTimerRef = useRef(null);
//     const [showArrows, setShowArrows] = useState(false);

//     const revealArrows = useCallback(() => {
//         setShowArrows(true);
//         if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
//         hideTimerRef.current = setTimeout(() => setShowArrows(false), HIDE_DELAY_MS);
//     }, []);

//     useEffect(() => {
//         return () => {
//             if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
//         };
//     }, []);

//     const scrollGrid = (dir) => {
//         const el = gridRef.current;
//         if (!el) return;
//         const amount = el.clientWidth * 0.85;
//         el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
//         revealArrows();
//     };

//     const handleKeyDown = (e, dir) => {
//         if (e.key === "Enter" || e.key === " ") {
//             e.preventDefault();
//             scrollGrid(dir);
//         }
//     };

//     const handleCalculateClick = async (propertyType) => {
//         setSubmittingId(propertyType);
//         await new Promise(resolve => setTimeout(resolve, 600));
//         setSubmittingId(null);
//         router.push('/estimator-for-home');
//     };

//     const headingBase = estimateSectionData?.heading || "Get an estimate for your";
//     const subHeading = estimateSectionData?.sub_heading || "Select your property type to calculate the cost of your interiors.";

//     const HeadingTag = HEADING_TAGS.includes(estimateSectionData?.heading_tag) ? estimateSectionData.heading_tag : "h2";
//     const RotatingTag = SPAN_TAGS.includes(estimateSectionData?.span_tag) ? estimateSectionData.span_tag : "span";

//     const defaultPropertyCards = [
//         {
//             id: '2BHK', title: '2 BHK', description: 'Perfect for small families. Get a tailored estimate for your cozy space.',
//             icon: (
//                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M3 21h18"></path><path d="M5 21V8l7-5 7 5v13"></path><rect x="9" y="14" width="6" height="7"></rect>
//                 </svg>
//             )
//         },
//         {
//             id: '3BHK', title: '3 BHK', description: 'Ideal for growing families needing that extra room and spacious layout.',
//             icon: (
//                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M2 21h20"></path><path d="M4 21V8l8-5 8 5v13"></path><rect x="7" y="13" width="4" height="8"></rect><rect x="13" y="13" width="4" height="8"></rect><path d="M12 8v13"></path>
//                 </svg>
//             )
//         },
//         {
//             id: '4BHK', title: '4 BHK', description: 'Luxurious space with plenty of room for guests, a home office, and more.',
//             icon: (
//                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M2 21h20"></path><path d="M4 21V6l8-4 8 4v15"></path><rect x="6" y="10" width="4" height="4"></rect><rect x="14" y="10" width="4" height="4"></rect><path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"></path>
//                 </svg>
//             )
//         },
//         {
//             id: 'Villa', title: 'Villa', description: 'Ultimate premium living. Calculate interiors for expansive, multi-floor spaces.',
//             icon: (
//                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M2 21h20"></path><path d="M12 3L2 11h3v10h14V11h3L12 3z"></path><path d="M10 21v-5a2 2 0 0 1 4 0v5"></path><path d="M14 9h-4"></path><path d="M7 11v3"></path><path d="M17 11v3"></path>
//                 </svg>
//             )
//         }
//     ];

//     const cmsCards = Array.isArray(estimateSectionData?.cards)
//         ? estimateSectionData.cards.filter(card => card?.is_active !== false)
//         : [];

//     const propertyCards = cmsCards.length > 0 ? cmsCards : defaultPropertyCards;
//     const rotatingWords = propertyCards.length > 0 ? propertyCards.map(card => card?.title).filter(Boolean) : [];
//     const [currentWordIndex, setCurrentWordIndex] = useState(0);

//     useEffect(() => {
//         if (rotatingWords.length <= 1) return;
//         const interval = setInterval(() => {
//             setCurrentWordIndex(prevIndex => (prevIndex + 1) % rotatingWords.length);
//         }, 4000);
//         return () => clearInterval(interval);
//     }, [rotatingWords.length]);

//     return (
//         <section className="estimate-wrapper w-100 position-relative">
//             <style dangerouslySetInnerHTML={{
//                 __html: `
//                 .estimate-wrapper { background-color: #fafafa; padding: 5rem 0; font-family: var(--dynamic-paragraph-font), sans-serif; }
//                 .estimate-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; text-align: center; }
//                 .estimate-section-title { font-family: var(--dynamic-heading-font), sans-serif; font-size: 2.8rem; font-weight: 600; color: #111; margin-bottom: 0.5rem; }
//                 .estimate-subheading { font-size: 1.1rem; color: #666; margin-bottom: 3.5rem; font-weight: 400; }
//                 .rotating-text-wrapper { display: inline-block; min-width: 120px; text-align: left; vertical-align: bottom; overflow: hidden; height: 1.2em; position: relative; top: 5px; }
//                 .rotating-text { color: #ff914d; display: block; font-weight: 600; animation: slideUp 4s infinite cubic-bezier(0.25, 1, 0.5, 1); }
//                 @keyframes slideUp {
//                     0% { transform: translateY(100%); opacity: 0; }
//                     15% { transform: translateY(0); opacity: 1; }
//                     85% { transform: translateY(0); opacity: 1; }
//                     100% { transform: translateY(-100%); opacity: 0; }
//                 }
//                 .property-grid-wrap { position: relative; }
//                 .property-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
//                 .property-card { background: #ffffff; border: 1px solid #eaeaea; border-radius: 16px; padding: 35px 25px; transition: all 0.3s ease; display: flex; flex-direction: column; align-items: center; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.02); }
//                 .property-card:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.08); border-color: #ffc099; }
//                 .card-icon-wrapper { width: 80px; height: 80px; border-radius: 50%; background: var(--icon-bg-color, #fff6f0); color: #ff914d; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; transition: all 0.3s ease; }
//                 .property-card:hover .card-icon-wrapper { background: #ff914d; color: #ffffff; transform: scale(1.05); }
//                 .card-title { font-family: var(--dynamic-heading-font), sans-serif; font-size: 1.5rem; font-weight: 700; color: #222; margin-bottom: 0.75rem; }
//                 .card-description { font-size: 0.9rem; color: #666; line-height: 1.5; margin-bottom: 2rem; flex-grow: 1; }
//                 .btn-card-action { width: 100%; background: transparent; color: #ff914d; border: 2px solid #ff914d; padding: 12px 20px; border-radius: 8px; font-family: var(--dynamic-heading-font), sans-serif; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s ease; }
//                 .property-card:hover .btn-card-action { background: #ff914d; color: #ffffff; }
//                 .btn-card-action:disabled { background: #ffc099 !important; border-color: #ffc099 !important; color: #fff !important; cursor: not-allowed; }
//                 @media (max-width: 1024px) { .property-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; } }
//                 @media (max-width: 768px) { 
//                     .estimate-section-title { font-size: 2.2rem; } 
//                     .estimate-container { padding: 0 15px !important; overflow: hidden; }
//                     .rotating-text-wrapper { min-width: auto; text-align: center; }
//                     .property-grid { 
//                         display: flex !important; 
//                         flex-wrap: nowrap !important; 
//                         overflow-x: auto !important; 
//                         overflow-y: visible !important; 
//                         scroll-snap-type: x mandatory; 
//                         padding-top: 10px !important; 
//                         padding-bottom: 25px !important; 
//                         -webkit-overflow-scrolling: touch; 
//                         scrollbar-width: none; 
//                         padding-left: 20px !important; 
//                         padding-right: 20px !important; 
//                         margin-left: -20px; 
//                         margin-right: -20px; 
//                         gap: 15px;
//                     }
//                     .property-grid::-webkit-scrollbar { display: none; }
//                     .property-card { flex: 0 0 100% !important; max-width: 100% !important; scroll-snap-align: start !important; padding: 30px 20px; }
//                     .estimate-wrapper { padding: 4rem 0; }
//                     .estimate-arrow {
//                         position: absolute;
//                         top: 50%;
//                         transform: translateY(-50%);
//                         z-index: 10;
//                         cursor: pointer;
//                         background: #fff;
//                         border-radius: 50%;
//                         box-shadow: 0 2px 8px rgba(0,0,0,0.2);
//                         display: flex;
//                         align-items: center;
//                         justify-content: center;
//                         width: 45px;
//                         height: 45px;
//                         opacity: 0;
//                         pointer-events: none;
//                         transition: opacity 0.25s ease;
//                     }
//                     .estimate-arrow:focus-visible { outline: 2px solid #ff914d; outline-offset: 2px; }
//                     .estimate-arrow-left { left: 4px; }
//                     .estimate-arrow-right { right: 4px; }
//                     .property-grid-wrap.estimate-arrows-active .estimate-arrow { opacity: 1; pointer-events: auto; }
//                 }
//                 @media (min-width: 769px) { .estimate-arrow { display: none; } }
//                 .rotating-text { font-style: normal; }
//                 .estimate-subheading p { margin: 0 0 0.5rem; }
//                 .estimate-subheading p:last-child { margin-bottom: 0; }
//             `}} />
//             <div className="estimate-container">
//                 <HeadingTag className="estimate-section-title">
//                     {headingBase} <span className="rotating-text-wrapper">
//                         <RotatingTag key={currentWordIndex} className="rotating-text">
//                             {rotatingWords[currentWordIndex]}
//                         </RotatingTag>
//                     </span>
//                 </HeadingTag>
//                 <div
//                     className="estimate-subheading"
//                     dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subHeading) }}
//                 />

//                 <div className={`property-grid-wrap ${showArrows ? "estimate-arrows-active" : ""}`}>
//                     <div
//                         role="button"
//                         tabIndex={0}
//                         aria-label="Scroll estimate options left"
//                         className="estimate-arrow estimate-arrow-left"
//                         onClick={() => scrollGrid("left")}
//                         onKeyDown={(e) => handleKeyDown(e, "left")}
//                     >
//                         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
//                     </div>

//                     <div
//                         className="property-grid"
//                         ref={gridRef}
//                         onTouchStart={revealArrows}
//                         onPointerDown={revealArrows}
//                         onScroll={revealArrows}
//                     >
//                         {propertyCards.map((card) => {
//                             const isThisCardLoading = submittingId === card.id;
//                             return (
//                                 <div key={card.id} className="property-card">
//                                     <div
//                                         className="card-icon-wrapper"
//                                         style={{ "--icon-bg-color": card?.icon_bg_color || "#fff6f0" }}
//                                     >
//                                         {card?.image ? (
//                                             <img
//                                                 src={card.image}
//                                                 alt={card?.image_alt || card?.title || "Estimate icon"}
//                                                 width="48"
//                                                 height="48"
//                                                 style={{ width: "48px", height: "48px", objectFit: "contain" }}
//                                             />
//                                         ) : (
//                                             card?.icon
//                                         )}
//                                     </div>
//                                     <h3 className="card-title">{card.title}</h3>
//                                     <p className="card-description">{card.description}</p>
                                    
//                                     <button onClick={() => handleCalculateClick(card.id)} className="btn-card-action" disabled={isThisCardLoading}>
//                                         {isThisCardLoading ? 'Processing...' : 'Calculate Estimate'}
//                                     </button>
//                                 </div>
//                             );
//                         })}
//                     </div>

//                     <div
//                         role="button"
//                         tabIndex={0}
//                         aria-label="Scroll estimate options right"
//                         className="estimate-arrow estimate-arrow-right"
//                         onClick={() => scrollGrid("right")}
//                         onKeyDown={(e) => handleKeyDown(e, "right")}
//                     >
//                         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }



"use client";
import { SeoImg } from "@/app/components/SeoImg";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import DOMPurify from "isomorphic-dompurify";

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const SPAN_TAGS = ["span", "strong", "em"];
const HIDE_DELAY_MS = 3000;

export default function EstimateCalculator({ estimateSectionData }) {
    const router = useRouter();
    const [submittingId, setSubmittingId] = useState(null);

    const gridRef = useRef(null);
    const hideTimerRef = useRef(null);
    const [showArrows, setShowArrows] = useState(false);

    const revealArrows = useCallback(() => {
        setShowArrows(true);
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => setShowArrows(false), HIDE_DELAY_MS);
    }, []);

    useEffect(() => {
        return () => {
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        };
    }, []);

    const scrollGrid = (dir) => {
        const el = gridRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.85;
        el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
        revealArrows();
    };

    const handleKeyDown = (e, dir) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            scrollGrid(dir);
        }
    };

    const handleCalculateClick = async (propertyType) => {
        setSubmittingId(propertyType);
        await new Promise(resolve => setTimeout(resolve, 600));
        setSubmittingId(null);
        router.push('/estimator-for-home');
    };

    const headingBase = estimateSectionData?.heading || "Get an estimate for your";
    const subHeading = estimateSectionData?.sub_heading || "Select your property type to calculate the cost of your interiors.";

    const HeadingTag = HEADING_TAGS.includes(estimateSectionData?.heading_tag) ? estimateSectionData.heading_tag : "h2";
    const RotatingTag = SPAN_TAGS.includes(estimateSectionData?.span_tag) ? estimateSectionData.span_tag : "span";

    const defaultPropertyCards = [
        {
            id: '2BHK', title: '2 BHK', description: 'Perfect for small families. Get a tailored estimate for your cozy space.',
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18"></path><path d="M5 21V8l7-5 7 5v13"></path><rect x="9" y="14" width="6" height="7"></rect>
                </svg>
            )
        },
        {
            id: '3BHK', title: '3 BHK', description: 'Ideal for growing families needing that extra room and spacious layout.',
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 21h20"></path><path d="M4 21V8l8-5 8 5v13"></path><rect x="7" y="13" width="4" height="8"></rect><rect x="13" y="13" width="4" height="8"></rect><path d="M12 8v13"></path>
                </svg>
            )
        },
        {
            id: '4BHK', title: '4 BHK', description: 'Luxurious space with plenty of room for guests, a home office, and more.',
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 21h20"></path><path d="M4 21V6l8-4 8 4v15"></path><rect x="6" y="10" width="4" height="4"></rect><rect x="14" y="10" width="4" height="4"></rect><path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"></path>
                </svg>
            )
        },
        {
            id: 'Villa', title: 'Villa', description: 'Ultimate premium living. Calculate interiors for expansive, multi-floor spaces.',
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 21h20"></path><path d="M12 3L2 11h3v10h14V11h3L12 3z"></path><path d="M10 21v-5a2 2 0 0 1 4 0v5"></path><path d="M14 9h-4"></path><path d="M7 11v3"></path><path d="M17 11v3"></path>
                </svg>
            )
        }
    ];

    const cmsCards = Array.isArray(estimateSectionData?.cards)
        ? estimateSectionData.cards.filter(card => card?.is_active !== false)
        : [];

    const propertyCards = cmsCards.length > 0 ? cmsCards : defaultPropertyCards;
    const rotatingWords = propertyCards.length > 0 ? propertyCards.map(card => card?.title).filter(Boolean) : [];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);

    useEffect(() => {
        if (rotatingWords.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentWordIndex(prevIndex => (prevIndex + 1) % rotatingWords.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [rotatingWords.length]);

    return (
        <section className="estimate-wrapper w-100 position-relative">
            <style dangerouslySetInnerHTML={{
                __html: `
                .estimate-wrapper { background-color: #fafafa; padding: 5rem 0; font-family: var(--dynamic-paragraph-font), sans-serif; }
                .estimate-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; text-align: center; }
                .estimate-section-title { font-family: var(--dynamic-heading-font), sans-serif; font-size: 2.8rem; font-weight: 600; color: #111; margin-bottom: 0.5rem; }
                .estimate-subheading { font-size: 1.1rem; color: #666; margin-bottom: 3.5rem; font-weight: 400; }
                .rotating-text-wrapper { display: inline-block; min-width: 120px; text-align: left; vertical-align: bottom; overflow: hidden; height: 1.2em; position: relative; top: 5px; }
                .rotating-text { color: #ff914d; display: block; font-weight: 600; animation: slideUp 4s infinite cubic-bezier(0.25, 1, 0.5, 1); }
                @keyframes slideUp {
                    0% { transform: translateY(100%); opacity: 0; }
                    15% { transform: translateY(0); opacity: 1; }
                    85% { transform: translateY(0); opacity: 1; }
                    100% { transform: translateY(-100%); opacity: 0; }
                }
                .property-grid-wrap { position: relative; }
                .property-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
                .property-card { background: #ffffff; border: 1px solid #eaeaea; border-radius: 16px; padding: 35px 25px; transition: all 0.3s ease; display: flex; flex-direction: column; align-items: center; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.02); }
                .property-card:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.08); border-color: #ffc099; }
                .card-icon-wrapper { width: 80px; height: 80px; border-radius: 50%; background: var(--icon-bg-color, #fff6f0); color: #ff914d; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; transition: all 0.3s ease; }
                .property-card:hover .card-icon-wrapper { background: #ff914d; color: #ffffff; transform: scale(1.05); }
                .card-title { font-family: var(--dynamic-heading-font), sans-serif; font-size: 1.5rem; font-weight: 700; color: #222; margin-bottom: 0.75rem; }
                .card-description { font-size: 0.9rem; color: #666; line-height: 1.5; margin-bottom: 2rem; flex-grow: 1; }
                .btn-card-action { width: 100%; background: transparent; color: #ff914d; border: 2px solid #ff914d; padding: 12px 20px; border-radius: 8px; font-family: var(--dynamic-heading-font), sans-serif; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s ease; }
                .property-card:hover .btn-card-action { background: #ff914d; color: #ffffff; }
                .btn-card-action:disabled { background: #ffc099 !important; border-color: #ffc099 !important; color: #fff !important; cursor: not-allowed; }
                @media (max-width: 1024px) { .property-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; } }
                @media (max-width: 768px) { 
                    .estimate-section-title { font-size: 2.2rem; } 
                    .estimate-container { padding: 0 15px !important; overflow: hidden; }
                    .rotating-text-wrapper { min-width: auto; text-align: center; }
                    .property-grid { 
                        display: flex !important; 
                        flex-wrap: nowrap !important; 
                        overflow-x: auto !important; 
                        overflow-y: visible !important; 
                        scroll-snap-type: x mandatory; 
                        padding-top: 10px !important; 
                        padding-bottom: 25px !important; 
                        -webkit-overflow-scrolling: touch; 
                        scrollbar-width: none; 
                        padding-left: 20px !important; 
                        padding-right: 20px !important; 
                        margin-left: -20px; 
                        margin-right: -20px; 
                        gap: 15px;
                    }
                    .property-grid::-webkit-scrollbar { display: none; }
                    .property-card { flex: 0 0 100% !important; max-width: 100% !important; scroll-snap-align: start !important; padding: 30px 20px; }
                    .estimate-wrapper { padding: 4rem 0; }
                    .estimate-arrow {
                        position: absolute;
                        top: 50%;
                        transform: translateY(-50%);
                        z-index: 10;
                        cursor: pointer;
                        background: #fff;
                        border-radius: 50%;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 45px;
                        height: 45px;
                        opacity: 0;
                        pointer-events: none;
                        transition: opacity 0.25s ease;
                    }
                    .estimate-arrow:focus-visible { outline: 2px solid #ff914d; outline-offset: 2px; }
                    .estimate-arrow-left { left: 4px; }
                    .estimate-arrow-right { right: 4px; }
                    .property-grid-wrap.estimate-arrows-active .estimate-arrow { opacity: 1; pointer-events: auto; }
                }
                @media (min-width: 769px) { .estimate-arrow { display: none; } }
                .rotating-text { font-style: normal; }
                .estimate-subheading p { margin: 0 0 0.5rem; }
                .estimate-subheading p:last-child { margin-bottom: 0; }
            `}} />
            <div className="estimate-container">
                <HeadingTag className="estimate-section-title">
                    {headingBase} <span className="rotating-text-wrapper">
                        <RotatingTag key={currentWordIndex} className="rotating-text">
                            {rotatingWords[currentWordIndex]}
                        </RotatingTag>
                    </span>
                </HeadingTag>
                <div
                    className="estimate-subheading"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subHeading) }}
                />

                <div className={`property-grid-wrap ${showArrows ? "estimate-arrows-active" : ""}`}>
                    <div
                        role="button"
                        tabIndex={0}
                        aria-label="Scroll estimate options left"
                        className="estimate-arrow estimate-arrow-left"
                        onClick={() => scrollGrid("left")}
                        onKeyDown={(e) => handleKeyDown(e, "left")}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </div>

                    <div
                        className="property-grid"
                        ref={gridRef}
                        onTouchStart={revealArrows}
                        onPointerDown={revealArrows}
                        onScroll={revealArrows}
                    >
                        {propertyCards.map((card) => {
                            const isThisCardLoading = submittingId === card.id;
                            return (
                                <div key={card.id} className="property-card">
                                    <div
                                        className="card-icon-wrapper"
                                        style={{ "--icon-bg-color": card?.icon_bg_color || "#fff6f0" }}
                                    >
                                        {card?.image ? (
                                            <SeoImg
                                                src={card.image}
                                                alt={card?.image_alt || card?.title || "Estimate icon"}
                                                width="48"
                                                height="48"
                                                style={{ width: "48px", height: "48px", objectFit: "contain" }}
                                            />
                                        ) : (
                                            card?.icon
                                        )}
                                    </div>
                                    <h3 className="card-title">{card.title}</h3>
                                    <p className="card-description">{card.description}</p>
                                    
                                    <button onClick={() => handleCalculateClick(card.id)} className="btn-card-action" disabled={isThisCardLoading}>
                                        {isThisCardLoading ? 'Processing...' : 'Calculate Estimate'}
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <div
                        role="button"
                        tabIndex={0}
                        aria-label="Scroll estimate options right"
                        className="estimate-arrow estimate-arrow-right"
                        onClick={() => scrollGrid("right")}
                        onKeyDown={(e) => handleKeyDown(e, "right")}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff914d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </div>
                </div>
            </div>
        </section>
    );
}