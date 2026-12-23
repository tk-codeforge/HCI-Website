// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import Link from "next/link";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import {
// //     getCmsAccess,
// //     getDeletePermissionMessage,
// //     getPublishWorkflowMessage,
// // } from "@/utils/cmsAccess";

// // const PAGE_SIZE = 50;

// // const STATUS_TABS = [
// //     { value: "open", label: "Not Fixed" },
// //     { value: "redirected", label: "Redirected" },
// //     { value: "ignored", label: "Ignored" },
// //     { value: "", label: "All" },
// // ];

// // const STATUS_BADGE = {
// //     open: <span className="badge bg-danger">404</span>,
// //     redirected: <span className="badge bg-success">Redirected</span>,
// //     ignored: <span className="badge bg-secondary">Ignored</span>,
// // };

// // const formatDate = (value) => {
// //     if (!value) return "-";
// //     const date = new Date(value);
// //     return Number.isNaN(date.getTime())
// //         ? "-"
// //         : date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// // };

// // const initialRedirectForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// // const NotFoundLogPage = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete } = getCmsAccess(user);

// //     const [items, setItems] = useState([]);
// //     const [total, setTotal] = useState(0);
// //     const [summary, setSummary] = useState({ open: { urls: 0, hits: 0 }, redirected: { urls: 0, hits: 0 }, ignored: { urls: 0, hits: 0 } });
// //     const [loading, setLoading] = useState(true);
// //     const [status, setStatus] = useState("open");
// //     const [sort, setSort] = useState("hits");
// //     const [searchInput, setSearchInput] = useState("");
// //     const [search, setSearch] = useState("");
// //     const [page, setPage] = useState(1);
// //     const [redirectForm, setRedirectForm] = useState({ ...initialRedirectForm, is_active: canPublish });
// //     const [saving, setSaving] = useState(false);

// //     const authHeaders = useCallback(() => {
// //         const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //         return { headers: { Authorization: `Bearer ${token}` } };
// //     }, [authToken]);

// //     const fetchLog = useCallback(async () => {
// //         setLoading(true);
// //         try {
// //             const params = new URLSearchParams({ sort, page: String(page), limit: String(PAGE_SIZE) });
// //             if (status) params.set("status", status);
// //             if (search) params.set("search", search);
// //             const response = await api.get(`/not-found-log?${params.toString()}`, authHeaders());
// //             const data = response.data || {};
// //             setItems(data.items || []);
// //             setTotal(Number(data.total) || 0);
// //             if (data.summary) setSummary(data.summary);
// //         } catch (err) {
// //             toast.error(err.response?.data?.message || "Error fetching 404 log.");
// //         } finally {
// //             setLoading(false);
// //         }
// //     }, [status, sort, search, page, authHeaders]);

// //     useEffect(() => { fetchLog(); }, [fetchLog]);

// //     // Search waits until typing stops.
// //     useEffect(() => {
// //         const timer = setTimeout(() => {
// //             setPage(1);
// //             setSearch(searchInput.trim());
// //         }, 400);
// //         return () => clearTimeout(timer);
// //     }, [searchInput]);

// //     const changeStatusTab = (value) => {
// //         setStatus(value);
// //         setPage(1);
// //     };

// //     const updateStatus = async (item, nextStatus) => {
// //         try {
// //             await api.patch(`/not-found-log/${item.id}/status`, { status: nextStatus }, authHeaders());
// //             toast.success(nextStatus === "ignored" ? "URL ignored." : "URL restored.");
// //             fetchLog();
// //         } catch (err) {
// //             toast.error(err.response?.data?.message || "Could not update this URL.");
// //         }
// //     };

// //     const deleteHandler = async (item) => {
// //         if (!canDelete) {
// //             toast.error(getDeletePermissionMessage("this 404 entry"));
// //             return;
// //         }
// //         if (!window.confirm(`Remove ${item.url} from the 404 log?`)) return;
// //         try {
// //             await api.delete(`/not-found-log/${item.id}`, authHeaders());
// //             toast.success("Entry removed.");
// //             fetchLog();
// //         } catch (err) {
// //             toast.error(err.response?.data?.message || "Failed to delete.");
// //         }
// //     };

// //     const openRedirectModal = (item) => {
// //         setRedirectForm({ ...initialRedirectForm, old_url: item.url, is_active: canPublish });
// //     };

// //     const handleRedirectInput = (e) => {
// //         const { name, value, type, checked } = e.target;
// //         setRedirectForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
// //     };

// //     const handleRedirectSubmit = async (e) => {
// //         e.preventDefault();
// //         const newUrl = redirectForm.new_url.trim();
// //         if (!newUrl) {
// //             toast.error("Enter the new URL.");
// //             return;
// //         }
// //         setSaving(true);
// //         try {
// //             if (!canPublish && redirectForm.is_active) {
// //                 toast.info(getPublishWorkflowMessage("This redirect"));
// //             }
// //             await api.post(
// //                 "/redirects",
// //                 {
// //                     old_url: redirectForm.old_url,
// //                     new_url: newUrl,
// //                     status_code: Number(redirectForm.status_code) || 301,
// //                     is_active: redirectForm.is_active,
// //                 },
// //                 authHeaders()
// //             );
// //             toast.success(redirectForm.is_active && canPublish ? "Redirect created." : "Redirect saved. It will work once an admin publishes it.");
// //             document.getElementById("notFoundRedirectModalClose")?.click();
// //             fetchLog();
// //         } catch (err) {
// //             const message = err.response?.data?.message;
// //             toast.error(Array.isArray(message) ? message.join(" ") : message || "Error creating redirect.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
// //     const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

