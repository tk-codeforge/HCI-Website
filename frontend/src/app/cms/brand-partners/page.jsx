// // "use client";
// // // CMS > Brand Partners (Task 10): manage the material brand logos shown in the logo slider -
// // // add / remove logos, drag to set the order, website URL per brand, and choose the pages it appears on.
// // // Put at: src/app/cms/brand-partners/page.jsx   (same layout pattern as cms/redirects/page.jsx)
// // import React, { useState, useEffect, useCallback, useRef } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess, getDeletePermissionMessage, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// // const MAX_BYTES = 200 * 1024; // CMS image rule: .webp, max 200 KB

// // // pages that already contain <BrandPartnersSlider path="..." />
// // const KNOWN_PAGES = [
// //     { path: "/", label: "Homepage" },
// //     { path: "/about-us", label: "About Us" },
// //     { path: "/how-its-works", label: "How It Works" },
// //     { path: "/estimator-for-home", label: "Estimator" },
// //     { path: "/product", label: "Products" },
// // ];

// // const blankForm = { name: "", website_url: "", logo_alt: "", is_active: true };

// // const normalizePath = (value) => {
// //     let p = String(value || "").trim().split("#")[0].split("?")[0].toLowerCase();
// //     if (!p) return "";
// //     if (!p.startsWith("/")) p = `/${p}`;
// //     p = p.replace(/\/{2,}/g, "/");
// //     if (p.length > 1) p = p.replace(/\/$/, "");
// //     return p;
// // };

// // const checkLogo = (file) => {
// //     if (!file) return "";
// //     if (file.type !== "image/webp") return "Only .webp images are allowed.";
// //     if (file.size > MAX_BYTES) return `Logo must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
// //     return "";
// // };

// // const CmsBrandPartners = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete } = getCmsAccess(user);

// //     const [brands, setBrands] = useState([]);
// //     const [settings, setSettings] = useState({ heading: "", subheading: "", enabled: true, pages: [] });
// //     const [loading, setLoading] = useState(true);
// //     const [form, setForm] = useState({ ...blankForm, is_active: canPublish });
// //     const [logoFile, setLogoFile] = useState(null);
// //     const [saving, setSaving] = useState(false);
// //     const [editId, setEditId] = useState(null);
// //     const [editForm, setEditForm] = useState(blankForm);
// //     const [editFile, setEditFile] = useState(null);
// //     const [customPath, setCustomPath] = useState("");
// //     const [dragId, setDragId] = useState(null);
// //     const addFileRef = useRef(null);

// //     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);

// //     const load = useCallback(async () => {
// //         setLoading(true);
// //         try {
// //             const [list, conf] = await Promise.all([
// //                 api.get("/brand-partners", { headers: headers() }),
// //                 api.get("/brand-partners/settings", { headers: headers() }),
// //             ]);
// //             setBrands(list.data || []);
// //             setSettings({ heading: "", subheading: "", enabled: true, pages: [], ...(conf.data || {}) });
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not load brand partners.");
// //         } finally {
// //             setLoading(false);
// //         }
// //     }, [headers]);
// //     useEffect(() => { load(); }, [load]);

// //     /* ----- brands ----- */
// //     const buildData = (values, file) => {
// //         const data = new FormData();
// //         data.append("name", values.name.trim());
// //         data.append("website_url", values.website_url.trim());
// //         data.append("logo_alt", values.logo_alt.trim());
// //         data.append("is_active", String(canPublish ? values.is_active : false));
// //         if (file) data.append("logo", file);
// //         return data;
// //     };

// //     const addBrand = async (event) => {
// //         event.preventDefault();
// //         if (!form.name.trim()) return toast.error("Enter the brand name.");
// //         if (!logoFile) return toast.error("Choose the brand logo (.webp, max 200 KB).");
// //         const problem = checkLogo(logoFile);
// //         if (problem) return toast.error(problem);
// //         setSaving(true);
// //         try {
// //             if (!canPublish && form.is_active) toast.info(getPublishWorkflowMessage("This logo"));
// //             await api.post("/brand-partners", buildData(form, logoFile), { headers: headers() });
// //             toast.success("Brand added.");
// //             setForm({ ...blankForm, is_active: canPublish });
// //             setLogoFile(null);
// //             if (addFileRef.current) addFileRef.current.value = "";
// //             load();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not add the brand.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const startEdit = (brand) => {
// //         setEditId(brand.id);
// //         setEditFile(null);
// //         setEditForm({ name: brand.name, website_url: brand.website_url || "", logo_alt: brand.logo_alt || "", is_active: brand.is_active });
// //         window.scrollTo({ top: 0, behavior: "smooth" });
// //     };

// //     const saveEdit = async (event) => {
// //         event.preventDefault();
// //         if (!editForm.name.trim()) return toast.error("Enter the brand name.");
// //         const problem = checkLogo(editFile);
// //         if (problem) return toast.error(problem);
// //         setSaving(true);
// //         try {
// //             await api.patch(`/brand-partners/${editId}`, buildData(editForm, editFile), { headers: headers() });
// //             toast.success("Brand updated.");
// //             setEditId(null);
// //             load();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not update the brand.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const toggleActive = async (brand) => {
// //         if (!canPublish) return toast.info(getPublishWorkflowMessage("This logo"));
// //         try {
// //             const data = new FormData();
// //             data.append("is_active", String(!brand.is_active));
// //             await api.patch(`/brand-partners/${brand.id}`, data, { headers: headers() });
// //             setBrands((prev) => prev.map((b) => (b.id === brand.id ? { ...b, is_active: !b.is_active } : b)));
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not change the status.");
// //         }
// //     };

// //     const removeBrand = async (brand) => {
// //         if (!canDelete) return toast.error(getDeletePermissionMessage("brand logos"));
// //         if (!window.confirm(`Remove "${brand.name}"?`)) return;
// //         try {
// //             await api.delete(`/brand-partners/${brand.id}`, { headers: headers() });
// //             toast.success("Brand removed.");
// //             setBrands((prev) => prev.filter((b) => b.id !== brand.id));
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not remove the brand.");
// //         }
// //     };

