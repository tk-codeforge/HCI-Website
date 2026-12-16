import { notFound } from "next/navigation";
import ThankYouClient from "../../thank-you/ThankYouClient";
import MainLayout from "../../layouts/MainLayout";
import ReplicaCustomCode from "../../common/ReplicaCustomCode";
import { getCanonicalUrl } from "@/utils/seoHelpers";
import { NO_TRACKING_META, formatIndianPhone, getApiBaseUrl } from "@/utils/landingReplica";

// Public thank-you replicas are served at their short top-level URL by middleware.
export const revalidate = 30;

async function fetchThankYouReplicaBySlug(slug) {
  try {
    const base = getApiBaseUrl().replace(/\/+$/, "");
    if (!base) return null;
    const response = await fetch(
      `${base}/thank-you-replica/by-slug/${encodeURIComponent(slug)}`,
      { next: { revalidate: 30 } }
    );
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error("Thank-you replica fetch failed:", error);
    return null;
  }
}

function normalizeContent(value) {
  let content = value;
  if (typeof content === "string") {
    try { content = JSON.parse(content); } catch { content = null; }
  }
  return content && typeof content === "object" && !Array.isArray(content) ? content : null;
}

const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const replica = await fetchThankYouReplicaBySlug(slug);
  if (!replica) return { title: "Page not found", robots: { index: false, follow: false } };

  const title = replica.meta_title || `${replica.name || "Thank You"} | High Creation Interior`;
  const description = replica.meta_description || "Thank you for contacting High Creation Interior. Our team will connect with you soon.";
  const canonical = getCanonicalUrl({ fallbackPath: `/${replica.slug}` });
  const noindex = asBoolean(replica.noindex);

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: !noindex, follow: !noindex },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: "/images/new_hc_logo.png" }],
    },
    // Avoid the main site's global tracking on this URL; this replica uses its own CMS settings.
    other: { [NO_TRACKING_META]: "1" },
  };
}

export default async function ThankYouReplicaPage({ params }) {
  const { slug } = await params;
  const replica = await fetchThankYouReplicaBySlug(slug);
  if (!replica) notFound();

  const phone = String(replica.phone || "").replace(/\D/g, "");
  const whatsapp = String(replica.whatsapp || replica.phone || "").replace(/\D/g, "");
  const customCode = (
    <ReplicaCustomCode
      headCode={replica.head_code || ""}
      bodyCode={replica.body_code || ""}
      tracking={{
        googleAnalyticsEnabled: replica.google_analytics_enabled,
        googleAnalyticsCode: replica.google_analytics_code || "",
        metaPixelEnabled: replica.meta_pixel_enabled,
        metaPixelCode: replica.meta_pixel_code || "",
        conversionApiEnabled: replica.conversion_api_enabled,
        conversionApiCode: replica.conversion_api_code || "",
      }}
    />
  );

  return (
    <>
      {customCode}
      <MainLayout
        callNumber={phone ? `91${phone}` : null}
        whatsappNumber={whatsapp ? `91${whatsapp}` : null}
        footerPhones={phone ? [formatIndianPhone(phone)] : null}
        showPopup={false}
      >
        <ThankYouClient initialData={{ cms: normalizeContent(replica.content) }} isReplica />
      </MainLayout>
    </>
  );
}
