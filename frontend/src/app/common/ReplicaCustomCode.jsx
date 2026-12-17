// // // // // "use client";

// // // // // import { useEffect } from "react";

// // // // // // Adds the custom header / body codes saved for ONE replica (CMS > Landing Page Replicas).
// // // // // // Both are empty by default, so a new replica loads no pixel, conversion or analytics code at all.
// // // // // // <script> tags are re-created so the browser actually runs them.
// // // // // function inject(html, parent) {
// // // // //   const added = [];
// // // // //   if (!html || !html.trim()) return added;
// // // // //   const template = document.createElement("template");
// // // // //   template.innerHTML = html;
// // // // //   template.content.childNodes.forEach((node) => {
// // // // //     if (node.nodeType !== 1) return;
// // // // //     let el = node;
// // // // //     if (node.tagName === "SCRIPT") {
// // // // //       el = document.createElement("script");
// // // // //       Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
// // // // //       el.text = node.textContent || "";
// // // // //     } else {
// // // // //       el = node.cloneNode(true);
// // // // //     }
// // // // //     el.setAttribute("data-replica-code", "1");
// // // // //     parent.appendChild(el);
// // // // //     added.push(el);
// // // // //   });
// // // // //   return added;
// // // // // }

// // // // // export default function ReplicaCustomCode({ headCode = "", bodyCode = "" }) {
// // // // //   useEffect(() => {
// // // // //     const nodes = [...inject(headCode, document.head), ...inject(bodyCode, document.body)];
// // // // //     return () => nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
// // // // //   }, [headCode, bodyCode]);

// // // // //   return null;
// // // // // }




// // // // "use client";

// // // // import { useEffect } from "react";

// // // // // Run CMS-provided HTML/JS on this replica only. Script elements are recreated
// // // // // because assigning innerHTML alone does not execute scripts.
// // // // function inject(html, parent) {
// // // //   const added = [];
// // // //   if (!html || !String(html).trim()) return added;

// // // //   const template = document.createElement("template");
// // // //   template.innerHTML = String(html);

// // // //   template.content.childNodes.forEach((node) => {
// // // //     if (node.nodeType !== 1) return;
// // // //     let element;

// // // //     if (node.tagName === "SCRIPT") {
// // // //       element = document.createElement("script");
// // // //       Array.from(node.attributes).forEach((attribute) => {
// // // //         element.setAttribute(attribute.name, attribute.value);
// // // //       });
// // // //       element.text = node.textContent || "";
// // // //     } else {
// // // //       element = node.cloneNode(true);
// // // //     }

// // // //     element.setAttribute("data-replica-code", "1");
// // // //     parent.appendChild(element);
// // // //     added.push(element);
// // // //   });

// // // //   return added;
// // // // }

// // // // const enabled = (value) => value === true || value === 1 || value === "1" || value === "true";

// // // // export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
// // // //   const googleAnalyticsEnabled = enabled(tracking.googleAnalyticsEnabled);
// // // //   const metaPixelEnabled = enabled(tracking.metaPixelEnabled);
// // // //   const conversionApiEnabled = enabled(tracking.conversionApiEnabled);
// // // //   const googleAnalyticsCode = tracking.googleAnalyticsCode || "";
// // // //   const metaPixelCode = tracking.metaPixelCode || "";
// // // //   const conversionApiCode = tracking.conversionApiCode || "";

// // // //   useEffect(() => {
// // // //     const nodes = [
// // // //       ...inject(headCode, document.head),
// // // //       ...(googleAnalyticsEnabled ? inject(googleAnalyticsCode, document.head) : []),
// // // //       ...(metaPixelEnabled ? inject(metaPixelCode, document.head) : []),
// // // //       ...inject(bodyCode, document.body),
// // // //       ...(conversionApiEnabled ? inject(conversionApiCode, document.body) : []),
// // // //     ];

// // // //     return () => {
// // // //       nodes.forEach((node) => {
// // // //         if (node.parentNode) node.parentNode.removeChild(node);
// // // //       });
// // // //     };
// // // //   }, [
// // // //     headCode,
// // // //     bodyCode,
// // // //     googleAnalyticsEnabled,
// // // //     googleAnalyticsCode,
// // // //     metaPixelEnabled,
// // // //     metaPixelCode,
// // // //     conversionApiEnabled,
// // // //     conversionApiCode,
// // // //   ]);

// // // //   return null;
// // // // }




// // // // "use client";

// // // // import { useEffect } from "react";

// // // // // Adds the custom header / body codes saved for ONE replica (CMS > Landing Page Replicas).
// // // // // Both are empty by default, so a new replica loads no pixel, conversion or analytics code at all.
// // // // // <script> tags are re-created so the browser actually runs them.
// // // // function inject(html, parent) {
// // // //   const added = [];
// // // //   if (!html || !html.trim()) return added;
// // // //   const template = document.createElement("template");
// // // //   template.innerHTML = html;
// // // //   template.content.childNodes.forEach((node) => {
// // // //     if (node.nodeType !== 1) return;
// // // //     let el = node;
// // // //     if (node.tagName === "SCRIPT") {
// // // //       el = document.createElement("script");
// // // //       Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
// // // //       el.text = node.textContent || "";
// // // //     } else {
// // // //       el = node.cloneNode(true);
// // // //     }
// // // //     el.setAttribute("data-replica-code", "1");
// // // //     parent.appendChild(el);
// // // //     added.push(el);
// // // //   });
// // // //   return added;
// // // // }

// // // // export default function ReplicaCustomCode({ headCode = "", bodyCode = "" }) {
// // // //   useEffect(() => {
// // // //     const nodes = [...inject(headCode, document.head), ...inject(bodyCode, document.body)];
// // // //     return () => nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
// // // //   }, [headCode, bodyCode]);