// //     return (
// //         <AuthMainLayout>
// //             <div className="container-fluid my-5 px-4">
// //                 <div className="card shadow-sm border-0">
// //                     <div className="card-body p-4">
// //                         <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
// //                             <div>
// //                                 <h1 className="h3 mb-1 text-gray-800">404 Log</h1>
// //                                 <p className="text-muted small mb-0">
// //                                     URLs visitors opened that returned &quot;Page Not Found&quot;, with how often each was hit. Add a redirect to fix them.
// //                                 </p>
// //                             </div>
// //                             <div className="d-flex gap-2">
// //                                 <Link href="/cms/redirects" className="btn btn-outline-primary shadow-sm px-3">
// //                                     Manage Redirects
// //                                 </Link>
// //                                 <button type="button" className="btn btn-outline-secondary shadow-sm px-3" onClick={fetchLog} disabled={loading}>
// //                                     Refresh
// //                                 </button>
// //                             </div>
// //                         </div>

// //                         <div className="row g-3 mb-4">
// //                             <div className="col-md-4">
// //                                 <div className="border rounded p-3 h-100">
// //                                     <div className="small text-muted">Not fixed (still 404)</div>
// //                                     <div className="h4 mb-0 text-danger">{summary.open?.urls || 0} URLs</div>
// //                                     <div className="small text-muted">{summary.open?.hits || 0} hits</div>
// //                                 </div>
// //                             </div>
// //                             <div className="col-md-4">
// //                                 <div className="border rounded p-3 h-100">
// //                                     <div className="small text-muted">Redirected</div>
// //                                     <div className="h4 mb-0 text-success">{summary.redirected?.urls || 0} URLs</div>
// //                                     <div className="small text-muted">{summary.redirected?.hits || 0} hits</div>
// //                                 </div>
// //                             </div>
// //                             <div className="col-md-4">
// //                                 <div className="border rounded p-3 h-100">
// //                                     <div className="small text-muted">Ignored</div>
// //                                     <div className="h4 mb-0 text-secondary">{summary.ignored?.urls || 0} URLs</div>
// //                                     <div className="small text-muted">{summary.ignored?.hits || 0} hits</div>
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
// //                             <div className="btn-group" role="group" aria-label="Filter by status">
// //                                 {STATUS_TABS.map((tab) => (
// //                                     <button
// //                                         key={tab.value || "all"}
// //                                         type="button"
// //                                         className={`btn btn-sm ${status === tab.value ? "btn-primary" : "btn-outline-primary"}`}
// //                                         onClick={() => changeStatusTab(tab.value)}
// //                                     >
// //                                         {tab.label}
// //                                     </button>
// //                                 ))}
// //                             </div>
// //                             <div className="d-flex gap-2">
// //                                 <input
// //                                     type="search"
// //                                     className="form-control form-control-sm"
// //                                     style={{ minWidth: 240 }}
// //                                     placeholder="Search URL..."
// //                                     value={searchInput}
// //                                     onChange={(e) => setSearchInput(e.target.value)}
// //                                 />
// //                                 <select
// //                                     className="form-select form-select-sm"
// //                                     style={{ width: "auto" }}
// //                                     value={sort}
// //                                     onChange={(e) => { setSort(e.target.value); setPage(1); }}
// //                                 >
// //                                     <option value="hits">Most hits</option>
// //                                     <option value="recent">Most recent</option>
// //                                 </select>
// //                             </div>
// //                         </div>

// //                         {loading && !items.length ? (
// //                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
// //                         ) : (
// //                             <div className="table-responsive">
// //                                 <table className="table table-hover align-middle border">
// //                                     <thead className="table-light">
// //                                         <tr>
// //                                             <th>SN</th>
// //                                             <th>URL</th>
// //                                             <th className="text-center">Hits</th>
// //                                             <th>Last Referrer</th>
// //                                             <th>First Seen</th>
// //                                             <th>Last Seen</th>
// //                                             <th>Status</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {items.length > 0 ? items.map((item, index) => (
// //                                             <tr key={item.id}>
// //                                                 <td className="fw-bold text-muted">{(page - 1) * PAGE_SIZE + index + 1}</td>
// //                                                 <td className="fw-semibold text-danger" style={{ maxWidth: 360, wordBreak: "break-all" }}>
// //                                                     <a href={`${siteOrigin}${item.url}`} target="_blank" rel="noopener noreferrer" className="text-danger text-decoration-none" title="Open this URL">
// //                                                         {item.url}
// //                                                     </a>
// //                                                 </td>
// //                                                 <td className="text-center"><span className="badge bg-dark fs-6">{item.hits}</span></td>
// //                                                 <td className="small text-muted" style={{ maxWidth: 240, wordBreak: "break-all" }} title={item.last_referrer || ""}>
// //                                                     {item.last_referrer || "Direct / unknown"}
// //                                                 </td>
// //                                                 <td className="small text-nowrap">{formatDate(item.first_seen_at)}</td>
// //                                                 <td className="small text-nowrap">{formatDate(item.last_seen_at)}</td>
// //                                                 <td>{STATUS_BADGE[item.status] || item.status}</td>
// //                                                 <td className="text-end text-nowrap">
// //                                                     {item.status !== "redirected" && (
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-sm btn-primary me-2"
// //                                                             data-bs-toggle="modal"
// //                                                             data-bs-target="#notFoundRedirectModal"
// //                                                             onClick={() => openRedirectModal(item)}
// //                                                         >
// //                                                             Create Redirect
// //                                                         </button>
// //                                                     )}
// //                                                     {item.status === "open" && (
// //                                                         <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "ignored")}>
// //                                                             Ignore
// //                                                         </button>
// //                                                     )}
// //                                                     {item.status === "ignored" && (
// //                                                         <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "open")}>
// //                                                             Restore
// //                                                         </button>
// //                                                     )}
// //                                                     {canDelete && (
// //                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item)}>
// //                                                             Delete
// //                                                         </button>
// //                                                     )}
// //                                                 </td>
// //                                             </tr>
// //                                         )) : (
// //                                             <tr><td colSpan="8" className="text-center py-4 text-muted">No 404 URLs found.</td></tr>
// //                                         )}
// //                                     </tbody>
// //                                 </table>
// //                             </div>
// //                         )}

