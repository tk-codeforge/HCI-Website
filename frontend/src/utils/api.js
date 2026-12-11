// // // // import axios from "axios";

// // // // // initialize axios 
// // // // const api = axios.create({
// // // //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// // // //     // headers: {
// // // //     //     common: { 'Authorization': `Bearer ${localStorage.getItem("authToken")}` }
// // // //     // },
// // // //     withCredentials: true,
    
// // // // });

// // // // export default api;

// // // import axios from "axios";
// // // import { getCookie } from "cookies-next";

// // // // initialize axios
// // // const api = axios.create({
// // //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// // //     withCredentials: true,
// // // });

// // // // Interceptor to automatically attach the token to every request
// // // api.interceptors.request.use(
// // //     (config) => {
// // //         // Grab the token from cookies (which your authSlice sets on login)
// // //         if (typeof window !== "undefined") {
// // //         const token = getCookie("authToken");
        
// // //         if (token) {
// // //             config.headers.Authorization = `Bearer ${token}`;
// // //         }
// // //     }
// // //         return config;
// // //     },
// // //     (error) => Promise.reject(error)
    
// // // );

// // // export default api;



// // // import axios from "axios";

// // // // initialize axios 
// // // const api = axios.create({
// // //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// // //     // headers: {
// // //     //     common: { 'Authorization': `Bearer ${localStorage.getItem("authToken")}` }
// // //     // },
// // //     withCredentials: true,
    
// // // });

// // // export default api;

// // import axios from "axios";
// // import { getCookie } from "cookies-next";
// // import { toast } from "react-toastify";
// // import { findImagesMissingAlt, isAltGuardExempt, ALT_REQUIRED_MESSAGE } from "./imageAltGuard";

// // // initialize axios
// // const api = axios.create({
// //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// //     withCredentials: true,
// // });

// // // Interceptor to automatically attach the token to every request
// // api.interceptors.request.use(
// //     (config) => {
// //         // Grab the token from cookies (which your authSlice sets on login)
// //         if (typeof window !== "undefined") {
// //         const token = getCookie("authToken");
        
// //         if (token) {
// //             config.headers.Authorization = `Bearer ${token}`;
// //         }
// //     }

// //         // Alt text is required for every image saved from the CMS (there is no alt popup any more):
// //         // stop the save and say why. Only on /cms pages, and never for image uploads / draft auto-save.
// //         const method = String(config.method || "get").toLowerCase();
// //         if (
// //             typeof window !== "undefined" &&
// //             window.location.pathname.startsWith("/cms") &&
// //             ["post", "put", "patch"].includes(method) &&
// //             !isAltGuardExempt(config.url)
// //         ) {
// //             const missing = findImagesMissingAlt(config.data);
// //             if (missing > 0) {
// //                 const message = ALT_REQUIRED_MESSAGE(missing);
// //                 toast.error(message, { toastId: "image-alt-required" });
// //                 const error = new Error(message);
// //                 error.isAxiosError = true;
// //                 error.config = config;
// //                 error.response = { status: 422, data: { message }, config };
// //                 return Promise.reject(error);
// //             }
// //         }
// //         return config;
// //     },
// //     (error) => Promise.reject(error)
    
// // );

// // export default api;




// import axios from "axios";
// import { getCookie, deleteCookie } from "cookies-next";
// import { toast } from "react-toastify";
// import { findImagesMissingAlt, isAltGuardExempt, ALT_REQUIRED_MESSAGE } from "./imageAltGuard";

// // initialize axios
// const api = axios.create({
//     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
//     withCredentials: true,
// });

// // Interceptor to automatically attach the token to every request
// api.interceptors.request.use(
//     (config) => {
//         // Grab the token from cookies (which your authSlice sets on login)
//         if (typeof window !== "undefined") {
//         const token = getCookie("authToken");
        
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//     }

