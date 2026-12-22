import { notFound } from "next/navigation";
import GalleryPage, { generateMetadata as galleryMetadata } from "../page";

// SPD-02: cacheable (ISR) version of /experience-center/<center>/gallery?id=<id>.
// middleware.js rewrites ...?id=<id> to this path-based route (the browser URL does not change), so the same
// page code runs unchanged but the HTML can be cached and re-generated every 5 minutes.
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}

const isId = (value) => /^\d+$/.test(String(value || ""));

export async function generateMetadata({ params }) {
  const { id, "experience-center": center } = await params;
  if (!isId(id)) return { title: "Not Found", robots: { index: false, follow: false } };
  return galleryMetadata({ params: { "experience-center": center }, searchParams: { id } });
}

export default async function GalleryItemPage({ params }) {
  const { id, "experience-center": center } = await params;
  if (!isId(id)) notFound();
  return GalleryPage({ params: { "experience-center": center }, searchParams: { id } });
}
