

// // // "use client";

// // // import React, { useState } from "react";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import { useRouter } from "next/navigation";
// // // import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// // // import Image from "next/image";
// // // import "../../../public/style/login.css";
// // // import vectorArt from "../../../public/assets/login.svg";
// // // import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";
// // // import { setCookie } from "cookies-next";
// // // import { RootState } from "../../store/store";
// // // import { useHasMounted } from "../../utils/useHasMounted";
// // // import api from "@/utils/api";


// // // // const LoginUrl = "http://hc-admin.shivankgautam.com/auth/login";

// // // const LoginPage = () => {
// // //     const [email, setEmail] = useState("");
// // //     const [password, setPassword] = useState("");
// // //     const [showPassword, setShowPassword] = useState(false);
// // //     const dispatch = useDispatch();
// // //     const router = useRouter();
// // //     const { isLoggedIn, loading, error } = useSelector((state) => state.auth);
// // //     const hasMounted = useHasMounted();

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();

// // //         dispatch(loginStart());

// // //         try {
// // //             const response = await api.post("/auth/login", { email, password });

// // //             const data = response.data;

// // //             if (response.data) {
// // //                 if (data.accessToken && data.user) {
// // //                     setCookie("authToken", data.accessToken, { path: "/" });
// // //                     setCookie("authUser", JSON.stringify(data.user), { path: "/" });
// // //                     dispatch(loginSuccess({ ...data.user, token: data.accessToken }));
// // //                     router.push("/dashboard");
// // //                 } else {
// // //                     dispatch(loginFailure("Invalid response format. Missing accessToken or user."));
// // //                 }
// // //             } else {
// // //                 dispatch(loginFailure(data.message || "Failed to authenticate"));
// // //             }
// // //         } catch (error) {
// // //             console.error("Login Error:", error);
// // //             dispatch(loginFailure("Something went wrong. Please try again."));
// // //         }
// // //     };

// // //     if (!hasMounted) return null;

// // //     if (isLoggedIn) {
// // //         router.push("/dashboard");
// // //         return null;
// // //     }

// // //     return (
// // //         <div className="login-container">
// // //             {/* Left Section - Form */}
// // //             <div className="login-form-section">
// // //                 <div className="login-card">
// // //                     <div className="form_card w-100">
// // //                         <form className="login-form"  onSubmit={handleSubmit}>
// // //                             <h5 className="pb-3">Login</h5>
// // //                             <div className="mb-3">
// // //                                 <input
// // //                                     type="email"
// // //                                     className="form-control"
// // //                                     name="email"
// // //                                     id="email"
// // //                                     value={email}
// // //                                     onChange={(e) => setEmail(e.target.value)}
// // //                                     aria-describedby="emailHelp"
// // //                                     placeholder="Email"
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="mt-3 mb-3 login-password-wrapper">
// // //                                 <input
// // //                                     type={showPassword ? "text" : "password"}
// // //                                     className="form-control bol"
// // //                                     name="password"
// // //                                     id="password"
// // //                                     placeholder="Password"
// // //                                     value={password}
// // //                                     onChange={(e) => setPassword(e.target.value)}
// // //                                     required
// // //                                 />
// // //                                 <div
// // //                                     className="login-password-toggle"
// // //                                     onClick={() => setShowPassword(!showPassword)}
// // //                                 >
// // //                                     {showPassword ? (
// // //                                         <AiOutlineEyeInvisible size={24} />
// // //                                     ) : (
// // //                                         <AiOutlineEye size={24} />
// // //                                     )}
// // //                                 </div>
// // //                             </div>
// // //                             <div className="mb-4 form-check d-flex ps-1">
// // //                             {error && <p className="login-error">{error}</p>}
// // //                             </div>
// // //                             <div className="mb-4 form-check d-flex ps-1">
// // //                             <button type="submit" className="login-button btn btn-warning" disabled={loading}>
// // //                                 {loading ? "Signing In..." : "Sign In"}
// // //                             </button>
// // //                             </div>
// // //                                 {/* <a
// // //                                     className="text-sm text-gray-600 underline rounded-md hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-end ms-auto forgot_text text-muted"
// // //                                     href="/register"
// // //                                 >
// // //                                     Create New Account
// // //                                 </a> */}
// // //                         </form>
// // //                     </div>
// // //                     <p className="login-footer">&copy; 2024 High Creation. All rights reserved.</p>
// // //                 </div>
// // //             </div>

