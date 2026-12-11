"use client";

// Task 39 - adds the custom header / footer code saved in CMS > Tracking Codes.
// Both boxes are empty by default, so nothing is added until an admin fills them in.
//  - header code -> end of <head>, footer code -> end of <body>
//  - runs once per full page load (like GTM itself), never on landing-page replicas
//    (they intentionally carry no site-wide trackers - see useTrackingAllowed)
//  - waits until the page has finished loading and the browser is idle, the same way GoogleTags
//    loads GTM, so Core Web Vitals are not affected; /thank-you loads it straight away.
// <script> tags are re-created because the browser does not run scripts set through innerHTML.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import useTrackingAllowed from "./useTrackingAllowed";

const EARLY_PATHS = ["/thank-you", "/thankyou"];
const alreadyAdded = new Set(); // survives client-side navigation, reset by a full reload

function inject(html, parent, tag) {
  if (!html || !String(html).trim()) return;
  const key = `${tag}:${html}`;
  if (alreadyAdded.has(key)) return;
  alreadyAdded.add(key);

  const template = document.createElement("template");
  template.innerHTML = String(html);
  template.content.childNodes.forEach((node) => {
    if (node.nodeType !== 1) return;
    let el;
    if (node.tagName === "SCRIPT") {
      el = document.createElement("script");
      Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
      el.text = node.textContent || "";
    } else {
      el = node.cloneNode(true);
    }
    el.setAttribute("data-hci-tracking", tag);
    parent.appendChild(el);
  });
}

export default function TrackingCodeInjector({ headerCode = "", footerCode = "" }) {
  const pathname = usePathname() || "";
  const allowed = useTrackingAllowed();
  const hasCode = Boolean((headerCode || "").trim() || (footerCode || "").trim());
  const isEarly = EARLY_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));

  useEffect(() => {
    if (!allowed || !hasCode) return undefined;

    const run = () => {
      try {
        inject(headerCode, document.head, "header");
        inject(footerCode, document.body, "footer");
      } catch (err) {
        console.error("Tracking code could not be added", err);
      }
    };

    if (isEarly) {
      run();
      return undefined;
    }

    let idleId;
    let timerId;
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(run, { timeout: 4000 });
      else timerId = setTimeout(run, 1500);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, [allowed, hasCode, headerCode, footerCode, isEarly]);

  return null;
}