// //                         {total > PAGE_SIZE && (
// //                             <div className="d-flex justify-content-between align-items-center mt-3">
// //                                 <span className="small text-muted">
// //                                     Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, total)} of {total}
// //                                 </span>
// //                                 <div className="btn-group">
// //                                     <button type="button" className="btn btn-sm btn-outline-primary" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
// //                                         Previous
// //                                     </button>
// //                                     <button type="button" className="btn btn-sm btn-outline-primary" disabled={page >= totalPages || loading} onClick={() => setPage((p) => p + 1)}>
// //                                         Next
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         )}
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="notFoundRedirectModal" tabIndex="-1" aria-hidden="true">
// //                 <div className="modal-dialog">
// //                     <div className="modal-content">
// //                         <form onSubmit={handleRedirectSubmit}>
// //                             <div className="modal-header">
// //                                 <h5 className="modal-title">Create Redirect</h5>
// //                                 <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                             </div>
// //                             <div className="modal-body p-4 bg-light row g-3 m-0">
// //                                 <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Old URL Path (404)</label>
// //                                     <input type="text" className="form-control" value={redirectForm.old_url} readOnly />
// //                                 </div>
// //                                 <div className="col-md-12 mt-3">
// //                                     <label className="form-label fw-bold">New URL Destination *</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="new_url"
// //                                         placeholder="Type / for Home Page"
// //                                         value={redirectForm.new_url}
// //                                         onChange={handleRedirectInput}
// //                                         required
// //                                     />
// //                                 </div>
// //                                 <div className="col-md-6 mt-4">
// //                                     <label className="form-label fw-bold">Redirect Type</label>
// //                                     <select className="form-select" name="status_code" value={redirectForm.status_code} onChange={handleRedirectInput}>
// //                                         <option value={301}>301 (Permanent)</option>
// //                                         <option value={302}>302 (Temporary)</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="col-md-6 mt-4 d-flex align-items-end">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             name="is_active"
// //                                             id="notFoundRedirectActive"
// //                                             checked={redirectForm.is_active}
// //                                             onChange={handleRedirectInput}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <label className="form-check-label ms-2 fs-6" htmlFor="notFoundRedirectActive">
// //                                             {canPublish ? "Active" : "Admin Publish Required"}
// //                                         </label>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                             <div className="modal-footer">
// //                                 <button type="button" id="notFoundRedirectModalClose" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
// //                                 <button className="btn btn-primary" type="submit" disabled={saving}>
// //                                     {saving ? "Saving..." : "Save Redirect"}
// //                                 </button>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default NotFoundLogPage;




// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// import BrokenLinksPanel from "./BrokenLinksPanel";

// const PAGE_SIZE = 50;

// const STATUS_TABS = [
//     { value: "open", label: "Not Fixed" },
//     { value: "redirected", label: "Redirected" },
//     { value: "ignored", label: "Ignored" },
//     { value: "", label: "All" },
// ];

// const STATUS_BADGE = {
//     open: <span className="badge bg-danger">404</span>,
//     redirected: <span className="badge bg-success">Redirected</span>,
//     ignored: <span className="badge bg-secondary">Ignored</span>,
// };

// const formatDate = (value) => {
//     if (!value) return "-";
//     const date = new Date(value);
//     return Number.isNaN(date.getTime())
//         ? "-"
//         : date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// };

// const initialRedirectForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

// const NotFoundLogPage = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete, canAccessPath } = getCmsAccess(user);

//     const [items, setItems] = useState([]);
//     const [total, setTotal] = useState(0);
//     const [summary, setSummary] = useState({ open: { urls: 0, hits: 0 }, redirected: { urls: 0, hits: 0 }, ignored: { urls: 0, hits: 0 } });
//     const [loading, setLoading] = useState(true);
//     const [status, setStatus] = useState("open");
//     const [sort, setSort] = useState("hits");
//     const [searchInput, setSearchInput] = useState("");
//     const [search, setSearch] = useState("");
//     const [page, setPage] = useState(1);
//     const [redirectForm, setRedirectForm] = useState({ ...initialRedirectForm, is_active: canPublish });
//     const [saving, setSaving] = useState(false);
//     // "visitors" = URLs visitors hit (404 log), "links" = broken links found inside pages & blogs
//     const [view, setView] = useState("visitors");
//     const [linksRefreshKey, setLinksRefreshKey] = useState(0);

