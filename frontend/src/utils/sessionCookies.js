// Safer flags for the cookies the CMS login sets from the browser.
//  - SameSite=Lax : the cookie is not sent on cross-site POST/PUT/DELETE requests (CSRF protection)
//  - Secure       : only sent over HTTPS (automatically on when the site is opened via https://)
// NOTE: the *real* HttpOnly session cookie (hci_session) is set by the API itself and cannot be read
// by JavaScript at all. These flags harden the browser-side copy that existing pages still read.
export const authCookieOptions = () => ({
    path: "/",
    sameSite: "lax",
    secure: typeof window !== "undefined" && window.location.protocol === "https:",
});

export const apiBaseUrl = () =>
    process.env.NODE_ENV === "development"
        ? process.env.NEXT_PUBLIC_API_DEV_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9999"
        : process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9999";
