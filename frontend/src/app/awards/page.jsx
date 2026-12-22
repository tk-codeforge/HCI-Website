import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";
import MainLayout from "../layouts/MainLayout";
import PortfolioCard from "../components/PortfolioCard";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import JsonLd from "../components/JsonLd";

export const revalidate = 60;

const getBaseUrl = () => {
  return process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;
};

async function getSeoData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(
      `${baseURL}/seo-tag/route?path=${encodeURIComponent("/awards")}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("SEO Fetch Error:", err);
    return null;
  }
}

async function getBannerData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(`${baseURL}/cms-gallery-design/manage-banner?key=award_gallery`, {
      next: { revalidate: 60, tags: ["cms-content"] }, // SPD-02: was no-store inside a revalidate=60 page
      headers: { Connection: "close" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Banner Fetch Error:", err);
    return null;
  }
}


export async function generateMetadata() {
  const seo = await getSeoData();

  const title =
    seo?.meta_title || "Design Excellence Award - High Creation Interior";
  const description =
    seo?.meta_description ||
    "Explore our Awards Gallery showcasing innovative interior designs by High Creation. Discover our award-winning projects that blend creativity, style, and functionality for stunning space.";

    const ogTitle = seo?.og_title || title;
const ogDescription = seo?.og_description || description;

  const canonical = getCanonicalUrl({
    canonicalUrl: seo?.canonical_url,
    fallbackPath: "/awards",
  });
  const { index, follow } = seo
    ? getRobotsDirectives(seo)
    : { index: true, follow: true };

  return {
    title,
    description,
    ...(seo?.keywords && { keywords: seo.keywords }),
    alternates: { canonical },
    robots: { index, follow },
        openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      type: "website",
      images: seo?.og_image
        ? [{ url: seo.og_image, width: 1200, height: 630 }]
        : [{ url: "/images/new_hc_logo.png" }],
    },
  };
}

// const Awards = () => {
  export default async function Awards() {
    const seo = await getSeoData();
    const bannerRecord = await getBannerData();
const bgHeading = bannerRecord?.banner_heading || "Awards Gallery";
const bgDescription = bannerRecord?.banner_description || "";
  return (
    <div>
      <MainLayout>
        <JsonLd data={seo?.custom_schema} />
        <main>
        <style dangerouslySetInnerHTML={{ __html: `
            .force-white-heading {
              color: #ffffff !important;
              text-shadow: 0 2px 8px rgba(0,0,0,0.6);
            }
          `}} />
          <BackgroundImageWithHeading
  sectionBgImages={"contact_wrapper services"}
  sectionBgHeading={bgHeading}
  secBgHeadingClass="sec_bgheading_lass force-white-heading"
  sectionBgDescription={bgDescription}
  secBgDesClass={"text-center bg-transparent text-white"}
  bgImageUrl={bannerRecord?.banner_image}
    bgImageAlt={bannerRecord?.banner_alt}
  headingTag={bannerRecord?.banner_heading_tag || "h1"}
  descriptionFontSize={bannerRecord?.banner_description_font_size || 16}
  sectionBgHeadingStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
  sectionBgDescriptionStyle={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
/>
          <section className="container my-5">
            <div className="row mx-0">
              <div className="col-lg-7">
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall award1"}
                />
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall award2"}
                />
              </div>
              <div className="col-lg-5">
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall portfoliobg3"}
                />
              </div>
              <div className="col-lg-12">
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall award4"}
                />
              </div>
              <div className="col-lg-9">
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall award5"}
                />
              </div>
              <div className="col-lg-3">
                <PortfolioCard
                  portCard={"card_portfolio portfolio_1"}
                  portfolioImgBg={"portfolioimgall portfoliobg6"}
                />
              </div>
            </div>
          </section>
          <hr className="mt-5" />
        </main>
      </MainLayout>
    </div>
  );
};