// // //             <div className="login-image-section">
// // //                 <img
// // //                     src="/images/login_img.png"
// // //                     className="w-100 object-fit-contain"
// // //                     height={450}
// // //                     alt=""
// // //                 decoding="async"  loading="lazy" />
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // export default LoginPage;







// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { useRouter } from "next/navigation";
// // import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// // import Image from "next/image";
// // import "../../../public/style/login.css";
// // import vectorArt from "../../../public/assets/login.svg";
// // import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";
// // import { setCookie } from "cookies-next";
// // import { RootState } from "../../store/store";
// // import { useHasMounted } from "../../utils/useHasMounted";
// // import api from "@/utils/api";


// // // const LoginUrl = "http://hc-admin.shivankgautam.com/auth/login";

// // // Shown when an admin has suspended this account (login attempt, or suspended while logged in).
// // const SUSPENDED_MESSAGE = "Your access has been suspended by the admin. Please try contacting the admin.";

// // const isSuspendedError = (err) => {
// //     const data = err?.response?.data;
// //     const message = Array.isArray(data?.message) ? data.message.join(" ") : String(data?.message || "");
// //     return err?.response?.status === 401 && (data?.code === "ACCOUNT_SUSPENDED" || /suspended/i.test(message));
// // };

// // const LoginPage = () => {
// //     const [email, setEmail] = useState("");
// //     const [password, setPassword] = useState("");
// //     const [showPassword, setShowPassword] = useState(false);
// //     const [suspended, setSuspended] = useState(false);
// //     const dispatch = useDispatch();
// //     const router = useRouter();
// //     const { isLoggedIn, loading, error } = useSelector((state) => state.auth);
// //     const hasMounted = useHasMounted();

// //     // Redirected here because the account was suspended while logged in (see utils/api.js).
// //     useEffect(() => {
// //         if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("suspended") === "1") {
// //             setSuspended(true);
// //         }
// //     }, []);

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();

// //         setSuspended(false);
// //         dispatch(loginStart());

// //         try {
// //             const response = await api.post("/auth/login", { email, password });

// //             const data = response.data;

// //             if (response.data) {
// //                 if (data.accessToken && data.user) {
// //                     setCookie("authToken", data.accessToken, { path: "/" });
// //                     setCookie("authUser", JSON.stringify(data.user), { path: "/" });
// //                     dispatch(loginSuccess({ ...data.user, token: data.accessToken }));
// //                     router.push("/dashboard");
// //                 } else {
// //                     dispatch(loginFailure("Invalid response format. Missing accessToken or user."));
// //                 }
// //             } else {
// //                 dispatch(loginFailure(data.message || "Failed to authenticate"));
// //             }
// //         } catch (error) {
// //             console.error("Login Error:", error);
// //             if (isSuspendedError(error)) {
// //                 setSuspended(true);
// //                 dispatch(loginFailure(null));
// //             } else {
// //                 dispatch(loginFailure("Something went wrong. Please try again."));
// //             }
// //         }
// //     };

// //     if (!hasMounted) return null;

// //     if (isLoggedIn) {
// //         router.push("/dashboard");
// //         return null;
// //     }

