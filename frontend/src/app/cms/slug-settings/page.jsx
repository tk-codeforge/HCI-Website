// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// const SITE_URL = "https://hcinterior.in";
// // const initialFormState = { entityType: "", entityId: "", slug: "", isActive: true };
// const initialFormState = { entityType: "", entityId: "", slug: "", isActive: true, center: "" };
// const sanitizeCenter = (v) => v.toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/-{2,}/g, "-");

// const slugify = (v) =>
//     v.normalize("NFKD").toLowerCase().trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/[\s_-]+/g, "-")
//         .replace(/^-+|-+$/g, "");

// const sanitizeSlugInput = (v) =>
//     v.normalize("NFKD").toLowerCase()
//         .replace(/[\s_]+/g, "-")
//         .replace(/[^a-z0-9-]/g, "")
//         .replace(/-{2,}/g, "-")
//         .replace(/^-+/, "");

// const errMsg = (error, fallback) => {
//     const m = error?.response?.data?.message;
//     return Array.isArray(m) ? m.join(", ") : m || fallback;
// };

// const CmsSlugSettings = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     const [types, setTypes] = useState([]);
//     const [slugList, setSlugList] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [typeFilter, setTypeFilter] = useState("");
//     const [search, setSearch] = useState("");
//     const [formData, setFormData] = useState({ ...initialFormState, isActive: canPublish });
//     const [selectedId, setSelectedId] = useState(null);
//     const [slugStatus, setSlugStatus] = useState("idle"); // idle | checking | available | taken

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             return { headers: { Authorization: `Bearer ${token}` }, ...extra };
//         },
//         [authToken]
//     );

//     // const baseOf = (type) => types.find((t) => t.type === type)?.basePath ?? "";
//     const baseOf = (type) => {
//     const known = types.find((t) => t.type === type);
//     if (known) return known.basePath;
//     return /^experience-center-.+-gallery$/.test(type || "") ? `/${type.slice(0, -8)}/gallery` : "";
// };

// const effectiveType =
//     formData.entityType === "__center__"
//         ? (formData.center ? `${formData.center}-gallery` : "")
//         : formData.entityType;

//     const fetchSlugs = useCallback(async () => {
//         setLoading(true);
//         try {
//             const response = await api.get("/slug-edit", authConfig());
//             setSlugList(response.data || []);
//         } catch (err) {
//             toast.error(errMsg(err, "Error fetching slugs."));
//         } finally {
//             setLoading(false);
//         }
//     }, [authConfig]);

//     const fetchTypes = useCallback(async () => {
//         try {
//             const response = await api.get("/slug-edit/types", authConfig());
//             setTypes(response.data || []);
//         } catch (err) {
//             toast.error(errMsg(err, "Error fetching page types."));
//         }
//     }, [authConfig]);

//     useEffect(() => { fetchTypes(); fetchSlugs(); }, [fetchTypes, fetchSlugs]);

//     // Live duplicate check
//     useEffect(() => {
//         // if (!formData.entityType || !formData.slug) { setSlugStatus("idle"); return; }
//         if (!effectiveType || !slugify(formData.slug)) { setSlugStatus("idle"); return; }
//         setSlugStatus("checking");
//         const t = setTimeout(async () => {
//             try {
//                 // const params = { entityType: formData.entityType, slug: formData.slug };
//                 const params = { entityType: effectiveType, slug: slugify(formData.slug) };
//                 if (formData.entityId) params.entityId = formData.entityId;
//                 if (selectedId) params.excludeId = selectedId;
//                 const res = await api.get("/slug-edit/check", { ...authConfig(), params });
//                 setSlugStatus(res.data.available ? "available" : "taken");
//             } catch { setSlugStatus("idle"); }
//         }, 400);
//         return () => clearTimeout(t);
//     }, [effectiveType, formData.entityId, formData.slug, selectedId, authConfig]);

//     const handleInputChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             // [name]: type === "checkbox" ? checked : name === "slug" ? slugify(value) : value,
//             // [name]: type === "checkbox" ? checked : name === "slug" ? sanitizeSlugInput(value) : value,
//             [name]: type === "checkbox" ? checked
//     : name === "slug" ? sanitizeSlugInput(value)
//     : name === "center" ? sanitizeCenter(value)
//     : value,
//         }));
//     };

//     const openAdd = () => {
//         setSelectedId(null);
//         setFormData({ ...initialFormState, isActive: canPublish });
//     };

//     const handleAddSubmit = async (e) => {
//         e.preventDefault();
//         if (!effectiveType) return toast.error("Select a page type (and a center slug).");
//         if (formData.entityType === "__center__" && !formData.center.startsWith("experience-center-")) {
//     return toast.error("Center slug must start with experience-center-");
// }
//         if (slugStatus === "taken") return toast.error("This slug is already in use.");
//         try {
//             if (!canPublish) toast.info(getPublishWorkflowMessage("This slug"));
//             const payload = {
//                 entityType: effectiveType,
//                 entityId: Number(formData.entityId),
//                 // slug: formData.slug,
//                 slug: slugify(formData.slug),
//                 isActive: canPublish ? formData.isActive : false,
//             };
//             const response = await api.post("/slug-edit", payload, authConfig());
//             if (response.status === 201 || response.status === 200) {
//                 fetchSlugs();
//                 toast.success("Slug created successfully.");
//                 document.getElementById("addSlugModalClose").click();
//             }
//         } catch (error) { toast.error(errMsg(error, "Error creating slug.")); }
//     };

//     const handleEditSubmit = async (e) => {
//         e.preventDefault();
//         if (slugStatus === "taken") return toast.error("This slug is already in use.");
//         try {
//             if (!canPublish && formData.isActive) toast.info(getPublishWorkflowMessage("This slug"));
//             const response = await api.patch(
//                 `/slug-edit/${selectedId}`,
//                 { 
//                 // slug: formData.slug,
//                 slug: slugify(formData.slug),
//                 isActive: formData.isActive },
//                 authConfig()
//             );
//             if (response.status === 200) {
//                 fetchSlugs();
//                 toast.success("Slug updated. The old URL now redirects to the new one.");
//                 document.getElementById("editSlugModalClose").click();
//             }
//         } catch (error) { toast.error(errMsg(error, "Error updating slug.")); }
//     };

//     const deleteHandler = async (id) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this slug"));
//             return;
//         }
//         if (window.confirm("Delete this slug? The page will go back to its ?id= URL.")) {
//             try {
//                 await api.delete(`/slug-edit/${id}`, authConfig());
//                 fetchSlugs();
//                 toast.success("Slug deleted.");
//             } catch (error) { toast.error(errMsg(error, "Failed to delete.")); }
//         }
//     };

//     const handleEditClick = (item) => {
//         const nextActiveState = canPublish ? item.isActive !== false : false;
//         if (!canPublish && item.isActive) {
//             toast.info("Editing an active slug will disable it until an admin republishes it.");
//         }
//         setSelectedId(item.id);

//         const isCenter = !types.some((t) => t.type === item.entityType);
// setFormData({
//     entityType: isCenter ? "__center__" : item.entityType,
//     center: isCenter ? item.entityType.replace(/-gallery$/, "") : "",
//     entityId: String(item.entityId),
//     slug: item.slug,
//     isActive: nextActiveState,
// });
//         // setFormData({
//         //     entityType: item.entityType,
//         //     entityId: String(item.entityId),
//         //     slug: item.slug,
//         //     isActive: nextActiveState,
//         // });
//     };

//     const visibleRows = slugList.filter((r) => {
//         if (typeFilter && r.entityType !== typeFilter) return false;
//         if (!search) return true;
//         const q = search.toLowerCase();
//         return r.slug.toLowerCase().includes(q) || String(r.entityId).includes(q);
//     });

//     const renderFormBody = (isEdit) => (
//         <div className="modal-body p-4 bg-light row g-3">
//             {/* <div className="col-md-12">
//                 <label className="form-label fw-bold">Page Type *</label>
//                 <select className="form-select" name="entityType" value={formData.entityType} onChange={handleInputChange} disabled={isEdit} required>
//                     <option value="">Select page type</option>
//                     {types.map((t) => (
//                         <option key={t.type} value={t.type}>{t.type} ({t.basePath})</option>
//                     ))}
//                     <option value="__center__">Experience Center gallery (generated centers)</option>
//                     {formData.entityType === "__center__" && (
//     <div className="col-md-12 mt-3">
//         <label className="form-label fw-bold">Center slug *</label>
//         <input type="text" className="form-control" name="center"
//                placeholder="the part of the URL after /experience-center/, e.g. ghaziabad"
//                value={formData.center} onChange={handleInputChange} disabled={isEdit} required />
//     </div>
// )}
//                 </select>
//             </div> */}

//             <div className="col-md-12">
//     <label className="form-label fw-bold">Page Type *</label>
//     <select className="form-select" name="entityType" value={formData.entityType} onChange={handleInputChange} disabled={isEdit} required>
//         <option value="">Select page type</option>
//         {types.map((t) => (
//             <option key={t.type} value={t.type}>{t.type} ({t.basePath})</option>
//         ))}
//         <option value="__center__">Experience Center gallery (generated centers)</option>
//     </select>

//     {formData.entityType === "__center__" && (
//         <div className="mt-3">
//             <label className="form-label fw-bold">Center slug *</label>
//             <input type="text" className="form-control" name="center"
//                    placeholder="the part of the URL after /experience-center/, e.g. ghaziabad"
//                    value={formData.center} onChange={handleInputChange} disabled={isEdit} required />
//         </div>
//     )}
// </div>
//             <div className="col-md-12 mt-3">
//                 <label className="form-label fw-bold">Item ID *</label>
//                 <input type="number" min="1" className="form-control" name="entityId" placeholder="The number in ?id=103" value={formData.entityId} onChange={handleInputChange} disabled={isEdit} required />
//             </div>
//             <div className="col-md-12 mt-3">
//                 <label className="form-label fw-bold">Slug *</label>
//                 <input type="text" className="form-control" name="slug" placeholder="e.g., modern-living-room" value={formData.slug} onChange={handleInputChange} onBlur={() => setFormData((p) => ({ ...p, slug: slugify(p.slug) }))} required />
//                 {slugStatus === "checking" && <small className="text-muted">Checking...</small>}
//                 {slugStatus === "available" && <small className="text-success fw-semibold">Slug is available</small>}
//                 {slugStatus === "taken" && <small className="text-danger fw-semibold">Slug already in use</small>}
//             </div>
//             {/* {formData.entityType && formData.slug && (
//                 <div className="col-md-12 mt-3">
//                     <div className="alert alert-secondary py-2 mb-0 small">
//                         <div><strong>New URL:</strong> {SITE_URL}{effectiveType && formData.slug}/{slugify(formData.slug)}</div>
//                         {formData.entityId && (
//                             <div><strong>Old URL (redirects):</strong> {baseOf(effectiveType)}?id={formData.entityId}</div>
//                         )}
//                     </div>
//                 </div>
//             )} */}

//             {effectiveType && formData.slug && (
//     <div className="col-md-12 mt-3">
//         <div className="alert alert-secondary py-2 mb-0 small">
//             <div><strong>New URL:</strong> {SITE_URL}{baseOf(effectiveType)}/{slugify(formData.slug)}</div>
//             {formData.entityId && (
//                 <div><strong>Old URL (redirects):</strong> {baseOf(effectiveType)}?id={formData.entityId}</div>
//             )}
//         </div>
//     </div>
// )}
//             <div className="col-md-6 mt-4 d-flex align-items-end">
//                 <div className="form-check form-switch fs-5">
//                     <input className="form-check-input" type="checkbox" name="isActive" checked={formData.isActive} onChange={handleInputChange} disabled={!canPublish} />
//                     <label className="form-check-label ms-2 fs-6">{canPublish ? "Active" : "Admin Publish Required"}</label>
//                 </div>
//             </div>
//         </div>
//     );

//     const saveDisabled = slugStatus === "taken" || slugStatus === "checking";

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5 px-4">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-header bg-dark text-white p-4 border-0">
//                         <h1 className="h3 mb-1 text-white">Slug Settings</h1>
//                         <p className="small mb-0 text-white">Edit page URLs. Duplicate slugs are blocked and old URLs redirect automatically.</p>
//                     </div>
//                     <div className="card-body p-4">
//                         {(!canPublish || !canDelete) && (
//                             <div className="alert alert-info">
//                                 Editors can stage slugs here. Publish and delete access can be granted separately by an admin.
//                             </div>
//                         )}

//                         <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
//                             <div className="d-flex gap-2">
//                                 <select className="form-select" style={{ minWidth: 200 }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
//                                     <option value="">All page types</option>
//                                     {types.map((t) => <option key={t.type} value={t.type}>{t.type}</option>)}
//                                 </select>
//                                 <input type="text" className="form-control" placeholder="Search slug or ID" value={search} onChange={(e) => setSearch(e.target.value)} />
//                             </div>
//                             <button onClick={openAdd} className="btn btn-primary px-4 shadow-sm" data-bs-toggle="modal" data-bs-target="#addSlugModal">
//                                 + Add Slug
//                             </button>
//                         </div>

//                         {loading && !slugList.length ? (
//                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
//                         ) : (
//                             <div className="table-responsive">
//                                 <table className="table table-hover align-middle border">
//                                     <thead className="table-light">
//                                         <tr><th>SN</th><th>Type</th><th>Item ID</th><th>Slug URL</th><th>Old URL</th><th>Status</th><th className="text-end">Actions</th></tr>
//                                     </thead>
//                                     <tbody>
//                                         {visibleRows.length > 0 ? visibleRows.map((item, index) => (
//                                             <tr key={item.id}>
//                                                 <td className="fw-bold text-muted">{index + 1}</td>
//                                                 <td><span className="badge bg-secondary">{item.entityType}</span></td>
//                                                 <td>{item.entityId}</td>
//                                                 <td className="text-success fw-semibold">
//                                                     <a href={`${SITE_URL}${baseOf(item.entityType)}/${item.slug}`} target="_blank" rel="noreferrer" className="text-success">
//                                                         {baseOf(item.entityType)}/{item.slug}
//                                                     </a>
//                                                 </td>
//                                                 <td className="text-danger fw-semibold">{baseOf(item.entityType)}?id={item.entityId}</td>
//                                                 <td>{item.isActive ? <span className="text-success fw-bold">Active</span> : <span className="text-muted">Disabled</span>}</td>
//                                                 <td className="text-end">
//                                                     <button onClick={() => handleEditClick(item)} className="btn btn-sm btn-outline-primary me-2" data-bs-toggle="modal" data-bs-target="#editSlugModal">Edit</button>
//                                                     {canDelete && <button className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item.id)}>Delete</button>}
//                                                 </td>
//                                             </tr>
//                                         )) : (<tr><td colSpan="7" className="text-center py-4 text-muted">No slugs configured.</td></tr>)}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             <div className="modal fade" id="addSlugModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog"><div className="modal-content"><form onSubmit={handleAddSubmit}>
//                     <div className="modal-header"><h5 className="modal-title">Add Slug</h5></div>
//                     {renderFormBody(false)}
//                     <div className="modal-footer">
//                         <button type="button" id="addSlugModalClose" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
//                         <button className="btn btn-primary" type="submit" disabled={saveDisabled}>Save</button>
//                     </div>
//                 </form></div></div>
//             </div>

//             <div className="modal fade" id="editSlugModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog"><div className="modal-content"><form onSubmit={handleEditSubmit}>
//                     <div className="modal-header"><h5 className="modal-title">Edit Slug</h5></div>
//                     {renderFormBody(true)}
//                     <div className="modal-footer">
//                         <button type="button" id="editSlugModalClose" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
//                         <button className="btn btn-primary" type="submit" disabled={saveDisabled}>Update</button>
//                     </div>
//                 </form></div></div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsSlugSettings;



// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";

// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// const SITE_URL = "https://hcinterior.in";

// const initialFormState = {
//     entityType: "",
//     entityId: "",
//     slug: "",
//     isActive: true,
//     redirectStatus: 301,
//     center: "",
// };

// const initialUrlMappingState = {
//     old_url: "",
//     new_url: "",
//     status_code: 301,
//     is_active: true,
// };

// const sanitizeCenter = (v) =>
//     v.toLowerCase()
//         .replace(/[^a-z0-9-]/g, "")
//         .replace(/-{2,}/g, "-");

// const slugify = (v) =>
//     v.normalize("NFKD")
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/[\s_-]+/g, "-")
//         .replace(/^-+|-+$/g, "");

// const sanitizeSlugInput = (v) =>
//     v.normalize("NFKD")
//         .toLowerCase()
//         .replace(/[\s_]+/g, "-")
//         .replace(/[^a-z0-9-]/g, "")
//         .replace(/-{2,}/g, "-")
//         .replace(/^-+/, "");

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;

//     return Array.isArray(message)
//         ? message.join(", ")
//         : message || fallback;
// };

// const CmsSlugSettings = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);

//     const { canPublish, canDelete } = getCmsAccess(user);

//     // ==========================================
//     // GALLERY SLUG STATES
//     // ==========================================

//     const [types, setTypes] = useState([]);
//     const [slugList, setSlugList] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const [typeFilter, setTypeFilter] = useState("");
//     const [search, setSearch] = useState("");