//         // Alt text is required for every image saved from the CMS (there is no alt popup any more):
//         // stop the save and say why. Only on /cms pages, and never for image uploads / draft auto-save.
//         const method = String(config.method || "get").toLowerCase();
//         if (
//             typeof window !== "undefined" &&
//             window.location.pathname.startsWith("/cms") &&
//             ["post", "put", "patch"].includes(method) &&
//             !isAltGuardExempt(config.url)
//         ) {
//             const missing = findImagesMissingAlt(config.data);
//             if (missing > 0) {
//                 const message = ALT_REQUIRED_MESSAGE(missing);
//                 toast.error(message, { toastId: "image-alt-required" });
//                 const error = new Error(message);
//                 error.isAxiosError = true;
//                 error.config = config;
//                 error.response = { status: 422, data: { message }, config };
//                 return Promise.reject(error);
//             }
//         }
//         return config;
//     },
//     (error) => Promise.reject(error)
    
// );

// // If an admin suspends this account while the user is logged in, the backend answers 401 with
// // code ACCOUNT_SUSPENDED. Clear the login and send the user to /login, which shows the alert.
// // Only runs when a CMS login cookie exists and never for the login request itself.
// api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (typeof window !== "undefined") {
//             const status = error?.response?.status;
//             const data = error?.response?.data;
//             const message = Array.isArray(data?.message) ? data.message.join(" ") : String(data?.message || "");
//             const isSuspended = status === 401 && (data?.code === "ACCOUNT_SUSPENDED" || /suspended/i.test(message));
//             const isLoginCall = String(error?.config?.url || "").includes("/auth/login");

//             if (isSuspended && !isLoginCall && getCookie("authToken")) {
//                 deleteCookie("authToken", { path: "/" });
//                 deleteCookie("authUser", { path: "/" });
//                 if (!window.location.pathname.startsWith("/login")) {
//                     window.location.assign("/login?suspended=1");
//                 }
//             }
//         }
//         return Promise.reject(error);
//     }
// );

// export default api;




// // // import axios from "axios";

// // // // initialize axios 
// // // const api = axios.create({
// // //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// // //     // headers: {
// // //     //     common: { 'Authorization': `Bearer ${localStorage.getItem("authToken")}` }
// // //     // },
// // //     withCredentials: true,
    
// // // });

// // // export default api;

// // import axios from "axios";
// // import { getCookie } from "cookies-next";

// // // initialize axios
// // const api = axios.create({
// //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// //     withCredentials: true,
// // });

// // // Interceptor to automatically attach the token to every request
// // api.interceptors.request.use(
// //     (config) => {
// //         // Grab the token from cookies (which your authSlice sets on login)
// //         if (typeof window !== "undefined") {
// //         const token = getCookie("authToken");
        
// //         if (token) {
// //             config.headers.Authorization = `Bearer ${token}`;
// //         }
// //     }
// //         return config;
// //     },
// //     (error) => Promise.reject(error)
    
// // );

// // export default api;



// // import axios from "axios";

// // // initialize axios 
// // const api = axios.create({
// //     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
// //     // headers: {
// //     //     common: { 'Authorization': `Bearer ${localStorage.getItem("authToken")}` }
// //     // },
// //     withCredentials: true,
    
// // });

// // export default api;

// import axios from "axios";
// import { getCookie } from "cookies-next";
// import { toast } from "react-toastify";
// import { findImagesMissingAlt, isAltGuardExempt, ALT_REQUIRED_MESSAGE } from "./imageAltGuard";

// // initialize axios
// const api = axios.create({
//     baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
//     withCredentials: true,
// });

// // Interceptor to automatically attach the token to every request
// api.interceptors.request.use(
//     (config) => {
//         // Grab the token from cookies (which your authSlice sets on login)
//         if (typeof window !== "undefined") {
//         const token = getCookie("authToken");
        
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//     }