// //     return (
// //         <div className="login-container">
// //             {/* Left Section - Form */}
// //             <div className="login-form-section">
// //                 <div className="login-card">
// //                     <div className="form_card w-100">
// //                         <form className="login-form"  onSubmit={handleSubmit}>
// //                             <h5 className="pb-3">Login</h5>
// //                             <div className="mb-3">
// //                                 <input
// //                                     type="email"
// //                                     className="form-control"
// //                                     name="email"
// //                                     id="email"
// //                                     value={email}
// //                                     onChange={(e) => setEmail(e.target.value)}
// //                                     aria-describedby="emailHelp"
// //                                     placeholder="Email"
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="mt-3 mb-3 login-password-wrapper">
// //                                 <input
// //                                     type={showPassword ? "text" : "password"}
// //                                     className="form-control bol"
// //                                     name="password"
// //                                     id="password"
// //                                     placeholder="Password"
// //                                     value={password}
// //                                     onChange={(e) => setPassword(e.target.value)}
// //                                     required
// //                                 />
// //                                 <div
// //                                     className="login-password-toggle"
// //                                     onClick={() => setShowPassword(!showPassword)}
// //                                 >
// //                                     {showPassword ? (
// //                                         <AiOutlineEyeInvisible size={24} />
// //                                     ) : (
// //                                         <AiOutlineEye size={24} />
// //                                     )}
// //                                 </div>
// //                             </div>
// //                             <div className="mb-4 form-check d-flex ps-1">
// //                             {suspended ? (
// //                                 <div
// //                                     role="alert"
// //                                     className="alert alert-danger w-100 mb-0"
// //                                     style={{ fontSize: "14px", padding: "10px 14px" }}
// //                                 >
// //                                     {SUSPENDED_MESSAGE}
// //                                 </div>
// //                             ) : (
// //                                 error && <p className="login-error">{error}</p>
// //                             )}
// //                             </div>
// //                             <div className="mb-4 form-check d-flex ps-1">
// //                             <button type="submit" className="login-button btn btn-warning" disabled={loading}>
// //                                 {loading ? "Signing In..." : "Sign In"}
// //                             </button>
// //                             </div>
// //                                 {/* <a
// //                                     className="text-sm text-gray-600 underline rounded-md hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-end ms-auto forgot_text text-muted"
// //                                     href="/register"
// //                                 >
// //                                     Create New Account
// //                                 </a> */}
// //                         </form>
// //                     </div>
// //                     <p className="login-footer">&copy; 2024 High Creation. All rights reserved.</p>
// //                 </div>
// //             </div>

// //             <div className="login-image-section">
// //                 <img
// //                     src="/images/login_img.png"
// //                     className="w-100 object-fit-contain"
// //                     height={450}
// //                     alt=""
// //                 decoding="async"  loading="lazy" />
// //             </div>
// //         </div>
// //     );
// // };

// // export default LoginPage;






// // "use client";

// // import React, { useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { useRouter } from "next/navigation";
// // import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// // import Image from "next/image";
// // import "../../../public/style/login.css";
// // import vectorArt from "../../../public/assets/login.svg";
// // import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";
// // import { setCookie } from "cookies-next";
// // import { RootState } from "../../store/store";
// // import { useHasMounted } from "../../utils/useHasMounted";
// // import api from "@/utils/api";


// // // const LoginUrl = "http://hc-admin.shivankgautam.com/auth/login";

// // const LoginPage = () => {
// //     const [email, setEmail] = useState("");
// //     const [password, setPassword] = useState("");
// //     const [showPassword, setShowPassword] = useState(false);
// //     const dispatch = useDispatch();
// //     const router = useRouter();
// //     const { isLoggedIn, loading, error } = useSelector((state) => state.auth);
// //     const hasMounted = useHasMounted();

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();

// //         dispatch(loginStart());

// //         try {
// //             const response = await api.post("/auth/login", { email, password });

// //             const data = response.data;

// //             if (response.data) {
// //                 if (data.accessToken && data.user) {
// //                     setCookie("authToken", data.accessToken, { path: "/" });
// //                     setCookie("authUser", JSON.stringify(data.user), { path: "/" });
// //                     dispatch(loginSuccess({ ...data.user, token: data.accessToken }));
// //                     router.push("/dashboard");
// //                 } else {
// //                     dispatch(loginFailure("Invalid response format. Missing accessToken or user."));
// //                 }
// //             } else {
// //                 dispatch(loginFailure(data.message || "Failed to authenticate"));
// //             }
// //         } catch (error) {
// //             console.error("Login Error:", error);
// //             dispatch(loginFailure("Something went wrong. Please try again."));
// //         }
// //     };

// //     if (!hasMounted) return null;

// //     if (isLoggedIn) {
// //         router.push("/dashboard");
// //         return null;
// //     }