// // // //   return null;
// // // // }




// // // "use client";

// // // import { useEffect } from "react";
// // // import { resolveTracking, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";

// // // // Attribute set on <html> while the Google integration is ON for this replica.
// // // // The lead form checks it so its `lead_form_submit` dataLayer event still reaches GTM / GA.
// // // const DATALAYER_ATTR = "data-replica-datalayer";

// // // // Run CMS-provided HTML/JS on this replica only. Script elements are recreated
// // // // because assigning innerHTML alone does not execute scripts.
// // // function inject(html, parent) {
// // //   const added = [];
// // //   if (!html || !String(html).trim()) return added;

// // //   const template = document.createElement("template");
// // //   template.innerHTML = String(html);

// // //   template.content.childNodes.forEach((node) => {
// // //     if (node.nodeType !== 1) return;
// // //     let element;

// // //     if (node.tagName === "SCRIPT") {
// // //       element = document.createElement("script");
// // //       Array.from(node.attributes).forEach((attribute) => {
// // //         element.setAttribute(attribute.name, attribute.value);
// // //       });
// // //       element.text = node.textContent || "";
// // //     } else {
// // //       element = node.cloneNode(true);
// // //     }

// // //     element.setAttribute("data-replica-code", "1");
// // //     parent.appendChild(element);
// // //     added.push(element);
// // //   });

// // //   return added;
// // // }

// // // // Per integration (see utils/trackingDefaults.js -> resolveTracking):
// // // //   toggle OFF                      -> nothing loads
// // // //   toggle ON  + code in the CMS    -> that code loads
// // // //   toggle ON  + code box empty     -> the website's own default loads (Google / Meta Pixel)
// // // //   Conversions API, ON + empty     -> nothing loads (the website has no default for it)

// // // function guardMetaPixel(ownCode) {
// // //   const ownsSitePixel = new RegExp(`['"]init['"]\\s*,\\s*['"]${SITE_META_PIXEL_ID}['"]`).test(ownCode);
// // //   window.__hciBlockedPixel = ownsSitePixel ? null : SITE_META_PIXEL_ID;

// // //   if (window.fbq) return;

// // //   const started = new Set();
// // //   const fbq = function (...args) {
// // //     const [command, id] = args;
// // //     if (/^(init|trackSingle|trackSingleCustom)$/.test(command) && String(id) === window.__hciBlockedPixel) return;
// // //     if (command === "set" && String(args[3]) === window.__hciBlockedPixel) return;
// // //     if (command === "init") {
// // //       if (started.has(String(id))) return;
// // //       started.add(String(id));
// // //     }
// // //     fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
// // //   };
// // //   fbq.push = fbq;
// // //   fbq.loaded = true;
// // //   fbq.version = "2.0";
// // //   fbq.queue = [];
// // //   window.fbq = fbq;
// // //   window._fbq = window._fbq || fbq;

// // //   const script = document.createElement("script");
// // //   script.async = true;
// // //   script.src = "https://connect.facebook.net/en_US/fbevents.js";
// // //   document.head.appendChild(script);
// // // }

// // // export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
// // //   const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
// // //   const pixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
// // //   const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

// // //   const googleOn = google.source === "custom" || google.source === "default";

// // //   useEffect(() => {
// // //     if (pixel.code) guardMetaPixel(pixel.code);
// // //     const nodes = [
// // //       ...inject(headCode, document.head),
// // //       ...inject(google.code, document.head),
// // //       ...inject(pixel.code, document.head),
// // //       ...inject(bodyCode, document.body),
// // //       ...inject(capi.code, document.body),
// // //     ];

// // //     if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

// // //     return () => {
// // //       nodes.forEach((node) => {
// // //         if (node.parentNode) node.parentNode.removeChild(node);
// // //       });
// // //       document.documentElement.removeAttribute(DATALAYER_ATTR);
// // //       window.__hciBlockedPixel = null;
// // //     };
// // //   }, [headCode, bodyCode, google.code, pixel.code, capi.code, googleOn]);

// // //   return null;
// // // }




// // "use client";

// // import { useEffect } from "react";
// // import { resolveTracking, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";

// // // Attribute set on <html> while the Google integration is ON for this replica.
// // // The lead form checks it so its `lead_form_submit` dataLayer event still reaches GTM / GA.
// // const DATALAYER_ATTR = "data-replica-datalayer";
// // const META_PIXEL_GUARD_KEY = "__hciReplicaMetaPixelGuard";
// // const META_PIXEL_SDK_URL = "https://connect.facebook.net/en_US/fbevents.js";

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

// // // GTM executes its tags from gtm.js. When the replica's dedicated Meta Pixel
// // // box is configured, suppress fbq calls originating from GTM while allowing
// // // calls from the dedicated Meta Pixel script and other page scripts.
// // function isGtmMetaPixelCall() {
// //   const stack = new Error().stack || "";
// //   return /googletagmanager\.com\/gtm\.js|(?:^|[\\/])gtm\.js(?:[?#:]|$)/i.test(stack);
// // }

// // function isSitePixelCall(args) {
// //   const [command, first, , fourth] = args;
// //   const id = /^(init|trackSingle|trackSingleCustom)$/.test(command) ? first : command === "set" ? fourth : null;
// //   return id != null && String(id) === SITE_META_PIXEL_ID;
// // }

// // function ownsSitePixel(code) {
// //   return new RegExp(`['"]init['"]\\s*,\\s*['"]${SITE_META_PIXEL_ID}['"]`).test(code);
// // }

