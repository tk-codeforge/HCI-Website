import DynamicRootPage, { buildMetadata } from "../../[blog]/page";

// SPD-02: ISR (was 0 = rendered on every visit). Purged by app/api/revalidate-content on CMS saves.
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


export async function generateMetadata({ params }) {
  return buildMetadata(params.slug, true);
}

export default async function BlogPostPage({ params }) {
  return DynamicRootPage({ params: { blog: params.slug }, inBlogRoute: true });
}