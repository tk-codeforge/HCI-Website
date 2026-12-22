// // // // // // // src/app/cms/site-setting/page.jsx
// // // // // // "use client";
// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import { useSelector } from "react-redux";
// // // // // // import { useRouter } from "next/navigation";
// // // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // // import api from "@/utils/api";
// // // // // // import { toast } from "react-toastify";
// // // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // // Define the fonts you want available in the dropdown
// // // // // // const FONT_OPTIONS = [
// // // // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // // // ];

// // // // // // const GlobalSettings = () => {
// // // // // //     const router = useRouter();
// // // // // //     const user = useSelector((state) => state.auth.user);
// // // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // // //     const { isAdmin } = getCmsAccess(user);
// // // // // //     const [loading, setLoading] = useState(true);
// // // // // //     const [saving, setSaving] = useState(false);
// // // // // //     const [formData, setFormData] = useState({
// // // // // //         phone: "", email: "", address: "", 
// // // // // //         facebook_url: "", instagram_url: "", 
// // // // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // // // //         heading_font: "Poppins", // 🌟 Added Default
// // // // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // // // //     });

// // // // // //     useEffect(() => {
// // // // // //         if (user && !isAdmin) {
// // // // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // // // //             router.push("/dashboard");
// // // // // //         }
// // // // // //     }, [isAdmin, router, user]);

// // // // // //     useEffect(() => {
// // // // // //         const fetchSettings = async () => {
// // // // // //             try {
// // // // // //                 const response = await api.get("/site-settings");
// // // // // //                 if (response.data) setFormData(response.data);
// // // // // //             } catch (err) {
// // // // // //                 toast.error("Failed to load settings.");
// // // // // //             } finally {
// // // // // //                 setLoading(false);
// // // // // //             }
// // // // // //         };
// // // // // //         fetchSettings();
// // // // // //     }, []);

// // // // // //     const handleInputChange = (e) => {
// // // // // //         const { name, value } = e.target;
// // // // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // // // //     };

// // // // // //     const handleSave = async (e) => {
// // // // // //         e.preventDefault();
// // // // // //         setSaving(true);
// // // // // //         try {
// // // // // //             const token = authToken || localStorage.getItem("token");
// // // // // //             await api.patch("/site-settings", formData, {
// // // // // //                 headers: { Authorization: `Bearer ${token}` }
// // // // // //             });
// // // // // //             toast.success("Global Settings successfully updated!");
// // // // // //         } catch (error) {
// // // // // //             toast.error("Failed to save settings.");
// // // // // //         } finally {
// // // // // //             setSaving(false);
// // // // // //         }
// // // // // //     };

// // // // // //     if (user && !isAdmin) return null;

// // // // // //     return (
// // // // // //         <AuthMainLayout>
// // // // // //             <div className="container my-5">
// // // // // //                 <div className="card shadow-sm border-0">
// // // // // //                     <div className="card-header bg-dark text-white py-3">
// // // // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // // // //                     </div>
// // // // // //                     <div className="card-body p-4">
// // // // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // // // //                                         {FONT_OPTIONS.map(font => (
// // // // // //                                             <option key={font} value={font}>{font}</option>
// // // // // //                                         ))}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // // // //                                         {FONT_OPTIONS.map(font => (
// // // // // //                                             <option key={font} value={font}>{font}</option>
// // // // // //                                         ))}
// // // // // //                                     </select>
// // // // // //                                 </div>

// // // // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // // // <div className="col-md-4 mt-3">
// // // // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // // // //     <div className="input-group">
// // // // // //         <input 
// // // // // //             type="number" 
// // // // // //             className="form-control" 
// // // // // //             name="carousel_speed" 
// // // // // //             min="3" 
// // // // // //             max="20" 
// // // // // //             value={formData.carousel_speed || 7} 
// // // // // //             onChange={handleInputChange} 
// // // // // //             placeholder="e.g. 7" 
// // // // // //         />
// // // // // //         <span className="input-group-text">Sec</span>
// // // // // //     </div>
// // // // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // // // </div>

// // // // // //                                 {/* CONTACT DETAILS SECTION */}
// // // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-12">
// // // // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // // // //                                 </div>

// // // // // //                                 {/* SOCIAL LINKS SECTION */}
// // // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // // // //                                 </div>
// // // // // //                                 <div className="col-md-6">
// // // // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // // // //                                 </div>

// // // // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // // // //                                     </button>
// // // // // //                                 </div>
// // // // // //                             </form>
// // // // // //                         )}
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>
// // // // // //         </AuthMainLayout>
// // // // // //     );
// // // // // // };

// // // // // // export default GlobalSettings;




// // // // // // src/app/cms/site-setting/page.jsx
// // // // // "use client";
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import { useRouter } from "next/navigation";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // import {
// // // // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // // // //     isListedFont, fontStack, googleFontsHref,
// // // // // } from "@/utils/typographyFonts";

// // // // // const GlobalSettings = () => {
// // // // //     const router = useRouter();
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [saving, setSaving] = useState(false);
// // // // //     const [formData, setFormData] = useState({
// // // // //         phone: "", email: "", address: "", 
// // // // //         facebook_url: "", instagram_url: "", 
// // // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // // //         heading_font: DEFAULT_FONT,
// // // // //         paragraph_font: DEFAULT_FONT
// // // // //     });
// // // // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // // // //     const [fontMode, setFontMode] = useState("single");
// // // // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // // // //     const [customHeading, setCustomHeading] = useState("");
// // // // //     const [customParagraph, setCustomParagraph] = useState("");

// // // // //     useEffect(() => {
// // // // //         if (user && !isAdmin) {
// // // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // // //             router.push("/dashboard");
// // // // //         }
// // // // //     }, [isAdmin, router, user]);

// // // // //     useEffect(() => {
// // // // //         const fetchSettings = async () => {
// // // // //             try {
// // // // //                 const response = await api.get("/site-settings");
// // // // //                 if (response.data) {
// // // // //                     const data = response.data;
// // // // //                     const h = data.heading_font || DEFAULT_FONT;
// // // // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // // // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // // // //                     setFontMode(h === p ? "single" : "separate");
// // // // //                     if (!isListedFont(h)) setCustomHeading(h);
// // // // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // // // //                 }
// // // // //             } catch (err) {
// // // // //                 toast.error("Failed to load settings.");
// // // // //             } finally {
// // // // //                 setLoading(false);
// // // // //             }
// // // // //         };
// // // // //         fetchSettings();
// // // // //     }, []);

// // // // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // // // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // // // //     const paragraphValue = fontMode === "single"
// // // // //         ? headingValue
// // // // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // // // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // // // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // // // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // // // //     useEffect(() => {
// // // // //         if (headingInvalid || paragraphInvalid) return;
// // // // //         const href = googleFontsHref(headingValue, paragraphValue);
// // // // //         if (!href) return;
// // // // //         const link = document.createElement("link");
// // // // //         link.rel = "stylesheet";
// // // // //         link.href = href;
// // // // //         document.head.appendChild(link);
// // // // //         return () => { document.head.removeChild(link); };
// // // // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // // // //     const handleFontSelect = (field, setCustom) => (e) => {
// // // // //         const value = e.target.value;
// // // // //         if (value === CUSTOM_FONT_VALUE) {
// // // // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // // // //             return;
// // // // //         }
// // // // //         setCustom("");
// // // // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // // // //     };

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value } = e.target;
// // // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleSave = async (e) => {
// // // // //         e.preventDefault();
// // // // //         setSaving(true);
// // // // //         try {
// // // // //             if (headingInvalid || paragraphInvalid) {
// // // // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // // // //                 setSaving(false);
// // // // //                 return;
// // // // //             }
// // // // //             const token = authToken || localStorage.getItem("token");
// // // // //             await api.patch("/site-settings", {
// // // // //                 ...formData,
// // // // //                 heading_font: headingValue,
// // // // //                 paragraph_font: paragraphValue,
// // // // //             }, {
// // // // //                 headers: { Authorization: `Bearer ${token}` }
// // // // //             });
// // // // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // // // //             // Refresh the website's cached typography right away, so the change shows on every page
// // // // //             try {
// // // // //                 await fetch("/api/revalidate-typography", {
// // // // //                     method: "POST",
// // // // //                     headers: { Authorization: `Bearer ${token}` },
// // // // //                 });
// // // // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // // // //             toast.success("Global Settings successfully updated!");
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to save settings.");
// // // // //         } finally {
// // // // //             setSaving(false);
// // // // //         }
// // // // //     };

// // // // //     if (user && !isAdmin) return null;

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-header bg-dark text-white py-3">
// // // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // // //                     </div>
// // // // //                     <div className="card-body p-4">
// // // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // // // //                                 <div className="col-md-12">
// // // // //                                     <div className="form-check form-check-inline">
// // // // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // // // //                                     </div>
// // // // //                                     <div className="form-check form-check-inline">
// // // // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // // // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // // // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // // // //                                         ))}
// // // // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // // //                                     </select>
// // // // //                                     {customHeading && (
// // // // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // // //                                     )}
// // // // //                                 </div>
// // // // //                                 {fontMode === "separate" && (
// // // // //                                     <div className="col-md-6">
// // // // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // // // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // // // //                                             {FONT_OPTIONS.map(font => (
// // // // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // // // //                                             ))}
// // // // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // // //                                         </select>
// // // // //                                         {customParagraph && (
// // // // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // // //                                         )}
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                                 <div className="col-md-12">
// // // // //                                     <div className="border rounded p-3 bg-light">
// // // // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // // // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // // // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // // // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // // // //                                     </div>
// // // // //                                 </div>

// // // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // // <div className="col-md-4 mt-3">
// // // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // // //     <div className="input-group">
// // // // //         <input 
// // // // //             type="number" 
// // // // //             className="form-control" 
// // // // //             name="carousel_speed" 
// // // // //             min="3" 
// // // // //             max="20" 
// // // // //             value={formData.carousel_speed || 7} 
// // // // //             onChange={handleInputChange} 
// // // // //             placeholder="e.g. 7" 
// // // // //         />
// // // // //         <span className="input-group-text">Sec</span>
// // // // //     </div>
// // // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // // </div>

// // // // //                                 {/* CONTACT DETAILS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-12">
// // // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // // //                                 </div>

// // // // //                                 {/* SOCIAL LINKS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // // //                                 </div>

// // // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // // //                                     </button>
// // // // //                                 </div>
// // // // //                             </form>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default GlobalSettings;


// // // // // // src/app/cms/site-setting/page.jsx
// // // // // "use client";
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import { useRouter } from "next/navigation";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // Define the fonts you want available in the dropdown
// // // // // const FONT_OPTIONS = [
// // // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // // ];

// // // // // const GlobalSettings = () => {
// // // // //     const router = useRouter();
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [saving, setSaving] = useState(false);
// // // // //     const [formData, setFormData] = useState({
// // // // //         phone: "", email: "", address: "", 
// // // // //         facebook_url: "", instagram_url: "", 
// // // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // // //         heading_font: "Poppins", // 🌟 Added Default
// // // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // // //     });

// // // // //     useEffect(() => {
// // // // //         if (user && !isAdmin) {
// // // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // // //             router.push("/dashboard");
// // // // //         }
// // // // //     }, [isAdmin, router, user]);

// // // // //     useEffect(() => {
// // // // //         const fetchSettings = async () => {
// // // // //             try {
// // // // //                 const response = await api.get("/site-settings");
// // // // //                 if (response.data) setFormData(response.data);
// // // // //             } catch (err) {
// // // // //                 toast.error("Failed to load settings.");
// // // // //             } finally {
// // // // //                 setLoading(false);
// // // // //             }
// // // // //         };
// // // // //         fetchSettings();
// // // // //     }, []);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value } = e.target;
// // // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleSave = async (e) => {
// // // // //         e.preventDefault();
// // // // //         setSaving(true);
// // // // //         try {
// // // // //             const token = authToken || localStorage.getItem("token");
// // // // //             await api.patch("/site-settings", formData, {
// // // // //                 headers: { Authorization: `Bearer ${token}` }
// // // // //             });
// // // // //             toast.success("Global Settings successfully updated!");
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to save settings.");
// // // // //         } finally {
// // // // //             setSaving(false);
// // // // //         }
// // // // //     };

// // // // //     if (user && !isAdmin) return null;

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-header bg-dark text-white py-3">
// // // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // // //                     </div>
// // // // //                     <div className="card-body p-4">
// // // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>

// // // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // // <div className="col-md-4 mt-3">
// // // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // // //     <div className="input-group">
// // // // //         <input 
// // // // //             type="number" 
// // // // //             className="form-control" 
// // // // //             name="carousel_speed" 
// // // // //             min="3" 
// // // // //             max="20" 
// // // // //             value={formData.carousel_speed || 7} 
// // // // //             onChange={handleInputChange} 
// // // // //             placeholder="e.g. 7" 
// // // // //         />
// // // // //         <span className="input-group-text">Sec</span>
// // // // //     </div>
// // // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // // </div>

// // // // //                                 {/* CONTACT DETAILS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-12">
// // // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // // //                                 </div>

// // // // //                                 {/* SOCIAL LINKS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // // //                                 </div>

// // // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // // //                                     </button>
// // // // //                                 </div>
// // // // //                             </form>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default GlobalSettings;




// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // import {
// // // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // // //     isListedFont, fontStack, googleFontsHref,
// // // // } from "@/utils/typographyFonts";
// // // // import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";

// // // // // ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
// // // // const ColorField = ({ label, value, onChange }) => {
// // // //     const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
// // // //     return (
// // // //         <div className="col-lg-4 col-6">
// // // //             <label className="form-label small fw-bold mb-1">{label}</label>
// // // //             <div className="input-group input-group-sm">
// // // //                 <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
// // // //                 <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // };

// // // // const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
// // // //     <div className="col-lg-3 col-6">
// // // //         <label className="form-label small fw-bold mb-1">{label}</label>
// // // //         <div className="input-group input-group-sm">
// // // //             <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
// // // //             <span className="input-group-text">{unit}</span>
// // // //         </div>
// // // //     </div>
// // // // );