// //     /* ----- order (drag and drop, or the arrows) ----- */
// //     const saveOrder = async (next) => {
// //         const before = brands;
// //         setBrands(next);
// //         try {
// //             await api.patch("/brand-partners/reorder", { ids: next.map((b) => b.id) }, { headers: headers() });
// //         } catch (error) {
// //             setBrands(before);
// //             toast.error(error.response?.data?.message || "Could not save the order.");
// //         }
// //     };

// //     const move = (index, to) => {
// //         if (to < 0 || to >= brands.length) return;
// //         const next = [...brands];
// //         const [item] = next.splice(index, 1);
// //         next.splice(to, 0, item);
// //         saveOrder(next);
// //     };

// //     const dropOn = (targetId) => {
// //         if (dragId === null || dragId === targetId) return setDragId(null);
// //         const from = brands.findIndex((b) => b.id === dragId);
// //         const to = brands.findIndex((b) => b.id === targetId);
// //         setDragId(null);
// //         if (from < 0 || to < 0) return undefined;
// //         const next = [...brands];
// //         const [item] = next.splice(from, 1);
// //         next.splice(to, 0, item);
// //         return saveOrder(next);
// //     };

// //     /* ----- section settings ----- */
// //     const togglePage = (path) => setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages.filter((p) => p !== path) : [...prev.pages, path] }));

// //     const addCustomPath = () => {
// //         const path = normalizePath(customPath);
// //         if (!path) return;
// //         if (!/^\/[a-z0-9\-_/.]*$/.test(path)) return toast.error("Use only letters, numbers, - _ . and /");
// //         setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages : [...prev.pages, path] }));
// //         setCustomPath("");
// //     };

// //     const saveSettings = async () => {
// //         setSaving(true);
// //         try {
// //             if (!canPublish && settings.enabled) toast.info(getPublishWorkflowMessage("This section"));
// //             const res = await api.put("/brand-partners/settings", settings, { headers: headers() });
// //             setSettings(res.data);
// //             toast.success("Section settings saved.");
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not save the settings.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const customPages = settings.pages.filter((p) => !KNOWN_PAGES.some((k) => k.path === p));

// //     return (
// //         <AuthMainLayout>
// //             <div className="container-fluid my-5 px-4">
// //                 <div className="card shadow-sm border-0">
// //                     <div className="card-body p-4">
// //                         <div className="mb-4">
// //                             <h1 className="h3 mb-1 text-gray-800">Brand Partners</h1>
// //                             <p className="text-muted small mb-0">Logos of the material brands we work with, shown as a slider. Click a logo on the website to open that brand&apos;s site in a new tab.</p>
// //                         </div>
// //                         {!canPublish && <div className="alert alert-info">Editors can stage logos here. Switching a logo or the section on needs publish access from an admin.</div>}

// //                         {/* 1. section settings */}
// //                         <div className="border rounded p-3 mb-4">
// //                             <h2 className="h6 fw-bold mb-3">Section settings</h2>
// //                             <div className="row">
// //                                 <div className="col-md-5 mb-3">
// //                                     <label className="form-label small fw-semibold">Heading</label>
// //                                     <input className="form-control" maxLength={150} value={settings.heading} onChange={(e) => setSettings({ ...settings, heading: e.target.value })} />
// //                                 </div>
// //                                 <div className="col-md-5 mb-3">
// //                                     <label className="form-label small fw-semibold">Sub heading (optional)</label>
// //                                     <input className="form-control" maxLength={255} value={settings.subheading} onChange={(e) => setSettings({ ...settings, subheading: e.target.value })} />
// //                                 </div>
// //                                 <div className="col-md-2 mb-3">
// //                                     <label className="form-label small fw-semibold d-block">Show section</label>
// //                                     <div className="form-check form-switch mt-2">
// //                                         <input className="form-check-input" type="checkbox" checked={settings.enabled} onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })} />
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                             <label className="form-label small fw-semibold">Show on these pages</label>
// //                             <div className="d-flex flex-wrap gap-3 mb-2">
// //                                 {KNOWN_PAGES.map((page) => (
// //                                     <label className="form-check" key={page.path}>
// //                                         <input className="form-check-input" type="checkbox" checked={settings.pages.includes(page.path)} onChange={() => togglePage(page.path)} />
// //                                         <span className="form-check-label ms-1">{page.label} <span className="text-muted small">({page.path})</span></span>
// //                                     </label>
// //                                 ))}
// //                             </div>
// //                             {customPages.length > 0 && (
// //                                 <div className="d-flex flex-wrap gap-2 mb-2">
// //                                     {customPages.map((path) => (
// //                                         <span className="badge bg-light text-dark border" key={path}>{path} <button type="button" className="btn-close btn-close-sm ms-1" style={{ fontSize: 8 }} aria-label={`Remove ${path}`} onClick={() => togglePage(path)} /></span>
// //                                     ))}
// //                                 </div>
// //                             )}
// //                             <div className="input-group mb-1" style={{ maxWidth: 420 }}>
// //                                 <input className="form-control" placeholder="Another page path, e.g. /services" value={customPath} onChange={(e) => setCustomPath(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomPath(); } }} />
// //                                 <button type="button" className="btn btn-outline-secondary" onClick={addCustomPath}>Add</button>
// //                             </div>
// //                             <div className="form-text mb-3">A page only shows the slider if its code includes the brand slider (the pages listed above already do). Ask the developer to add it to any other page, then add its path here.</div>
// //                             <button type="button" className="btn btn-primary" disabled={saving} onClick={saveSettings}>Save section settings</button>
// //                         </div>