// // function forwardFunctionProperty(target, source, property) {
// //   try {
// //     Object.defineProperty(target, property, {
// //       configurable: true,
// //       enumerable: property in source,
// //       get() {
// //         return source[property];
// //       },
// //       set(value) {
// //         source[property] = value;
// //       },
// //     });
// //   } catch {
// //     target[property] = source[property];
// //   }
// // }

// // function installReplicaMetaPixelGuard(ownCode) {
// //   const existingState = window[META_PIXEL_GUARD_KEY];
// //   if (existingState?.installed) {
// //     existingState.active = true;
// // existingState.blockSitePixel = !ownsSitePixel(ownCode);
// //     return existingState;
// //   }

// //   const hadOriginalFbq = typeof window.fbq === "function";
// //   const originalFbq = hadOriginalFbq ? window.fbq : null;
// //   const hadOriginalFbqAlias = Object.prototype.hasOwnProperty.call(window, "_fbq");
// //   const originalFbqAlias = window._fbq;

// //   const state = {
// //     installed: true,
// // blockSitePixel: !ownsSitePixel(ownCode),
// //     active: true,
// //     hadOriginalFbq,
// //     originalFbq,
// //     hadOriginalFbqAlias,
// //     originalFbqAlias,
// //     guardedFbq: null,
// //   };

// //   const guardedFbq = function (...args) {
// //     if (state.active && (isGtmMetaPixelCall() || (state.blockSitePixel && isSitePixelCall(args)))) return undefined;

// //     if (originalFbq) {
// //       return originalFbq.apply(this, args);
// //     }

// //     if (guardedFbq.callMethod) {
// //       return guardedFbq.callMethod.apply(guardedFbq, args);
// //     }

// //     guardedFbq.queue.push(args);
// //     return undefined;
// //   };

// //   if (originalFbq) {
// //     ["callMethod", "queue", "loaded", "version", "agent"].forEach((property) => {
// //       forwardFunctionProperty(guardedFbq, originalFbq, property);
// //     });
// //   } else {
// //     guardedFbq.queue = [];
// //     guardedFbq.loaded = true;
// //     guardedFbq.version = "2.0";
// //   }

// //   // Keep the standard Meta Pixel API shape while routing all calls through the guard.
// //   guardedFbq.push = guardedFbq;
// //   guardedFbq.__hciReplicaMetaPixelGuarded = true;
// //   state.guardedFbq = guardedFbq;

// //   window.fbq = guardedFbq;
// //   window._fbq = guardedFbq;
// //   window[META_PIXEL_GUARD_KEY] = state;

// //   return state;
// // }

// // function ensureMetaPixelSdk() {
// //   const sdkAlreadyPresent = Array.from(document.scripts).some((script) =>
// //     /connect\.facebook\.net\/.*fbevents\.js/i.test(script.src || "")
// //   );
// //   if (sdkAlreadyPresent) return null;

// //   const script = document.createElement("script");
// //   script.async = true;
// //   script.src = META_PIXEL_SDK_URL;
// //   script.setAttribute("data-replica-code", "1");
// //   document.head.appendChild(script);
// //   return script;
// // }

// // function removeReplicaMetaPixelGuard(state) {
// //   if (!state || window[META_PIXEL_GUARD_KEY] !== state) return;

// //   // Stop suppressing GTM as soon as this replica unmounts. This keeps the
// //   // original website's tracking behaviour unchanged during client navigation.
// //   state.active = false;

// //   if (window.fbq === state.guardedFbq) {
// //     if (state.hadOriginalFbq) window.fbq = state.originalFbq;
// //     else delete window.fbq;
// //   }

// //   if (window._fbq === state.guardedFbq) {
// //     if (state.hadOriginalFbqAlias) window._fbq = state.originalFbqAlias;
// //     else delete window._fbq;
// //   }

// //   delete window[META_PIXEL_GUARD_KEY];
// // }

// // export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
// //   const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
// //   const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

// //   // Important replica-only behaviour (same rules as every other integration, see utils/trackingDefaults.js):
// //   // - Meta Pixel toggle ON + your own code in the box: that code is used.
// //   // - Meta Pixel toggle ON + empty box: the website's default Meta Pixel is used.
// //   // - In both ON cases a Meta Pixel inside GTM is blocked, so the same pixel is never sent twice.
// //   // - Meta Pixel toggle OFF: no pixel from this box and GTM is left untouched.
// //   const metaPixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
// //   const metaPixelCode = String(metaPixel.code || "");
// //   const hasMetaPixelCode = metaPixelCode.trim().length > 0;
// //   const googleOn = google.source === "custom" || google.source === "default";

// //   useEffect(() => {
// //     let metaPixelGuardState = null;

// //     // Install before injecting header code or GTM so the GTM Pixel tag cannot
// //     // initialize or send events before the dedicated CMS Pixel code runs.
// //     if (hasMetaPixelCode) {
// //       metaPixelGuardState = installReplicaMetaPixelGuard(metaPixelCode);
// //     }

// //     const nodes = [
// //       ...inject(headCode, document.head),
// //       ...inject(google.code, document.head),
// //       ...inject(metaPixelCode, document.head),
// //       ...inject(bodyCode, document.body),
// //       ...inject(capi.code, document.body),
// //     ];

// //     // The standard Meta Pixel snippet sees the guarded fbq stub and therefore
// //     // skips its own bootstrap loader. Load the SDK once while retaining the
// //     // snippet's queued init/PageView calls.
// //     if (hasMetaPixelCode) {
// //       const sdkNode = ensureMetaPixelSdk();
// //       if (sdkNode) nodes.push(sdkNode);
// //     }

// //     if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

