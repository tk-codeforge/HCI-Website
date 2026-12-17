// // "use client";

// // import { useEffect, useState } from "react";
// // import { usePathname } from "next/navigation";
// // import { NO_TRACKING_META } from "@/utils/landingReplica";

// // // false on landing-page replicas (their <head> carries <meta name="hci-no-tracking">), true everywhere else.
// // // Starts as false so nothing tracking-related is ever rendered before the page has been checked.
// // export default function useTrackingAllowed() {
// //   const pathname = usePathname();
// //   const [allowed, setAllowed] = useState(false);

// //   useEffect(() => {
// //     setAllowed(!document.querySelector(`meta[name="${NO_TRACKING_META}"]`));
// //   }, [pathname]);

// //   return allowed;
// // }





// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { NO_TRACKING_META } from "@/utils/landingReplica";

// /**
//  * The root layout persists across Next.js client-side navigation. The replica
//  * routes publish <meta name="hci-no-tracking" content="1"> through
//  * generateMetadata(). Observe <head> mutations and tie the decision to the
//  * current pathname so a previous route's `allowed=true` cannot leak into a
//  * replica route.
//  */
// export default function useTrackingAllowed() {
//   const pathname = usePathname() || "/";
//   const [decision, setDecision] = useState({ pathname: null, allowed: false });

//   useEffect(() => {
//     let active = true;
//     let firstFrame = 0;
//     let secondFrame = 0;
//     let fallbackTimer = 0;

//     // Fail closed while Next.js is swapping route metadata.
//     setDecision({ pathname: null, allowed: false });

//     const refresh = () => {
//       if (!active) return;
//       const replicaOwnsTracking = Boolean(
//         document.querySelector(`meta[name="${NO_TRACKING_META}"][content="1"]`)
//       );
//       setDecision({ pathname, allowed: !replicaOwnsTracking });
//     };

//     const observer = new MutationObserver(refresh);
//     observer.observe(document.head, { childList: true, subtree: true, attributes: true });

//     // Allow Next.js to commit the new metadata before enabling global tags.
//     if (typeof window.requestAnimationFrame === "function") {
//       firstFrame = window.requestAnimationFrame(() => {
//         secondFrame = window.requestAnimationFrame(refresh);
//       });
//     } else {
//       fallbackTimer = window.setTimeout(refresh, 50);
//     }

//     return () => {
//       active = false;
//       observer.disconnect();
//       if (firstFrame) window.cancelAnimationFrame(firstFrame);
//       if (secondFrame) window.cancelAnimationFrame(secondFrame);
//       if (fallbackTimer) window.clearTimeout(fallbackTimer);
//     };
//   }, [pathname]);

//   // A direct DOM check closes the short interval before the MutationObserver
//   // callback runs after Next.js updates the document metadata.
//   const replicaMarkerPresent =
//     typeof document !== "undefined" &&
//     Boolean(document.querySelector(`meta[name="${NO_TRACKING_META}"][content="1"]`));

//   return decision.pathname === pathname && decision.allowed && !replicaMarkerPresent;
// }




"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NO_TRACKING_META } from "@/utils/landingReplica";

/**
 * The root layout persists across Next.js client-side navigation. The replica
 * routes publish <meta name="hci-no-tracking" content="1"> through
 * generateMetadata(). Observe <head> mutations and tie the decision to the
 * current pathname so a previous route's `allowed=true` cannot leak into a
 * replica route.
 */
const REPLICA_MARKER_SELECTOR = `meta[name="${NO_TRACKING_META}"][content="1"], [data-hci-no-tracking="1"]`;

// Two independent signals that this route is a landing/thank-you replica:
//  1. <meta name="hci-no-tracking"> from generateMetadata() - may reach <head> late (streamed metadata).
//  2. <span data-hci-no-tracking> rendered by <ReplicaCustomCode /> in the page body - present in the
//     server HTML and in the same commit as the page itself, so it is there before any check runs.
const isReplicaRoute = () =>
  typeof document !== "undefined" && Boolean(document.querySelector(REPLICA_MARKER_SELECTOR));

export default function useTrackingAllowed() {
  const pathname = usePathname() || "/";
  const [decision, setDecision] = useState({ pathname: null, allowed: false });

  useEffect(() => {
    let active = true;
    let firstFrame = 0;
    let secondFrame = 0;
    let fallbackTimer = 0;

    // Fail closed while Next.js is swapping route metadata.
    setDecision({ pathname: null, allowed: false });

    const refresh = () => {
      if (!active) return;
      const replicaOwnsTracking = isReplicaRoute();
      setDecision({ pathname, allowed: !replicaOwnsTracking });
    };

    const observer = new MutationObserver(refresh);
    observer.observe(document.documentElement, { childList: true, subtree: true });

    // Allow Next.js to commit the new metadata before enabling global tags.
    if (typeof window.requestAnimationFrame === "function") {
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(refresh);
      });
    } else {
      fallbackTimer = window.setTimeout(refresh, 50);
    }

    return () => {
      active = false;
      observer.disconnect();
      if (firstFrame) window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, [pathname]);

  // A direct DOM check closes the short interval before the MutationObserver
  // callback runs after Next.js updates the document metadata.
  const replicaMarkerPresent = isReplicaRoute();

  return decision.pathname === pathname && decision.allowed && !replicaMarkerPresent;
}