// //                         {/* 2. add / edit a brand */}
// //                         <form className="border rounded p-3 mb-4" onSubmit={editId ? saveEdit : addBrand}>
// //                             <h2 className="h6 fw-bold mb-3">{editId ? "Edit brand" : "Add a brand"}</h2>
// //                             {(() => {
// //                                 const values = editId ? editForm : form;
// //                                 const setValues = editId ? setEditForm : setForm;
// //                                 return (
// //                                     <div className="row">
// //                                         <div className="col-md-3 mb-3">
// //                                             <label className="form-label small fw-semibold">Brand name *</label>
// //                                             <input className="form-control" maxLength={120} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />
// //                                         </div>
// //                                         <div className="col-md-3 mb-3">
// //                                             <label className="form-label small fw-semibold">Website URL</label>
// //                                             <input className="form-control" placeholder="https://www.brand.com" value={values.website_url} onChange={(e) => setValues({ ...values, website_url: e.target.value })} />
// //                                         </div>
// //                                         <div className="col-md-3 mb-3">
// //                                             <label className="form-label small fw-semibold">Logo {editId ? "(leave empty to keep)" : "*"} - .webp, max 200 KB</label>
// //                                             <input
// //                                                 key={editId || "new"}
// //                                                 ref={editId ? undefined : addFileRef}
// //                                                 className="form-control" type="file" accept="image/webp"
// //                                                 onChange={(e) => {
// //                                                     const file = e.target.files?.[0] || null;
// //                                                     const problem = checkLogo(file);
// //                                                     if (problem) { toast.error(problem); e.target.value = ""; return; }
// //                                                     (editId ? setEditFile : setLogoFile)(file);
// //                                                 }}
// //                                             />
// //                                         </div>
// //                                         <div className="col-md-3 mb-3">
// //                                             <label className="form-label small fw-semibold">Logo alt text</label>
// //                                             <input className="form-control" maxLength={255} placeholder="Defaults to the brand name" value={values.logo_alt} onChange={(e) => setValues({ ...values, logo_alt: e.target.value })} />
// //                                         </div>
// //                                         <div className="col-12 d-flex align-items-center gap-3">
// //                                             <label className="form-check mb-0">
// //                                                 <input className="form-check-input" type="checkbox" disabled={!canPublish} checked={canPublish ? values.is_active : false} onChange={(e) => setValues({ ...values, is_active: e.target.checked })} />
// //                                                 <span className="form-check-label ms-1">Active (visible on the website)</span>
// //                                             </label>
// //                                             <button type="submit" className="btn btn-primary ms-auto" disabled={saving}>{saving ? "Saving…" : editId ? "Save changes" : "Add brand"}</button>
// //                                             {editId && <button type="button" className="btn btn-outline-secondary" onClick={() => setEditId(null)}>Cancel</button>}
// //                                         </div>
// //                                     </div>
// //                                 );
// //                             })()}
// //                         </form>

// //                         {/* 3. list with drag and drop order */}
// //                         <h2 className="h6 fw-bold mb-2">Logos <span className="text-muted fw-normal small">- drag a row (or use the arrows) to set the order; the first one shows first</span></h2>
// //                         {loading ? (
// //                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status" /></div>
// //                         ) : (
// //                             <div className="table-responsive">
// //                                 <table className="table table-hover align-middle border">
// //                                     <thead className="table-light"><tr><th style={{ width: 90 }}>Order</th><th style={{ width: 130 }}>Logo</th><th>Brand</th><th>Website</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
// //                                     <tbody>
// //                                         {brands.length ? brands.map((brand, index) => (
// //                                             <tr
// //                                                 key={brand.id}
// //                                                 draggable
// //                                                 onDragStart={() => setDragId(brand.id)}
// //                                                 onDragOver={(e) => e.preventDefault()}
// //                                                 onDrop={() => dropOn(brand.id)}
// //                                                 onDragEnd={() => setDragId(null)}
// //                                                 style={{ opacity: dragId === brand.id ? 0.4 : 1, cursor: "grab" }}
// //                                             >
// //                                                 <td>
// //                                                     <span className="text-muted me-2" aria-hidden="true">⠿</span>
// //                                                     <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label="Move up">↑</button>
// //                                                     <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === brands.length - 1} onClick={() => move(index, index + 1)} aria-label="Move down">↓</button>
// //                                                 </td>
// //                                                 <td>{brand.logo_url && <img src={brand.logo_url} alt={brand.logo_alt || brand.name} style={{ maxWidth: 110, maxHeight: 48, objectFit: "contain" }} />}</td>
// //                                                 <td className="fw-semibold">{brand.name}</td>
// //                                                 <td>{brand.website_url ? <a href={brand.website_url} target="_blank" rel="noopener noreferrer">{brand.website_url.replace(/^https?:\/\//, "").slice(0, 40)}</a> : <span className="text-muted">No link</span>}</td>
// //                                                 <td>
// //                                                     <div className="form-check form-switch">
// //                                                         <input className="form-check-input" type="checkbox" checked={brand.is_active} onChange={() => toggleActive(brand)} aria-label={`${brand.name} active`} />
// //                                                     </div>
// //                                                 </td>
// //                                                 <td className="text-end">
// //                                                     <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(brand)}>Edit</button>
// //                                                     <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeBrand(brand)}>Remove</button>
// //                                                 </td>
// //                                             </tr>
// //                                         )) : (
// //                                             <tr><td colSpan={6} className="text-center text-muted py-4">No brands yet. Add the first logo above.</td></tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             </div>
// //                         )}
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsBrandPartners;




// "use client";
// // CMS > Brand Partners (Task 10): manage the material brand logos shown in the logo slider -
// // add / remove logos, drag to set the order, website URL per brand, and choose the pages it appears on.
// // Put at: src/app/cms/brand-partners/page.jsx   (same layout pattern as cms/redirects/page.jsx)
// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess, getDeletePermissionMessage, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// const MAX_BYTES = 1024 * 1024; // CMS image rule: max 1 MB, the server converts to WebP under 200 KB

// // pages that already contain <BrandPartnersSlider path="..." />
// const KNOWN_PAGES = [
//     { path: "/", label: "Homepage" },
//     { path: "/about-us", label: "About Us" },
//     { path: "/how-its-works", label: "How It Works" },
//     { path: "/estimator-for-home", label: "Estimator" },
//     { path: "/product", label: "Products" },
// ];

// const blankForm = { name: "", website_url: "", logo_alt: "", is_active: true };

// const normalizePath = (value) => {
//     let p = String(value || "").trim().split("#")[0].split("?")[0].toLowerCase();
//     if (!p) return "";
//     if (!p.startsWith("/")) p = `/${p}`;
//     p = p.replace(/\/{2,}/g, "/");
//     if (p.length > 1) p = p.replace(/\/$/, "");
//     return p;
// };

