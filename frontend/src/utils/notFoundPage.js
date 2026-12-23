// Task 45: shared settings for the CMS-managed "404 Page".
// Used by the public not-found screen (app/not-found.jsx) and by CMS > 404 Page.

export const NOT_FOUND_ROUTE = "/404";                 // page_name of its Global SEO Tag row
export const NOT_FOUND_CONTENT_TYPE = "not_found_page"; // cms_content.page_type
export const NOT_FOUND_CACHE_TAG = "not-found-page";

export const NOT_FOUND_SEO_DEFAULTS = {
  meta_title: "Page Not Found - High Creation Interior",
  meta_description: "The page you are looking for does not exist.",
  meta_robots: "noindex, follow",
  include_in_sitemap: false,
};

const linkStyle = "color: #ff914d !important; font-weight: 600 !important; margin: 0 12px; display: inline-block;";

// Shown until the team saves its own design, and whenever the CMS content cannot be loaded.
export const DEFAULT_NOT_FOUND_HTML = [
  '<div style="text-align: center; padding: 16px 0;">',
  '<img src="/images/four.png" alt="404 - Page not found" style="max-width: 420px; width: 100%; height: auto; margin: 0 auto 24px; display: block;">',
  '<h1 style="text-align: center; font-weight: 700 !important;">Oops! Page Not Found</h1>',
  '<p style="text-align: center; max-width: 560px; margin: 0 auto 24px;">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>',
  '<p style="text-align: center;">',
  '<a class="hc-btn hc-btn-primary" href="/">Go Back to Homepage</a> ',
  '<a class="hc-btn hc-btn-secondary" href="/contact">Contact Us</a>',
  '</p>',
  '<h3 style="text-align: center; margin-top: 40px;">Popular Pages</h3>',
  '<p style="text-align: center;">',
  `<a href="/" style="${linkStyle}">Home</a> `,
  `<a href="/services" style="${linkStyle}">Services</a> `,
  `<a href="/blog" style="${linkStyle}">Blogs</a> `,
  `<a href="/contact" style="${linkStyle}">Contact</a>`,
  '</p>',
  '</div>',
].join("");

// An "empty" editor can still return empty tags: treat that as no content.
export const hasNotFoundContent = (html) =>
  typeof html === "string" &&
  (/<(img|iframe|video|table)\b/i.test(html) ||
    html.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>|&nbsp;/g, "").trim() !== "");
