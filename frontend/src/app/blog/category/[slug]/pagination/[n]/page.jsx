import { BlogCategoryListing, generateMetadata as categoryMetadata } from "../../page";

// SPD-02: cacheable (ISR) version of /blog/category/<slug>?page=N (see middleware.js).
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


export async function generateMetadata({ params }) {
  return categoryMetadata({ params });
}

export default async function BlogCategoryPaginationPage({ params }) {
  const { slug, n } = await params;
  return BlogCategoryListing({ params: { slug }, searchParams: { page: n } });
}