// const checkLogo = (file) => {
//     if (!file) return "";
//     if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) return "Only JPG, PNG, WebP or AVIF images are allowed.";
//     if (file.size > MAX_BYTES) return `Logo must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
//     return "";
// };

// const CmsBrandPartners = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     const [brands, setBrands] = useState([]);
//     const [settings, setSettings] = useState({ heading: "", subheading: "", enabled: true, pages: [] });
//     const [loading, setLoading] = useState(true);
//     const [form, setForm] = useState({ ...blankForm, is_active: canPublish });
//     const [logoFile, setLogoFile] = useState(null);
//     const [saving, setSaving] = useState(false);
//     const [editId, setEditId] = useState(null);
//     const [editForm, setEditForm] = useState(blankForm);
//     const [editFile, setEditFile] = useState(null);
//     const [customPath, setCustomPath] = useState("");
//     const [dragId, setDragId] = useState(null);
//     const addFileRef = useRef(null);

//     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);

//     const load = useCallback(async () => {
//         setLoading(true);
//         try {
//             const [list, conf] = await Promise.all([
//                 api.get("/brand-partners", { headers: headers() }),
//                 api.get("/brand-partners/settings", { headers: headers() }),
//             ]);
//             setBrands(list.data || []);
//             setSettings({ heading: "", subheading: "", enabled: true, pages: [], ...(conf.data || {}) });
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not load brand partners.");
//         } finally {
//             setLoading(false);
//         }
//     }, [headers]);
//     useEffect(() => { load(); }, [load]);

//     /* ----- brands ----- */
//     const buildData = (values, file) => {
//         const data = new FormData();
//         data.append("name", values.name.trim());
//         data.append("website_url", values.website_url.trim());
//         data.append("logo_alt", values.logo_alt.trim());
//         data.append("is_active", String(canPublish ? values.is_active : false));
//         if (file) data.append("logo", file);
//         return data;
//     };

