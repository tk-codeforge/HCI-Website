// // import GalleryClient from "./GalleryClient";
// // import { buildGalleryMetadata } from "@/utils/gallerySeo";

// // export async function generateMetadata({ searchParams }) {
// //   const id = searchParams?.id;
// //   return buildGalleryMetadata({
// //     basePath: "/award-gallery/gallery",
// //     id,
// //     itemApi: `/cms-parent-child/by-id/${id}`,
// //   });
// // }

// // export default function GalleryPage() {
// //   return <GalleryClient />;
// // }




import GalleryClient from "./GalleryClient";
import { buildGalleryMetadata } from "@/utils/gallerySeo";

export async function generateMetadata({ searchParams }) {
  const id = searchParams?.id;
  return buildGalleryMetadata({
    basePath: "/award-gallery/gallery",
    id,
    itemApi: `/cms-parent-child/by-id/${id}`,
  });
}

export default function GalleryPage({ searchParams }) {
  return <GalleryClient key={searchParams?.id} galleryId={searchParams?.id} />;
}