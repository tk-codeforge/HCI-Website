// "use client";

// import { useEffect } from "react";

// // Adds the custom header / body codes saved for ONE replica (CMS > Landing Page Replicas).
// // Both are empty by default, so a new replica loads no pixel, conversion or analytics code at all.
// // <script> tags are re-created so the browser actually runs them.
// function inject(html, parent) {
//   const added = [];
//   if (!html || !html.trim()) return added;
//   const template = document.createElement("template");
//   template.innerHTML = html;
//   template.content.childNodes.forEach((node) => {
//     if (node.nodeType !== 1) return;
//     let el = node;
//     if (node.tagName === "SCRIPT") {
//       el = document.createElement("script");
//       Array.from(node.attributes).forEach((attr) => el.setAttribute(attr.name, attr.value));
//       el.text = node.textContent || "";
//     } else {
//       el = node.cloneNode(true);
//     }
//     el.setAttribute("data-replica-code", "1");
//     parent.appendChild(el);
//     added.push(el);
//   });
//   return added;
// }

// export default function ReplicaCustomCode({ headCode = "", bodyCode = "" }) {
//   useEffect(() => {
//     const nodes = [...inject(headCode, document.head), ...inject(bodyCode, document.body)];
//     return () => nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
//   }, [headCode, bodyCode]);

//   return null;
// }




"use client";

import { useEffect } from "react";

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

const enabled = (value) => value === true || value === 1 || value === "1" || value === "true";

export default function ReplicaCustomCode({ headCode = "", bodyCode = "", tracking = {} }) {
  const googleAnalyticsEnabled = enabled(tracking.googleAnalyticsEnabled);
  const metaPixelEnabled = enabled(tracking.metaPixelEnabled);
  const conversionApiEnabled = enabled(tracking.conversionApiEnabled);
  const googleAnalyticsCode = tracking.googleAnalyticsCode || "";
  const metaPixelCode = tracking.metaPixelCode || "";
  const conversionApiCode = tracking.conversionApiCode || "";

  useEffect(() => {
    const nodes = [
      ...inject(headCode, document.head),
      ...(googleAnalyticsEnabled ? inject(googleAnalyticsCode, document.head) : []),
      ...(metaPixelEnabled ? inject(metaPixelCode, document.head) : []),
      ...inject(bodyCode, document.body),
      ...(conversionApiEnabled ? inject(conversionApiCode, document.body) : []),
    ];

    return () => {
      nodes.forEach((node) => {
        if (node.parentNode) node.parentNode.removeChild(node);
      });
    };
  }, [
    headCode,
    bodyCode,
    googleAnalyticsEnabled,
    googleAnalyticsCode,
    metaPixelEnabled,
    metaPixelCode,
    conversionApiEnabled,
    conversionApiCode,
  ]);

  return null;
}