//     const addBrand = async (event) => {
//         event.preventDefault();
//         if (!form.name.trim()) return toast.error("Enter the brand name.");
//         if (!logoFile) return toast.error("Choose the brand logo (JPG, PNG or WebP, max 1 MB).");
//         const problem = checkLogo(logoFile);
//         if (problem) return toast.error(problem);
//         setSaving(true);
//         try {
//             if (!canPublish && form.is_active) toast.info(getPublishWorkflowMessage("This logo"));
//             await api.post("/brand-partners", buildData(form, logoFile), { headers: headers() });
//             toast.success("Brand added.");
//             setForm({ ...blankForm, is_active: canPublish });
//             setLogoFile(null);
//             if (addFileRef.current) addFileRef.current.value = "";
//             load();
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not add the brand.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const startEdit = (brand) => {
//         setEditId(brand.id);
//         setEditFile(null);
//         setEditForm({ name: brand.name, website_url: brand.website_url || "", logo_alt: brand.logo_alt || "", is_active: brand.is_active });
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const saveEdit = async (event) => {
//         event.preventDefault();
//         if (!editForm.name.trim()) return toast.error("Enter the brand name.");
//         const problem = checkLogo(editFile);
//         if (problem) return toast.error(problem);
//         setSaving(true);
//         try {
//             await api.patch(`/brand-partners/${editId}`, buildData(editForm, editFile), { headers: headers() });
//             toast.success("Brand updated.");
//             setEditId(null);
//             load();
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not update the brand.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const toggleActive = async (brand) => {
//         if (!canPublish) return toast.info(getPublishWorkflowMessage("This logo"));
//         try {
//             const data = new FormData();
//             data.append("is_active", String(!brand.is_active));
//             await api.patch(`/brand-partners/${brand.id}`, data, { headers: headers() });
//             setBrands((prev) => prev.map((b) => (b.id === brand.id ? { ...b, is_active: !b.is_active } : b)));
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not change the status.");
//         }
//     };

//     const removeBrand = async (brand) => {
//         if (!canDelete) return toast.error(getDeletePermissionMessage("brand logos"));
//         if (!window.confirm(`Remove "${brand.name}"?`)) return;
//         try {
//             await api.delete(`/brand-partners/${brand.id}`, { headers: headers() });
//             toast.success("Brand removed.");
//             setBrands((prev) => prev.filter((b) => b.id !== brand.id));
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not remove the brand.");
//         }
//     };

//     /* ----- order (drag and drop, or the arrows) ----- */
//     const saveOrder = async (next) => {
//         const before = brands;
//         setBrands(next);
//         try {
//             await api.patch("/brand-partners/reorder", { ids: next.map((b) => b.id) }, { headers: headers() });
//         } catch (error) {
//             setBrands(before);
//             toast.error(error.response?.data?.message || "Could not save the order.");
//         }
//     };

//     const move = (index, to) => {
//         if (to < 0 || to >= brands.length) return;
//         const next = [...brands];
//         const [item] = next.splice(index, 1);
//         next.splice(to, 0, item);
//         saveOrder(next);
//     };

//     const dropOn = (targetId) => {
//         if (dragId === null || dragId === targetId) return setDragId(null);
//         const from = brands.findIndex((b) => b.id === dragId);
//         const to = brands.findIndex((b) => b.id === targetId);
//         setDragId(null);
//         if (from < 0 || to < 0) return undefined;
//         const next = [...brands];
//         const [item] = next.splice(from, 1);
//         next.splice(to, 0, item);
//         return saveOrder(next);
//     };

//     /* ----- section settings ----- */
//     const togglePage = (path) => setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages.filter((p) => p !== path) : [...prev.pages, path] }));

//     const addCustomPath = () => {
//         const path = normalizePath(customPath);
//         if (!path) return;
//         if (!/^\/[a-z0-9\-_/.]*$/.test(path)) return toast.error("Use only letters, numbers, - _ . and /");
//         setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages : [...prev.pages, path] }));
//         setCustomPath("");
//     };

//     const saveSettings = async () => {
//         setSaving(true);
//         try {
//             if (!canPublish && settings.enabled) toast.info(getPublishWorkflowMessage("This section"));
//             const res = await api.put("/brand-partners/settings", settings, { headers: headers() });
//             setSettings(res.data);
//             toast.success("Section settings saved.");
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not save the settings.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const customPages = settings.pages.filter((p) => !KNOWN_PAGES.some((k) => k.path === p));

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5 px-4">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-body p-4">
//                         <div className="mb-4">
//                             <h1 className="h3 mb-1 text-gray-800">Brand Partners</h1>
//                             <p className="text-muted small mb-0">Logos of the material brands we work with, shown as a slider. Click a logo on the website to open that brand&apos;s site in a new tab.</p>
//                         </div>
//                         {!canPublish && <div className="alert alert-info">Editors can stage logos here. Switching a logo or the section on needs publish access from an admin.</div>}

//                         {/* 1. section settings */}
//                         <div className="border rounded p-3 mb-4">
//                             <h2 className="h6 fw-bold mb-3">Section settings</h2>
//                             <div className="row">
//                                 <div className="col-md-5 mb-3">
//                                     <label className="form-label small fw-semibold">Heading</label>
//                                     <input className="form-control" maxLength={150} value={settings.heading} onChange={(e) => setSettings({ ...settings, heading: e.target.value })} />
//                                 </div>
//                                 <div className="col-md-5 mb-3">
//                                     <label className="form-label small fw-semibold">Sub heading (optional)</label>
//                                     <input className="form-control" maxLength={255} value={settings.subheading} onChange={(e) => setSettings({ ...settings, subheading: e.target.value })} />
//                                 </div>
//                                 <div className="col-md-2 mb-3">
//                                     <label className="form-label small fw-semibold d-block">Show section</label>
//                                     <div className="form-check form-switch mt-2">
//                                         <input className="form-check-input" type="checkbox" checked={settings.enabled} onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })} />
//                                     </div>
//                                 </div>
//                             </div>
//                             <label className="form-label small fw-semibold">Show on these pages</label>
//                             <div className="d-flex flex-wrap gap-3 mb-2">
//                                 {KNOWN_PAGES.map((page) => (
//                                     <label className="form-check" key={page.path}>
//                                         <input className="form-check-input" type="checkbox" checked={settings.pages.includes(page.path)} onChange={() => togglePage(page.path)} />
//                                         <span className="form-check-label ms-1">{page.label} <span className="text-muted small">({page.path})</span></span>
//                                     </label>
//                                 ))}
//                             </div>
//                             {customPages.length > 0 && (
//                                 <div className="d-flex flex-wrap gap-2 mb-2">
//                                     {customPages.map((path) => (
//                                         <span className="badge bg-light text-dark border" key={path}>{path} <button type="button" className="btn-close btn-close-sm ms-1" style={{ fontSize: 8 }} aria-label={`Remove ${path}`} onClick={() => togglePage(path)} /></span>
//                                     ))}
//                                 </div>
//                             )}
//                             <div className="input-group mb-1" style={{ maxWidth: 420 }}>
//                                 <input className="form-control" placeholder="Another page path, e.g. /services" value={customPath} onChange={(e) => setCustomPath(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomPath(); } }} />
//                                 <button type="button" className="btn btn-outline-secondary" onClick={addCustomPath}>Add</button>
//                             </div>
//                             <div className="form-text mb-3">A page only shows the slider if its code includes the brand slider (the pages listed above already do). Ask the developer to add it to any other page, then add its path here.</div>
//                             <button type="button" className="btn btn-primary" disabled={saving} onClick={saveSettings}>Save section settings</button>
//                         </div>

//                         {/* 2. add / edit a brand */}
//                         <form className="border rounded p-3 mb-4" onSubmit={editId ? saveEdit : addBrand}>
//                             <h2 className="h6 fw-bold mb-3">{editId ? "Edit brand" : "Add a brand"}</h2>
//                             {(() => {
//                                 const values = editId ? editForm : form;
//                                 const setValues = editId ? setEditForm : setForm;
//                                 return (
//                                     <div className="row">
//                                         <div className="col-md-3 mb-3">
//                                             <label className="form-label small fw-semibold">Brand name *</label>
//                                             <input className="form-control" maxLength={120} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />
//                                         </div>
//                                         <div className="col-md-3 mb-3">
//                                             <label className="form-label small fw-semibold">Website URL</label>
//                                             <input className="form-control" placeholder="https://www.brand.com" value={values.website_url} onChange={(e) => setValues({ ...values, website_url: e.target.value })} />
//                                         </div>
//                                         <div className="col-md-3 mb-3">
//                                             <label className="form-label small fw-semibold">Logo {editId ? "(leave empty to keep)" : "*"} - JPG, PNG or WebP, max 1 MB</label>
//                                             <input
//                                                 key={editId || "new"}
//                                                 ref={editId ? undefined : addFileRef}
//                                                 className="form-control" type="file" accept="image/jpeg,image/png,image/webp,image/avif"
//                                                 onChange={(e) => {
//                                                     const file = e.target.files?.[0] || null;
//                                                     const problem = checkLogo(file);
//                                                     if (problem) { toast.error(problem); e.target.value = ""; return; }
//                                                     (editId ? setEditFile : setLogoFile)(file);
//                                                 }}
//                                             />
//                                         </div>
//                                         <div className="col-md-3 mb-3">
//                                             <label className="form-label small fw-semibold">Logo alt text</label>
//                                             <input className="form-control" maxLength={255} placeholder="Defaults to the brand name" value={values.logo_alt} onChange={(e) => setValues({ ...values, logo_alt: e.target.value })} />
//                                         </div>
//                                         <div className="col-12 d-flex align-items-center gap-3">
//                                             <label className="form-check mb-0">
//                                                 <input className="form-check-input" type="checkbox" disabled={!canPublish} checked={canPublish ? values.is_active : false} onChange={(e) => setValues({ ...values, is_active: e.target.checked })} />
//                                                 <span className="form-check-label ms-1">Active (visible on the website)</span>
//                                             </label>
//                                             <button type="submit" className="btn btn-primary ms-auto" disabled={saving}>{saving ? "Saving…" : editId ? "Save changes" : "Add brand"}</button>
//                                             {editId && <button type="button" className="btn btn-outline-secondary" onClick={() => setEditId(null)}>Cancel</button>}
//                                         </div>
//                                     </div>
//                                 );
//                             })()}
//                         </form>

//                         {/* 3. list with drag and drop order */}
//                         <h2 className="h6 fw-bold mb-2">Logos <span className="text-muted fw-normal small">- drag a row (or use the arrows) to set the order; the first one shows first</span></h2>
//                         {loading ? (
//                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status" /></div>
//                         ) : (
//                             <div className="table-responsive">
//                                 <table className="table table-hover align-middle border">
//                                     <thead className="table-light"><tr><th style={{ width: 90 }}>Order</th><th style={{ width: 130 }}>Logo</th><th>Brand</th><th>Website</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
//                                     <tbody>
//                                         {brands.length ? brands.map((brand, index) => (
//                                             <tr
//                                                 key={brand.id}
//                                                 draggable
//                                                 onDragStart={() => setDragId(brand.id)}
//                                                 onDragOver={(e) => e.preventDefault()}
//                                                 onDrop={() => dropOn(brand.id)}
//                                                 onDragEnd={() => setDragId(null)}
//                                                 style={{ opacity: dragId === brand.id ? 0.4 : 1, cursor: "grab" }}
//                                             >
//                                                 <td>
//                                                     <span className="text-muted me-2" aria-hidden="true">⠿</span>
//                                                     <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label="Move up">↑</button>
//                                                     <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === brands.length - 1} onClick={() => move(index, index + 1)} aria-label="Move down">↓</button>
//                                                 </td>
//                                                 <td>{brand.logo_url && <img src={brand.logo_url} alt={brand.logo_alt || brand.name} style={{ maxWidth: 110, maxHeight: 48, objectFit: "contain" }} />}</td>
//                                                 <td className="fw-semibold">{brand.name}</td>
//                                                 <td>{brand.website_url ? <a href={brand.website_url} target="_blank" rel="noopener noreferrer">{brand.website_url.replace(/^https?:\/\//, "").slice(0, 40)}</a> : <span className="text-muted">No link</span>}</td>
//                                                 <td>
//                                                     <div className="form-check form-switch">
//                                                         <input className="form-check-input" type="checkbox" checked={brand.is_active} onChange={() => toggleActive(brand)} aria-label={`${brand.name} active`} />
//                                                     </div>
//                                                 </td>
//                                                 <td className="text-end">
//                                                     <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(brand)}>Edit</button>
//                                                     <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeBrand(brand)}>Remove</button>
//                                                 </td>
//                                             </tr>
//                                         )) : (
//                                             <tr><td colSpan={6} className="text-center text-muted py-4">No brands yet. Add the first logo above.</td></tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsBrandPartners;




"use client";
// CMS > Brand Partners (Task 10): manage the material brand logos shown in the logo slider -
// add / remove logos, drag to set the order, website URL per brand, and choose the pages it appears on.
// Put at: src/app/cms/brand-partners/page.jsx   (same layout pattern as cms/redirects/page.jsx)
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";
import { hasFaqContent as hasContent, toEditorHtml } from "@/utils/faqHtml";
import { getCmsAccess, getDeletePermissionMessage, getPublishWorkflowMessage } from "@/utils/cmsAccess";

const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// Old plain heading -> starting HTML for the editor (only until it is first saved from the editor)
const asHtml = (tag, text) => (text ? toEditorHtml(text).replace(/^<p>/, `<${tag}>`).replace(/<\/p>$/, `</${tag}>`) : "");

const MAX_BYTES = 1024 * 1024; // CMS image rule: max 1 MB, the server converts to WebP under 200 KB

// pages that already contain <BrandPartnersSlider path="..." />
const KNOWN_PAGES = [
    { path: "/", label: "Homepage" },
    { path: "/about-us", label: "About Us" },
    { path: "/how-its-works", label: "How It Works" },
    { path: "/estimator-for-home", label: "Estimator" },
    { path: "/product", label: "Products" },
];

const blankForm = { name: "", website_url: "", logo_alt: "", is_active: true };

const normalizePath = (value) => {
    let p = String(value || "").trim().split("#")[0].split("?")[0].toLowerCase();
    if (!p) return "";
    if (!p.startsWith("/")) p = `/${p}`;
    p = p.replace(/\/{2,}/g, "/");
    if (p.length > 1) p = p.replace(/\/$/, "");
    return p;
};

const checkLogo = (file) => {
    if (!file) return "";
    if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) return "Only JPG, PNG, WebP or AVIF images are allowed.";
    if (file.size > MAX_BYTES) return `Logo must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`;
    return "";
};

const CmsBrandPartners = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish, canDelete } = getCmsAccess(user);

    const [brands, setBrands] = useState([]);
    const [settings, setSettings] = useState({ heading: "", subheading: "", enabled: true, pages: [] });
    const [loading, setLoading] = useState(true);
    const [settingsLoaded, setSettingsLoaded] = useState(false);
    const [form, setForm] = useState({ ...blankForm, is_active: canPublish });
    const [logoFile, setLogoFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const [editId, setEditId] = useState(null);
    const [editForm, setEditForm] = useState(blankForm);
    const [editFile, setEditFile] = useState(null);
    const [customPath, setCustomPath] = useState("");
    const [dragId, setDragId] = useState(null);
    const addFileRef = useRef(null);

    const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [list, conf] = await Promise.all([
                api.get("/brand-partners", { headers: headers() }),
                api.get("/brand-partners/settings", { headers: headers() }),
            ]);
            setBrands(list.data || []);
            const saved = { heading: "", subheading: "", enabled: true, pages: [], ...(conf.data || {}) };
            // One editor holds heading + sub heading: join them; subheading_html stays "" from now on
            saved.heading_html = (saved.heading_html ?? asHtml("h2", saved.heading)) + (saved.subheading_html ?? asHtml("p", saved.subheading));
            saved.subheading_html = "";
            setSettings(saved);
            setSettingsLoaded(true);
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not load brand partners.");
        } finally {
            setLoading(false);
        }
    }, [headers]);
    useEffect(() => { load(); }, [load]);

    /* ----- brands ----- */
    const buildData = (values, file) => {
        const data = new FormData();
        data.append("name", values.name.trim());
        data.append("website_url", values.website_url.trim());
        data.append("logo_alt", values.logo_alt.trim());
        data.append("is_active", String(canPublish ? values.is_active : false));
        if (file) data.append("logo", file);
        return data;
    };

    const addBrand = async (event) => {
        event.preventDefault();
        if (!form.name.trim()) return toast.error("Enter the brand name.");
        if (!logoFile) return toast.error("Choose the brand logo (JPG, PNG or WebP, max 1 MB).");
        const problem = checkLogo(logoFile);
        if (problem) return toast.error(problem);
        setSaving(true);
        try {
            if (!canPublish && form.is_active) toast.info(getPublishWorkflowMessage("This logo"));
            await api.post("/brand-partners", buildData(form, logoFile), { headers: headers() });
            toast.success("Brand added.");
            setForm({ ...blankForm, is_active: canPublish });
            setLogoFile(null);
            if (addFileRef.current) addFileRef.current.value = "";
            load();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not add the brand.");
        } finally {
            setSaving(false);
        }
    };

    const startEdit = (brand) => {
        setEditId(brand.id);
        setEditFile(null);
        setEditForm({ name: brand.name, website_url: brand.website_url || "", logo_alt: brand.logo_alt || "", is_active: brand.is_active });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const saveEdit = async (event) => {
        event.preventDefault();
        if (!editForm.name.trim()) return toast.error("Enter the brand name.");
        const problem = checkLogo(editFile);
        if (problem) return toast.error(problem);
        setSaving(true);
        try {
            await api.patch(`/brand-partners/${editId}`, buildData(editForm, editFile), { headers: headers() });
            toast.success("Brand updated.");
            setEditId(null);
            load();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not update the brand.");
        } finally {
            setSaving(false);
        }
    };

    const toggleActive = async (brand) => {
        if (!canPublish) return toast.info(getPublishWorkflowMessage("This logo"));
        try {
            const data = new FormData();
            data.append("is_active", String(!brand.is_active));
            await api.patch(`/brand-partners/${brand.id}`, data, { headers: headers() });
            setBrands((prev) => prev.map((b) => (b.id === brand.id ? { ...b, is_active: !b.is_active } : b)));
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not change the status.");
        }
    };

    const removeBrand = async (brand) => {
        if (!canDelete) return toast.error(getDeletePermissionMessage("brand logos"));
        if (!window.confirm(`Remove "${brand.name}"?`)) return;
        try {
            await api.delete(`/brand-partners/${brand.id}`, { headers: headers() });
            toast.success("Brand removed.");
            setBrands((prev) => prev.filter((b) => b.id !== brand.id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not remove the brand.");
        }
    };

    /* ----- order (drag and drop, or the arrows) ----- */
    const saveOrder = async (next) => {
        const before = brands;
        setBrands(next);
        try {
            await api.patch("/brand-partners/reorder", { ids: next.map((b) => b.id) }, { headers: headers() });
        } catch (error) {
            setBrands(before);
            toast.error(error.response?.data?.message || "Could not save the order.");
        }
    };

    const move = (index, to) => {
        if (to < 0 || to >= brands.length) return;
        const next = [...brands];
        const [item] = next.splice(index, 1);
        next.splice(to, 0, item);
        saveOrder(next);
    };

    const dropOn = (targetId) => {
        if (dragId === null || dragId === targetId) return setDragId(null);
        const from = brands.findIndex((b) => b.id === dragId);
        const to = brands.findIndex((b) => b.id === targetId);
        setDragId(null);
        if (from < 0 || to < 0) return undefined;
        const next = [...brands];
        const [item] = next.splice(from, 1);
        next.splice(to, 0, item);
        return saveOrder(next);
    };

    /* ----- section settings ----- */
    const togglePage = (path) => setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages.filter((p) => p !== path) : [...prev.pages, path] }));

    const addCustomPath = () => {
        const path = normalizePath(customPath);
        if (!path) return;
        if (!/^\/[a-z0-9\-_/.]*$/.test(path)) return toast.error("Use only letters, numbers, - _ . and /");
        setSettings((prev) => ({ ...prev, pages: prev.pages.includes(path) ? prev.pages : [...prev.pages, path] }));
        setCustomPath("");
    };

    const saveSettings = async () => {
        setSaving(true);
        try {
            if (!canPublish && settings.enabled) toast.info(getPublishWorkflowMessage("This section"));
            // an emptied editor still returns wrapper tags: store "" so nothing is shown on the website
            const clean = (html) => (hasContent(html) ? html : "");
            const payload = { ...settings, heading_html: clean(settings.heading_html), subheading_html: "" };
            const res = await api.put("/brand-partners/settings", payload, { headers: headers() });
            setSettings(res.data);
            toast.success("Section settings saved.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not save the settings.");
        } finally {
            setSaving(false);
        }
    };

    const customPages = settings.pages.filter((p) => !KNOWN_PAGES.some((k) => k.path === p));

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5 px-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="mb-4">
                            <h1 className="h3 mb-1 text-gray-800">Brand Partners</h1>
                            <p className="text-muted small mb-0">Logos of the material brands we work with, shown as a slider. Click a logo on the website to open that brand&apos;s site in a new tab.</p>
                        </div>
                        {!canPublish && <div className="alert alert-info">Editors can stage logos here. Switching a logo or the section on needs publish access from an admin.</div>}

                        {/* 1. section settings */}
                        <div className="border rounded p-3 mb-4">
                            <h2 className="h6 fw-bold mb-3">Section settings</h2>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label className="form-label small fw-semibold">Heading &amp; sub heading</label>
                                    {settingsLoaded ? (
                                        <GrapesEditorComponent
                                            pageData={settings.heading_html || ""}
                                            setPageData={(html) => setSettings((current) => ({ ...current, heading_html: html }))}
                                        />
                                    ) : <div className="text-muted small">Loading editor…</div>}
                                </div>
                                <div className="col-md-2 mb-3">
                                    <label className="form-label small fw-semibold d-block">Show section</label>
                                    <div className="form-check form-switch mt-2">
                                        <input className="form-check-input" type="checkbox" checked={settings.enabled} onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })} />
                                    </div>
                                </div>
                            </div>
                            <label className="form-label small fw-semibold">Show on these pages</label>
                            <div className="d-flex flex-wrap gap-3 mb-2">
                                {KNOWN_PAGES.map((page) => (
                                    <label className="form-check" key={page.path}>
                                        <input className="form-check-input" type="checkbox" checked={settings.pages.includes(page.path)} onChange={() => togglePage(page.path)} />
                                        <span className="form-check-label ms-1">{page.label} <span className="text-muted small">({page.path})</span></span>
                                    </label>
                                ))}
                            </div>
                            {customPages.length > 0 && (
                                <div className="d-flex flex-wrap gap-2 mb-2">
                                    {customPages.map((path) => (
                                        <span className="badge bg-light text-dark border" key={path}>{path} <button type="button" className="btn-close btn-close-sm ms-1" style={{ fontSize: 8 }} aria-label={`Remove ${path}`} onClick={() => togglePage(path)} /></span>
                                    ))}
                                </div>
                            )}
                            <div className="input-group mb-1" style={{ maxWidth: 420 }}>
                                <input className="form-control" placeholder="Another page path, e.g. /services" value={customPath} onChange={(e) => setCustomPath(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomPath(); } }} />
                                <button type="button" className="btn btn-outline-secondary" onClick={addCustomPath}>Add</button>
                            </div>
                            <div className="form-text mb-3">A page only shows the slider if its code includes the brand slider (the pages listed above already do). Ask the developer to add it to any other page, then add its path here.</div>
                            <button type="button" className="btn btn-primary" disabled={saving} onClick={saveSettings}>Save section settings</button>
                        </div>

                        {/* 2. add / edit a brand */}
                        <form className="border rounded p-3 mb-4" onSubmit={editId ? saveEdit : addBrand}>
                            <h2 className="h6 fw-bold mb-3">{editId ? "Edit brand" : "Add a brand"}</h2>
                            {(() => {
                                const values = editId ? editForm : form;
                                const setValues = editId ? setEditForm : setForm;
                                return (
                                    <div className="row">
                                        <div className="col-md-3 mb-3">
                                            <label className="form-label small fw-semibold">Brand name *</label>
                                            <input className="form-control" maxLength={120} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />
                                        </div>
                                        <div className="col-md-3 mb-3">
                                            <label className="form-label small fw-semibold">Website URL</label>
                                            <input className="form-control" placeholder="https://www.brand.com" value={values.website_url} onChange={(e) => setValues({ ...values, website_url: e.target.value })} />
                                        </div>
                                        <div className="col-md-3 mb-3">
                                            <label className="form-label small fw-semibold">Logo {editId ? "(leave empty to keep)" : "*"} - JPG, PNG or WebP, max 1 MB</label>
                                            <input
                                                key={editId || "new"}
                                                ref={editId ? undefined : addFileRef}
                                                className="form-control" type="file" accept="image/jpeg,image/png,image/webp,image/avif"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0] || null;
                                                    const problem = checkLogo(file);
                                                    if (problem) { toast.error(problem); e.target.value = ""; return; }
                                                    (editId ? setEditFile : setLogoFile)(file);
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-3 mb-3">
                                            <label className="form-label small fw-semibold">Logo alt text</label>
                                            <input className="form-control" maxLength={255} placeholder="Defaults to the brand name" value={values.logo_alt} onChange={(e) => setValues({ ...values, logo_alt: e.target.value })} />
                                        </div>
                                        <div className="col-12 d-flex align-items-center gap-3">
                                            <label className="form-check mb-0">
                                                <input className="form-check-input" type="checkbox" disabled={!canPublish} checked={canPublish ? values.is_active : false} onChange={(e) => setValues({ ...values, is_active: e.target.checked })} />
                                                <span className="form-check-label ms-1">Active (visible on the website)</span>
                                            </label>
                                            <button type="submit" className="btn btn-primary ms-auto" disabled={saving}>{saving ? "Saving…" : editId ? "Save changes" : "Add brand"}</button>
                                            {editId && <button type="button" className="btn btn-outline-secondary" onClick={() => setEditId(null)}>Cancel</button>}
                                        </div>
                                    </div>
                                );
                            })()}
                        </form>

                        {/* 3. list with drag and drop order */}
                        <h2 className="h6 fw-bold mb-2">Logos <span className="text-muted fw-normal small">- drag a row (or use the arrows) to set the order; the first one shows first</span></h2>
                        {loading ? (
                            <div className="text-center py-5"><div className="spinner-border text-primary" role="status" /></div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle border">
                                    <thead className="table-light"><tr><th style={{ width: 90 }}>Order</th><th style={{ width: 130 }}>Logo</th><th>Brand</th><th>Website</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
                                    <tbody>
                                        {brands.length ? brands.map((brand, index) => (
                                            <tr
                                                key={brand.id}
                                                draggable
                                                onDragStart={() => setDragId(brand.id)}
                                                onDragOver={(e) => e.preventDefault()}
                                                onDrop={() => dropOn(brand.id)}
                                                onDragEnd={() => setDragId(null)}
                                                style={{ opacity: dragId === brand.id ? 0.4 : 1, cursor: "grab" }}
                                            >
                                                <td>
                                                    <span className="text-muted me-2" aria-hidden="true">⠿</span>
                                                    <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label="Move up">↑</button>
                                                    <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === brands.length - 1} onClick={() => move(index, index + 1)} aria-label="Move down">↓</button>
                                                </td>
                                                <td>{brand.logo_url && <img src={brand.logo_url} alt={brand.logo_alt || brand.name} style={{ maxWidth: 110, maxHeight: 48, objectFit: "contain" }} />}</td>
                                                <td className="fw-semibold">{brand.name}</td>
                                                <td>{brand.website_url ? <a href={brand.website_url} target="_blank" rel="noopener noreferrer">{brand.website_url.replace(/^https?:\/\//, "").slice(0, 40)}</a> : <span className="text-muted">No link</span>}</td>
                                                <td>
                                                    <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" checked={brand.is_active} onChange={() => toggleActive(brand)} aria-label={`${brand.name} active`} />
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(brand)}>Edit</button>
                                                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeBrand(brand)}>Remove</button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan={6} className="text-center text-muted py-4">No brands yet. Add the first logo above.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsBrandPartners;

