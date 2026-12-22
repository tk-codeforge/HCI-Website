// // // const API = (
// // //   process.env.NODE_ENV === "development"
// // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // // )?.replace(/\/$/, ""); // same base URL logic as "@/utils/api"
 
// // // // Shared by HeaderServer and MobileBottomBarServer. Both call it with the same URL and
// // // // options, so Next.js fetches it once per render and caches it for 30 seconds.
// // // export async function getHeaderMenu() {
// // //   try {
// // //     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
// // //       next: { revalidate: 30 },
// // //     });
// // //     if (!res.ok) return null;
// // //     const data = await res.json();
// // //     const record = Array.isArray(data) ? data[0] : data;
// // //     const items = record?.json_content?.menu;
// // //     return Array.isArray(items) && items.length > 0 ? items : null;
// // //   } catch {
// // //     return null;
// // //   }
// // // }



// // const API = (
// //   process.env.NODE_ENV === "development"
// //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // )?.replace(/\/$/, ""); // same base URL logic as "@/utils/api"
 
// // // Shared by HeaderServer and MobileBottomBarServer. Both call it with the same URL and
// // // options, so Next.js fetches it once per render and caches it for 30 seconds.
// // export async function getHeaderMenu() {
// //   try {
// //     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
// //       next: { revalidate: 30 },
// //     });
// //     if (!res.ok) return null;
// //     const data = await res.json();
// //     const record = Array.isArray(data) ? data[0] : data;
// //     const items = record?.json_content?.menu;
// //     return Array.isArray(items) && items.length > 0 ? items : null;
// //   } catch {
// //     return null;
// //   }
// // }

// // // Header CTA button (text / link / colours) saved from CMS > Manage Header.
// // // Same URL + options as getHeaderMenu(), so Next.js reuses the one cached request.
// // export async function getHeaderCta() {
// //   try {
// //     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
// //       next: { revalidate: 30 },
// //     });
// //     if (!res.ok) return null;
// //     const data = await res.json();
// //     const record = Array.isArray(data) ? data[0] : data;
// //     const cta = record?.json_content?.cta;
// //     return cta && typeof cta === "object" ? cta : null;
// //   } catch {
// //     return null;
// //   }
// // }




// // const API = (
// //   process.env.NODE_ENV === "development"
// //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //     : process.env.NEXT_PUBLIC_API_BASE_URL
// // )?.replace(/\/$/, ""); // same base URL logic as "@/utils/api"
 
// // // Shared by HeaderServer and MobileBottomBarServer. Both call it with the same URL and
// // // options, so Next.js fetches it once per render and caches it for 30 seconds.
// // export async function getHeaderMenu() {
// //   try {
// //     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
// //       next: { revalidate: 30 },
// //     });
// //     if (!res.ok) return null;
// //     const data = await res.json();
// //     const record = Array.isArray(data) ? data[0] : data;
// //     const items = record?.json_content?.menu;
// //     return Array.isArray(items) && items.length > 0 ? items : null;
// //   } catch {
// //     return null;
// //   }
// // }



// const API = (
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL
// )?.replace(/\/$/, ""); // same base URL logic as "@/utils/api"
 
// // Shared by HeaderServer and MobileBottomBarServer. Both call it with the same URL and
// // options, so Next.js fetches it once per render and caches it for 30 seconds.
// export async function getHeaderMenu() {
//   try {
//     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) return null;
//     const data = await res.json();
//     const record = Array.isArray(data) ? data[0] : data;
//     const items = record?.json_content?.menu;
//     return Array.isArray(items) && items.length > 0 ? items : null;
//   } catch {
//     return null;
//   }
// }

// // Header CTA button (text / link / colours) saved from CMS > Manage Header.
// // Same URL + options as getHeaderMenu(), so Next.js reuses the one cached request.
// export async function getHeaderCta() {
//   try {
//     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) return null;
//     const data = await res.json();
//     const record = Array.isArray(data) ? data[0] : data;
//     const cta = record?.json_content?.cta;
//     return cta && typeof cta === "object" ? cta : null;
//   } catch {
//     return null;
//   }
// }

// // Navbar size ("default" | "compact" | "extra") saved from CMS > Manage Header.
// // Same URL + options as getHeaderMenu(), so Next.js reuses the one cached request.
// export async function getHeaderNavSize() {
//   try {
//     const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) return null;
//     const data = await res.json();
//     const record = Array.isArray(data) ? data[0] : data;
//     const size = record?.json_content?.nav_size;
//     return typeof size === "string" ? size : null;
//   } catch {
//     return null;
//   }
// }



const API = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
)?.replace(/\/$/, ""); // same base URL logic as "@/utils/api"
 
export async function getHeaderMenu() {
  try {
    const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const record = Array.isArray(data) ? data[0] : data;
    const items = record?.json_content?.menu;
    return Array.isArray(items) && items.length > 0 ? items : null;
  } catch {
    return null;
  }
}

export async function getHeaderCta() {
  try {
    const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const record = Array.isArray(data) ? data[0] : data;
    const cta = record?.json_content?.cta;
    return cta && typeof cta === "object" ? cta : null;
  } catch {
    return null;
  }
}

/** { menu, submenu } text size in percent, or null when the CMS cannot be read */
export async function getHeaderScale() {
  try {
    const res = await fetch(`${API}/cms-content/navbar_header_menu`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const record = Array.isArray(data) ? data[0] : data;
    return {
      menu: record?.json_content?.menu_scale ?? null,
      submenu: record?.json_content?.submenu_scale ?? null,
    };
  } catch {
    return null;
  }
}
