// Single source of truth for the tracking the MAIN website already uses.
//
//  - app/common/GoogleTags.jsx   -> uses the three Google IDs below
//  - app/common/MetaPixel.jsx    -> uses META_PIXEL_JS below
//  - landing-page replicas       -> fall back to these when a tracking toggle is ON but its code box is empty,
//                                   and the CMS shows the same snippets so they can be copied / pasted.
//
// Change an ID here and the main site and every replica default change together.

export const SITE_GTM_ID = "GTM-PRVJK9N";
export const SITE_GA_ID = "G-MJZK1MXG9E";
export const SITE_ADS_ID = "AW-11474758205";
export const SITE_META_PIXEL_ID = "768898314129368";

// ---------------------------------------------------------------------------
// Meta Pixel - exactly the code MetaPixel.jsx runs on the main site (no <script> wrapper).
// ---------------------------------------------------------------------------
export const META_PIXEL_JS = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');

fbq('set', 'autoConfig', false, '${SITE_META_PIXEL_ID}');

fbq('init', '${SITE_META_PIXEL_ID}');
fbq('track', 'PageView', { value: 1.00, currency: 'INR' });`;

export const DEFAULT_META_PIXEL_SNIPPET = `<!-- Meta Pixel (same as the main website) -->
<script>
${META_PIXEL_JS}
</script>`;

// ---------------------------------------------------------------------------
// Google: GTM container + gtag.js (GA4 + Google Ads) - same IDs and behaviour as GoogleTags.jsx.
// ---------------------------------------------------------------------------
export const DEFAULT_GOOGLE_SNIPPET = `<!-- Google Tag Manager (same container as the main website) -->
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE_GTM_ID}');
</script>
<!-- Google tag (gtag.js): GA4 + Google Ads (same IDs as the main website) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE_GA_ID}"></script>
<script>
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
gtag('js', new Date());
gtag('config', '${SITE_GA_ID}');
gtag('config', '${SITE_ADS_ID}');
</script>`;

// ---------------------------------------------------------------------------
// Conversions API: the website source contains NO server-side Conversions API (no Graph API call,
// no access token), so there is no default to fall back to. Left empty on purpose.
// ---------------------------------------------------------------------------
export const DEFAULT_CONVERSION_API_SNIPPET = "";

export const TRACKING_DEFAULTS = {
  google: DEFAULT_GOOGLE_SNIPPET,
  metaPixel: DEFAULT_META_PIXEL_SNIPPET,
  conversionApi: DEFAULT_CONVERSION_API_SNIPPET,
};

export const isEnabledFlag = (value) => value === true || value === 1 || value === "1" || value === "true";
export const hasCode = (value) => typeof value === "string" && value.trim() !== "";

// What actually loads for one integration:
//   off     -> toggle is off, nothing loads
//   custom  -> toggle on and the CMS code box has code: that code loads
//   default -> toggle on and the box is empty: the website's own default loads
//   none    -> toggle on, box empty, and there is no default for this integration (Conversions API)


// export function resolveTracking(kind, enabled, customCode) {
//   if (!isEnabledFlag(enabled)) return { source: "off", code: "" };
//   if (hasCode(customCode)) return { source: "custom", code: customCode };
//   const fallback = TRACKING_DEFAULTS[kind] || "";
//   return hasCode(fallback) ? { source: "default", code: fallback } : { source: "none", code: "" };
// }



export function resolveTracking(kind, enabled, customCode) {
  if (!isEnabledFlag(enabled)) return { source: "off", code: "" };
  if (hasCode(customCode)) return { source: "custom", code: customCode };
  return { source: "none", code: "" };
}