// // // // const PreviewButton = ({ shared, v, children }) => {
// // // //     const [hover, setHover] = useState(false);
// // // //     return (
// // // //         <button
// // // //             type="button"
// // // //             onMouseEnter={() => setHover(true)}
// // // //             onMouseLeave={() => setHover(false)}
// // // //             style={{
// // // //                 fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
// // // //                 fontSize: `${shared.font_size}px`,
// // // //                 fontWeight: shared.font_weight,
// // // //                 textTransform: shared.text_transform,
// // // //                 letterSpacing: `${shared.letter_spacing}px`,
// // // //                 borderRadius: `${shared.radius}px`,
// // // //                 padding: `${shared.padding_y}px ${shared.padding_x}px`,
// // // //                 lineHeight: 1.4,
// // // //                 cursor: "pointer",
// // // //                 transition: "all .2s ease",
// // // //                 backgroundColor: hover ? v.hover_bg : v.bg,
// // // //                 color: hover ? v.hover_text : v.text,
// // // //                 border: `1px solid ${hover ? v.hover_border : v.border}`,
// // // //             }}
// // // //         >
// // // //             {children}
// // // //         </button>
// // // //     );
// // // // };

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: DEFAULT_FONT,
// // // //         paragraph_font: DEFAULT_FONT
// // // //     });
// // // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // // //     const [fontMode, setFontMode] = useState("single");
// // // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // // //     const [customHeading, setCustomHeading] = useState("");
// // // //     const [customParagraph, setCustomParagraph] = useState("");
// // // //     // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
// // // //     const [btn, setBtn] = useState(mergeButtonStyle(null));
// // // //     const setBtnVal = (group, key) => (value) =>
// // // //         setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
// // // //     const btnPreview = mergeButtonStyle(btn);
// // // //     const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) {
// // // //                     const data = response.data;
// // // //                     const h = data.heading_font || DEFAULT_FONT;
// // // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // // //                     setBtn(mergeButtonStyle(data.button_style));
// // // //                     setFontMode(h === p ? "single" : "separate");
// // // //                     if (!isListedFont(h)) setCustomHeading(h);
// // // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // // //                 }
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // // //     const paragraphValue = fontMode === "single"
// // // //         ? headingValue
// // // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // // //     useEffect(() => {
// // // //         if (headingInvalid || paragraphInvalid) return;
// // // //         const href = googleFontsHref(headingValue, paragraphValue);
// // // //         if (!href) return;
// // // //         const link = document.createElement("link");
// // // //         link.rel = "stylesheet";
// // // //         link.href = href;
// // // //         document.head.appendChild(link);
// // // //         return () => { document.head.removeChild(link); };
// // // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // // //     const handleFontSelect = (field, setCustom) => (e) => {
// // // //         const value = e.target.value;
// // // //         if (value === CUSTOM_FONT_VALUE) {
// // // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // // //             return;
// // // //         }
// // // //         setCustom("");
// // // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // // //     };

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             if (headingInvalid || paragraphInvalid) {
// // // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // // //                 setSaving(false);
// // // //                 return;
// // // //             }
// // // //             if (btnInvalid) {
// // // //                 toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
// // // //                 setSaving(false);
// // // //                 return;
// // // //             }
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", {
// // // //                 ...formData,
// // // //                 heading_font: headingValue,
// // // //                 paragraph_font: paragraphValue,
// // // //                 button_style: btnPreview,
// // // //             }, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // // //             setBtn(btnPreview);
// // // //             // Refresh the website's cached typography right away, so the change shows on every page
// // // //             try {
// // // //                 await fetch("/api/revalidate-typography", {
// // // //                     method: "POST",
// // // //                     headers: { Authorization: `Bearer ${token}` },
// // // //                 });
// // // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // // //                                     </div>
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // // //                                     </div>
// // // //                                 </div>
// // // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                         ))}
// // // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                     </select>
// // // //                                     {customHeading && (
// // // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                     )}
// // // //                                 </div>
// // // //                                 {fontMode === "separate" && (
// // // //                                     <div className="col-md-6">
// // // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // // //                                             {FONT_OPTIONS.map(font => (
// // // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                             ))}
// // // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                         </select>
// // // //                                         {customParagraph && (
// // // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                         )}
// // // //                                     </div>
// // // //                                 )}
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="border rounded p-3 bg-light">
// // // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // // //                                     </div>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* GLOBAL BUTTON STYLE SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// // // //                                     <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
// // // //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <small className="text-muted">
// // // //                                         Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
// // // //                                         Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
// // // //                                         In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
// // // //                                     </small>
// // // //                                 </div>

// // // //                                 <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
// // // //                                 <div className="col-lg-3 col-6">
// // // //                                     <label className="form-label small fw-bold mb-1">Button font</label>
// // // //                                     <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
// // // //                                         <option value="paragraph">Body font</option>
// // // //                                         <option value="heading">Heading font</option>
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
// // // //                                 <div className="col-lg-3 col-6">
// // // //                                     <label className="form-label small fw-bold mb-1">Font weight</label>
// // // //                                     <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
// // // //                                         {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="col-lg-3 col-6">
// // // //                                     <label className="form-label small fw-bold mb-1">Text case</label>
// // // //                                     <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
// // // //                                         {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
// // // //                                 <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
// // // //                                 <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
// // // //                                 <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

// // // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
// // // //                                 <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
// // // //                                 <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
// // // //                                 <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
// // // //                                 <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
// // // //                                 <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
// // // //                                 <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

// // // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
// // // //                                 <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
// // // //                                 <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
// // // //                                 <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
// // // //                                 <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
// // // //                                 <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
// // // //                                 <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

// // // //                                 <div className="col-md-12">
// // // //                                     <div className="border rounded p-3 bg-light">
// // // //                                         <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
// // // //                                         <div className="d-flex flex-wrap gap-3 align-items-center">
// // // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
// // // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
// // // //                                         </div>
// // // //                                     </div>
// // // //                                 </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;



// // // // // // src/app/cms/site-setting/page.jsx
// // // // // "use client";
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import { useRouter } from "next/navigation";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // Define the fonts you want available in the dropdown
// // // // // const FONT_OPTIONS = [
// // // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // // ];

// // // // // const GlobalSettings = () => {
// // // // //     const router = useRouter();
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [saving, setSaving] = useState(false);
// // // // //     const [formData, setFormData] = useState({
// // // // //         phone: "", email: "", address: "", 
// // // // //         facebook_url: "", instagram_url: "", 
// // // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // // //         heading_font: "Poppins", // 🌟 Added Default
// // // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // // //     });

// // // // //     useEffect(() => {
// // // // //         if (user && !isAdmin) {
// // // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // // //             router.push("/dashboard");
// // // // //         }
// // // // //     }, [isAdmin, router, user]);

// // // // //     useEffect(() => {
// // // // //         const fetchSettings = async () => {
// // // // //             try {
// // // // //                 const response = await api.get("/site-settings");
// // // // //                 if (response.data) setFormData(response.data);
// // // // //             } catch (err) {
// // // // //                 toast.error("Failed to load settings.");
// // // // //             } finally {
// // // // //                 setLoading(false);
// // // // //             }
// // // // //         };
// // // // //         fetchSettings();
// // // // //     }, []);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value } = e.target;
// // // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleSave = async (e) => {
// // // // //         e.preventDefault();
// // // // //         setSaving(true);
// // // // //         try {
// // // // //             const token = authToken || localStorage.getItem("token");
// // // // //             await api.patch("/site-settings", formData, {
// // // // //                 headers: { Authorization: `Bearer ${token}` }
// // // // //             });
// // // // //             toast.success("Global Settings successfully updated!");
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to save settings.");
// // // // //         } finally {
// // // // //             setSaving(false);
// // // // //         }
// // // // //     };

// // // // //     if (user && !isAdmin) return null;

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-header bg-dark text-white py-3">
// // // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // // //                     </div>
// // // // //                     <div className="card-body p-4">
// // // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>

// // // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // // <div className="col-md-4 mt-3">
// // // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // // //     <div className="input-group">
// // // // //         <input 
// // // // //             type="number" 
// // // // //             className="form-control" 
// // // // //             name="carousel_speed" 
// // // // //             min="3" 
// // // // //             max="20" 
// // // // //             value={formData.carousel_speed || 7} 
// // // // //             onChange={handleInputChange} 
// // // // //             placeholder="e.g. 7" 
// // // // //         />
// // // // //         <span className="input-group-text">Sec</span>
// // // // //     </div>
// // // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // // </div>

// // // // //                                 {/* CONTACT DETAILS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-12">
// // // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // // //                                 </div>

// // // // //                                 {/* SOCIAL LINKS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // // //                                 </div>

// // // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // // //                                     </button>
// // // // //                                 </div>
// // // // //                             </form>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default GlobalSettings;




// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // import {
// // // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // // //     isListedFont, fontStack, googleFontsHref,
// // // // } from "@/utils/typographyFonts";

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: DEFAULT_FONT,
// // // //         paragraph_font: DEFAULT_FONT
// // // //     });
// // // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // // //     const [fontMode, setFontMode] = useState("single");
// // // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // // //     const [customHeading, setCustomHeading] = useState("");
// // // //     const [customParagraph, setCustomParagraph] = useState("");

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) {
// // // //                     const data = response.data;
// // // //                     const h = data.heading_font || DEFAULT_FONT;
// // // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // // //                     setFontMode(h === p ? "single" : "separate");
// // // //                     if (!isListedFont(h)) setCustomHeading(h);
// // // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // // //                 }
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // // //     const paragraphValue = fontMode === "single"
// // // //         ? headingValue
// // // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // // //     useEffect(() => {
// // // //         if (headingInvalid || paragraphInvalid) return;
// // // //         const href = googleFontsHref(headingValue, paragraphValue);
// // // //         if (!href) return;
// // // //         const link = document.createElement("link");
// // // //         link.rel = "stylesheet";
// // // //         link.href = href;
// // // //         document.head.appendChild(link);
// // // //         return () => { document.head.removeChild(link); };
// // // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // // //     const handleFontSelect = (field, setCustom) => (e) => {
// // // //         const value = e.target.value;
// // // //         if (value === CUSTOM_FONT_VALUE) {
// // // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // // //             return;
// // // //         }
// // // //         setCustom("");
// // // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // // //     };

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             if (headingInvalid || paragraphInvalid) {
// // // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // // //                 setSaving(false);
// // // //                 return;
// // // //             }
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", {
// // // //                 ...formData,
// // // //                 heading_font: headingValue,
// // // //                 paragraph_font: paragraphValue,
// // // //             }, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // // //             // Refresh the website's cached typography right away, so the change shows on every page
// // // //             try {
// // // //                 await fetch("/api/revalidate-typography", {
// // // //                     method: "POST",
// // // //                     headers: { Authorization: `Bearer ${token}` },
// // // //                 });
// // // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // // //                                     </div>
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // // //                                     </div>
// // // //                                 </div>
// // // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                         ))}
// // // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                     </select>
// // // //                                     {customHeading && (
// // // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                     )}
// // // //                                 </div>
// // // //                                 {fontMode === "separate" && (
// // // //                                     <div className="col-md-6">
// // // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // // //                                             {FONT_OPTIONS.map(font => (
// // // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                             ))}
// // // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                         </select>
// // // //                                         {customParagraph && (
// // // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                         )}
// // // //                                     </div>
// // // //                                 )}
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="border rounded p-3 bg-light">
// // // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // // //                                     </div>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;


// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // Define the fonts you want available in the dropdown
// // // // const FONT_OPTIONS = [
// // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // ];

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: "Poppins", // 🌟 Added Default
// // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // //     });

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) setFormData(response.data);
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", formData, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;




// // // // src/app/cms/site-setting/page.jsx
// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import { useSelector } from "react-redux";
// // // import { useRouter } from "next/navigation";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // import {
// // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // //     isListedFont, fontStack, googleFontsHref,
// // // } from "@/utils/typographyFonts";
// // // import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";
// // // import { mergeTypographyScale, TYPE_KEYS, TYPE_LABELS, SIZE_LIMITS, MOBILE_MAX_WIDTH } from "@/utils/typographyScale";

// // // // ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
// // // const ColorField = ({ label, value, onChange }) => {
// // //     const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
// // //     return (
// // //         <div className="col-lg-4 col-6">
// // //             <label className="form-label small fw-bold mb-1">{label}</label>
// // //             <div className="input-group input-group-sm">
// // //                 <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
// // //                 <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
// // //     <div className="col-lg-3 col-6">
// // //         <label className="form-label small fw-bold mb-1">{label}</label>
// // //         <div className="input-group input-group-sm">
// // //             <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
// // //             <span className="input-group-text">{unit}</span>
// // //         </div>
// // //     </div>
// // // );

// // // const PreviewButton = ({ shared, v, children }) => {
// // //     const [hover, setHover] = useState(false);
// // //     return (
// // //         <button
// // //             type="button"
// // //             onMouseEnter={() => setHover(true)}
// // //             onMouseLeave={() => setHover(false)}
// // //             style={{
// // //                 fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
// // //                 fontSize: `${shared.font_size}px`,
// // //                 fontWeight: shared.font_weight,
// // //                 textTransform: shared.text_transform,
// // //                 letterSpacing: `${shared.letter_spacing}px`,
// // //                 borderRadius: `${shared.radius}px`,
// // //                 padding: `${shared.padding_y}px ${shared.padding_x}px`,
// // //                 lineHeight: 1.4,
// // //                 cursor: "pointer",
// // //                 transition: "all .2s ease",
// // //                 backgroundColor: hover ? v.hover_bg : v.bg,
// // //                 color: hover ? v.hover_text : v.text,
// // //                 border: `1px solid ${hover ? v.hover_border : v.border}`,
// // //             }}
// // //         >
// // //             {children}
// // //         </button>
// // //     );
// // // };

// // // const GlobalSettings = () => {
// // //     const router = useRouter();
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);
// // //     const [loading, setLoading] = useState(true);
// // //     const [saving, setSaving] = useState(false);
// // //     const [formData, setFormData] = useState({
// // //         phone: "", email: "", address: "", 
// // //         facebook_url: "", instagram_url: "", 
// // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // //         heading_font: DEFAULT_FONT,
// // //         paragraph_font: DEFAULT_FONT
// // //     });
// // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // //     const [fontMode, setFontMode] = useState("single");
// // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // //     const [customHeading, setCustomHeading] = useState("");
// // //     const [customParagraph, setCustomParagraph] = useState("");
// // //     // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
// // //     const [btn, setBtn] = useState(mergeButtonStyle(null));
// // //     const setBtnVal = (group, key) => (value) =>
// // //         setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
// // //     const btnPreview = mergeButtonStyle(btn);
// // //     const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));
// // //     // Global Font Sizes (H1-H6 + body, separate Desktop / Mobile values)
// // //     const [typo, setTypo] = useState(mergeTypographyScale(null));
// // //     const setTypoSize = (device, key, value) =>
// // //         setTypo((prev) => ({ ...prev, [device]: { ...prev[device], [key]: value } }));
// // //     const typoPreview = mergeTypographyScale(typo);

// // //     useEffect(() => {
// // //         if (user && !isAdmin) {
// // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // //             router.push("/dashboard");
// // //         }
// // //     }, [isAdmin, router, user]);

// // //     useEffect(() => {
// // //         const fetchSettings = async () => {
// // //             try {
// // //                 const response = await api.get("/site-settings");
// // //                 if (response.data) {
// // //                     const data = response.data;
// // //                     const h = data.heading_font || DEFAULT_FONT;
// // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // //                     setBtn(mergeButtonStyle(data.button_style));
// // //                     setTypo(mergeTypographyScale(data.typography_scale));
// // //                     setFontMode(h === p ? "single" : "separate");
// // //                     if (!isListedFont(h)) setCustomHeading(h);
// // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // //                 }
// // //             } catch (err) {
// // //                 toast.error("Failed to load settings.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };
// // //         fetchSettings();
// // //     }, []);

// // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // //     const paragraphValue = fontMode === "single"
// // //         ? headingValue
// // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // //     useEffect(() => {
// // //         if (headingInvalid || paragraphInvalid) return;
// // //         const href = googleFontsHref(headingValue, paragraphValue);
// // //         if (!href) return;
// // //         const link = document.createElement("link");
// // //         link.rel = "stylesheet";
// // //         link.href = href;
// // //         document.head.appendChild(link);
// // //         return () => { document.head.removeChild(link); };
// // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // //     const handleFontSelect = (field, setCustom) => (e) => {
// // //         const value = e.target.value;
// // //         if (value === CUSTOM_FONT_VALUE) {
// // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // //             return;
// // //         }
// // //         setCustom("");
// // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // //     };

// // //     const handleInputChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSave = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);
// // //         try {
// // //             if (headingInvalid || paragraphInvalid) {
// // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // //                 setSaving(false);
// // //                 return;
// // //             }
// // //             if (btnInvalid) {
// // //                 toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
// // //                 setSaving(false);
// // //                 return;
// // //             }
// // //             const token = authToken || localStorage.getItem("token");
// // //             await api.patch("/site-settings", {
// // //                 ...formData,
// // //                 heading_font: headingValue,
// // //                 paragraph_font: paragraphValue,
// // //                 button_style: btnPreview,
// // //                 typography_scale: typoPreview,
// // //             }, {
// // //                 headers: { Authorization: `Bearer ${token}` }
// // //             });
// // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // //             setBtn(btnPreview);
// // //             setTypo(typoPreview);
// // //             // Refresh the website's cached typography right away, so the change shows on every page
// // //             try {
// // //                 await fetch("/api/revalidate-typography", {
// // //                     method: "POST",
// // //                     headers: { Authorization: `Bearer ${token}` },
// // //                 });
// // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // //             toast.success("Global Settings successfully updated!");
// // //         } catch (error) {
// // //             toast.error("Failed to save settings.");
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     if (user && !isAdmin) return null;

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-header bg-dark text-white py-3">
// // //                         <h4 className="mb-0">Global Site Settings</h4>
// // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // //                     </div>
// // //                     <div className="card-body p-4">
// // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // //                                     </div>
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // //                                     </div>
// // //                                 </div>
// // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // //                                         {FONT_OPTIONS.map(font => (
// // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // //                                         ))}
// // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                     </select>
// // //                                     {customHeading && (
// // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                     )}
// // //                                 </div>
// // //                                 {fontMode === "separate" && (
// // //                                     <div className="col-md-6">
// // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // //                                             {FONT_OPTIONS.map(font => (
// // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // //                                             ))}
// // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                         </select>
// // //                                         {customParagraph && (
// // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                         )}
// // //                                     </div>
// // //                                 )}
// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // //                                     </div>
// // //                                 </div>

// // //                                 {/* GLOBAL FONT SIZES (DESKTOP / MOBILE) SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// // //                                     <h5 className="text-primary mb-0">Font Sizes (Desktop &amp; Mobile)</h5>
// // //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setTypo((prev) => ({ ...mergeTypographyScale(null), enabled: prev.enabled }))}>Reset to default</button>
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="form-check form-switch mb-1">
// // //                                         <input className="form-check-input" type="checkbox" role="switch" id="typoEnabled" checked={typo.enabled} onChange={(e) => setTypo((prev) => ({ ...prev, enabled: e.target.checked }))} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="typoEnabled">Use these font sizes on the website</label>
// // //                                     </div>
// // //                                     <small className="text-muted d-block">
// // //                                         Headings H1 - H6 and body text (paragraphs). Desktop sizes apply to every screen; Mobile sizes apply on screens up to {MOBILE_MAX_WIDTH}px wide.
// // //                                         While this is off, the website keeps its current sizes. A heading or paragraph that you resize in the page editor keeps its own size
// // //                                         (Style Manager &gt; Text &gt; Font size, with Desktop / Mobile selected at the top), and headings that have their own page-specific CSS are not changed.
// // //                                     </small>
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="table-responsive">
// // //                                         <table className="table table-sm align-middle mb-0">
// // //                                             <thead>
// // //                                                 <tr>
// // //                                                     <th style={{ width: "40%" }}>Text</th>
// // //                                                     <th>Desktop (px)</th>
// // //                                                     <th>Mobile (px)</th>
// // //                                                 </tr>
// // //                                             </thead>
// // //                                             <tbody>
// // //                                                 {TYPE_KEYS.map((key) => (
// // //                                                     <tr key={key}>
// // //                                                         <td className="fw-bold small">{TYPE_LABELS[key]}</td>
// // //                                                         {["desktop", "mobile"].map((device) => (
// // //                                                             <td key={device}>
// // //                                                                 <input
// // //                                                                     type="number"
// // //                                                                     className="form-control form-control-sm"
// // //                                                                     style={{ maxWidth: 120 }}
// // //                                                                     min={SIZE_LIMITS.min}
// // //                                                                     max={SIZE_LIMITS.max}
// // //                                                                     step="0.1"
// // //                                                                     value={typo[device][key]}
// // //                                                                     onChange={(e) => setTypoSize(device, key, e.target.value)}
// // //                                                                 />
// // //                                                             </td>
// // //                                                         ))}
// // //                                                     </tr>
// // //                                                 ))}
// // //                                             </tbody>
// // //                                         </table>
// // //                                     </div>
// // //                                     <small className="text-muted">Allowed range {SIZE_LIMITS.min} - {SIZE_LIMITS.max} px.</small>
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview</small>
// // //                                         <div className="d-flex flex-wrap gap-3 align-items-start">
// // //                                             {[["desktop", "Desktop"], ["mobile", "Mobile (375px)"]].map(([device, label]) => (
// // //                                                 <div key={device} className="bg-white border rounded p-3" style={{ width: device === "mobile" ? 375 : 560, maxWidth: "100%" }}>
// // //                                                     <div className="badge bg-secondary mb-2">{label}</div>
// // //                                                     {["h1", "h2", "h3", "h4", "h5", "h6"].map((key) => (
// // //                                                         <div key={key} style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: `${typoPreview[device][key]}px`, fontWeight: 600, lineHeight: 1.25, marginBottom: 6 }}>
// // //                                                             {key.toUpperCase()} - Interiors that feel like home
// // //                                                         </div>
// // //                                                     ))}
// // //                                                     <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue), fontSize: `${typoPreview[device].body}px` }}>
// // //                                                         Body text - We design, build and deliver complete home interiors across Delhi NCR.
// // //                                                     </div>
// // //                                                 </div>
// // //                                             ))}
// // //                                         </div>
// // //                                     </div>
// // //                                 </div>

// // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // <div className="col-md-4 mt-3">
// // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // //     <div className="input-group">
// // //         <input 
// // //             type="number" 
// // //             className="form-control" 
// // //             name="carousel_speed" 
// // //             min="3" 
// // //             max="20" 
// // //             value={formData.carousel_speed || 7} 
// // //             onChange={handleInputChange} 
// // //             placeholder="e.g. 7" 
// // //         />
// // //         <span className="input-group-text">Sec</span>
// // //     </div>
// // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // </div>