// //     return () => {
// //       nodes.forEach((node) => {
// //         if (node.parentNode) node.parentNode.removeChild(node);
// //       });
// //       document.documentElement.removeAttribute(DATALAYER_ATTR);
// //       removeReplicaMetaPixelGuard(metaPixelGuardState);
// //     };
// //   }, [headCode, bodyCode, google.code, capi.code, metaPixelCode, hasMetaPixelCode, googleOn]);

// //   return null;
// // }




// "use client";

// import { useEffect, useRef } from "react";
// import { usePathname } from "next/navigation";
// import { resolveTracking, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";
// import { extractMetaPixelId } from "@/utils/metaPixelSnippet";

// const DATALAYER_ATTR = "data-replica-datalayer";
// const REPLICA_PAGE_ATTR = "data-hci-replica-page";
// const META_PIXEL_RUNTIME_KEY = "__hciMetaPixelRuntime";
// const META_PIXEL_DISPATCHER_KEY = "__hciMetaPixelDispatcher";
// const META_PIXEL_SDK_URL = "https://connect.facebook.net/en_US/fbevents.js";
// const PIXEL_EVENT_COMMANDS = new Set([
//   "track",
//   "trackCustom",
//   "trackSingle",
//   "trackSingleCustom",
// ]);

// /** Recreate script tags because scripts inserted with innerHTML do not run. */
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

// function createFbqStub() {
//   const stub = function (...args) {
//     if (stub.callMethod) return stub.callMethod.apply(stub, args);
//     stub.queue.push(args);
//     return undefined;
//   };
//   stub.push = stub;
//   stub.loaded = true;
//   stub.version = "2.0";
//   stub.queue = [];
//   return stub;
// }

// function forwardProperty(target, source, property) {
//   try {
//     Object.defineProperty(target, property, {
//       configurable: true,
//       enumerable: property in source,
//       get() {
//         const value = source[property];
//         return typeof value === "function" ? value.bind(source) : value;
//       },
//       set(value) {
//         source[property] = value;
//       },
//     });
//   } catch {
//     target[property] = source[property];
//   }
// }

// function getRuntime() {
//   if (!window[META_PIXEL_RUNTIME_KEY]) {
//     window[META_PIXEL_RUNTIME_KEY] = { initializedIds: new Set() };
//   }
//   return window[META_PIXEL_RUNTIME_KEY];
// }

// function seedInitializedIds(runtime, baseFbq) {
//   try {
//     const pixels = baseFbq?.getState?.()?.pixels || [];
//     pixels.forEach((pixel) => {
//       if (pixel?.id) runtime.initializedIds.add(String(pixel.id));
//     });
//   } catch {
//     // The SDK may not be ready yet; the queued init calls are tracked below.
//   }
// }

// function isGtmMetaPixelCall() {
//   // The GTM exception documented in README is the primary protection. This is
//   // an additional best-effort guard for GTM Custom HTML tags that still call fbq.
//   const stack = new Error().stack || "";
//   return /googletagmanager\.com\/gtm\.js|(?:^|[\\/])gtm\.js(?:[?#:]|$)/i.test(stack);
// }

// /**
//  * Install one persistent fbq dispatcher. On replica routes it allows only the
//  * selected CMS Pixel ID; outside replicas it routes generic events only to the
//  * global site Pixel so a Pixel left initialized during SPA navigation cannot
//  * receive events for another route.
//  */
// function installPixelDispatcher(pixelId) {
//   const existing = window[META_PIXEL_DISPATCHER_KEY];
//   if (existing?.installed) {
//     existing.active = true;
//     existing.pixelId = pixelId || null;
//     return existing;
//   }

//   const runtime = getRuntime();
//   const baseFbq = typeof window.fbq === "function" ? window.fbq : createFbqStub();
//   seedInitializedIds(runtime, baseFbq);

//   // On SPA navigation the root site's Pixel may already have queued commands
//   // while fbevents.js is still loading. Remove queued init/broadcast commands
//   // for non-owner IDs before the SDK drains them on the replica route.
//   if (Array.isArray(baseFbq.queue)) {
//     baseFbq.queue = baseFbq.queue.filter((queuedArgs) => {
//       const [command, queuedId] = queuedArgs || [];
//       const selectedId = pixelId ? String(pixelId) : "";

//       if (command === "init") return selectedId && String(queuedId) === selectedId;
//       if (command === "track" || command === "trackCustom") return false;
//       if (command === "trackSingle" || command === "trackSingleCustom") {
//         return selectedId && String(queuedId) === selectedId;
//       }
//       if (command === "set" && queuedArgs.length > 3) {
//         return selectedId && String(queuedArgs[3]) === selectedId;
//       }
//       return true;
//     });
//   }

//   const hadFbq = typeof window.fbq === "function";
//   const hadFbqAlias = Object.prototype.hasOwnProperty.call(window, "_fbq");
//   const previousFbqAlias = window._fbq;

//   const state = {
//     installed: true,
//     active: true,
//     pixelId: pixelId || null,
//     baseFbq,
//     hadFbq,
//     hadFbqAlias,
//     previousFbqAlias,
//     dispatcher: null,
//   };

//   const callBase = (args) => baseFbq.apply(window, args);

//   const dispatcher = function (...args) {
//     const [command, requestedId] = args;
//     const ownerPixelId = state.active ? state.pixelId : SITE_META_PIXEL_ID;

//     if (state.active && isGtmMetaPixelCall()) return undefined;

//     // No Meta Pixel is enabled/configured on this replica.
//     if (state.active && !ownerPixelId && (command === "init" || PIXEL_EVENT_COMMANDS.has(command))) {
//       return undefined;
//     }

