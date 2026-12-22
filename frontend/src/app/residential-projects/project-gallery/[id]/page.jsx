import { notFound } from "next/navigation";
import GalleryPage, { generateMetadata as galleryMetadata } from "../page";

// SPD-02: cacheable (ISR) version of /residential-projects/project-gallery?id=<id>.
// The gallery page reads the item id from searchParams, which forces dynamic rendering. middleware.js
// rewrites ...?id=<id> to this path-based route (the browser URL does not change), so the same page
// code runs unchanged but the HTML can be cached and re-generated every 5 minutes.
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


const isId = (value) => /^\d+$/.test(String(value || ""));

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!isId(id)) return { title: "Not Found", robots: { index: false, follow: false } };
  return galleryMetadata({ searchParams: { id } });
}

export default async function GalleryItemPage({ params }) {
  const { id } = await params;
  if (!isId(id)) notFound();
  return GalleryPage({ searchParams: { id } });
}
