"use client";

import React from "react";

const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

/**
 * Heading shown above a CMS-managed form. The tag (h1-h6) comes from CMS > Form Settings.
 * Renders nothing when the text is empty, so a form can have no heading at all.
 */
export default function CmsFormHeading({ tag = "h4", text, className, style }) {
  if (!text) return null;
  const Tag = TAGS.includes(tag) ? tag : "h4";
  return (
    <Tag className={className} style={style}>
      {text}
    </Tag>
  );
}