//     if (command === "init") {
//       if (!ownerPixelId || String(requestedId) !== String(ownerPixelId)) return undefined;
//       const id = String(ownerPixelId);
//       if (runtime.initializedIds.has(id)) return undefined;
//       runtime.initializedIds.add(id);
//       return callBase(args);
//     }

//     if (command === "track" || command === "trackCustom") {
//       if (!ownerPixelId) return undefined;
//       const scopedCommand = command === "track" ? "trackSingle" : "trackSingleCustom";
//       return callBase([scopedCommand, ownerPixelId, ...args.slice(1)]);
//     }

//     if (command === "trackSingle" || command === "trackSingleCustom") {
//       if (!ownerPixelId || String(requestedId) !== String(ownerPixelId)) return undefined;
//       return callBase(args);
//     }

//     // Pixel-specific `set` calls use the fourth argument as the target ID.
//     if (command === "set" && args.length > 3 && String(args[3]) !== String(ownerPixelId)) {
//       return undefined;
//     }

//     return callBase(args);
//   };

//   ["callMethod", "queue", "loaded", "version", "agent", "getState"].forEach((property) => {
//     forwardProperty(dispatcher, baseFbq, property);
//   });
//   dispatcher.push = dispatcher;
//   dispatcher.__hciReplicaPixelDispatcher = true;
//   state.dispatcher = dispatcher;

//   window.fbq = dispatcher;
//   window._fbq = dispatcher;
//   window[META_PIXEL_DISPATCHER_KEY] = state;

//   return state;
// }

// function ensureMetaPixelSdk() {
//   const alreadyLoaded = Array.from(document.scripts).some((script) =>
//     /connect\.facebook\.net\/.*fbevents\.js/i.test(script.src || "")
//   );
//   if (alreadyLoaded) return;

//   const script = document.createElement("script");
//   script.async = true;
//   script.src = META_PIXEL_SDK_URL;
//   script.setAttribute("data-hci-meta-pixel-sdk", "1");
//   document.head.appendChild(script);
// }

// function setGtmReplicaContext(pixelId) {
//   document.documentElement.setAttribute(REPLICA_PAGE_ATTR, "1");

//   // GTM loads asynchronously. Push this state before its script is injected so
//   // Page View / Initialization triggers can read it on their first event.
//   window.dataLayer = window.dataLayer || [];
//   window.dataLayer.push({
//     hci_replica_page: true,
//     hci_replica_meta_pixel_id: pixelId || "",
//     event: "hci_replica_tracking_ready",
//   });
// }

// function clearGtmReplicaContext() {
//   document.documentElement.removeAttribute(REPLICA_PAGE_ATTR);
//   window.dataLayer = window.dataLayer || [];
//   window.dataLayer.push({
//     hci_replica_page: false,
//     hci_replica_meta_pixel_id: "",
//     event: "hci_replica_tracking_released",
//   });
// }

// function initializeReplicaPixel(pixelId, pathname, lastPageViewRef) {
//   const state = installPixelDispatcher(pixelId);
//   const runtime = getRuntime();

//   ensureMetaPixelSdk();

//   const normalizedId = String(pixelId);
//   // if (!runtime.initializedIds.has(normalizedId)) {
//   //   window.fbq("init", normalizedId);
//   // }

//     if (!runtime.initializedIds.has(normalizedId)) {
//     window.fbq("set", "autoConfig", false, normalizedId);
//     window.fbq("init", normalizedId);
//   }

//   // Target the PageView to the CMS ID only. This avoids broadcasting to any
//   // global Pixel that may have been initialized earlier during SPA navigation.
//   const token = `${normalizedId}:${pathname}`;
//   if (lastPageViewRef.current !== token) {
//     window.fbq("trackSingle", normalizedId, "PageView");
//     lastPageViewRef.current = token;
//   }

//   return state;
// }

// function releasePixelDispatcher(state) {
//   if (!state || window[META_PIXEL_DISPATCHER_KEY] !== state) return;

//   // Meta does not expose a supported API to unregister a Pixel from the SDK.
//   // Keep the dispatcher, but return ownership to the global Pixel for the next
//   // ordinary website route. This prevents stale replica events being broadcast.
//   state.active = false;
//   state.pixelId = SITE_META_PIXEL_ID;

//   // If this replica had Pixel disabled, the SDK might not have been loaded.
//   // Load it now so the root MetaPixel component can initialize the site Pixel
//   // after navigation away from the replica.
//   ensureMetaPixelSdk();
// }

// export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
//   const pathname = usePathname() || "/";
//   const lastPageViewRef = useRef("");
//   const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
//   const pixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
//   const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

//   const metaPixelCode = String(pixel.code || "");
//   const metaPixelId = extractMetaPixelId(metaPixelCode, {
//     globalPixelId: SITE_META_PIXEL_ID,
//   });
//   // const pixelIsConfigured = pixel.source === "custom" || pixel.source === "default";
//   // const googleOn = google.source === "custom" || google.source === "default";

//   const pixelIsConfigured = pixel.source === "custom";
// const googleOn = google.source === "custom";

//   useEffect(() => {
//     // Install the dispatcher before any CMS-provided code or GTM can run.
//     const dispatcherState = installPixelDispatcher(
//       pixelIsConfigured && metaPixelId ? metaPixelId : null
//     );

//     // Mark the replica in the dataLayer before injecting the default/custom GTM
//     // snippet. Configure the GTM Meta tag exception as described in README.
//     setGtmReplicaContext(metaPixelId);

//     if (pixelIsConfigured && metaPixelId) {
//       initializeReplicaPixel(metaPixelId, pathname, lastPageViewRef);
//     } else if (pixelIsConfigured && metaPixelCode.trim()) {
//       console.error(
//         "[HCI tracking] Replica Meta Pixel snippet is ambiguous or invalid. No Pixel was initialized; check that the CMS snippet contains exactly one fbq('init', 'PIXEL_ID') call."
//       );
//     }

