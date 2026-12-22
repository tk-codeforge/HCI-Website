// // // // // "use client";
// // // // // import React, { useEffect, useState, useCallback } from 'react';
// // // // // import Image, { getImageProps } from 'next/image';
// // // // // import Link from 'next/link';
// // // // // import useEmblaCarousel from 'embla-carousel-react';
// // // // // import Autoplay from 'embla-carousel-autoplay';
// // // // // import api from "@/utils/api";

// // // // // // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // // // // // the browser downloads only the version for its screen. Before, both versions were
// // // // // // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// // // // // const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // // // // const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // // // // // Carousel videos load and play directly. Poster images are intentionally not
// // // // // // used here; the About section is the only video area with a poster fallback.
// // // // // function HeroBannerVideo({ src, active, title }) {
// // // // //   const videoRef = React.useRef(null);

// // // // //   useEffect(() => {
// // // // //     const video = videoRef.current;
// // // // //     if (!video) return undefined;

// // // // //     if (!active) {
// // // // //       video.pause();
// // // // //       return undefined;
// // // // //     }

// // // // //     const tryPlay = () => {
// // // // //       const promise = video.play();
// // // // //       if (promise && typeof promise.catch === "function") {
// // // // //         promise.catch(() => {
// // // // //           // Browsers may block autoplay; keep the active video source attached.
// // // // //         });
// // // // //       }
// // // // //     };

// // // // //     if (video.readyState >= 2) {
// // // // //       tryPlay();
// // // // //     } else {
// // // // //       video.addEventListener("canplay", tryPlay, { once: true });
// // // // //     }

// // // // //     return () => {
// // // // //       video.pause();
// // // // //       video.removeEventListener("canplay", tryPlay);
// // // // //     };
// // // // //   }, [active, src]);

// // // // //   return (
// // // // //     <video
// // // // //       ref={videoRef}
// // // // //       className="banner-media"
// // // // //       autoPlay={Boolean(active)}
// // // // //       loop
// // // // //       muted
// // // // //       playsInline
// // // // //       preload={active ? "auto" : "none"}
// // // // //       src={active ? src : undefined}
// // // // //       aria-label={title || undefined}
// // // // //     />
// // // // //   );
// // // // // }

// // // // // function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
// // // // //   const quality = 75;
// // // // //   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
// // // // //   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

// // // // //   if (!mobileImageSrc) {
// // // // //     return (
// // // // //       <Image
// // // // //         src={desktopSrc}
// // // // //         className="banner-media"
// // // // //         alt={alt}
// // // // //           width={1920}
// // // // //         height={800}
// // // // //         style={FILL_STYLE}
// // // // //         priority={isFirstSlide}
// // // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // // //         quality={quality}
// // // // //         sizes="100vw"
// // // // //       />
// // // // //     );
// // // // //   }

// // // // //     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
// // // // //   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
// // // // //   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

// // // // //   return (
// // // // //     <picture>
// // // // //       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
// // // // //       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
// // // // //       <img
// // // // //         {...mobile}
// // // // //         alt={mobile.alt || alt || ""}
// // // // //         className="banner-media"
// // // // //         loading={isFirstSlide ? "eager" : "lazy"}
// // // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // // //         decoding="async"
// // // // //       />
// // // // //     </picture>
// // // // //   );
// // // // // }

// // // // // export default function HeroCarousel({ bannerData, carouselSpeed = null }) {
// // // // //   const [showRest, setShowRest] = useState(false);
// // // // //   const [isMounted, setIsMounted] = useState(false);
// // // // //   const [selectedIndex, setSelectedIndex] = useState(0);
// // // // //   // carouselSpeed (seconds) comes from the server; 7s is the old default.
// // // // //   const [speed, setSpeed] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
// // // // //     const [isMobile, setIsMobile] = useState(false);

// // // // //   useEffect(() => {
// // // // //     if (carouselSpeed) return; // already provided by the server
// // // // //     api.get("/site-settings")
// // // // //       .then((res) => {
// // // // //         if (res.data?.carousel_speed) {
// // // // //           setSpeed(res.data.carousel_speed * 1000);
// // // // //         }
// // // // //       })
// // // // //       .catch((err) => console.error("Failed to load carousel speed", err));
// // // // //  }, [carouselSpeed]);

// // // // //   const [emblaRef, emblaApi] = useEmblaCarousel(
// // // // //     { loop: true, duration: 100 }, 
// // // // //     [Autoplay({ delay: speed, stopOnInteraction: false })]
// // // // //   );

// // // // //   useEffect(() => {
// // // // //     if (emblaApi && emblaApi.plugins().autoplay) {
// // // // //       emblaApi.plugins().autoplay.options.delay = speed;
// // // // //       emblaApi.plugins().autoplay.reset();
// // // // //     }
// // // // //   }, [speed, emblaApi]);

// // // // //   const onSelect = useCallback((emblaApi) => {
// // // // //     setSelectedIndex(emblaApi.selectedScrollSnap());
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     setIsMounted(true);
// // // // //     if (window.innerWidth >= 768) {
// // // // //       const timer = setTimeout(() => setShowRest(true), 2500);
// // // // //       return () => clearTimeout(timer);
// // // // //     } else {
// // // // //       setShowRest(true);
// // // // //     }
// // // // //   }, []);

// // // // //     useEffect(() => {
// // // // //     const mq = window.matchMedia("(max-width: 767px)");
// // // // //     const update = () => setIsMobile(mq.matches);
// // // // //     update();
// // // // //     mq.addEventListener("change", update);
// // // // //     return () => mq.removeEventListener("change", update);
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (!emblaApi) return;
// // // // //     onSelect(emblaApi);
// // // // //     emblaApi.on('select', onSelect);
// // // // //     emblaApi.on('reInit', onSelect);
// // // // //   }, [emblaApi, onSelect]);

// // // // //   const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);
// // // // //   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
// // // // //   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

// // // // //   const activeBanners = (showRest ? bannerData : bannerData?.slice(0, 1) || []).filter(Boolean);

// // // // //   if (!bannerData || bannerData.length === 0) return null;

// // // // //   return (
// // // // //     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
// // // // //       <style dangerouslySetInnerHTML={{ __html: `

// // // // //                 .home-hero .embla { 
// // // // //             overflow: hidden; 
// // // // //             width: 100%; 
// // // // //             aspect-ratio: 774/1016; 
// // // // //         }
        
// // // // //         @media (min-width: 768px) { 
// // // // //             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
// // // // //         }
        
// // // // //         .home-hero .embla__container { display: flex; height: 100%; }
// // // // //         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
// // // // //         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
// // // // //         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
// // // // //         /* Mobile vs Desktop image toggle classes */
// // // // //         .home-hero .desktop-banner { display: none !important; }
// // // // //         .home-hero .mobile-banner { display: block !important; }

// // // // //         .home-hero .banner-overlay { 
// // // // //             position: absolute; 
// // // // //             z-index: 10; 
// // // // //             inset: 0; 
// // // // //             display: flex; 
// // // // //             flex-direction: column; 
// // // // //             justify-content: flex-end; 
// // // // //             align-items: center;      
// // // // //             padding-bottom: 7rem;      
// // // // //             pointer-events: none;
// // // // //             background: transparent;
// // // // //             text-align: center;
// // // // //         }
        
// // // // //         .home-hero .banner-overlay * { pointer-events: auto; }
// // // // //         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

// // // // //         .home-hero .embla__dots {
// // // // //             position: absolute;
// // // // //             bottom: 45px;
// // // // //             left: 0;
// // // // //             right: 0;
// // // // //             display: flex;
// // // // //             justify-content: center;
// // // // //             align-items: center;
// // // // //             gap: 12px;
// // // // //             z-index: 20;
// // // // //         }
// // // // //         .home-hero .embla__dot {
// // // // //             width: 10px; height: 10px; border-radius: 50%;
// // // // //             background-color: rgba(255, 255, 255, 0.4);
// // // // //             border: none; cursor: pointer; padding: 0;
// // // // //             transition: all 0.3s ease;
// // // // //         }
// // // // //         .home-hero .embla__dot:hover { background-color: rgba(255, 255, 255, 0.8); }
// // // // //         .home-hero .embla__dot--selected {
// // // // //             background-color: #ff914d; transform: scale(1.4);
// // // // //             box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// // // // //         }

// // // // //         .home-hero .banner-top-slogan { 
// // // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // // //             font-size: 0.8rem; 
// // // // //             font-weight: 300 !important;
// // // // //             letter-spacing: 2px; 
// // // // //             margin-bottom: 0.5rem !important; 
// // // // //             text-transform: uppercase;
// // // // //             color: #ff914d !important; 
// // // // //         }
        
// // // // //         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
// // // // //         .home-hero .home_banner_heading { 
// // // // //             font-family: var(--dynamic-heading-font) !important; 
// // // // //             font-size: 1.5rem; 
// // // // //             font-weight: 800 !important;
// // // // //             line-height: 1.2; 
// // // // //             margin-bottom: 0.5rem !important; 
// // // // //             color: #ffffff !important; 
// // // // //         }
        
// // // // //         .home-hero .font_stylish_home { 
// // // // //             font-family: var(--dynamic-heading-font) !important; 
// // // // //             font-size: 1.1rem; 
// // // // //             font-weight: 300 !important;
// // // // //             text-transform: uppercase;
// // // // //             letter-spacing: 1px;
// // // // //             color: #ffffff !important; 
// // // // //             margin-bottom: 0.5rem !important; 
// // // // //             line-height: 1.2;
// // // // //         }
        
// // // // //         .home-hero .banner-desc { 
// // // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // // //             font-size: 0.9rem; 
// // // // //             font-weight: 300 !important;
// // // // //             line-height: 1.4; 
// // // // //             margin-bottom: 1.5rem !important; 
// // // // //             color: rgba(255, 255, 255, 0.9) !important; 
// // // // //             display: -webkit-box;
// // // // //             -webkit-line-clamp: 2;
// // // // //             -webkit-box-orient: vertical;
// // // // //             overflow: hidden;
// // // // //         }

// // // // //         .home-hero .banner-btn {
// // // // //             background-color: #ff914d; border: none;
// // // // //             font-family: var(--dynamic-heading-font) !important;
// // // // //             font-weight: 700 !important;
// // // // //             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
// // // // //             transition: all 0.3s ease; text-transform: uppercase;
// // // // //             letter-spacing: 0.8px; color: #ffffff !important;
// // // // //             padding: 8px 24px !important; /* Added side padding for mobile */
// // // // //             font-size: 0.8rem !important;
// // // // //             border-radius: 24px; 
// // // // //             display: inline-block; /* Keeps button wrapping the text */
// // // // //             width: fit-content; /* Hugs the text size */
// // // // //             max-width: 100%; /* Prevents overflow if text is very long */
// // // // //             margin: 0 auto; /* Centers the button naturally */
// // // // //         }
// // // // //         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

// // // // //         .home-hero .embla__nav-btn { display: none; }

// // // // //         @media (min-width: 768px) {
// // // // //             .home-hero .desktop-banner { display: block !important; }
// // // // //             .home-hero .mobile-banner { display: none !important; }

// // // // //             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
// // // // //             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
// // // // //             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
// // // // //             /* Desktop font size restored */
// // // // //             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
// // // // //             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
// // // // //             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
// // // // //             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
// // // // //             .home-hero .embla__dots {
// // // // //                 bottom: 55px; 
// // // // //             }

// // // // //             .home-hero .embla__nav-btn {
// // // // //                 display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
// // // // //                 width: 44px; height: 44px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
// // // // //                 border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
// // // // //                 align-items: center; justify-content: center; color: white; cursor: pointer;
// // // // //             }
// // // // //             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
// // // // //             .home-hero .embla__nav-btn.prev { left: 20px; }
// // // // //             .home-hero .embla__nav-btn.next { right: 20px; }
// // // // //         }

// // // // //         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
// // // // //         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
// // // // //       `}} />

// // // // //       <div className="embla" ref={emblaRef}>
// // // // //         <div className="embla__container">
// // // // //           {activeBanners.map((banner, index) => {
// // // // //             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
// // // // //             const isVideo = isVideoSource(mediaSrc);
// // // // //             const isFirstSlide = index === 0;
// // // // //             const isActiveSlide = index === selectedIndex;
// // // // //             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// // // // // const headingText =
// // // // //   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

// // // // //             return (
// // // // //               <div className="embla__slide" key={banner.id || index}>
// // // // //                 {isVideo ? (
// // // // //                   <HeroBannerVideo
// // // // //                     key={`${banner.id || index}-${mediaSrc}`}
// // // // //                     src={mediaSrc}
// // // // //                     active={isActiveSlide}
// // // // //                     // title={banner?.title?.trim() || "High Creation Interior banner"}
// // // // //                     title={headingText || "High Creation Interior banner"}
// // // // //                   />
// // // // //                 ) : (
// // // // //                   <HeroPicture
// // // // //                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
// // // // //                     mobileSrc={banner?.mobile_banner_image}
// // // // //                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
// // // // //                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
// // // // //                     alt={headingText || "High Creation Interior Banner"}
// // // // // mobileAlt={headingText || "High Creation Interior Mobile Banner"}
// // // // //                     isFirstSlide={isFirstSlide}
// // // // //                   />
// // // // //                 )}

// // // // //                 <div className="banner-overlay">
// // // // //                   <div className="banner-content-wrapper">
// // // // //                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
// // // // //                     {/* {isFirstSlide ? (
// // // // //                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
// // // // //                     ) : (
// // // // //                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
// // // // //                     )} */}

// // // // //                     {headingText ? (
// // // // //   isFirstSlide ? (
// // // // //     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
// // // // //   ) : (
// // // // //     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
// // // // //   )
// // // // // ) : null}
                    
// // // // //                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
// // // // //                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
// // // // //                     {banner?.button_text && banner?.button_link && (
// // // // //                        <div className="mt-2 w-100">
// // // // //                          <Link href={banner.button_link} className="btn banner-btn">{banner.button_text}</Link>
// // // // //                        </div>
// // // // //                     )}
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             );
// // // // //           })}
// // // // //         </div>
// // // // //       </div>

// // // // //       {isMounted && activeBanners.length > 1 && (
// // // // //         <div className="embla__dots">
// // // // //           {activeBanners.map((_, index) => (
// // // // //             <button key={index} className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} type="button" onClick={() => scrollTo(index)} aria-label={`Go to slide ${index + 1}`} />
// // // // //           ))}
// // // // //         </div>
// // // // //       )}

// // // // //       {isMounted && bannerData.length > 1 && (
// // // // //         <>
// // // // //           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
// // // // //           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
// // // // //         </>
// // // // //       )}
// // // // //     </section>
// // // // //   );
// // // // // }



// // // // "use client";
// // // // import React, { useEffect, useState, useCallback } from 'react';
// // // // import Image, { getImageProps } from 'next/image';
// // // // import Link from 'next/link';
// // // // import useEmblaCarousel from 'embla-carousel-react';
// // // // import Autoplay from 'embla-carousel-autoplay';
// // // // import api from "@/utils/api";

// // // // // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // // // // the browser downloads only the version for its screen. Before, both versions were
// // // // // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// // // // const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // // // const isOn = (v) => v === true || v === "true";
// // // // const pct = (v, fb) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : fb; };
// // // // const hexOk = (v, fb) => (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : fb);
// // // // const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // // // // Carousel videos load and play directly. Poster images are intentionally not
// // // // // used here; the About section is the only video area with a poster fallback.
// // // // function HeroBannerVideo({ src, active, title }) {
// // // //   const videoRef = React.useRef(null);

// // // //   useEffect(() => {
// // // //     const video = videoRef.current;
// // // //     if (!video) return undefined;

