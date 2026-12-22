import { BlogListing, generateMetadata as blogMetadata } from "../../page";

// SPD-02: cacheable (ISR) version of /blog?page=N. Middleware rewrites /blog?page=N here;
// a direct visit to this path is redirected back to /blog?page=N by middleware.
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


export async function generateMetadata() {
  return blogMetadata();
}

export default async function BlogPaginationPage({ params }) {
  const { n } = await params;
  return BlogListing({ searchParams: { page: n } });
}