//     const nodes = [
//       ...inject(headCode, document.head),
//       ...inject(google.code, document.head),
//       ...inject(bodyCode, document.body),
//       ...inject(capi.code, document.body),
//     ];

//     if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

//     return () => {
//       nodes.forEach((node) => {
//         if (node.parentNode) node.parentNode.removeChild(node);
//       });
//       document.documentElement.removeAttribute(DATALAYER_ATTR);
//       clearGtmReplicaContext();
//       releasePixelDispatcher(dispatcherState);
//     };
//   }, [
//     headCode,
//     bodyCode,
//     google.code,
//     capi.code,
//     pixel.source,
//     pixelIsConfigured,
//     metaPixelCode,
//     metaPixelId,
//     googleOn,
//     pathname,
//   ]);

//   return null;
// }




"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { resolveTracking, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";
import { extractMetaPixelId } from "@/utils/metaPixelSnippet";

const DATALAYER_ATTR = "data-replica-datalayer";
const REPLICA_PAGE_ATTR = "data-hci-replica-page";
const META_PIXEL_RUNTIME_KEY = "__hciMetaPixelRuntime";
const META_PIXEL_DISPATCHER_KEY = "__hciMetaPixelDispatcher";
const META_PIXEL_SDK_URL = "https://connect.facebook.net/en_US/fbevents.js";
const PIXEL_EVENT_COMMANDS = new Set([
  "track",
  "trackCustom",
  "trackSingle",
  "trackSingleCustom",
]);

const LANDING_ALLOWED_PIXEL_EVENTS = new Set(["PageView", "Lead"]);

function isAllowedPixelEvent(allowedEvents, command, args) {
  if (!allowedEvents) return true;
  const name = command === "track" || command === "trackCustom" ? args[1] : args[2];
  return allowedEvents.has(String(name));
}

/** Recreate script tags because scripts inserted with innerHTML do not run. */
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

function createFbqStub() {
  const stub = function (...args) {
    if (stub.callMethod) return stub.callMethod.apply(stub, args);
    stub.queue.push(args);
    return undefined;
  };
  stub.push = stub;
  stub.loaded = true;
  stub.version = "2.0";
  stub.queue = [];
  return stub;
}

function forwardProperty(target, source, property) {
  try {
    Object.defineProperty(target, property, {
      configurable: true,
      enumerable: property in source,
      get() {
        const value = source[property];
        return typeof value === "function" ? value.bind(source) : value;
      },
      set(value) {
        source[property] = value;
      },
    });
  } catch {
    target[property] = source[property];
  }
}

function getRuntime() {
  if (!window[META_PIXEL_RUNTIME_KEY]) {
    window[META_PIXEL_RUNTIME_KEY] = { initializedIds: new Set() };
  }
  return window[META_PIXEL_RUNTIME_KEY];
}

function seedInitializedIds(runtime, baseFbq) {
  try {
    const pixels = baseFbq?.getState?.()?.pixels || [];
    pixels.forEach((pixel) => {
      if (pixel?.id) runtime.initializedIds.add(String(pixel.id));
    });
  } catch {
    // The SDK may not be ready yet; the queued init calls are tracked below.
  }
}

