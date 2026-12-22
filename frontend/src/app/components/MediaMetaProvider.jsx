"use client";

import { createContext, useContext } from "react";

const MediaMetaContext = createContext({});

export function MediaMetaProvider({ meta, children }) {
  return <MediaMetaContext.Provider value={meta || {}}>{children}</MediaMetaContext.Provider>;
}

/** Media Library alt / title / description for an image URL (empty object if none). */
export function useMediaMeta(src) {
  const meta = useContext(MediaMetaContext);
  const url = typeof src === "string" ? src : src?.src || "";
  let clean = url.split("?")[0];
  try {
    clean = decodeURIComponent(clean);
  } catch {
    /* keep as is */
  }
  const match = clean.match(/(?:^|\/)uploads\/([\w-]+)\/([^/]+)$/);
  return (match && meta[`${match[1]}/${match[2]}`]) || {};
}
