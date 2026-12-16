// // // "use client";

// // // import { useEffect } from "react";

// // // // Adds the custom header / body codes saved for ONE replica (CMS > Landing Page Replicas).
// // // // Both are empty by default, so a new replica loads no pixel, conversion or analytics code at all.
// // // // <script> tags are re-created so the browser actually runs them.
// // // function inject(html, parent) {
// // //   const added = [];
// // //   if (!html || !html.trim()) return added;
// // //   const template = document.createElement("template");
// // //   template.innerHTML = html;
// // //   template.content.childNodes.forEach((node) => {
// // //     if (node.nodeType !== 1) return;
// // //     let el = node;
// // //     if (node.tagName === "SCRIPT") {
// // //       el = document.createElement("script");
// // //       Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
// // //       el.text = node.textContent || "";
// // //     } else {
// // //       el = node.cloneNode(true);
// // //     }
// // //     el.setAttribute("data-replica-code", "1");
// // //     parent.appendChild(el);
// // //     added.push(el);
// // //   });
// // //   return added;
// // // }

// // // export default function ReplicaCustomCode({ headCode = "", bodyCode = "" }) {
// // //   useEffect(() => {
// // //     const nodes = [...inject(headCode, document.head), ...inject(bodyCode, document.body)];
// // //     return () => nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
// // //   }, [headCode, bodyCode]);

// // //   return null;
// // // }




// // "use client";

// // import { useEffect } from "react";

// // // Run CMS-provided HTML/JS on this replica only. Script elements are recreated
// // // because assigning innerHTML alone does not execute scripts.
// // function inject(html, parent) {
// //   const added = [];
// //   if (!html || !String(html).trim()) return added;

// //   const template = document.createElement("template");
// //   template.innerHTML = String(html);

// //   template.content.childNodes.forEach((node) => {
// //     if (node.nodeType !== 1) return;
// //     let element;

// //     if (node.tagName === "SCRIPT") {
// //       element = document.createElement("script");
// //       Array.from(node.attributes).forEach((attribute) => {
// //         element.setAttribute(attribute.name, attribute.value);
// //       });
// //       element.text = node.textContent || "";
// //     } else {
// //       element = node.cloneNode(true);
// //     }

// //     element.setAttribute("data-replica-code", "1");
// //     parent.appendChild(element);
// //     added.push(element);
// //   });

// //   return added;
// // }

// // const enabled = (value) => value === true || value === 1 || value === "1" || value === "true";

// // export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
// //   const googleAnalyticsEnabled = enabled(tracking.googleAnalyticsEnabled);
// //   const metaPixelEnabled = enabled(tracking.metaPixelEnabled);
// //   const conversionApiEnabled = enabled(tracking.conversionApiEnabled);
// //   const googleAnalyticsCode = tracking.googleAnalyticsCode || "";
// //   const metaPixelCode = tracking.metaPixelCode || "";
// //   const conversionApiCode = tracking.conversionApiCode || "";

// //   useEffect(() => {
// //     const nodes = [
// //       ...inject(headCode, document.head),
// //       ...(googleAnalyticsEnabled ? inject(googleAnalyticsCode, document.head) : []),
// //       ...(metaPixelEnabled ? inject(metaPixelCode, document.head) : []),
// //       ...inject(bodyCode, document.body),
// //       ...(conversionApiEnabled ? inject(conversionApiCode, document.body) : []),
// //     ];

// //     return () => {
// //       nodes.forEach((node) => {
// //         if (node.parentNode) node.parentNode.removeChild(node);
// //       });
// //     };
// //   }, [
// //     headCode,
// //     bodyCode,
// //     googleAnalyticsEnabled,
// //     googleAnalyticsCode,
// //     metaPixelEnabled,
// //     metaPixelCode,
// //     conversionApiEnabled,
// //     conversionApiCode,
// //   ]);

// //   return null;
// // }




// // "use client";

// // import { useEffect } from "react";