// // // //     if (!active) {
// // // //       video.pause();
// // // //       return undefined;
// // // //     }

// // // //     const tryPlay = () => {
// // // //       const promise = video.play();
// // // //       if (promise && typeof promise.catch === "function") {
// // // //         promise.catch(() => {
// // // //           // Browsers may block autoplay; keep the active video source attached.
// // // //         });
// // // //       }
// // // //     };

// // // //     if (video.readyState >= 2) {
// // // //       tryPlay();
// // // //     } else {
// // // //       video.addEventListener("canplay", tryPlay, { once: true });
// // // //     }

// // // //     return () => {
// // // //       video.pause();
// // // //       video.removeEventListener("canplay", tryPlay);
// // // //     };
// // // //   }, [active, src]);

// // // //   return (
// // // //     <video
// // // //       ref={videoRef}
// // // //       className="banner-media"
// // // //       autoPlay={Boolean(active)}
// // // //       loop
// // // //       muted
// // // //       playsInline
// // // //       preload={active ? "auto" : "none"}
// // // //       src={active ? src : undefined}
// // // //       aria-label={title || undefined}
// // // //     />
// // // //   );
// // // // }

// // // // function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
// // // //   const quality = 75;
// // // //   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
// // // //   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

// // // //   if (!mobileImageSrc) {
// // // //     return (
// // // //       <Image
// // // //         src={desktopSrc}
// // // //         className="banner-media"
// // // //         alt={alt}
// // // //           width={1920}
// // // //         height={800}
// // // //         style={FILL_STYLE}
// // // //         priority={isFirstSlide}
// // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // //         quality={quality}
// // // //         sizes="100vw"
// // // //       />
// // // //     );
// // // //   }

// // // //     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
// // // //   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
// // // //   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

// // // //   return (
// // // //     <picture>
// // // //       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
// // // //       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
// // // //       <img
// // // //         {...mobile}
// // // //         alt={mobile.alt || alt || ""}
// // // //         className="banner-media"
// // // //         loading={isFirstSlide ? "eager" : "lazy"}
// // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // //         decoding="async"
// // // //       />
// // // //     </picture>
// // // //   );
// // // // }

// // // // export default function HeroCarousel({ bannerData, carouselSpeed = null }) {
// // // //   const [showRest, setShowRest] = useState(false);
// // // //   const [isMounted, setIsMounted] = useState(false);
// // // //   const [selectedIndex, setSelectedIndex] = useState(0);
// // // //   // carouselSpeed (seconds) comes from the server; 7s is the old default.
// // // //   const [speed, setSpeed] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
// // // //     const [isMobile, setIsMobile] = useState(false);

// // // //   useEffect(() => {
// // // //     if (carouselSpeed) return; // already provided by the server
// // // //     api.get("/site-settings")
// // // //       .then((res) => {
// // // //         if (res.data?.carousel_speed) {
// // // //           setSpeed(res.data.carousel_speed * 1000);
// // // //         }
// // // //       })
// // // //       .catch((err) => console.error("Failed to load carousel speed", err));
// // // //  }, [carouselSpeed]);

// // // //   const [emblaRef, emblaApi] = useEmblaCarousel(
// // // //     { loop: true, duration: 100 }, 
// // // //     [Autoplay({ delay: speed, stopOnInteraction: false })]
// // // //   );

// // // //   useEffect(() => {
// // // //     if (emblaApi && emblaApi.plugins().autoplay) {
// // // //       emblaApi.plugins().autoplay.options.delay = speed;
// // // //       emblaApi.plugins().autoplay.reset();
// // // //     }
// // // //   }, [speed, emblaApi]);

// // // //   const onSelect = useCallback((emblaApi) => {
// // // //     setSelectedIndex(emblaApi.selectedScrollSnap());
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     setIsMounted(true);
// // // //     if (window.innerWidth >= 768) {
// // // //       const timer = setTimeout(() => setShowRest(true), 2500);
// // // //       return () => clearTimeout(timer);
// // // //     } else {
// // // //       setShowRest(true);
// // // //     }
// // // //   }, []);

// // // //     useEffect(() => {
// // // //     const mq = window.matchMedia("(max-width: 767px)");
// // // //     const update = () => setIsMobile(mq.matches);
// // // //     update();
// // // //     mq.addEventListener("change", update);
// // // //     return () => mq.removeEventListener("change", update);
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (!emblaApi) return;
// // // //     onSelect(emblaApi);
// // // //     emblaApi.on('select', onSelect);
// // // //     emblaApi.on('reInit', onSelect);
// // // //   }, [emblaApi, onSelect]);

// // // //   const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);
// // // //   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
// // // //   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

// // // //   const activeBanners = (showRest ? bannerData : bannerData?.slice(0, 1) || []).filter(Boolean);

// // // //   if (!bannerData || bannerData.length === 0) return null;

// // // //   return (
// // // //     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
// // // //       <style dangerouslySetInnerHTML={{ __html: `

// // // //                 .home-hero .embla { 
// // // //             overflow: hidden; 
// // // //             width: 100%; 
// // // //             aspect-ratio: 774/1016; 
// // // //         }
        
// // // //         @media (min-width: 768px) { 
// // // //             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
// // // //         }
        
// // // //         .home-hero .embla__container { display: flex; height: 100%; }
// // // //         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
// // // //         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
// // // //         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
// // // //         /* Mobile vs Desktop image toggle classes */
// // // //         .home-hero .desktop-banner { display: none !important; }
// // // //         .home-hero .mobile-banner { display: block !important; }

// // // //         .home-hero .banner-overlay { 
// // // //             position: absolute; 
// // // //             z-index: 10; 
// // // //             inset: 0; 
// // // //             display: flex; 
// // // //             flex-direction: column; 
// // // //             justify-content: flex-end; 
// // // //             align-items: center;      
// // // //             padding-bottom: 7rem;      
// // // //             pointer-events: none;
// // // //             background: transparent;
// // // //             text-align: center;
// // // //         }
        
// // // //         .home-hero .banner-overlay * { pointer-events: auto; }
// // // //         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

// // // //         .home-hero .embla__dots {
// // // //             position: absolute;
// // // //             bottom: 45px;
// // // //             left: 0;
// // // //             right: 0;
// // // //             display: flex;
// // // //             justify-content: center;
// // // //             align-items: center;
// // // //             gap: 12px;
// // // //             z-index: 20;
// // // //         }
// // // //         .home-hero .embla__dot {
// // // //             width: 10px; height: 10px; border-radius: 50%;
// // // //             background-color: rgba(255, 255, 255, 0.4);
// // // //             border: none; cursor: pointer; padding: 0;
// // // //             transition: all 0.3s ease;
// // // //         }
// // // //         .home-hero .embla__dot:hover { background-color: rgba(255, 255, 255, 0.8); }
// // // //         .home-hero .embla__dot--selected {
// // // //             background-color: #ff914d; transform: scale(1.4);
// // // //             box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// // // //         }

// // // //         .home-hero .banner-top-slogan { 
// // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // //             font-size: 0.8rem; 
// // // //             font-weight: 300 !important;
// // // //             letter-spacing: 2px; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             text-transform: uppercase;
// // // //             color: #ff914d !important; 
// // // //         }
        
// // // //         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
// // // //         .home-hero .home_banner_heading { 
// // // //             font-family: var(--dynamic-heading-font) !important; 
// // // //             font-size: 1.5rem; 
// // // //             font-weight: 800 !important;
// // // //             line-height: 1.2; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             color: #ffffff !important; 
// // // //         }
        
// // // //         .home-hero .font_stylish_home { 
// // // //             font-family: var(--dynamic-heading-font) !important; 
// // // //             font-size: 1.1rem; 
// // // //             font-weight: 300 !important;
// // // //             text-transform: uppercase;
// // // //             letter-spacing: 1px;
// // // //             color: #ffffff !important; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             line-height: 1.2;
// // // //         }
        
// // // //         .home-hero .banner-desc { 
// // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // //             font-size: 0.9rem; 
// // // //             font-weight: 300 !important;
// // // //             line-height: 1.4; 
// // // //             margin-bottom: 1.5rem !important; 
// // // //             color: rgba(255, 255, 255, 0.9) !important; 
// // // //             display: -webkit-box;
// // // //             -webkit-line-clamp: 2;
// // // //             -webkit-box-orient: vertical;
// // // //             overflow: hidden;
// // // //         }

// // // //         .home-hero .banner-btn {
// // // //             background-color: #ff914d; border: none;
// // // //             font-family: var(--dynamic-heading-font) !important;
// // // //             font-weight: 700 !important;
// // // //             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
// // // //             transition: all 0.3s ease; text-transform: uppercase;
// // // //             letter-spacing: 0.8px; color: #ffffff !important;
// // // //             padding: 8px 24px !important; /* Added side padding for mobile */
// // // //             font-size: 0.8rem !important;
// // // //             border-radius: 24px; 
// // // //             display: inline-block; /* Keeps button wrapping the text */
// // // //             width: fit-content; /* Hugs the text size */
// // // //             max-width: 100%; /* Prevents overflow if text is very long */
// // // //             margin: 0 auto; /* Centers the button naturally */
// // // //         }
// // // //         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

// // // //         /* Per-banner manual button position / custom colours (set in CMS > Homepage Banner) */
// // // //         .home-hero .banner-btn-abs { position: absolute; z-index: 11; transform: translate(-50%, -50%); white-space: nowrap; }
// // // //         .home-hero .banner-btn.banner-btn-custom {
// // // //             background-color: var(--bb-bg) !important; color: var(--bb-text) !important;
// // // //             border: 1px solid var(--bb-border) !important; border-radius: var(--bb-radius) !important;
// // // //             box-shadow: none !important; background-image: none !important;
// // // //         }
// // // //         .home-hero .banner-btn.banner-btn-custom:hover,
// // // //         .home-hero .banner-btn.banner-btn-custom:focus-visible { background-color: var(--bb-hover) !important; color: var(--bb-text) !important; }

// // // //         .home-hero .banner-btn.banner-btn-sized {
// // // //             font-size: var(--bb-fs) !important; padding: var(--bb-py) var(--bb-px) !important;
// // // //         }

// // // //         .home-hero .embla__nav-btn { display: none; }

// // // //         @media (min-width: 768px) {
// // // //             .home-hero .desktop-banner { display: block !important; }
// // // //             .home-hero .mobile-banner { display: none !important; }

// // // //             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
// // // //             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
// // // //             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
// // // //             /* Desktop font size restored */
// // // //             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
// // // //             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
// // // //             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
// // // //             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
// // // //             .home-hero .embla__dots {
// // // //                 bottom: 55px; 
// // // //             }

// // // //             .home-hero .embla__nav-btn {
// // // //                 display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
// // // //                 width: 44px; height: 44px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
// // // //                 border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
// // // //                 align-items: center; justify-content: center; color: white; cursor: pointer;
// // // //             }
// // // //             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
// // // //             .home-hero .embla__nav-btn.prev { left: 20px; }
// // // //             .home-hero .embla__nav-btn.next { right: 20px; }
// // // //         }

// // // //         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
// // // //         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
// // // //       `}} />

// // // //       <div className="embla" ref={emblaRef}>
// // // //         <div className="embla__container">
// // // //           {activeBanners.map((banner, index) => {
// // // //             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
// // // //             const isVideo = isVideoSource(mediaSrc);
// // // //             const isFirstSlide = index === 0;
// // // //             const isActiveSlide = index === selectedIndex;
// // // //             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// // // // const headingText =
// // // //   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

// // // //             const customPos = isOn(banner?.button_custom_position);
// // // //             const customStyle = isOn(banner?.button_custom_style);
// // // //             const posX = isMobile ? pct(banner?.button_pos_x_mobile, pct(banner?.button_pos_x, 50)) : pct(banner?.button_pos_x, 50);
// // // //             const posY = isMobile ? pct(banner?.button_pos_y_mobile, pct(banner?.button_pos_y, 80)) : pct(banner?.button_pos_y, 80);
// // // //             const hasButton = Boolean(banner?.button_text && banner?.button_link);
// // // //             const customSize = isOn(banner?.button_custom_size);
// // // //             const sz = (mob, desk, fb, min, max) => {
// // // //               const d = Number.isFinite(parseFloat(desk)) ? parseFloat(desk) : fb;
// // // //               const m = parseFloat(mob);
// // // //               const v = isMobile ? (Number.isFinite(m) ? m : d * 0.65) : d;
// // // //               return Math.min(max, Math.max(min, Math.round(v * 10) / 10));
// // // //             };
// // // //             const sizeVars = customSize ? {
// // // //               "--bb-fs": `${sz(banner?.button_font_size_mobile, banner?.button_font_size, 18, 8, 60)}px`,
// // // //               "--bb-py": `${sz(banner?.button_pad_y_mobile, banner?.button_pad_y, 14, 0, 80)}px`,
// // // //               "--bb-px": `${sz(banner?.button_pad_x_mobile, banner?.button_pad_x, 44, 0, 200)}px`,
// // // //             } : {};
// // // //             const btnClass = `btn banner-btn${customStyle ? " banner-btn-custom" : ""}${customSize ? " banner-btn-sized" : ""}`;
// // // //             const btnVars = (customStyle || customSize) ? { ...sizeVars, ...(customStyle ? {
// // // //               "--bb-bg": hexOk(banner?.button_bg, "#0b4d2c"),
// // // //               "--bb-text": hexOk(banner?.button_text_color, "#ffffff"),
// // // //               "--bb-border": hexOk(banner?.button_border_color, "#0b4d2c"),
// // // //               "--bb-hover": hexOk(banner?.button_hover_bg, "#08371f"),
// // // //               "--bb-radius": `${Math.min(999, Math.max(0, Number(banner?.button_radius) || 0))}px`,
// // // //             } : {}) } : undefined;

// // // //             return (
// // // //               <div className="embla__slide" key={banner.id || index}>
// // // //                 {isVideo ? (
// // // //                   <HeroBannerVideo
// // // //                     key={`${banner.id || index}-${mediaSrc}`}
// // // //                     src={mediaSrc}
// // // //                     active={isActiveSlide}
// // // //                     // title={banner?.title?.trim() || "High Creation Interior banner"}
// // // //                     title={headingText || "High Creation Interior banner"}
// // // //                   />
// // // //                 ) : (
// // // //                   <HeroPicture
// // // //                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
// // // //                     mobileSrc={banner?.mobile_banner_image}
// // // //                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
// // // //                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
// // // //                     alt={headingText || "High Creation Interior Banner"}
// // // // mobileAlt={headingText || "High Creation Interior Mobile Banner"}
// // // //                     isFirstSlide={isFirstSlide}
// // // //                   />
// // // //                 )}

// // // //                 <div className="banner-overlay">
// // // //                   <div className="banner-content-wrapper">
// // // //                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
// // // //                     {/* {isFirstSlide ? (
// // // //                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
// // // //                     ) : (
// // // //                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
// // // //                     )} */}

// // // //                     {headingText ? (
// // // //   isFirstSlide ? (
// // // //     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
// // // //   ) : (
// // // //     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
// // // //   )
// // // // ) : null}
                    
// // // //                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
// // // //                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
// // // //                     {hasButton && !customPos && (
// // // //                        <div className="mt-2 w-100">
// // // //                          <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// // // //                        </div>
// // // //                     )}
// // // //                   </div>
// // // //                 </div>

// // // //                 {hasButton && customPos && (
// // // //                   <div className="banner-btn-abs" style={{ left: `${posX}%`, top: `${posY}%` }}>
// // // //                     <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// // // //                   </div>
// // // //                 )}
// // // //               </div>
// // // //             );
// // // //           })}
// // // //         </div>
// // // //       </div>