//     const [formData, setFormData] = useState({
//         ...initialFormState,
//         isActive: canPublish,
//     });

//     const [selectedId, setSelectedId] = useState(null);
//     const [slugStatus, setSlugStatus] = useState("idle");

//     // ==========================================
//     // SECTION NAVIGATION
//     // UI ONLY
//     // ==========================================

//     const [activeSection, setActiveSection] = useState("slugs");

//     // ==========================================
//     // CUSTOM URL MAPPING STATES
//     // ==========================================

//     const [urlMappings, setUrlMappings] = useState([]);
//     const [urlMappingLoading, setUrlMappingLoading] = useState(false);

//     const [urlMappingForm, setUrlMappingForm] = useState({
//         ...initialUrlMappingState,
//         is_active: canPublish,
//     });

//     const [selectedMappingId, setSelectedMappingId] = useState(null);
//     const [urlMappingStatus, setUrlMappingStatus] = useState("idle");

//     // NEW: Custom URL search state (UI only)
//     const [urlSearch, setUrlSearch] = useState("");

//     // ==========================================
//     // AUTH CONFIGURATION
//     // ==========================================

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token =
//                 authToken ||
//                 (typeof window !== "undefined"
//                     ? localStorage.getItem("token")
//                     : "");

//             return {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//                 ...extra,
//             };
//         },
//         [authToken]
//     );

//     // ==========================================
//     // SLUG URL HELPERS
//     // ==========================================

//     const baseOf = (type) => {
//         const known = types.find((t) => t.type === type);

//         if (known) {
//             return known.basePath;
//         }

//         if (type?.startsWith("center~")) {
//             return `/experience-center/${type.slice("center~".length)}/gallery`;
//         }

//         return /^experience-center-.+-gallery$/.test(type || "")
//             ? `/experience-center/${type.slice(0, -8)}/gallery`
//             : "";
//     };

//     const canonicalBaseOf = (type) =>
//         baseOf(type).replace(/\/(?:project-)?gallery$/, "");

//     const effectiveType =
//         formData.entityType === "__center__"
//             ? formData.center
//                 ? `center~${
//                     formData.center.startsWith("experience-center-")
//                         ? formData.center
//                         : `experience-center-${formData.center}`
//                 }`
//                 : ""
//             : formData.entityType;

//     // ==========================================
//     // FETCH GALLERY SLUGS
//     // ==========================================

//     const fetchSlugs = useCallback(async () => {
//         setLoading(true);

//         try {
//             const response = await api.get(
//                 "/slug-edit",
//                 authConfig()
//             );

//             setSlugList(response.data || []);

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error fetching slugs.")
//             );

//         } finally {
//             setLoading(false);
//         }
//     }, [authConfig]);

//     // ==========================================
//     // FETCH CUSTOM URL MAPPINGS
//     // ==========================================

//     const fetchUrlMappings = useCallback(async () => {
//         setUrlMappingLoading(true);

//         try {
//             const response = await api.get(
//                 "/redirects",
//                 authConfig()
//             );

//             setUrlMappings(
//                 (response.data || []).filter(
//                     (item) => item.is_url_rewrite === true
//                 )
//             );

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error fetching custom URL mappings.")
//             );

//         } finally {
//             setUrlMappingLoading(false);
//         }
//     }, [authConfig]);

//     // ==========================================
//     // FETCH PAGE TYPES
//     // ==========================================

//     const fetchTypes = useCallback(async () => {
//         try {
//             const response = await api.get(
//                 "/slug-edit/types",
//                 authConfig()
//             );

//             setTypes(response.data || []);

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error fetching page types.")
//             );
//         }
//     }, [authConfig]);

//     // ==========================================
//     // INITIAL DATA LOADING
//     // ==========================================

//     useEffect(() => {
//         fetchTypes();
//         fetchSlugs();
//         fetchUrlMappings();
//     }, [fetchTypes, fetchSlugs, fetchUrlMappings]);

//     // ==========================================
//     // LIVE SLUG DUPLICATE CHECK
//     // ==========================================

//     useEffect(() => {
//         if (!effectiveType || !slugify(formData.slug)) {
//             setSlugStatus("idle");
//             return;
//         }

//         setSlugStatus("checking");

//         const timer = setTimeout(async () => {
//             try {
//                 const params = {
//                     entityType: effectiveType,
//                     slug: slugify(formData.slug),
//                 };

//                 if (formData.entityId) {
//                     params.entityId = formData.entityId;
//                 }

//                 if (selectedId) {
//                     params.excludeId = selectedId;
//                 }

//                 const response = await api.get(
//                     "/slug-edit/check",
//                     {
//                         ...authConfig(),
//                         params,
//                     }
//                 );

//                 setSlugStatus(
//                     response.data.available
//                         ? "available"
//                         : "taken"
//                 );

//             } catch {
//                 setSlugStatus("idle");
//             }

//         }, 400);

//         return () => clearTimeout(timer);

//     }, [
//         effectiveType,
//         formData.entityId,
//         formData.slug,
//         selectedId,
//         authConfig,
//     ]);

//     // ==========================================
//     // CUSTOM URL ADD FORM
//     // ==========================================

//     const openAddUrlMapping = () => {
//         setSelectedMappingId(null);

//         setUrlMappingForm({
//             ...initialUrlMappingState,
//             is_active: canPublish,
//         });

//         setUrlMappingStatus("idle");
//     };

//     // ==========================================
//     // CUSTOM URL INPUT HANDLER
//     // ==========================================

//     const handleUrlMappingInput = (e) => {
//         const { name, value, checked, type } = e.target;

//         setUrlMappingForm((previous) => ({
//             ...previous,
//             [name]:
//                 type === "checkbox"
//                     ? checked
//                     : name === "status_code"
//                         ? Number(value)
//                         : value,
//         }));
//     };

//     // ==========================================
//     // LIVE CUSTOM URL DUPLICATE CHECK
//     // ==========================================

//     useEffect(() => {
//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (!oldUrl || !newUrl) {
//             setUrlMappingStatus("idle");
//             return;
//         }

//         setUrlMappingStatus("checking");

//         const timer = setTimeout(async () => {
//             try {
//                 const params = {
//                     old_url: oldUrl,
//                     new_url: newUrl,
//                 };

//                 if (selectedMappingId) {
//                     params.excludeId = selectedMappingId;
//                 }

//                 const response = await api.get(
//                     "/redirects/check",
//                     {
//                         ...authConfig(),
//                         params,
//                     }
//                 );

//                 setUrlMappingStatus(
//                     response.data?.available
//                         ? "available"
//                         : "taken"
//                 );

//             } catch {
//                 setUrlMappingStatus("idle");
//             }

//         }, 350);

//         return () => clearTimeout(timer);

//     }, [
//         urlMappingForm.old_url,
//         urlMappingForm.new_url,
//         selectedMappingId,
//         authConfig,
//     ]);

//     // ==========================================
//     // SAVE CUSTOM URL MAPPING
//     // ==========================================

//     const saveUrlMapping = async (event) => {
//         event.preventDefault();

//         if (urlMappingStatus === "taken") {
//             return toast.error(
//                 "This URL mapping conflicts with an existing URL."
//             );
//         }

//         if (urlMappingStatus === "checking") {
//             return toast.info(
//                 "Please wait for the duplicate check to finish."
//             );
//         }

//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (
//             !oldUrl.startsWith("/") ||
//             !newUrl.startsWith("/")
//         ) {
//             return toast.error(
//                 "Enter both URLs as internal paths beginning with /."
//             );
//         }

//         if (oldUrl === newUrl) {
//             return toast.error(
//                 "Old URL and new URL cannot be the same."
//             );
//         }

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: Number(urlMappingForm.status_code),
//             is_active: canPublish
//                 ? urlMappingForm.is_active
//                 : false,
//             is_url_rewrite: true,
//         };

//         try {
//             if (!canPublish) {
//                 toast.info(
//                     getPublishWorkflowMessage("This URL mapping")
//                 );
//             }

//             if (selectedMappingId) {
//                 await api.patch(
//                     `/redirects/${selectedMappingId}`,
//                     payload,
//                     authConfig()
//                 );

//                 toast.success(
//                     "URL mapping updated successfully."
//                 );

//             } else {
//                 await api.post(
//                     "/redirects",
//                     payload,
//                     authConfig()
//                 );

//                 toast.success(
//                     "URL mapping created successfully."
//                 );
//             }

//             await fetchUrlMappings();

//             document
//                 .getElementById("urlMappingModalClose")
//                 ?.click();

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Unable to save this URL mapping.")
//             );
//         }
//     };

//     // ==========================================
//     // EDIT CUSTOM URL MAPPING
//     // ==========================================

//     const editUrlMapping = (item) => {
//         setSelectedMappingId(item.id);

//         setUrlMappingForm({
//             old_url: item.old_url,
//             new_url: item.new_url,
//             status_code: item.status_code || 301,
//             is_active: canPublish
//                 ? item.is_active !== false
//                 : false,
//         });

//         setUrlMappingStatus("idle");
//     };

//     // ==========================================
//     // DELETE CUSTOM URL MAPPING
//     // ==========================================

//     const deleteUrlMapping = async (id) => {
//         if (!canDelete) {
//             toast.error(
//                 getDeletePermissionMessage("this URL mapping")
//             );

//             return;
//         }

//         if (
//             !window.confirm(
//                 "Delete this URL mapping? The old URL will stop redirecting and the new URL will stop rewriting to the original page."
//             )
//         ) {
//             return;
//         }

//         try {
//             await api.delete(
//                 `/redirects/${id}`,
//                 authConfig()
//             );

//             await fetchUrlMappings();

//             toast.success("URL mapping deleted.");

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Failed to delete URL mapping.")
//             );
//         }
//     };

//     // ==========================================
//     // CUSTOM URL SEARCH
//     // SEARCHES OLD URL AND NEW URL
//     // ==========================================

//     const visibleUrlMappings = urlMappings.filter((item) => {
//         const query = urlSearch.trim().toLowerCase();

//         if (!query) {
//             return true;
//         }

//         return (
//             String(item.old_url || "")
//                 .toLowerCase()
//                 .includes(query) ||

//             String(item.new_url || "")
//                 .toLowerCase()
//                 .includes(query)
//         );
//     });

//     // ==========================================
//     // GALLERY SLUG INPUT HANDLER
//     // ==========================================

//     const handleInputChange = (e) => {
//         const { name, value, type, checked } = e.target;

//         setFormData((previous) => ({
//             ...previous,
//             [name]:
//                 type === "checkbox"
//                     ? checked
//                     : name === "slug"
//                         ? sanitizeSlugInput(value)
//                         : name === "center"
//                             ? sanitizeCenter(value)
//                             : value,
//         }));
//     };

//     // ==========================================
//     // OPEN ADD SLUG
//     // ==========================================

//     const openAdd = () => {
//         setSelectedId(null);

//         setFormData({
//             ...initialFormState,
//             isActive: canPublish,
//         });
//     };

//     // ==========================================
//     // CREATE GALLERY SLUG
//     // ==========================================

//     const handleAddSubmit = async (e) => {
//         e.preventDefault();

//         if (!effectiveType) {
//             return toast.error(
//                 "Select a page type (and a center slug)."
//             );
//         }

//         if (slugStatus === "taken") {
//             return toast.error(
//                 "This slug is already in use."
//             );
//         }

//         if (slugStatus === "checking") {
//             return toast.info(
//                 "Please wait for the slug check to finish."
//             );
//         }

//         try {
//             if (!canPublish) {
//                 toast.info(
//                     getPublishWorkflowMessage("This slug")
//                 );
//             }

//             const payload = {
//                 entityType: effectiveType,
//                 entityId: Number(formData.entityId),
//                 slug: slugify(formData.slug),
//                 isActive: canPublish
//                     ? formData.isActive
//                     : false,
//                 redirectStatus: Number(formData.redirectStatus),
//             };

//             const response = await api.post(
//                 "/slug-edit",
//                 payload,
//                 authConfig()
//             );

//             if (
//                 response.status === 201 ||
//                 response.status === 200
//             ) {
//                 await fetchSlugs();

//                 toast.success(
//                     "Slug created successfully."
//                 );

//                 document
//                     .getElementById("addSlugModalClose")
//                     ?.click();
//             }

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error creating slug.")
//             );
//         }
//     };

//     // ==========================================
//     // UPDATE GALLERY SLUG
//     // ==========================================

//     const handleEditSubmit = async (e) => {
//         e.preventDefault();

//         if (slugStatus === "taken") {
//             return toast.error(
//                 "This slug is already in use."
//             );
//         }

//         if (slugStatus === "checking") {
//             return toast.info(
//                 "Please wait for the slug check to finish."
//             );
//         }

//         try {
//             if (!canPublish && formData.isActive) {
//                 toast.info(
//                     getPublishWorkflowMessage("This slug")
//                 );
//             }

//             const response = await api.patch(
//                 `/slug-edit/${selectedId}`,
//                 {
//                     slug: slugify(formData.slug),
//                     isActive: formData.isActive,
//                     redirectStatus: Number(formData.redirectStatus),
//                 },
//                 authConfig()
//             );

//             if (response.status === 200) {
//                 await fetchSlugs();

//                 toast.success(
//                     "Slug updated. The old URL now redirects to the new one."
//                 );

//                 document
//                     .getElementById("editSlugModalClose")
//                     ?.click();
//             }

//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error updating slug.")
//             );
//         }
//     };

//     // ==========================================
//     // DELETE GALLERY SLUG
//     // ==========================================

//     const deleteHandler = async (id) => {
//         if (!canDelete) {
//             toast.error(
//                 getDeletePermissionMessage("this slug")
//             );

//             return;
//         }

//         if (
//             window.confirm(
//                 "Delete this slug? The page will go back to its ?id= URL."
//             )
//         ) {
//             try {
//                 await api.delete(
//                     `/slug-edit/${id}`,
//                     authConfig()
//                 );

//                 await fetchSlugs();

//                 toast.success("Slug deleted.");

//             } catch (error) {
//                 toast.error(
//                     errMsg(error, "Failed to delete.")
//                 );
//             }
//         }
//     };

//     // ==========================================
//     // EDIT GALLERY SLUG
//     // ==========================================

//     const handleEditClick = (item) => {
//         const nextActiveState = canPublish
//             ? item.isActive !== false
//             : false;

//         if (!canPublish && item.isActive) {
//             toast.info(
//                 "Editing an active slug will disable it until an admin republishes it."
//             );
//         }

//         setSelectedId(item.id);

//         const isCenter =
//             item.entityType.startsWith("center~") ||
//             !types.some(
//                 (type) => type.type === item.entityType
//             );

//         setFormData({
//             entityType: isCenter
//                 ? "__center__"
//                 : item.entityType,

//             center: isCenter
//                 ? item.entityType.startsWith("center~")
//                     ? item.entityType.slice("center~".length)
//                     : item.entityType.replace(/-gallery$/, "")
//                 : "",

//             entityId: String(item.entityId),
//             slug: item.slug,
//             isActive: nextActiveState,
//             redirectStatus: item.redirectStatus || 301,
//         });
//     };

//     // ==========================================
//     // FILTER GALLERY SLUGS
//     // ==========================================

//     const visibleRows = slugList.filter((item) => {
//         if (
//             typeFilter &&
//             item.entityType !== typeFilter
//         ) {
//             return false;
//         }

//         if (!search) {
//             return true;
//         }

//         const query = search.toLowerCase();

//         return (
//             item.slug.toLowerCase().includes(query) ||
//             String(item.entityId).includes(query)
//         );
//     });

//     // ==========================================
//     // COMMON SLUG MODAL FORM
//     // ==========================================

//     const renderFormBody = (isEdit) => (
//         <div className="modal-body p-4 bg-light row g-3">

//             <div className="col-md-12">

//                 <label className="form-label fw-bold">
//                     Page Type *
//                 </label>

//                 <select
//                     className="form-select"
//                     name="entityType"
//                     value={formData.entityType}
//                     onChange={handleInputChange}
//                     disabled={isEdit}
//                     required
//                 >

//                     <option value="">
//                         Select page type
//                     </option>

//                     {types.map((type) => (
//                         <option
//                             key={type.type}
//                             value={type.type}
//                         >
//                             {type.type} ({type.basePath})
//                         </option>
//                     ))}

//                     <option value="__center__">
//                         Experience Center gallery (generated centers)
//                     </option>

//                 </select>

//                 {formData.entityType === "__center__" && (

//                     <div className="mt-3">

//                         <label className="form-label fw-bold">
//                             Center slug *
//                         </label>

//                         <input
//                             type="text"
//                             className="form-control"
//                             name="center"
//                             placeholder="The part of the URL after /experience-center/, e.g. ghaziabad"
//                             value={formData.center}
//                             onChange={handleInputChange}
//                             disabled={isEdit}
//                             required
//                         />

//                     </div>

//                 )}

//             </div>


//             <div className="col-md-12">

//                 <label className="form-label fw-bold">
//                     Item ID *
//                 </label>

//                 <input
//                     type="number"
//                     min="1"
//                     className="form-control"
//                     name="entityId"
//                     placeholder="The number in ?id=103"
//                     value={formData.entityId}
//                     onChange={handleInputChange}
//                     disabled={isEdit}
//                     required
//                 />