// // // Adds the custom header / body codes saved for ONE replica (CMS > Landing Page Replicas).
// // // Both are empty by default, so a new replica loads no pixel, conversion or analytics code at all.
// // // <script> tags are re-created so the browser actually runs them.
// // function inject(html, parent) {
// //   const added = [];
// //   if (!html || !html.trim()) return added;
// //   const template = document.createElement("template");
// //   template.innerHTML = html;
// //   template.content.childNodes.forEach((node) => {
// //     if (node.nodeType !== 1) return;
// //     let el = node;
// //     if (node.tagName === "SCRIPT") {
// //       el = document.createElement("script");
// //       Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
// //       el.text = node.textContent || "";
// //     } else {
// //       el = node.cloneNode(true);
// //     }
// //     el.setAttribute("data-replica-code", "1");
// //     parent.appendChild(el);
// //     added.push(el);
// //   });
// //   return added;
// // }

// // export default function ReplicaCustomCode({ headCode = "", bodyCode = "" }) {
// //   useEffect(() => {
// //     const nodes = [...inject(headCode, document.head), ...inject(bodyCode, document.body)];
// //     return () => nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
// //   }, [headCode, bodyCode]);

// //   return null;
// // }




// "use client";

// import { useEffect } from "react";
// import { resolveTracking, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";

// // Attribute set on <html> while the Google integration is ON for this replica.
// // The lead form checks it so its `lead_form_submit` dataLayer event still reaches GTM / GA.
// const DATALAYER_ATTR = "data-replica-datalayer";

// // Run CMS-provided HTML/JS on this replica only. Script elements are recreated
// // because assigning innerHTML alone does not execute scripts.
// function inject(html, parent) {
//   const added = [];
//   if (!html || !String(html).trim()) return added;

//   const template = document.createElement("template");
//   template.innerHTML = String(html);

//   template.content.childNodes.forEach((node) => {
//     if (node.nodeType !== 1) return;
//     let element;

//     if (node.tagName === "SCRIPT") {
//       element = document.createElement("script");
//       Array.from(node.attributes).forEach((attribute) => {
//         element.setAttribute(attribute.name, attribute.value);
//       });
//       element.text = node.textContent || "";
//     } else {
//       element = node.cloneNode(true);
//     }

//     element.setAttribute("data-replica-code", "1");
//     parent.appendChild(element);
//     added.push(element);
//   });

//   return added;
// }

// // Per integration (see utils/trackingDefaults.js -> resolveTracking):
// //   toggle OFF                      -> nothing loads
// //   toggle ON  + code in the CMS    -> that code loads
// //   toggle ON  + code box empty     -> the website's own default loads (Google / Meta Pixel)
// //   Conversions API, ON + empty     -> nothing loads (the website has no default for it)

// function guardMetaPixel(ownCode) {
//   const ownsSitePixel = new RegExp(`['"]init['"]\\s*,\\s*['"]${SITE_META_PIXEL_ID}['"]`).test(ownCode);
//   window.__hciBlockedPixel = ownsSitePixel ? null : SITE_META_PIXEL_ID;

//   if (window.fbq) return;

//   const started = new Set();
//   const fbq = function (...args) {
//     const [command, id] = args;
//     if (/^(init|trackSingle|trackSingleCustom)$/.test(command) && String(id) === window.__hciBlockedPixel) return;
//     if (command === "set" && String(args[3]) === window.__hciBlockedPixel) return;
//     if (command === "init") {
//       if (started.has(String(id))) return;
//       started.add(String(id));
//     }
//     fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
//   };
//   fbq.push = fbq;
//   fbq.loaded = true;
//   fbq.version = "2.0";
//   fbq.queue = [];
//   window.fbq = fbq;
//   window._fbq = window._fbq || fbq;

//   const script = document.createElement("script");
//   script.async = true;
//   script.src = "https://connect.facebook.net/en_US/fbevents.js";
//   document.head.appendChild(script);
// }