//     // /cms/redirects/404-log?tab=broken-links opens the Broken Links tab directly.
//     useEffect(() => {
//         if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("tab") === "broken-links") {
//             setView("links");
//         }
//     }, []);

//     const authHeaders = useCallback(() => {
//         const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//         return { headers: { Authorization: `Bearer ${token}` } };
//     }, [authToken]);

//     const fetchLog = useCallback(async () => {
//         setLoading(true);
//         try {
//             const params = new URLSearchParams({ sort, page: String(page), limit: String(PAGE_SIZE) });
//             if (status) params.set("status", status);
//             if (search) params.set("search", search);
//             const response = await api.get(`/not-found-log?${params.toString()}`, authHeaders());
//             const data = response.data || {};
//             setItems(data.items || []);
//             setTotal(Number(data.total) || 0);
//             if (data.summary) setSummary(data.summary);
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Error fetching 404 log.");
//         } finally {
//             setLoading(false);
//         }
//     }, [status, sort, search, page, authHeaders]);

//     useEffect(() => { fetchLog(); }, [fetchLog]);

//     // Search waits until typing stops.
//     useEffect(() => {
//         const timer = setTimeout(() => {
//             setPage(1);
//             setSearch(searchInput.trim());
//         }, 400);
//         return () => clearTimeout(timer);
//     }, [searchInput]);

//     const changeStatusTab = (value) => {
//         setStatus(value);
//         setPage(1);
//     };

//     const updateStatus = async (item, nextStatus) => {
//         try {
//             await api.patch(`/not-found-log/${item.id}/status`, { status: nextStatus }, authHeaders());
//             toast.success(nextStatus === "ignored" ? "URL ignored." : "URL restored.");
//             fetchLog();
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Could not update this URL.");
//         }
//     };

//     const deleteHandler = async (item) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this 404 entry"));
//             return;
//         }
//         if (!window.confirm(`Remove ${item.url} from the 404 log?`)) return;
//         try {
//             await api.delete(`/not-found-log/${item.id}`, authHeaders());
//             toast.success("Entry removed.");
//             fetchLog();
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Failed to delete.");
//         }
//     };

//     const openRedirectModal = (item) => {
//         setRedirectForm({ ...initialRedirectForm, old_url: item.url, is_active: canPublish });
//     };

//     const handleRedirectInput = (e) => {
//         const { name, value, type, checked } = e.target;
//         setRedirectForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
//     };

//     const handleRedirectSubmit = async (e) => {
//         e.preventDefault();
//         const newUrl = redirectForm.new_url.trim();
//         if (!newUrl) {
//             toast.error("Enter the new URL.");
//             return;
//         }
//         setSaving(true);
//         try {
//             if (!canPublish && redirectForm.is_active) {
//                 toast.info(getPublishWorkflowMessage("This redirect"));
//             }
//             await api.post(
//                 "/redirects",
//                 {
//                     old_url: redirectForm.old_url,
//                     new_url: newUrl,
//                     status_code: Number(redirectForm.status_code) || 301,
//                     is_active: redirectForm.is_active,
//                 },
//                 authHeaders()
//             );
//             toast.success(redirectForm.is_active && canPublish ? "Redirect created." : "Redirect saved. It will work once an admin publishes it.");
//             document.getElementById("notFoundRedirectModalClose")?.click();
//             fetchLog();
//             setLinksRefreshKey((key) => key + 1);
//         } catch (err) {
//             const message = err.response?.data?.message;
//             toast.error(Array.isArray(message) ? message.join(" ") : message || "Error creating redirect.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
//     const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5 px-4">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-body p-4">
//                         <ul className="nav nav-tabs mb-4">
//                             <li className="nav-item">
//                                 <button type="button" className={`nav-link ${view === "visitors" ? "active fw-bold" : ""}`} onClick={() => setView("visitors")}>
//                                     Visitor 404s
//                                 </button>
//                             </li>
//                             <li className="nav-item">
//                                 <button type="button" className={`nav-link ${view === "links" ? "active fw-bold" : ""}`} onClick={() => setView("links")}>
//                                     Broken Links in Pages &amp; Blogs
//                                 </button>
//                             </li>
//                         </ul>

//                         {view === "links" && (
//                             <BrokenLinksPanel
//                                 authHeaders={authHeaders}
//                                 canDelete={canDelete}
//                                 canAccessPath={canAccessPath}
//                                 refreshKey={linksRefreshKey}
//                                 onCreateRedirect={(path) => openRedirectModal({ url: path })}
//                             />
//                         )}