// //     return (
// //         <div className="login-container">
// //             {/* Left Section - Form */}
// //             <div className="login-form-section">
// //                 <div className="login-card">
// //                     <div className="form_card w-100">
// //                         <form className="login-form"  onSubmit={handleSubmit}>
// //                             <h5 className="pb-3">Login</h5>
// //                             <div className="mb-3">
// //                                 <input
// //                                     type="email"
// //                                     className="form-control"
// //                                     name="email"
// //                                     id="email"
// //                                     value={email}
// //                                     onChange={(e) => setEmail(e.target.value)}
// //                                     aria-describedby="emailHelp"
// //                                     placeholder="Email"
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="mt-3 mb-3 login-password-wrapper">
// //                                 <input
// //                                     type={showPassword ? "text" : "password"}
// //                                     className="form-control bol"
// //                                     name="password"
// //                                     id="password"
// //                                     placeholder="Password"
// //                                     value={password}
// //                                     onChange={(e) => setPassword(e.target.value)}
// //                                     required
// //                                 />
// //                                 <div
// //                                     className="login-password-toggle"
// //                                     onClick={() => setShowPassword(!showPassword)}
// //                                 >
// //                                     {showPassword ? (
// //                                         <AiOutlineEyeInvisible size={24} />
// //                                     ) : (
// //                                         <AiOutlineEye size={24} />
// //                                     )}
// //                                 </div>
// //                             </div>
// //                             <div className="mb-4 form-check d-flex ps-1">
// //                             {error && <p className="login-error">{error}</p>}
// //                             </div>
// //                             <div className="mb-4 form-check d-flex ps-1">
// //                             <button type="submit" className="login-button btn btn-warning" disabled={loading}>
// //                                 {loading ? "Signing In..." : "Sign In"}
// //                             </button>
// //                             </div>
// //                                 {/* <a
// //                                     className="text-sm text-gray-600 underline rounded-md hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-end ms-auto forgot_text text-muted"
// //                                     href="/register"
// //                                 >
// //                                     Create New Account
// //                                 </a> */}
// //                         </form>
// //                     </div>
// //                     <p className="login-footer">&copy; 2024 High Creation. All rights reserved.</p>
// //                 </div>
// //             </div>

// //             <div className="login-image-section">
// //                 <img
// //                     src="/images/login_img.png"
// //                     className="w-100 object-fit-contain"
// //                     height={450}
// //                     alt=""
// //                 decoding="async"  loading="lazy" />
// //             </div>
// //         </div>
// //     );
// // };

// // export default LoginPage;







// "use client";

// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useRouter } from "next/navigation";
// import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// import Image from "next/image";
// import "../../../public/style/login.css";
// import vectorArt from "../../../public/assets/login.svg";
// import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";
// import { setCookie } from "cookies-next";
// import { RootState } from "../../store/store";
// import { useHasMounted } from "../../utils/useHasMounted";
// import api from "@/utils/api";
// import axios from "axios";
// import { authCookieOptions, apiBaseUrl } from "../../utils/sessionCookies";
// import TwoFactorSetupPanel from "../components/TwoFactorSetupPanel";


// // const LoginUrl = "http://hc-admin.shivankgautam.com/auth/login";

// // Shown when an admin has suspended this account (login attempt, or suspended while logged in).
// const SUSPENDED_MESSAGE = "Your access has been suspended by the admin. Please try contacting the admin.";

// const isSuspendedError = (err) => {
//     const data = err?.response?.data;
//     const message = Array.isArray(data?.message) ? data.message.join(" ") : String(data?.message || "");
//     return err?.response?.status === 401 && (data?.code === "ACCOUNT_SUSPENDED" || /suspended/i.test(message));
// };

// // Message from the API (e.g. "Too many failed attempts ... locked") if it sent one.
// const apiMessage = (err) => {
//     const m = err?.response?.data?.message;
//     return Array.isArray(m) ? m.join(" ") : m || "";
// };

// // Pre-login calls use plain axios: no stored token must be attached, and the browser keeps
// // the protected session cookie the API sets (withCredentials).
// const authApi = (path, body, token) =>
//     axios.post(`${apiBaseUrl()}${path}`, body || {}, {
//         withCredentials: true,
//         headers: token ? { Authorization: `Bearer ${token}` } : undefined,
//     });