//             </div>


//             <div className="col-md-12">

//                 <label className="form-label fw-bold">
//                     Slug *
//                 </label>

//                 <input
//                     type="text"
//                     className="form-control"
//                     name="slug"
//                     placeholder="e.g. modern-living-room"
//                     value={formData.slug}
//                     onChange={handleInputChange}
//                     onBlur={() =>
//                         setFormData((previous) => ({
//                             ...previous,
//                             slug: slugify(previous.slug),
//                         }))
//                     }
//                     required
//                 />

//                 {slugStatus === "checking" && (
//                     <small className="text-muted">
//                         Checking...
//                     </small>
//                 )}

//                 {slugStatus === "available" && (
//                     <small className="text-success fw-semibold">
//                         Slug is available
//                     </small>
//                 )}

//                 {slugStatus === "taken" && (
//                     <small className="text-danger fw-semibold">
//                         Slug already in use
//                     </small>
//                 )}

//             </div>


//             {effectiveType && formData.slug && (

//                 <div className="col-md-12">

//                     <div className="alert alert-secondary py-2 mb-0 small">

//                         <div>
//                             <strong>New URL:</strong>{" "}
//                             {SITE_URL}
//                             {canonicalBaseOf(effectiveType)}/
//                             {slugify(formData.slug)}
//                         </div>

//                         {formData.entityId && (

//                             <div>
//                                 <strong>Old URL (redirects):</strong>{" "}
//                                 {baseOf(effectiveType)}?id=
//                                 {formData.entityId}
//                             </div>

//                         )}

//                     </div>

//                 </div>

//             )}


//             <div className="col-md-6 mt-4">

//                 <label className="form-label fw-bold">
//                     Redirect Type
//                 </label>

//                 <select
//                     className="form-select"
//                     name="redirectStatus"
//                     value={formData.redirectStatus || 301}
//                     onChange={handleInputChange}
//                 >

//                     <option value={301}>
//                         301 (Permanent)
//                     </option>

//                     <option value={302}>
//                         302 (Temporary)
//                     </option>

//                 </select>

//             </div>


//             <div className="col-md-6 mt-4 d-flex align-items-end">

//                 <div className="form-check form-switch fs-5">

//                     <input
//                         className="form-check-input"
//                         type="checkbox"
//                         name="isActive"
//                         checked={formData.isActive}
//                         onChange={handleInputChange}
//                         disabled={!canPublish}
//                     />

//                     <label className="form-check-label ms-2 fs-6">
//                         {canPublish
//                             ? "Active"
//                             : "Admin Publish Required"}
//                     </label>

//                 </div>

//             </div>

//         </div>
//     );

//     const saveDisabled =
//         slugStatus === "taken" ||
//         slugStatus === "checking";

//     // ==========================================
//     // MAIN PAGE
//     // ==========================================

//     return (
//         <AuthMainLayout>

//             {/* Scoped heading CSS.
//                 Fixes global CSS overriding the white title. */}

//             <style>{`
//                 .url-slug-settings-header .url-slug-settings-title {
//                     color: #ffffff !important;
//                 }

//                 .url-slug-settings-header .url-slug-settings-subtitle {
//                     color: #ffffff !important;
//                 }
//             `}</style>

//             <div className="container-fluid my-5 px-4">

//                 <div className="card shadow-sm border-0">

//                     {/* ==================================
//                         PAGE HEADER
//                     ================================== */}

//                     <div className="card-header bg-dark text-white p-4 border-0 url-slug-settings-header">

//                         <h1 className="h3 mb-1 text-white url-slug-settings-title">
//                             URL &amp; Slug Settings
//                         </h1>

//                         <p className="small mb-0 text-white url-slug-settings-subtitle">
//                             Manage gallery slugs and custom page URL changes.
//                             Duplicate URLs are blocked; CMS and dashboard routes are protected.
//                         </p>

//                     </div>


//                     <div className="card-body p-4">

//                         {/* ==================================
//                             PERMISSION NOTICE
//                         ================================== */}

//                         {(!canPublish || !canDelete) && (

//                             <div className="alert alert-info">
//                                 Editors can stage slugs here.
//                                 Publish and delete access can be granted
//                                 separately by an admin.
//                             </div>

//                         )}


//                         {/* ==================================
//                             SECTION NAVIGATION
//                         ================================== */}

//                         <div className="card border-0 shadow-sm mb-4">

//                             <div className="card-body p-3">

//                                 <div className="row g-3">

//                                     {/* GALLERY SLUG BUTTON */}

//                                     <div className="col-md-6">

//                                         <button
//                                             type="button"
//                                             onClick={() =>
//                                                 setActiveSection("slugs")
//                                             }
//                                             className={`btn w-100 text-start p-3 ${
//                                                 activeSection === "slugs"
//                                                     ? "btn-primary shadow"
//                                                     : "btn-outline-secondary"
//                                             }`}
//                                             aria-pressed={
//                                                 activeSection === "slugs"
//                                             }
//                                         >

//                                             <div className="d-flex justify-content-between align-items-center">

//                                                 <div>

//                                                     <div className="fw-bold fs-5">
//                                                         Gallery Slug Management
//                                                     </div>

//                                                     <small>
//                                                         Manage gallery slugs,
//                                                         parent pages and old URLs.
//                                                     </small>

//                                                 </div>

//                                                 <span className="badge bg-light text-dark fs-6 ms-2">
//                                                     {slugList.length}
//                                                 </span>

//                                             </div>

//                                         </button>

//                                     </div>


//                                     {/* CUSTOM URL BUTTON */}

//                                     <div className="col-md-6">

//                                         <button
//                                             type="button"
//                                             onClick={() =>
//                                                 setActiveSection("urls")
//                                             }
//                                             className={`btn w-100 text-start p-3 ${
//                                                 activeSection === "urls"
//                                                     ? "btn-primary shadow"
//                                                     : "btn-outline-secondary"
//                                             }`}
//                                             aria-pressed={
//                                                 activeSection === "urls"
//                                             }
//                                         >

//                                             <div className="d-flex justify-content-between align-items-center">

//                                                 <div>

//                                                     <div className="fw-bold fs-5">
//                                                         Custom URL Changes
//                                                     </div>

//                                                     <small>
//                                                         Change public page URLs
//                                                         with 301 or 302 redirects.
//                                                     </small>

//                                                 </div>

//                                                 <span className="badge bg-light text-dark fs-6 ms-2">
//                                                     {urlMappings.length}
//                                                 </span>

//                                             </div>

//                                         </button>

//                                     </div>

//                                 </div>

//                             </div>

//                         </div>


//                         {/* ==================================
//                             SECTION 1: GALLERY SLUG MANAGEMENT
//                         ================================== */}

//                         {activeSection === "slugs" && (

//                             <div className="card border shadow-sm">

//                                 <div className="card-header bg-light py-3">

//                                     <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

//                                         <div>
//                                             <h2 className="h4 mb-1">
//                                                 Gallery Slug Management
//                                             </h2>

//                                             <p className="small text-muted mb-0">
//                                                 Manage existing gallery slugs
//                                                 and their redirect settings.
//                                             </p>
//                                         </div>

//                                         <button
//                                             type="button"
//                                             onClick={openAdd}
//                                             className="btn btn-primary px-4 shadow-sm"
//                                             data-bs-toggle="modal"
//                                             data-bs-target="#addSlugModal"
//                                         >
//                                             + Add Slug
//                                         </button>

//                                     </div>

//                                 </div>


//                                 <div className="card-body p-3">

//                                     {/* SEARCH AND FILTER IN SAME ROW */}

//                                     <div className="row g-2 align-items-center mb-4">

//                                         <div className="col-12 col-md-4">

//                                             <select
//                                                 className="form-select"
//                                                 value={typeFilter}
//                                                 onChange={(e) =>
//                                                     setTypeFilter(e.target.value)
//                                                 }
//                                             >

//                                                 <option value="">
//                                                     All page types
//                                                 </option>

//                                                 {types.map((type) => (

//                                                     <option
//                                                         key={type.type}
//                                                         value={type.type}
//                                                     >
//                                                         {type.type}
//                                                     </option>

//                                                 ))}

//                                             </select>

//                                         </div>


//                                         <div className="col-12 col-md-5">

//                                             <input
//                                                 type="text"
//                                                 className="form-control"
//                                                 placeholder="Search slug or ID"
//                                                 value={search}
//                                                 onChange={(e) =>
//                                                     setSearch(e.target.value)
//                                                 }
//                                             />

//                                         </div>


//                                         <div className="col-12 col-md-3 text-md-end">

//                                             <span className="text-muted small">
//                                                 Showing {visibleRows.length} of{" "}
//                                                 {slugList.length} slugs
//                                             </span>

//                                         </div>

//                                     </div>


//                                     {/* GALLERY SLUG TABLE */}

//                                     {loading && !slugList.length ? (

//                                         <div className="text-center py-5">

//                                             <div
//                                                 className="spinner-border text-primary"
//                                                 role="status"
//                                             />

//                                         </div>

//                                     ) : (

//                                         <div className="table-responsive">

//                                             <table className="table table-hover align-middle border">

//                                                 <thead className="table-light">

//                                                     <tr>
//                                                         <th>SN</th>
//                                                         <th>Type</th>
//                                                         <th>Item ID</th>
//                                                         <th>Slug URL</th>
//                                                         <th>Old URL</th>
//                                                         <th>Redirect</th>
//                                                         <th>Status</th>
//                                                         <th className="text-end">
//                                                             Actions
//                                                         </th>
//                                                     </tr>

//                                                 </thead>


//                                                 <tbody>

//                                                     {visibleRows.length > 0 ? (

//                                                         visibleRows.map((item, index) => (

//                                                             <tr key={item.id}>

//                                                                 <td className="fw-bold text-muted">
//                                                                     {index + 1}
//                                                                 </td>

//                                                                 <td>
//                                                                     <span className="badge bg-secondary">
//                                                                         {item.entityType}
//                                                                     </span>
//                                                                 </td>

//                                                                 <td>
//                                                                     {item.entityId}
//                                                                 </td>

//                                                                 <td className="text-success fw-semibold text-break">

//                                                                     <a
//                                                                         href={`${SITE_URL}${canonicalBaseOf(item.entityType)}/${item.slug}`}
//                                                                         target="_blank"
//                                                                         rel="noreferrer"
//                                                                         className="text-success"
//                                                                     >
//                                                                         {canonicalBaseOf(item.entityType)}/{item.slug}
//                                                                     </a>

//                                                                 </td>

//                                                                 <td className="text-danger fw-semibold text-break">
//                                                                     {baseOf(item.entityType)}?id={item.entityId}
//                                                                 </td>

//                                                                 <td>

//                                                                     <span
//                                                                         className={`badge ${
//                                                                             item.redirectStatus === 302
//                                                                                 ? "bg-warning text-dark"
//                                                                                 : "bg-primary"
//                                                                         }`}
//                                                                     >
//                                                                         {item.redirectStatus || 301}
//                                                                     </span>

//                                                                 </td>

//                                                                 <td>

//                                                                     {item.isActive ? (

//                                                                         <span className="text-success fw-bold">
//                                                                             Active
//                                                                         </span>

//                                                                     ) : (

//                                                                         <span className="text-muted">
//                                                                             Disabled
//                                                                         </span>

//                                                                     )}

//                                                                 </td>

//                                                                 <td className="text-end text-nowrap">

//                                                                     <button
//                                                                         type="button"
//                                                                         onClick={() =>
//                                                                             handleEditClick(item)
//                                                                         }
//                                                                         className="btn btn-sm btn-outline-primary me-2"
//                                                                         data-bs-toggle="modal"
//                                                                         data-bs-target="#editSlugModal"
//                                                                     >
//                                                                         Edit
//                                                                     </button>

//                                                                     {canDelete && (

//                                                                         <button
//                                                                             type="button"
//                                                                             className="btn btn-sm btn-outline-danger"
//                                                                             onClick={() =>
//                                                                                 deleteHandler(item.id)
//                                                                             }
//                                                                         >
//                                                                             Delete
//                                                                         </button>

//                                                                     )}

//                                                                 </td>

//                                                             </tr>

//                                                         ))

//                                                     ) : (

//                                                         <tr>

//                                                             <td
//                                                                 colSpan="8"
//                                                                 className="text-center py-5 text-muted"
//                                                             >
//                                                                 No slugs configured.
//                                                             </td>

//                                                         </tr>

//                                                     )}

//                                                 </tbody>

//                                             </table>

//                                         </div>

//                                     )}

//                                 </div>

//                             </div>

//                         )}


//                         {/* ==================================
//                             SECTION 2: CUSTOM URL CHANGES
//                         ================================== */}

//                         {activeSection === "urls" && (

//                             <div className="card border shadow-sm">

//                                 <div className="card-header bg-light py-3">

//                                     <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

//                                         <div>
//                                             <h2 className="h4 mb-1">
//                                                 Custom URL Changes
//                                             </h2>

//                                             <p className="small text-muted mb-0">
//                                                 Change any public page path,
//                                                 including parent pages such as /product.
//                                                 Child URLs follow parent path changes automatically.
//                                             </p>
//                                         </div>

//                                         <button
//                                             type="button"
//                                             onClick={openAddUrlMapping}
//                                             className="btn btn-primary px-4"
//                                             data-bs-toggle="modal"
//                                             data-bs-target="#urlMappingModal"
//                                         >
//                                             + Add URL Change
//                                         </button>

//                                     </div>

//                                 </div>


//                                 <div className="card-body p-3">

//                                     {/* CUSTOM URL SEARCH IN SAME ROW */}

//                                     <div className="row g-2 align-items-center mb-4">

//                                         <div className="col-12 col-md-8">

//                                             <input
//                                                 type="text"
//                                                 className="form-control"
//                                                 placeholder="Search old URL or new URL"
//                                                 value={urlSearch}
//                                                 onChange={(e) =>
//                                                     setUrlSearch(e.target.value)
//                                                 }
//                                             />

//                                         </div>


//                                         <div className="col-12 col-md-4 text-md-end">

//                                             <span className="text-muted small">
//                                                 Showing {visibleUrlMappings.length} of{" "}
//                                                 {urlMappings.length} URL changes
//                                             </span>

//                                         </div>

//                                     </div>


//                                     {/* CUSTOM URL TABLE */}

//                                     {urlMappingLoading && !urlMappings.length ? (

//                                         <div className="text-center py-4">

//                                             <div
//                                                 className="spinner-border text-primary"
//                                                 role="status"
//                                             />

//                                         </div>

//                                     ) : (

//                                         <div className="table-responsive">

//                                             <table className="table table-hover align-middle border mb-0">

//                                                 <thead className="table-light">

//                                                     <tr>
//                                                         <th>SN</th>
//                                                         <th>Old URL</th>
//                                                         <th>New URL</th>
//                                                         <th>Redirect</th>
//                                                         <th>Status</th>
//                                                         <th className="text-end">
//                                                             Actions
//                                                         </th>
//                                                     </tr>

//                                                 </thead>


//                                                 <tbody>

//                                                     {visibleUrlMappings.length > 0 ? (

//                                                         visibleUrlMappings.map((item, index) => (

//                                                             <tr key={item.id}>

//                                                                 <td className="text-muted fw-bold">
//                                                                     {index + 1}
//                                                                 </td>

//                                                                 <td className="text-danger fw-semibold text-break">
//                                                                     {item.old_url}
//                                                                 </td>

//                                                                 <td className="text-success fw-semibold text-break">
//                                                                     {item.new_url}
//                                                                 </td>

//                                                                 <td>

//                                                                     <span
//                                                                         className={`badge ${
//                                                                             item.status_code === 301
//                                                                                 ? "bg-primary"
//                                                                                 : "bg-warning text-dark"
//                                                                         }`}
//                                                                     >
//                                                                         {item.status_code === 301
//                                                                             ? "301 Permanent"
//                                                                             : "302 Temporary"}
//                                                                     </span>

//                                                                 </td>

//                                                                 <td>

//                                                                     {item.is_active ? (

//                                                                         <span className="text-success fw-bold">
//                                                                             Active
//                                                                         </span>

//                                                                     ) : (

//                                                                         <span className="text-muted">
//                                                                             Inactive
//                                                                         </span>

//                                                                     )}

//                                                                 </td>

//                                                                 <td className="text-end text-nowrap">

//                                                                     <button
//                                                                         type="button"
//                                                                         onClick={() =>
//                                                                             editUrlMapping(item)
//                                                                         }
//                                                                         className="btn btn-sm btn-outline-primary me-2"
//                                                                         data-bs-toggle="modal"
//                                                                         data-bs-target="#urlMappingModal"
//                                                                     >
//                                                                         Edit
//                                                                     </button>

//                                                                     {canDelete && (

//                                                                         <button
//                                                                             type="button"
//                                                                             className="btn btn-sm btn-outline-danger"
//                                                                             onClick={() =>
//                                                                                 deleteUrlMapping(item.id)
//                                                                             }
//                                                                         >
//                                                                             Delete
//                                                                         </button>

//                                                                     )}

//                                                                 </td>

//                                                             </tr>

//                                                         ))

//                                                     ) : (

//                                                         <tr>

