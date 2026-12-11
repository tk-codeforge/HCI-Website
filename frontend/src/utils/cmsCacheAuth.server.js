/**
 * Server-side authorization helper for Next.js cache revalidation routes.
 * The supplied CMS JWT is verified by NestJS (JwtStrategy also checks that
 * the account is still active). No JWT secret is duplicated in the frontend.
 */
export async function authorizeCmsCacheAction(request, scope) {
  const authorization = request.headers.get("authorization") || "";
  const headerToken = authorization.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  const cookieToken = request.cookies?.get?.("authToken")?.value;
  const token = headerToken || cookieToken;

  if (!token) {
    return { ok: false, status: 401, message: "Authentication is required." };
  }

  const apiBaseUrl = (
    process.env.NODE_ENV === "development"
      ? process.env.NEXT_PUBLIC_API_DEV_URL || process.env.NEXT_PUBLIC_API_BASE_URL
      : process.env.NEXT_PUBLIC_API_BASE_URL
  )?.replace(/\/+$/, "");

  if (!apiBaseUrl) {
    console.error("Cache revalidation is not configured: missing backend API URL.");
    return { ok: false, status: 503, message: "Cache revalidation is not configured." };
  }

  try {
    const response = await fetch(`${apiBaseUrl}/cms-cache/authorize`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ scope }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        status: response.status === 401 ? 401 : response.status === 403 ? 403 : 502,
        message: response.status === 403
          ? "Your CMS role is not allowed to perform this cache action."
          : response.status === 401
            ? "Your CMS session is invalid or expired."
            : "The backend could not verify this cache action.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("CMS cache authorization failed:", error);
    return { ok: false, status: 502, message: "Could not verify CMS permissions with the backend." };
  }
}