// const LoginPage = () => {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [suspended, setSuspended] = useState(false);
//     // step: "password" -> (optional) "code" or "setup" -> logged in
//     const [step, setStep] = useState("password");
//     const [challengeToken, setChallengeToken] = useState("");
//     const [code, setCode] = useState("");
//     const [localError, setLocalError] = useState("");
//     const [verifying, setVerifying] = useState(false);
//     const dispatch = useDispatch();
//     const router = useRouter();
//     const { isLoggedIn, loading, error } = useSelector((state) => state.auth);
//     const hasMounted = useHasMounted();

//     // Redirected here because the account was suspended while logged in (see utils/api.js).
//     useEffect(() => {
//         if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("suspended") === "1") {
//             setSuspended(true);
//         }
//     }, []);

//     // Same as before: store the login and open the dashboard.
//     const finishLogin = (data) => {
//         if (data?.accessToken && data?.user) {
//             setCookie("authToken", data.accessToken, authCookieOptions());
//             setCookie("authUser", JSON.stringify(data.user), authCookieOptions());
//             dispatch(loginSuccess({ ...data.user, token: data.accessToken }));
//             router.push("/dashboard");
//         } else {
//             dispatch(loginFailure("Invalid response format. Missing accessToken or user."));
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         setSuspended(false);
//         setLocalError("");
//         dispatch(loginStart());

//         try {
//             const response = await api.post("/auth/login", { email, password });

//             const data = response.data;

//             if (data) {
//                 if (data.twoFactorRequired && data.challengeToken) {
//                     dispatch(loginFailure(null));
//                     setChallengeToken(data.challengeToken);
//                     setCode("");
//                     setStep("code");
//                 } else if (data.twoFactorSetupRequired && data.challengeToken) {
//                     dispatch(loginFailure(null));
//                     setChallengeToken(data.challengeToken);
//                     setStep("setup");
//                 } else {
//                     finishLogin(data);
//                 }
//             } else {
//                 dispatch(loginFailure(data?.message || "Failed to authenticate"));
//             }
//         } catch (error) {
//             console.error("Login Error:", error);
//             if (isSuspendedError(error)) {
//                 setSuspended(true);
//                 dispatch(loginFailure(null));
//             } else if (error?.response?.status === 429) {
//                 dispatch(loginFailure(apiMessage(error) || "Too many attempts. Please try again later."));
//             } else if (error?.response?.status === 401) {
//                 dispatch(loginFailure("Invalid email or password."));
//             } else {
//                 dispatch(loginFailure("Something went wrong. Please try again."));
//             }
//         }
//     };

//     const handleCodeSubmit = async (e) => {
//         e.preventDefault();
//         setLocalError("");
//         setVerifying(true);
//         try {
//             const res = await authApi("/auth/2fa/verify", { challengeToken, code: code.trim() });
//             finishLogin(res.data);
//         } catch (err) {
//             if (isSuspendedError(err)) {
//                 setStep("password");
//                 setSuspended(true);
//             } else if (err?.response?.status === 429) {
//                 setStep("password");
//                 setPassword("");
//                 dispatch(loginFailure(apiMessage(err)));
//             } else if (err?.response?.status === 401 && /expired|sign in again/i.test(apiMessage(err))) {
//                 setStep("password");
//                 dispatch(loginFailure("Your sign-in step expired. Please sign in again."));
//             } else {
//                 setLocalError(apiMessage(err) || "That code is not correct. Please try again.");
//             }
//         } finally {
//             setVerifying(false);
//         }
//     };

//     const backToPassword = () => {
//         setStep("password");
//         setChallengeToken("");
//         setCode("");
//         setLocalError("");
//         dispatch(loginFailure(null));
//     };

//     if (!hasMounted) return null;

//     if (isLoggedIn) {
//         router.push("/dashboard");
//         return null;
//     }