// // //                                 {/* GLOBAL BUTTON STYLE SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// // //                                     <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
// // //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <small className="text-muted">
// // //                                         Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
// // //                                         Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
// // //                                         In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
// // //                                     </small>
// // //                                 </div>

// // //                                 <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Button font</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
// // //                                         <option value="paragraph">Body font</option>
// // //                                         <option value="heading">Heading font</option>
// // //                                     </select>
// // //                                 </div>
// // //                                 <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Font weight</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
// // //                                         {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Text case</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
// // //                                         {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
// // //                                 <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
// // //                                 <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
// // //                                 <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

// // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
// // //                                 <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
// // //                                 <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
// // //                                 <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
// // //                                 <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
// // //                                 <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
// // //                                 <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

// // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
// // //                                 <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
// // //                                 <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
// // //                                 <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
// // //                                 <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
// // //                                 <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
// // //                                 <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
// // //                                         <div className="d-flex flex-wrap gap-3 align-items-center">
// // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
// // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
// // //                                         </div>
// // //                                     </div>
// // //                                 </div>

// // //                                 {/* CONTACT DETAILS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Email</label>
// // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // //                                 </div>

// // //                                 {/* SOCIAL LINKS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // //                                 </div>

// // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // //                                     </button>
// // //                                 </div>
// // //                             </form>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default GlobalSettings;




// // // // // // src/app/cms/site-setting/page.jsx
// // // // // "use client";
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import { useRouter } from "next/navigation";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // Define the fonts you want available in the dropdown
// // // // // const FONT_OPTIONS = [
// // // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // // ];

// // // // // const GlobalSettings = () => {
// // // // //     const router = useRouter();
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [saving, setSaving] = useState(false);
// // // // //     const [formData, setFormData] = useState({
// // // // //         phone: "", email: "", address: "", 
// // // // //         facebook_url: "", instagram_url: "", 
// // // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // // //         heading_font: "Poppins", // 🌟 Added Default
// // // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // // //     });

// // // // //     useEffect(() => {
// // // // //         if (user && !isAdmin) {
// // // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // // //             router.push("/dashboard");
// // // // //         }
// // // // //     }, [isAdmin, router, user]);

// // // // //     useEffect(() => {
// // // // //         const fetchSettings = async () => {
// // // // //             try {
// // // // //                 const response = await api.get("/site-settings");
// // // // //                 if (response.data) setFormData(response.data);
// // // // //             } catch (err) {
// // // // //                 toast.error("Failed to load settings.");
// // // // //             } finally {
// // // // //                 setLoading(false);
// // // // //             }
// // // // //         };
// // // // //         fetchSettings();
// // // // //     }, []);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value } = e.target;
// // // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleSave = async (e) => {
// // // // //         e.preventDefault();
// // // // //         setSaving(true);
// // // // //         try {
// // // // //             const token = authToken || localStorage.getItem("token");
// // // // //             await api.patch("/site-settings", formData, {
// // // // //                 headers: { Authorization: `Bearer ${token}` }
// // // // //             });
// // // // //             toast.success("Global Settings successfully updated!");
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to save settings.");
// // // // //         } finally {
// // // // //             setSaving(false);
// // // // //         }
// // // // //     };

// // // // //     if (user && !isAdmin) return null;

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-header bg-dark text-white py-3">
// // // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // // //                     </div>
// // // // //                     <div className="card-body p-4">
// // // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // // //                                         {FONT_OPTIONS.map(font => (
// // // // //                                             <option key={font} value={font}>{font}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>

// // // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // // <div className="col-md-4 mt-3">
// // // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // // //     <div className="input-group">
// // // // //         <input 
// // // // //             type="number" 
// // // // //             className="form-control" 
// // // // //             name="carousel_speed" 
// // // // //             min="3" 
// // // // //             max="20" 
// // // // //             value={formData.carousel_speed || 7} 
// // // // //             onChange={handleInputChange} 
// // // // //             placeholder="e.g. 7" 
// // // // //         />
// // // // //         <span className="input-group-text">Sec</span>
// // // // //     </div>
// // // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // // </div>

// // // // //                                 {/* CONTACT DETAILS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-12">
// // // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // // //                                 </div>

// // // // //                                 {/* SOCIAL LINKS SECTION */}
// // // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // // //                                 </div>
// // // // //                                 <div className="col-md-6">
// // // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // // //                                 </div>

// // // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // // //                                     </button>
// // // // //                                 </div>
// // // // //                             </form>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default GlobalSettings;




// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // import {
// // // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // // //     isListedFont, fontStack, googleFontsHref,
// // // // } from "@/utils/typographyFonts";

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: DEFAULT_FONT,
// // // //         paragraph_font: DEFAULT_FONT
// // // //     });
// // // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // // //     const [fontMode, setFontMode] = useState("single");
// // // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // // //     const [customHeading, setCustomHeading] = useState("");
// // // //     const [customParagraph, setCustomParagraph] = useState("");

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) {
// // // //                     const data = response.data;
// // // //                     const h = data.heading_font || DEFAULT_FONT;
// // // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // // //                     setFontMode(h === p ? "single" : "separate");
// // // //                     if (!isListedFont(h)) setCustomHeading(h);
// // // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // // //                 }
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // // //     const paragraphValue = fontMode === "single"
// // // //         ? headingValue
// // // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // // //     useEffect(() => {
// // // //         if (headingInvalid || paragraphInvalid) return;
// // // //         const href = googleFontsHref(headingValue, paragraphValue);
// // // //         if (!href) return;
// // // //         const link = document.createElement("link");
// // // //         link.rel = "stylesheet";
// // // //         link.href = href;
// // // //         document.head.appendChild(link);
// // // //         return () => { document.head.removeChild(link); };
// // // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // // //     const handleFontSelect = (field, setCustom) => (e) => {
// // // //         const value = e.target.value;
// // // //         if (value === CUSTOM_FONT_VALUE) {
// // // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // // //             return;
// // // //         }
// // // //         setCustom("");
// // // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // // //     };

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             if (headingInvalid || paragraphInvalid) {
// // // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // // //                 setSaving(false);
// // // //                 return;
// // // //             }
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", {
// // // //                 ...formData,
// // // //                 heading_font: headingValue,
// // // //                 paragraph_font: paragraphValue,
// // // //             }, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // // //             // Refresh the website's cached typography right away, so the change shows on every page
// // // //             try {
// // // //                 await fetch("/api/revalidate-typography", {
// // // //                     method: "POST",
// // // //                     headers: { Authorization: `Bearer ${token}` },
// // // //                 });
// // // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // // //                                     </div>
// // // //                                     <div className="form-check form-check-inline">
// // // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // // //                                     </div>
// // // //                                 </div>
// // // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                         ))}
// // // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                     </select>
// // // //                                     {customHeading && (
// // // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                     )}
// // // //                                 </div>
// // // //                                 {fontMode === "separate" && (
// // // //                                     <div className="col-md-6">
// // // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // // //                                             {FONT_OPTIONS.map(font => (
// // // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // // //                                             ))}
// // // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // // //                                         </select>
// // // //                                         {customParagraph && (
// // // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // // //                                         )}
// // // //                                     </div>
// // // //                                 )}
// // // //                                 <div className="col-md-12">
// // // //                                     <div className="border rounded p-3 bg-light">
// // // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // // //                                     </div>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;


// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // Define the fonts you want available in the dropdown
// // // // const FONT_OPTIONS = [
// // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // ];

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: "Poppins", // 🌟 Added Default
// // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // //     });

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) setFormData(response.data);
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", formData, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;




// // // // src/app/cms/site-setting/page.jsx
// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import { useSelector } from "react-redux";
// // // import { useRouter } from "next/navigation";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // import {
// // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // //     isListedFont, fontStack, googleFontsHref,
// // // } from "@/utils/typographyFonts";
// // // import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";

// // // // ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
// // // const ColorField = ({ label, value, onChange }) => {
// // //     const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
// // //     return (
// // //         <div className="col-lg-4 col-6">
// // //             <label className="form-label small fw-bold mb-1">{label}</label>
// // //             <div className="input-group input-group-sm">
// // //                 <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
// // //                 <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
// // //     <div className="col-lg-3 col-6">
// // //         <label className="form-label small fw-bold mb-1">{label}</label>
// // //         <div className="input-group input-group-sm">
// // //             <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
// // //             <span className="input-group-text">{unit}</span>
// // //         </div>
// // //     </div>
// // // );

// // // const PreviewButton = ({ shared, v, children }) => {
// // //     const [hover, setHover] = useState(false);
// // //     return (
// // //         <button
// // //             type="button"
// // //             onMouseEnter={() => setHover(true)}
// // //             onMouseLeave={() => setHover(false)}
// // //             style={{
// // //                 fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
// // //                 fontSize: `${shared.font_size}px`,
// // //                 fontWeight: shared.font_weight,
// // //                 textTransform: shared.text_transform,
// // //                 letterSpacing: `${shared.letter_spacing}px`,
// // //                 borderRadius: `${shared.radius}px`,
// // //                 padding: `${shared.padding_y}px ${shared.padding_x}px`,
// // //                 lineHeight: 1.4,
// // //                 cursor: "pointer",
// // //                 transition: "all .2s ease",
// // //                 backgroundColor: hover ? v.hover_bg : v.bg,
// // //                 color: hover ? v.hover_text : v.text,
// // //                 border: `1px solid ${hover ? v.hover_border : v.border}`,
// // //             }}
// // //         >
// // //             {children}
// // //         </button>
// // //     );
// // // };

// // // const GlobalSettings = () => {
// // //     const router = useRouter();
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);
// // //     const [loading, setLoading] = useState(true);
// // //     const [saving, setSaving] = useState(false);
// // //     const [formData, setFormData] = useState({
// // //         phone: "", email: "", address: "", 
// // //         facebook_url: "", instagram_url: "", 
// // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // //         heading_font: DEFAULT_FONT,
// // //         paragraph_font: DEFAULT_FONT
// // //     });
// // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // //     const [fontMode, setFontMode] = useState("single");
// // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // //     const [customHeading, setCustomHeading] = useState("");
// // //     const [customParagraph, setCustomParagraph] = useState("");
// // //     // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
// // //     const [btn, setBtn] = useState(mergeButtonStyle(null));
// // //     const setBtnVal = (group, key) => (value) =>
// // //         setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
// // //     const btnPreview = mergeButtonStyle(btn);
// // //     const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));

// // //     useEffect(() => {
// // //         if (user && !isAdmin) {
// // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // //             router.push("/dashboard");
// // //         }
// // //     }, [isAdmin, router, user]);

// // //     useEffect(() => {
// // //         const fetchSettings = async () => {
// // //             try {
// // //                 const response = await api.get("/site-settings");
// // //                 if (response.data) {
// // //                     const data = response.data;
// // //                     const h = data.heading_font || DEFAULT_FONT;
// // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // //                     setBtn(mergeButtonStyle(data.button_style));
// // //                     setFontMode(h === p ? "single" : "separate");
// // //                     if (!isListedFont(h)) setCustomHeading(h);
// // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // //                 }
// // //             } catch (err) {
// // //                 toast.error("Failed to load settings.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };
// // //         fetchSettings();
// // //     }, []);

// // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // //     const paragraphValue = fontMode === "single"
// // //         ? headingValue
// // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // //     useEffect(() => {
// // //         if (headingInvalid || paragraphInvalid) return;
// // //         const href = googleFontsHref(headingValue, paragraphValue);
// // //         if (!href) return;
// // //         const link = document.createElement("link");
// // //         link.rel = "stylesheet";
// // //         link.href = href;
// // //         document.head.appendChild(link);
// // //         return () => { document.head.removeChild(link); };
// // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // //     const handleFontSelect = (field, setCustom) => (e) => {
// // //         const value = e.target.value;
// // //         if (value === CUSTOM_FONT_VALUE) {
// // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // //             return;
// // //         }
// // //         setCustom("");
// // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // //     };

// // //     const handleInputChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSave = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);
// // //         try {
// // //             if (headingInvalid || paragraphInvalid) {
// // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // //                 setSaving(false);
// // //                 return;
// // //             }
// // //             if (btnInvalid) {
// // //                 toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
// // //                 setSaving(false);
// // //                 return;
// // //             }
// // //             const token = authToken || localStorage.getItem("token");
// // //             await api.patch("/site-settings", {
// // //                 ...formData,
// // //                 heading_font: headingValue,
// // //                 paragraph_font: paragraphValue,
// // //                 button_style: btnPreview,
// // //             }, {
// // //                 headers: { Authorization: `Bearer ${token}` }
// // //             });
// // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // //             setBtn(btnPreview);
// // //             // Refresh the website's cached typography right away, so the change shows on every page
// // //             try {
// // //                 await fetch("/api/revalidate-typography", {
// // //                     method: "POST",
// // //                     headers: { Authorization: `Bearer ${token}` },
// // //                 });
// // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // //             toast.success("Global Settings successfully updated!");
// // //         } catch (error) {
// // //             toast.error("Failed to save settings.");
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     if (user && !isAdmin) return null;

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-header bg-dark text-white py-3">
// // //                         <h4 className="mb-0">Global Site Settings</h4>
// // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // //                     </div>
// // //                     <div className="card-body p-4">
// // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // //                                     </div>
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // //                                     </div>
// // //                                 </div>
// // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // //                                         {FONT_OPTIONS.map(font => (
// // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // //                                         ))}
// // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                     </select>
// // //                                     {customHeading && (
// // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                     )}
// // //                                 </div>
// // //                                 {fontMode === "separate" && (
// // //                                     <div className="col-md-6">
// // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // //                                             {FONT_OPTIONS.map(font => (
// // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // //                                             ))}
// // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                         </select>
// // //                                         {customParagraph && (
// // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                         )}
// // //                                     </div>
// // //                                 )}
// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // //                                     </div>
// // //                                 </div>

// // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // <div className="col-md-4 mt-3">
// // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // //     <div className="input-group">
// // //         <input 
// // //             type="number" 
// // //             className="form-control" 
// // //             name="carousel_speed" 
// // //             min="3" 
// // //             max="20" 
// // //             value={formData.carousel_speed || 7} 
// // //             onChange={handleInputChange} 
// // //             placeholder="e.g. 7" 
// // //         />
// // //         <span className="input-group-text">Sec</span>
// // //     </div>
// // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // </div>

// // //                                 {/* GLOBAL BUTTON STYLE SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// // //                                     <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
// // //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <small className="text-muted">
// // //                                         Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
// // //                                         Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
// // //                                         In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
// // //                                     </small>
// // //                                 </div>

// // //                                 <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Button font</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
// // //                                         <option value="paragraph">Body font</option>
// // //                                         <option value="heading">Heading font</option>
// // //                                     </select>
// // //                                 </div>
// // //                                 <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Font weight</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
// // //                                         {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="col-lg-3 col-6">
// // //                                     <label className="form-label small fw-bold mb-1">Text case</label>
// // //                                     <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
// // //                                         {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
// // //                                 <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
// // //                                 <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
// // //                                 <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

// // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
// // //                                 <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
// // //                                 <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
// // //                                 <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
// // //                                 <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
// // //                                 <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
// // //                                 <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

// // //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
// // //                                 <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
// // //                                 <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
// // //                                 <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
// // //                                 <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
// // //                                 <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
// // //                                 <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
// // //                                         <div className="d-flex flex-wrap gap-3 align-items-center">
// // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
// // //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
// // //                                         </div>
// // //                                     </div>
// // //                                 </div>

// // //                                 {/* CONTACT DETAILS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Email</label>
// // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // //                                 </div>

// // //                                 {/* SOCIAL LINKS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // //                                 </div>

// // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // //                                     </button>
// // //                                 </div>
// // //                             </form>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default GlobalSettings;



// // // // // src/app/cms/site-setting/page.jsx
// // // // "use client";
// // // // import React, { useState, useEffect } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import { useRouter } from "next/navigation";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // Define the fonts you want available in the dropdown
// // // // const FONT_OPTIONS = [
// // // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // // ];

// // // // const GlobalSettings = () => {
// // // //     const router = useRouter();
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [saving, setSaving] = useState(false);
// // // //     const [formData, setFormData] = useState({
// // // //         phone: "", email: "", address: "", 
// // // //         facebook_url: "", instagram_url: "", 
// // // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // // //         heading_font: "Poppins", // 🌟 Added Default
// // // //         paragraph_font: "Poppins" // 🌟 Added Default
// // // //     });

// // // //     useEffect(() => {
// // // //         if (user && !isAdmin) {
// // // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // // //             router.push("/dashboard");
// // // //         }
// // // //     }, [isAdmin, router, user]);

// // // //     useEffect(() => {
// // // //         const fetchSettings = async () => {
// // // //             try {
// // // //                 const response = await api.get("/site-settings");
// // // //                 if (response.data) setFormData(response.data);
// // // //             } catch (err) {
// // // //                 toast.error("Failed to load settings.");
// // // //             } finally {
// // // //                 setLoading(false);
// // // //             }
// // // //         };
// // // //         fetchSettings();
// // // //     }, []);

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSave = async (e) => {
// // // //         e.preventDefault();
// // // //         setSaving(true);
// // // //         try {
// // // //             const token = authToken || localStorage.getItem("token");
// // // //             await api.patch("/site-settings", formData, {
// // // //                 headers: { Authorization: `Bearer ${token}` }
// // // //             });
// // // //             toast.success("Global Settings successfully updated!");
// // // //         } catch (error) {
// // // //             toast.error("Failed to save settings.");
// // // //         } finally {
// // // //             setSaving(false);
// // // //         }
// // // //     };

// // // //     if (user && !isAdmin) return null;

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-header bg-dark text-white py-3">
// // // //                         <h4 className="mb-0">Global Site Settings</h4>
// // // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // // //                     </div>
// // // //                     <div className="card-body p-4">
// // // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // // //                                         {FONT_OPTIONS.map(font => (
// // // //                                             <option key={font} value={font}>{font}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>

// // // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // // <div className="col-md-4 mt-3">
// // // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // // //     <div className="input-group">
// // // //         <input 
// // // //             type="number" 
// // // //             className="form-control" 
// // // //             name="carousel_speed" 
// // // //             min="3" 
// // // //             max="20" 
// // // //             value={formData.carousel_speed || 7} 
// // // //             onChange={handleInputChange} 
// // // //             placeholder="e.g. 7" 
// // // //         />
// // // //         <span className="input-group-text">Sec</span>
// // // //     </div>
// // // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // // </div>

// // // //                                 {/* CONTACT DETAILS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Company Email</label>
// // // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // // //                                 </div>
// // // //                                 <div className="col-md-12">
// // // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // // //                                 </div>

// // // //                                 {/* SOCIAL LINKS SECTION */}
// // // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // // //                                 </div>
// // // //                                 <div className="col-md-6">
// // // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // // //                                 </div>

// // // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </form>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default GlobalSettings;




// // // // src/app/cms/site-setting/page.jsx
// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import { useSelector } from "react-redux";
// // // import { useRouter } from "next/navigation";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // import {
// // //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// // //     isListedFont, fontStack, googleFontsHref,
// // // } from "@/utils/typographyFonts";

// // // const GlobalSettings = () => {
// // //     const router = useRouter();
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);
// // //     const [loading, setLoading] = useState(true);
// // //     const [saving, setSaving] = useState(false);
// // //     const [formData, setFormData] = useState({
// // //         phone: "", email: "", address: "", 
// // //         facebook_url: "", instagram_url: "", 
// // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // //         heading_font: DEFAULT_FONT,
// // //         paragraph_font: DEFAULT_FONT
// // //     });
// // //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// // //     const [fontMode, setFontMode] = useState("single");
// // //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// // //     const [customHeading, setCustomHeading] = useState("");
// // //     const [customParagraph, setCustomParagraph] = useState("");

