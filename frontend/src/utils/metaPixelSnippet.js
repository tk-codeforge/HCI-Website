// /**
//  * Extract the Pixel ID from the standard Meta Pixel base-code snippet saved in
//  * the replica CMS. We intentionally do not execute the CMS snippet verbatim:
//  * its bootstrap can attach to an already-existing global fbq instance and
//  * initialize a second Pixel alongside the site's default Pixel.
//  */
// export function extractMetaPixelId(snippet, { excludedIds = [] } = {}) {
//   const source = String(snippet || "");
//   if (!source.trim()) return null;

//   const ids = new Set();
//   const initCall = /(?:window\s*\.\s*)?fbq\s*\(\s*(["'])init\1\s*,\s*(?:(["'])(\d{5,30})\2|(\d{5,30}))/gi;

//   for (const match of source.matchAll(initCall)) {
//     const id = match[3] || match[4];
//     if (id) ids.add(id);
//   }

//   const uniqueIds = [...ids];
//   if (uniqueIds.length === 1) return uniqueIds[0];

//   // When a pasted snippet accidentally contains both the site ID and a page
//   // override, prefer the one non-global ID. Multiple remaining IDs are
//   // ambiguous, so fail closed rather than loading more than one Pixel.
//   const excluded = new Set(excludedIds.map((id) => String(id)));
//   const pageIds = uniqueIds.filter((id) => !excluded.has(id));
//   return pageIds.length === 1 ? pageIds[0] : null;
// }




/**
 * Read the Pixel ID from a standard Meta Pixel base-code snippet stored by a
 * Landing Page Replica / Thank You Replica.
 *
 * The snippet is treated as configuration. We deliberately do not execute its
 * bootstrap code: ReplicaCustomCode loads the SDK once and initializes the
 * selected ID through the page-level Pixel dispatcher.
 */
export function extractMetaPixelId(snippet, { globalPixelId } = {}) {
  const source = String(snippet ?? "");
  if (!source.trim()) return null;

  const ids = new Set();
  const initCall = /(?:window\s*\.\s*)?fbq\s*\(\s*(["'])init\1\s*,\s*(["'])(\d{5,30})\2\s*\)/gi;

  for (const match of source.matchAll(initCall)) {
    ids.add(match[3]);
  }

  const uniqueIds = [...ids];
  if (uniqueIds.length === 1) return uniqueIds[0];

  // Some copied snippets accidentally contain both the site-wide ID and a
  // page-specific ID. In that one unambiguous case, choose the page ID.
  if (globalPixelId) {
    const pageIds = uniqueIds.filter((id) => id !== String(globalPixelId));
    if (pageIds.length === 1) return pageIds[0];
  }

  // Multiple page-specific IDs are ambiguous. Fail closed instead of firing
  // more than one Pixel or silently selecting an arbitrary one.
  return null;
}