function isGtmMetaPixelCall() {
  // The GTM exception documented in README is the primary protection. This is
  // an additional best-effort guard for GTM Custom HTML tags that still call fbq.
  const stack = new Error().stack || "";
  return /googletagmanager\.com\/gtm\.js|(?:^|[\\/])gtm\.js(?:[?#:]|$)/i.test(stack);
}

/**
 * Install one persistent fbq dispatcher. On replica routes it allows only the
 * selected CMS Pixel ID; outside replicas it routes generic events only to the
 * global site Pixel so a Pixel left initialized during SPA navigation cannot
 * receive events for another route.
 */
function installPixelDispatcher(pixelId, allowedEvents) {
  const existing = window[META_PIXEL_DISPATCHER_KEY];
  if (existing?.installed) {
    existing.active = true;
    existing.pixelId = pixelId || null;
if (allowedEvents !== undefined) existing.allowedEvents = allowedEvents;
    return existing;
  }

  const runtime = getRuntime();
  const baseFbq = typeof window.fbq === "function" ? window.fbq : createFbqStub();
  seedInitializedIds(runtime, baseFbq);

  // On SPA navigation the root site's Pixel may already have queued commands
  // while fbevents.js is still loading. Remove queued init/broadcast commands
  // for non-owner IDs before the SDK drains them on the replica route.
  if (Array.isArray(baseFbq.queue)) {
    baseFbq.queue = baseFbq.queue.filter((queuedArgs) => {
      const [command, queuedId] = queuedArgs || [];
      const selectedId = pixelId ? String(pixelId) : "";

      if (command === "init") return selectedId && String(queuedId) === selectedId;
      if (command === "track" || command === "trackCustom") return false;
      if (command === "trackSingle" || command === "trackSingleCustom") {
        return selectedId && String(queuedId) === selectedId;
      }
      if (command === "set" && queuedArgs.length > 3) {
        return selectedId && String(queuedArgs[3]) === selectedId;
      }
      return true;
    });
  }

  const hadFbq = typeof window.fbq === "function";
  const hadFbqAlias = Object.prototype.hasOwnProperty.call(window, "_fbq");
  const previousFbqAlias = window._fbq;

  const state = {
    installed: true,
    active: true,
    pixelId: pixelId || null,
    allowedEvents: allowedEvents || null,
    baseFbq,
    hadFbq,
    hadFbqAlias,
    previousFbqAlias,
    dispatcher: null,
  };

  const callBase = (args) => baseFbq.apply(window, args);

  const dispatcher = function (...args) {
    const [command, requestedId] = args;
    const ownerPixelId = state.active ? state.pixelId : SITE_META_PIXEL_ID;

    if (state.active && isGtmMetaPixelCall()) return undefined;

    // No Meta Pixel is enabled/configured on this replica.
    if (state.active && !ownerPixelId && (command === "init" || PIXEL_EVENT_COMMANDS.has(command))) {
      return undefined;
    }

    if (state.active && PIXEL_EVENT_COMMANDS.has(command) && !isAllowedPixelEvent(state.allowedEvents, command, args)) {
  return undefined;
}

    if (command === "init") {
      if (!ownerPixelId || String(requestedId) !== String(ownerPixelId)) return undefined;
      const id = String(ownerPixelId);
      if (runtime.initializedIds.has(id)) return undefined;
      runtime.initializedIds.add(id);
      return callBase(args);
    }

    if (command === "track" || command === "trackCustom") {
      if (!ownerPixelId) return undefined;
      const scopedCommand = command === "track" ? "trackSingle" : "trackSingleCustom";
      return callBase([scopedCommand, ownerPixelId, ...args.slice(1)]);
    }

    if (command === "trackSingle" || command === "trackSingleCustom") {
      if (!ownerPixelId || String(requestedId) !== String(ownerPixelId)) return undefined;
      return callBase(args);
    }

    // Pixel-specific `set` calls use the fourth argument as the target ID.
    if (command === "set" && args.length > 3 && String(args[3]) !== String(ownerPixelId)) {
      return undefined;
    }

    return callBase(args);
  };

  ["callMethod", "queue", "loaded", "version", "agent", "getState"].forEach((property) => {
    forwardProperty(dispatcher, baseFbq, property);
  });
  dispatcher.push = dispatcher;
  dispatcher.__hciReplicaPixelDispatcher = true;
  state.dispatcher = dispatcher;

  window.fbq = dispatcher;
  window._fbq = dispatcher;
  window[META_PIXEL_DISPATCHER_KEY] = state;

  return state;
}

function ensureMetaPixelSdk() {
  const alreadyLoaded = Array.from(document.scripts).some((script) =>
    /connect\.facebook\.net\/.*fbevents\.js/i.test(script.src || "")
  );
  if (alreadyLoaded) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = META_PIXEL_SDK_URL;
  script.setAttribute("data-hci-meta-pixel-sdk", "1");
  document.head.appendChild(script);
}

function setGtmReplicaContext(pixelId) {
  document.documentElement.setAttribute(REPLICA_PAGE_ATTR, "1");

  // GTM loads asynchronously. Push this state before its script is injected so
  // Page View / Initialization triggers can read it on their first event.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    hci_replica_page: true,
    hci_replica_meta_pixel_id: pixelId || "",
    event: "hci_replica_tracking_ready",
  });
}

function clearGtmReplicaContext() {
  document.documentElement.removeAttribute(REPLICA_PAGE_ATTR);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    hci_replica_page: false,
    hci_replica_meta_pixel_id: "",
    event: "hci_replica_tracking_released",
  });
}

function initializeReplicaPixel(pixelId, pathname, lastPageViewRef) {
  const state = installPixelDispatcher(pixelId);
  const runtime = getRuntime();

  ensureMetaPixelSdk();

  const normalizedId = String(pixelId);
  if (!runtime.initializedIds.has(normalizedId)) {
    window.fbq("init", normalizedId);
  }

  // Target the PageView to the CMS ID only. This avoids broadcasting to any
  // global Pixel that may have been initialized earlier during SPA navigation.
  const token = `${normalizedId}:${pathname}`;
  if (lastPageViewRef.current !== token) {
    window.fbq("trackSingle", normalizedId, "PageView");
    lastPageViewRef.current = token;
  }

  return state;
}

function releasePixelDispatcher(state) {
  if (!state || window[META_PIXEL_DISPATCHER_KEY] !== state) return;

  // Meta does not expose a supported API to unregister a Pixel from the SDK.
  // Keep the dispatcher, but return ownership to the global Pixel for the next
  // ordinary website route. This prevents stale replica events being broadcast.
  state.active = false;
  state.pixelId = SITE_META_PIXEL_ID;

  // If this replica had Pixel disabled, the SDK might not have been loaded.
  // Load it now so the root MetaPixel component can initialize the site Pixel
  // after navigation away from the replica.
  ensureMetaPixelSdk();
}

