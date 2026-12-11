// Task 33 - site-wide Organization schema (root layout), built from CMS > Global Site Settings.
// Same shape as the old hardcoded block in app/layout.js; with empty CMS fields it outputs the same values.
import { getGlobalContact } from "@/utils/globalContactServer";
import { SOCIAL_KEYS, safeLink } from "@/utils/globalContact";

export default async function GlobalOrgSchema() {
  const gc = await getGlobalContact();

  const sameAs = SOCIAL_KEYS.map((k) => safeLink(gc.socials[k])).filter(Boolean);

  const contactPoint = [
    {
      "@type": "ContactPoint",
      "telephone": gc.toll_free,
      "contactType": "customer service",
      "email": gc.email,
      "contactOption": "TollFree",
      "areaServed": "IN",
      "availableLanguage": "en",
    },
  ];
  // Main phone as a second contact point (only when it differs from the toll-free number)
  if (gc.phone && gc.phone !== gc.toll_free) {
    contactPoint.push({
      "@type": "ContactPoint",
      "telephone": gc.phone,
      "contactType": "sales",
      "areaServed": "IN",
      "availableLanguage": "en",
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://hcinterior.in/#organization",
    "name": "High Creation Interior",
    "url": "https://hcinterior.in",
    "logo": "https://hcinterior.in/images/new_hc_logo.png",
    "sameAs": sameAs,
    "contactPoint": contactPoint,
  };

  return (
    <script
      type="application/ld+json"
      // escape "<" so CMS text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