//         // Alt text is required for every image saved from the CMS (there is no alt popup any more):
//         // stop the save and say why. Only on /cms pages, and never for image uploads / draft auto-save.
//         const method = String(config.method || "get").toLowerCase();
//         if (
//             typeof window !== "undefined" &&
//             window.location.pathname.startsWith("/cms") &&
//             ["post", "put", "patch"].includes(method) &&
//             !isAltGuardExempt(config.url)
//         ) {
//             const missing = findImagesMissingAlt(config.data);
//             if (missing > 0) {
//                 const message = ALT_REQUIRED_MESSAGE(missing);
//                 toast.error(message, { toastId: "image-alt-required" });
//                 const error = new Error(message);
//                 error.isAxiosError = true;
//                 error.config = config;
//                 error.response = { status: 422, data: { message }, config };
//                 return Promise.reject(error);
//             }
//         }
//         return config;
//     },
//     (error) => Promise.reject(error)
    
// );

// export default api;




import axios from "axios";
import { getCookie, deleteCookie } from "cookies-next";
import { toast } from "react-toastify";
import { findImagesMissingAlt, isAltGuardExempt, ALT_REQUIRED_MESSAGE } from "./imageAltGuard";

// initialize axios
const api = axios.create({
    baseURL: `${process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_API_DEV_URL : process.env.NEXT_PUBLIC_API_BASE_URL}`,
    withCredentials: true,
});