// // //     useEffect(() => {
// // //         if (user && !isAdmin) {
// // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // //             router.push("/dashboard");
// // //         }
// // //     }, [isAdmin, router, user]);

// // //     useEffect(() => {
// // //         const fetchSettings = async () => {
// // //             try {
// // //                 const response = await api.get("/site-settings");
// // //                 if (response.data) {
// // //                     const data = response.data;
// // //                     const h = data.heading_font || DEFAULT_FONT;
// // //                     const p = data.paragraph_font || DEFAULT_FONT;
// // //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// // //                     setFontMode(h === p ? "single" : "separate");
// // //                     if (!isListedFont(h)) setCustomHeading(h);
// // //                     if (!isListedFont(p)) setCustomParagraph(p);
// // //                 }
// // //             } catch (err) {
// // //                 toast.error("Failed to load settings.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };
// // //         fetchSettings();
// // //     }, []);

// // //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// // //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// // //     const paragraphValue = fontMode === "single"
// // //         ? headingValue
// // //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// // //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// // //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// // //     // Load the chosen Google fonts in this admin page so the live preview shows them
// // //     useEffect(() => {
// // //         if (headingInvalid || paragraphInvalid) return;
// // //         const href = googleFontsHref(headingValue, paragraphValue);
// // //         if (!href) return;
// // //         const link = document.createElement("link");
// // //         link.rel = "stylesheet";
// // //         link.href = href;
// // //         document.head.appendChild(link);
// // //         return () => { document.head.removeChild(link); };
// // //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// // //     const handleFontSelect = (field, setCustom) => (e) => {
// // //         const value = e.target.value;
// // //         if (value === CUSTOM_FONT_VALUE) {
// // //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// // //             return;
// // //         }
// // //         setCustom("");
// // //         setFormData((prev) => ({ ...prev, [field]: value }));
// // //     };

// // //     const handleInputChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSave = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);
// // //         try {
// // //             if (headingInvalid || paragraphInvalid) {
// // //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// // //                 setSaving(false);
// // //                 return;
// // //             }
// // //             const token = authToken || localStorage.getItem("token");
// // //             await api.patch("/site-settings", {
// // //                 ...formData,
// // //                 heading_font: headingValue,
// // //                 paragraph_font: paragraphValue,
// // //             }, {
// // //                 headers: { Authorization: `Bearer ${token}` }
// // //             });
// // //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// // //             // Refresh the website's cached typography right away, so the change shows on every page
// // //             try {
// // //                 await fetch("/api/revalidate-typography", {
// // //                     method: "POST",
// // //                     headers: { Authorization: `Bearer ${token}` },
// // //                 });
// // //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// // //             toast.success("Global Settings successfully updated!");
// // //         } catch (error) {
// // //             toast.error("Failed to save settings.");
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     if (user && !isAdmin) return null;

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-header bg-dark text-white py-3">
// // //                         <h4 className="mb-0">Global Site Settings</h4>
// // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // //                     </div>
// // //                     <div className="card-body p-4">
// // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // //                                 {/* GLOBAL FONT FAMILY SECTION */}
// // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// // //                                 <div className="col-md-12">
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// // //                                     </div>
// // //                                     <div className="form-check form-check-inline">
// // //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// // //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// // //                                     </div>
// // //                                 </div>
// // //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// // //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// // //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// // //                                         {FONT_OPTIONS.map(font => (
// // //                                             <option key={font.name} value={font.name}>{font.name}</option>
// // //                                         ))}
// // //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                     </select>
// // //                                     {customHeading && (
// // //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                     )}
// // //                                 </div>
// // //                                 {fontMode === "separate" && (
// // //                                     <div className="col-md-6">
// // //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// // //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// // //                                             {FONT_OPTIONS.map(font => (
// // //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// // //                                             ))}
// // //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// // //                                         </select>
// // //                                         {customParagraph && (
// // //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// // //                                         )}
// // //                                     </div>
// // //                                 )}
// // //                                 <div className="col-md-12">
// // //                                     <div className="border rounded p-3 bg-light">
// // //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// // //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// // //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// // //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// // //                                     </div>
// // //                                 </div>

// // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // <div className="col-md-4 mt-3">
// // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // //     <div className="input-group">
// // //         <input 
// // //             type="number" 
// // //             className="form-control" 
// // //             name="carousel_speed" 
// // //             min="3" 
// // //             max="20" 
// // //             value={formData.carousel_speed || 7} 
// // //             onChange={handleInputChange} 
// // //             placeholder="e.g. 7" 
// // //         />
// // //         <span className="input-group-text">Sec</span>
// // //     </div>
// // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // </div>

// // //                                 {/* CONTACT DETAILS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Email</label>
// // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // //                                 </div>

// // //                                 {/* SOCIAL LINKS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // //                                 </div>

// // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // //                                     </button>
// // //                                 </div>
// // //                             </form>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default GlobalSettings;


// // // // src/app/cms/site-setting/page.jsx
// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import { useSelector } from "react-redux";
// // // import { useRouter } from "next/navigation";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // Define the fonts you want available in the dropdown
// // // const FONT_OPTIONS = [
// // //   "Poppins", "Outfit", "Roboto", "Open Sans", "Montserrat", 
// // //   "Lato", "Playfair Display", "Merriweather", "Nunito", "Raleway"
// // // ];

// // // const GlobalSettings = () => {
// // //     const router = useRouter();
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);
// // //     const [loading, setLoading] = useState(true);
// // //     const [saving, setSaving] = useState(false);
// // //     const [formData, setFormData] = useState({
// // //         phone: "", email: "", address: "", 
// // //         facebook_url: "", instagram_url: "", 
// // //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// // //         heading_font: "Poppins", // 🌟 Added Default
// // //         paragraph_font: "Poppins" // 🌟 Added Default
// // //     });

// // //     useEffect(() => {
// // //         if (user && !isAdmin) {
// // //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// // //             router.push("/dashboard");
// // //         }
// // //     }, [isAdmin, router, user]);

// // //     useEffect(() => {
// // //         const fetchSettings = async () => {
// // //             try {
// // //                 const response = await api.get("/site-settings");
// // //                 if (response.data) setFormData(response.data);
// // //             } catch (err) {
// // //                 toast.error("Failed to load settings.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };
// // //         fetchSettings();
// // //     }, []);

// // //     const handleInputChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSave = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);
// // //         try {
// // //             const token = authToken || localStorage.getItem("token");
// // //             await api.patch("/site-settings", formData, {
// // //                 headers: { Authorization: `Bearer ${token}` }
// // //             });
// // //             toast.success("Global Settings successfully updated!");
// // //         } catch (error) {
// // //             toast.error("Failed to save settings.");
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     if (user && !isAdmin) return null;

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-header bg-dark text-white py-3">
// // //                         <h4 className="mb-0">Global Site Settings</h4>
// // //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// // //                     </div>
// // //                     <div className="card-body p-4">
// // //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// // //                             <form onSubmit={handleSave} className="row g-4">
                                
// // //                                 {/* 🌟 NEW TYPOGRAPHY SECTION */}
// // //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Heading Font (H1 - H6)</label>
// // //                                     <select className="form-select" name="heading_font" value={formData.heading_font || 'Poppins'} onChange={handleInputChange}>
// // //                                         {FONT_OPTIONS.map(font => (
// // //                                             <option key={font} value={font}>{font}</option>
// // //                                         ))}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Paragraph Font (Descriptions & Content)</label>
// // //                                     <select className="form-select" name="paragraph_font" value={formData.paragraph_font || 'Poppins'} onChange={handleInputChange}>
// // //                                         {FONT_OPTIONS.map(font => (
// // //                                             <option key={font} value={font}>{font}</option>
// // //                                         ))}
// // //                                     </select>
// // //                                 </div>

// // // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // // <div className="col-md-4 mt-3">
// // //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// // //     <div className="input-group">
// // //         <input 
// // //             type="number" 
// // //             className="form-control" 
// // //             name="carousel_speed" 
// // //             min="3" 
// // //             max="20" 
// // //             value={formData.carousel_speed || 7} 
// // //             onChange={handleInputChange} 
// // //             placeholder="e.g. 7" 
// // //         />
// // //         <span className="input-group-text">Sec</span>
// // //     </div>
// // //     <small className="text-muted">How long each banner stays on the screen.</small>
// // // </div>

// // //                                 {/* CONTACT DETAILS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Contact Details</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Phone Number</label>
// // //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91-..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Company Email</label>
// // //                                     <input type="email" className="form-control" name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" />
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Physical Address (Used for Google Local SEO)</label>
// // //                                     <textarea className="form-control" name="address" rows="2" value={formData.address || ''} onChange={handleInputChange} placeholder="Street, City, State, ZIP"></textarea>
// // //                                 </div>

// // //                                 {/* SOCIAL LINKS SECTION */}
// // //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Facebook URL</label>
// // //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Instagram URL</label>
// // //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// // //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// // //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Pinterest URL</label>
// // //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">YouTube URL</label>
// // //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// // //                                 </div>

// // //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// // //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// // //                                         {saving ? "Saving..." : "Save Global Settings"}
// // //                                     </button>
// // //                                 </div>
// // //                             </form>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default GlobalSettings;




// // // src/app/cms/site-setting/page.jsx
// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import { useRouter } from "next/navigation";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess } from "@/utils/cmsAccess";

// // import {
// //     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
// //     isListedFont, fontStack, googleFontsHref,
// // } from "@/utils/typographyFonts";
// // import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";
// // import { mergeTypographyScale, TYPE_KEYS, TYPE_LABELS, SIZE_LIMITS, MOBILE_MAX_WIDTH } from "@/utils/typographyScale";
// // // Task 33: Global contact details & key numbers
// // import { mergeGlobalContact, DEFAULT_GLOBAL_CONTACT, STAT_KEYS, STAT_LABELS } from "@/utils/globalContact";

// // const EMPTY_OFFICE = { name: "", address: "", map_link: "" };
// // const EMPTY_CENTER = { name: "", address: "", map_link: "", phone: "", opening_hours: "" };
// // const isHttpLink = (v) => !v || /^https?:\/\/\S+$/i.test(String(v).trim());
// // const isEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
// // // Form copy of the saved Global Contact (empty fields are pre-filled with what the website shows today)
// // const toContactForm = (data) => {
// //     const m = mergeGlobalContact(data || {});
// //     return {
// //         toll_free: m.toll_free, whatsapp_number: m.whatsapp_number, care_email: m.care_email,
// //         opening_hours: m.opening_hours,
// //         offices: m.offices.map((o) => ({ ...EMPTY_OFFICE, ...o })),
// //         experience_centers: m.experience_centers.map((c) => ({ ...EMPTY_CENTER, ...c })),
// //         stats: { ...m.stats },
// //         sync: { ...m.sync },
// //         _phone: m.phone, _email: m.email,
// //     };
// // };

// // // ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
// // const ColorField = ({ label, value, onChange }) => {
// //     const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
// //     return (
// //         <div className="col-lg-4 col-6">
// //             <label className="form-label small fw-bold mb-1">{label}</label>
// //             <div className="input-group input-group-sm">
// //                 <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
// //                 <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
// //             </div>
// //         </div>
// //     );
// // };

// // const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
// //     <div className="col-lg-3 col-6">
// //         <label className="form-label small fw-bold mb-1">{label}</label>
// //         <div className="input-group input-group-sm">
// //             <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
// //             <span className="input-group-text">{unit}</span>
// //         </div>
// //     </div>
// // );

// // const PreviewButton = ({ shared, v, children }) => {
// //     const [hover, setHover] = useState(false);
// //     return (
// //         <button
// //             type="button"
// //             onMouseEnter={() => setHover(true)}
// //             onMouseLeave={() => setHover(false)}
// //             style={{
// //                 fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
// //                 fontSize: `${shared.font_size}px`,
// //                 fontWeight: shared.font_weight,
// //                 textTransform: shared.text_transform,
// //                 letterSpacing: `${shared.letter_spacing}px`,
// //                 borderRadius: `${shared.radius}px`,
// //                 padding: `${shared.padding_y}px ${shared.padding_x}px`,
// //                 lineHeight: 1.4,
// //                 cursor: "pointer",
// //                 transition: "all .2s ease",
// //                 backgroundColor: hover ? v.hover_bg : v.bg,
// //                 color: hover ? v.hover_text : v.text,
// //                 border: `1px solid ${hover ? v.hover_border : v.border}`,
// //             }}
// //         >
// //             {children}
// //         </button>
// //     );
// // };

// // const GlobalSettings = () => {
// //     const router = useRouter();
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { isAdmin } = getCmsAccess(user);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);
// //     const [formData, setFormData] = useState({
// //         phone: "", email: "", address: "", 
// //         facebook_url: "", instagram_url: "", 
// //         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
// //         heading_font: DEFAULT_FONT,
// //         paragraph_font: DEFAULT_FONT
// //     });
// //     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
// //     const [fontMode, setFontMode] = useState("single");
// //     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
// //     const [customHeading, setCustomHeading] = useState("");
// //     const [customParagraph, setCustomParagraph] = useState("");
// //     // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
// //     const [btn, setBtn] = useState(mergeButtonStyle(null));
// //     const setBtnVal = (group, key) => (value) =>
// //         setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
// //     const btnPreview = mergeButtonStyle(btn);
// //     const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));
// //     // Global Font Sizes (H1-H6 + body, separate Desktop / Mobile values)
// //     const [typo, setTypo] = useState(mergeTypographyScale(null));
// //     const setTypoSize = (device, key, value) =>
// //         setTypo((prev) => ({ ...prev, [device]: { ...prev[device], [key]: value } }));
// //     const typoPreview = mergeTypographyScale(typo);
// //     // Task 33: Global contact details & key numbers
// //     const [gc, setGc] = useState(() => toContactForm(null));
// //     const setGcVal = (key) => (e) => { const v = e.target.value; setGc((prev) => ({ ...prev, [key]: v })); };
// //     const setGcRow = (list, idx, key) => (e) => {
// //         const v = e.target.value;
// //         setGc((prev) => ({ ...prev, [list]: prev[list].map((r, i) => (i === idx ? { ...r, [key]: v } : r)) }));
// //     };
// //     const addGcRow = (list, empty) => setGc((prev) => ({ ...prev, [list]: [...prev[list], { ...empty }] }));
// //     const removeGcRow = (list, idx) => setGc((prev) => ({ ...prev, [list]: prev[list].filter((_, i) => i !== idx) }));
// //     const setGcStat = (key) => (e) => {
// //         const v = e.target.value.replace(/[^\d,+]/g, "").slice(0, 20);
// //         setGc((prev) => ({ ...prev, stats: { ...prev.stats, [key]: v } }));
// //     };
// //     const setGcSync = (key) => (e) => { const v = e.target.checked; setGc((prev) => ({ ...prev, sync: { ...prev.sync, [key]: v } })); };

// //     useEffect(() => {
// //         if (user && !isAdmin) {
// //             toast.error("Unauthorized Access. Only admins can manage global settings.");
// //             router.push("/dashboard");
// //         }
// //     }, [isAdmin, router, user]);

// //     useEffect(() => {
// //         const fetchSettings = async () => {
// //             try {
// //                 const response = await api.get("/site-settings");
// //                 if (response.data) {
// //                     const data = response.data;
// //                     const h = data.heading_font || DEFAULT_FONT;
// //                     const p = data.paragraph_font || DEFAULT_FONT;
// //                     setFormData({ ...data, heading_font: h, paragraph_font: p });
// //                     setBtn(mergeButtonStyle(data.button_style));
// //                     setTypo(mergeTypographyScale(data.typography_scale));
// //                     // Task 33: contact form (main phone / email shown as the website uses them today)
// //                     const contactForm = toContactForm(data);
// //                     setGc(contactForm);
// //                     setFormData((prev) => ({ ...prev, phone: contactForm._phone, email: contactForm._email }));
// //                     setFontMode(h === p ? "single" : "separate");
// //                     if (!isListedFont(h)) setCustomHeading(h);
// //                     if (!isListedFont(p)) setCustomParagraph(p);
// //                 }
// //             } catch (err) {
// //                 toast.error("Failed to load settings.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         fetchSettings();
// //     }, []);

// //     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
// //     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
// //     const paragraphValue = fontMode === "single"
// //         ? headingValue
// //         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
// //     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
// //     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

// //     // Load the chosen Google fonts in this admin page so the live preview shows them
// //     useEffect(() => {
// //         if (headingInvalid || paragraphInvalid) return;
// //         const href = googleFontsHref(headingValue, paragraphValue);
// //         if (!href) return;
// //         const link = document.createElement("link");
// //         link.rel = "stylesheet";
// //         link.href = href;
// //         document.head.appendChild(link);
// //         return () => { document.head.removeChild(link); };
// //     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

// //     const handleFontSelect = (field, setCustom) => (e) => {
// //         const value = e.target.value;
// //         if (value === CUSTOM_FONT_VALUE) {
// //             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
// //             return;
// //         }
// //         setCustom("");
// //         setFormData((prev) => ({ ...prev, [field]: value }));
// //     };

// //     const handleInputChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData((prev) => ({ ...prev, [name]: value }));
// //     };