// // // //       {isMounted && activeBanners.length > 1 && (
// // // //         <div className="embla__dots">
// // // //           {activeBanners.map((_, index) => (
// // // //             <button key={index} className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} type="button" onClick={() => scrollTo(index)} aria-label={`Go to slide ${index + 1}`} />
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {isMounted && bannerData.length > 1 && (
// // // //         <>
// // // //           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
// // // //           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
// // // //         </>
// // // //       )}
// // // //     </section>
// // // //   );
// // // // }



// // // // "use client";
// // // // import React, { useEffect, useState, useCallback } from 'react';
// // // // import Image, { getImageProps } from 'next/image';
// // // // import Link from 'next/link';
// // // // import useEmblaCarousel from 'embla-carousel-react';
// // // // import Autoplay from 'embla-carousel-autoplay';
// // // // import api from "@/utils/api";

// // // // // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // // // // the browser downloads only the version for its screen. Before, both versions were
// // // // // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// // // // const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // // // const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // // // // Carousel videos load and play directly. Poster images are intentionally not
// // // // // used here; the About section is the only video area with a poster fallback.
// // // // function HeroBannerVideo({ src, active, title }) {
// // // //   const videoRef = React.useRef(null);

// // // //   useEffect(() => {
// // // //     const video = videoRef.current;
// // // //     if (!video) return undefined;

// // // //     if (!active) {
// // // //       video.pause();
// // // //       return undefined;
// // // //     }

// // // //     const tryPlay = () => {
// // // //       const promise = video.play();
// // // //       if (promise && typeof promise.catch === "function") {
// // // //         promise.catch(() => {
// // // //           // Browsers may block autoplay; keep the active video source attached.
// // // //         });
// // // //       }
// // // //     };

// // // //     if (video.readyState >= 2) {
// // // //       tryPlay();
// // // //     } else {
// // // //       video.addEventListener("canplay", tryPlay, { once: true });
// // // //     }

// // // //     return () => {
// // // //       video.pause();
// // // //       video.removeEventListener("canplay", tryPlay);
// // // //     };
// // // //   }, [active, src]);

// // // //   return (
// // // //     <video
// // // //       ref={videoRef}
// // // //       className="banner-media"
// // // //       autoPlay={Boolean(active)}
// // // //       loop
// // // //       muted
// // // //       playsInline
// // // //       preload={active ? "auto" : "none"}
// // // //       src={active ? src : undefined}
// // // //       aria-label={title || undefined}
// // // //     />
// // // //   );
// // // // }

// // // // function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
// // // //   const quality = 75;
// // // //   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
// // // //   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

// // // //   if (!mobileImageSrc) {
// // // //     return (
// // // //       <Image
// // // //         src={desktopSrc}
// // // //         className="banner-media"
// // // //         alt={alt}
// // // //           width={1920}
// // // //         height={800}
// // // //         style={FILL_STYLE}
// // // //         priority={isFirstSlide}
// // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // //         quality={quality}
// // // //         sizes="100vw"
// // // //       />
// // // //     );
// // // //   }

// // // //     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
// // // //   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
// // // //   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

// // // //   return (
// // // //     <picture>
// // // //       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
// // // //       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
// // // //       <img
// // // //         {...mobile}
// // // //         alt={mobile.alt || alt || ""}
// // // //         className="banner-media"
// // // //         loading={isFirstSlide ? "eager" : "lazy"}
// // // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // // //         decoding="async"
// // // //       />
// // // //     </picture>
// // // //   );
// // // // }

// // // // export default function HeroCarousel({ bannerData, carouselSpeed = null }) {
// // // //   const [showRest, setShowRest] = useState(false);
// // // //   const [isMounted, setIsMounted] = useState(false);
// // // //   const [selectedIndex, setSelectedIndex] = useState(0);
// // // //   // carouselSpeed (seconds) comes from the server; 7s is the old default.
// // // //   const [speed, setSpeed] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
// // // //     const [isMobile, setIsMobile] = useState(false);
// // // //   const [deviceType, setDeviceType] = useState("desktop");

// // // //   useEffect(() => {
// // // //     if (carouselSpeed) return; // already provided by the server
// // // //     api.get("/site-settings")
// // // //       .then((res) => {
// // // //         if (res.data?.carousel_speed) {
// // // //           setSpeed(res.data.carousel_speed * 1000);
// // // //         }
// // // //       })
// // // //       .catch((err) => console.error("Failed to load carousel speed", err));
// // // //  }, [carouselSpeed]);

// // // //   const [emblaRef, emblaApi] = useEmblaCarousel(
// // // //     { loop: true, duration: 100 }, 
// // // //     [Autoplay({ delay: speed, stopOnInteraction: false })]
// // // //   );

// // // //   useEffect(() => {
// // // //     if (emblaApi && emblaApi.plugins().autoplay) {
// // // //       emblaApi.plugins().autoplay.options.delay = speed;
// // // //       emblaApi.plugins().autoplay.reset();
// // // //     }
// // // //   }, [speed, emblaApi]);

// // // //   const onSelect = useCallback((emblaApi) => {
// // // //     setSelectedIndex(emblaApi.selectedScrollSnap());
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     setIsMounted(true);
// // // //     if (window.innerWidth >= 768) {
// // // //       const timer = setTimeout(() => setShowRest(true), 2500);
// // // //       return () => clearTimeout(timer);
// // // //     } else {
// // // //       setShowRest(true);
// // // //     }
// // // //   }, []);

// // // //     useEffect(() => {
// // // //     const mq = window.matchMedia("(max-width: 767px)");
// // // //     const update = () => setIsMobile(mq.matches);
// // // //     update();
// // // //     mq.addEventListener("change", update);
// // // //     return () => mq.removeEventListener("change", update);
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (!emblaApi) return;
// // // //     onSelect(emblaApi);
// // // //     emblaApi.on('select', onSelect);
// // // //     emblaApi.on('reInit', onSelect);
// // // //   }, [emblaApi, onSelect]);

// // // //   const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);
// // // //   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
// // // //   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

// // // //   const activeBanners = (showRest ? bannerData : bannerData?.slice(0, 1) || [])
// // // //     .filter(Boolean)
// // // //     .filter((banner) => banner?.[`show_${deviceType}`] !== false);

// // // //   if (!bannerData || bannerData.length === 0) return null;

// // // //   return (
// // // //     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
// // // //       <style dangerouslySetInnerHTML={{ __html: `

// // // //                 .home-hero .embla { 
// // // //             overflow: hidden; 
// // // //             width: 100%; 
// // // //             aspect-ratio: 774/1016; 
// // // //         }
        
// // // //         @media (min-width: 768px) { 
// // // //             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
// // // //         }
        
// // // //         .home-hero .embla__container { display: flex; height: 100%; }
// // // //         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
// // // //         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
// // // //         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
// // // //         /* Mobile vs Desktop image toggle classes */
// // // //         .home-hero .desktop-banner { display: none !important; }
// // // //         .home-hero .mobile-banner { display: block !important; }

// // // //         .home-hero .banner-overlay { 
// // // //             position: absolute; 
// // // //             z-index: 10; 
// // // //             inset: 0; 
// // // //             display: flex; 
// // // //             flex-direction: column; 
// // // //             justify-content: flex-end; 
// // // //             align-items: center;      
// // // //             padding-bottom: 7rem;      
// // // //             pointer-events: none;
// // // //             background: transparent;
// // // //             text-align: center;
// // // //         }
        
// // // //         .home-hero .banner-overlay * { pointer-events: auto; }
// // // //         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

// // // //         .home-hero .embla__dots {
// // // //             position: absolute;
// // // //             bottom: 45px;
// // // //             left: 0;
// // // //             right: 0;
// // // //             display: flex;
// // // //             justify-content: center;
// // // //             align-items: center;
// // // //             gap: 12px;
// // // //             z-index: 20;
// // // //         }
// // // //         .home-hero .embla__dot {
// // // //             width: 10px; height: 10px; border-radius: 50%;
// // // //             background-color: rgba(255, 255, 255, 0.4);
// // // //             border: none; cursor: pointer; padding: 0;
// // // //             transition: all 0.3s ease;
// // // //         }
// // // //         .home-hero .embla__dot:hover { background-color: rgba(255, 255, 255, 0.8); }
// // // //         .home-hero .embla__dot--selected {
// // // //             background-color: #ff914d; transform: scale(1.4);
// // // //             box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// // // //         }

// // // //         .home-hero .banner-top-slogan { 
// // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // //             font-size: 0.8rem; 
// // // //             font-weight: 300 !important;
// // // //             letter-spacing: 2px; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             text-transform: uppercase;
// // // //             color: #ff914d !important; 
// // // //         }
        
// // // //         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
// // // //         .home-hero .home_banner_heading { 
// // // //             font-family: var(--dynamic-heading-font) !important; 
// // // //             font-size: 1.5rem; 
// // // //             font-weight: 800 !important;
// // // //             line-height: 1.2; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             color: #ffffff !important; 
// // // //         }
        
// // // //         .home-hero .font_stylish_home { 
// // // //             font-family: var(--dynamic-heading-font) !important; 
// // // //             font-size: 1.1rem; 
// // // //             font-weight: 300 !important;
// // // //             text-transform: uppercase;
// // // //             letter-spacing: 1px;
// // // //             color: #ffffff !important; 
// // // //             margin-bottom: 0.5rem !important; 
// // // //             line-height: 1.2;
// // // //         }
        
// // // //         .home-hero .banner-desc { 
// // // //             font-family: var(--dynamic-paragraph-font) !important;
// // // //             font-size: 0.9rem; 
// // // //             font-weight: 300 !important;
// // // //             line-height: 1.4; 
// // // //             margin-bottom: 1.5rem !important; 
// // // //             color: rgba(255, 255, 255, 0.9) !important; 
// // // //             display: -webkit-box;
// // // //             -webkit-line-clamp: 2;
// // // //             -webkit-box-orient: vertical;
// // // //             overflow: hidden;
// // // //         }

// // // //         .home-hero .banner-btn {
// // // //             background-color: #ff914d; border: none;
// // // //             font-family: var(--dynamic-heading-font) !important;
// // // //             font-weight: 700 !important;
// // // //             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
// // // //             transition: all 0.3s ease; text-transform: uppercase;
// // // //             letter-spacing: 0.8px; color: #ffffff !important;
// // // //             padding: 8px 24px !important; /* Added side padding for mobile */
// // // //             font-size: 0.8rem !important;
// // // //             border-radius: 24px; 
// // // //             display: inline-block; /* Keeps button wrapping the text */
// // // //             width: fit-content; /* Hugs the text size */
// // // //             max-width: 100%; /* Prevents overflow if text is very long */
// // // //             margin: 0 auto; /* Centers the button naturally */
// // // //         }
// // // //         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

// // // //         .home-hero .embla__nav-btn { display: none; }

// // // //         @media (min-width: 768px) {
// // // //             .home-hero .desktop-banner { display: block !important; }
// // // //             .home-hero .mobile-banner { display: none !important; }

// // // //             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
// // // //             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
// // // //             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
// // // //             /* Desktop font size restored */
// // // //             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
// // // //             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
// // // //             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
// // // //             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
// // // //             .home-hero .embla__dots {
// // // //                 bottom: 55px; 
// // // //             }

// // // //             .home-hero .embla__nav-btn {
// // // //                 display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
// // // //                 width: 44px; height: 44px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
// // // //                 border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
// // // //                 align-items: center; justify-content: center; color: white; cursor: pointer;
// // // //             }
// // // //             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
// // // //             .home-hero .embla__nav-btn.prev { left: 20px; }
// // // //             .home-hero .embla__nav-btn.next { right: 20px; }
// // // //         }

// // // //         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
// // // //         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
// // // //       `}} />

// // // //       <div className="embla" ref={emblaRef}>
// // // //         <div className="embla__container">
// // // //           {activeBanners.map((banner, index) => {
// // // //             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
// // // //             const isVideo = isVideoSource(mediaSrc);
// // // //             const isFirstSlide = index === 0;
// // // //             const isActiveSlide = index === selectedIndex;
// // // //             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// // // // const headingText =
// // // //   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

// // // //             return (
// // // //               <div className="embla__slide" key={banner.id || index}>
// // // //                 {isVideo ? (
// // // //                   <HeroBannerVideo
// // // //                     key={`${banner.id || index}-${mediaSrc}`}
// // // //                     src={mediaSrc}
// // // //                     active={isActiveSlide}
// // // //                     // title={banner?.title?.trim() || "High Creation Interior banner"}
// // // //                     title={headingText || "High Creation Interior banner"}
// // // //                   />
// // // //                 ) : (
// // // //                   <HeroPicture
// // // //                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
// // // //                     mobileSrc={banner?.mobile_banner_image}
// // // //                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
// // // //                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
// // // //                     alt={headingText || "High Creation Interior Banner"}
// // // // mobileAlt={headingText || "High Creation Interior Mobile Banner"}
// // // //                     isFirstSlide={isFirstSlide}
// // // //                   />
// // // //                 )}

// // // //                 <div className="banner-overlay">
// // // //                   <div className="banner-content-wrapper">
// // // //                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
// // // //                     {/* {isFirstSlide ? (
// // // //                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
// // // //                     ) : (
// // // //                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
// // // //                     )} */}

// // // //                     {headingText ? (
// // // //   isFirstSlide ? (
// // // //     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
// // // //   ) : (
// // // //     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
// // // //   )
// // // // ) : null}
                    
// // // //                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
// // // //                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
// // // //                     {banner?.button_text && banner?.button_link && (
// // // //                        <div className="mt-2 w-100">
// // // //                          <Link href={banner.button_link} className="btn banner-btn">{banner.button_text}</Link>
// // // //                        </div>
// // // //                     )}
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             );
// // // //           })}
// // // //         </div>
// // // //       </div>

// // // //       {isMounted && activeBanners.length > 1 && (
// // // //         <div className="embla__dots">
// // // //           {activeBanners.map((_, index) => (
// // // //             <button key={index} className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} type="button" onClick={() => scrollTo(index)} aria-label={`Go to slide ${index + 1}`} />
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {isMounted && bannerData.length > 1 && (
// // // //         <>
// // // //           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
// // // //           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
// // // //         </>
// // // //       )}
// // // //     </section>
// // // //   );
// // // // }



// // // "use client";
// // // import React, { useEffect, useState, useCallback } from 'react';
// // // import Image, { getImageProps } from 'next/image';
// // // import Link from 'next/link';
// // // import useEmblaCarousel from 'embla-carousel-react';
// // // import Autoplay from 'embla-carousel-autoplay';
// // // import api from "@/utils/api";

// // // // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // // // the browser downloads only the version for its screen. Before, both versions were
// // // // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// // // const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // // const isOn = (v) => v === true || v === "true";
// // // const pct = (v, fb) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : fb; };
// // // const hexOk = (v, fb) => (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : fb);
// // // const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // // // Carousel videos load and play directly. Poster images are intentionally not
// // // // used here; the About section is the only video area with a poster fallback.
// // // function HeroBannerVideo({ src, active, title }) {
// // //   const videoRef = React.useRef(null);

// // //   useEffect(() => {
// // //     const video = videoRef.current;
// // //     if (!video) return undefined;

// // //     if (!active) {
// // //       video.pause();
// // //       return undefined;
// // //     }

// // //     const tryPlay = () => {
// // //       const promise = video.play();
// // //       if (promise && typeof promise.catch === "function") {
// // //         promise.catch(() => {
// // //           // Browsers may block autoplay; keep the active video source attached.
// // //         });
// // //       }
// // //     };

// // //     if (video.readyState >= 2) {
// // //       tryPlay();
// // //     } else {
// // //       video.addEventListener("canplay", tryPlay, { once: true });
// // //     }

// // //     return () => {
// // //       video.pause();
// // //       video.removeEventListener("canplay", tryPlay);
// // //     };
// // //   }, [active, src]);

// // //   return (
// // //     <video
// // //       ref={videoRef}
// // //       className="banner-media"
// // //       autoPlay={Boolean(active)}
// // //       loop
// // //       muted
// // //       playsInline
// // //       preload={active ? "auto" : "none"}
// // //       src={active ? src : undefined}
// // //       aria-label={title || undefined}
// // //     />
// // //   );
// // // }

// // // function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
// // //   const quality = 75;
// // //   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
// // //   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

// // //   if (!mobileImageSrc) {
// // //     return (
// // //       <Image
// // //         src={desktopSrc}
// // //         className="banner-media"
// // //         alt={alt}
// // //           width={1920}
// // //         height={800}
// // //         style={FILL_STYLE}
// // //         priority={isFirstSlide}
// // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // //         quality={quality}
// // //         sizes="100vw"
// // //       />
// // //     );
// // //   }

// // //     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
// // //   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
// // //   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

// // //   return (
// // //     <picture>
// // //       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
// // //       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
// // //       <img
// // //         {...mobile}
// // //         alt={mobile.alt || alt || ""}
// // //         className="banner-media"
// // //         loading={isFirstSlide ? "eager" : "lazy"}
// // //         fetchPriority={isFirstSlide ? "high" : "auto"}
// // //         decoding="async"
// // //       />
// // //     </picture>
// // //   );
// // // }

// // // export default function HeroCarousel({ bannerData, carouselSpeed = null }) {
// // //   const [showRest, setShowRest] = useState(false);
// // //   const [isMounted, setIsMounted] = useState(false);
// // //   const [selectedIndex, setSelectedIndex] = useState(0);
// // //   // carouselSpeed (seconds) comes from the server; 7s is the old default.
// // //   const [speed, setSpeed] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
// // //     const [isMobile, setIsMobile] = useState(false);
// // //   const [deviceType, setDeviceType] = useState("desktop");

// // //   useEffect(() => {
// // //     if (carouselSpeed) return; // already provided by the server
// // //     api.get("/site-settings")
// // //       .then((res) => {
// // //         if (res.data?.carousel_speed) {
// // //           setSpeed(res.data.carousel_speed * 1000);
// // //         }
// // //       })
// // //       .catch((err) => console.error("Failed to load carousel speed", err));
// // //  }, [carouselSpeed]);

// // //   const [emblaRef, emblaApi] = useEmblaCarousel(
// // //     { loop: true, duration: 100 }, 
// // //     [Autoplay({ delay: speed, stopOnInteraction: false })]
// // //   );

// // //   useEffect(() => {
// // //     if (emblaApi && emblaApi.plugins().autoplay) {
// // //       emblaApi.plugins().autoplay.options.delay = speed;
// // //       emblaApi.plugins().autoplay.reset();
// // //     }
// // //   }, [speed, emblaApi]);

// // //   const onSelect = useCallback((emblaApi) => {
// // //     setSelectedIndex(emblaApi.selectedScrollSnap());
// // //   }, []);

// // //   useEffect(() => {
// // //     setIsMounted(true);
// // //     if (window.innerWidth >= 768) {
// // //       const timer = setTimeout(() => setShowRest(true), 2500);
// // //       return () => clearTimeout(timer);
// // //     } else {
// // //       setShowRest(true);
// // //     }
// // //   }, []);

// // //     useEffect(() => {
// // //     const mobileQuery = window.matchMedia("(max-width: 767px)");
// // //     const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 991px)");
// // //     const update = () => {
// // //       setIsMobile(mobileQuery.matches);
// // //       setDeviceType(mobileQuery.matches ? "mobile" : tabletQuery.matches ? "tablet" : "desktop");
// // //     };
// // //     update();
// // //     mobileQuery.addEventListener("change", update);
// // //     tabletQuery.addEventListener("change", update);
// // //     return () => {
// // //       mobileQuery.removeEventListener("change", update);
// // //       tabletQuery.removeEventListener("change", update);
// // //     };
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!emblaApi) return;
// // //     onSelect(emblaApi);
// // //     emblaApi.on('select', onSelect);
// // //     emblaApi.on('reInit', onSelect);
// // //   }, [emblaApi, onSelect]);

// // //   const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);
// // //   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
// // //   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

// // //   const deviceBanners = (Array.isArray(bannerData) ? bannerData : [])
// // //     .filter(Boolean)
// // //     .filter((banner) => banner?.[`show_${deviceType}`] !== false && banner?.[`show_${deviceType}`] !== "false");
// // //   // Keep the current first-visible-slide loading behaviour, but skip slides hidden on this device.
// // //   const activeBanners = showRest ? deviceBanners : deviceBanners.slice(0, 1);

// // //   if (!bannerData || bannerData.length === 0 || activeBanners.length === 0) return null;

// // //   return (
// // //     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
// // //       <style dangerouslySetInnerHTML={{ __html: `

// // //                 .home-hero .embla { 
// // //             overflow: hidden; 
// // //             width: 100%; 
// // //             aspect-ratio: 774/1016; 
// // //         }
        
// // //         @media (min-width: 768px) { 
// // //             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
// // //         }
        
// // //         .home-hero .embla__container { display: flex; height: 100%; }
// // //         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
// // //         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
// // //         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
// // //         /* Mobile vs Desktop image toggle classes */
// // //         .home-hero .desktop-banner { display: none !important; }
// // //         .home-hero .mobile-banner { display: block !important; }

// // //         .home-hero .banner-overlay { 
// // //             position: absolute; 
// // //             z-index: 10; 
// // //             inset: 0; 
// // //             display: flex; 
// // //             flex-direction: column; 
// // //             justify-content: flex-end; 
// // //             align-items: center;      
// // //             padding-bottom: 7rem;      
// // //             pointer-events: none;
// // //             background: transparent;
// // //             text-align: center;
// // //         }
        
// // //         .home-hero .banner-overlay * { pointer-events: auto; }
// // //         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

// // //         .home-hero .embla__dots {
// // //             position: absolute;
// // //             bottom: 45px;
// // //             left: 0;
// // //             right: 0;
// // //             display: flex;
// // //             justify-content: center;
// // //             align-items: center;
// // //             gap: 12px;
// // //             z-index: 20;
// // //         }
// // //         .home-hero .embla__dot {
// // //             width: 10px; height: 10px; border-radius: 50%;
// // //             background-color: rgba(255, 255, 255, 0.4);
// // //             border: none; cursor: pointer; padding: 0;
// // //             transition: all 0.3s ease;
// // //         }
// // //         .home-hero .embla__dot:hover { background-color: rgba(255, 255, 255, 0.8); }
// // //         .home-hero .embla__dot--selected {
// // //             background-color: #ff914d; transform: scale(1.4);
// // //             box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// // //         }

// // //         .home-hero .banner-top-slogan { 
// // //             font-family: var(--dynamic-paragraph-font) !important;
// // //             font-size: 0.8rem; 
// // //             font-weight: 300 !important;
// // //             letter-spacing: 2px; 
// // //             margin-bottom: 0.5rem !important; 
// // //             text-transform: uppercase;
// // //             color: #ff914d !important; 
// // //         }
        
// // //         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
// // //         .home-hero .home_banner_heading { 
// // //             font-family: var(--dynamic-heading-font) !important; 
// // //             font-size: 1.5rem; 
// // //             font-weight: 800 !important;
// // //             line-height: 1.2; 
// // //             margin-bottom: 0.5rem !important; 
// // //             color: #ffffff !important; 
// // //         }
        
// // //         .home-hero .font_stylish_home { 
// // //             font-family: var(--dynamic-heading-font) !important; 
// // //             font-size: 1.1rem; 
// // //             font-weight: 300 !important;
// // //             text-transform: uppercase;
// // //             letter-spacing: 1px;
// // //             color: #ffffff !important; 
// // //             margin-bottom: 0.5rem !important; 
// // //             line-height: 1.2;
// // //         }
        
// // //         .home-hero .banner-desc { 
// // //             font-family: var(--dynamic-paragraph-font) !important;
// // //             font-size: 0.9rem; 
// // //             font-weight: 300 !important;
// // //             line-height: 1.4; 
// // //             margin-bottom: 1.5rem !important; 
// // //             color: rgba(255, 255, 255, 0.9) !important; 
// // //             display: -webkit-box;
// // //             -webkit-line-clamp: 2;
// // //             -webkit-box-orient: vertical;
// // //             overflow: hidden;
// // //         }

// // //         .home-hero .banner-btn {
// // //             background-color: #ff914d; border: none;
// // //             font-family: var(--dynamic-heading-font) !important;
// // //             font-weight: 700 !important;
// // //             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
// // //             transition: all 0.3s ease; text-transform: uppercase;
// // //             letter-spacing: 0.8px; color: #ffffff !important;
// // //             padding: 8px 24px !important; /* Added side padding for mobile */
// // //             font-size: 0.8rem !important;
// // //             border-radius: 24px; 
// // //             display: inline-block; /* Keeps button wrapping the text */
// // //             width: fit-content; /* Hugs the text size */
// // //             max-width: 100%; /* Prevents overflow if text is very long */
// // //             margin: 0 auto; /* Centers the button naturally */
// // //         }
// // //         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

// // //         /* Per-banner manual button position / custom colours (set in CMS > Homepage Banner) */
// // //         .home-hero .banner-btn-abs { position: absolute; z-index: 11; transform: translate(-50%, -50%); white-space: nowrap; }
// // //         .home-hero .banner-btn.banner-btn-custom {
// // //             background-color: var(--bb-bg) !important; color: var(--bb-text) !important;
// // //             border: 1px solid var(--bb-border) !important; border-radius: var(--bb-radius) !important;
// // //             box-shadow: none !important; background-image: none !important;
// // //         }
// // //         .home-hero .banner-btn.banner-btn-custom:hover,
// // //         .home-hero .banner-btn.banner-btn-custom:focus-visible { background-color: var(--bb-hover) !important; color: var(--bb-text) !important; }

// // //         .home-hero .banner-btn.banner-btn-sized {
// // //             font-size: var(--bb-fs) !important; padding: var(--bb-py) var(--bb-px) !important;
// // //         }

// // //         .home-hero .embla__nav-btn { display: none; }

// // //         @media (min-width: 768px) {
// // //             .home-hero .desktop-banner { display: block !important; }
// // //             .home-hero .mobile-banner { display: none !important; }

// // //             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
// // //             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
// // //             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
// // //             /* Desktop font size restored */
// // //             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
// // //             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
// // //             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
// // //             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
// // //             .home-hero .embla__dots {
// // //                 bottom: 55px; 
// // //             }

// // //             .home-hero .embla__nav-btn {
// // //                 display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
// // //                 width: 44px; height: 44px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
// // //                 border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
// // //                 align-items: center; justify-content: center; color: white; cursor: pointer;
// // //             }
// // //             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
// // //             .home-hero .embla__nav-btn.prev { left: 20px; }
// // //             .home-hero .embla__nav-btn.next { right: 20px; }
// // //         }

// // //         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
// // //         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
// // //       `}} />

// // //       <div className="embla" ref={emblaRef}>
// // //         <div className="embla__container">
// // //           {activeBanners.map((banner, index) => {
// // //             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
// // //             const isVideo = isVideoSource(mediaSrc);
// // //             const isFirstSlide = index === 0;
// // //             const isActiveSlide = index === selectedIndex;
// // //             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// // // const headingText =
// // //   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

// // //             const customPos = isOn(banner?.button_custom_position);
// // //             const customStyle = isOn(banner?.button_custom_style);
// // //             const posX = isMobile ? pct(banner?.button_pos_x_mobile, pct(banner?.button_pos_x, 50)) : pct(banner?.button_pos_x, 50);
// // //             const posY = isMobile ? pct(banner?.button_pos_y_mobile, pct(banner?.button_pos_y, 80)) : pct(banner?.button_pos_y, 80);
// // //             const hasButton = Boolean(banner?.button_text && banner?.button_link);
// // //             const customSize = isOn(banner?.button_custom_size);
// // //             const sz = (mob, desk, fb, min, max) => {
// // //               const d = Number.isFinite(parseFloat(desk)) ? parseFloat(desk) : fb;
// // //               const m = parseFloat(mob);
// // //               const v = isMobile ? (Number.isFinite(m) ? m : d * 0.65) : d;
// // //               return Math.min(max, Math.max(min, Math.round(v * 10) / 10));
// // //             };
// // //             const sizeVars = customSize ? {
// // //               "--bb-fs": `${sz(banner?.button_font_size_mobile, banner?.button_font_size, 18, 8, 60)}px`,
// // //               "--bb-py": `${sz(banner?.button_pad_y_mobile, banner?.button_pad_y, 14, 0, 80)}px`,
// // //               "--bb-px": `${sz(banner?.button_pad_x_mobile, banner?.button_pad_x, 44, 0, 200)}px`,
// // //             } : {};
// // //             const btnClass = `btn banner-btn${customStyle ? " banner-btn-custom" : ""}${customSize ? " banner-btn-sized" : ""}`;
// // //             const btnVars = (customStyle || customSize) ? { ...sizeVars, ...(customStyle ? {
// // //               "--bb-bg": hexOk(banner?.button_bg, "#0b4d2c"),
// // //               "--bb-text": hexOk(banner?.button_text_color, "#ffffff"),
// // //               "--bb-border": hexOk(banner?.button_border_color, "#0b4d2c"),
// // //               "--bb-hover": hexOk(banner?.button_hover_bg, "#08371f"),
// // //               "--bb-radius": `${Math.min(999, Math.max(0, Number(banner?.button_radius) || 0))}px`,
// // //             } : {}) } : undefined;

// // //             return (
// // //               <div className="embla__slide" key={banner.id || index}>
// // //                 {isVideo ? (
// // //                   <HeroBannerVideo
// // //                     key={`${banner.id || index}-${mediaSrc}`}
// // //                     src={mediaSrc}
// // //                     active={isActiveSlide}
// // //                     // title={banner?.title?.trim() || "High Creation Interior banner"}
// // //                     title={headingText || "High Creation Interior banner"}
// // //                   />
// // //                 ) : (
// // //                   <HeroPicture
// // //                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
// // //                     mobileSrc={banner?.mobile_banner_image}
// // //                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
// // //                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
// // //                     alt={headingText || "High Creation Interior Banner"}
// // // mobileAlt={headingText || "High Creation Interior Mobile Banner"}
// // //                     isFirstSlide={isFirstSlide}
// // //                   />
// // //                 )}

// // //                 <div className="banner-overlay">
// // //                   <div className="banner-content-wrapper">
// // //                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
// // //                     {/* {isFirstSlide ? (
// // //                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
// // //                     ) : (
// // //                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
// // //                     )} */}

// // //                     {headingText ? (
// // //   isFirstSlide ? (
// // //     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
// // //   ) : (
// // //     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
// // //   )
// // // ) : null}
                    
// // //                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
// // //                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
// // //                     {hasButton && !customPos && (
// // //                        <div className="mt-2 w-100">
// // //                          <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// // //                        </div>
// // //                     )}
// // //                   </div>
// // //                 </div>

// // //                 {hasButton && customPos && (
// // //                   <div className="banner-btn-abs" style={{ left: `${posX}%`, top: `${posY}%` }}>
// // //                     <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             );
// // //           })}
// // //         </div>
// // //       </div>

// // //       {isMounted && activeBanners.length > 1 && (
// // //         <div className="embla__dots">
// // //           {activeBanners.map((_, index) => (
// // //             <button key={index} className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} type="button" onClick={() => scrollTo(index)} aria-label={`Go to slide ${index + 1}`} />
// // //           ))}
// // //         </div>
// // //       )}

// // //       {isMounted && bannerData.length > 1 && (
// // //         <>
// // //           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
// // //           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
// // //         </>
// // //       )}
// // //     </section>
// // //   );
// // // }




// // "use client";
// // import React, { useEffect, useState, useCallback } from 'react';
// // import Image, { getImageProps } from 'next/image';
// // import Link from 'next/link';
// // import useEmblaCarousel from 'embla-carousel-react';
// // import Autoplay from 'embla-carousel-autoplay';
// // import api from "@/utils/api";

// // // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // // the browser downloads only the version for its screen. Before, both versions were
// // // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// // const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // const isOn = (v) => v === true || v === "true";
// // const pct = (v, fb) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : fb; };
// // const hexOk = (v, fb) => (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : fb);
// // const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // // Carousel videos load and play directly. Poster images are intentionally not
// // // used here; the About section is the only video area with a poster fallback.
// // function HeroBannerVideo({ src, active, title }) {
// //   const videoRef = React.useRef(null);

// //   useEffect(() => {
// //     const video = videoRef.current;
// //     if (!video) return undefined;

// //     if (!active) {
// //       video.pause();
// //       return undefined;
// //     }

// //     const tryPlay = () => {
// //       const promise = video.play();
// //       if (promise && typeof promise.catch === "function") {
// //         promise.catch(() => {
// //           // Browsers may block autoplay; keep the active video source attached.
// //         });
// //       }
// //     };

// //     if (video.readyState >= 2) {
// //       tryPlay();
// //     } else {
// //       video.addEventListener("canplay", tryPlay, { once: true });
// //     }

// //     return () => {
// //       video.pause();
// //       video.removeEventListener("canplay", tryPlay);
// //     };
// //   }, [active, src]);

// //   return (
// //     <video
// //       ref={videoRef}
// //       className="banner-media"
// //       autoPlay={Boolean(active)}
// //       loop
// //       muted
// //       playsInline
// //       preload={active ? "auto" : "none"}
// //       src={active ? src : undefined}
// //       aria-label={title || undefined}
// //     />
// //   );
// // }

// // function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
// //   const quality = 75;
// //   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
// //   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

// //   if (!mobileImageSrc) {
// //     return (
// //       <Image
// //         src={desktopSrc}
// //         className="banner-media"
// //         alt={alt}
// //           width={1920}
// //         height={800}
// //         style={FILL_STYLE}
// //         priority={isFirstSlide}
// //         fetchPriority={isFirstSlide ? "high" : "auto"}
// //         quality={quality}
// //         sizes="100vw"
// //       />
// //     );
// //   }

// //     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
// //   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
// //   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

// //   return (
// //     <picture>
// //       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
// //       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
// //       <img
// //         {...mobile}
// //         alt={mobile.alt || alt || ""}
// //         className="banner-media"
// //         loading={isFirstSlide ? "eager" : "lazy"}
// //         fetchPriority={isFirstSlide ? "high" : "auto"}
// //         decoding="async"
// //       />
// //     </picture>
// //   );
// // }

// // export default function HeroCarousel({ bannerData, carouselSpeed = null }) {
// //   const [showRest, setShowRest] = useState(false);
// //   const [isMounted, setIsMounted] = useState(false);
// //   const [selectedIndex, setSelectedIndex] = useState(0);
// //   // carouselSpeed (seconds) comes from the server; 7s is the old default.
// //   const [speed, setSpeed] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
// //     const [isMobile, setIsMobile] = useState(false);
// //   const [deviceType, setDeviceType] = useState("desktop");

// //   useEffect(() => {
// //     if (carouselSpeed) return; // already provided by the server
// //     api.get("/site-settings")
// //       .then((res) => {
// //         if (res.data?.carousel_speed) {
// //           setSpeed(res.data.carousel_speed * 1000);
// //         }
// //       })
// //       .catch((err) => console.error("Failed to load carousel speed", err));
// //  }, [carouselSpeed]);

// //   const [emblaRef, emblaApi] = useEmblaCarousel(
// //     { loop: true, duration: 100 }, 
// //     [Autoplay({ delay: speed, stopOnInteraction: false })]
// //   );

// //   useEffect(() => {
// //     if (emblaApi && emblaApi.plugins().autoplay) {
// //       emblaApi.plugins().autoplay.options.delay = speed;
// //       emblaApi.plugins().autoplay.reset();
// //     }
// //   }, [speed, emblaApi]);

// //   const onSelect = useCallback((emblaApi) => {
// //     setSelectedIndex(emblaApi.selectedScrollSnap());
// //   }, []);

// //   useEffect(() => {
// //     setIsMounted(true);
// //     if (window.innerWidth >= 768) {
// //       const timer = setTimeout(() => setShowRest(true), 2500);
// //       return () => clearTimeout(timer);
// //     } else {
// //       setShowRest(true);
// //     }
// //   }, []);

// //     useEffect(() => {
// //     const mobileQuery = window.matchMedia("(max-width: 767px)");
// //     const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 991px)");
// //     const update = () => {
// //       setIsMobile(mobileQuery.matches);
// //       setDeviceType(mobileQuery.matches ? "mobile" : tabletQuery.matches ? "tablet" : "desktop");
// //     };
// //     update();
// //     mobileQuery.addEventListener("change", update);
// //     tabletQuery.addEventListener("change", update);
// //     return () => {
// //       mobileQuery.removeEventListener("change", update);
// //       tabletQuery.removeEventListener("change", update);
// //     };
// //   }, []);

// //   useEffect(() => {
// //     if (!emblaApi) return;
// //     onSelect(emblaApi);
// //     emblaApi.on('select', onSelect);
// //     emblaApi.on('reInit', onSelect);
// //   }, [emblaApi, onSelect]);

// //   const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);
// //   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
// //   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

// //   const deviceBanners = (Array.isArray(bannerData) ? bannerData : [])
// //     .filter(Boolean)
// //     .filter((banner) => banner?.[`show_${deviceType}`] !== false && banner?.[`show_${deviceType}`] !== "false");
// //   // Keep the current first-visible-slide loading behaviour, but skip slides hidden on this device.
// //   const activeBanners = showRest ? deviceBanners : deviceBanners.slice(0, 1);

// //   if (!bannerData || bannerData.length === 0 || activeBanners.length === 0) return null;

// //   return (
// //     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
// //       <style dangerouslySetInnerHTML={{ __html: `

// //                 .home-hero .embla { 
// //             overflow: hidden; 
// //             width: 100%; 
// //             aspect-ratio: 774/1016; 
// //         }
        
// //         @media (min-width: 768px) { 
// //             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
// //         }
        
// //         .home-hero .embla__container { display: flex; height: 100%; }
// //         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
// //         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
// //         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
// //         /* Mobile vs Desktop image toggle classes */
// //         .home-hero .desktop-banner { display: none !important; }
// //         .home-hero .mobile-banner { display: block !important; }

// //         .home-hero .banner-overlay { 
// //             position: absolute; 
// //             z-index: 10; 
// //             inset: 0; 
// //             display: flex; 
// //             flex-direction: column; 
// //             justify-content: flex-end; 
// //             align-items: center;      
// //             padding-bottom: 7rem;      
// //             pointer-events: none;
// //             background: transparent;
// //             text-align: center;
// //         }
        
// //         .home-hero .banner-overlay * { pointer-events: auto; }
// //         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

// //         .home-hero .embla__dots {
// //             position: absolute;
// //             bottom: 45px;
// //             left: 0;
// //             right: 0;
// //             display: flex;
// //             justify-content: center;
// //             align-items: center;
// //             gap: 12px;
// //             z-index: 20;
// //         }
// //         .home-hero .embla__dot {
// //             width: 10px; height: 10px; border-radius: 50%;
// //             background-color: rgba(255, 255, 255, 0.4);
// //             border: none; cursor: pointer; padding: 0;
// //             transition: all 0.3s ease;
// //         }
// //         .home-hero .embla__dot:hover { background-color: rgba(255, 255, 255, 0.8); }
// //         .home-hero .embla__dot--selected {
// //             background-color: #ff914d; transform: scale(1.4);
// //             box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// //         }
// //         /* MOB-02: each dot is a 44x44 tap area on phones / tablets; the visible 10px dot is drawn by ::after */
// //         @media (max-width: 991.98px) {
// //             .home-hero .embla__dots { bottom: 28px; gap: 0; }
// //             .home-hero .embla__dot {
// //                 position: relative; width: 44px; height: 44px;
// //                 background: transparent !important; box-shadow: none !important; transform: none !important;
// //             }
// //             .home-hero .embla__dot::after {
// //                 content: ""; position: absolute; top: 50%; left: 50%;
// //                 width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;
// //                 background-color: rgba(255, 255, 255, 0.4); transition: all 0.3s ease;
// //             }
// //             .home-hero .embla__dot--selected::after {
// //                 background-color: #ff914d; transform: scale(1.4);
// //                 box-shadow: 0 0 8px rgba(255, 145, 77, 0.8);
// //             }
// //         }

// //         .home-hero .banner-top-slogan { 
// //             font-family: var(--dynamic-paragraph-font) !important;
// //             font-size: 0.8rem; 
// //             font-weight: 300 !important;
// //             letter-spacing: 2px; 
// //             margin-bottom: 0.5rem !important; 
// //             text-transform: uppercase;
// //             color: #ff914d !important; 
// //         }
        
// //         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
// //         .home-hero .home_banner_heading { 
// //             font-family: var(--dynamic-heading-font) !important; 
// //             font-size: 1.5rem; 
// //             font-weight: 800 !important;
// //             line-height: 1.2; 
// //             margin-bottom: 0.5rem !important; 
// //             color: #ffffff !important; 
// //         }
        
// //         .home-hero .font_stylish_home { 
// //             font-family: var(--dynamic-heading-font) !important; 
// //             font-size: 1.1rem; 
// //             font-weight: 300 !important;
// //             text-transform: uppercase;
// //             letter-spacing: 1px;
// //             color: #ffffff !important; 
// //             margin-bottom: 0.5rem !important; 
// //             line-height: 1.2;
// //         }
        
// //         .home-hero .banner-desc { 
// //             font-family: var(--dynamic-paragraph-font) !important;
// //             font-size: 0.9rem; 
// //             font-weight: 300 !important;
// //             line-height: 1.4; 
// //             margin-bottom: 1.5rem !important; 
// //             color: rgba(255, 255, 255, 0.9) !important; 
// //             display: -webkit-box;
// //             -webkit-line-clamp: 2;
// //             -webkit-box-orient: vertical;
// //             overflow: hidden;
// //         }

// //         .home-hero .banner-btn {
// //             background-color: #ff914d; border: none;
// //             font-family: var(--dynamic-heading-font) !important;
// //             font-weight: 700 !important;
// //             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
// //             transition: all 0.3s ease; text-transform: uppercase;
// //             letter-spacing: 0.8px; color: #ffffff !important;
// //             padding: 8px 24px !important; /* Added side padding for mobile */
// //             font-size: 0.8rem !important;
// //             border-radius: 24px; 
// //             display: inline-block; /* Keeps button wrapping the text */
// //             width: fit-content; /* Hugs the text size */
// //             max-width: 100%; /* Prevents overflow if text is very long */
// //             margin: 0 auto; /* Centers the button naturally */
// //         }
// //         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

// //         /* Per-banner manual button position / custom colours (set in CMS > Homepage Banner) */
// //         .home-hero .banner-btn-abs { position: absolute; z-index: 11; transform: translate(-50%, -50%); white-space: nowrap; }
// //         .home-hero .banner-btn.banner-btn-custom {
// //             background-color: var(--bb-bg) !important; color: var(--bb-text) !important;
// //             border: 1px solid var(--bb-border) !important; border-radius: var(--bb-radius) !important;
// //             box-shadow: none !important; background-image: none !important;
// //         }
// //         .home-hero .banner-btn.banner-btn-custom:hover,
// //         .home-hero .banner-btn.banner-btn-custom:focus-visible { background-color: var(--bb-hover) !important; color: var(--bb-text) !important; }

// //         .home-hero .banner-btn.banner-btn-sized {
// //             font-size: var(--bb-fs) !important; padding: var(--bb-py) var(--bb-px) !important;
// //         }

// //         .home-hero .embla__nav-btn { display: none; }

// //         @media (min-width: 768px) {
// //             .home-hero .desktop-banner { display: block !important; }
// //             .home-hero .mobile-banner { display: none !important; }

// //             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
// //             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
// //             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
// //             /* Desktop font size restored */
// //             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
// //             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
// //             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
// //             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
// //             .home-hero .embla__dots {
// //                 bottom: 55px; 
// //             }

// //             .home-hero .embla__nav-btn {
// //                 display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
// //                 width: 44px; height: 44px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
// //                 border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
// //                 align-items: center; justify-content: center; color: white; cursor: pointer;
// //             }
// //             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
// //             .home-hero .embla__nav-btn.prev { left: 20px; }
// //             .home-hero .embla__nav-btn.next { right: 20px; }
// //         }

// //         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
// //         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
// //       `}} />

// //       <div className="embla" ref={emblaRef}>
// //         <div className="embla__container">
// //           {activeBanners.map((banner, index) => {
// //             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
// //             const isVideo = isVideoSource(mediaSrc);
// //             const isFirstSlide = index === 0;
// //             const isActiveSlide = index === selectedIndex;
// //             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// // const headingText =
// //   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

// //             const customPos = isOn(banner?.button_custom_position);
// //             const customStyle = isOn(banner?.button_custom_style);
// //             const posX = isMobile ? pct(banner?.button_pos_x_mobile, pct(banner?.button_pos_x, 50)) : pct(banner?.button_pos_x, 50);
// //             const posY = isMobile ? pct(banner?.button_pos_y_mobile, pct(banner?.button_pos_y, 80)) : pct(banner?.button_pos_y, 80);
// //             const hasButton = Boolean(banner?.button_text && banner?.button_link);
// //             const customSize = isOn(banner?.button_custom_size);
// //             const sz = (mob, desk, fb, min, max) => {
// //               const d = Number.isFinite(parseFloat(desk)) ? parseFloat(desk) : fb;
// //               const m = parseFloat(mob);
// //               const v = isMobile ? (Number.isFinite(m) ? m : d * 0.65) : d;
// //               return Math.min(max, Math.max(min, Math.round(v * 10) / 10));
// //             };
// //             const sizeVars = customSize ? {
// //               "--bb-fs": `${sz(banner?.button_font_size_mobile, banner?.button_font_size, 18, 8, 60)}px`,
// //               "--bb-py": `${sz(banner?.button_pad_y_mobile, banner?.button_pad_y, 14, 0, 80)}px`,
// //               "--bb-px": `${sz(banner?.button_pad_x_mobile, banner?.button_pad_x, 44, 0, 200)}px`,
// //             } : {};
// //             const btnClass = `btn banner-btn${customStyle ? " banner-btn-custom" : ""}${customSize ? " banner-btn-sized" : ""}`;
// //             const btnVars = (customStyle || customSize) ? { ...sizeVars, ...(customStyle ? {
// //               "--bb-bg": hexOk(banner?.button_bg, "#0b4d2c"),
// //               "--bb-text": hexOk(banner?.button_text_color, "#ffffff"),
// //               "--bb-border": hexOk(banner?.button_border_color, "#0b4d2c"),
// //               "--bb-hover": hexOk(banner?.button_hover_bg, "#08371f"),
// //               "--bb-radius": `${Math.min(999, Math.max(0, Number(banner?.button_radius) || 0))}px`,
// //             } : {}) } : undefined;

// //             return (
// //               <div className="embla__slide" key={banner.id || index}>
// //                 {isVideo ? (
// //                   <HeroBannerVideo
// //                     key={`${banner.id || index}-${mediaSrc}`}
// //                     src={mediaSrc}
// //                     active={isActiveSlide}
// //                     // title={banner?.title?.trim() || "High Creation Interior banner"}
// //                     title={headingText || "High Creation Interior banner"}
// //                   />
// //                 ) : (
// //                   <HeroPicture
// //                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
// //                     mobileSrc={banner?.mobile_banner_image}
// //                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
// //                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
// //                     alt={headingText || "High Creation Interior Banner"}
// // mobileAlt={headingText || "High Creation Interior Mobile Banner"}
// //                     isFirstSlide={isFirstSlide}
// //                   />
// //                 )}

// //                 <div className="banner-overlay">
// //                   <div className="banner-content-wrapper">
// //                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
// //                     {/* {isFirstSlide ? (
// //                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
// //                     ) : (
// //                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
// //                     )} */}

// //                     {headingText ? (
// //   isFirstSlide ? (
// //     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
// //   ) : (
// //     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
// //   )
// // ) : null}
                    
// //                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
// //                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
// //                     {hasButton && !customPos && (
// //                        <div className="mt-2 w-100">
// //                          <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// //                        </div>
// //                     )}
// //                   </div>
// //                 </div>

// //                 {hasButton && customPos && (
// //                   <div className="banner-btn-abs" style={{ left: `${posX}%`, top: `${posY}%` }}>
// //                     <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
// //                   </div>
// //                 )}
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </div>

// //       {isMounted && activeBanners.length > 1 && (
// //         <div className="embla__dots">
// //           {activeBanners.map((_, index) => (
// //             <button key={index} className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} type="button" onClick={() => scrollTo(index)} aria-label={`Go to slide ${index + 1}`} />
// //           ))}
// //         </div>
// //       )}

// //       {isMounted && bannerData.length > 1 && (
// //         <>
// //           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
// //           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
// //         </>
// //       )}
// //     </section>
// //   );
// // }




// "use client";
// import React, { useEffect, useState, useCallback, useRef } from 'react';
// import Image, { getImageProps } from 'next/image';
// import Link from 'next/link';
// import useEmblaCarousel from 'embla-carousel-react';
// import api from "@/utils/api";

// // Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// // the browser downloads only the version for its screen. Before, both versions were
// // rendered with `priority`, which preloaded and downloaded BOTH on every device.
// const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// // Slide animation length. Embla: higher = slower. 100 took ~4s to slide; 30 is about 1s.
// const SLIDE_DURATION = 30;
// const isOn = (v) => v === true || v === "true";
// const pct = (v, fb) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : fb; };
// const hexOk = (v, fb) => (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : fb);
// const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// // Carousel videos load and play directly. Poster images are intentionally not
// // used here; the About section is the only video area with a poster fallback.
// // function HeroBannerVideo({ src, active, title }) {
// //   const videoRef = React.useRef(null);

// //   useEffect(() => {
// //     const video = videoRef.current;
// //     if (!video) return undefined;

// //     if (!active) {
// //       video.pause();
// //       return undefined;
// //     }

// //     const tryPlay = () => {
// //       const promise = video.play();
// //       if (promise && typeof promise.catch === "function") {
// //         promise.catch(() => {
// //           // Browsers may block autoplay; keep the active video source attached.
// //         });
// //       }
// //     };

// //     if (video.readyState >= 2) {
// //       tryPlay();
// //     } else {
// //       video.addEventListener("canplay", tryPlay, { once: true });
// //     }

// //     return () => {
// //       video.pause();
// //       video.removeEventListener("canplay", tryPlay);
// //     };
// //   }, [active, src]);

// //   return (
// //     <video
// //       ref={videoRef}
// //       className="banner-media"
// //       autoPlay={Boolean(active)}
// //       loop
// //       muted
// //       playsInline
// //       preload={active ? "auto" : "none"}
// //       src={active ? src : undefined}
// //       aria-label={title || undefined}
// //     />
// //   );
// // }


// function HeroBannerVideo({ src, active, title }) {
//   const videoRef = React.useRef(null);

//   useEffect(() => {
//     const v = videoRef.current;
//     // Slide is leaving: just freeze on the current frame. Never reset to 0 here.
//     if (v && !active) v.pause();
//   }, [active, src]);

//   // Manual loop: restart only if the Site Settings timer still has time left,
//   // otherwise stay on the last frame until the slide moves.
//   const handleEnded = () => {
//   const v = videoRef.current;
//   if (!v) return;
//   const left = Number(v.dataset.deadline) - Date.now();
//   const full = (v.duration || 0) * 1000;
//   // Replay only if a FULL replay still fits before the slide moves.
//   // Otherwise stay on the last frame ("SOON") until the slide leaves.
//   if (!Number.isFinite(left) || left >= full - 400) {
//     v.currentTime = 0;
//     const p = v.play();
//     if (p && typeof p.catch === "function") p.catch(() => {});
//   }
// };

//   return (
//     <video
//       ref={videoRef}
//       className="banner-media"
//       onEnded={handleEnded}
//       muted
//       playsInline
//       preload={active ? "auto" : "none"}
//       src={active ? src : undefined}
//       aria-label={title || undefined}
//     />
//   );
// }

// function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
//   const quality = 75;
//   // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
//   const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

//   if (!mobileImageSrc) {
//     return (
//       <Image
//         src={desktopSrc}
//         className="banner-media"
//         alt={alt}
//           width={1920}
//         height={800}
//         style={FILL_STYLE}
//         priority={isFirstSlide}
//         fetchPriority={isFirstSlide ? "high" : "auto"}
//         quality={quality}
//         sizes="100vw"
//       />
//     );
//   }

//     const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
//   const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
//   const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

//   return (
//     <picture>
//       {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
//       <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
//       <img
//         {...mobile}
//         alt={mobile.alt || alt || ""}
//         className="banner-media"
//         loading={isFirstSlide ? "eager" : "lazy"}
//         fetchPriority={isFirstSlide ? "high" : "auto"}
//         decoding="async"
//       />
//     </picture>
//   );
// }

// export default function HeroCarousel({ bannerData, carouselSpeed = null, carouselSpeedMobile = null }) {
//   const [showRest, setShowRest] = useState(false);
//   const [isMounted, setIsMounted] = useState(false);
//   const [selectedIndex, setSelectedIndex] = useState(0);
//   // Speeds (seconds) come from the server; desktop falls back to 7s.
//   // Mobile speed is optional: when it is empty the desktop speed is used on phones too.
//   const [speedDesktop, setSpeedDesktop] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
//   const [speedMobile, setSpeedMobile] = useState(carouselSpeedMobile ? Number(carouselSpeedMobile) * 1000 : null);
//   const [isMobile, setIsMobile] = useState(false);
//   const [deviceType, setDeviceType] = useState("desktop");

//   useEffect(() => {
//     if (carouselSpeed) return; // already provided by the server
//     api.get("/site-settings")
//       .then((res) => {
//         if (res.data?.carousel_speed) setSpeedDesktop(res.data.carousel_speed * 1000);
//         if (res.data?.carousel_speed_mobile) setSpeedMobile(res.data.carousel_speed_mobile * 1000);
//       })
//       .catch((err) => console.error("Failed to load carousel speed", err));
//   }, [carouselSpeed]);

//   // Delay that applies to the current screen (phones < 768px use the mobile speed).
//   const slideDelay = isMobile && speedMobile ? speedMobile : speedDesktop;

//   // No Autoplay plugin any more: we run our own timer (see the effect below) so the
//   // counting only starts once a banner is fully on the screen.
//   const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: SLIDE_DURATION });

//   const timerRef = useRef(null);

//   useEffect(() => {
//     if (!emblaApi) return undefined;

//     let cancelled = false;
//     let waitingForRest = false; // true while a slide is moving and we wait for it to be fully on screen
//     let stopWaiting = null;     // cancels "wait for the banner image to load"

//     const clearAll = () => {
//       clearTimeout(timerRef.current);
//       timerRef.current = null;
//       if (stopWaiting) { stopWaiting(); stopWaiting = null; }
//     };

//     // "Fully on screen" = the slide is within 1px of its final position. We do NOT use Embla's
//     // own 'settle' event: it only fires after a long, invisible sub-pixel tail (seconds when the
//     // slide animation is slow), which made every banner stay far longer than the set time.
//     const isAtRest = () => {
//       try {
//         const engine = emblaApi.internalEngine();
//         return Math.abs(engine.location.get() - engine.target.get()) <= 1;
//       } catch (e) {
//         return true;
//       }
//     };

//     // Start the countdown for the banner that is on the screen right now.
//     // const startCounting = () => {
//     //   clearAll();
//     //   if (cancelled || document.hidden) return;

//     //   const begin = () => {
//     //     stopWaiting = null;
//     //     timerRef.current = setTimeout(() => {
//     //       timerRef.current = null;
//     //       if (emblaApi.slideNodes().length > 1) emblaApi.scrollNext();
//     //       else startCounting(); // only one banner loaded so far: keep counting, do not move
//     //     }, slideDelay);
//     //   };

//     //   // If this banner's image is still downloading, wait for it (max 3s) before counting.
//     //   const slide = emblaApi.slideNodes()[emblaApi.selectedScrollSnap()];
//     //   const img = slide ? slide.querySelector("img.banner-media") : null;
//     //   if (img && !img.complete) {
//     //     const done = () => { stopWaiting && stopWaiting(); begin(); };
//     //     const guard = setTimeout(done, 3000);
//     //     img.addEventListener("load", done, { once: true });
//     //     img.addEventListener("error", done, { once: true });
//     //     stopWaiting = () => {
//     //       clearTimeout(guard);
//     //       img.removeEventListener("load", done);
//     //       img.removeEventListener("error", done);
//     //     };
//     //     return;
//     //   }
//     //   begin();
//     // };


//     const startCounting = () => {
//   clearAll();
//   if (cancelled || document.hidden) return;

//   const slide = emblaApi.slideNodes()[emblaApi.selectedScrollSnap()];
//   const img = slide ? slide.querySelector("img.banner-media") : null;
//   const vid = slide ? slide.querySelector("video.banner-media") : null;

//   const begin = () => {
//     stopWaiting = null;
//     if (vid) {
//       // Video starts from 0 exactly when the Site Settings countdown starts
//       if (emblaApi.slideNodes().length > 1) { try { vid.currentTime = 0; } catch (e) {} }
//       const p = vid.play();
//       if (vid) {
//   if (emblaApi.slideNodes().length > 1) { try { vid.currentTime = 0; } catch (e) {} }
//   vid.dataset.deadline = String(Date.now() + slideDelay);   // <-- add this line
//   const p = vid.play();
//   if (p && typeof p.catch === "function") p.catch(() => {});
// }
//       if (p && typeof p.catch === "function") p.catch(() => {});
//     }
//     timerRef.current = setTimeout(() => {
//       timerRef.current = null;
//       if (emblaApi.slideNodes().length > 1) emblaApi.scrollNext();
//       else startCounting();
//     }, slideDelay);
//   };

//   // Wait (max 3s) until the banner image / video is ready, then count
//   const target =
//     vid && vid.readyState < 3 ? { el: vid, ok: "canplay" } :
//     img && !img.complete ? { el: img, ok: "load" } : null;

//   if (target) {
//     const done = () => { stopWaiting && stopWaiting(); begin(); };
//     const guard = setTimeout(done, 3000);
//     target.el.addEventListener(target.ok, done, { once: true });
//     target.el.addEventListener("error", done, { once: true });
//     stopWaiting = () => {
//       clearTimeout(guard);
//       target.el.removeEventListener(target.ok, done);
//       target.el.removeEventListener("error", done);
//     };
//     return;
//   }
//   begin();
// };

//     const onSlideChangeStart = () => { clearAll(); waitingForRest = true; };  // slide starts moving
//     const onScroll = () => {                                                   // runs every animation frame
//       if (waitingForRest && isAtRest()) { waitingForRest = false; startCounting(); }
//     };
//     const onSettle = () => { if (waitingForRest) { waitingForRest = false; startCounting(); } }; // safety net
//     const onReInit = () => { if (!timerRef.current && !stopWaiting && !waitingForRest && isAtRest()) startCounting(); };
//     const onVisibility = () => { if (!document.hidden && !timerRef.current && !stopWaiting && !waitingForRest) startCounting(); };

//     emblaApi.on("select", onSlideChangeStart);
//     emblaApi.on("scroll", onScroll);
//     emblaApi.on("settle", onSettle);
//     emblaApi.on("reInit", onReInit);
//     document.addEventListener("visibilitychange", onVisibility);

//     if (isAtRest()) startCounting(); // first banner: count from the moment it is on screen
//     else waitingForRest = true;

//     return () => {
//       cancelled = true;
//       clearAll();
//       emblaApi.off("select", onSlideChangeStart);
//       emblaApi.off("scroll", onScroll);
//       emblaApi.off("settle", onSettle);
//       emblaApi.off("reInit", onReInit);
//       document.removeEventListener("visibilitychange", onVisibility);
//     };
//   }, [emblaApi, slideDelay]);

//   const onSelect = useCallback((emblaApi) => {
//     setSelectedIndex(emblaApi.selectedScrollSnap());
//   }, []);

//   useEffect(() => {
//     setIsMounted(true);
//     if (window.innerWidth >= 768) {
//       const timer = setTimeout(() => setShowRest(true), 2500);
//       return () => clearTimeout(timer);
//     } else {
//       setShowRest(true);
//     }
//   }, []);

//     useEffect(() => {
//     const mobileQuery = window.matchMedia("(max-width: 767px)");
//     const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 991px)");
//     const update = () => {
//       setIsMobile(mobileQuery.matches);
//       setDeviceType(mobileQuery.matches ? "mobile" : tabletQuery.matches ? "tablet" : "desktop");
//     };
//     update();
//     mobileQuery.addEventListener("change", update);
//     tabletQuery.addEventListener("change", update);
//     return () => {
//       mobileQuery.removeEventListener("change", update);
//       tabletQuery.removeEventListener("change", update);
//     };
//   }, []);

//   useEffect(() => {
//     if (!emblaApi) return;
//     onSelect(emblaApi);
//     emblaApi.on('select', onSelect);
//     emblaApi.on('reInit', onSelect);
//   }, [emblaApi, onSelect]);

//   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
//   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

//   const deviceBanners = (Array.isArray(bannerData) ? bannerData : [])
//     .filter(Boolean)
//     .filter((banner) => banner?.[`show_${deviceType}`] !== false && banner?.[`show_${deviceType}`] !== "false");
//   // Keep the current first-visible-slide loading behaviour, but skip slides hidden on this device.
//   const activeBanners = showRest ? deviceBanners : deviceBanners.slice(0, 1);

//   if (!bannerData || bannerData.length === 0 || activeBanners.length === 0) return null;

//   return (
//     <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
//       <style dangerouslySetInnerHTML={{ __html: `

//                 .home-hero .embla { 
//             overflow: hidden; 
//             width: 100%; 
//             aspect-ratio: 774/1016; 
//         }
        
//         @media (min-width: 768px) { 
//             .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
//         }
        
//         .home-hero .embla__container { display: flex; height: 100%; }
//         .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
//         .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
//         .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
//         /* Mobile vs Desktop image toggle classes */
//         .home-hero .desktop-banner { display: none !important; }
//         .home-hero .mobile-banner { display: block !important; }

//         .home-hero .banner-overlay { 
//             position: absolute; 
//             z-index: 10; 
//             inset: 0; 
//             display: flex; 
//             flex-direction: column; 
//             justify-content: flex-end; 
//             align-items: center;      
//             padding-bottom: 7rem;      
//             pointer-events: none;
//             background: transparent;
//             text-align: center;
//         }
        
//         .home-hero .banner-overlay * { pointer-events: auto; }
//         .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

//         .home-hero .banner-top-slogan { 
//             font-family: var(--dynamic-paragraph-font) !important;
//             font-size: 0.8rem; 
//             font-weight: 300 !important;
//             letter-spacing: 2px; 
//             margin-bottom: 0.5rem !important; 
//             text-transform: uppercase;
//             color: #ff914d !important; 
//         }
        
//         /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
//         .home-hero .home_banner_heading { 
//             font-family: var(--dynamic-heading-font) !important; 
//             font-size: 1.5rem; 
//             font-weight: 800 !important;
//             line-height: 1.2; 
//             margin-bottom: 0.5rem !important; 
//             color: #ffffff !important; 
//         }
        
//         .home-hero .font_stylish_home { 
//             font-family: var(--dynamic-heading-font) !important; 
//             font-size: 1.1rem; 
//             font-weight: 300 !important;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//             color: #ffffff !important; 
//             margin-bottom: 0.5rem !important; 
//             line-height: 1.2;
//         }
        
//         .home-hero .banner-desc { 
//             font-family: var(--dynamic-paragraph-font) !important;
//             font-size: 0.9rem; 
//             font-weight: 300 !important;
//             line-height: 1.4; 
//             margin-bottom: 1.5rem !important; 
//             color: rgba(255, 255, 255, 0.9) !important; 
//             display: -webkit-box;
//             -webkit-line-clamp: 2;
//             -webkit-box-orient: vertical;
//             overflow: hidden;
//         }

//         .home-hero .banner-btn {
//             background-color: #ff914d; border: none;
//             font-family: var(--dynamic-heading-font) !important;
//             font-weight: 700 !important;
//             box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
//             transition: all 0.3s ease; text-transform: uppercase;
//             letter-spacing: 0.8px; color: #ffffff !important;
//             padding: 8px 24px !important; /* Added side padding for mobile */
//             font-size: 0.8rem !important;
//             border-radius: 24px; 
//             display: inline-block; /* Keeps button wrapping the text */
//             width: fit-content; /* Hugs the text size */
//             max-width: 100%; /* Prevents overflow if text is very long */
//             margin: 0 auto; /* Centers the button naturally */
//         }
//         .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

//         /* Per-banner manual button position / custom colours (set in CMS > Homepage Banner) */
//         .home-hero .banner-btn-abs { position: absolute; z-index: 11; transform: translate(-50%, -50%); white-space: nowrap; }
//         .home-hero .banner-btn.banner-btn-custom {
//             background-color: var(--bb-bg) !important; color: var(--bb-text) !important;
//             border: 1px solid var(--bb-border) !important; border-radius: var(--bb-radius) !important;
//             box-shadow: none !important; background-image: none !important;
//         }
//         .home-hero .banner-btn.banner-btn-custom:hover,
//         .home-hero .banner-btn.banner-btn-custom:focus-visible { background-color: var(--bb-hover) !important; color: var(--bb-text) !important; }

//         .home-hero .banner-btn.banner-btn-sized {
//             font-size: var(--bb-fs) !important; padding: var(--bb-py) var(--bb-px) !important;
//         }

//         /* Arrows - shown on mobile AND desktop (dots are removed) */
//         .home-hero .embla__nav-btn {
//             display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
//             width: 44px; height: 44px; padding: 0; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
//             border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
//             align-items: center; justify-content: center; color: white; cursor: pointer;
//         }
//         .home-hero .embla__nav-btn.prev { left: 10px; }
//         .home-hero .embla__nav-btn.next { right: 10px; }
//         @media (hover: hover) {
//             .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
//         }

//         @media (min-width: 768px) {
//             .home-hero .desktop-banner { display: block !important; }
//             .home-hero .mobile-banner { display: none !important; }

//             .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
//             .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
//             .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
//             /* Desktop font size restored */
//             .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
//             .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
//             .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
//             .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
//             .home-hero .embla__nav-btn.prev { left: 20px; }
//             .home-hero .embla__nav-btn.next { right: 20px; }
//         }

//         @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
//         .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
//       `}} />

//       <div className="embla" ref={emblaRef}>
//         <div className="embla__container">
//           {activeBanners.map((banner, index) => {
//             const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
//             const isVideo = isVideoSource(mediaSrc);
//             const isFirstSlide = index === 0;
//             const isActiveSlide = index === selectedIndex;
//             const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
// const headingText =
//   typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

//             const customPos = isOn(banner?.button_custom_position);
//             const customStyle = isOn(banner?.button_custom_style);
//             const posX = isMobile ? pct(banner?.button_pos_x_mobile, pct(banner?.button_pos_x, 50)) : pct(banner?.button_pos_x, 50);
//             const posY = isMobile ? pct(banner?.button_pos_y_mobile, pct(banner?.button_pos_y, 80)) : pct(banner?.button_pos_y, 80);
//             const hasButton = Boolean(banner?.button_text && banner?.button_link);
//             const customSize = isOn(banner?.button_custom_size);
//             const sz = (mob, desk, fb, min, max) => {
//               const d = Number.isFinite(parseFloat(desk)) ? parseFloat(desk) : fb;
//               const m = parseFloat(mob);
//               const v = isMobile ? (Number.isFinite(m) ? m : d * 0.65) : d;
//               return Math.min(max, Math.max(min, Math.round(v * 10) / 10));
//             };
//             const sizeVars = customSize ? {
//               "--bb-fs": `${sz(banner?.button_font_size_mobile, banner?.button_font_size, 18, 8, 60)}px`,
//               "--bb-py": `${sz(banner?.button_pad_y_mobile, banner?.button_pad_y, 14, 0, 80)}px`,
//               "--bb-px": `${sz(banner?.button_pad_x_mobile, banner?.button_pad_x, 44, 0, 200)}px`,
//             } : {};
//             const btnClass = `btn banner-btn${customStyle ? " banner-btn-custom" : ""}${customSize ? " banner-btn-sized" : ""}`;
//             const btnVars = (customStyle || customSize) ? { ...sizeVars, ...(customStyle ? {
//               "--bb-bg": hexOk(banner?.button_bg, "#0b4d2c"),
//               "--bb-text": hexOk(banner?.button_text_color, "#ffffff"),
//               "--bb-border": hexOk(banner?.button_border_color, "#0b4d2c"),
//               "--bb-hover": hexOk(banner?.button_hover_bg, "#08371f"),
//               "--bb-radius": `${Math.min(999, Math.max(0, Number(banner?.button_radius) || 0))}px`,
//             } : {}) } : undefined;

//             return (
//               <div className="embla__slide" key={banner.id || index}>
//                 {isVideo ? (
//                   // <HeroBannerVideo
//                   //   key={`${banner.id || index}-${mediaSrc}`}
//                   //   src={mediaSrc}
//                   //   active={isActiveSlide}
//                   //   // title={banner?.title?.trim() || "High Creation Interior banner"}
//                   //   title={headingText || "High Creation Interior banner"}
//                   // />

//                   <HeroBannerVideo
//   key={`${banner.id || index}-${mediaSrc}`}
//   src={mediaSrc}
//   active={isActiveSlide}
//   title={headingText || "High Creation Interior banner"}
// />
//                 ) : (
//                   <HeroPicture
//                     desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
//                     mobileSrc={banner?.mobile_banner_image}
//                     // alt={banner?.title?.trim() || "High Creation Interior Banner"}
//                     // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
//                     alt={headingText || "High Creation Interior Banner"}
// mobileAlt={headingText || "High Creation Interior Mobile Banner"}
//                     isFirstSlide={isFirstSlide}
//                   />
//                 )}

//                 <div className="banner-overlay">
//                   <div className="banner-content-wrapper">
//                     {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
//                     {/* {isFirstSlide ? (
//                       <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
//                     ) : (
//                       <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
//                     )} */}

//                     {headingText ? (
//   isFirstSlide ? (
//     <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
//   ) : (
//     <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
//   )
// ) : null}
                    
//                     {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
//                     {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
//                     {hasButton && !customPos && (
//                        <div className="mt-2 w-100">
//                          <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
//                        </div>
//                     )}
//                   </div>
//                 </div>

//                 {hasButton && customPos && (
//                   <div className="banner-btn-abs" style={{ left: `${posX}%`, top: `${posY}%` }}>
//                     <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {isMounted && activeBanners.length > 1 && (
//         <>
//           <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
//           <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
//         </>
//       )}
//     </section>
//   );
// }




"use client";
import { SeoImg } from "@/app/components/SeoImg";
import React, { useEffect, useState, useCallback, useRef } from 'react';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import api from "@/utils/api";

// Renders ONE banner image. When a separate mobile image exists we use a <picture>, so
// the browser downloads only the version for its screen. Before, both versions were
// rendered with `priority`, which preloaded and downloaded BOTH on every device.
const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" };
// Slide animation length. Embla: higher = slower. 100 took ~4s to slide; 30 is about 1s.
const SLIDE_DURATION = 30;
const isOn = (v) => v === true || v === "true";
const pct = (v, fb) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : fb; };
const hexOk = (v, fb) => (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : fb);
const isVideoSource = (value) => /\.(?:mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(String(value || ""));

// Carousel videos load and play directly. Poster images are intentionally not
// used here; the About section is the only video area with a poster fallback.
// function HeroBannerVideo({ src, active, title }) {
//   const videoRef = React.useRef(null);

//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video) return undefined;

//     if (!active) {
//       video.pause();
//       return undefined;
//     }

//     const tryPlay = () => {
//       const promise = video.play();
//       if (promise && typeof promise.catch === "function") {
//         promise.catch(() => {
//           // Browsers may block autoplay; keep the active video source attached.
//         });
//       }
//     };

//     if (video.readyState >= 2) {
//       tryPlay();
//     } else {
//       video.addEventListener("canplay", tryPlay, { once: true });
//     }

//     return () => {
//       video.pause();
//       video.removeEventListener("canplay", tryPlay);
//     };
//   }, [active, src]);

//   return (
//     <video
//       ref={videoRef}
//       className="banner-media"
//       autoPlay={Boolean(active)}
//       loop
//       muted
//       playsInline
//       preload={active ? "auto" : "none"}
//       src={active ? src : undefined}
//       aria-label={title || undefined}
//     />
//   );
// }


function HeroBannerVideo({ src, active, title }) {
  const videoRef = React.useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    // Slide is leaving: just freeze on the current frame. Never reset to 0 here.
    if (v && !active) v.pause();
  }, [active, src]);

  // Manual loop: restart only if the Site Settings timer still has time left,
  // otherwise stay on the last frame until the slide moves.
  const handleEnded = () => {
  const v = videoRef.current;
  if (!v) return;
  const left = Number(v.dataset.deadline) - Date.now();
  const full = (v.duration || 0) * 1000;
  // Replay only if a FULL replay still fits before the slide moves.
  // Otherwise stay on the last frame ("SOON") until the slide leaves.
  if (!Number.isFinite(left) || left >= full - 400) {
    v.currentTime = 0;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }
};

  return (
    <video
      ref={videoRef}
      className="banner-media"
      onEnded={handleEnded}
      muted
      playsInline
      preload={active ? "auto" : "none"}
      src={active ? src : undefined}
      aria-label={title || undefined}
    />
  );
}

