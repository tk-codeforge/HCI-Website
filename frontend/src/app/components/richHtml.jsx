// No "use client": server pages call hasContent() too.
import DOMPurify from "isomorphic-dompurify";

/** true only when the editor really holds something (an "empty" editor can still return empty tags) */
export const hasContent = (html) =>
  typeof html === "string" &&
  (/<(img|iframe|video|table|hr)\b/i.test(html) ||
    html.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>|&nbsp;/g, "").trim() !== "");

export const RichHtml = ({ html, className = "" }) => (
  <div
    className={className}
    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html, { FORCE_BODY: true, ADD_ATTR: ["target", "rel"] }) }}
  />
);