// //     const handleSave = async (e) => {
// //         e.preventDefault();
// //         setSaving(true);
// //         try {
// //             if (headingInvalid || paragraphInvalid) {
// //                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
// //                 setSaving(false);
// //                 return;
// //             }
// //             if (btnInvalid) {
// //                 toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
// //                 setSaving(false);
// //                 return;
// //             }
// //             // Task 33: validate contact details
// //             const allRows = [...gc.offices, ...gc.experience_centers];
// //             if (!String(formData.phone || "").trim()) {
// //                 toast.error("Main phone number is required.");
// //                 setSaving(false);
// //                 return;
// //             }
// //             if (!isEmail(formData.email) || !isEmail(gc.care_email)) {
// //                 toast.error("Please enter valid email addresses.");
// //                 setSaving(false);
// //                 return;
// //             }
// //             if (allRows.some((r) => !isHttpLink(r.map_link))) {
// //                 toast.error("Map links must start with http:// or https://");
// //                 setSaving(false);
// //                 return;
// //             }
// //             const cleanRows = (rows) => rows
// //                 .map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, String(v || "").trim()])))
// //                 .filter((r) => r.name || r.address);
// //             const globalContact = {
// //                 toll_free: gc.toll_free.trim(),
// //                 whatsapp_number: gc.whatsapp_number.trim(),
// //                 care_email: gc.care_email.trim(),
// //                 opening_hours: gc.opening_hours.trim(),
// //                 offices: cleanRows(gc.offices),
// //                 experience_centers: cleanRows(gc.experience_centers),
// //                 stats: gc.stats,
// //                 sync: gc.sync,
// //             };
// //             const token = authToken || localStorage.getItem("token");
// //             await api.patch("/site-settings", {
// //                 ...formData,
// //                 // Task 33: the first office is the main address (Local SEO schema)
// //                 address: globalContact.offices[0]?.address || formData.address,
// //                 global_contact: globalContact,
// //                 heading_font: headingValue,
// //                 paragraph_font: paragraphValue,
// //                 button_style: btnPreview,
// //                 typography_scale: typoPreview,
// //             }, {
// //                 headers: { Authorization: `Bearer ${token}` }
// //             });
// //             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
// //             setBtn(btnPreview);
// //             setTypo(typoPreview);
// //             // Refresh the website's cached typography right away, so the change shows on every page
// //             try {
// //                 await fetch("/api/revalidate-typography", {
// //                     method: "POST",
// //                     headers: { Authorization: `Bearer ${token}` },
// //                 });
// //             } catch (e) { /* the site still refreshes by itself within an hour */ }
// //             toast.success("Global Settings successfully updated!");
// //         } catch (error) {
// //             toast.error("Failed to save settings.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     if (user && !isAdmin) return null;

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="card shadow-sm border-0">
// //                     <div className="card-header bg-dark text-white py-3">
// //                         <h4 className="mb-0">Global Site Settings</h4>
// //                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
// //                     </div>
// //                     <div className="card-body p-4">
// //                         {loading ? <div className="text-center py-5">Loading...</div> : (
// //                             <form onSubmit={handleSave} className="row g-4">
                                
// //                                 {/* GLOBAL FONT FAMILY SECTION */}
// //                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
// //                                 <div className="col-md-12">
// //                                     <div className="form-check form-check-inline">
// //                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
// //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
// //                                     </div>
// //                                     <div className="form-check form-check-inline">
// //                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
// //                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
// //                                     </div>
// //                                 </div>
// //                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
// //                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
// //                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
// //                                         {FONT_OPTIONS.map(font => (
// //                                             <option key={font.name} value={font.name}>{font.name}</option>
// //                                         ))}
// //                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// //                                     </select>
// //                                     {customHeading && (
// //                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// //                                     )}
// //                                 </div>
// //                                 {fontMode === "separate" && (
// //                                     <div className="col-md-6">
// //                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
// //                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
// //                                             {FONT_OPTIONS.map(font => (
// //                                                 <option key={font.name} value={font.name}>{font.name}</option>
// //                                             ))}
// //                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
// //                                         </select>
// //                                         {customParagraph && (
// //                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
// //                                         )}
// //                                     </div>
// //                                 )}
// //                                 <div className="col-md-12">
// //                                     <div className="border rounded p-3 bg-light">
// //                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
// //                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
// //                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
// //                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
// //                                     </div>
// //                                 </div>

// //                                 {/* GLOBAL FONT SIZES (DESKTOP / MOBILE) SECTION */}
// //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// //                                     <h5 className="text-primary mb-0">Font Sizes (Desktop &amp; Mobile)</h5>
// //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setTypo((prev) => ({ ...mergeTypographyScale(null), enabled: prev.enabled }))}>Reset to default</button>
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <div className="form-check form-switch mb-1">
// //                                         <input className="form-check-input" type="checkbox" role="switch" id="typoEnabled" checked={typo.enabled} onChange={(e) => setTypo((prev) => ({ ...prev, enabled: e.target.checked }))} />
// //                                         <label className="form-check-label fw-bold" htmlFor="typoEnabled">Use these font sizes on the website</label>
// //                                     </div>
// //                                     <small className="text-muted d-block">
// //                                         Headings H1 - H6 and body text (paragraphs). Desktop sizes apply to every screen; Mobile sizes apply on screens up to {MOBILE_MAX_WIDTH}px wide.
// //                                         While this is off, the website keeps its current sizes. A heading or paragraph that you resize in the page editor keeps its own size
// //                                         (Style Manager &gt; Text &gt; Font size, with Desktop / Mobile selected at the top), and headings that have their own page-specific CSS are not changed.
// //                                     </small>
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <div className="table-responsive">
// //                                         <table className="table table-sm align-middle mb-0">
// //                                             <thead>
// //                                                 <tr>
// //                                                     <th style={{ width: "40%" }}>Text</th>
// //                                                     <th>Desktop (px)</th>
// //                                                     <th>Mobile (px)</th>
// //                                                 </tr>
// //                                             </thead>
// //                                             <tbody>
// //                                                 {TYPE_KEYS.map((key) => (
// //                                                     <tr key={key}>
// //                                                         <td className="fw-bold small">{TYPE_LABELS[key]}</td>
// //                                                         {["desktop", "mobile"].map((device) => (
// //                                                             <td key={device}>
// //                                                                 <input
// //                                                                     type="number"
// //                                                                     className="form-control form-control-sm"
// //                                                                     style={{ maxWidth: 120 }}
// //                                                                     min={SIZE_LIMITS.min}
// //                                                                     max={SIZE_LIMITS.max}
// //                                                                     step="0.1"
// //                                                                     value={typo[device][key]}
// //                                                                     onChange={(e) => setTypoSize(device, key, e.target.value)}
// //                                                                 />
// //                                                             </td>
// //                                                         ))}
// //                                                     </tr>
// //                                                 ))}
// //                                             </tbody>
// //                                         </table>
// //                                     </div>
// //                                     <small className="text-muted">Allowed range {SIZE_LIMITS.min} - {SIZE_LIMITS.max} px.</small>
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <div className="border rounded p-3 bg-light">
// //                                         <small className="text-muted d-block mb-2">Live preview</small>
// //                                         <div className="d-flex flex-wrap gap-3 align-items-start">
// //                                             {[["desktop", "Desktop"], ["mobile", "Mobile (375px)"]].map(([device, label]) => (
// //                                                 <div key={device} className="bg-white border rounded p-3" style={{ width: device === "mobile" ? 375 : 560, maxWidth: "100%" }}>
// //                                                     <div className="badge bg-secondary mb-2">{label}</div>
// //                                                     {["h1", "h2", "h3", "h4", "h5", "h6"].map((key) => (
// //                                                         <div key={key} style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: `${typoPreview[device][key]}px`, fontWeight: 600, lineHeight: 1.25, marginBottom: 6 }}>
// //                                                             {key.toUpperCase()} - Interiors that feel like home
// //                                                         </div>
// //                                                     ))}
// //                                                     <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue), fontSize: `${typoPreview[device].body}px` }}>
// //                                                         Body text - We design, build and deliver complete home interiors across Delhi NCR.
// //                                                     </div>
// //                                                 </div>
// //                                             ))}
// //                                         </div>
// //                                     </div>
// //                                 </div>

// // {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// // <div className="col-md-4 mt-3">
// //     <label className="form-label fw-bold">Hero Carousel Speed (Seconds)</label>
// //     <div className="input-group">
// //         <input 
// //             type="number" 
// //             className="form-control" 
// //             name="carousel_speed" 
// //             min="3" 
// //             max="20" 
// //             value={formData.carousel_speed || 7} 
// //             onChange={handleInputChange} 
// //             placeholder="e.g. 7" 
// //         />
// //         <span className="input-group-text">Sec</span>
// //     </div>
// //     <small className="text-muted">How long each banner stays on the screen.</small>
// // </div>

// //                                 {/* GLOBAL BUTTON STYLE SECTION */}
// //                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
// //                                     <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
// //                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <small className="text-muted">
// //                                         Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
// //                                         Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
// //                                         In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
// //                                     </small>
// //                                 </div>

// //                                 <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
// //                                 <div className="col-lg-3 col-6">
// //                                     <label className="form-label small fw-bold mb-1">Button font</label>
// //                                     <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
// //                                         <option value="paragraph">Body font</option>
// //                                         <option value="heading">Heading font</option>
// //                                     </select>
// //                                 </div>
// //                                 <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
// //                                 <div className="col-lg-3 col-6">
// //                                     <label className="form-label small fw-bold mb-1">Font weight</label>
// //                                     <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
// //                                         {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <div className="col-lg-3 col-6">
// //                                     <label className="form-label small fw-bold mb-1">Text case</label>
// //                                     <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
// //                                         {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
// //                                 <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
// //                                 <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
// //                                 <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

// //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
// //                                 <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
// //                                 <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
// //                                 <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
// //                                 <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
// //                                 <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
// //                                 <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

// //                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
// //                                 <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
// //                                 <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
// //                                 <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
// //                                 <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
// //                                 <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
// //                                 <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

// //                                 <div className="col-md-12">
// //                                     <div className="border rounded p-3 bg-light">
// //                                         <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
// //                                         <div className="d-flex flex-wrap gap-3 align-items-center">
// //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
// //                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
// //                                         </div>
// //                                     </div>
// //                                 </div>

// //                                 {/* CONTACT DETAILS SECTION (Task 33: used by every page, form, footer and schema) */}
// //                                 <div className="col-md-12 mt-4 mb-0">
// //                                     <h5 className="border-bottom pb-2 text-primary">Contact Details &amp; Numbers</h5>
// //                                     <small className="text-muted">One place for the details used across the website: floating Call / WhatsApp buttons, chatbot, SEO schemas, and (when switched on below) the footer and Contact page.</small>
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">Main Phone Number <span className="text-danger">*</span></label>
// //                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91 70707 01373" maxLength={30} />
// //                                     <small className="text-muted">Floating call button, chatbot, schema</small>
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">WhatsApp Number</label>
// //                                     <input type="text" className="form-control" value={gc.whatsapp_number} onChange={setGcVal("whatsapp_number")} placeholder={DEFAULT_GLOBAL_CONTACT.whatsapp_number} maxLength={30} />
// //                                     <small className="text-muted">10-digit numbers get +91 added</small>
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">Toll Free Number</label>
// //                                     <input type="text" className="form-control" value={gc.toll_free} onChange={setGcVal("toll_free")} placeholder={DEFAULT_GLOBAL_CONTACT.toll_free} maxLength={30} />
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">Main Email</label>
// //                                     <input type="email" className={`form-control ${isEmail(formData.email) ? "" : "is-invalid"}`} name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" maxLength={150} />
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">Customer Care Email</label>
// //                                     <input type="email" className={`form-control ${isEmail(gc.care_email) ? "" : "is-invalid"}`} value={gc.care_email} onChange={setGcVal("care_email")} placeholder={DEFAULT_GLOBAL_CONTACT.care_email} maxLength={150} />
// //                                 </div>
// //                                 <div className="col-md-4">
// //                                     <label className="form-label fw-bold">Opening Hours</label>
// //                                     <input type="text" className="form-control" value={gc.opening_hours} onChange={setGcVal("opening_hours")} placeholder="Mo-Su 10:00-19:00" maxLength={200} />
// //                                     <small className="text-muted">Shown in the Local SEO schema</small>
// //                                 </div>

// //                                 {/* Offices */}
// //                                 <div className="col-md-12 mt-3">
// //                                     <div className="d-flex justify-content-between align-items-center mb-2">
// //                                         <h6 className="fw-bold mb-0">Office Addresses <small className="text-muted fw-normal">(first one = main address for Local SEO)</small></h6>
// //                                         <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("offices", EMPTY_OFFICE)}>+ Add Office</button>
// //                                     </div>
// //                                     {gc.offices.map((row, idx) => (
// //                                         <div key={`office-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
// //                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("offices", idx, "name")} placeholder="Name (e.g. Corporate Office)" maxLength={100} /></div>
// //                                             <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("offices", idx, "address")} placeholder="Full address" maxLength={500} /></div>
// //                                             <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("offices", idx, "map_link")} placeholder="Google Maps link" /></div>
// //                                             <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("offices", idx)} aria-label="Delete office">✕</button></div>
// //                                         </div>
// //                                     ))}
// //                                 </div>

// //                                 {/* Experience centers */}
// //                                 <div className="col-md-12 mt-2">
// //                                     <div className="d-flex justify-content-between align-items-center mb-2">
// //                                         <h6 className="fw-bold mb-0">Experience Center Addresses</h6>
// //                                         <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("experience_centers", EMPTY_CENTER)}>+ Add Experience Center</button>
// //                                     </div>
// //                                     {gc.experience_centers.map((row, idx) => (
// //                                         <div key={`center-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
// //                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("experience_centers", idx, "name")} placeholder="City / name" maxLength={100} /></div>
// //                                             <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("experience_centers", idx, "address")} placeholder="Full address" maxLength={500} /></div>
// //                                             <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("experience_centers", idx, "map_link")} placeholder="Google Maps link" /></div>
// //                                             <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("experience_centers", idx)} aria-label="Delete experience center">✕</button></div>
// //                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.phone} onChange={setGcRow("experience_centers", idx, "phone")} placeholder="Phone (optional)" maxLength={30} /></div>
// //                                             <div className="col-md-5"><input type="text" className="form-control form-control-sm" value={row.opening_hours} onChange={setGcRow("experience_centers", idx, "opening_hours")} placeholder="Opening hours (optional)" maxLength={200} /></div>
// //                                         </div>
// //                                     ))}
// //                                 </div>

// //                                 {/* SOCIAL LINKS SECTION */}
// //                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Facebook URL</label>
// //                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Instagram URL</label>
// //                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">X (Twitter) URL</label>
// //                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">LinkedIn URL</label>
// //                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Pinterest URL</label>
// //                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">YouTube URL</label>
// //                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
// //                                 </div>

// //                                 {/* KEY NUMBERS (Task 33) */}
// //                                 <div className="col-md-12 mt-4 mb-0">
// //                                     <h5 className="border-bottom pb-2 text-primary">Key Numbers</h5>
// //                                     <small className="text-muted">Leave a box empty to keep the number each page shows today (e.g. the home page counters).</small>
// //                                 </div>
// //                                 {STAT_KEYS.map((key) => (
// //                                     <div className="col-md-3 col-6" key={key}>
// //                                         <label className="form-label fw-bold">{STAT_LABELS[key]}</label>
// //                                         <input type="text" inputMode="numeric" className="form-control" value={gc.stats[key] || ""} onChange={setGcStat(key)} placeholder="e.g. 2671" />
// //                                     </div>
// //                                 ))}

// //                                 {/* WHERE TO APPLY (Task 33) */}
// //                                 <div className="col-md-12 mt-4 mb-0">
// //                                     <h5 className="border-bottom pb-2 text-primary">Use These Details On</h5>
// //                                    <small className="text-muted">Floating Call / WhatsApp buttons, chatbot and SEO schemas always use the details above. Switch these on to replace the values saved in those pages&apos; own CMS screens.</small>
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch">
// //                                         <input className="form-check-input" type="checkbox" id="gcSyncFooter" checked={gc.sync.footer} onChange={setGcSync("footer")} />
// //                                         <label className="form-check-label fw-bold" htmlFor="gcSyncFooter">Footer (contact phones, emails and social icons)</label>
// //                                     </div>
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch">
// //                                         <input className="form-check-input" type="checkbox" id="gcSyncContact" checked={gc.sync.contact_page} onChange={setGcSync("contact_page")} />
// //                                         <label className="form-check-label fw-bold" htmlFor="gcSyncContact">Contact page (Call, Email, Office cards and Experience Centers)</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-12 mt-4 pt-3 border-top text-end">
// //                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
// //                                         {saving ? "Saving..." : "Save Global Settings"}
// //                                     </button>
// //                                 </div>
// //                             </form>
// //                         )}
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default GlobalSettings;




// // src/app/cms/site-setting/page.jsx
// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { useRouter } from "next/navigation";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess } from "@/utils/cmsAccess";

// import {
//     FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
//     isListedFont, fontStack, googleFontsHref,
// } from "@/utils/typographyFonts";
// import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";
// import { mergeTypographyScale, TYPE_KEYS, TYPE_LABELS, SIZE_LIMITS, MOBILE_MAX_WIDTH } from "@/utils/typographyScale";
// // Task 33: Global contact details & key numbers
// import { mergeGlobalContact, DEFAULT_GLOBAL_CONTACT, STAT_KEYS, STAT_LABELS } from "@/utils/globalContact";

// const EMPTY_OFFICE = { name: "", address: "", map_link: "" };
// const EMPTY_CENTER = { name: "", address: "", map_link: "", phone: "", opening_hours: "" };
// const isHttpLink = (v) => !v || /^https?:\/\/\S+$/i.test(String(v).trim());
// const isEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
// // Form copy of the saved Global Contact (empty fields are pre-filled with what the website shows today)
// const toContactForm = (data) => {
//     const m = mergeGlobalContact(data || {});
//     return {
//         toll_free: m.toll_free, whatsapp_number: m.whatsapp_number, care_email: m.care_email,
//         opening_hours: m.opening_hours,
//         offices: m.offices.map((o) => ({ ...EMPTY_OFFICE, ...o })),
//         experience_centers: m.experience_centers.map((c) => ({ ...EMPTY_CENTER, ...c })),
//         stats: { ...m.stats },
//         sync: { ...m.sync },
//         _phone: m.phone, _email: m.email,
//     };
// };

// // ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
// const ColorField = ({ label, value, onChange }) => {
//     const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
//     return (
//         <div className="col-lg-4 col-6">
//             <label className="form-label small fw-bold mb-1">{label}</label>
//             <div className="input-group input-group-sm">
//                 <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
//                 <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
//             </div>
//         </div>
//     );
// };

// const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
//     <div className="col-lg-3 col-6">
//         <label className="form-label small fw-bold mb-1">{label}</label>
//         <div className="input-group input-group-sm">
//             <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
//             <span className="input-group-text">{unit}</span>
//         </div>
//     </div>
// );

// const PreviewButton = ({ shared, v, children }) => {
//     const [hover, setHover] = useState(false);
//     return (
//         <button
//             type="button"
//             onMouseEnter={() => setHover(true)}
//             onMouseLeave={() => setHover(false)}
//             style={{
//                 fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
//                 fontSize: `${shared.font_size}px`,
//                 fontWeight: shared.font_weight,
//                 textTransform: shared.text_transform,
//                 letterSpacing: `${shared.letter_spacing}px`,
//                 borderRadius: `${shared.radius}px`,
//                 padding: `${shared.padding_y}px ${shared.padding_x}px`,
//                 lineHeight: 1.4,
//                 cursor: "pointer",
//                 transition: "all .2s ease",
//                 backgroundColor: hover ? v.hover_bg : v.bg,
//                 color: hover ? v.hover_text : v.text,
//                 border: `1px solid ${hover ? v.hover_border : v.border}`,
//             }}
//         >
//             {children}
//         </button>
//     );
// };