//     return (
//         <div className="login-container">
//             {/* Left Section - Form */}
//             <div className="login-form-section">
//                 <div className="login-card">
//                     <div className="form_card w-100">
//                         {step === "password" && (
//                         <form className="login-form"  onSubmit={handleSubmit}>
//                             <h5 className="pb-3">Login</h5>
//                             <div className="mb-3">
//                                 <input
//                                     type="email"
//                                     className="form-control"
//                                     name="email"
//                                     id="email"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                     aria-describedby="emailHelp"
//                                     placeholder="Email"
//                                     required
//                                 />
//                             </div>
//                             <div className="mt-3 mb-3 login-password-wrapper">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     className="form-control bol"
//                                     name="password"
//                                     id="password"
//                                     placeholder="Password"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     required
//                                 />
//                                 <div
//                                     className="login-password-toggle"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                 >
//                                     {showPassword ? (
//                                         <AiOutlineEyeInvisible size={24} />
//                                     ) : (
//                                         <AiOutlineEye size={24} />
//                                     )}
//                                 </div>
//                             </div>
//                             <div className="mb-4 form-check d-flex ps-1">
//                             {suspended ? (
//                                 <div
//                                     role="alert"
//                                     className="alert alert-danger w-100 mb-0"
//                                     style={{ fontSize: "14px", padding: "10px 14px" }}
//                                 >
//                                     {SUSPENDED_MESSAGE}
//                                 </div>
//                             ) : (
//                                 error && <p className="login-error">{error}</p>
//                             )}
//                             </div>
//                             <div className="mb-4 form-check d-flex ps-1">
//                             <button type="submit" className="login-button btn btn-warning" disabled={loading}>
//                                 {loading ? "Signing In..." : "Sign In"}
//                             </button>
//                             </div>
//                         </form>
//                         )}

//                         {step === "code" && (
//                         <form className="login-form" onSubmit={handleCodeSubmit}>
//                             <h5 className="pb-2">Two-step verification</h5>
//                             <p style={{ fontSize: 14 }} className="text-muted">
//                                 Open <strong>Google Authenticator</strong> and enter the 6-digit code for this CMS.
//                                 Lost your phone? Enter one of your recovery codes instead.
//                             </p>
//                             <div className="mb-3">
//                                 <input
//                                     type="text"
//                                     inputMode="text"
//                                     autoComplete="one-time-code"
//                                     autoFocus
//                                     className="form-control"
//                                     placeholder="123456"
//                                     maxLength={12}
//                                     value={code}
//                                     onChange={(e) => setCode(e.target.value)}
//                                     required
//                                 />
//                             </div>
//                             {localError && <p className="login-error">{localError}</p>}
//                             <div className="mb-3 d-flex gap-2">
//                                 <button type="submit" className="login-button btn btn-warning" disabled={verifying}>
//                                     {verifying ? "Verifying..." : "Verify"}
//                                 </button>
//                                 <button type="button" className="btn btn-link" onClick={backToPassword}>Back</button>
//                             </div>
//                         </form>
//                         )}

//                         {step === "setup" && (
//                         <div className="login-form">
//                             <h5 className="pb-2">Set up two-step verification</h5>
//                             <p style={{ fontSize: 14 }} className="text-muted">
//                                 Your administrator requires Google Authenticator for CMS sign-in. This takes a minute.
//                             </p>
//                             <TwoFactorSetupPanel
//                                 startSetup={async () => (await authApi("/auth/2fa/setup", {}, challengeToken)).data}
//                                 confirm={async (c) => (await authApi("/auth/2fa/enable", { code: c }, challengeToken)).data}
//                                 onDone={(result) => finishLogin(result)}
//                                 onCancel={backToPassword}
//                             />
//                         </div>
//                         )}
//                     </div>
//                     <p className="login-footer">&copy; 2024 High Creation. All rights reserved.</p>
//                 </div>
//             </div>

//             <div className="login-image-section">
//                 <img
//                     src="/images/login_img.png"
//                     className="w-100 object-fit-contain"
//                     height={450}
//                     alt=""
//                 decoding="async"  loading="lazy" />
//             </div>
//         </div>
//     );
// };

// export default LoginPage;