//                         {view === "visitors" && (
//                         <>
//                         <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
//                             <div>
//                                 <h1 className="h3 mb-1 text-gray-800">404 Log</h1>
//                                 <p className="text-muted small mb-0">
//                                     URLs visitors opened that returned &quot;Page Not Found&quot;, with how often each was hit. Add a redirect to fix them.
//                                 </p>
//                             </div>
//                             <div className="d-flex gap-2">
//                                 <Link href="/cms/redirects" className="btn btn-outline-primary shadow-sm px-3">
//                                     Manage Redirects
//                                 </Link>
//                                 <button type="button" className="btn btn-outline-secondary shadow-sm px-3" onClick={fetchLog} disabled={loading}>
//                                     Refresh
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="row g-3 mb-4">
//                             <div className="col-md-4">
//                                 <div className="border rounded p-3 h-100">
//                                     <div className="small text-muted">Not fixed (still 404)</div>
//                                     <div className="h4 mb-0 text-danger">{summary.open?.urls || 0} URLs</div>
//                                     <div className="small text-muted">{summary.open?.hits || 0} hits</div>
//                                 </div>
//                             </div>
//                             <div className="col-md-4">
//                                 <div className="border rounded p-3 h-100">
//                                     <div className="small text-muted">Redirected</div>
//                                     <div className="h4 mb-0 text-success">{summary.redirected?.urls || 0} URLs</div>
//                                     <div className="small text-muted">{summary.redirected?.hits || 0} hits</div>
//                                 </div>
//                             </div>
//                             <div className="col-md-4">
//                                 <div className="border rounded p-3 h-100">
//                                     <div className="small text-muted">Ignored</div>
//                                     <div className="h4 mb-0 text-secondary">{summary.ignored?.urls || 0} URLs</div>
//                                     <div className="small text-muted">{summary.ignored?.hits || 0} hits</div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
//                             <div className="btn-group" role="group" aria-label="Filter by status">
//                                 {STATUS_TABS.map((tab) => (
//                                     <button
//                                         key={tab.value || "all"}
//                                         type="button"
//                                         className={`btn btn-sm ${status === tab.value ? "btn-primary" : "btn-outline-primary"}`}
//                                         onClick={() => changeStatusTab(tab.value)}
//                                     >
//                                         {tab.label}
//                                     </button>
//                                 ))}
//                             </div>
//                             <div className="d-flex gap-2">
//                                 <input
//                                     type="search"
//                                     className="form-control form-control-sm"
//                                     style={{ minWidth: 240 }}
//                                     placeholder="Search URL..."
//                                     value={searchInput}
//                                     onChange={(e) => setSearchInput(e.target.value)}
//                                 />
//                                 <select
//                                     className="form-select form-select-sm"
//                                     style={{ width: "auto" }}
//                                     value={sort}
//                                     onChange={(e) => { setSort(e.target.value); setPage(1); }}
//                                 >
//                                     <option value="hits">Most hits</option>
//                                     <option value="recent">Most recent</option>
//                                 </select>
//                             </div>
//                         </div>

//                         {loading && !items.length ? (
//                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
//                         ) : (
//                             <div className="table-responsive">
//                                 <table className="table table-hover align-middle border">
//                                     <thead className="table-light">
//                                         <tr>
//                                             <th>SN</th>
//                                             <th>URL</th>
//                                             <th className="text-center">Hits</th>
//                                             <th>Last Referrer</th>
//                                             <th>First Seen</th>
//                                             <th>Last Seen</th>
//                                             <th>Status</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {items.length > 0 ? items.map((item, index) => (
//                                             <tr key={item.id}>
//                                                 <td className="fw-bold text-muted">{(page - 1) * PAGE_SIZE + index + 1}</td>
//                                                 <td className="fw-semibold text-danger" style={{ maxWidth: 360, wordBreak: "break-all" }}>
//                                                     <a href={`${siteOrigin}${item.url}`} target="_blank" rel="noopener noreferrer" className="text-danger text-decoration-none" title="Open this URL">
//                                                         {item.url}
//                                                     </a>
//                                                 </td>
//                                                 <td className="text-center"><span className="badge bg-dark fs-6">{item.hits}</span></td>
//                                                 <td className="small text-muted" style={{ maxWidth: 240, wordBreak: "break-all" }} title={item.last_referrer || ""}>
//                                                     {item.last_referrer || "Direct / unknown"}
//                                                 </td>
//                                                 <td className="small text-nowrap">{formatDate(item.first_seen_at)}</td>
//                                                 <td className="small text-nowrap">{formatDate(item.last_seen_at)}</td>
//                                                 <td>{STATUS_BADGE[item.status] || item.status}</td>
//                                                 <td className="text-end text-nowrap">
//                                                     {item.status !== "redirected" && (
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-sm btn-primary me-2"
//                                                             data-bs-toggle="modal"
//                                                             data-bs-target="#notFoundRedirectModal"
//                                                             onClick={() => openRedirectModal(item)}
//                                                         >
//                                                             Create Redirect
//                                                         </button>
//                                                     )}
//                                                     {item.status === "open" && (
//                                                         <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "ignored")}>
//                                                             Ignore
//                                                         </button>
//                                                     )}
//                                                     {item.status === "ignored" && (
//                                                         <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "open")}>
//                                                             Restore
//                                                         </button>
//                                                     )}
//                                                     {canDelete && (
//                                                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item)}>
//                                                             Delete
//                                                         </button>
//                                                     )}
//                                                 </td>
//                                             </tr>
//                                         )) : (
//                                             <tr><td colSpan="8" className="text-center py-4 text-muted">No 404 URLs found.</td></tr>
//                                         )}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         )}