// const GlobalSettings = () => {
//     const router = useRouter();
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { isAdmin } = getCmsAccess(user);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [formData, setFormData] = useState({
//         phone: "", email: "", address: "", 
//         facebook_url: "", instagram_url: "", 
//         twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
//         heading_font: DEFAULT_FONT,
//         paragraph_font: DEFAULT_FONT
//     });
//     // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
//     const [fontMode, setFontMode] = useState("single");
//     // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
//     const [customHeading, setCustomHeading] = useState("");
//     const [customParagraph, setCustomParagraph] = useState("");
//     // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
//     const [btn, setBtn] = useState(mergeButtonStyle(null));
//     const setBtnVal = (group, key) => (value) =>
//         setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
//     const btnPreview = mergeButtonStyle(btn);
//     const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));
//     // Global Font Sizes (H1-H6 + body, separate Desktop / Mobile values)
//     const [typo, setTypo] = useState(mergeTypographyScale(null));
//     const setTypoSize = (device, key, value) =>
//         setTypo((prev) => ({ ...prev, [device]: { ...prev[device], [key]: value } }));
//     const typoPreview = mergeTypographyScale(typo);
//     // Task 33: Global contact details & key numbers
//     const [gc, setGc] = useState(() => toContactForm(null));
//     const setGcVal = (key) => (e) => { const v = e.target.value; setGc((prev) => ({ ...prev, [key]: v })); };
//     const setGcRow = (list, idx, key) => (e) => {
//         const v = e.target.value;
//         setGc((prev) => ({ ...prev, [list]: prev[list].map((r, i) => (i === idx ? { ...r, [key]: v } : r)) }));
//     };
//     const addGcRow = (list, empty) => setGc((prev) => ({ ...prev, [list]: [...prev[list], { ...empty }] }));
//     const removeGcRow = (list, idx) => setGc((prev) => ({ ...prev, [list]: prev[list].filter((_, i) => i !== idx) }));
//     const setGcStat = (key) => (e) => {
//         const v = e.target.value.replace(/[^\d,+]/g, "").slice(0, 20);
//         setGc((prev) => ({ ...prev, stats: { ...prev.stats, [key]: v } }));
//     };
//     const setGcSync = (key) => (e) => { const v = e.target.checked; setGc((prev) => ({ ...prev, sync: { ...prev.sync, [key]: v } })); };

//     useEffect(() => {
//         if (user && !isAdmin) {
//             toast.error("Unauthorized Access. Only admins can manage global settings.");
//             router.push("/dashboard");
//         }
//     }, [isAdmin, router, user]);

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const response = await api.get("/site-settings");
//                 if (response.data) {
//                     const data = response.data;
//                     const h = data.heading_font || DEFAULT_FONT;
//                     const p = data.paragraph_font || DEFAULT_FONT;
//                     setFormData({ ...data, heading_font: h, paragraph_font: p });
//                     setBtn(mergeButtonStyle(data.button_style));
//                     setTypo(mergeTypographyScale(data.typography_scale));
//                     // Task 33: contact form (main phone / email shown as the website uses them today)
//                     const contactForm = toContactForm(data);
//                     setGc(contactForm);
//                     setFormData((prev) => ({ ...prev, phone: contactForm._phone, email: contactForm._email }));
//                     setFontMode(h === p ? "single" : "separate");
//                     if (!isListedFont(h)) setCustomHeading(h);
//                     if (!isListedFont(p)) setCustomParagraph(p);
//                 }
//             } catch (err) {
//                 toast.error("Failed to load settings.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
//     const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
//     const paragraphValue = fontMode === "single"
//         ? headingValue
//         : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
//     const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
//     const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

//     // Load the chosen Google fonts in this admin page so the live preview shows them
//     useEffect(() => {
//         if (headingInvalid || paragraphInvalid) return;
//         const href = googleFontsHref(headingValue, paragraphValue);
//         if (!href) return;
//         const link = document.createElement("link");
//         link.rel = "stylesheet";
//         link.href = href;
//         document.head.appendChild(link);
//         return () => { document.head.removeChild(link); };
//     }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

//     const handleFontSelect = (field, setCustom) => (e) => {
//         const value = e.target.value;
//         if (value === CUSTOM_FONT_VALUE) {
//             setCustom(" "); // switches the field to custom mode (blank = not typed yet)
//             return;
//         }
//         setCustom("");
//         setFormData((prev) => ({ ...prev, [field]: value }));
//     };

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleSave = async (e) => {
//         e.preventDefault();
//         setSaving(true);
//         try {
//             if (headingInvalid || paragraphInvalid) {
//                 toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
//                 setSaving(false);
//                 return;
//             }
//             if (btnInvalid) {
//                 toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
//                 setSaving(false);
//                 return;
//             }
//             // Task 33: validate contact details
//             const allRows = [...gc.offices, ...gc.experience_centers];
//             if (!String(formData.phone || "").trim()) {
//                 toast.error("Main phone number is required.");
//                 setSaving(false);
//                 return;
//             }
//             if (!isEmail(formData.email) || !isEmail(gc.care_email)) {
//                 toast.error("Please enter valid email addresses.");
//                 setSaving(false);
//                 return;
//             }
//             if (allRows.some((r) => !isHttpLink(r.map_link))) {
//                 toast.error("Map links must start with http:// or https://");
//                 setSaving(false);
//                 return;
//             }
//             const cleanRows = (rows) => rows
//                 .map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, String(v || "").trim()])))
//                 .filter((r) => r.name || r.address);
//             const globalContact = {
//                 toll_free: gc.toll_free.trim(),
//                 whatsapp_number: gc.whatsapp_number.trim(),
//                 care_email: gc.care_email.trim(),
//                 opening_hours: gc.opening_hours.trim(),
//                 offices: cleanRows(gc.offices),
//                 experience_centers: cleanRows(gc.experience_centers),
//                 stats: gc.stats,
//                 sync: gc.sync,
//             };
//             const token = authToken || localStorage.getItem("token");
//             await api.patch("/site-settings", {
//                 ...formData,
//                 // Hero carousel speeds (3-20 s). Mobile empty = same as desktop.
//                 carousel_speed: Math.min(20, Math.max(3, Number(formData.carousel_speed) || 7)),
//                 carousel_speed_mobile:
//                     formData.carousel_speed_mobile === "" || formData.carousel_speed_mobile == null
//                         ? null
//                         : Math.min(20, Math.max(3, Number(formData.carousel_speed_mobile) || 7)),
//                 // Task 33: the first office is the main address (Local SEO schema)
//                 address: globalContact.offices[0]?.address || formData.address,
//                 global_contact: globalContact,
//                 heading_font: headingValue,
//                 paragraph_font: paragraphValue,
//                 button_style: btnPreview,
//                 typography_scale: typoPreview,
//             }, {
//                 headers: { Authorization: `Bearer ${token}` }
//             });
//             setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
//             setBtn(btnPreview);
//             setTypo(typoPreview);
//             // Refresh the website's cached typography right away, so the change shows on every page
//             try {
//                 await fetch("/api/revalidate-typography", {
//                     method: "POST",
//                     headers: { Authorization: `Bearer ${token}` },
//                 });
//             } catch (e) { /* the site still refreshes by itself within an hour */ }
//             toast.success("Global Settings successfully updated!");
//         } catch (error) {
//             toast.error("Failed to save settings.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (user && !isAdmin) return null;

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-header bg-dark text-white py-3">
//                         <h4 className="mb-0">Global Site Settings</h4>
//                         <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
//                     </div>
//                     <div className="card-body p-4">
//                         {loading ? <div className="text-center py-5">Loading...</div> : (
//                             <form onSubmit={handleSave} className="row g-4">
                                
//                                 {/* GLOBAL FONT FAMILY SECTION */}
//                                 <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
//                                 <div className="col-md-12">
//                                     <div className="form-check form-check-inline">
//                                         <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
//                                         <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
//                                     </div>
//                                     <div className="form-check form-check-inline">
//                                         <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
//                                         <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
//                                     </div>
//                                 </div>
//                                 <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
//                                     <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
//                                     <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
//                                         {FONT_OPTIONS.map(font => (
//                                             <option key={font.name} value={font.name}>{font.name}</option>
//                                         ))}
//                                         <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
//                                     </select>
//                                     {customHeading && (
//                                         <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
//                                     )}
//                                 </div>
//                                 {fontMode === "separate" && (
//                                     <div className="col-md-6">
//                                         <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
//                                         <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
//                                             {FONT_OPTIONS.map(font => (
//                                                 <option key={font.name} value={font.name}>{font.name}</option>
//                                             ))}
//                                             <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
//                                         </select>
//                                         {customParagraph && (
//                                             <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
//                                         )}
//                                     </div>
//                                 )}
//                                 <div className="col-md-12">
//                                     <div className="border rounded p-3 bg-light">
//                                         <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
//                                         <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
//                                         <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
//                                         <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
//                                     </div>
//                                 </div>

//                                 {/* GLOBAL FONT SIZES (DESKTOP / MOBILE) SECTION */}
//                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
//                                     <h5 className="text-primary mb-0">Font Sizes (Desktop &amp; Mobile)</h5>
//                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setTypo((prev) => ({ ...mergeTypographyScale(null), enabled: prev.enabled }))}>Reset to default</button>
//                                 </div>
//                                 <div className="col-md-12">
//                                     <div className="form-check form-switch mb-1">
//                                         <input className="form-check-input" type="checkbox" role="switch" id="typoEnabled" checked={typo.enabled} onChange={(e) => setTypo((prev) => ({ ...prev, enabled: e.target.checked }))} />
//                                         <label className="form-check-label fw-bold" htmlFor="typoEnabled">Use these font sizes on the website</label>
//                                     </div>
//                                     <small className="text-muted d-block">
//                                         Headings H1 - H6 and body text (paragraphs). Desktop sizes apply to every screen; Mobile sizes apply on screens up to {MOBILE_MAX_WIDTH}px wide.
//                                         While this is off, the website keeps its current sizes. A heading or paragraph that you resize in the page editor keeps its own size
//                                         (Style Manager &gt; Text &gt; Font size, with Desktop / Mobile selected at the top), and headings that have their own page-specific CSS are not changed.
//                                     </small>
//                                 </div>
//                                 <div className="col-md-12">
//                                     <div className="table-responsive">
//                                         <table className="table table-sm align-middle mb-0">
//                                             <thead>
//                                                 <tr>
//                                                     <th style={{ width: "40%" }}>Text</th>
//                                                     <th>Desktop (px)</th>
//                                                     <th>Mobile (px)</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {TYPE_KEYS.map((key) => (
//                                                     <tr key={key}>
//                                                         <td className="fw-bold small">{TYPE_LABELS[key]}</td>
//                                                         {["desktop", "mobile"].map((device) => (
//                                                             <td key={device}>
//                                                                 <input
//                                                                     type="number"
//                                                                     className="form-control form-control-sm"
//                                                                     style={{ maxWidth: 120 }}
//                                                                     min={SIZE_LIMITS.min}
//                                                                     max={SIZE_LIMITS.max}
//                                                                     step="0.1"
//                                                                     value={typo[device][key]}
//                                                                     onChange={(e) => setTypoSize(device, key, e.target.value)}
//                                                                 />
//                                                             </td>
//                                                         ))}
//                                                     </tr>
//                                                 ))}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                     <small className="text-muted">Allowed range {SIZE_LIMITS.min} - {SIZE_LIMITS.max} px.</small>
//                                 </div>
//                                 <div className="col-md-12">
//                                     <div className="border rounded p-3 bg-light">
//                                         <small className="text-muted d-block mb-2">Live preview</small>
//                                         <div className="d-flex flex-wrap gap-3 align-items-start">
//                                             {[["desktop", "Desktop"], ["mobile", "Mobile (375px)"]].map(([device, label]) => (
//                                                 <div key={device} className="bg-white border rounded p-3" style={{ width: device === "mobile" ? 375 : 560, maxWidth: "100%" }}>
//                                                     <div className="badge bg-secondary mb-2">{label}</div>
//                                                     {["h1", "h2", "h3", "h4", "h5", "h6"].map((key) => (
//                                                         <div key={key} style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: `${typoPreview[device][key]}px`, fontWeight: 600, lineHeight: 1.25, marginBottom: 6 }}>
//                                                             {key.toUpperCase()} - Interiors that feel like home
//                                                         </div>
//                                                     ))}
//                                                     <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue), fontSize: `${typoPreview[device].body}px` }}>
//                                                         Body text - We design, build and deliver complete home interiors across Delhi NCR.
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 </div>

// {/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

// <div className="col-md-4 mt-3">
//     <label className="form-label fw-bold">Hero Carousel Speed - Desktop (Seconds)</label>
//     <div className="input-group">
//         <input 
//             type="number" 
//             className="form-control" 
//             name="carousel_speed" 
//             min="3" 
//             max="20" 
//             value={formData.carousel_speed || 7} 
//             onChange={handleInputChange} 
//             placeholder="e.g. 7" 
//         />
//         <span className="input-group-text">Sec</span>
//     </div>
//     <small className="text-muted">How long each banner stays on the screen. Counting starts once the banner is fully shown.</small>
// </div>

// <div className="col-md-4 mt-3">
//     <label className="form-label fw-bold">Hero Carousel Speed - Mobile (Seconds)</label>
//     <div className="input-group">
//         <input 
//             type="number" 
//             className="form-control" 
//             name="carousel_speed_mobile" 
//             min="3" 
//             max="20" 
//             value={formData.carousel_speed_mobile ?? ""} 
//             onChange={handleInputChange} 
//             placeholder="Same as desktop" 
//         />
//         <span className="input-group-text">Sec</span>
//     </div>
//     <small className="text-muted">Banner time on phones (screens under 768px). Leave empty to use the desktop speed.</small>
// </div>

//                                 {/* GLOBAL BUTTON STYLE SECTION */}
//                                 <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
//                                     <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
//                                     <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
//                                 </div>
//                                 <div className="col-md-12">
//                                     <small className="text-muted">
//                                         Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
//                                         Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
//                                         In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
//                                     </small>
//                                 </div>

//                                 <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
//                                 <div className="col-lg-3 col-6">
//                                     <label className="form-label small fw-bold mb-1">Button font</label>
//                                     <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
//                                         <option value="paragraph">Body font</option>
//                                         <option value="heading">Heading font</option>
//                                     </select>
//                                 </div>
//                                 <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
//                                 <div className="col-lg-3 col-6">
//                                     <label className="form-label small fw-bold mb-1">Font weight</label>
//                                     <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
//                                         {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
//                                     </select>
//                                 </div>
//                                 <div className="col-lg-3 col-6">
//                                     <label className="form-label small fw-bold mb-1">Text case</label>
//                                     <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
//                                         {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
//                                     </select>
//                                 </div>
//                                 <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
//                                 <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
//                                 <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
//                                 <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

//                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
//                                 <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
//                                 <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
//                                 <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
//                                 <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
//                                 <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
//                                 <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

//                                 <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
//                                 <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
//                                 <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
//                                 <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
//                                 <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
//                                 <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
//                                 <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

//                                 <div className="col-md-12">
//                                     <div className="border rounded p-3 bg-light">
//                                         <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
//                                         <div className="d-flex flex-wrap gap-3 align-items-center">
//                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
//                                             <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* CONTACT DETAILS SECTION (Task 33: used by every page, form, footer and schema) */}
//                                 <div className="col-md-12 mt-4 mb-0">
//                                     <h5 className="border-bottom pb-2 text-primary">Contact Details &amp; Numbers</h5>
//                                     <small className="text-muted">One place for the details used across the website: floating Call / WhatsApp buttons, chatbot, SEO schemas, and (when switched on below) the footer and Contact page.</small>
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">Main Phone Number <span className="text-danger">*</span></label>
//                                     <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91 70707 01373" maxLength={30} />
//                                     <small className="text-muted">Floating call button, chatbot, schema</small>
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">WhatsApp Number</label>
//                                     <input type="text" className="form-control" value={gc.whatsapp_number} onChange={setGcVal("whatsapp_number")} placeholder={DEFAULT_GLOBAL_CONTACT.whatsapp_number} maxLength={30} />
//                                     <small className="text-muted">10-digit numbers get +91 added</small>
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">Toll Free Number</label>
//                                     <input type="text" className="form-control" value={gc.toll_free} onChange={setGcVal("toll_free")} placeholder={DEFAULT_GLOBAL_CONTACT.toll_free} maxLength={30} />
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">Main Email</label>
//                                     <input type="email" className={`form-control ${isEmail(formData.email) ? "" : "is-invalid"}`} name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" maxLength={150} />
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">Customer Care Email</label>
//                                     <input type="email" className={`form-control ${isEmail(gc.care_email) ? "" : "is-invalid"}`} value={gc.care_email} onChange={setGcVal("care_email")} placeholder={DEFAULT_GLOBAL_CONTACT.care_email} maxLength={150} />
//                                 </div>
//                                 <div className="col-md-4">
//                                     <label className="form-label fw-bold">Opening Hours</label>
//                                     <input type="text" className="form-control" value={gc.opening_hours} onChange={setGcVal("opening_hours")} placeholder="Mo-Su 10:00-19:00" maxLength={200} />
//                                     <small className="text-muted">Shown in the Local SEO schema</small>
//                                 </div>

//                                 {/* Offices */}
//                                 <div className="col-md-12 mt-3">
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                         <h6 className="fw-bold mb-0">Office Addresses <small className="text-muted fw-normal">(first one = main address for Local SEO)</small></h6>
//                                         <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("offices", EMPTY_OFFICE)}>+ Add Office</button>
//                                     </div>
//                                     {gc.offices.map((row, idx) => (
//                                         <div key={`office-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
//                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("offices", idx, "name")} placeholder="Name (e.g. Corporate Office)" maxLength={100} /></div>
//                                             <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("offices", idx, "address")} placeholder="Full address" maxLength={500} /></div>
//                                             <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("offices", idx, "map_link")} placeholder="Google Maps link" /></div>
//                                             <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("offices", idx)} aria-label="Delete office">✕</button></div>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 {/* Experience centers */}
//                                 <div className="col-md-12 mt-2">
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                         <h6 className="fw-bold mb-0">Experience Center Addresses</h6>
//                                         <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("experience_centers", EMPTY_CENTER)}>+ Add Experience Center</button>
//                                     </div>
//                                     {gc.experience_centers.map((row, idx) => (
//                                         <div key={`center-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
//                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("experience_centers", idx, "name")} placeholder="City / name" maxLength={100} /></div>
//                                             <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("experience_centers", idx, "address")} placeholder="Full address" maxLength={500} /></div>
//                                             <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("experience_centers", idx, "map_link")} placeholder="Google Maps link" /></div>
//                                             <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("experience_centers", idx)} aria-label="Delete experience center">✕</button></div>
//                                             <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.phone} onChange={setGcRow("experience_centers", idx, "phone")} placeholder="Phone (optional)" maxLength={30} /></div>
//                                             <div className="col-md-5"><input type="text" className="form-control form-control-sm" value={row.opening_hours} onChange={setGcRow("experience_centers", idx, "opening_hours")} placeholder="Opening hours (optional)" maxLength={200} /></div>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 {/* SOCIAL LINKS SECTION */}
//                                 <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Facebook URL</label>
//                                     <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Instagram URL</label>
//                                     <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">X (Twitter) URL</label>
//                                     <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">LinkedIn URL</label>
//                                     <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Pinterest URL</label>
//                                     <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">YouTube URL</label>
//                                     <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
//                                 </div>

//                                 {/* KEY NUMBERS (Task 33) */}
//                                 <div className="col-md-12 mt-4 mb-0">
//                                     <h5 className="border-bottom pb-2 text-primary">Key Numbers</h5>
//                                     <small className="text-muted">Leave a box empty to keep the number each page shows today (e.g. the home page counters).</small>
//                                 </div>
//                                 {STAT_KEYS.map((key) => (
//                                     <div className="col-md-3 col-6" key={key}>
//                                         <label className="form-label fw-bold">{STAT_LABELS[key]}</label>
//                                         <input type="text" inputMode="numeric" className="form-control" value={gc.stats[key] || ""} onChange={setGcStat(key)} placeholder="e.g. 2671" />
//                                     </div>
//                                 ))}

//                                 {/* WHERE TO APPLY (Task 33) */}
//                                 <div className="col-md-12 mt-4 mb-0">
//                                     <h5 className="border-bottom pb-2 text-primary">Use These Details On</h5>
//                                    <small className="text-muted">Floating Call / WhatsApp buttons, chatbot and SEO schemas always use the details above. Switch these on to replace the values saved in those pages&apos; own CMS screens.</small>
//                                 </div>
//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch">
//                                         <input className="form-check-input" type="checkbox" id="gcSyncFooter" checked={gc.sync.footer} onChange={setGcSync("footer")} />
//                                         <label className="form-check-label fw-bold" htmlFor="gcSyncFooter">Footer (contact phones, emails and social icons)</label>
//                                     </div>
//                                 </div>
//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch">
//                                         <input className="form-check-input" type="checkbox" id="gcSyncContact" checked={gc.sync.contact_page} onChange={setGcSync("contact_page")} />
//                                         <label className="form-check-label fw-bold" htmlFor="gcSyncContact">Contact page (Call, Email, Office cards and Experience Centers)</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12 mt-4 pt-3 border-top text-end">
//                                     <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
//                                         {saving ? "Saving..." : "Save Global Settings"}
//                                     </button>
//                                 </div>
//                             </form>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default GlobalSettings;



// src/app/cms/site-setting/page.jsx
"use client";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";

import {
    FONT_OPTIONS, DEFAULT_FONT, CUSTOM_FONT_VALUE, SAFE_FONT_NAME,
    isListedFont, fontStack, googleFontsHref,
} from "@/utils/typographyFonts";
import { mergeButtonStyle, isValidColor, TEXT_TRANSFORMS, FONT_WEIGHTS } from "@/utils/buttonStyles";
import { mergeTypographyScale, TYPE_KEYS, TYPE_LABELS, SIZE_LIMITS, MOBILE_MAX_WIDTH } from "@/utils/typographyScale";
// Task 33: Global contact details & key numbers
import { mergeGlobalContact, DEFAULT_GLOBAL_CONTACT, STAT_KEYS, STAT_LABELS } from "@/utils/globalContact";

const EMPTY_OFFICE = { name: "", address: "", map_link: "" };
const EMPTY_CENTER = { name: "", address: "", map_link: "", phone: "", opening_hours: "" };
const isHttpLink = (v) => !v || /^https?:\/\/\S+$/i.test(String(v).trim());
const isEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
// Form copy of the saved Global Contact (empty fields are pre-filled with what the website shows today)
const toContactForm = (data) => {
    const m = mergeGlobalContact(data || {});
    return {
        toll_free: m.toll_free, whatsapp_number: m.whatsapp_number, care_email: m.care_email,
        opening_hours: m.opening_hours,
        offices: m.offices.map((o) => ({ ...EMPTY_OFFICE, ...o })),
        experience_centers: m.experience_centers.map((c) => ({ ...EMPTY_CENTER, ...c })),
        stats: { ...m.stats },
        sync: { ...m.sync },
        _phone: m.phone, _email: m.email,
    };
};

// ---- Global Button Style form helpers (kept outside the page component so inputs do not lose focus) ----
const ColorField = ({ label, value, onChange }) => {
    const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
    return (
        <div className="col-lg-4 col-6">
            <label className="form-label small fw-bold mb-1">{label}</label>
            <div className="input-group input-group-sm">
                <input type="color" className="form-control form-control-color" value={hex} onChange={(e) => onChange(e.target.value)} title={label} />
                <input type="text" className={`form-control ${isValidColor(value) ? "" : "is-invalid"}`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#ff914d / transparent" />
            </div>
        </div>
    );
};

const NumberField = ({ label, value, onChange, min, max, unit = "px" }) => (
    <div className="col-lg-3 col-6">
        <label className="form-label small fw-bold mb-1">{label}</label>
        <div className="input-group input-group-sm">
            <input type="number" className="form-control" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
            <span className="input-group-text">{unit}</span>
        </div>
    </div>
);

const PreviewButton = ({ shared, v, children }) => {
    const [hover, setHover] = useState(false);
    return (
        <button
            type="button"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                fontFamily: shared.font === "heading" ? "var(--dynamic-heading-font, inherit)" : "var(--dynamic-paragraph-font, inherit)",
                fontSize: `${shared.font_size}px`,
                fontWeight: shared.font_weight,
                textTransform: shared.text_transform,
                letterSpacing: `${shared.letter_spacing}px`,
                borderRadius: `${shared.radius}px`,
                padding: `${shared.padding_y}px ${shared.padding_x}px`,
                lineHeight: 1.4,
                cursor: "pointer",
                transition: "all .2s ease",
                backgroundColor: hover ? v.hover_bg : v.bg,
                color: hover ? v.hover_text : v.text,
                border: `1px solid ${hover ? v.hover_border : v.border}`,
            }}
        >
            {children}
        </button>
    );
};

const GlobalSettings = () => {
    const router = useRouter();
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { isAdmin } = getCmsAccess(user);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        phone: "", email: "", address: "", 
        facebook_url: "", instagram_url: "", 
        twitter_url: "", linkedin_url: "", pinterest_url: "", youtube_url: "",
        heading_font: DEFAULT_FONT,
        paragraph_font: DEFAULT_FONT
    });
    // Global Font Family: "single" = one font for the whole site, "separate" = different heading / body fonts
    const [fontMode, setFontMode] = useState("single");
    // Custom (Google Fonts) names typed by the admin; empty string = use the dropdown value
    const [customHeading, setCustomHeading] = useState("");
    const [customParagraph, setCustomParagraph] = useState("");
    // Global Button Style (primary / secondary + shared size, font, radius, padding, text style)
    const [btn, setBtn] = useState(mergeButtonStyle(null));
    const setBtnVal = (group, key) => (value) =>
        setBtn((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
    const btnPreview = mergeButtonStyle(btn);
    const btnInvalid = ["primary", "secondary"].some((g) => Object.values(btn[g]).some((c) => !isValidColor(c)));
    // Global Font Sizes (H1-H6 + body, separate Desktop / Mobile values)
    const [typo, setTypo] = useState(mergeTypographyScale(null));
    const setTypoSize = (device, key, value) =>
        setTypo((prev) => ({ ...prev, [device]: { ...prev[device], [key]: value } }));
    const typoPreview = mergeTypographyScale(typo);
    // Task 33: Global contact details & key numbers
    const [gc, setGc] = useState(() => toContactForm(null));
    const setGcVal = (key) => (e) => { const v = e.target.value; setGc((prev) => ({ ...prev, [key]: v })); };
    const setGcRow = (list, idx, key) => (e) => {
        const v = e.target.value;
        setGc((prev) => ({ ...prev, [list]: prev[list].map((r, i) => (i === idx ? { ...r, [key]: v } : r)) }));
    };
    const addGcRow = (list, empty) => setGc((prev) => ({ ...prev, [list]: [...prev[list], { ...empty }] }));
    const removeGcRow = (list, idx) => setGc((prev) => ({ ...prev, [list]: prev[list].filter((_, i) => i !== idx) }));
    const setGcStat = (key) => (e) => {
        const v = e.target.value.replace(/[^\d,+]/g, "").slice(0, 20);
        setGc((prev) => ({ ...prev, stats: { ...prev.stats, [key]: v } }));
    };
    const setGcSync = (key) => (e) => { const v = e.target.checked; setGc((prev) => ({ ...prev, sync: { ...prev.sync, [key]: v } })); };

    useEffect(() => {
        if (user && !isAdmin) {
            toast.error("Unauthorized Access. Only admins can manage global settings.");
            router.push("/dashboard");
        }
    }, [isAdmin, router, user]);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/site-settings");
                if (response.data) {
                    const data = response.data;
                    const h = data.heading_font || DEFAULT_FONT;
                    const p = data.paragraph_font || DEFAULT_FONT;
                    setFormData({ ...data, heading_font: h, paragraph_font: p });
                    setBtn(mergeButtonStyle(data.button_style));
                    setTypo(mergeTypographyScale(data.typography_scale));
                    // Task 33: contact form (main phone / email shown as the website uses them today)
                    const contactForm = toContactForm(data);
                    setGc(contactForm);
                    setFormData((prev) => ({ ...prev, phone: contactForm._phone, email: contactForm._email }));
                    setFontMode(h === p ? "single" : "separate");
                    if (!isListedFont(h)) setCustomHeading(h);
                    if (!isListedFont(p)) setCustomParagraph(p);
                }
            } catch (err) {
                toast.error("Failed to load settings.");
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    // Effective values: custom text wins when "Custom" is chosen, and in single mode body = heading
    const headingValue = customHeading.trim() || formData.heading_font || DEFAULT_FONT;
    const paragraphValue = fontMode === "single"
        ? headingValue
        : (customParagraph.trim() || formData.paragraph_font || DEFAULT_FONT);
    const headingInvalid = !SAFE_FONT_NAME.test(headingValue);
    const paragraphInvalid = !SAFE_FONT_NAME.test(paragraphValue);

    // Load the chosen Google fonts in this admin page so the live preview shows them
    useEffect(() => {
        if (headingInvalid || paragraphInvalid) return;
        const href = googleFontsHref(headingValue, paragraphValue);
        if (!href) return;
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
        return () => { document.head.removeChild(link); };
    }, [headingValue, paragraphValue, headingInvalid, paragraphInvalid]);

    const handleFontSelect = (field, setCustom) => (e) => {
        const value = e.target.value;
        if (value === CUSTOM_FONT_VALUE) {
            setCustom(" "); // switches the field to custom mode (blank = not typed yet)
            return;
        }
        setCustom("");
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (headingInvalid || paragraphInvalid) {
                toast.error("Font names can only contain letters, numbers, spaces and hyphens.");
                setSaving(false);
                return;
            }
            if (btnInvalid) {
                toast.error("Please fix the invalid button colours (use #hex, rgb(), rgba() or transparent).");
                setSaving(false);
                return;
            }
            // Task 33: validate contact details
            const allRows = [...gc.offices, ...gc.experience_centers];
            if (!String(formData.phone || "").trim()) {
                toast.error("Main phone number is required.");
                setSaving(false);
                return;
            }
            if (!isEmail(formData.email) || !isEmail(gc.care_email)) {
                toast.error("Please enter valid email addresses.");
                setSaving(false);
                return;
            }
            if (allRows.some((r) => !isHttpLink(r.map_link))) {
                toast.error("Map links must start with http:// or https://");
                setSaving(false);
                return;
            }
            const cleanRows = (rows) => rows
                .map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, String(v || "").trim()])))
                .filter((r) => r.name || r.address);
            const globalContact = {
                toll_free: gc.toll_free.trim(),
                whatsapp_number: gc.whatsapp_number.trim(),
                care_email: gc.care_email.trim(),
                opening_hours: gc.opening_hours.trim(),
                offices: cleanRows(gc.offices),
                experience_centers: cleanRows(gc.experience_centers),
                stats: gc.stats,
                sync: gc.sync,
            };
            const token = authToken || localStorage.getItem("token");
            await api.patch("/site-settings", {
                ...formData,
                // Hero carousel speeds (3-20 s). Mobile empty = same as desktop.
                carousel_speed: Math.min(20, Math.max(3, Number(formData.carousel_speed) || 7)),
                carousel_speed_mobile:
                    formData.carousel_speed_mobile === "" || formData.carousel_speed_mobile == null
                        ? null
                        : Math.min(20, Math.max(3, Number(formData.carousel_speed_mobile) || 7)),
                // Task 33: the first office is the main address (Local SEO schema)
                address: globalContact.offices[0]?.address || formData.address,
                global_contact: globalContact,
                heading_font: headingValue,
                paragraph_font: paragraphValue,
                button_style: btnPreview,
                typography_scale: typoPreview,
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFormData((prev) => ({ ...prev, heading_font: headingValue, paragraph_font: paragraphValue }));
            setBtn(btnPreview);
            setTypo(typoPreview);
            // Refresh the website's cached typography right away, so the change shows on every page
            try {
                await fetch("/api/revalidate-typography", {
                    method: "POST",
                    headers: { Authorization: `Bearer ${token}` },
                });
            } catch (e) { /* the site still refreshes by itself within an hour */ }
            toast.success("Global Settings successfully updated!");
        } catch (error) {
            toast.error("Failed to save settings.");
        } finally {
            setSaving(false);
        }
    };

    if (user && !isAdmin) return null;

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <div className="card shadow-sm border-0">
                    <div className="card-header bg-dark text-white py-3">
                        <h4 className="mb-0">Global Site Settings</h4>
                        <small>This information automatically updates your SEO Schemas, Typography, and Social Links.</small>
                    </div>
                    <div className="card-body p-4">
                        {loading ? <div className="text-center py-5">Loading...</div> : (
                            <form onSubmit={handleSave} className="row g-4">
                                
                                {/* GLOBAL FONT FAMILY SECTION */}
                                <div className="col-md-12 mb-2"><h5 className="border-bottom pb-2 text-primary">Typography Settings (Global Font Family)</h5></div>
                                <div className="col-md-12">
                                    <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="radio" id="fontModeSingle" name="fontMode" checked={fontMode === "single"} onChange={() => setFontMode("single")} />
                                        <label className="form-check-label fw-bold" htmlFor="fontModeSingle">One font for the whole website</label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="radio" id="fontModeSeparate" name="fontMode" checked={fontMode === "separate"} onChange={() => { setFontMode("separate"); setFormData((prev) => ({ ...prev, paragraph_font: headingValue })); setCustomParagraph(isListedFont(headingValue) ? "" : headingValue); }} />
                                        <label className="form-check-label fw-bold" htmlFor="fontModeSeparate">Different fonts for headings and body text</label>
                                    </div>
                                </div>
                                <div className={fontMode === "single" ? "col-md-12" : "col-md-6"}>
                                    <label className="form-label fw-bold">{fontMode === "single" ? "Website Font (Headings, Body, Forms, Buttons)" : "Heading Font (H1 - H6)"}</label>
                                    <select className="form-select" value={customHeading ? CUSTOM_FONT_VALUE : (formData.heading_font || DEFAULT_FONT)} onChange={handleFontSelect("heading_font", setCustomHeading)}>
                                        {FONT_OPTIONS.map(font => (
                                            <option key={font.name} value={font.name}>{font.name}</option>
                                        ))}
                                        <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
                                    </select>
                                    {customHeading && (
                                        <input type="text" className={`form-control mt-2 ${headingInvalid ? "is-invalid" : ""}`} value={customHeading.trimStart()} onChange={(e) => setCustomHeading(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
                                    )}
                                </div>
                                {fontMode === "separate" && (
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Body Font (Paragraphs, Forms, Buttons, Placeholders)</label>
                                        <select className="form-select" value={customParagraph ? CUSTOM_FONT_VALUE : (formData.paragraph_font || DEFAULT_FONT)} onChange={handleFontSelect("paragraph_font", setCustomParagraph)}>
                                            {FONT_OPTIONS.map(font => (
                                                <option key={font.name} value={font.name}>{font.name}</option>
                                            ))}
                                            <option value={CUSTOM_FONT_VALUE}>Custom Google Font...</option>
                                        </select>
                                        {customParagraph && (
                                            <input type="text" className={`form-control mt-2 ${paragraphInvalid ? "is-invalid" : ""}`} value={customParagraph.trimStart()} onChange={(e) => setCustomParagraph(e.target.value)} placeholder="Exact Google Fonts name, e.g. Josefin Sans" />
                                        )}
                                    </div>
                                )}
                                <div className="col-md-12">
                                    <div className="border rounded p-3 bg-light">
                                        <small className="text-muted d-block mb-2">Live preview (saved changes apply to every page of the website)</small>
                                        <div style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: "1.6rem", fontWeight: 600 }}>Heading preview - Interiors that feel like home</div>
                                        <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} className="mb-2">Body preview - We design, build and deliver complete home interiors across Delhi NCR.</div>
                                        <input type="text" className="form-control" style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue) }} placeholder="Placeholder preview - Enter your name" readOnly />
                                    </div>
                                </div>

                                {/* GLOBAL FONT SIZES (DESKTOP / MOBILE) SECTION */}
                                <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
                                    <h5 className="text-primary mb-0">Font Sizes (Desktop &amp; Mobile)</h5>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => { setTypo(mergeTypographyScale(null)); toast.info("Global font sizes switched off. Click Save to apply."); }}>Reset to default</button>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-check form-switch mb-1">
                                        <input className="form-check-input" type="checkbox" role="switch" id="typoEnabled" checked={typo.enabled} onChange={(e) => setTypo((prev) => ({ ...prev, enabled: e.target.checked }))} />
                                        <label className="form-check-label fw-bold" htmlFor="typoEnabled">Use these font sizes on the website</label>
                                    </div>
                                    <small className="text-muted d-block">
                                        Headings H1 - H6 and body text (paragraphs). Desktop sizes apply to every screen; Mobile sizes apply on screens up to {MOBILE_MAX_WIDTH}px wide.
                                        While this is on, these sizes replace the sizes set in the page editor and on individual pages, across the whole website.
                                        Reset to default (then Save) switches this off: page editor sizes come back, and other text uses the website&apos;s default sizes.
                                    </small>
                                </div>
                                <div className="col-md-12">
                                    <div className="table-responsive">
                                        <table className="table table-sm align-middle mb-0">
                                            <thead>
                                                <tr>
                                                    <th style={{ width: "40%" }}>Text</th>
                                                    <th>Desktop (px)</th>
                                                    <th>Mobile (px)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {TYPE_KEYS.map((key) => (
                                                    <tr key={key}>
                                                        <td className="fw-bold small">{TYPE_LABELS[key]}</td>
                                                        {["desktop", "mobile"].map((device) => (
                                                            <td key={device}>
                                                                <input
                                                                    type="number"
                                                                    className="form-control form-control-sm"
                                                                    style={{ maxWidth: 120 }}
                                                                    min={SIZE_LIMITS.min}
                                                                    max={SIZE_LIMITS.max}
                                                                    step="0.1"
                                                                    value={typo[device][key]}
                                                                    onChange={(e) => setTypoSize(device, key, e.target.value)}
                                                                />
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <small className="text-muted">Allowed range {SIZE_LIMITS.min} - {SIZE_LIMITS.max} px.</small>
                                </div>
                                <div className="col-md-12">
                                    <div className="border rounded p-3 bg-light">
                                        <small className="text-muted d-block mb-2">Live preview</small>
                                        <div className="d-flex flex-wrap gap-3 align-items-start">
                                            {[["desktop", "Desktop"], ["mobile", "Mobile (375px)"]].map(([device, label]) => (
                                                <div key={device} className="bg-white border rounded p-3" style={{ width: device === "mobile" ? 375 : 560, maxWidth: "100%" }}>
                                                    <div className="badge bg-secondary mb-2">{label}</div>
                                                    {["h1", "h2", "h3", "h4", "h5", "h6"].map((key) => (
                                                        <div key={key} style={{ fontFamily: headingInvalid ? undefined : fontStack(headingValue), fontSize: `${typoPreview[device][key]}px`, fontWeight: 600, lineHeight: 1.25, marginBottom: 6 }}>
                                                            {key.toUpperCase()} - Interiors that feel like home
                                                        </div>
                                                    ))}
                                                    <div style={{ fontFamily: paragraphInvalid ? undefined : fontStack(paragraphValue), fontSize: `${typoPreview[device].body}px` }}>
                                                        Body text - We design, build and deliver complete home interiors across Delhi NCR.
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

{/* Add this inside your return statement, right after the Accent Font or Global Heading Color input */}

<div className="col-md-4 mt-3">
    <label className="form-label fw-bold">Hero Carousel Speed - Desktop (Seconds)</label>
    <div className="input-group">
        <input 
            type="number" 
            className="form-control" 
            name="carousel_speed" 
            min="3" 
            max="20" 
            value={formData.carousel_speed || 7} 
            onChange={handleInputChange} 
            placeholder="e.g. 7" 
        />
        <span className="input-group-text">Sec</span>
    </div>
    <small className="text-muted">How long each banner stays on the screen. Counting starts once the banner is fully shown.</small>
</div>

<div className="col-md-4 mt-3">
    <label className="form-label fw-bold">Hero Carousel Speed - Mobile (Seconds)</label>
    <div className="input-group">
        <input 
            type="number" 
            className="form-control" 
            name="carousel_speed_mobile" 
            min="3" 
            max="20" 
            value={formData.carousel_speed_mobile ?? ""} 
            onChange={handleInputChange} 
            placeholder="Same as desktop" 
        />
        <span className="input-group-text">Sec</span>
    </div>
    <small className="text-muted">Banner time on phones (screens under 768px). Leave empty to use the desktop speed.</small>
</div>

                                {/* GLOBAL BUTTON STYLE SECTION */}
                                <div className="col-md-12 mt-4 mb-2 d-flex justify-content-between align-items-center border-bottom pb-2">
                                    <h5 className="text-primary mb-0">Button Style (Global - every website button)</h5>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBtn(mergeButtonStyle(null))}>Reset to default</button>
                                </div>
                                <div className="col-md-12">
                                    <small className="text-muted">
                                        Primary = filled buttons (Get Estimate, Know More, Read More, form submit). Secondary = outlined buttons.
                                        Buttons placed on coloured or photo backgrounds take the size, font and shape only, so they stay readable.
                                        In the page editor use the <b>Primary Button</b> / <b>Secondary Button</b> blocks (Buttons category).
                                    </small>
                                </div>

                                <div className="col-md-12"><h6 className="mb-0">Size, font and text style (both variants)</h6></div>
                                <div className="col-lg-3 col-6">
                                    <label className="form-label small fw-bold mb-1">Button font</label>
                                    <select className="form-select form-select-sm" value={btn.shared.font} onChange={(e) => setBtnVal("shared", "font")(e.target.value)}>
                                        <option value="paragraph">Body font</option>
                                        <option value="heading">Heading font</option>
                                    </select>
                                </div>
                                <NumberField label="Font size" value={btn.shared.font_size} min={11} max={28} onChange={setBtnVal("shared", "font_size")} />
                                <div className="col-lg-3 col-6">
                                    <label className="form-label small fw-bold mb-1">Font weight</label>
                                    <select className="form-select form-select-sm" value={btn.shared.font_weight} onChange={(e) => setBtnVal("shared", "font_weight")(Number(e.target.value))}>
                                        {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
                                    </select>
                                </div>
                                <div className="col-lg-3 col-6">
                                    <label className="form-label small fw-bold mb-1">Text case</label>
                                    <select className="form-select form-select-sm" value={btn.shared.text_transform} onChange={(e) => setBtnVal("shared", "text_transform")(e.target.value)}>
                                        {TEXT_TRANSFORMS.map((tt) => <option key={tt} value={tt}>{tt === "none" ? "Normal" : tt === "uppercase" ? "UPPERCASE" : "Capitalize"}</option>)}
                                    </select>
                                </div>
                                <NumberField label="Letter spacing" value={btn.shared.letter_spacing} min={0} max={4} onChange={setBtnVal("shared", "letter_spacing")} />
                                <NumberField label="Corner radius (999 = pill)" value={btn.shared.radius} min={0} max={999} onChange={setBtnVal("shared", "radius")} />
                                <NumberField label="Padding top / bottom" value={btn.shared.padding_y} min={0} max={40} onChange={setBtnVal("shared", "padding_y")} />
                                <NumberField label="Padding left / right" value={btn.shared.padding_x} min={0} max={80} onChange={setBtnVal("shared", "padding_x")} />

                                <div className="col-md-12 mt-3"><h6 className="mb-0">Primary button colours</h6></div>
                                <ColorField label="Background" value={btn.primary.bg} onChange={setBtnVal("primary", "bg")} />
                                <ColorField label="Text" value={btn.primary.text} onChange={setBtnVal("primary", "text")} />
                                <ColorField label="Border" value={btn.primary.border} onChange={setBtnVal("primary", "border")} />
                                <ColorField label="Hover background" value={btn.primary.hover_bg} onChange={setBtnVal("primary", "hover_bg")} />
                                <ColorField label="Hover text" value={btn.primary.hover_text} onChange={setBtnVal("primary", "hover_text")} />
                                <ColorField label="Hover border" value={btn.primary.hover_border} onChange={setBtnVal("primary", "hover_border")} />

                                <div className="col-md-12 mt-3"><h6 className="mb-0">Secondary button colours</h6></div>
                                <ColorField label="Background" value={btn.secondary.bg} onChange={setBtnVal("secondary", "bg")} />
                                <ColorField label="Text" value={btn.secondary.text} onChange={setBtnVal("secondary", "text")} />
                                <ColorField label="Border" value={btn.secondary.border} onChange={setBtnVal("secondary", "border")} />
                                <ColorField label="Hover background" value={btn.secondary.hover_bg} onChange={setBtnVal("secondary", "hover_bg")} />
                                <ColorField label="Hover text" value={btn.secondary.hover_text} onChange={setBtnVal("secondary", "hover_text")} />
                                <ColorField label="Hover border" value={btn.secondary.hover_border} onChange={setBtnVal("secondary", "hover_border")} />

                                <div className="col-md-12">
                                    <div className="border rounded p-3 bg-light">
                                        <small className="text-muted d-block mb-2">Live preview (move the mouse over a button to see the hover colour)</small>
                                        <div className="d-flex flex-wrap gap-3 align-items-center">
                                            <PreviewButton shared={btnPreview.shared} v={btnPreview.primary}>Primary button</PreviewButton>
                                            <PreviewButton shared={btnPreview.shared} v={btnPreview.secondary}>Secondary button</PreviewButton>
                                        </div>
                                    </div>
                                </div>

                                {/* CONTACT DETAILS SECTION (Task 33: used by every page, form, footer and schema) */}
                                <div className="col-md-12 mt-4 mb-0">
                                    <h5 className="border-bottom pb-2 text-primary">Contact Details &amp; Numbers</h5>
                                    <small className="text-muted">One place for the details used across the website: floating Call / WhatsApp buttons, chatbot, SEO schemas, and (when switched on below) the footer and Contact page.</small>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Main Phone Number <span className="text-danger">*</span></label>
                                    <input type="text" className="form-control" name="phone" value={formData.phone || ''} onChange={handleInputChange} placeholder="+91 70707 01373" maxLength={30} />
                                    <small className="text-muted">Floating call button, chatbot, schema</small>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">WhatsApp Number</label>
                                    <input type="text" className="form-control" value={gc.whatsapp_number} onChange={setGcVal("whatsapp_number")} placeholder={DEFAULT_GLOBAL_CONTACT.whatsapp_number} maxLength={30} />
                                    <small className="text-muted">10-digit numbers get +91 added</small>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Toll Free Number</label>
                                    <input type="text" className="form-control" value={gc.toll_free} onChange={setGcVal("toll_free")} placeholder={DEFAULT_GLOBAL_CONTACT.toll_free} maxLength={30} />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Main Email</label>
                                    <input type="email" className={`form-control ${isEmail(formData.email) ? "" : "is-invalid"}`} name="email" value={formData.email || ''} onChange={handleInputChange} placeholder="info@hcinterior.in" maxLength={150} />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Customer Care Email</label>
                                    <input type="email" className={`form-control ${isEmail(gc.care_email) ? "" : "is-invalid"}`} value={gc.care_email} onChange={setGcVal("care_email")} placeholder={DEFAULT_GLOBAL_CONTACT.care_email} maxLength={150} />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Opening Hours</label>
                                    <input type="text" className="form-control" value={gc.opening_hours} onChange={setGcVal("opening_hours")} placeholder="Mo-Su 10:00-19:00" maxLength={200} />
                                    <small className="text-muted">Shown in the Local SEO schema</small>
                                </div>

                                {/* Offices */}
                                <div className="col-md-12 mt-3">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h6 className="fw-bold mb-0">Office Addresses <small className="text-muted fw-normal">(first one = main address for Local SEO)</small></h6>
                                        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("offices", EMPTY_OFFICE)}>+ Add Office</button>
                                    </div>
                                    {gc.offices.map((row, idx) => (
                                        <div key={`office-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
                                            <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("offices", idx, "name")} placeholder="Name (e.g. Corporate Office)" maxLength={100} /></div>
                                            <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("offices", idx, "address")} placeholder="Full address" maxLength={500} /></div>
                                            <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("offices", idx, "map_link")} placeholder="Google Maps link" /></div>
                                            <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("offices", idx)} aria-label="Delete office">✕</button></div>
                                        </div>
                                    ))}
                                </div>

                                {/* Experience centers */}
                                <div className="col-md-12 mt-2">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h6 className="fw-bold mb-0">Experience Center Addresses</h6>
                                        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addGcRow("experience_centers", EMPTY_CENTER)}>+ Add Experience Center</button>
                                    </div>
                                    {gc.experience_centers.map((row, idx) => (
                                        <div key={`center-${idx}`} className="row g-2 align-items-start border rounded p-2 mb-2 mx-0">
                                            <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.name} onChange={setGcRow("experience_centers", idx, "name")} placeholder="City / name" maxLength={100} /></div>
                                            <div className="col-md-5"><textarea className="form-control form-control-sm" rows="1" value={row.address} onChange={setGcRow("experience_centers", idx, "address")} placeholder="Full address" maxLength={500} /></div>
                                            <div className="col-md-3"><input type="url" className={`form-control form-control-sm ${isHttpLink(row.map_link) ? "" : "is-invalid"}`} value={row.map_link} onChange={setGcRow("experience_centers", idx, "map_link")} placeholder="Google Maps link" /></div>
                                            <div className="col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeGcRow("experience_centers", idx)} aria-label="Delete experience center">✕</button></div>
                                            <div className="col-md-3"><input type="text" className="form-control form-control-sm" value={row.phone} onChange={setGcRow("experience_centers", idx, "phone")} placeholder="Phone (optional)" maxLength={30} /></div>
                                            <div className="col-md-5"><input type="text" className="form-control form-control-sm" value={row.opening_hours} onChange={setGcRow("experience_centers", idx, "opening_hours")} placeholder="Opening hours (optional)" maxLength={200} /></div>
                                        </div>
                                    ))}
                                </div>

                                {/* SOCIAL LINKS SECTION */}
                                <div className="col-md-12 mt-4 mb-2"><h5 className="border-bottom pb-2 text-primary">Social Media Links</h5></div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">Facebook URL</label>
                                    <input type="url" className="form-control" name="facebook_url" value={formData.facebook_url || ''} onChange={handleInputChange} placeholder="https://facebook.com/..." />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">Instagram URL</label>
                                    <input type="url" className="form-control" name="instagram_url" value={formData.instagram_url || ''} onChange={handleInputChange} placeholder="https://instagram.com/..." />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">X (Twitter) URL</label>
                                    <input type="url" className="form-control" name="twitter_url" value={formData.twitter_url || ''} onChange={handleInputChange} placeholder="https://x.com/..." />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">LinkedIn URL</label>
                                    <input type="url" className="form-control" name="linkedin_url" value={formData.linkedin_url || ''} onChange={handleInputChange} placeholder="https://linkedin.com/..." />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">Pinterest URL</label>
                                    <input type="url" className="form-control" name="pinterest_url" value={formData.pinterest_url || ''} onChange={handleInputChange} placeholder="https://pinterest.com/..." />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">YouTube URL</label>
                                    <input type="url" className="form-control" name="youtube_url" value={formData.youtube_url || ''} onChange={handleInputChange} placeholder="https://youtube.com/..." />
                                </div>

                                {/* KEY NUMBERS (Task 33) */}
                                <div className="col-md-12 mt-4 mb-0">
                                    <h5 className="border-bottom pb-2 text-primary">Key Numbers</h5>
                                    <small className="text-muted">Leave a box empty to keep the number each page shows today (e.g. the home page counters).</small>
                                </div>
                                {STAT_KEYS.map((key) => (
                                    <div className="col-md-3 col-6" key={key}>
                                        <label className="form-label fw-bold">{STAT_LABELS[key]}</label>
                                        <input type="text" inputMode="numeric" className="form-control" value={gc.stats[key] || ""} onChange={setGcStat(key)} placeholder="e.g. 2671" />
                                    </div>
                                ))}

                                {/* WHERE TO APPLY (Task 33) */}
                                <div className="col-md-12 mt-4 mb-0">
                                    <h5 className="border-bottom pb-2 text-primary">Use These Details On</h5>
                                   <small className="text-muted">Floating Call / WhatsApp buttons, chatbot and SEO schemas always use the details above. Switch these on to replace the values saved in those pages&apos; own CMS screens.</small>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-check form-switch">
                                        <input className="form-check-input" type="checkbox" id="gcSyncFooter" checked={gc.sync.footer} onChange={setGcSync("footer")} />
                                        <label className="form-check-label fw-bold" htmlFor="gcSyncFooter">Footer (contact phones, emails and social icons)</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-check form-switch">
                                        <input className="form-check-input" type="checkbox" id="gcSyncContact" checked={gc.sync.contact_page} onChange={setGcSync("contact_page")} />
                                        <label className="form-check-label fw-bold" htmlFor="gcSyncContact">Contact page (Call, Email, Office cards and Experience Centers)</label>
                                    </div>
                                </div>

                                <div className="col-12 mt-4 pt-3 border-top text-end">
                                    <button type="submit" className="btn btn-primary px-5 fw-bold" disabled={saving}>
                                        {saving ? "Saving..." : "Save Global Settings"}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default GlobalSettings;