"use client";
import { SeoImg } from "@/app/components/SeoImg";

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Image from "next/image";
import "../../../public/style/login.css";
import vectorArt from "../../../public/assets/login.svg";
import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";
import { setCookie } from "cookies-next";
import { RootState } from "../../store/store";
import { useHasMounted } from "../../utils/useHasMounted";
import api from "@/utils/api";
import axios from "axios";
import { authCookieOptions, apiBaseUrl } from "../../utils/sessionCookies";
import TwoFactorSetupPanel from "../components/TwoFactorSetupPanel";


// const LoginUrl = "http://hc-admin.shivankgautam.com/auth/login";

// Shown when an admin has suspended this account (login attempt, or suspended while logged in).
const SUSPENDED_MESSAGE = "Your access has been suspended by the admin. Please try contacting the admin.";

const isSuspendedError = (err) => {
    const data = err?.response?.data;
    const message = Array.isArray(data?.message) ? data.message.join(" ") : String(data?.message || "");
    return err?.response?.status === 401 && (data?.code === "ACCOUNT_SUSPENDED" || /suspended/i.test(message));
};

// Message from the API (e.g. "Too many failed attempts ... locked") if it sent one.
const apiMessage = (err) => {
    const m = err?.response?.data?.message;
    return Array.isArray(m) ? m.join(" ") : m || "";
};

