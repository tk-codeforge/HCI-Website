"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NO_TRACKING_META } from "@/utils/landingReplica";

// false on landing-page replicas (their <head> carries <meta name="hci-no-tracking">), true everywhere else.
// Starts as false so nothing tracking-related is ever rendered before the page has been checked.
export default function useTrackingAllowed() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(!document.querySelector(`meta[name="${NO_TRACKING_META}"]`));
  }, [pathname]);

  return allowed;
}