//                         {total > PAGE_SIZE && (
//                             <div className="d-flex justify-content-between align-items-center mt-3">
//                                 <span className="small text-muted">
//                                     Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, total)} of {total}
//                                 </span>
//                                 <div className="btn-group">
//                                     <button type="button" className="btn btn-sm btn-outline-primary" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
//                                         Previous
//                                     </button>
//                                     <button type="button" className="btn btn-sm btn-outline-primary" disabled={page >= totalPages || loading} onClick={() => setPage((p) => p + 1)}>
//                                         Next
//                                     </button>
//                                 </div>
//                             </div>
//                         )}
//                         </>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             <div className="modal fade" id="notFoundRedirectModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog">
//                     <div className="modal-content">
//                         <form onSubmit={handleRedirectSubmit}>
//                             <div className="modal-header">
//                                 <h5 className="modal-title">Create Redirect</h5>
//                                 <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                             </div>
//                             <div className="modal-body p-4 bg-light row g-3 m-0">
//                                 <div className="col-md-12">
//                                     <label className="form-label fw-bold">Old URL Path (404)</label>
//                                     <input type="text" className="form-control" value={redirectForm.old_url} readOnly />
//                                 </div>
//                                 <div className="col-md-12 mt-3">
//                                     <label className="form-label fw-bold">New URL Destination *</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="new_url"
//                                         placeholder="Type / for Home Page"
//                                         value={redirectForm.new_url}
//                                         onChange={handleRedirectInput}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="col-md-6 mt-4">
//                                     <label className="form-label fw-bold">Redirect Type</label>
//                                     <select className="form-select" name="status_code" value={redirectForm.status_code} onChange={handleRedirectInput}>
//                                         <option value={301}>301 (Permanent)</option>
//                                         <option value={302}>302 (Temporary)</option>
//                                     </select>
//                                 </div>
//                                 <div className="col-md-6 mt-4 d-flex align-items-end">
//                                     <div className="form-check form-switch fs-5">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             name="is_active"
//                                             id="notFoundRedirectActive"
//                                             checked={redirectForm.is_active}
//                                             onChange={handleRedirectInput}
//                                             disabled={!canPublish}
//                                         />
//                                         <label className="form-check-label ms-2 fs-6" htmlFor="notFoundRedirectActive">
//                                             {canPublish ? "Active" : "Admin Publish Required"}
//                                         </label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="modal-footer">
//                                 <button type="button" id="notFoundRedirectModalClose" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
//                                 <button className="btn btn-primary" type="submit" disabled={saving}>
//                                     {saving ? "Saving..." : "Save Redirect"}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default NotFoundLogPage;




"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import {
    getCmsAccess,
    getDeletePermissionMessage,
    getPublishWorkflowMessage,
} from "@/utils/cmsAccess";

import BrokenLinksPanel from "./BrokenLinksPanel";
import NotFoundSeoCell from "./NotFoundSeoCell";
import { seoPathKey } from "@/app/components/ManageSeoButton";

const PAGE_SIZE = 50;

const STATUS_TABS = [
    { value: "open", label: "Not Fixed" },
    { value: "redirected", label: "Redirected" },
    { value: "ignored", label: "Ignored" },
    { value: "", label: "All" },
];

const STATUS_BADGE = {
    open: <span className="badge bg-danger">404</span>,
    redirected: <span className="badge bg-success">Redirected</span>,
    ignored: <span className="badge bg-secondary">Ignored</span>,
};