//                                                             <td
//                                                                 colSpan="6"
//                                                                 className="text-center text-muted py-5"
//                                                             >
//                                                                 {urlSearch.trim()
//                                                                     ? "No URL changes match your search."
//                                                                     : "No custom URL changes configured."}
//                                                             </td>

//                                                         </tr>

//                                                     )}

//                                                 </tbody>

//                                             </table>

//                                         </div>

//                                     )}

//                                 </div>

//                             </div>

//                         )}

//                     </div>

//                 </div>

//             </div>


//             {/* ==========================================
//                 CUSTOM URL MAPPING MODAL
//                 OUTSIDE CONDITIONAL SECTIONS
//             ========================================== */}

//             <div
//                 className="modal fade"
//                 id="urlMappingModal"
//                 tabIndex="-1"
//                 aria-hidden="true"
//             >

//                 <div className="modal-dialog modal-lg">

//                     <div className="modal-content">

//                         <form onSubmit={saveUrlMapping}>

//                             <div className="modal-header">

//                                 <h5 className="modal-title">
//                                     {selectedMappingId
//                                         ? "Edit URL Change"
//                                         : "Add URL Change"}
//                                 </h5>

//                                 <button
//                                     type="button"
//                                     className="btn-close"
//                                     data-bs-dismiss="modal"
//                                     aria-label="Close"
//                                 />

//                             </div>


//                             <div className="modal-body p-4 bg-light row g-3">

//                                 <div className="col-12">

//                                     <label className="form-label fw-bold">
//                                         Old URL *
//                                     </label>

//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="old_url"
//                                         value={urlMappingForm.old_url}
//                                         onChange={handleUrlMappingInput}
//                                         placeholder="/design-idea/gallery?id=83"
//                                         required
//                                     />

//                                     <small className="text-muted">
//                                         Use the current public path.
//                                         Query strings such as ?id=83 are supported.
//                                     </small>

//                                 </div>


//                                 <div className="col-12">

//                                     <label className="form-label fw-bold">
//                                         New URL *
//                                     </label>

//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="new_url"
//                                         value={urlMappingForm.new_url}
//                                         onChange={handleUrlMappingInput}
//                                         placeholder="/design-idea/balcony"
//                                         required
//                                     />

//                                     <small className="text-muted">
//                                         This URL will display the original page
//                                         content without exposing the old route.
//                                     </small>

//                                 </div>


//                                 {urlMappingStatus === "checking" && (

//                                     <div className="col-12">
//                                         <small className="text-muted">
//                                             Checking for duplicate URLs...
//                                         </small>
//                                     </div>

//                                 )}


//                                 {urlMappingStatus === "available" && (

//                                     <div className="col-12">
//                                         <small className="text-success fw-semibold">
//                                             Both URLs are available.
//                                         </small>
//                                     </div>

//                                 )}


//                                 {urlMappingStatus === "taken" && (

//                                     <div className="col-12">
//                                         <small className="text-danger fw-semibold">
//                                             Duplicate or conflicting URL mapping.
//                                             Choose another path.
//                                         </small>
//                                     </div>

//                                 )}


//                                 <div className="col-md-6">

//                                     <label className="form-label fw-bold">
//                                         Redirect Type
//                                     </label>

//                                     <select
//                                         className="form-select"
//                                         name="status_code"
//                                         value={urlMappingForm.status_code}
//                                         onChange={handleUrlMappingInput}
//                                     >

//                                         <option value={301}>
//                                             301 (Permanent)
//                                         </option>

//                                         <option value={302}>
//                                             302 (Temporary)
//                                         </option>

//                                     </select>

//                                 </div>


//                                 <div className="col-md-6 d-flex align-items-end">

//                                     <div className="form-check form-switch fs-5">

//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             name="is_active"
//                                             id="urlMappingActive"
//                                             checked={urlMappingForm.is_active}
//                                             onChange={handleUrlMappingInput}
//                                             disabled={!canPublish}
//                                         />

//                                         <label
//                                             className="form-check-label ms-2 fs-6"
//                                             htmlFor="urlMappingActive"
//                                         >
//                                             {canPublish
//                                                 ? "Active"
//                                                 : "Admin Publish Required"}
//                                         </label>

//                                     </div>

//                                 </div>


//                                 <div className="col-12">

//                                     <div className="alert alert-info small mb-0">
//                                         Parent path changes also apply to child URLs.
//                                         For an item-specific gallery change, include
//                                         the old ?id= value, for example:
//                                         /design-idea/gallery?id=83.
//                                     </div>

//                                 </div>

//                             </div>


//                             <div className="modal-footer">

//                                 <button
//                                     type="button"
//                                     id="urlMappingModalClose"
//                                     className="btn btn-secondary"
//                                     data-bs-dismiss="modal"
//                                 >
//                                     Close
//                                 </button>

//                                 <button
//                                     className="btn btn-primary"
//                                     type="submit"
//                                     disabled={
//                                         urlMappingStatus === "checking" ||
//                                         urlMappingStatus === "taken" ||
//                                         urlMappingStatus === "idle"
//                                     }
//                                 >
//                                     {selectedMappingId
//                                         ? "Update"
//                                         : "Save"}
//                                 </button>

//                             </div>

//                         </form>

//                     </div>

//                 </div>

//             </div>


//             {/* ==========================================
//                 ADD SLUG MODAL
//                 OUTSIDE CONDITIONAL SECTIONS
//             ========================================== */}

//             <div
//                 className="modal fade"
//                 id="addSlugModal"
//                 tabIndex="-1"
//                 aria-hidden="true"
//             >

//                 <div className="modal-dialog">

//                     <div className="modal-content">

//                         <form onSubmit={handleAddSubmit}>

//                             <div className="modal-header">

//                                 <h5 className="modal-title">
//                                     Add Slug
//                                 </h5>

//                                 <button
//                                     type="button"
//                                     className="btn-close"
//                                     data-bs-dismiss="modal"
//                                     aria-label="Close"
//                                 />

//                             </div>

//                             {renderFormBody(false)}

//                             <div className="modal-footer">

//                                 <button
//                                     type="button"
//                                     id="addSlugModalClose"
//                                     className="btn btn-secondary"
//                                     data-bs-dismiss="modal"
//                                 >
//                                     Close
//                                 </button>

//                                 <button
//                                     className="btn btn-primary"
//                                     type="submit"
//                                     disabled={saveDisabled}
//                                 >
//                                     Save
//                                 </button>

//                             </div>

//                         </form>

//                     </div>

//                 </div>

//             </div>


//             {/* ==========================================
//                 EDIT SLUG MODAL
//                 OUTSIDE CONDITIONAL SECTIONS
//             ========================================== */}

//             <div
//                 className="modal fade"
//                 id="editSlugModal"
//                 tabIndex="-1"
//                 aria-hidden="true"
//             >

//                 <div className="modal-dialog">

//                     <div className="modal-content">

//                         <form onSubmit={handleEditSubmit}>

//                             <div className="modal-header">

//                                 <h5 className="modal-title">
//                                     Edit Slug
//                                 </h5>

//                                 <button
//                                     type="button"
//                                     className="btn-close"
//                                     data-bs-dismiss="modal"
//                                     aria-label="Close"
//                                 />

//                             </div>

//                             {renderFormBody(true)}

//                             <div className="modal-footer">

//                                 <button
//                                     type="button"
//                                     id="editSlugModalClose"
//                                     className="btn btn-secondary"
//                                     data-bs-dismiss="modal"
//                                 >
//                                     Close
//                                 </button>

//                                 <button
//                                     className="btn btn-primary"
//                                     type="submit"
//                                     disabled={saveDisabled}
//                                 >
//                                     Update
//                                 </button>

//                             </div>

//                         </form>

//                     </div>

//                 </div>

//             </div>

//         </AuthMainLayout>
//     );
// };

// export default CmsSlugSettings;




// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";

// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// const initialUrlMappingState = {
//     old_url: "",
//     new_url: "",
//     status_code: 301,
//     is_active: true,
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message)
//         ? message.join(", ")
//         : message || fallback;
// };

// const CmsSlugSettings = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // All public URL changes, including gallery URLs, are managed here.
//     const [urlMappings, setUrlMappings] = useState([]);
//     const [urlMappingLoading, setUrlMappingLoading] = useState(false);
//     const [urlSearch, setUrlSearch] = useState("");

//     const [urlMappingForm, setUrlMappingForm] = useState({
//         ...initialUrlMappingState,
//         is_active: canPublish,
//     });
//     const [selectedMappingId, setSelectedMappingId] = useState(null);
//     const [urlMappingStatus, setUrlMappingStatus] = useState("idle");

//     // Original URLs let an existing mapping be saved when only its status
//     // or redirect code changes, without running a duplicate check against itself.
//     const [originalUrlMapping, setOriginalUrlMapping] = useState(null);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token =
//                 authToken ||
//                 (typeof window !== "undefined"
//                     ? localStorage.getItem("token")
//                     : "");

//             return {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//                 ...extra,
//             };
//         },
//         [authToken]
//     );

//     const fetchUrlMappings = useCallback(async () => {
//         setUrlMappingLoading(true);

//         try {
//             const response = await api.get("/redirects", authConfig());
//             setUrlMappings(
//                 (response.data || []).filter(
//                     (item) => item.is_url_rewrite === true || item.is_url_rewrite === 1
//                 )
//             );
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error fetching custom URL mappings.")
//             );
//         } finally {
//             setUrlMappingLoading(false);
//         }
//     }, [authConfig]);

//     useEffect(() => {
//         fetchUrlMappings();
//     }, [fetchUrlMappings]);

//     const isEditingUnchangedUrls = (() => {
//         if (!selectedMappingId || !originalUrlMapping) return false;

//         return (
//             urlMappingForm.old_url.trim() === originalUrlMapping.old_url.trim() &&
//             urlMappingForm.new_url.trim() === originalUrlMapping.new_url.trim()
//         );
//     })();

//     const openAddUrlMapping = () => {
//         setSelectedMappingId(null);
//         setOriginalUrlMapping(null);
//         setUrlMappingForm({
//             ...initialUrlMappingState,
//             is_active: canPublish,
//         });
//         setUrlMappingStatus("idle");
//     };

//     const handleUrlMappingInput = (event) => {
//         const { name, value, checked, type } = event.target;

//         setUrlMappingForm((previous) => ({
//             ...previous,
//             [name]:
//                 type === "checkbox"
//                     ? checked
//                     : name === "status_code"
//                         ? Number(value)
//                         : value,
//         }));
//     };

//     // Duplicate validation runs for new mappings and whenever an existing
//     // mapping's old/new URL is changed. It is skipped for status-only edits.
//     useEffect(() => {
//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (!oldUrl || !newUrl) {
//             setUrlMappingStatus("idle");
//             return;
//         }

//         const unchangedExistingMapping =
//             Boolean(selectedMappingId && originalUrlMapping) &&
//             oldUrl === originalUrlMapping.old_url.trim() &&
//             newUrl === originalUrlMapping.new_url.trim();

//         if (unchangedExistingMapping) {
//             setUrlMappingStatus("available");
//             return;
//         }

//         setUrlMappingStatus("checking");

//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             try {
//                 const params = {
//                     old_url: oldUrl,
//                     new_url: newUrl,
//                 };

//                 if (selectedMappingId) {
//                     params.excludeId = selectedMappingId;
//                 }

//                 const response = await api.get("/redirects/check", {
//                     ...authConfig(),
//                     params,
//                 });

//                 if (!cancelled) {
//                     setUrlMappingStatus(
//                         response.data?.available ? "available" : "taken"
//                     );
//                 }
//             } catch {
//                 if (!cancelled) {
//                     setUrlMappingStatus("error");
//                 }
//             }
//         }, 350);

//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [
//         urlMappingForm.old_url,
//         urlMappingForm.new_url,
//         selectedMappingId,
//         originalUrlMapping,
//         authConfig,
//     ]);

//     const saveUrlMapping = async (event) => {
//         event.preventDefault();

//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error(
//                 "Enter both URLs as internal paths beginning with /."
//             );
//         }

//         if (oldUrl === newUrl) {
//             return toast.error(
//                 "Old URL and new URL cannot be the same."
//             );
//         }

//         // When URLs are unchanged on an existing mapping, allow status-only
//         // or 301/302-only updates without waiting for /redirects/check.
//         if (!isEditingUnchangedUrls) {
//             if (urlMappingStatus === "taken") {
//                 return toast.error(
//                     "This URL mapping conflicts with an existing URL."
//                 );
//             }

//             if (urlMappingStatus === "checking") {
//                 return toast.info(
//                     "Please wait for the duplicate check to finish."
//                 );
//             }

//             if (urlMappingStatus !== "available") {
//                 return toast.error(
//                     "The URL availability could not be verified. Please check the URLs and try again."
//                 );
//             }
//         }

//         const statusCode = Number(urlMappingForm.status_code);
//         if (![301, 302].includes(statusCode)) {
//             return toast.error("Redirect type must be 301 or 302.");
//         }

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: statusCode,
//             is_active: canPublish ? urlMappingForm.is_active : false,
//             is_url_rewrite: true,
//         };

//         try {
//             if (!canPublish) {
//                 toast.info(getPublishWorkflowMessage("This URL mapping"));
//             }

//             if (selectedMappingId) {
//                 await api.patch(
//                     `/redirects/${selectedMappingId}`,
//                     payload,
//                     authConfig()
//                 );
//                 toast.success("URL mapping updated successfully.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL mapping created successfully.");
//             }

//             await fetchUrlMappings();
//             document.getElementById("urlMappingModalClose")?.click();
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Unable to save this URL mapping.")
//             );
//         }
//     };

//     const editUrlMapping = (item) => {
//         const original = {
//             old_url: String(item.old_url || ""),
//             new_url: String(item.new_url || ""),
//         };

//         setSelectedMappingId(item.id);
//         setOriginalUrlMapping(original);
//         setUrlMappingForm({
//             ...original,
//             status_code: Number(item.status_code) === 302 ? 302 : 301,
//             is_active: canPublish
//                 ? item.is_active !== false && item.is_active !== 0
//                 : false,
//         });

//         // The currently stored URLs are already valid for this record.
//         // This enables Update immediately when only status changes.
//         setUrlMappingStatus("available");
//     };

//     const deleteUrlMapping = async (id) => {
//         if (!canDelete) {
//             toast.error(
//                 getDeletePermissionMessage("this URL mapping")
//             );
//             return;
//         }

//         if (
//             !window.confirm(
//                 "Delete this URL mapping? The old URL will stop redirecting and the new URL will stop rewriting to the original page."
//             )
//         ) {
//             return;
//         }

//         try {
//             await api.delete(`/redirects/${id}`, authConfig());
//             await fetchUrlMappings();
//             toast.success("URL mapping deleted.");
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Failed to delete URL mapping.")
//             );
//         }
//     };

//     const visibleUrlMappings = urlMappings.filter((item) => {
//         const query = urlSearch.trim().toLowerCase();
//         if (!query) return true;

//         return (
//             String(item.old_url || "").toLowerCase().includes(query) ||
//             String(item.new_url || "").toLowerCase().includes(query)
//         );
//     });

//     const oldUrlValue = urlMappingForm.old_url.trim();
//     const newUrlValue = urlMappingForm.new_url.trim();
//     const canSaveUrlMapping =
//         Boolean(oldUrlValue && newUrlValue) &&
//         (isEditingUnchangedUrls || urlMappingStatus === "available");

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5 px-4">
//                 {(!canPublish || !canDelete) && (
//                     <div className="alert alert-info">
//                         Editors can stage URL changes here. Publishing and delete access
//                         can be granted separately by an admin.
//                     </div>
//                 )}

//                 <div className="card border shadow-sm">
//                     <div className="card-header bg-light py-3">
//                         <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
//                             <div className="flex-grow-1" style={{ minWidth: 0 }}>
//                                 <h2 className="h4 mb-1">Custom URL Changes</h2>
//                                 <p className="small text-muted mb-0">
//                                     Change any public page path, including gallery pages
//                                     and parent pages such as /product. Child URLs can
//                                     follow parent path changes automatically.
//                                 </p>
//                             </div>

//                             <button
//                                 type="button"
//                                 onClick={openAddUrlMapping}
//                                 className="btn btn-primary px-4 flex-shrink-0 ms-md-auto"
//                                 data-bs-toggle="modal"
//                                 data-bs-target="#urlMappingModal"
//                             >
//                                 + Add URL Change
//                             </button>
//                         </div>
//                     </div>

