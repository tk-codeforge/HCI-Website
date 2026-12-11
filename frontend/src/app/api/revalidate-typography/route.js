// // Refreshes the cached typography after the admin saves Site Settings, so a font change shows on every page
// // immediately instead of after the 1-hour cache in DynamicTypography.jsx.
// // Put at: src/app/api/revalidate-typography/route.js  ->  POST /api/revalidate-typography
// // Only acts when a bearer token / the admin "authToken" cookie is present (same check style as /api/admin-pages).
// // The CMS page already sends the token; the backend PATCH /site-settings itself stays Admin-only (JWT + role check).
// import { NextResponse } from "next/server";
// import { revalidatePath, revalidateTag } from "next/cache";

// export const dynamic = "force-dynamic";

// export async function POST(request) {
//   const header = request.headers.get("authorization") || "";
//   const hasToken = header.startsWith("Bearer ") || Boolean(request.cookies.get("authToken")?.value);
//   if (!hasToken) {
//     return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
//   }

//   try {
//     revalidateTag("site-settings");
//   } catch (err) {
//     console.error("revalidateTag(site-settings) failed", err);
//   }
//   try {
//     // Re-render every page so the new font variables are picked up by cached / static pages too
//     revalidatePath("/", "layout");
//   } catch (err) {
//     console.error("revalidatePath failed", err);
//   }

//   return NextResponse.json({ ok: true });
// }



// Revalidates globally shared Site Settings (typography, contact details, and
// other layout-level settings) after the Admin saves the Global Site Settings form.
import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { authorizeCmsCacheAction } from "../../../utils/cmsCacheAuth.server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request) {
  const authorization = await authorizeCmsCacheAction(request, "site");
  if (!authorization.ok) {
    return NextResponse.json({ ok: false, message: authorization.message }, { status: authorization.status });
  }

  try {
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Global Site Settings cache invalidation failed:", error);
    return NextResponse.json({ ok: false, message: "Could not refresh Global Site Settings." }, { status: 500 });
  }
}