// Pre-login calls use plain axios: no stored token must be attached, and the browser keeps
// the protected session cookie the API sets (withCredentials).
const authApi = (path, body, token) =>
    axios.post(`${apiBaseUrl()}${path}`, body || {}, {
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [suspended, setSuspended] = useState(false);
    // step: "password" -> (optional) "code" or "setup" -> logged in
    const [step, setStep] = useState("password");
    const [challengeToken, setChallengeToken] = useState("");
    const [code, setCode] = useState("");
    const [localError, setLocalError] = useState("");
    const [verifying, setVerifying] = useState(false);
    const dispatch = useDispatch();
    const router = useRouter();
    const { isLoggedIn, loading, error } = useSelector((state) => state.auth);
    const hasMounted = useHasMounted();

    // Redirected here because the account was suspended while logged in (see utils/api.js).
    useEffect(() => {
        if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("suspended") === "1") {
            setSuspended(true);
        }
    }, []);

    // Same as before: store the login and open the dashboard.
    const finishLogin = (data) => {
        if (data?.accessToken && data?.user) {
            setCookie("authToken", data.accessToken, authCookieOptions());
            setCookie("authUser", JSON.stringify(data.user), authCookieOptions());
            dispatch(loginSuccess({ ...data.user, token: data.accessToken }));
            router.push("/dashboard");
        } else {
            dispatch(loginFailure("Invalid response format. Missing accessToken or user."));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuspended(false);
        setLocalError("");
        dispatch(loginStart());

        try {
            const response = await api.post("/auth/login", { email, password });

            const data = response.data;

            if (data) {
                if (data.twoFactorRequired && data.challengeToken) {
                    dispatch(loginFailure(null));
                    setChallengeToken(data.challengeToken);
                    setCode("");
                    setStep("code");
                } else if (data.twoFactorSetupRequired && data.challengeToken) {
                    dispatch(loginFailure(null));
                    setChallengeToken(data.challengeToken);
                    setStep("setup");
                } else {
                    finishLogin(data);
                }
            } else {
                dispatch(loginFailure(data?.message || "Failed to authenticate"));
            }
        } catch (error) {
            console.error("Login Error:", error);
            if (isSuspendedError(error)) {
                setSuspended(true);
                dispatch(loginFailure(null));
            } else if (error?.response?.status === 429) {
                dispatch(loginFailure(apiMessage(error) || "Too many attempts. Please try again later."));
            } else if (error?.response?.status === 401) {
                dispatch(loginFailure("Invalid email or password."));
            } else {
                dispatch(loginFailure("Something went wrong. Please try again."));
            }
        }
    };

    const handleCodeSubmit = async (e) => {
        e.preventDefault();
        setLocalError("");
        setVerifying(true);
        try {
            const res = await authApi("/auth/2fa/verify", { challengeToken, code: code.trim() });
            finishLogin(res.data);
        } catch (err) {
            if (isSuspendedError(err)) {
                setStep("password");
                setSuspended(true);
            } else if (err?.response?.status === 429) {
                setStep("password");
                setPassword("");
                dispatch(loginFailure(apiMessage(err)));
            } else if (err?.response?.status === 401 && /expired|sign in again/i.test(apiMessage(err))) {
                setStep("password");
                dispatch(loginFailure("Your sign-in step expired. Please sign in again."));
            } else {
                setLocalError(apiMessage(err) || "That code is not correct. Please try again.");
            }
        } finally {
            setVerifying(false);
        }
    };

    const backToPassword = () => {
        setStep("password");
        setChallengeToken("");
        setCode("");
        setLocalError("");
        dispatch(loginFailure(null));
    };

    if (!hasMounted) return null;

    if (isLoggedIn) {
        router.push("/dashboard");
        return null;
    }

    return (
        <div className="login-container">
            {/* Left Section - Form */}
            <div className="login-form-section">
                <div className="login-card">
                    <div className="form_card w-100">
                        {step === "password" && (
                        <form className="login-form"  onSubmit={handleSubmit}>
                            <h5 className="pb-3">Login</h5>
                            <div className="mb-3">
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    aria-describedby="emailHelp"
                                    placeholder="Email"
                                    required
                                />
                            </div>
                            <div className="mt-3 mb-3 login-password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control bol"
                                    name="password"
                                    id="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <div
                                    className="login-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <AiOutlineEyeInvisible size={24} />
                                    ) : (
                                        <AiOutlineEye size={24} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-4 form-check d-flex ps-1">
                            {suspended ? (
                                <div
                                    role="alert"
                                    className="alert alert-danger w-100 mb-0"
                                    style={{ fontSize: "14px", padding: "10px 14px" }}
                                >
                                    {SUSPENDED_MESSAGE}
                                </div>
                            ) : (
                                error && <p className="login-error">{error}</p>
                            )}
                            </div>
                            <div className="mb-4 form-check d-flex ps-1">
                            <button type="submit" className="login-button btn btn-warning" disabled={loading}>
                                {loading ? "Signing In..." : "Sign In"}
                            </button>
                            </div>
                        </form>
                        )}

                        {step === "code" && (
                        <form className="login-form" onSubmit={handleCodeSubmit}>
                            <h5 className="pb-2">Two-step verification</h5>
                            <p style={{ fontSize: 14 }} className="text-muted">
                                Open <strong>Google Authenticator</strong> and enter the 6-digit code for this CMS.
                                Lost your phone? Enter one of your recovery codes instead.
                            </p>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    inputMode="text"
                                    autoComplete="one-time-code"
                                    autoFocus
                                    className="form-control"
                                    placeholder="123456"
                                    maxLength={12}
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    required
                                />
                            </div>
                            {localError && <p className="login-error">{localError}</p>}
                            <div className="mb-3 d-flex gap-2">
                                <button type="submit" className="login-button btn btn-warning" disabled={verifying}>
                                    {verifying ? "Verifying..." : "Verify"}
                                </button>
                                <button type="button" className="btn btn-link" onClick={backToPassword}>Back</button>
                            </div>
                        </form>
                        )}

                        {step === "setup" && (
                        <div className="login-form">
                            <h5 className="pb-2">Set up two-step verification</h5>
                            <p style={{ fontSize: 14 }} className="text-muted">
                                Your administrator requires Google Authenticator for CMS sign-in. This takes a minute.
                            </p>
                            <TwoFactorSetupPanel
                                startSetup={async () => (await authApi("/auth/2fa/setup", {}, challengeToken)).data}
                                confirm={async (c) => (await authApi("/auth/2fa/enable", { code: c }, challengeToken)).data}
                                onDone={(result) => finishLogin(result)}
                                onCancel={backToPassword}
                            />
                        </div>
                        )}
                    </div>
                    <p className="login-footer">&copy; 2024 High Creation. All rights reserved.</p>
                </div>
            </div>

            <div className="login-image-section">
                <SeoImg
                    src="/images/login_img.png"
                    className="w-100 object-fit-contain"
                    height={450}
                    alt=""
                decoding="async"  loading="lazy" />
            </div>
        </div>
    );
};

export default LoginPage;