//                     <div className="card-body p-3">
//                                 <div className="row g-2 align-items-center mb-4">
//                                     <div className="col-12 col-md-8">
//                                         <input
//                                             type="text"
//                                             className="form-control"
//                                             placeholder="Search old URL or new URL"
//                                             value={urlSearch}
//                                             onChange={(event) => setUrlSearch(event.target.value)}
//                                         />
//                                     </div>
//                                     <div className="col-12 col-md-4 text-md-end">
//                                         <span className="text-muted small">
//                                             Showing {visibleUrlMappings.length} of {urlMappings.length} URL changes
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {urlMappingLoading && !urlMappings.length ? (
//                                     <div className="text-center py-4">
//                                         <div className="spinner-border text-primary" role="status" />
//                                     </div>
//                                 ) : (
//                                     <div className="table-responsive">
//                                         <table className="table table-hover align-middle border mb-0">
//                                             <thead className="table-light">
//                                                 <tr>
//                                                     <th>SN</th>
//                                                     <th>Old URL</th>
//                                                     <th>New URL</th>
//                                                     <th>Redirect</th>
//                                                     <th>Status</th>
//                                                     <th className="text-end">Actions</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {visibleUrlMappings.length > 0 ? (
//                                                     visibleUrlMappings.map((item, index) => (
//                                                         <tr key={item.id}>
//                                                             <td className="text-muted fw-bold">{index + 1}</td>
//                                                             <td className="text-danger fw-semibold text-break">{item.old_url}</td>
//                                                             <td className="text-success fw-semibold text-break">{item.new_url}</td>
//                                                             <td>
//                                                                 <span
//                                                                     className={`badge ${
//                                                                         Number(item.status_code) === 301
//                                                                             ? "bg-primary"
//                                                                             : "bg-warning text-dark"
//                                                                     }`}
//                                                                 >
//                                                                     {Number(item.status_code) === 301
//                                                                         ? "301 Permanent"
//                                                                         : "302 Temporary"}
//                                                                 </span>
//                                                             </td>
//                                                             <td>
//                                                                 {item.is_active === true || item.is_active === 1 ? (
//                                                                     <span className="text-success fw-bold">Active</span>
//                                                                 ) : (
//                                                                     <span className="text-muted">Inactive</span>
//                                                                 )}
//                                                             </td>
//                                                             <td className="text-end text-nowrap">
//                                                                 <button
//                                                                     type="button"
//                                                                     onClick={() => editUrlMapping(item)}
//                                                                     className="btn btn-sm btn-outline-primary me-2"
//                                                                     data-bs-toggle="modal"
//                                                                     data-bs-target="#urlMappingModal"
//                                                                 >
//                                                                     Edit
//                                                                 </button>
//                                                                 {canDelete && (
//                                                                     <button
//                                                                         type="button"
//                                                                         className="btn btn-sm btn-outline-danger"
//                                                                         onClick={() => deleteUrlMapping(item.id)}
//                                                                     >
//                                                                         Delete
//                                                                     </button>
//                                                                 )}
//                                                             </td>
//                                                         </tr>
//                                                     ))
//                                                 ) : (
//                                                     <tr>
//                                                         <td colSpan="6" className="text-center text-muted py-5">
//                                                             {urlSearch.trim()
//                                                                 ? "No URL changes match your search."
//                                                                 : "No custom URL changes configured."}
//                                                         </td>
//                                                     </tr>
//                                                 )}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 )}
//                     </div>
//                 </div>
//             </div>

//             {/* Single modal for creating and editing all public URL mappings. */}
//             <div className="modal fade" id="urlMappingModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <form onSubmit={saveUrlMapping}>
//                             <div className="modal-header">
//                                 <h5 className="modal-title">
//                                     {selectedMappingId ? "Edit URL Change" : "Add URL Change"}
//                                 </h5>
//                                 <button
//                                     type="button"
//                                     className="btn-close"
//                                     data-bs-dismiss="modal"
//                                     aria-label="Close"
//                                 />
//                             </div>

//                             <div className="modal-body p-4 bg-light row g-3">
//                                 <div className="col-12">
//                                     <label className="form-label fw-bold">Old URL *</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="old_url"
//                                         value={urlMappingForm.old_url}
//                                         onChange={handleUrlMappingInput}
//                                         placeholder="/design-idea/gallery?id=83"
//                                         required
//                                     />
//                                     <small className="text-muted">
//                                         Enter the current public path. Query strings such as ?id=83 are supported.
//                                     </small>
//                                 </div>

//                                 <div className="col-12">
//                                     <label className="form-label fw-bold">New URL *</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="new_url"
//                                         value={urlMappingForm.new_url}
//                                         onChange={handleUrlMappingInput}
//                                         placeholder="/design-idea/balcony"
//                                         required
//                                     />
//                                     <small className="text-muted">
//                                         The new public path will serve the mapped page content.
//                                     </small>
//                                 </div>

//                                 {urlMappingStatus === "checking" && (
//                                     <div className="col-12">
//                                         <small className="text-muted">Checking for duplicate URLs...</small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "available" && (
//                                     <div className="col-12">
//                                         <small className="text-success fw-semibold">
//                                             {isEditingUnchangedUrls
//                                                 ? "Existing URL mapping is valid. You can update its status or redirect type."
//                                                 : "Both URLs are available."}
//                                         </small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "taken" && (
//                                     <div className="col-12">
//                                         <small className="text-danger fw-semibold">
//                                             Duplicate or conflicting URL mapping. Choose another path.
//                                         </small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "error" && (
//                                     <div className="col-12">
//                                         <small className="text-danger fw-semibold">
//                                             Could not verify URL availability. Check the backend connection and try again.
//                                         </small>
//                                     </div>
//                                 )}

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Redirect Type</label>
//                                     <select
//                                         className="form-select"
//                                         name="status_code"
//                                         value={urlMappingForm.status_code}
//                                         onChange={handleUrlMappingInput}
//                                     >
//                                         <option value={301}>301 (Permanent)</option>
//                                         <option value={302}>302 (Temporary)</option>
//                                     </select>
//                                 </div>

//                                 <div className="col-md-6 d-flex align-items-end">
//                                     <div className="form-check form-switch fs-5">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             name="is_active"
//                                             id="urlMappingActive"
//                                             checked={Boolean(urlMappingForm.is_active)}
//                                             onChange={handleUrlMappingInput}
//                                             disabled={!canPublish}
//                                         />
//                                         <label
//                                             className="form-check-label ms-2 fs-6"
//                                             htmlFor="urlMappingActive"
//                                         >
//                                             {canPublish ? "Active" : "Admin Publish Required"}
//                                         </label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12">
//                                     <div className="alert alert-info small mb-0">
//                                         Parent path changes can also apply to child URLs. For an item-specific gallery change,
//                                         include the old ?id= value, for example /design-idea/gallery?id=83.
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="modal-footer">
//                                 <button
//                                     type="button"
//                                     id="urlMappingModalClose"
//                                     className="btn btn-secondary"
//                                     data-bs-dismiss="modal"
//                                 >
//                                     Close
//                                 </button>
//                                 <button
//                                     className="btn btn-primary"
//                                     type="submit"
//                                     disabled={!canSaveUrlMapping}
//                                 >
//                                     {selectedMappingId ? "Update" : "Save"}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsSlugSettings;



// "use client";

// import React, {
//     useState,
//     useEffect,
//     useCallback,
//     useMemo
// } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { cityUrlMap } from "@/utils/cityRoutes";

// const SITE_URL = "https://hcinterior.in";

// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// const initialUrlMappingState = {
//     old_url: "",
//     new_url: "",
//     status_code: 301,
//     is_active: true,
// };

// const errMsg = (error, fallback) => {
//     const message = error?.response?.data?.message;
//     return Array.isArray(message)
//         ? message.join(", ")
//         : message || fallback;
// };

// const normalizeOptionPath = (value) => {
//     if (!value || typeof value !== "string") return null;

//     try {
//         const parsed = new URL(value.trim(), SITE_URL);
//         if (!["hcinterior.in", "www.hcinterior.in"].includes(parsed.hostname.toLowerCase())) {
//             return null;
//         }

//         const pathname = parsed.pathname.replace(/\/{2,}/g, "/");
//         const safePath = pathname.length > 1 ? pathname.replace(/\/$/, "") : "/";
//         const firstSegment = safePath.split("/").filter(Boolean)[0]?.toLowerCase();

//         if (["cms", "dashboard", "api", "_next"].includes(firstSegment)) return null;
//         return `${safePath}${parsed.search}`;
//     } catch {
//         return null;
//     }
// };

// const labelFromPath = (path) => {
//     const pathname = String(path || "").split("?")[0];
//     const last = pathname.split("/").filter(Boolean).pop() || "Home";
//     return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
// };

// const isEnabled = (value) => value === true || value === 1 || value === "1";
// const isPublished = (value) =>
//     isEnabled(value) || ["published", "active", "publish", "live", "approved"].includes(
//         String(value || "").trim().toLowerCase()
//     );

// // Existing sub-city links used by the public Services Detail page. SEO route
// // records are also loaded below, so this list acts as a safe fallback if a
// // sub-city URL has not yet been added to the SEO table.
// const SUBCITY_PAGE_URLS = [
//     "/interior-designers-in-noida-sector-150",
//     "/interior-designers-in-noida-sector-137",
//     "/interior-designers-in-noida-sector-74",
//     "/interior-designers-in-noida-sector-75",
//     "/interior-designers-in-noida-sector-143",
//     "/interior-designers-in-noida-sector-104",
//     "/interior-designers-in-noida-sector-50",
//     "/interior-designers-in-noida-sector-93a",
//     "/interior-designers-in-noida-sector-128",
//     "/interior-designers-in-noida-sector-44",
//     "/interior-designers-in-gurgaon-golf-course-road",
//     "/interior-designers-in-gurgaon-dlf-phase-1",
//     "/interior-designers-in-gurgaon-dlf-phase-5",
//     "/interior-designers-in-gurgaon-sector-56",
//     "/interior-designers-in-gurgaon-sector-65",
//     "/interior-designers-in-gurgaon-sohna-road",
//     "/interior-designers-in-gurgaon-sector-54",
//     "/interior-designers-in-gurgaon-sector-57",
//     "/interior-designers-in-delhi-vasant-vihar",
//     "/interior-designers-in-dwarka",
//     "/interior-designers-in-delhi-south-extension",
//     "/interior-designers-in-delhi-greater-kailash",
//     "/interior-designers-in-delhi-defence-colony",
//     "/interior-designers-in-delhi-hauz-khas",
//     "/interior-designers-in-delhi-punjabi-bagh",
//     "/interior-designers-in-delhi-rohini",
//     "/interior-designers-in-delhi-janakpuri",
// ];

// const applyActiveParentMappings = (path, mappings) => {
//     let current = normalizeOptionPath(path);
//     if (!current) return path;

//     const seen = new Set();
//     for (let hop = 0; hop < 10; hop += 1) {
//         const parsedCurrent = new URL(current, SITE_URL);
//         const match = (mappings || [])
//             .filter((item) => isEnabled(item.is_active))
//             .map((item) => ({
//                 item,
//                 oldUrl: normalizeOptionPath(item.old_url),
//                 newUrl: normalizeOptionPath(item.new_url),
//             }))
//             .filter(({ oldUrl, newUrl }) =>
//                 oldUrl && newUrl && !oldUrl.includes("?") && !newUrl.includes("?")
//             )
//             .sort((a, b) => b.oldUrl.length - a.oldUrl.length)
//             .find(({ oldUrl }) => {
//                 const oldPath = new URL(oldUrl, SITE_URL).pathname;
//                 return parsedCurrent.pathname === oldPath ||
//                     (oldPath !== "/" && parsedCurrent.pathname.startsWith(`${oldPath}/`));
//             });

//         if (!match) break;

//         const oldPath = new URL(match.oldUrl, SITE_URL).pathname;
//         const newUrl = new URL(match.item.new_url, SITE_URL);
//         const suffix = parsedCurrent.pathname === oldPath
//             ? ""
//             : parsedCurrent.pathname.slice(oldPath.length);
//         newUrl.pathname = `${newUrl.pathname.replace(/\/$/, "")}${suffix}`.replace(/\/{2,}/g, "/");

//         for (const [key, value] of parsedCurrent.searchParams.entries()) {
//             if (!newUrl.searchParams.has(key)) newUrl.searchParams.append(key, value);
//         }

//         const next = `${newUrl.pathname}${newUrl.search}`;
//         if (seen.has(next)) break;
//         seen.add(next);
//         current = next;
//     }

//     return current;
// };

// const URL_PAGE_CATEGORIES = [
//     { value: "blogs", label: "Blog Pages" },
//     { value: "cities", label: "City Pages" },
//     { value: "subcities", label: "Sub-city Pages" },
//     { value: "galleries", label: "Gallery Pages" },
//     { value: "custom", label: "Custom URL Change" },
// ];

// const getUrlCategory = (value) => {
//     const path = String(value || "").split("?")[0].toLowerCase();
//     if (path.startsWith("/blog/")) return "blogs";
//     if (SUBCITY_PAGE_URLS.includes(path)) return "subcities";
//     if (/^\/interior-designers-in-/.test(path) || /^\/best-interior-designers-in-/.test(path)) return "cities";
//     if (/\/(?:project-)?gallery(?:\/|$)/.test(path) || /^\/experience-center\//.test(path)) return "galleries";
//     return "custom";
// };

// const CmsSlugSettings = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete } = getCmsAccess(user);

//     // All public URL changes, including gallery URLs, are managed here.
//     const [urlMappings, setUrlMappings] = useState([]);
//     const [routeParentMappings, setRouteParentMappings] = useState([]);
//     const [urlMappingLoading, setUrlMappingLoading] = useState(false);
//     const [urlSearch, setUrlSearch] = useState("");

//     // Existing public page routes for the Old URL / New URL selectors.
//     const [routeCatalog, setRouteCatalog] = useState([]);
//     const [galleryRouteCatalog, setGalleryRouteCatalog] = useState([]);
//     const [routeCatalogLoading, setRouteCatalogLoading] = useState(false);
//     const [oldUrlCategory, setOldUrlCategory] = useState("galleries");
//     const [selectedOldUrlOption, setSelectedOldUrlOption] = useState("");
//     // Gallery URLs are ID-based. Keep the gallery type separate from the item ID
//     // so IDs are never guessed across different gallery collections.
//     const [selectedGalleryType, setSelectedGalleryType] = useState("");
//     const [galleryItemId, setGalleryItemId] = useState("");

//     const [urlMappingForm, setUrlMappingForm] = useState({
//         ...initialUrlMappingState,
//         is_active: canPublish,
//     });
//     const [selectedMappingId, setSelectedMappingId] = useState(null);
//     const [urlMappingStatus, setUrlMappingStatus] = useState("idle");

//     // Original URLs let an existing mapping be saved when only its status
//     // or redirect code changes, without running a duplicate check against itself.
//     const [originalUrlMapping, setOriginalUrlMapping] = useState(null);

//     const authConfig = useCallback(
//         (extra = {}) => {
//             const token =
//                 authToken ||
//                 (typeof window !== "undefined"
//                     ? localStorage.getItem("token")
//                     : "");

//             return {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//                 ...extra,
//             };
//         },
//         [authToken]
//     );

//     const fetchUrlMappings = useCallback(async () => {
//         setUrlMappingLoading(true);

//         try {
//             const response = await api.get("/redirects", authConfig());
//             const rows = response.data || [];
//             setUrlMappings(
//                 rows.filter((item) => isEnabled(item.is_url_rewrite))
//             );
//             // Parent route catalogue also follows active legacy path redirects.
//             // These are not shown as Custom URL Change records unless they are
//             // marked is_url_rewrite, but they still define the current public path.
//             setRouteParentMappings(
//                 rows.filter((item) => isEnabled(item.is_active))
//             );
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Error fetching custom URL mappings.")
//             );
//         } finally {
//             setUrlMappingLoading(false);
//         }
//     }, [authConfig]);

//     const fetchRouteCatalog = useCallback(async () => {
//         setRouteCatalogLoading(true);

//         try {
//             // Only fetch the four requested public content types.
//             // Basic CMS pages, generic CMS pages and SEO-only routes are intentionally excluded.
//             const endpoints = [
//                 api.get("/cms-blog", authConfig()),
//                 api.get("/cms-city", authConfig()),
//                 api.get("/slug-edit", authConfig()),
//                 api.get("/slug-edit/types", authConfig()),
//             ];

//             const results = await Promise.allSettled(endpoints);
//             const dataAt = (index) =>
//                 results[index]?.status === "fulfilled"
//                     ? results[index].value?.data
//                     : [];

//             const blogs = Array.isArray(dataAt(0)) ? dataAt(0) : [];
//             const cities = Array.isArray(dataAt(1)) ? dataAt(1) : [];
//             const slugRows = Array.isArray(dataAt(2)) ? dataAt(2) : [];
//             const pageTypes = Array.isArray(dataAt(3)) ? dataAt(3) : [];

//             const options = new Map();
//             const galleryRoutes = new Map();
//             const addOption = (rawPath, label, category) => {
//                 const value = normalizeOptionPath(rawPath);
//                 if (!value) return;
//                 const key = `${category}:${value}`;
//                 if (options.has(key)) return;
//                 options.set(key, {
//                     value,
//                     label: label || labelFromPath(value),
//                     category,
//                 });
//             };
//             const addGalleryRoute = (entityType, rawBasePath) => {
//                 const basePath = normalizeOptionPath(rawBasePath);
//                 if (!entityType || !basePath) return;
//                 const cleanType = String(entityType)
//                     .replace(/^center~/, "")
//                     .replace(/-gallery$/, "")
//                     .replace(/-project$/, "");
//                 const label = cleanType
//                     .replace(/-/g, " ")
//                     .replace(/\b\w/g, (letter) => letter.toUpperCase());
//                 galleryRoutes.set(entityType, {
//                     entityType,
//                     basePath,
//                     label: label || entityType,
//                 });
//             };

//             // Blog selector: show only live blog paths. If the API response
//             // does not expose a status field, retain the row as the endpoint
//             // may already return published records only.
//             for (const blog of blogs) {
//                 const rawStatus = blog?.status ?? blog?.publish_status ?? blog?.isActive ?? blog?.is_active;
//                 const hasStatus = rawStatus !== undefined && rawStatus !== null && rawStatus !== "";
//                 if (hasStatus && !isPublished(rawStatus)) continue;

//                 const rawSlug = blog?.seo_content?.slug || blog?.slug;
//                 if (!rawSlug) continue;
//                 const cleanSlug = String(rawSlug)
//                     .trim()
//                     .replace(/^\/+/, "")
//                     .replace(/^blog\//i, "");
//                 if (!cleanSlug) continue;
//                 addOption(`/blog/${cleanSlug}`, blog?.title || blog?.blog_title || labelFromPath(cleanSlug), "blogs");
//             }

//             // Main city pages: retain the established cityUrlMap route contract.
//             for (const city of cities) {
//                 const cityType = String(city?.city_type || "").trim();
//                 if (!cityType) continue;
//                 const key = cityType.toLowerCase();
//                 const fallback = `/interior-designers-in-${key.replace(/_/g, "-")}`;
//                 const path = cityUrlMap[key] || cityUrlMap[cityType] || fallback;
//                 addOption(path, city?.main_title || labelFromPath(path), "cities");
//             }

//             // Sub-city pages: use the existing public Services Detail route list.
//             for (const path of SUBCITY_PAGE_URLS) {
//                 addOption(path, labelFromPath(path), "subcities");
//             }

//             // Gallery collections are route types, not individual pages.
//             // The editor asks for a collection + numeric item ID, then builds
//             // its real legacy URL as <gallery-base>?id=<itemId>.
//             const typeMap = new Map(
//                 pageTypes
//                     .filter((type) => type?.type && type?.basePath)
//                     .map((type) => [type.type, type.basePath])
//             );

//             for (const type of pageTypes) {
//                 if (!type?.type || !type?.basePath) continue;
//                 addGalleryRoute(type.type, type.basePath);
//             }

//             // Preserve generated Experience Centre gallery routes whose types
//             // are created dynamically and may not appear in /slug-edit/types.
//             for (const row of slugRows) {
//                 const entityType = String(row?.entityType || "");
//                 let base = typeMap.get(entityType) || "";
//                 if (!base && entityType.startsWith("center~")) {
//                     const center = entityType.slice("center~".length);
//                     base = `/experience-center/${center}/gallery`;
//                 } else if (!base && /^experience-center-.+-gallery$/.test(entityType)) {
//                     base = `/${entityType.slice(0, -8)}/gallery`;
//                 }
//                 if (base) addGalleryRoute(entityType, base);
//             }

//             setRouteCatalog(Array.from(options.values()).sort((a, b) =>
//                 `${a.category}:${a.label}`.localeCompare(`${b.category}:${b.label}`)
//             ));
//             setGalleryRouteCatalog(Array.from(galleryRoutes.values()).sort((a, b) =>
//                 a.label.localeCompare(b.label)
//             ));
//         } catch (error) {
//             console.error("Could not load selectable page URLs:", error);
//             setRouteCatalog([]);
//             setGalleryRouteCatalog([]);
//         } finally {
//             setRouteCatalogLoading(false);
//         }
//     }, [authConfig]);

//     useEffect(() => {
//         fetchUrlMappings();
//         fetchRouteCatalog();
//     }, [fetchUrlMappings, fetchRouteCatalog]);

//     const isEditingUnchangedUrls = (() => {
//         if (!selectedMappingId || !originalUrlMapping) return false;

//         return (
//             urlMappingForm.old_url.trim() === originalUrlMapping.old_url.trim() &&
//             urlMappingForm.new_url.trim() === originalUrlMapping.new_url.trim()
//         );
//     })();

//     const openAddUrlMapping = () => {
//         setSelectedMappingId(null);
//         setOriginalUrlMapping(null);
//         setOldUrlCategory("galleries");
//         setSelectedOldUrlOption("");
//         setSelectedGalleryType("");
//         setGalleryItemId("");
//         setUrlMappingForm({
//             ...initialUrlMappingState,
//             is_active: canPublish,
//         });
//         setUrlMappingStatus("idle");
//     };

//     const handleUrlMappingInput = (event) => {
//         const { name, value, checked, type } = event.target;

//         setUrlMappingForm((previous) => ({
//             ...previous,
//             [name]:
//                 type === "checkbox"
//                     ? checked
//                     : name === "status_code"
//                         ? Number(value)
//                         : value,
//         }));

//         if (name === "old_url") {
//             setSelectedOldUrlOption("");
//         }
//     };

//     // Duplicate validation runs for new mappings and whenever an existing
//     // mapping's old/new URL is changed. It is skipped for status-only edits.
//     useEffect(() => {
//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (!oldUrl || !newUrl) {
//             setUrlMappingStatus("idle");
//             return;
//         }

//         const unchangedExistingMapping =
//             Boolean(selectedMappingId && originalUrlMapping) &&
//             oldUrl === originalUrlMapping.old_url.trim() &&
//             newUrl === originalUrlMapping.new_url.trim();

//         if (unchangedExistingMapping) {
//             setUrlMappingStatus("available");
//             return;
//         }

//         setUrlMappingStatus("checking");

//         let cancelled = false;
//         const timer = setTimeout(async () => {
//             try {
//                 const params = {
//                     old_url: oldUrl,
//                     new_url: newUrl,
//                 };

//                 if (selectedMappingId) {
//                     params.excludeId = selectedMappingId;
//                 }

//                 const response = await api.get("/redirects/check", {
//                     ...authConfig(),
//                     params,
//                 });

//                 if (!cancelled) {
//                     setUrlMappingStatus(
//                         response.data?.available ? "available" : "taken"
//                     );
//                 }
//             } catch {
//                 if (!cancelled) {
//                     setUrlMappingStatus("error");
//                 }
//             }
//         }, 350);

//         return () => {
//             cancelled = true;
//             clearTimeout(timer);
//         };
//     }, [
//         urlMappingForm.old_url,
//         urlMappingForm.new_url,
//         selectedMappingId,
//         originalUrlMapping,
//         authConfig,
//     ]);

//     const saveUrlMapping = async (event) => {
//         event.preventDefault();

//         const oldUrl = urlMappingForm.old_url.trim();
//         const newUrl = urlMappingForm.new_url.trim();

//         if (!oldUrl.startsWith("/") || !newUrl.startsWith("/")) {
//             return toast.error(
//                 "Enter both URLs as internal paths beginning with /."
//             );
//         }

//         if (oldUrl === newUrl) {
//             return toast.error(
//                 "Old URL and new URL cannot be the same."
//             );
//         }

//         // When URLs are unchanged on an existing mapping, allow status-only
//         // or 301/302-only updates without waiting for /redirects/check.
//         if (!isEditingUnchangedUrls) {
//             if (urlMappingStatus === "taken") {
//                 return toast.error(
//                     "This URL mapping conflicts with an existing URL."
//                 );
//             }

//             if (urlMappingStatus === "checking") {
//                 return toast.info(
//                     "Please wait for the duplicate check to finish."
//                 );
//             }

//             if (urlMappingStatus !== "available") {
//                 return toast.error(
//                     "The URL availability could not be verified. Please check the URLs and try again."
//                 );
//             }
//         }

//         const statusCode = Number(urlMappingForm.status_code);
//         if (![301, 302].includes(statusCode)) {
//             return toast.error("Redirect type must be 301 or 302.");
//         }

//         const payload = {
//             old_url: oldUrl,
//             new_url: newUrl,
//             status_code: statusCode,
//             is_active: canPublish ? urlMappingForm.is_active : false,
//             is_url_rewrite: true,
//         };

//         try {
//             if (!canPublish) {
//                 toast.info(getPublishWorkflowMessage("This URL mapping"));
//             }

//             if (selectedMappingId) {
//                 await api.patch(
//                     `/redirects/${selectedMappingId}`,
//                     payload,
//                     authConfig()
//                 );
//                 toast.success("URL mapping updated successfully.");
//             } else {
//                 await api.post("/redirects", payload, authConfig());
//                 toast.success("URL mapping created successfully.");
//             }

//             await fetchUrlMappings();
//             document.getElementById("urlMappingModalClose")?.click();
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Unable to save this URL mapping.")
//             );
//         }
//     };

//     const editUrlMapping = (item) => {
//         const original = {
//             old_url: String(item.old_url || ""),
//             new_url: String(item.new_url || ""),
//         };

//         const category = getUrlCategory(original.old_url);
//         setSelectedMappingId(item.id);
//         setOriginalUrlMapping(original);
//         setOldUrlCategory(category);
//         setSelectedOldUrlOption(category === "galleries" ? "" : original.old_url);

//         if (category === "galleries") {
//             try {
//                 const parsedOldUrl = new URL(original.old_url, SITE_URL);
//                 const itemId = parsedOldUrl.searchParams.get("id") || "";
//                 const oldPath = parsedOldUrl.pathname.replace(/\/$/, "") || "/";
//                 const matchedGallery = galleryRouteCatalog.find((route) => {
//                     const currentBase = applyActiveParentMappings(route.basePath, routeParentMappings);
//                     const currentPath = new URL(currentBase, SITE_URL).pathname.replace(/\/$/, "") || "/";
//                     const historicalPath = new URL(route.basePath, SITE_URL).pathname.replace(/\/$/, "") || "/";
//                     return currentPath === oldPath || historicalPath === oldPath;
//                 });
//                 setSelectedGalleryType(matchedGallery?.entityType || "");
//                 setGalleryItemId(itemId);
//             } catch {
//                 setSelectedGalleryType("");
//                 setGalleryItemId("");
//             }
//         } else {
//             setSelectedGalleryType("");
//             setGalleryItemId("");
//         }

//         setUrlMappingForm({
//             ...original,
//             status_code: Number(item.status_code) === 302 ? 302 : 301,
//             is_active: canPublish
//                 ? item.is_active !== false && item.is_active !== 0
//                 : false,
//         });

//         // The currently stored URLs are already valid for this record.
//         // This enables Update immediately when only status changes.
//         setUrlMappingStatus("available");
//     };

//     const deleteUrlMapping = async (id) => {
//         if (!canDelete) {
//             toast.error(
//                 getDeletePermissionMessage("this URL mapping")
//             );
//             return;
//         }

//         if (
//             !window.confirm(
//                 "Delete this URL mapping? The old URL will stop redirecting and the new URL will stop rewriting to the original page."
//             )
//         ) {
//             return;
//         }

//         try {
//             await api.delete(`/redirects/${id}`, authConfig());
//             await fetchUrlMappings();
//             toast.success("URL mapping deleted.");
//         } catch (error) {
//             toast.error(
//                 errMsg(error, "Failed to delete URL mapping.")
//             );
//         }
//     };

//     const visibleUrlMappings = urlMappings.filter((item) => {
//         const query = urlSearch.trim().toLowerCase();
//         if (!query) return true;

//         return (
//             String(item.old_url || "").toLowerCase().includes(query) ||
//             String(item.new_url || "").toLowerCase().includes(query)
//         );
//     });

//     const currentRouteOptions = routeCatalog.map((option) => {
//         const value = applyActiveParentMappings(option.value, routeParentMappings);
//         return value ? { ...option, value } : null;
//     }).filter(Boolean);

//     const oldUrlOptions = oldUrlCategory === "custom" || oldUrlCategory === "galleries"
//         ? []
//         : currentRouteOptions.filter((option) => option.category === oldUrlCategory);

//     // const galleryRouteOptions = galleryRouteCatalog.map((route) => ({
//     //     ...route,
//     //     currentBasePath: applyActiveParentMappings(route.basePath, routeParentMappings),
//     // })).filter((route) => Boolean(route.currentBasePath));

//     // Memoize the derived options so the effect only reacts
// // when the gallery catalogue or parent mappings change.
// const galleryRouteOptions = useMemo(
//     () => galleryRouteCatalog.map((route) => ({
//         ...route,
//         currentBasePath: applyActiveParentMappings(
//             route.basePath,
//             routeParentMappings
//         ),
//     })).filter((route) => Boolean(route.currentBasePath)),
//     [galleryRouteCatalog, routeParentMappings]
// );

//     const selectedGalleryRoute = galleryRouteOptions.find(
//         (route) => route.entityType === selectedGalleryType
//     );

//     const makeGalleryOldUrl = (route, idValue) => {
//         const cleanId = String(idValue || "").trim();
//         if (!route || !/^\d+$/.test(cleanId) || Number(cleanId) < 1) return "";
//         const base = normalizeOptionPath(route.currentBasePath || route.basePath);
//         if (!base) return "";
//         const parsedBase = new URL(base, SITE_URL);
//         return `${parsedBase.pathname.replace(/\/$/, "")}?id=${encodeURIComponent(cleanId)}`;
//     };

//     // Rebuild the generated Old URL if active parent mappings finish loading
//     // after the user has already selected a gallery type and entered its ID.
//     useEffect(() => {
//         if (oldUrlCategory !== "galleries" || selectedMappingId) return;
//         const route = galleryRouteOptions.find((item) => item.entityType === selectedGalleryType);
//         const generatedOldUrl = makeGalleryOldUrl(route, galleryItemId);
//         setUrlMappingForm((previous) =>
//             previous.old_url === generatedOldUrl
//                 ? previous
//                 : { ...previous, old_url: generatedOldUrl }
//         );
//     }, [
//         oldUrlCategory,
//         selectedMappingId,
//         selectedGalleryType,
//         galleryItemId,
//         galleryRouteOptions,
//     ]);

//     const pickOldUrl = (value) => {
//         setSelectedOldUrlOption(value);
//         if (!value) return;
//         setUrlMappingForm((previous) => ({ ...previous, old_url: value }));
//     };

//     const changeGalleryType = (entityType) => {
//         setSelectedGalleryType(entityType);
//         const route = galleryRouteOptions.find((item) => item.entityType === entityType);
//         const generatedOldUrl = makeGalleryOldUrl(route, galleryItemId);
//         setUrlMappingForm((previous) => ({ ...previous, old_url: generatedOldUrl }));
//         setUrlMappingStatus("idle");
//     };

//     const changeGalleryItemId = (value) => {
//         // IDs are numeric and positive; keep the input empty while the user clears it.
//         const cleanValue = String(value).replace(/\D/g, "");
//         setGalleryItemId(cleanValue);
//         const generatedOldUrl = makeGalleryOldUrl(selectedGalleryRoute, cleanValue);
//         setUrlMappingForm((previous) => ({ ...previous, old_url: generatedOldUrl }));
//         setUrlMappingStatus("idle");
//     };

//     const changeOldUrlCategory = (value) => {
//         setOldUrlCategory(value);
//         setSelectedOldUrlOption("");
//         setSelectedGalleryType("");
//         setGalleryItemId("");
//         // Do not silently leave the previous category's path in the input.
//         setUrlMappingForm((previous) => ({ ...previous, old_url: "" }));
//         setUrlMappingStatus("idle");
//     };

//     const oldUrlValue = urlMappingForm.old_url.trim();
//     const newUrlValue = urlMappingForm.new_url.trim();
//     const canSaveUrlMapping =
//         Boolean(oldUrlValue && newUrlValue) &&
//         (isEditingUnchangedUrls || urlMappingStatus === "available");

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5 px-4">
//                 {(!canPublish || !canDelete) && (
//                     <div className="alert alert-info">
//                         Editors can stage URL changes here. Publishing and delete access
//                         can be granted separately by an admin.
//                     </div>
//                 )}

//                 <div className="card border shadow-sm">
//                     <div className="card-header bg-light py-3">
//                         <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
//                             <div className="flex-grow-1" style={{ minWidth: 0 }}>
//                                 <h2 className="h4 mb-1">Custom URL Changes</h2>
//                                 <p className="small text-muted mb-0">
//                                     Change any public page path, including gallery pages
//                                     and parent pages such as /product. Child URLs can
//                                     follow parent path changes automatically.
//                                 </p>
//                             </div>

//                             <button
//                                 type="button"
//                                 onClick={openAddUrlMapping}
//                                 className="btn btn-primary px-4 flex-shrink-0 ms-md-auto"
//                                 data-bs-toggle="modal"
//                                 data-bs-target="#urlMappingModal"
//                             >
//                                 + Add URL Change
//                             </button>
//                         </div>
//                     </div>

//                     <div className="card-body p-3">
//                                 <div className="row g-2 align-items-center mb-4">
//                                     <div className="col-12 col-md-8">
//                                         <input
//                                             type="text"
//                                             className="form-control"
//                                             placeholder="Search old URL or new URL"
//                                             value={urlSearch}
//                                             onChange={(event) => setUrlSearch(event.target.value)}
//                                         />
//                                     </div>
//                                     <div className="col-12 col-md-4 text-md-end">
//                                         <span className="text-muted small">
//                                             Showing {visibleUrlMappings.length} of {urlMappings.length} URL changes
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {urlMappingLoading && !urlMappings.length ? (
//                                     <div className="text-center py-4">
//                                         <div className="spinner-border text-primary" role="status" />
//                                     </div>
//                                 ) : (
//                                     <div className="table-responsive">
//                                         <table className="table table-hover align-middle border mb-0">
//                                             <thead className="table-light">
//                                                 <tr>
//                                                     <th>SN</th>
//                                                     <th>Old URL</th>
//                                                     <th>New URL</th>
//                                                     <th>Redirect</th>
//                                                     <th>Status</th>
//                                                     <th className="text-end">Actions</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {visibleUrlMappings.length > 0 ? (
//                                                     visibleUrlMappings.map((item, index) => (
//                                                         <tr key={item.id}>
//                                                             <td className="text-muted fw-bold">{index + 1}</td>
//                                                             <td className="text-danger fw-semibold text-break">{item.old_url}</td>
//                                                             <td className="text-success fw-semibold text-break">{item.new_url}</td>
//                                                             <td>
//                                                                 <span
//                                                                     className={`badge ${
//                                                                         Number(item.status_code) === 301
//                                                                             ? "bg-primary"
//                                                                             : "bg-warning text-dark"
//                                                                     }`}
//                                                                 >
//                                                                     {Number(item.status_code) === 301
//                                                                         ? "301 Permanent"
//                                                                         : "302 Temporary"}
//                                                                 </span>
//                                                             </td>
//                                                             <td>
//                                                                 {item.is_active === true || item.is_active === 1 ? (
//                                                                     <span className="text-success fw-bold">Active</span>
//                                                                 ) : (
//                                                                     <span className="text-muted">Inactive</span>
//                                                                 )}
//                                                             </td>
//                                                             <td className="text-end text-nowrap">
//                                                                 <button
//                                                                     type="button"
//                                                                     onClick={() => editUrlMapping(item)}
//                                                                     className="btn btn-sm btn-outline-primary me-2"
//                                                                     data-bs-toggle="modal"
//                                                                     data-bs-target="#urlMappingModal"
//                                                                 >
//                                                                     Edit
//                                                                 </button>
//                                                                 {canDelete && (
//                                                                     <button
//                                                                         type="button"
//                                                                         className="btn btn-sm btn-outline-danger"
//                                                                         onClick={() => deleteUrlMapping(item.id)}
//                                                                     >
//                                                                         Delete
//                                                                     </button>
//                                                                 )}
//                                                             </td>
//                                                         </tr>
//                                                     ))
//                                                 ) : (
//                                                     <tr>
//                                                         <td colSpan="6" className="text-center text-muted py-5">
//                                                             {urlSearch.trim()
//                                                                 ? "No URL changes match your search."
//                                                                 : "No custom URL changes configured."}
//                                                         </td>
//                                                     </tr>
//                                                 )}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 )}
//                     </div>
//                 </div>
//             </div>

//             {/* Single modal for creating and editing all public URL mappings. */}
//             <div className="modal fade" id="urlMappingModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <form onSubmit={saveUrlMapping}>
//                             <div className="modal-header">
//                                 <h5 className="modal-title">
//                                     {selectedMappingId ? "Edit URL Change" : "Add URL Change"}
//                                 </h5>
//                                 <button
//                                     type="button"
//                                     className="btn-close"
//                                     data-bs-dismiss="modal"
//                                     aria-label="Close"
//                                 />
//                             </div>

//                             <div className="modal-body p-4 bg-light row g-3">
//                                 <div className="col-12">
//                                     <label className="form-label fw-bold">Page Type</label>
//                                     <select
//                                         className="form-select"
//                                         value={oldUrlCategory}
//                                         onChange={(event) => changeOldUrlCategory(event.target.value)}
//                                     >
//                                         {URL_PAGE_CATEGORIES.map((category) => (
//                                             <option key={category.value} value={category.value}>
//                                                 {category.label}
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>

//                                 {oldUrlCategory === "galleries" && (
//                                     <>
//                                         <div className="col-12">
//                                             <label className="form-label fw-bold">Gallery Item ID *</label>
//                                             <input
//                                                 type="number"
//                                                 className="form-control"
//                                                 min="1"
//                                                 step="1"
//                                                 inputMode="numeric"
//                                                 value={galleryItemId}
//                                                 onChange={(event) => changeGalleryItemId(event.target.value)}
//                                                 placeholder="Enter gallery item ID, e.g. 83"
//                                                 required={!selectedMappingId}
//                                             />
//                                             <small className="text-muted">
//                                                 Enter the numeric database ID only. Choose the gallery type below to build its correct old URL.
//                                             </small>
//                                         </div>

//                                         <div className="col-12">
//                                             <label className="form-label fw-bold">Gallery Type / Parent *</label>
//                                             <select
//                                                 className="form-select"
//                                                 value={selectedGalleryType}
//                                                 onChange={(event) => changeGalleryType(event.target.value)}
//                                                 disabled={routeCatalogLoading}
//                                                 required={!selectedMappingId}
//                                             >
//                                                 <option value="">
//                                                     {routeCatalogLoading
//                                                         ? "Loading gallery types..."
//                                                         : galleryRouteOptions.length
//                                                             ? "Select gallery type"
//                                                             : "No gallery types found"}
//                                                 </option>
//                                                 {galleryRouteOptions.map((route) => (
//                                                     <option value={route.entityType} key={route.entityType}>
//                                                         {route.label}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                             <small className="text-muted">
//                                                 Choose the gallery collection because different gallery collections can contain the same numeric ID.
//                                             </small>
//                                         </div>

//                                         <div className="col-12">
//                                             <label className="form-label fw-bold">Generated Old URL</label>
//                                             <input
//                                                 type="text"
//                                                 className="form-control bg-white"
//                                                 value={urlMappingForm.old_url}
//                                                 readOnly
//                                                 placeholder="Select a gallery type and enter its item ID"
//                                             />
//                                         </div>
//                                     </>
//                                 )}

//                                 {oldUrlCategory !== "custom" && oldUrlCategory !== "galleries" && (
//                                     <div className="col-12">
//                                         <label className="form-label fw-bold">Select Existing Page URL</label>
//                                         <select
//                                             className="form-select"
//                                             value={selectedOldUrlOption}
//                                             onChange={(event) => pickOldUrl(event.target.value)}
//                                             disabled={routeCatalogLoading}
//                                         >
//                                             <option value="">
//                                                 {routeCatalogLoading
//                                                     ? "Loading URLs..."
//                                                     : oldUrlOptions.length
//                                                         ? "Select a page URL"
//                                                         : "No URLs found for this page type"}
//                                             </option>
//                                             {oldUrlOptions.map((option) => (
//                                                 <option value={option.value} key={`${option.category}:${option.value}`}>
//                                                     {option.label} — {option.value}
//                                                 </option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                 )}

//                                 {oldUrlCategory !== "galleries" && (
//                                     <div className="col-12">
//                                         <label className="form-label fw-bold">Old URL *</label>
//                                         <input
//                                             type="text"
//                                             className="form-control"
//                                             name="old_url"
//                                             value={urlMappingForm.old_url}
//                                             onChange={handleUrlMappingInput}
//                                             placeholder={oldUrlCategory === "blogs"
//                                                 ? "/blog/example-blog"
//                                                 : oldUrlCategory === "cities"
//                                                     ? "/interior-designers-in-noida"
//                                                     : oldUrlCategory === "subcities"
//                                                         ? "/interior-designers-in-noida-sector-150"
//                                                         : "/your-current-public-path"}
//                                             required
//                                         />
//                                         <small className="text-muted">
//                                             {oldUrlCategory === "custom"
//                                                 ? "Enter the current public URL manually."
//                                                 : "Select a page above or enter its current public path manually."}
//                                         </small>
//                                     </div>
//                                 )}

//                                 <div className="col-12">
//                                     <label className="form-label fw-bold">New URL *</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="new_url"
//                                         value={urlMappingForm.new_url}
//                                         onChange={handleUrlMappingInput}
//                                         placeholder={oldUrlCategory === "galleries"
//                                             ? "/design-gallery/gallery/balcony"
//                                             : "/new-public-url"}
//                                         required
//                                     />
//                                     <small className="text-muted">
//                                         Enter the new public path. It must begin with /.
//                                     </small>
//                                 </div>

//                                 {urlMappingStatus === "checking" && (
//                                     <div className="col-12">
//                                         <small className="text-muted">Checking for duplicate URLs...</small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "available" && (
//                                     <div className="col-12">
//                                         <small className="text-success fw-semibold">
//                                             {isEditingUnchangedUrls
//                                                 ? "Existing URL mapping is valid. You can update its status or redirect type."
//                                                 : "Both URLs are available."}
//                                         </small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "taken" && (
//                                     <div className="col-12">
//                                         <small className="text-danger fw-semibold">
//                                             Duplicate or conflicting URL mapping. Choose another path.
//                                         </small>
//                                     </div>
//                                 )}

//                                 {urlMappingStatus === "error" && (
//                                     <div className="col-12">
//                                         <small className="text-danger fw-semibold">
//                                             Could not verify URL availability. Check the backend connection and try again.
//                                         </small>
//                                     </div>
//                                 )}

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Redirect Type</label>
//                                     <select
//                                         className="form-select"
//                                         name="status_code"
//                                         value={urlMappingForm.status_code}
//                                         onChange={handleUrlMappingInput}
//                                     >
//                                         <option value={301}>301 (Permanent)</option>
//                                         <option value={302}>302 (Temporary)</option>
//                                     </select>
//                                 </div>

//                                 <div className="col-md-6 d-flex align-items-end">
//                                     <div className="form-check form-switch fs-5">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             name="is_active"
//                                             id="urlMappingActive"
//                                             checked={Boolean(urlMappingForm.is_active)}
//                                             onChange={handleUrlMappingInput}
//                                             disabled={!canPublish}
//                                         />
//                                         <label
//                                             className="form-check-label ms-2 fs-6"
//                                             htmlFor="urlMappingActive"
//                                         >
//                                             {canPublish ? "Active" : "Admin Publish Required"}
//                                         </label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12">
//                                     <div className="alert alert-info small mb-0">
//                                         Parent path changes apply to child URLs. For a gallery item, enter its numeric ID and select the gallery type; the current parent path and ?id= value are generated automatically.
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="modal-footer">
//                                 <button
//                                     type="button"
//                                     id="urlMappingModalClose"
//                                     className="btn btn-secondary"
//                                     data-bs-dismiss="modal"
//                                 >
//                                     Close
//                                 </button>
//                                 <button
//                                     className="btn btn-primary"
//                                     type="submit"
//                                     disabled={!canSaveUrlMapping}
//                                 >
//                                     {selectedMappingId ? "Update" : "Save"}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsSlugSettings;



"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { cityUrlMap } from "@/utils/cityRoutes";
import { downloadXlsx } from "@/utils/simpleXlsx";

// ---------------------------------------------------------------------------
// All Pages & Blogs - one read-only overview of every public URL.
// This screen only READS from existing endpoints. It does not create, update
// or delete anything, so it cannot affect the other CMS screens.
// ---------------------------------------------------------------------------

const SITE_URL = "https://hcinterior.in";

// Same sub-city list used by the URL Changes screen (kept local so that file stays untouched).
const SUBCITY_PAGE_URLS = [
    "/interior-designers-in-noida-sector-150",
    "/interior-designers-in-noida-sector-137",
    "/interior-designers-in-noida-sector-74",
    "/interior-designers-in-noida-sector-75",
    "/interior-designers-in-noida-sector-143",
    "/interior-designers-in-noida-sector-104",
    "/interior-designers-in-noida-sector-50",
    "/interior-designers-in-noida-sector-93a",
    "/interior-designers-in-noida-sector-128",
    "/interior-designers-in-noida-sector-44",
    "/interior-designers-in-gurgaon-golf-course-road",
    "/interior-designers-in-gurgaon-dlf-phase-1",
    "/interior-designers-in-gurgaon-dlf-phase-5",
    "/interior-designers-in-gurgaon-sector-56",
    "/interior-designers-in-gurgaon-sector-65",
    "/interior-designers-in-gurgaon-sohna-road",
    "/interior-designers-in-gurgaon-sector-54",
    "/interior-designers-in-gurgaon-sector-57",
    "/interior-designers-in-delhi-vasant-vihar",
    "/interior-designers-in-dwarka",
    "/interior-designers-in-delhi-south-extension",
    "/interior-designers-in-delhi-greater-kailash",
    "/interior-designers-in-delhi-defence-colony",
    "/interior-designers-in-delhi-hauz-khas",
    "/interior-designers-in-delhi-punjabi-bagh",
    "/interior-designers-in-delhi-rohini",
    "/interior-designers-in-delhi-janakpuri",
];

const PAGE_TYPES = ["City", "Sub-city", "Custom page", "Basic page"];
const STATUSES = ["Published", "Draft", "Pending Approval", "Inactive"];
const DATE_PRESETS = [
    { value: "", label: "Any time" },
    { value: "7", label: "Last 7 days" },
    { value: "30", label: "Last 30 days" },
    { value: "90", label: "Last 90 days" },
    { value: "custom", label: "Custom range" },
];
const TYPE_BADGE = {
    City: "au-pill-city",
    "Sub-city": "au-pill-sub",
    "Custom page": "au-pill-custom",
    "Basic page": "au-pill-basic",
};

const labelFromPath = (path) => {
    const last = String(path || "").split("?")[0].split("/").filter(Boolean).pop() || "Home";
    return last.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const cleanSlug = (value) =>
    String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");

const normalizeStatus = (value) => {
    const raw = String(value ?? "").trim();
    const lower = raw.toLowerCase();
    if (!raw) return "Published";
    if (["published", "active", "publish", "live", "approved", "1", "true"].includes(lower)) return "Published";
    if (["draft", "0", "false"].includes(lower)) return "Draft";
    if (lower.includes("pending")) return "Pending Approval";
    if (lower === "inactive") return "Inactive";
    return raw;
};

const toDate = (value) => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (date) =>
    date
        ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
        : "-";

const isoDate = (date) => (date ? date.toISOString().slice(0, 10) : "");

const toList = (response) => (Array.isArray(response?.data) ? response.data : []);

const AllUrlsPage = () => {
    const authToken = useSelector((state) => state.auth.authToken);

    const [pageRows, setPageRows] = useState([]);
    const [blogRows, setBlogRows] = useState([]);
    const [redirectCount, setRedirectCount] = useState(null);
    const [loading, setLoading] = useState(true);

    const [tab, setTab] = useState("pages");
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [datePreset, setDatePreset] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [perPage, setPerPage] = useState(25);
    const [currentPage, setCurrentPage] = useState(1);

    const [rowMenu, setRowMenu] = useState(null); // { key, top, right }
    const [exportOpen, setExportOpen] = useState(false);
    const exportRef = useRef(null);

    const authConfig = useCallback(
        (extra = {}) => {
            const token =
                authToken ||
                (typeof window !== "undefined" ? localStorage.getItem("token") : "");
            return { headers: { Authorization: `Bearer ${token}` }, ...extra };
        },
        [authToken]
    );

    const loadAll = useCallback(async () => {
        setLoading(true);
        const calls = [
            api.get("/cms-pages/all", authConfig()),
            api.get("/cms-basic-pages/all", authConfig()),
            api.get("/cms-city", authConfig()),
            api.get("/cms-blog/all", authConfig()),
            api.get("/redirects", authConfig()),
        ];
        const results = await Promise.allSettled(calls);
        const at = (index) => (results[index].status === "fulfilled" ? toList(results[index].value) : []);
        const failed = [];
        ["Custom pages", "Basic pages", "City pages", "Blogs"].forEach((label, index) => {
            if (results[index].status === "rejected") failed.push(label);
        });
        if (failed.length) toast.error(`Could not load: ${failed.join(", ")}.`);

        const pages = [];
        const seen = new Set();
        const addPage = (row) => {
            const dedupeKey = `${row.type}:${row.url}`;
            if (row.url && seen.has(dedupeKey)) return;
            if (row.url) seen.add(dedupeKey);
            pages.push(row);
        };

        // Custom pages -> /<slug>   (manager: /cms/pages)
        at(0).forEach((item) => {
            const slug = cleanSlug(item?.seo_content?.slug);
            addPage({
                key: `custom-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/${slug}` : "",
                type: "Custom page",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/pages",
            });
        });

        // Basic pages -> /p/<slug>   (manager: /cms/basic-pages)
        at(1).forEach((item) => {
            const slug = cleanSlug(item?.seo_content?.slug);
            addPage({
                key: `basic-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/p/${slug}` : "",
                type: "Basic page",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/basic-pages",
            });
        });

        // City pages -> cityUrlMap   (manager: /cms/city). City records have no status field.
        at(2).forEach((item) => {
            const cityType = String(item?.city_type || "").trim();
            if (!cityType) return;
            const lower = cityType.toLowerCase();
            const path =
                cityUrlMap[lower] ||
                cityUrlMap[cityType] ||
                `/interior-designers-in-${lower.replace(/_/g, "-")}`;
            addPage({
                key: `city-${item.id}`,
                title: item.main_title || labelFromPath(path),
                url: path,
                type: "City",
                status: "Published",
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/city",
            });
        });

        // Sub-city pages (fixed route list)   (manager: /cms/city)
        SUBCITY_PAGE_URLS.forEach((path) => {
            addPage({
                key: `sub-${path}`,
                title: labelFromPath(path),
                url: path,
                type: "Sub-city",
                status: "Published",
                updated: null,
                editHref: "/cms/city",
            });
        });

        // Blogs -> /blog/<slug>   (manager: /cms/blog)
        const blogs = at(3).map((item) => {
            const slug = cleanSlug(item?.seo_content?.slug || item?.slug).replace(/^blog\//i, "");
            return {
                key: `blog-${item.id}`,
                title: item.title || labelFromPath(slug) || "Untitled",
                url: slug ? `/blog/${slug}` : "",
                type: "Blog",
                writer: item.writer_name || "",
                status: normalizeStatus(item.status),
                updated: toDate(item.updated_at || item.created_at),
                editHref: "/cms/blog",
            };
        });

        if (results[4].status === "fulfilled") {
            setRedirectCount(
                toList(results[4].value).filter(
                    (r) => r.is_url_rewrite === true || r.is_url_rewrite === 1 || r.is_url_rewrite === "1"
                ).length
            );
        }

        const byUpdated = (a, b) => (b.updated?.getTime() || 0) - (a.updated?.getTime() || 0);
        setPageRows(pages.sort(byUpdated));
        setBlogRows(blogs.sort(byUpdated));
        setLoading(false);
    }, [authConfig]);

    useEffect(() => {
        loadAll();
    }, [loadAll]);

    // Close floating menus on outside click / scroll / resize.
    useEffect(() => {
        const close = () => setRowMenu(null);
        const closeExport = (event) => {
            if (exportRef.current && !exportRef.current.contains(event.target)) setExportOpen(false);
            if (!event.target.closest?.(".au-menu, [data-au-more]")) setRowMenu(null);
        };
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        document.addEventListener("mousedown", closeExport);
        return () => {
            window.removeEventListener("scroll", close, true);
            window.removeEventListener("resize", close);
            document.removeEventListener("mousedown", closeExport);
        };
    }, []);

    // Reset to first page whenever the view changes.
    useEffect(() => {
        setCurrentPage(1);
    }, [tab, search, typeFilter, statusFilter, datePreset, dateFrom, dateTo, perPage]);

    const switchTab = (next) => {
        setTab(next);
        setTypeFilter("");
        setRowMenu(null);
    };

    const activeRows = tab === "pages" ? pageRows : blogRows;

    const writerOptions = useMemo(
        () => Array.from(new Set(blogRows.map((r) => r.writer).filter(Boolean))).sort(),
        [blogRows]
    );

    const filterRows = useCallback(
        (rows, isBlogs) => {
            const query = search.trim().toLowerCase();
            let from = null;
            let to = null;
            if (datePreset === "custom") {
                from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
                to = dateTo ? new Date(`${dateTo}T23:59:59`) : null;
            } else if (datePreset) {
                from = new Date(Date.now() - Number(datePreset) * 24 * 60 * 60 * 1000);
            }
            return rows.filter((row) => {
                if (query && !`${row.title} ${row.url}`.toLowerCase().includes(query)) return false;
                if (typeFilter) {
                    if (isBlogs ? row.writer !== typeFilter : row.type !== typeFilter) return false;
                }
                if (statusFilter && row.status !== statusFilter) return false;
                if (from || to) {
                    if (!row.updated) return false;
                    if (from && row.updated < from) return false;
                    if (to && row.updated > to) return false;
                }
                return true;
            });
        },
        [search, typeFilter, statusFilter, datePreset, dateFrom, dateTo]
    );

    const filtered = useMemo(() => filterRows(activeRows, tab === "blogs"), [filterRows, activeRows, tab]);
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const safePage = Math.min(currentPage, totalPages);
    const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

    const stats = useMemo(() => {
        const all = [...pageRows, ...blogRows];
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        return {
            total: all.length,
            published: all.filter((r) => r.status === "Published").length,
            draft: all.filter((r) => r.status !== "Published").length,
            recent: all.filter((r) => r.updated && r.updated.getTime() >= weekAgo).length,
        };
    }, [pageRows, blogRows]);

    const hasFilters = Boolean(search || typeFilter || statusFilter || datePreset);
    const clearFilters = () => {
        setSearch("");
        setTypeFilter("");
        setStatusFilter("");
        setDatePreset("");
        setDateFrom("");
        setDateTo("");
    };

    const copyUrl = async (url) => {
        setRowMenu(null);
        try {
            await navigator.clipboard.writeText(`${SITE_URL}${url}`);
            toast.success("URL copied.");
        } catch {
            toast.error("Could not copy the URL.");
        }
    };

    const openMenu = (event, key) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setRowMenu((prev) =>
            prev?.key === key ? null : { key, top: rect.bottom + 4, right: window.innerWidth - rect.right }
        );
    };

    // ---- Excel export ----
    const PAGE_HEAD = ["#", "Title", "URL path", "Full URL", "Type", "Status", "Last updated"];
    const BLOG_HEAD = ["#", "Title", "URL path", "Full URL", "Writer", "Status", "Last updated"];
    const pageSheetRows = (rows) => [
        PAGE_HEAD,
        ...rows.map((r, i) => [i + 1, r.title, r.url, r.url ? `${SITE_URL}${r.url}` : "", r.type, r.status, isoDate(r.updated)]),
    ];
    const blogSheetRows = (rows) => [
        BLOG_HEAD,
        ...rows.map((r, i) => [i + 1, r.title, r.url, r.url ? `${SITE_URL}${r.url}` : "", r.writer, r.status, isoDate(r.updated)]),
    ];
    const pageWidths = [6, 42, 48, 58, 14, 18, 14];

    const exportExcel = (mode) => {
        setExportOpen(false);
        try {
            const stamp = new Date().toISOString().slice(0, 10);
            if (mode === "full") {
                downloadXlsx(`hci-all-urls-${stamp}.xlsx`, [
                    { name: "Pages", rows: pageSheetRows(pageRows), widths: pageWidths },
                    { name: "Blogs", rows: blogSheetRows(blogRows), widths: pageWidths },
                ]);
            } else {
                const isBlogs = tab === "blogs";
                downloadXlsx(`hci-${isBlogs ? "blogs" : "pages"}-${stamp}.xlsx`, [
                    {
                        name: isBlogs ? "Blogs" : "Pages",
                        rows: isBlogs ? blogSheetRows(filtered) : pageSheetRows(filtered),
                        widths: pageWidths,
                    },
                ]);
            }
            toast.success("Excel file downloaded.");
        } catch (error) {
            console.error("Excel export failed:", error);
            toast.error("Could not create the Excel file.");
        }
    };

    const menuRow = rowMenu ? activeRows.find((r) => r.key === rowMenu.key) : null;
    const typeOptions = tab === "pages" ? PAGE_TYPES : writerOptions;

    return (
        <AuthMainLayout>
            <style>{`
                .au-wrap .au-head{background:#212529;color:#fff;border-radius:10px 10px 0 0;padding:20px 24px}
                .au-wrap .au-card{background:#fff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 10px 10px}
                .au-stats{display:flex;gap:12px;padding:16px 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
                .au-stat{flex:1;min-width:140px;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;background:#f8fafc}
                .au-stat b{display:block;font-size:20px}
                .au-stat span{color:#64748b;font-size:12px}
                .au-tabs{display:flex;gap:4px;padding:0 24px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
                .au-tab{padding:13px 18px;font-weight:600;color:#64748b;border:0;background:none;border-bottom:3px solid transparent;text-decoration:none;cursor:pointer}
                .au-tab:hover{color:#ff914d}
                .au-tab.on{color:#ff914d;border-bottom-color:#ff914d}
                .au-tab i{font-style:normal;background:#e2e8f0;color:#475569;border-radius:10px;padding:1px 8px;font-size:12px;margin-left:6px}
                .au-tab.on i{background:#fff4ed;color:#ff914d}
                .au-tab-right{margin-left:auto}
                .au-tool{display:flex;gap:10px;padding:16px 24px 10px;align-items:center;flex-wrap:wrap}
                .au-chips{padding:0 24px 12px;font-size:12px;color:#64748b}
                .au-chip{display:inline-block;background:#fff4ed;color:#c2410c;border-radius:12px;padding:2px 10px;margin-right:6px;font-weight:600;border:0;cursor:pointer}
                .au-table th{white-space:nowrap;background:#f8fafc;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
                .au-table td{vertical-align:middle}
                .au-table tbody tr:hover td{background:#fffaf6}
                .au-url{color:#16a34a;font-size:13px;word-break:break-all}
                .au-pill{display:inline-block;white-space:nowrap;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600}
                .au-pill-city{background:#dbeafe;color:#1d4ed8}
                .au-pill-sub{background:#e0e7ff;color:#4338ca}
                .au-pill-custom{background:#fef3c7;color:#92400e}
                .au-pill-basic{background:#f1f5f9;color:#475569}
                .au-pill-pub{background:#dcfce7;color:#15803d}
                .au-pill-draft{background:#fef9c3;color:#a16207}
                .au-pill-other{background:#fee2e2;color:#b91c1c}
                .au-dot:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
                .au-act{white-space:nowrap;text-align:right}
                .au-btn-edit{border-color:#ff914d;color:#ff914d;background:#fff}
                .au-btn-edit:hover{background:#ff914d;color:#fff}
                .au-menu{position:fixed;z-index:2000;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:190px;font-size:13px}
                .au-menu a,.au-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:5px;color:#1e293b;text-decoration:none}
                .au-menu a:hover,.au-menu button:hover{background:#f1f5f9}
                .au-export{position:relative}
                .au-export-menu{position:absolute;right:0;top:100%;margin-top:4px;z-index:50;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;width:260px}
                .au-export-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:5px}
                .au-export-menu button:hover{background:#f1f5f9}
                .au-export-menu small{display:block;color:#64748b}
            `}</style>

            <div className="container-fluid my-4 px-4 au-wrap">
                <div className="au-head d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div>
                        <h1 className="h3 mb-1 text-white">All Pages &amp; Blogs</h1>
                        <p className="small mb-0" style={{ color: "#cbd5e1" }}>
                            Every public URL of hcinterior.in in one place. Search, filter, view, edit and export.
                        </p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href="/cms/pages" className="btn btn-sm text-white fw-semibold" style={{ background: "#ff914d" }}>
                            + Create Page
                        </Link>
                        <Link href="/cms/blog" className="btn btn-sm btn-light fw-semibold" style={{ color: "#ff914d" }}>
                            + Write Blog
                        </Link>
                    </div>
                </div>

                <div className="au-card">
                    <div className="au-stats">
                        <div className="au-stat"><b>{stats.total}</b><span>Total URLs</span></div>
                        <div className="au-stat"><b style={{ color: "#15803d" }}>{stats.published}</b><span>Published</span></div>
                        <div className="au-stat"><b style={{ color: "#a16207" }}>{stats.draft}</b><span>Draft / not live</span></div>
                        <div className="au-stat"><b>{stats.recent}</b><span>Updated in last 7 days</span></div>
                    </div>

                    <div className="au-tabs">
                        <button type="button" className={`au-tab ${tab === "pages" ? "on" : ""}`} onClick={() => switchTab("pages")}>
                            Pages <i>{pageRows.length}</i>
                        </button>
                        <button type="button" className={`au-tab ${tab === "blogs" ? "on" : ""}`} onClick={() => switchTab("blogs")}>
                            Blogs <i>{blogRows.length}</i>
                        </button>
                        <Link href="/cms/url-changes" className="au-tab au-tab-right">
                            URL Changes (redirects){redirectCount !== null && <i>{redirectCount}</i>}
                        </Link>
                    </div>

                    <div className="au-tool">
                        <input
                            type="text"
                            className="form-control"
                            style={{ flex: "1 1 240px", minWidth: 220, maxWidth: 520 }}
                            placeholder="Search by title or URL..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <select className="form-select w-auto" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
                            <option value="">{tab === "pages" ? "Type: All types" : "Writer: All writers"}</option>
                            {typeOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                        <select className="form-select w-auto" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                            <option value="">Status: All</option>
                            {STATUSES.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                        <select className="form-select w-auto" value={datePreset} onChange={(event) => setDatePreset(event.target.value)}>
                            {DATE_PRESETS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.value ? `Updated: ${option.label}` : "Updated: Any time"}
                                </option>
                            ))}
                        </select>
                        {datePreset === "custom" && (
                            <>
                                <input type="date" className="form-control w-auto" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} aria-label="From date" />
                                <input type="date" className="form-control w-auto" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} aria-label="To date" />
                            </>
                        )}
                        <div className="au-export ms-auto" ref={exportRef}>
                            <button type="button" className="btn btn-success fw-semibold" onClick={() => setExportOpen((open) => !open)}>
                                Export to Excel
                            </button>
                            {exportOpen && (
                                <div className="au-export-menu">
                                    <button type="button" onClick={() => exportExcel("view")}>
                                        Current view
                                        <small>{filtered.length} {tab === "pages" ? "pages" : "blogs"} with filters applied</small>
                                    </button>
                                    <button type="button" onClick={() => exportExcel("full")}>
                                        Full list
                                        <small>{pageRows.length} pages + {blogRows.length} blogs (two sheets)</small>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="au-chips">
                        Showing <b>{filtered.length}</b> of {activeRows.length} {tab === "pages" ? "pages" : "blogs"}
                        {hasFilters && (
                            <>
                                {" "}
                                {search && <button type="button" className="au-chip" onClick={() => setSearch("")}>Search: {search} ✕</button>}
                                {typeFilter && <button type="button" className="au-chip" onClick={() => setTypeFilter("")}>{tab === "pages" ? "Type" : "Writer"}: {typeFilter} ✕</button>}
                                {statusFilter && <button type="button" className="au-chip" onClick={() => setStatusFilter("")}>Status: {statusFilter} ✕</button>}
                                {datePreset && <button type="button" className="au-chip" onClick={() => { setDatePreset(""); setDateFrom(""); setDateTo(""); }}>Date filter ✕</button>}
                                <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={clearFilters}>Clear all</button>
                            </>
                        )}
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status" />
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0 au-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: 48 }}>#</th>
                                        <th>Title</th>
                                        <th>URL</th>
                                        <th>{tab === "pages" ? "Type" : "Writer"}</th>
                                        <th>Status</th>
                                        <th>Last updated</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visible.length > 0 ? (
                                        visible.map((row, index) => {
                                            const statusClass =
                                                row.status === "Published"
                                                    ? "au-pill-pub"
                                                    : row.status === "Draft" || row.status === "Pending Approval"
                                                        ? "au-pill-draft"
                                                        : "au-pill-other";
                                            return (
                                                <tr key={row.key}>
                                                    <td className="text-muted">{(safePage - 1) * perPage + index + 1}</td>
                                                    <td className="fw-semibold">{row.title}</td>
                                                    <td className="au-url">{row.url || <span className="text-muted">No URL slug set</span>}</td>
                                                    <td>
                                                        {tab === "pages" ? (
                                                            <span className={`au-pill ${TYPE_BADGE[row.type] || "au-pill-basic"}`}>{row.type}</span>
                                                        ) : (
                                                            row.writer || <span className="text-muted">-</span>
                                                        )}
                                                    </td>
                                                    <td><span className={`au-pill au-dot ${statusClass}`}>{row.status}</span></td>
                                                    <td className="text-nowrap">{formatDate(row.updated)}</td>
                                                    <td className="au-act">
                                                        {row.url ? (
                                                            <a href={`${SITE_URL}${row.url}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary me-1">
                                                                View
                                                            </a>
                                                        ) : (
                                                            <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled>View</button>
                                                        )}
                                                        <Link href={row.editHref} className="btn btn-sm au-btn-edit me-1">Edit</Link>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-secondary fw-bold"
                                                            aria-label="More actions"
                                                            data-au-more="true"
                                                            onClick={(event) => openMenu(event, row.key)}
                                                        >
                                                            ⋯
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5 text-muted">
                                                No {tab === "pages" ? "pages" : "blogs"} match your search or filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 text-muted small">
                        <span className="d-flex align-items-center gap-2">
                            Rows per page:
                            <select className="form-select form-select-sm w-auto" value={perPage} onChange={(event) => setPerPage(Number(event.target.value))}>
                                {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </span>
                        <span className="d-flex align-items-center gap-2">
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>Prev</button>
                            <span>Page {safePage} of {totalPages}</span>
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>Next</button>
                        </span>
                    </div>
                </div>
            </div>

            {rowMenu && menuRow && (
                <div className="au-menu" style={{ top: rowMenu.top, right: rowMenu.right }}>
                    {menuRow.url && (
                        <a href={`${SITE_URL}${menuRow.url}`} target="_blank" rel="noopener noreferrer" onClick={() => setRowMenu(null)}>View on website</a>
                    )}
                    <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit content</Link>
                    <Link href="/cms/url-changes" onClick={() => setRowMenu(null)}>Change URL / slug</Link>
                    {menuRow.url && <button type="button" onClick={() => copyUrl(menuRow.url)}>Copy URL</button>}
                    <Link href={menuRow.editHref} onClick={() => setRowMenu(null)}>Edit SEO</Link>
                </div>
            )}
        </AuthMainLayout>
    );
};

export default AllUrlsPage;