// export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
//   const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
//   const pixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
//   const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

//   const googleOn = google.source === "custom" || google.source === "default";

//   useEffect(() => {
//     if (pixel.code) guardMetaPixel(pixel.code);
//     const nodes = [
//       ...inject(headCode, document.head),
//       ...inject(google.code, document.head),
//       ...inject(pixel.code, document.head),
//       ...inject(bodyCode, document.body),
//       ...inject(capi.code, document.body),
//     ];

//     if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

//     return () => {
//       nodes.forEach((node) => {
//         if (node.parentNode) node.parentNode.removeChild(node);
//       });
//       document.documentElement.removeAttribute(DATALAYER_ATTR);
//       window.__hciBlockedPixel = null;
//     };
//   }, [headCode, bodyCode, google.code, pixel.code, capi.code, googleOn]);

//   return null;
// }




"use client";

import { useEffect } from "react";
import { resolveTracking } from "@/utils/trackingDefaults";

// Attribute set on <html> while the Google integration is ON for this replica.
// The lead form checks it so its `lead_form_submit` dataLayer event still reaches GTM / GA.
const DATALAYER_ATTR = "data-replica-datalayer";
const META_PIXEL_GUARD_KEY = "__hciReplicaMetaPixelGuard";
const META_PIXEL_SDK_URL = "https://connect.facebook.net/en_US/fbevents.js";

// Run CMS-provided HTML/JS on this replica only. Script elements are recreated
// because assigning innerHTML alone does not execute scripts.
function inject(html, parent) {
  const added = [];
  if (!html || !String(html).trim()) return added;

  const template = document.createElement("template");
  template.innerHTML = String(html);

  template.content.childNodes.forEach((node) => {
    if (node.nodeType !== 1) return;

    let element;
    if (node.tagName === "SCRIPT") {
      element = document.createElement("script");
      Array.from(node.attributes).forEach((attribute) => {
        element.setAttribute(attribute.name, attribute.value);
      });
      element.text = node.textContent || "";
    } else {
      element = node.cloneNode(true);
    }

    element.setAttribute("data-replica-code", "1");
    parent.appendChild(element);
    added.push(element);
  });

  return added;
}

