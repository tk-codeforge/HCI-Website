import { ResidentialProjectsListing, generateMetadata as listingMetadata } from "../../page";

// SPD-02: cacheable (ISR) version of /residential-projects?page=N (see middleware.js).
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


export async function generateMetadata() {
  return listingMetadata();
}

export default async function ResidentialProjectsPaginationPage({ params }) {
  const { n } = await params;
  return ResidentialProjectsListing({ searchParams: { page: n } });
}
