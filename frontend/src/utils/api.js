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

// If an admin suspends this account while the user is logged in, the backend answers 401 with
// code ACCOUNT_SUSPENDED. Clear the login and send the user to /login, which shows the alert.
// Only runs when a CMS login cookie exists and never for the login request itself.
api.interceptors.response.use(
    (response) => response,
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