// Interceptor to automatically attach the token to every request
api.interceptors.request.use(
    (config) => {
        // Grab the token from cookies (which your authSlice sets on login)
        if (typeof window !== "undefined") {
        const token = getCookie("authToken");
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

        // Alt text is required for every image saved from the CMS (there is no alt popup any more):
        // stop the save and say why. Only on /cms pages, and never for image uploads / draft auto-save.
        const method = String(config.method || "get").toLowerCase();
        if (
            typeof window !== "undefined" &&
            window.location.pathname.startsWith("/cms") &&
            ["post", "put", "patch"].includes(method) &&
            !isAltGuardExempt(config.url)
        ) {
            const missing = findImagesMissingAlt(config.data);
            if (missing > 0) {
                const message = ALT_REQUIRED_MESSAGE(missing);
                toast.error(message, { toastId: "image-alt-required" });
                const error = new Error(message);
                error.isAxiosError = true;
                error.config = config;
                error.response = { status: 422, data: { message }, config };
                return Promise.reject(error);
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
    
);

// Batch successful CMS writes into one cache-revalidation call. Rich CMS editors can
// issue several API writes for a single save (content, SEO, media, etc.); debouncing
// avoids refreshing the affected page once for every request in that save operation.
let cmsCacheRefreshTimer = null;
let pendingCmsCacheRefresh = null;

const getCmsRouteHint = (...sources) => {
    const acceptedKeys = /^(slug|page_slug|url_slug|page_url|page_name|canonical_url|route_path|path)$/i;
    const candidates = [];

    const inspect = (value, depth = 0) => {
        if (depth > 4 || value == null) return;

        if (typeof FormData !== "undefined" && value instanceof FormData) {
            for (const [key, fieldValue] of value.entries()) {
                if (acceptedKeys.test(key) && typeof fieldValue === "string" && fieldValue.trim()) {
                    candidates.push(fieldValue.trim());
                } else if (typeof fieldValue === "string" && /^[\[{]/.test(fieldValue.trim())) {
                    try { inspect(JSON.parse(fieldValue), depth + 1); } catch { /* not JSON */ }
                }
            }
            return;
        }

        if (typeof value === "string") {
            const trimmed = value.trim();
            if (/^[\[{]/.test(trimmed)) {
                try { inspect(JSON.parse(trimmed), depth + 1); } catch { /* not JSON */ }
            }
            return;
        }

        if (Array.isArray(value)) {
            value.forEach((item) => inspect(item, depth + 1));
            return;
        }

        if (typeof value === "object") {
            Object.entries(value).forEach(([key, child]) => {
                if (acceptedKeys.test(key) && typeof child === "string" && child.trim()) {
                    candidates.push(child.trim());
                } else if (child && typeof child === "object") {
                    inspect(child, depth + 1);
                } else if (typeof child === "string" && /^[\[{]/.test(child.trim())) {
                    inspect(child, depth + 1);
                }
            });
        }
    };

    sources.forEach((source) => inspect(source));
    const value = candidates.find(Boolean);
    if (!value) return null;

    try {
        const path = /^https?:\/\//i.test(value) ? new URL(value).pathname : value;
        return path.startsWith("/") ? path : `/${path}`;
    } catch {
        return null;
    }
};

const queueCmsCacheRefresh = (response) => {
    if (typeof window === "undefined") return;

    const config = response?.config || {};
    const method = String(config.method || "get").toLowerCase();
    if (!["post", "put", "patch", "delete"].includes(method)) return;

    const adminPath = window.location.pathname || "";
    if (!adminPath.startsWith("/cms/")) return;

    // Global Site Settings already calls the secure typography revalidation route
    // after its save. Avoid running the same full-layout invalidation twice.
    if (adminPath.startsWith("/cms/site-setting")) return;

    const endpoint = String(config.url || "");
    if (/\/(auth|cms-cache|cms-users|activity-log)(\/|$)/i.test(endpoint)) return;

    const token = getCookie("authToken");
    if (!token) return;

    if (!pendingCmsCacheRefresh) {
        pendingCmsCacheRefresh = {
            adminPath,
            endpoints: new Set(),
            routeHint: null,
            token,
        };
    }

    pendingCmsCacheRefresh.adminPath = adminPath;
    pendingCmsCacheRefresh.token = token;
    if (endpoint) pendingCmsCacheRefresh.endpoints.add(endpoint);
    pendingCmsCacheRefresh.routeHint =
        getCmsRouteHint(response?.data, config.data) || pendingCmsCacheRefresh.routeHint;

    if (cmsCacheRefreshTimer) clearTimeout(cmsCacheRefreshTimer);
    cmsCacheRefreshTimer = setTimeout(async () => {
        const job = pendingCmsCacheRefresh;
        pendingCmsCacheRefresh = null;
        cmsCacheRefreshTimer = null;
        if (!job) return;

        try {
            const refreshResponse = await fetch("/api/revalidate-content", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${job.token}`,
                },
                body: JSON.stringify({
                    action: "content-update",
                    adminPath: job.adminPath,
                    endpoints: Array.from(job.endpoints),
                    routeHint: job.routeHint,
                }),
            });
            if (!refreshResponse.ok) {
                const detail = await refreshResponse.json().catch(() => ({}));
                console.error(
                    "Automatic page cache refresh was rejected:",
                    detail?.message || refreshResponse.statusText
                );
            }
        } catch (error) {
            // Cache refresh is deliberately non-blocking: a successful CMS save
            // must not be reported as failed if the revalidation call is unavailable.
            console.error("Automatic page cache refresh could not be requested:", error);
        }
    }, 650);
};

// If an admin suspends this account while the user is logged in, the backend answers 401 with
// code ACCOUNT_SUSPENDED. Clear the login and send the user to /login, which shows the alert.
// Only runs when a CMS login cookie exists and never for the login request itself.
api.interceptors.response.use(
    (response) => {
        queueCmsCacheRefresh(response);
        return response;
    },
    (error) => {
        if (typeof window !== "undefined") {
            const status = error?.response?.status;
            const data = error?.response?.data;
            const message = Array.isArray(data?.message) ? data.message.join(" ") : String(data?.message || "");
            const isSuspended = status === 401 && (data?.code === "ACCOUNT_SUSPENDED" || /suspended/i.test(message));
            const isLoginCall = String(error?.config?.url || "").includes("/auth/login");

            if (isSuspended && !isLoginCall && getCookie("authToken")) {
                deleteCookie("authToken", { path: "/" });
                deleteCookie("authUser", { path: "/" });
                if (!window.location.pathname.startsWith("/login")) {
                    window.location.assign("/login?suspended=1");
                }
            }
        }
        return Promise.reject(error);
    }
);

export default api;