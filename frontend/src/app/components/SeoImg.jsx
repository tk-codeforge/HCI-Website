"use client";

import React, { forwardRef } from "react";
import Image from "next/image";
import { useMediaMeta } from "./MediaMetaProvider";

const merge = (props, meta) => ({
  ...props,
  alt: meta.alt || props.alt || "",
  title: meta.title || props.title,
  "data-description": meta.description || undefined,
});

/** <img> whose alt, title and description come from the Media Library. */
export const SeoImg = forwardRef(function SeoImg(props, ref) {
  const meta = useMediaMeta(props.src);
  return <img ref={ref} {...merge(props, meta)} />;
});

/** Same for next/image. */
export const SeoImage = forwardRef(function SeoImage(props, ref) {
  const meta = useMediaMeta(props.src);
  return <Image ref={ref} {...merge(props, meta)} />;
});
