"use client";

import { useEffect, useState } from "react";
import { FaHeadset } from "react-icons/fa";

/**
 * EA-014: sticky "Get Free Consultation" button for phones/tablets.
 *
 * The lead form (SidebarForm) can sit anywhere on mobile because the admin controls
 * the section order, so this button never assumes a position: it looks up the form
 * on the page (the element marked data-lead-form) and scrolls to it.
 *
 * - Only shown below 992px (same breakpoint where the page columns stack and the
 *   mobile bottom bar appears). On desktop it is hidden by CSS.
 * - Not rendered when the page has no visible lead form (e.g. the form section is
 *   hidden on mobile in the CMS), and hidden while the form is already on screen.
 * - Sits just above the mobile bottom bar so it never covers it.
 */
const FORM_SELECTOR = "[data-lead-form]";
const BOTTOM_BAR_SELECTOR = ".fixed-bottom.d-lg-none";

// First lead form that is actually displayed (skips ones hidden for this device)
const findVisibleForm = () => {
  const nodes = document.querySelectorAll(FORM_SELECTOR);
  for (const node of nodes) {
    if (node.getClientRects().length) return node;
  }
  return null;
};

export default function MobileFormJumpButton({ label = "Get Free Consultation" }) {
  const [show, setShow] = useState(false);
  const [bottom, setBottom] = useState(16);

  useEffect(() => {
    let frame = 0;

    const measureBottom = () => {
      // The centre "Let's begin" circle of the bottom bar rises ~45px above the bar,
      // so sit above it. With no bottom bar on the page, stay close to the edge.
      const bar = document.querySelector(BOTTOM_BAR_SELECTOR);
      setBottom(bar && bar.offsetHeight ? bar.offsetHeight + 54 : 16);
    };

    const check = () => {
      frame = 0;
      const form = findVisibleForm();
      if (!form) {
        setShow(false);
        return;
      }
      const rect = form.getBoundingClientRect();
      const viewport = window.innerHeight || document.documentElement.clientHeight;
      // The form is "on screen" once a good part of it is inside the viewport
      const inView = rect.top < viewport * 0.8 && rect.bottom > viewport * 0.2;
      setShow(!inView);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };

    const onResize = () => {
      measureBottom();
      schedule();
    };

    measureBottom();
    check();
    // late-rendered blocks / bottom bar
    const lateCheck = window.setTimeout(onResize, 800);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(lateCheck);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const jumpToForm = () => {
    const form = findVisibleForm();
    if (!form) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    // short highlight so the visitor sees which form to fill
    form.classList.add("lead-form-highlight");
    window.setTimeout(() => form.classList.remove("lead-form-highlight"), 1800);
  };

  return (
    <>
      <style>{`
        [data-lead-form] { scroll-margin-top: 90px; }
        .lead-form-highlight { box-shadow: 0 0 0 3px #ff914d, 0 15px 35px rgba(0,0,0,0.08) !important; transition: box-shadow .3s ease; }
        .hc-form-jump {
          position: fixed; left: 50%; transform: translateX(-50%);
          z-index: 1040; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          min-height: 44px; padding: 10px 20px; border: 0; border-radius: 999px; white-space: nowrap;
          background: #ff914d; color: #0f172a; font-weight: 700; font-size: 14px; line-height: 1.2;
          font-family: var(--dynamic-paragraph-font), sans-serif;
          box-shadow: 0 8px 22px rgba(0,0,0,0.25);
        }
        .hc-form-jump:active { transform: translateX(-50%) scale(0.97); }
        @media (min-width: 992px) { .hc-form-jump { display: none !important; } }
        @media print { .hc-form-jump { display: none !important; } }
      `}</style>
      {show && (
        <button
          type="button"
          className="hc-form-jump"
          style={{ bottom: `${bottom}px` }}
          onClick={jumpToForm}
        >
          <FaHeadset aria-hidden="true" size={16} />
          <span>{label}</span>
        </button>
      )}
    </>
  );
}
