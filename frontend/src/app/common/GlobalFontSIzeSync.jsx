"use client";

// Rendered only while CMS > Global Site Settings > Font Sizes is enabled.
// Editor content carries inline "font-size: ..px !important", which no stylesheet can override.
// This rewrites it in the browser to var(--hc-gfs, <editor size>): the global size wins,
// and the editor size is restored when the setting is switched off. Nothing is saved.
import { useEffect } from "react";

const TEXT = "h1,h2,h3,h4,h5,h6,p,.h1,.h2,.h3,.h4,.h5,.h6";
// Never touch the CMS or live editors (the rewrite must not end up in saved content), or buttons.
const SKIP = ".admin-layout-container,.gjs-editor,.ck,[contenteditable]:not([contenteditable='false']),.btn,.hc-btn";
const MARK = "data-hc-fs";

const apply = (el) => {
  const value = el.style?.getPropertyValue("font-size");
  if (!value || value.includes("--hc-gfs")) return;
  if (!el.closest(TEXT) || el.closest(SKIP)) return;
  el.setAttribute(MARK, value);
  el.style.setProperty("font-size", `var(--hc-gfs, ${value})`, el.style.getPropertyPriority("font-size"));
};

const scan = (node) => {
  if (node.nodeType !== 1) return;
  if (node.hasAttribute("style")) apply(node);
  node.querySelectorAll("[style]").forEach(apply);
};

export default function GlobalFontSizeSync() {
  useEffect(() => {
    scan(document.body);
    // Content loaded later (client navigation, API data, sliders, popups).
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "attributes") apply(record.target);
        else record.addedNodes.forEach(scan);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });

    return () => {
      observer.disconnect();
      document.querySelectorAll(`[${MARK}]`).forEach((el) => {
        el.style.setProperty("font-size", el.getAttribute(MARK), el.style.getPropertyPriority("font-size"));
        el.removeAttribute(MARK);
      });
    };
  }, []);

  return null;
}
