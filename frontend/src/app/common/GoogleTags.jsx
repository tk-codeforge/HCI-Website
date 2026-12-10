// // "use client";

// // import Script from "next/script";
// // import { usePathname } from "next/navigation";

// // const GTM_ID = "GTM-PRVJK9N";
// // const GA_ID = "G-MJZK1MXG9E";
// // const ADS_ID = "AW-11474758205";

// // // Pages where Google tags must load immediately (conversion pages)
// // const EARLY_PATHS = ["/thank-you", "/thankyou"];

// // export default function GoogleTags() {
// //   const pathname = usePathname() || "";
// //   const isEarly = EARLY_PATHS.some(
// //     (p) => pathname === p || pathname.startsWith(p + "/")
// //   );
// //   const strategy = isEarly ? "afterInteractive" : "lazyOnload";

// //   return (
// //     <>
// //       <Script id="gtm-loader" strategy={strategy}>
// //         {`window.dataLayer=window.dataLayer||[];
// // window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
// // var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
// // j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
// // f.parentNode.insertBefore(j,f);`}
// //       </Script>
// //       <Script id="gtag-loader" strategy={strategy}>
// //         {`gtag('js', new Date());
// // gtag('config', '${GA_ID}');
// // gtag('config', '${ADS_ID}');
// // var g=document.createElement('script');g.async=true;
// // g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
// // document.head.appendChild(g);`}
// //       </Script>
// //     </>
// //   );
// // }



// "use client";

// import Script from "next/script";
// import { usePathname } from "next/navigation";
// import useTrackingAllowed from "./useTrackingAllowed";

// const GTM_ID = "GTM-PRVJK9N";
// const GA_ID = "G-MJZK1MXG9E";
// const ADS_ID = "AW-11474758205";

// // Pages where Google tags must load immediately (conversion pages)
// const EARLY_PATHS = ["/thank-you", "/thankyou"];

// export default function GoogleTags() {
//   const pathname = usePathname() || "";
//   const trackingAllowed = useTrackingAllowed(); // false on landing-page replicas
//   const isEarly = EARLY_PATHS.some(
//     (p) => pathname === p || pathname.startsWith(p + "/")
//   );
//   const strategy = isEarly ? "afterInteractive" : "lazyOnload";

//   if (!trackingAllowed) return null;

//   return (
//     <>
//       <Script id="gtm-loader" strategy={strategy}>
//         {`window.dataLayer=window.dataLayer||[];
// window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
// var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
// j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
// f.parentNode.insertBefore(j,f);`}
//       </Script>
//       <Script id="gtag-loader" strategy={strategy}>
//         {`gtag('js', new Date());
// gtag('config', '${GA_ID}');
// gtag('config', '${ADS_ID}');
// var g=document.createElement('script');g.async=true;
// g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
// document.head.appendChild(g);`}
//       </Script>
//     </>
//   );
// }




// "use client";

// import Script from "next/script";
// import { usePathname } from "next/navigation";

// const GTM_ID = "GTM-PRVJK9N";
// const GA_ID = "G-MJZK1MXG9E";
// const ADS_ID = "AW-11474758205";

// // Pages where Google tags must load immediately (conversion pages)
// const EARLY_PATHS = ["/thank-you", "/thankyou"];

// export default function GoogleTags() {
//   const pathname = usePathname() || "";
//   const isEarly = EARLY_PATHS.some(
//     (p) => pathname === p || pathname.startsWith(p + "/")
//   );
//   const strategy = isEarly ? "afterInteractive" : "lazyOnload";

//   return (
//     <>
//       <Script id="gtm-loader" strategy={strategy}>
//         {`window.dataLayer=window.dataLayer||[];
// window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
// var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
// j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
// f.parentNode.insertBefore(j,f);`}
//       </Script>
//       <Script id="gtag-loader" strategy={strategy}>
//         {`gtag('js', new Date());
// gtag('config', '${GA_ID}');
// gtag('config', '${ADS_ID}');
// var g=document.createElement('script');g.async=true;
// g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
// document.head.appendChild(g);`}
//       </Script>
//     </>
//   );
// }



"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import useTrackingAllowed from "./useTrackingAllowed";
import { SITE_GTM_ID as GTM_ID, SITE_GA_ID as GA_ID, SITE_ADS_ID as ADS_ID } from "@/utils/trackingDefaults";

// Pages where Google tags must load immediately (conversion pages)
const EARLY_PATHS = ["/thank-you", "/thankyou"];

export default function GoogleTags() {
  const pathname = usePathname() || "";
  const trackingAllowed = useTrackingAllowed(); // false on landing-page replicas
  const isEarly = EARLY_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
  const strategy = isEarly ? "afterInteractive" : "lazyOnload";

  if (!trackingAllowed) return null;

  return (
    <>
      <Script id="gtm-loader" strategy={strategy}>
        {`window.dataLayer=window.dataLayer||[];
window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
f.parentNode.insertBefore(j,f);`}
      </Script>
      <Script id="gtag-loader" strategy={strategy}>
        {`gtag('js', new Date());
gtag('config', '${GA_ID}');
gtag('config', '${ADS_ID}');
var g=document.createElement('script');g.async=true;
g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
document.head.appendChild(g);`}
      </Script>
    </>
  );
}