// GTM executes its tags from gtm.js. When the replica's dedicated Meta Pixel
// box is configured, suppress fbq calls originating from GTM while allowing
// calls from the dedicated Meta Pixel script and other page scripts.
function isGtmMetaPixelCall() {
  const stack = new Error().stack || "";
  return /googletagmanager\.com\/gtm\.js|(?:^|[\\/])gtm\.js(?:[?#:]|$)/i.test(stack);
}

function forwardFunctionProperty(target, source, property) {
  try {
    Object.defineProperty(target, property, {
      configurable: true,
      enumerable: property in source,
      get() {
        return source[property];
      },
      set(value) {
        source[property] = value;
      },
    });
  } catch {
    target[property] = source[property];
  }
}

function installReplicaMetaPixelGuard() {
  const existingState = window[META_PIXEL_GUARD_KEY];
  if (existingState?.installed) {
    existingState.active = true;
    return existingState;
  }

  const hadOriginalFbq = typeof window.fbq === "function";
  const originalFbq = hadOriginalFbq ? window.fbq : null;
  const hadOriginalFbqAlias = Object.prototype.hasOwnProperty.call(window, "_fbq");
  const originalFbqAlias = window._fbq;

  const state = {
    installed: true,
    active: true,
    hadOriginalFbq,
    originalFbq,
    hadOriginalFbqAlias,
    originalFbqAlias,
    guardedFbq: null,
  };

  const guardedFbq = function (...args) {
    if (state.active && isGtmMetaPixelCall()) return undefined;

    if (originalFbq) {
      return originalFbq.apply(this, args);
    }

    if (guardedFbq.callMethod) {
      return guardedFbq.callMethod.apply(guardedFbq, args);
    }

    guardedFbq.queue.push(args);
    return undefined;
  };

  if (originalFbq) {
    ["callMethod", "queue", "loaded", "version", "agent"].forEach((property) => {
      forwardFunctionProperty(guardedFbq, originalFbq, property);
    });
  } else {
    guardedFbq.queue = [];
    guardedFbq.loaded = true;
    guardedFbq.version = "2.0";
  }

  // Keep the standard Meta Pixel API shape while routing all calls through the guard.
  guardedFbq.push = guardedFbq;
  guardedFbq.__hciReplicaMetaPixelGuarded = true;
  state.guardedFbq = guardedFbq;

  window.fbq = guardedFbq;
  window._fbq = guardedFbq;
  window[META_PIXEL_GUARD_KEY] = state;

  return state;
}

function ensureMetaPixelSdk() {
  const sdkAlreadyPresent = Array.from(document.scripts).some((script) =>
    /connect\.facebook\.net\/.*fbevents\.js/i.test(script.src || "")
  );
  if (sdkAlreadyPresent) return null;

  const script = document.createElement("script");
  script.async = true;
  script.src = META_PIXEL_SDK_URL;
  script.setAttribute("data-replica-code", "1");
  document.head.appendChild(script);
  return script;
}

function removeReplicaMetaPixelGuard(state) {
  if (!state || window[META_PIXEL_GUARD_KEY] !== state) return;

  // Stop suppressing GTM as soon as this replica unmounts. This keeps the
  // original website's tracking behaviour unchanged during client navigation.
  state.active = false;

  if (window.fbq === state.guardedFbq) {
    if (state.hadOriginalFbq) window.fbq = state.originalFbq;
    else delete window.fbq;
  }

  if (window._fbq === state.guardedFbq) {
    if (state.hadOriginalFbqAlias) window._fbq = state.originalFbqAlias;
    else delete window._fbq;
  }

  delete window[META_PIXEL_GUARD_KEY];
}

export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
  const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
  const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

  // Important replica-only behaviour (same rules as every other integration, see utils/trackingDefaults.js):
  // - Meta Pixel toggle ON + your own code in the box: that code is used.
  // - Meta Pixel toggle ON + empty box: the website's default Meta Pixel is used.
  // - In both ON cases a Meta Pixel inside GTM is blocked, so the same pixel is never sent twice.
  // - Meta Pixel toggle OFF: no pixel from this box and GTM is left untouched.
  const metaPixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
  const metaPixelCode = String(metaPixel.code || "");
  const hasMetaPixelCode = metaPixelCode.trim().length > 0;
  const googleOn = google.source === "custom" || google.source === "default";

  useEffect(() => {
    let metaPixelGuardState = null;

    // Install before injecting header code or GTM so the GTM Pixel tag cannot
    // initialize or send events before the dedicated CMS Pixel code runs.
    if (hasMetaPixelCode) {
      metaPixelGuardState = installReplicaMetaPixelGuard();
    }

    const nodes = [
      ...inject(headCode, document.head),
      ...inject(google.code, document.head),
      ...inject(metaPixelCode, document.head),
      ...inject(bodyCode, document.body),
      ...inject(capi.code, document.body),
    ];

    // The standard Meta Pixel snippet sees the guarded fbq stub and therefore
    // skips its own bootstrap loader. Load the SDK once while retaining the
    // snippet's queued init/PageView calls.
    if (hasMetaPixelCode) {
      const sdkNode = ensureMetaPixelSdk();
      if (sdkNode) nodes.push(sdkNode);
    }

    if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

    return () => {
      nodes.forEach((node) => {
        if (node.parentNode) node.parentNode.removeChild(node);
      });
      document.documentElement.removeAttribute(DATALAYER_ATTR);
      removeReplicaMetaPixelGuard(metaPixelGuardState);
    };
  }, [headCode, bodyCode, google.code, capi.code, metaPixelCode, hasMetaPixelCode, googleOn]);

  return null;
}
