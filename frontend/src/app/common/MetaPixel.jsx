// // "use client";

// // import Script from "next/script";
// // import useTrackingAllowed from "./useTrackingAllowed";

// // // Same Meta Pixel code that used to sit inline in layout.js, unchanged.
// // // It is skipped on landing-page replicas (see useTrackingAllowed).
// // export default function MetaPixel() {
// //   const allowed = useTrackingAllowed();
// //   if (!allowed) return null;

// //   return (
// //     <Script id="fb-pixel" strategy="lazyOnload">
// //       {`!function(f,b,e,v,n,t,s)
// //           {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
// //           n.callMethod.apply(n,arguments):n.queue.push(arguments)};
// //           if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
// //           n.queue=[];t=b.createElement(e);t.async=!0;
// //           t.src=v;s=b.getElementsByTagName(e)[0];
// //           s.parentNode.insertBefore(t,s)}(window, document,'script',
// //           'https://connect.facebook.net/en_US/fbevents.js');

// //           fbq('init', '768898314129368');
// //           fbq('track', 'PageView', { value: 1.00, currency: 'INR' });`}
// //     </Script>
// //   );
// // }



// "use client";

// import Script from "next/script";
// import useTrackingAllowed from "./useTrackingAllowed";
// import { META_PIXEL_JS } from "@/utils/trackingDefaults";

// // Same Meta Pixel code that used to sit inline in layout.js, unchanged.
// // It is skipped on landing-page replicas (see useTrackingAllowed).
// export default function MetaPixel() {
//   const allowed = useTrackingAllowed();
//   if (!allowed) return null;

//   return (
//     <Script id="fb-pixel" strategy="lazyOnload">
//       {META_PIXEL_JS}
//     </Script>
//   );
// }



// "use client";

// import Script from "next/script";
// import useTrackingAllowed from "./useTrackingAllowed";

// // Same Meta Pixel code that used to sit inline in layout.js, unchanged.
// // It is skipped on landing-page replicas (see useTrackingAllowed).
// export default function MetaPixel() {
//   const allowed = useTrackingAllowed();
//   if (!allowed) return null;

//   return (
//     <Script id="fb-pixel" strategy="lazyOnload">
//       {`!function(f,b,e,v,n,t,s)
//           {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
//           n.callMethod.apply(n,arguments):n.queue.push(arguments)};
//           if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
//           n.queue=[];t=b.createElement(e);t.async=!0;
//           t.src=v;s=b.getElementsByTagName(e)[0];
//           s.parentNode.insertBefore(t,s)}(window, document,'script',
//           'https://connect.facebook.net/en_US/fbevents.js');

//           fbq('init', '768898314129368');
//           fbq('track', 'PageView', { value: 1.00, currency: 'INR' });`}
//     </Script>
//   );
// }



"use client";

import Script from "next/script";
import useTrackingAllowed from "./useTrackingAllowed";
import { META_PIXEL_JS } from "@/utils/trackingDefaults";

// Same Meta Pixel code that used to sit inline in layout.js, unchanged.
// It is skipped on landing-page replicas (see useTrackingAllowed).
// Task 39: enabled = CMS > Tracking Codes "load GA4 / Ads / Meta Pixel from the site code" switch (true = today).
export default function MetaPixel({ enabled = true } = {}) {
  const allowed = useTrackingAllowed();
  if (!allowed || !enabled) return null;

  return (
    <Script id="fb-pixel" strategy="lazyOnload">
      {META_PIXEL_JS}
    </Script>
  );
}