const META_SDK_RE = /connect\.facebook\.net\/[^"'\s]*fbevents\.js/i;

/**
 * While a replica has NO Meta Pixel in its own CMS box, refuse every attempt (GTM tag, custom HTML,
 * header/body code ...) to add Meta's fbevents.js to the page. Without that SDK no pixel can be
 * initialised or counted, whatever script asks for it. Our own loader is tagged and always allowed.
 * Returns a function that restores the browser methods.
 */
function blockMetaSdkInsertion() {
  const nodeProto = Node.prototype;
  const originalAppend = nodeProto.appendChild;
  const originalInsert = nodeProto.insertBefore;
  const isForeignSdk = (node) =>
    node &&
    node.tagName === "SCRIPT" &&
    META_SDK_RE.test(node.src || "") &&
    !node.hasAttribute("data-hci-meta-pixel-sdk");

  const guardedAppend = function (node) {
    if (isForeignSdk(node)) return node;
    return originalAppend.call(this, node);
  };
  const guardedInsert = function (node, reference) {
    if (isForeignSdk(node)) return node;
    return originalInsert.call(this, node, reference);
  };
  nodeProto.appendChild = guardedAppend;
  nodeProto.insertBefore = guardedInsert;

  return () => {
    if (nodeProto.appendChild === guardedAppend) nodeProto.appendChild = originalAppend;
    if (nodeProto.insertBefore === guardedInsert) nodeProto.insertBefore = originalInsert;
  };
}

export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {}, restrictPixelEvents = false }) {
  const pathname = usePathname() || "/";
  const lastPageViewRef = useRef("");
  const google = resolveTracking("google", tracking.googleAnalyticsEnabled, tracking.googleAnalyticsCode);
  const pixel = resolveTracking("metaPixel", tracking.metaPixelEnabled, tracking.metaPixelCode);
  const capi = resolveTracking("conversionApi", tracking.conversionApiEnabled, tracking.conversionApiCode);

  const metaPixelCode = String(pixel.code || "");
  const metaPixelId = extractMetaPixelId(metaPixelCode, {
    globalPixelId: SITE_META_PIXEL_ID,
  });
  // const pixelIsConfigured = pixel.source === "custom" || pixel.source === "default";
  // const googleOn = google.source === "custom" || google.source === "default";

  const pixelIsConfigured = pixel.source === "custom";
const googleOn = google.source === "custom";

  useEffect(() => {
    // Install the dispatcher before any CMS-provided code or GTM can run.
    // No Meta Pixel in this replica's own box -> no Meta Pixel from any other source either.
    const restoreSdkGuard = pixelIsConfigured && metaPixelId ? null : blockMetaSdkInsertion();

    // const dispatcherState = installPixelDispatcher(
    //   pixelIsConfigured && metaPixelId ? metaPixelId : null
    // );

    const dispatcherState = installPixelDispatcher(
  pixelIsConfigured && metaPixelId ? metaPixelId : null,
  restrictPixelEvents ? LANDING_ALLOWED_PIXEL_EVENTS : null
);

    // Mark the replica in the dataLayer before injecting the default/custom GTM
    // snippet. Configure the GTM Meta tag exception as described in README.
    setGtmReplicaContext(metaPixelId);

    if (pixelIsConfigured && metaPixelId) {
      initializeReplicaPixel(metaPixelId, pathname, lastPageViewRef);
    } else if (pixelIsConfigured && metaPixelCode.trim()) {
      console.error(
        "[HCI tracking] Replica Meta Pixel snippet is ambiguous or invalid. No Pixel was initialized; check that the CMS snippet contains exactly one fbq('init', 'PIXEL_ID') call."
      );
    }

    const nodes = [
      ...inject(headCode, document.head),
      ...inject(google.code, document.head),
      ...inject(bodyCode, document.body),
      ...inject(capi.code, document.body),
    ];

    if (googleOn) document.documentElement.setAttribute(DATALAYER_ATTR, "1");

    return () => {
      nodes.forEach((node) => {
        if (node.parentNode) node.parentNode.removeChild(node);
      });
      document.documentElement.removeAttribute(DATALAYER_ATTR);
      if (restoreSdkGuard) restoreSdkGuard();
      clearGtmReplicaContext();
      releasePixelDispatcher(dispatcherState);
    };
  }, [
    headCode,
    bodyCode,
    google.code,
    capi.code,
    pixel.source,
    pixelIsConfigured,
    metaPixelCode,
    metaPixelId,
    googleOn,
    pathname,
    restrictPixelEvents,
  ]);

  // DEV ONLY: after the page settles, list exactly what loaded GTM / Meta Pixel on this replica and who added it.
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return undefined;
    const timer = setTimeout(() => {
      const found = Array.from(document.scripts)
        .filter((el) => /googletagmanager\.com|fbevents\.js/i.test(el.src || "") || /fbq\(|GTM-/.test(el.text || ""))
        .map((el) => ({
          what: el.src || (el.text || "").slice(0, 60).replace(/\s+/g, " "),
          addedBy: el.hasAttribute("data-replica-code") ? "replica box (CMS)"
            : el.hasAttribute("data-hci-tracking") ? "global CMS > Tracking Codes"
            : el.id ? `next/script#${el.id}` : "GTM container / other script",
        }));
      let pixels = [];
      try { pixels = (window.fbq?.getState?.()?.pixels || []).map((x) => x.id); } catch {}
      // eslint-disable-next-line no-console
      console.groupCollapsed("[HCI tracking] replica diagnostics");
      console.table(found);
      console.log("Meta pixel IDs in fbq:", pixels);
      // Is the site pixel really live, or only present as text? Live = a request to facebook.com/tr?id=<ID>.
      const metaRequests = performance.getEntriesByType("resource").map((r) => r.name).filter((u) => /facebook\.(com|net)/.test(u));
      console.log("Meta network requests:", metaRequests);
      console.log("Site pixel 768898314129368 -> in fbq:", pixels.includes("768898314129368"),
        "| in a Meta request:", metaRequests.some((u) => u.includes("768898314129368")),
        "| in page HTML:", document.documentElement.innerHTML.includes("768898314129368"));
      console.log("GTM containers on page:", Object.keys(window.google_tag_manager || {}).filter((k) => /^GTM-/.test(k)));
      console.log("Replica boxes -> google:", google.source, "| metaPixel:", pixel.source, "| head/body code length:", String(headCode).trim().length, "/", String(bodyCode).trim().length);
      console.groupEnd();
    }, 4000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Marker read by useTrackingAllowed: tells the site-wide GTM / Meta Pixel / header-footer code
  // to stay off this page. Rendered in the body so it exists in the server HTML.
  return <span hidden data-hci-no-tracking="1" />;
}