function HeroPicture({ desktopSrc, mobileSrc, alt, mobileAlt, isFirstSlide }) {
  const quality = 75;
  // A mobile video must be rendered by HeroBannerVideo, never as an <img src="...mp4">.
  const mobileImageSrc = mobileSrc && !isVideoSource(mobileSrc) ? mobileSrc : null;

  if (!mobileImageSrc) {
    return (
      <Image
        src={desktopSrc}
        className="banner-media"
        alt={alt}
          width={1920}
        height={800}
        style={FILL_STYLE}
        priority={isFirstSlide}
        fetchPriority={isFirstSlide ? "high" : "auto"}
        quality={quality}
        sizes="100vw"
      />
    );
  }

    const common = { width: 1920, height: 800, sizes: "100vw", quality, style: FILL_STYLE };
  const desktop = getImageProps({ ...common, src: desktopSrc, alt }).props;
  const mobile = getImageProps({ ...common, width: 768, height: 960, src: mobileImageSrc, alt: mobileAlt }).props;

  return (
    <picture>
      {/* 768px matches the old .desktop-banner / .mobile-banner CSS switch */}
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
      <SeoImg
        {...mobile}
        alt={mobile.alt || alt || ""}
        className="banner-media"
        loading={isFirstSlide ? "eager" : "lazy"}
        fetchPriority={isFirstSlide ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

export default function HeroCarousel({ bannerData, carouselSpeed = null, carouselSpeedMobile = null }) {
  const [showRest, setShowRest] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  // Speeds (seconds) come from the server; desktop falls back to 7s.
  // Mobile speed is optional: when it is empty the desktop speed is used on phones too.
  const [speedDesktop, setSpeedDesktop] = useState(carouselSpeed ? Number(carouselSpeed) * 1000 : 7000);
  const [speedMobile, setSpeedMobile] = useState(carouselSpeedMobile ? Number(carouselSpeedMobile) * 1000 : null);
  const [isMobile, setIsMobile] = useState(false);
  const [deviceType, setDeviceType] = useState("desktop");

  useEffect(() => {
    if (carouselSpeed) return; // already provided by the server
    api.get("/site-settings")
      .then((res) => {
        if (res.data?.carousel_speed) setSpeedDesktop(res.data.carousel_speed * 1000);
        if (res.data?.carousel_speed_mobile) setSpeedMobile(res.data.carousel_speed_mobile * 1000);
      })
      .catch((err) => console.error("Failed to load carousel speed", err));
  }, [carouselSpeed]);

  // Delay that applies to the current screen (phones < 768px use the mobile speed).
  const slideDelay = isMobile && speedMobile ? speedMobile : speedDesktop;

  // No Autoplay plugin any more: we run our own timer (see the effect below) so the
  // counting only starts once a banner is fully on the screen.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: SLIDE_DURATION });

  const timerRef = useRef(null);

  useEffect(() => {
    if (!emblaApi) return undefined;

    let cancelled = false;
    let waitingForRest = false; // true while a slide is moving and we wait for it to be fully on screen
    let stopWaiting = null;     // cancels "wait for the banner image to load"

    const clearAll = () => {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      if (stopWaiting) { stopWaiting(); stopWaiting = null; }
    };

    // "Fully on screen" = the slide is within 1px of its final position. We do NOT use Embla's
    // own 'settle' event: it only fires after a long, invisible sub-pixel tail (seconds when the
    // slide animation is slow), which made every banner stay far longer than the set time.
    const isAtRest = () => {
      try {
        const engine = emblaApi.internalEngine();
        return Math.abs(engine.location.get() - engine.target.get()) <= 1;
      } catch (e) {
        return true;
      }
    };

    // Start the countdown for the banner that is on the screen right now.
    // const startCounting = () => {
    //   clearAll();
    //   if (cancelled || document.hidden) return;

    //   const begin = () => {
    //     stopWaiting = null;
    //     timerRef.current = setTimeout(() => {
    //       timerRef.current = null;
    //       if (emblaApi.slideNodes().length > 1) emblaApi.scrollNext();
    //       else startCounting(); // only one banner loaded so far: keep counting, do not move
    //     }, slideDelay);
    //   };

    //   // If this banner's image is still downloading, wait for it (max 3s) before counting.
    //   const slide = emblaApi.slideNodes()[emblaApi.selectedScrollSnap()];
    //   const img = slide ? slide.querySelector("img.banner-media") : null;
    //   if (img && !img.complete) {
    //     const done = () => { stopWaiting && stopWaiting(); begin(); };
    //     const guard = setTimeout(done, 3000);
    //     img.addEventListener("load", done, { once: true });
    //     img.addEventListener("error", done, { once: true });
    //     stopWaiting = () => {
    //       clearTimeout(guard);
    //       img.removeEventListener("load", done);
    //       img.removeEventListener("error", done);
    //     };
    //     return;
    //   }
    //   begin();
    // };


    const startCounting = () => {
  clearAll();
  if (cancelled || document.hidden) return;

  const slide = emblaApi.slideNodes()[emblaApi.selectedScrollSnap()];
  const img = slide ? slide.querySelector("img.banner-media") : null;
  const vid = slide ? slide.querySelector("video.banner-media") : null;

  const begin = () => {
    stopWaiting = null;
    if (vid) {
      // Video starts from 0 exactly when the Site Settings countdown starts
      if (emblaApi.slideNodes().length > 1) { try { vid.currentTime = 0; } catch (e) {} }
      const p = vid.play();
      if (vid) {
  if (emblaApi.slideNodes().length > 1) { try { vid.currentTime = 0; } catch (e) {} }
  vid.dataset.deadline = String(Date.now() + slideDelay);   // <-- add this line
  const p = vid.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (emblaApi.slideNodes().length > 1) emblaApi.scrollNext();
      else startCounting();
    }, slideDelay);
  };

  // Wait (max 3s) until the banner image / video is ready, then count
  const target =
    vid && vid.readyState < 3 ? { el: vid, ok: "canplay" } :
    img && !img.complete ? { el: img, ok: "load" } : null;

  if (target) {
    const done = () => { stopWaiting && stopWaiting(); begin(); };
    const guard = setTimeout(done, 3000);
    target.el.addEventListener(target.ok, done, { once: true });
    target.el.addEventListener("error", done, { once: true });
    stopWaiting = () => {
      clearTimeout(guard);
      target.el.removeEventListener(target.ok, done);
      target.el.removeEventListener("error", done);
    };
    return;
  }
  begin();
};

    const onSlideChangeStart = () => { clearAll(); waitingForRest = true; };  // slide starts moving
    const onScroll = () => {                                                   // runs every animation frame
      if (waitingForRest && isAtRest()) { waitingForRest = false; startCounting(); }
    };
    const onSettle = () => { if (waitingForRest) { waitingForRest = false; startCounting(); } }; // safety net
    const onReInit = () => { if (!timerRef.current && !stopWaiting && !waitingForRest && isAtRest()) startCounting(); };
    const onVisibility = () => { if (!document.hidden && !timerRef.current && !stopWaiting && !waitingForRest) startCounting(); };

    emblaApi.on("select", onSlideChangeStart);
    emblaApi.on("scroll", onScroll);
    emblaApi.on("settle", onSettle);
    emblaApi.on("reInit", onReInit);
    document.addEventListener("visibilitychange", onVisibility);

    if (isAtRest()) startCounting(); // first banner: count from the moment it is on screen
    else waitingForRest = true;

    return () => {
      cancelled = true;
      clearAll();
      emblaApi.off("select", onSlideChangeStart);
      emblaApi.off("scroll", onScroll);
      emblaApi.off("settle", onSettle);
      emblaApi.off("reInit", onReInit);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [emblaApi, slideDelay]);

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    setIsMounted(true);
    if (window.innerWidth >= 768) {
      const timer = setTimeout(() => setShowRest(true), 2500);
      return () => clearTimeout(timer);
    } else {
      setShowRest(true);
    }
  }, []);

    useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 991px)");
    const update = () => {
      setIsMobile(mobileQuery.matches);
      setDeviceType(mobileQuery.matches ? "mobile" : tabletQuery.matches ? "tablet" : "desktop");
    };
    update();
    mobileQuery.addEventListener("change", update);
    tabletQuery.addEventListener("change", update);
    return () => {
      mobileQuery.removeEventListener("change", update);
      tabletQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const deviceBanners = (Array.isArray(bannerData) ? bannerData : [])
    .filter(Boolean)
    .filter((banner) => banner?.[`show_${deviceType}`] !== false && banner?.[`show_${deviceType}`] !== "false");
  // Keep the current first-visible-slide loading behaviour, but skip slides hidden on this device.
  const activeBanners = showRest ? deviceBanners : deviceBanners.slice(0, 1);

  if (!bannerData || bannerData.length === 0 || activeBanners.length === 0) return null;

  return (
    <section className="home-hero position-relative w-100" style={{ backgroundColor: '#f0f0f0', marginTop: '35px' }}>
      <style dangerouslySetInnerHTML={{ __html: `

                .home-hero .embla { 
            overflow: hidden; 
            width: 100%; 
            aspect-ratio: 774/1016; 
        }
        
        @media (min-width: 768px) { 
            .home-hero .embla { aspect-ratio: 192/85; min-height: unset; } 
        }
        
        .home-hero .embla__container { display: flex; height: 100%; }
        .home-hero .embla__slide { flex: 0 0 100%; min-width: 0; position: relative; }
        .home-hero .banner-media { object-fit: cover; object-position: center; width: 100%; height: 100%; position: absolute; top: 0; left: 0; }
        .home-hero .banner-video-shell { position: absolute; inset: 0; width: 100%; height: 100%; }
        
        /* Mobile vs Desktop image toggle classes */
        .home-hero .desktop-banner { display: none !important; }
        .home-hero .mobile-banner { display: block !important; }

        .home-hero .banner-overlay { 
            position: absolute; 
            z-index: 10; 
            inset: 0; 
            display: flex; 
            flex-direction: column; 
            justify-content: flex-end; 
            align-items: center;      
            padding-bottom: 7rem;      
            pointer-events: none;
            background: transparent;
            text-align: center;
        }
        
        .home-hero .banner-overlay * { pointer-events: auto; }
        .home-hero .banner-content-wrapper { width: 100%; padding: 0 1.25rem; }

        .home-hero .banner-top-slogan { 
            font-family: var(--dynamic-paragraph-font) !important;
            font-size: 0.8rem; 
            font-weight: 300 !important;
            letter-spacing: 2px; 
            margin-bottom: 0.5rem !important; 
            text-transform: uppercase;
            color: #ff914d !important; 
        }
        
        /* THICK Main Heading - Reduced font-size for mobile from 2rem to 1.5rem */
        .home-hero .home_banner_heading { 
            font-family: var(--dynamic-heading-font) !important; 
            font-size: 1.5rem; 
            font-weight: 800 !important;
            line-height: 1.2; 
            margin-bottom: 0.5rem !important; 
            color: #ffffff !important; 
        }
        
        .home-hero .font_stylish_home { 
            font-family: var(--dynamic-heading-font) !important; 
            font-size: 1.1rem; 
            font-weight: 300 !important;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #ffffff !important; 
            margin-bottom: 0.5rem !important; 
            line-height: 1.2;
        }
        
        .home-hero .banner-desc { 
            font-family: var(--dynamic-paragraph-font) !important;
            font-size: 0.9rem; 
            font-weight: 300 !important;
            line-height: 1.4; 
            margin-bottom: 1.5rem !important; 
            color: rgba(255, 255, 255, 0.9) !important; 
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .home-hero .banner-btn {
            background-color: #ff914d; border: none;
            font-family: var(--dynamic-heading-font) !important;
            font-weight: 700 !important;
            box-shadow: 0 4px 15px rgba(255, 145, 77, 0.4);
            transition: all 0.3s ease; text-transform: uppercase;
            letter-spacing: 0.8px; color: #ffffff !important;
            padding: 8px 24px !important; /* Added side padding for mobile */
            font-size: 0.8rem !important;
            border-radius: 24px; 
            display: inline-block; /* Keeps button wrapping the text */
            width: fit-content; /* Hugs the text size */
            max-width: 100%; /* Prevents overflow if text is very long */
            margin: 0 auto; /* Centers the button naturally */
        }
        .home-hero .banner-btn:hover { background-color: #e67d3c; transform: translateY(-2px); }

        /* Per-banner manual button position / custom colours (set in CMS > Homepage Banner) */
        .home-hero .banner-btn-abs { position: absolute; z-index: 11; transform: translate(-50%, -50%); white-space: nowrap; }
        .home-hero .banner-btn.banner-btn-custom {
            background-color: var(--bb-bg) !important; color: var(--bb-text) !important;
            border: 1px solid var(--bb-border) !important; border-radius: var(--bb-radius) !important;
            box-shadow: none !important; background-image: none !important;
        }
        .home-hero .banner-btn.banner-btn-custom:hover,
        .home-hero .banner-btn.banner-btn-custom:focus-visible { background-color: var(--bb-hover) !important; color: var(--bb-text) !important; }

        .home-hero .banner-btn.banner-btn-sized {
            font-size: var(--bb-fs) !important; padding: var(--bb-py) var(--bb-px) !important;
        }

        /* Arrows - shown on mobile AND desktop (dots are removed) */
        .home-hero .embla__nav-btn {
            display: flex; position: absolute; top: 50%; transform: translateY(-50%); z-index: 20;
            width: 44px; height: 44px; padding: 0; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(4px);
            border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
            align-items: center; justify-content: center; color: white; cursor: pointer;
        }
        .home-hero .embla__nav-btn.prev { left: 10px; }
        .home-hero .embla__nav-btn.next { right: 10px; }
        @media (hover: hover) {
            .home-hero .embla__nav-btn:hover { background: rgba(255, 145, 77, 0.9); border-color: #ff914d; }
        }

        @media (min-width: 768px) {
            .home-hero .desktop-banner { display: block !important; }
            .home-hero .mobile-banner { display: none !important; }

            .home-hero .banner-overlay { padding-bottom: 9rem; background: transparent; }
            .home-hero .banner-content-wrapper { width: 90%; max-width: 1200px; padding: 0 20px; }
            .home-hero .banner-top-slogan { font-size: 1.1rem; margin-bottom: 1rem !important; }
            
            /* Desktop font size restored */
            .home-hero .home_banner_heading { font-size: 4.5rem; margin-bottom: 1rem !important; line-height: 1.1; }
            
            .home-hero .font_stylish_home { font-size: 1.5rem; margin-bottom: 1rem !important; }
            .home-hero .banner-desc { font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem !important; max-width: 800px; margin-left: auto; margin-right: auto; }
            .home-hero .banner-btn { display: inline-block; width: fit-content; padding: 16px 50px !important; font-size: 1.1rem !important; border-radius: 50px; }
            
            .home-hero .embla__nav-btn.prev { left: 20px; }
            .home-hero .embla__nav-btn.next { right: 20px; }
        }

        @media (min-width: 1200px) { .home-hero .home_banner_heading { font-size: 5.5rem; } }
        .home-hero .embla__nav-icon { width: 20px; height: 20px; fill: currentColor; }
      `}} />

      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {activeBanners.map((banner, index) => {
            const mediaSrc = isMobile && banner?.mobile_banner_image ? banner.mobile_banner_image : banner?.banner_image;
            const isVideo = isVideoSource(mediaSrc);
            const isFirstSlide = index === 0;
            const isActiveSlide = index === selectedIndex;
            const rawTitle = Array.isArray(banner?.title) ? banner.title.join(" ") : banner?.title;
const headingText =
  typeof rawTitle === "string" ? rawTitle.replace(/\u00a0/g, " ").trim() : "";

            const customPos = isOn(banner?.button_custom_position);
            const customStyle = isOn(banner?.button_custom_style);
            const posX = isMobile ? pct(banner?.button_pos_x_mobile, pct(banner?.button_pos_x, 50)) : pct(banner?.button_pos_x, 50);
            const posY = isMobile ? pct(banner?.button_pos_y_mobile, pct(banner?.button_pos_y, 80)) : pct(banner?.button_pos_y, 80);
            const hasButton = Boolean(banner?.button_text && banner?.button_link);
            const customSize = isOn(banner?.button_custom_size);
            const sz = (mob, desk, fb, min, max) => {
              const d = Number.isFinite(parseFloat(desk)) ? parseFloat(desk) : fb;
              const m = parseFloat(mob);
              const v = isMobile ? (Number.isFinite(m) ? m : d * 0.65) : d;
              return Math.min(max, Math.max(min, Math.round(v * 10) / 10));
            };
            const sizeVars = customSize ? {
              "--bb-fs": `${sz(banner?.button_font_size_mobile, banner?.button_font_size, 18, 8, 60)}px`,
              "--bb-py": `${sz(banner?.button_pad_y_mobile, banner?.button_pad_y, 14, 0, 80)}px`,
              "--bb-px": `${sz(banner?.button_pad_x_mobile, banner?.button_pad_x, 44, 0, 200)}px`,
            } : {};
            const btnClass = `btn banner-btn${customStyle ? " banner-btn-custom" : ""}${customSize ? " banner-btn-sized" : ""}`;
            const btnVars = (customStyle || customSize) ? { ...sizeVars, ...(customStyle ? {
              "--bb-bg": hexOk(banner?.button_bg, "#0b4d2c"),
              "--bb-text": hexOk(banner?.button_text_color, "#ffffff"),
              "--bb-border": hexOk(banner?.button_border_color, "#0b4d2c"),
              "--bb-hover": hexOk(banner?.button_hover_bg, "#08371f"),
              "--bb-radius": `${Math.min(999, Math.max(0, Number(banner?.button_radius) || 0))}px`,
            } : {}) } : undefined;

            return (
              <div className="embla__slide" key={banner.id || index}>
                {isVideo ? (
                  // <HeroBannerVideo
                  //   key={`${banner.id || index}-${mediaSrc}`}
                  //   src={mediaSrc}
                  //   active={isActiveSlide}
                  //   // title={banner?.title?.trim() || "High Creation Interior banner"}
                  //   title={headingText || "High Creation Interior banner"}
                  // />

                  <HeroBannerVideo
  key={`${banner.id || index}-${mediaSrc}`}
  src={mediaSrc}
  active={isActiveSlide}
  title={headingText || "High Creation Interior banner"}
/>
                ) : (
                  <HeroPicture
                    desktopSrc={banner?.banner_image ?? "/images/home-banner-1.png"}
                    mobileSrc={banner?.mobile_banner_image}
                    // alt={banner?.title?.trim() || "High Creation Interior Banner"}
                    // mobileAlt={banner?.title?.trim() || "High Creation Interior Mobile Banner"}
                    alt={headingText || "High Creation Interior Banner"}
mobileAlt={headingText || "High Creation Interior Mobile Banner"}
                    isFirstSlide={isFirstSlide}
                  />
                )}

                <div className="banner-overlay">
                  <div className="banner-content-wrapper">
                    {banner?.top_slogan && <div className="banner-top-slogan" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.top_slogan}</div>}
                    
                    {/* {isFirstSlide ? (
                      <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h1>
                    ) : (
                      <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner?.title}</h2>
                    )} */}

                    {headingText ? (
  isFirstSlide ? (
    <h1 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h1>
  ) : (
    <h2 className="home_banner_heading" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{headingText}</h2>
  )
) : null}
                    
                    {banner?.sub_title && <div className="font_stylish_home" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.sub_title}</div>}
                    {banner?.description && <p className="banner-desc" style={{ textShadow: '0px 4px 12px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.8)' }}>{banner.description}</p>}
                    
                    {hasButton && !customPos && (
                       <div className="mt-2 w-100">
                         <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
                       </div>
                    )}
                  </div>
                </div>

                {hasButton && customPos && (
                  <div className="banner-btn-abs" style={{ left: `${posX}%`, top: `${posY}%` }}>
                    <Link href={banner.button_link} className={btnClass} style={btnVars}>{banner.button_text}</Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {isMounted && activeBanners.length > 1 && (
        <>
          <button className="embla__nav-btn prev" onClick={scrollPrev} aria-label="Previous slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>
          <button className="embla__nav-btn next" onClick={scrollNext} aria-label="Next slide"><svg className="embla__nav-icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>
        </>
      )}
    </section>
  );
}