const DateTime = ({ value }) => {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return "-";
    return (
        <>
            <div>{date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
            <div className="text-muted">{date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
        </>
    );
};

const initialRedirectForm = { old_url: "", new_url: "", status_code: 301, is_active: true };

const NotFoundLogPage = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish, canDelete, canAccessPath } = getCmsAccess(user);

    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [summary, setSummary] = useState({ open: { urls: 0, hits: 0 }, redirected: { urls: 0, hits: 0 }, ignored: { urls: 0, hits: 0 } });
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("open");
    const [sort, setSort] = useState("hits");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [redirectForm, setRedirectForm] = useState({ ...initialRedirectForm, is_active: canPublish });
    const [saving, setSaving] = useState(false);
    // "visitors" = URLs visitors hit (404 log), "links" = broken links found inside pages & blogs
    const [view, setView] = useState("visitors");
    const [linksRefreshKey, setLinksRefreshKey] = useState(0);

    // /cms/redirects/404-log?tab=broken-links opens the Broken Links tab directly.
    useEffect(() => {
        if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("tab") === "broken-links") {
            setView("links");
        }
    }, []);

    const authHeaders = useCallback(() => {
        const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
        return { headers: { Authorization: `Bearer ${token}` } };
    }, [authToken]);

    // saved SEO records by URL, for the Indexation column
    const [seoRows, setSeoRows] = useState({});
    const fetchSeoRows = useCallback(async () => {
        try {
            const { data } = await api.get("/seo-tag", authHeaders());
            const map = {};
            [...(Array.isArray(data) ? data : [])]
                .sort((a, b) =>
                    (a.status === "active") - (b.status === "active") ||
                    new Date(a.updated_at) - new Date(b.updated_at) ||
                    a.id - b.id)
                .forEach((r) => { map[seoPathKey(r.page_name, true)] = r; }); // best row wins
            setSeoRows(map);
        } catch {
            toast.error("Could not load saved SEO records.");
        }
    }, [authHeaders]);
    useEffect(() => { fetchSeoRows(); }, [fetchSeoRows]);

    const renderSeo = (path) => (
        <NotFoundSeoCell path={path} row={seoRows[seoPathKey(path, true)]} onSaved={fetchSeoRows} />
    );

    const fetchLog = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ sort, page: String(page), limit: String(PAGE_SIZE) });
            if (status) params.set("status", status);
            if (search) params.set("search", search);
            const response = await api.get(`/not-found-log?${params.toString()}`, authHeaders());
            const data = response.data || {};
            setItems(data.items || []);
            setTotal(Number(data.total) || 0);
            if (data.summary) setSummary(data.summary);
        } catch (err) {
            toast.error(err.response?.data?.message || "Error fetching 404 log.");
        } finally {
            setLoading(false);
        }
    }, [status, sort, search, page, authHeaders]);

    useEffect(() => { fetchLog(); }, [fetchLog]);

    // Search waits until typing stops.
    useEffect(() => {
        const timer = setTimeout(() => {
            setPage(1);
            setSearch(searchInput.trim());
        }, 400);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const changeStatusTab = (value) => {
        setStatus(value);
        setPage(1);
    };

    const updateStatus = async (item, nextStatus) => {
        try {
            await api.patch(`/not-found-log/${item.id}/status`, { status: nextStatus }, authHeaders());
            toast.success(nextStatus === "ignored" ? "URL ignored." : "URL restored.");
            fetchLog();
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not update this URL.");
        }
    };

    const deleteHandler = async (item) => {
        if (!canDelete) {
            toast.error(getDeletePermissionMessage("this 404 entry"));
            return;
        }
        if (!window.confirm(`Remove ${item.url} from the 404 log?`)) return;
        try {
            await api.delete(`/not-found-log/${item.id}`, authHeaders());
            toast.success("Entry removed.");
            fetchLog();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete.");
        }
    };

    const openRedirectModal = (item) => {
        setRedirectForm({ ...initialRedirectForm, old_url: item.url, is_active: canPublish });
    };

    const handleRedirectInput = (e) => {
        const { name, value, type, checked } = e.target;
        setRedirectForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleRedirectSubmit = async (e) => {
        e.preventDefault();
        const newUrl = redirectForm.new_url.trim();
        if (!newUrl) {
            toast.error("Enter the new URL.");
            return;
        }
        setSaving(true);
        try {
            if (!canPublish && redirectForm.is_active) {
                toast.info(getPublishWorkflowMessage("This redirect"));
            }
            await api.post(
                "/redirects",
                {
                    old_url: redirectForm.old_url,
                    new_url: newUrl,
                    status_code: Number(redirectForm.status_code) || 301,
                    is_active: redirectForm.is_active,
                },
                authHeaders()
            );
            toast.success(redirectForm.is_active && canPublish ? "Redirect created." : "Redirect saved. It will work once an admin publishes it.");
            document.getElementById("notFoundRedirectModalClose")?.click();
            fetchLog();
            setLinksRefreshKey((key) => key + 1);
        } catch (err) {
            const message = err.response?.data?.message;
            toast.error(Array.isArray(message) ? message.join(" ") : message || "Error creating redirect.");
        } finally {
            setSaving(false);
        }
    };

    const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5 px-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <ul className="nav nav-tabs mb-4">
                            <li className="nav-item">
                                <button type="button" className={`nav-link ${view === "visitors" ? "active fw-bold" : ""}`} onClick={() => setView("visitors")}>
                                    Visitor 404s
                                </button>
                            </li>
                            <li className="nav-item">
                                <button type="button" className={`nav-link ${view === "links" ? "active fw-bold" : ""}`} onClick={() => setView("links")}>
                                    Broken Links in Pages &amp; Blogs
                                </button>
                            </li>
                        </ul>

                        {view === "links" && (
                            <BrokenLinksPanel
                                authHeaders={authHeaders}
                                canDelete={canDelete}
                                canAccessPath={canAccessPath}
                                refreshKey={linksRefreshKey}
                                renderSeo={renderSeo}
                                onCreateRedirect={(path) => openRedirectModal({ url: path })}
                            />
                        )}

                        {view === "visitors" && (
                        <>
                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                            <div>
                                <h1 className="h3 mb-1 text-gray-800">404 Log</h1>
                                <p className="text-muted small mb-0">
                                    URLs visitors opened that returned &quot;Page Not Found&quot;, with how often each was hit. Add a redirect to fix them.
                                </p>
                            </div>
                            <div className="d-flex gap-2">
                                <Link href="/cms/redirects" className="btn btn-outline-primary shadow-sm px-3">
                                    Manage Redirects
                                </Link>
                                <button type="button" className="btn btn-outline-secondary shadow-sm px-3" onClick={fetchLog} disabled={loading}>
                                    Refresh
                                </button>
                            </div>
                        </div>

                        <div className="row g-3 mb-4">
                            <div className="col-md-4">
                                <div className="border rounded p-3 h-100">
                                    <div className="small text-muted">Not fixed (still 404)</div>
                                    <div className="h4 mb-0 text-danger">{summary.open?.urls || 0} URLs</div>
                                    <div className="small text-muted">{summary.open?.hits || 0} hits</div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="border rounded p-3 h-100">
                                    <div className="small text-muted">Redirected</div>
                                    <div className="h4 mb-0 text-success">{summary.redirected?.urls || 0} URLs</div>
                                    <div className="small text-muted">{summary.redirected?.hits || 0} hits</div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="border rounded p-3 h-100">
                                    <div className="small text-muted">Ignored</div>
                                    <div className="h4 mb-0 text-secondary">{summary.ignored?.urls || 0} URLs</div>
                                    <div className="small text-muted">{summary.ignored?.hits || 0} hits</div>
                                </div>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                            <div className="btn-group" role="group" aria-label="Filter by status">
                                {STATUS_TABS.map((tab) => (
                                    <button
                                        key={tab.value || "all"}
                                        type="button"
                                        className={`btn btn-sm ${status === tab.value ? "btn-primary" : "btn-outline-primary"}`}
                                        onClick={() => changeStatusTab(tab.value)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            <div className="d-flex gap-2">
                                <input
                                    type="search"
                                    className="form-control form-control-sm"
                                    style={{ minWidth: 240 }}
                                    placeholder="Search URL..."
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                />
                                <select
                                    className="form-select form-select-sm"
                                    style={{ width: "auto" }}
                                    value={sort}
                                    onChange={(e) => { setSort(e.target.value); setPage(1); }}
                                >
                                    <option value="hits">Most hits</option>
                                    <option value="recent">Most recent</option>
                                </select>
                            </div>
                        </div>

                        {loading && !items.length ? (
                            <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle border">
                                    <thead className="table-light">
                                        <tr>
                                            <th>SN</th>
                                            <th style={{ minWidth: 300 }}>URL</th>
                                            <th className="text-center">Hits</th>
                                            <th>Last Referrer</th>
                                            <th>First Seen</th>
                                            <th>Last Seen</th>
                                            <th>Status</th>
                                            <th>Indexation &amp; SEO</th>
                                            <th className="text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.length > 0 ? items.map((item, index) => (
                                            <tr key={item.id}>
                                                <td className="fw-bold text-muted">{(page - 1) * PAGE_SIZE + index + 1}</td>
                                                <td className="fw-semibold text-danger">
<div style={{ minWidth: 280, maxWidth: 420, overflowWrap: "anywhere" }}>
                                                    <a href={`${siteOrigin}${item.url}`} target="_blank" rel="noopener noreferrer" className="text-danger text-decoration-none" title="Open this URL">
                                                        {item.url}
                                                    </a>
                                                </div>
</td>
                                                <td className="text-center"><span className="badge bg-dark fs-6">{item.hits}</span></td>
                                                <td className="small text-muted" style={{ maxWidth: 180, wordBreak: "break-all" }} title={item.last_referrer || ""}>
                                                    {item.last_referrer || "Direct / unknown"}
                                                </td>
                                                <td className="small text-nowrap"><DateTime value={item.first_seen_at} /></td>
                                                <td className="small text-nowrap"><DateTime value={item.last_seen_at} /></td>
                                                <td>{STATUS_BADGE[item.status] || item.status}</td>
                                                <td>
                                                    {item.status === "redirected"
                                                        ? <span className="small text-muted">Redirects, so this URL is not indexed</span>
                                                        : renderSeo(item.url)}
                                                </td>
                                                <td style={{ width: 1 }}>
<div className="d-flex flex-column gap-2 text-nowrap">
                                                    {item.status !== "redirected" && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-primary"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#notFoundRedirectModal"
                                                            onClick={() => openRedirectModal(item)}
                                                        >
                                                            Create Redirect
                                                        </button>
                                                    )}
                                                    {item.status === "open" && (
                                                        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateStatus(item, "ignored")}>
                                                            Ignore
                                                        </button>
                                                    )}
                                                    {item.status === "ignored" && (
                                                        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateStatus(item, "open")}>
                                                            Restore
                                                        </button>
                                                    )}
                                                    {canDelete && (
                                                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item)}>
                                                            Delete
                                                        </button>
                                                    )}
                                                </div>
</td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="9" className="text-center py-4 text-muted">No 404 URLs found.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {total > PAGE_SIZE && (
                            <div className="d-flex justify-content-between align-items-center mt-3">
                                <span className="small text-muted">
                                    Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, total)} of {total}
                                </span>
                                <div className="btn-group">
                                    <button type="button" className="btn btn-sm btn-outline-primary" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
                                        Previous
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-primary" disabled={page >= totalPages || loading} onClick={() => setPage((p) => p + 1)}>
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                        </>
                        )}
                    </div>
                </div>
            </div>

            <div className="modal fade" id="notFoundRedirectModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <form onSubmit={handleRedirectSubmit}>
                            <div className="modal-header">
                                <h5 className="modal-title">Create Redirect</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body p-4 bg-light row g-3 m-0">
                                <div className="col-md-12">
                                    <label className="form-label fw-bold">Old URL Path (404)</label>
                                    <input type="text" className="form-control" value={redirectForm.old_url} readOnly />
                                </div>
                                <div className="col-md-12 mt-3">
                                    <label className="form-label fw-bold">New URL Destination *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="new_url"
                                        placeholder="Type / for Home Page"
                                        value={redirectForm.new_url}
                                        onChange={handleRedirectInput}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mt-4">
                                    <label className="form-label fw-bold">Redirect Type</label>
                                    <select className="form-select" name="status_code" value={redirectForm.status_code} onChange={handleRedirectInput}>
                                        <option value={301}>301 (Permanent)</option>
                                        <option value={302}>302 (Temporary)</option>
                                    </select>
                                </div>
                                <div className="col-md-6 mt-4 d-flex align-items-end">
                                    <div className="form-check form-switch fs-5">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            name="is_active"
                                            id="notFoundRedirectActive"
                                            checked={redirectForm.is_active}
                                            onChange={handleRedirectInput}
                                            disabled={!canPublish}
                                        />
                                        <label className="form-check-label ms-2 fs-6" htmlFor="notFoundRedirectActive">
                                            {canPublish ? "Active" : "Admin Publish Required"}
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" id="notFoundRedirectModalClose" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                <button className="btn btn-primary" type="submit" disabled={saving}>
                                    {saving ? "Saving..." : "Save Redirect"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default NotFoundLogPage;
