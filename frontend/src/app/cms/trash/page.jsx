// // "use client";
// // import React, { useState, useEffect, useCallback, useMemo } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess } from "@/utils/cmsAccess";

// // const TYPE_LABEL = { page: "Page", blog: "Blog" };

// // const formatDateTime = (value) => {
// //     if (!value) return "-";
// //     const d = new Date(value);
// //     return Number.isNaN(d.getTime())
// //         ? "-"
// //         : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// // };

// // const CmsTrash = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken) || user?.token;
// //     const { isAdmin, canDelete } = getCmsAccess(user);

// //     const [items, setItems] = useState([]);
// //     const [retentionDays, setRetentionDays] = useState(30);
// //     const [loading, setLoading] = useState(true);
// //     const [busyKey, setBusyKey] = useState(null);
// //     const [typeFilter, setTypeFilter] = useState("all");
// //     const [search, setSearch] = useState("");

// //     const authConfig = useCallback(() => {
// //         const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //         return { headers: { Authorization: `Bearer ${token}` } };
// //     }, [authToken]);

// //     const fetchTrash = useCallback(async () => {
// //         setLoading(true);
// //         try {
// //             const response = await api.get("/trash", authConfig());
// //             setItems(response.data?.items || []);
// //             if (response.data?.retention_days) setRetentionDays(response.data.retention_days);
// //         } catch (error) {
// //             if (error?.response?.status === 403) {
// //                 toast.error("You do not have permission to view the Trash.");
// //             } else {
// //                 toast.error("Could not load the Trash.");
// //             }
// //         } finally {
// //             setLoading(false);
// //         }
// //     }, [authConfig]);

// //     useEffect(() => {
// //         if (user) fetchTrash();
// //     }, [user, fetchTrash]);

// //     const visibleItems = useMemo(() => {
// //         const q = search.trim().toLowerCase();
// //         return items.filter((item) => {
// //             if (typeFilter !== "all" && item.type !== typeFilter) return false;
// //             if (!q) return true;
// //             return `${item.title} ${item.slug || ""} ${item.deleted_by || ""}`.toLowerCase().includes(q);
// //         });
// //     }, [items, typeFilter, search]);

// //     const counts = useMemo(
// //         () => ({
// //             all: items.length,
// //             page: items.filter((i) => i.type === "page").length,
// //             blog: items.filter((i) => i.type === "blog").length,
// //         }),
// //         [items]
// //     );

// //     const restoreItem = async (item) => {
// //         if (!window.confirm(`Restore this ${TYPE_LABEL[item.type].toLowerCase()}?\n\n"${item.title}" will come back with its previous status (${item.status || "Draft"}).`)) return;
// //         const key = `${item.type}-${item.id}`;
// //         setBusyKey(key);
// //         try {
// //             await api.post(`/trash/${item.type}/${item.id}/restore`, {}, authConfig());
// //             toast.success(`${TYPE_LABEL[item.type]} restored.`);
// //             setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
// //         } catch (error) {
// //             toast.error(error?.response?.data?.message || "Failed to restore.");
// //         } finally {
// //             setBusyKey(null);
// //         }
// //     };

// //     const deleteForever = async (item) => {
// //         if (!isAdmin) return;
// //         if (!window.confirm(`Delete "${item.title}" permanently?\n\nThis cannot be undone.`)) return;
// //         const key = `${item.type}-${item.id}`;
// //         setBusyKey(key);
// //         try {
// //             await api.delete(`/trash/${item.type}/${item.id}`, authConfig());
// //             toast.success(`${TYPE_LABEL[item.type]} deleted permanently.`);
// //             setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
// //         } catch (error) {
// //             toast.error(error?.response?.data?.message || "Failed to delete permanently.");
// //         } finally {
// //             setBusyKey(null);
// //         }
// //     };

// //     const emptyTrash = async () => {
// //         if (!isAdmin || !items.length) return;
// //         if (!window.confirm(`Empty the Trash?\n\nAll ${items.length} item(s) will be deleted permanently. This cannot be undone.`)) return;
// //         setBusyKey("empty");
// //         try {
// //             await api.delete("/trash", authConfig());
// //             toast.success("Trash emptied.");
// //             setItems([]);
// //         } catch (error) {
// //             toast.error(error?.response?.data?.message || "Failed to empty the Trash.");
// //         } finally {
// //             setBusyKey(null);
// //         }
// //     };

// //     if (user && !canDelete) {
// //         return (
// //             <AuthMainLayout>
// //                 <div className="container my-5">
// //                     <div className="alert alert-warning">You do not have permission to view the Trash. Please contact an administrator.</div>
// //                 </div>
// //             </AuthMainLayout>
// //         );
// //     }

// //     return (
// //         <AuthMainLayout>
// //             <div className="container-fluid my-5">
// //                 <div className="card shadow-sm border-0">
// //                     <div className="card-body p-4">
// //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
// //                             <div>
// //                                 <h1 className="h3 mb-1 text-gray-800">Trash</h1>
// //                                 <p className="text-muted mb-0" style={{ fontSize: 14 }}>
// //                                     Deleted pages and blogs wait here. Items are removed for good after {retentionDays} days.
// //                                 </p>
// //                             </div>
// //                             <div className="d-flex gap-2">
// //                                 <button type="button" className="btn btn-outline-secondary" onClick={fetchTrash} disabled={loading}>
// //                                     Refresh
// //                                 </button>
// //                                 {isAdmin && (
// //                                     <button type="button" className="btn btn-outline-danger" onClick={emptyTrash} disabled={!items.length || busyKey === "empty"}>
// //                                         Empty Trash
// //                                     </button>
// //                                 )}
// //                             </div>
// //                         </div>

// //                         <div className="row g-2 mb-3 align-items-center">
// //                             <div className="col-md-6">
// //                                 <div className="btn-group" role="group" aria-label="Filter by type">
// //                                     {[
// //                                         ["all", "All"],
// //                                         ["page", "Pages"],
// //                                         ["blog", "Blogs"],
// //                                     ].map(([value, label]) => (
// //                                         <button
// //                                             key={value}
// //                                             type="button"
// //                                             className={`btn btn-sm ${typeFilter === value ? "btn-primary" : "btn-outline-primary"}`}
// //                                             onClick={() => setTypeFilter(value)}
// //                                         >
// //                                             {label} ({counts[value]})
// //                                         </button>
// //                                     ))}
// //                                 </div>
// //                             </div>
// //                             <div className="col-md-6">
// //                                 <input
// //                                     type="search"
// //                                     className="form-control"
// //                                     placeholder="Search by title, URL or who deleted it"
// //                                     value={search}
// //                                     onChange={(e) => setSearch(e.target.value)}
// //                                 />
// //                             </div>
// //                         </div>

// //                         {loading ? (
// //                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
// //                         ) : visibleItems.length === 0 ? (
// //                             <div className="text-center text-muted py-5 border rounded bg-light">
// //                                 {items.length === 0 ? "The Trash is empty." : "Nothing in the Trash matches your filter."}
// //                             </div>
// //                         ) : (
// //                             <div className="table-responsive">
// //                                 <table className="table table-hover align-middle border" style={{ width: "100%" }}>
// //                                     <thead className="table-light">
// //                                         <tr>
// //                                             <th>Title</th>
// //                                             <th>Type</th>
// //                                             <th>Status when deleted</th>
// //                                             <th>Deleted by</th>
// //                                             <th>Deleted on</th>
// //                                             <th>Auto-delete</th>
// //                                             <th className="text-end">Actions</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {visibleItems.map((item) => {
// //                                             const key = `${item.type}-${item.id}`;
// //                                             const busy = busyKey === key;
// //                                             return (
// //                                                 <tr key={key}>
// //                                                     <td>
// //                                                         <div className="fw-semibold text-dark">{item.title}</div>
// //                                                         {item.slug && (
// //                                                             <small className="text-muted">{item.type === "blog" ? `/blog/${item.slug}` : `/${item.slug}`}</small>
// //                                                         )}
// //                                                     </td>
// //                                                     <td>
// //                                                         <span className={`badge ${item.type === "blog" ? "bg-info text-dark" : "bg-secondary"}`}>{TYPE_LABEL[item.type]}</span>
// //                                                     </td>
// //                                                     <td>
// //                                                         <span className={`badge rounded-pill px-3 py-2 ${item.status === "Published" ? "bg-success" : "bg-warning text-dark"}`}>
// //                                                             {item.status || "Draft"}
// //                                                         </span>
// //                                                     </td>
// //                                                     <td>{item.deleted_by || <span className="text-muted">-</span>}</td>
// //                                                     <td style={{ whiteSpace: "nowrap" }}>{formatDateTime(item.deleted_at)}</td>
// //                                                     <td style={{ whiteSpace: "nowrap" }}>
// //                                                         <span className={`badge ${item.days_left <= 7 ? "bg-danger" : "bg-light text-dark border"}`}>
// //                                                             {item.days_left === 0 ? "Today" : `in ${item.days_left} day${item.days_left === 1 ? "" : "s"}`}
// //                                                         </span>
// //                                                     </td>
// //                                                     <td className="text-end" style={{ whiteSpace: "nowrap" }}>
// //                                                         <button type="button" className="btn btn-sm btn-success me-2 shadow-sm" disabled={busy} onClick={() => restoreItem(item)}>
// //                                                             Restore
// //                                                         </button>
// //                                                         {isAdmin && (
// //                                                             <button type="button" className="btn btn-sm btn-danger shadow-sm" disabled={busy} onClick={() => deleteForever(item)}>
// //                                                                 Delete forever
// //                                                             </button>
// //                                                         )}
// //                                                     </td>
// //                                                 </tr>
// //                                             );
// //                                         })}
// //                                     </tbody>
// //                                 </table>
// //                             </div>
// //                         )}

// //                         <p className="text-muted mt-3 mb-0" style={{ fontSize: 13 }}>
// //                             A page or blog in the Trash is no longer visible on the website. Its URL stays reserved, so restoring it never clashes with a new page.
// //                         </p>
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsTrash;




// "use client";
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess } from "@/utils/cmsAccess";

// const TYPE_LABEL = { page: "Page", blog: "Blog", image: "Image" };

// const formatDateTime = (value) => {
//     if (!value) return "-";
//     const d = new Date(value);
//     return Number.isNaN(d.getTime())
//         ? "-"
//         : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// };

// const CmsTrash = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken) || user?.token;
//     const { isAdmin, canDelete } = getCmsAccess(user);

//     const [items, setItems] = useState([]);
//     const [retentionDays, setRetentionDays] = useState(30);
//     const [loading, setLoading] = useState(true);
//     const [busyKey, setBusyKey] = useState(null);
//     const [typeFilter, setTypeFilter] = useState("all");
//     const [search, setSearch] = useState("");

//     const authConfig = useCallback(() => {
//         const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//         return { headers: { Authorization: `Bearer ${token}` } };
//     }, [authToken]);

//     const fetchTrash = useCallback(async () => {
//         setLoading(true);
//         try {
//             const response = await api.get("/trash", authConfig());
//             setItems(response.data?.items || []);
//             if (response.data?.retention_days) setRetentionDays(response.data.retention_days);
//         } catch (error) {
//             if (error?.response?.status === 403) {
//                 toast.error("You do not have permission to view the Trash.");
//             } else {
//                 toast.error("Could not load the Trash.");
//             }
//         } finally {
//             setLoading(false);
//         }
//     }, [authConfig]);

//     useEffect(() => {
//         if (user) fetchTrash();
//     }, [user, fetchTrash]);

//     const visibleItems = useMemo(() => {
//         const q = search.trim().toLowerCase();
//         return items.filter((item) => {
//             if (typeFilter !== "all" && item.type !== typeFilter) return false;
//             if (!q) return true;
//             return `${item.title} ${item.slug || ""} ${item.filename || ""} ${item.folder || ""} ${item.deleted_by || ""}`.toLowerCase().includes(q);
//         });
//     }, [items, typeFilter, search]);

//     const counts = useMemo(
//         () => ({
//             all: items.length,
//             page: items.filter((i) => i.type === "page").length,
//             blog: items.filter((i) => i.type === "blog").length,
//             image: items.filter((i) => i.type === "image").length,
//         }),
//         [items]
//     );

//     const restoreItem = async (item) => {
//         if (!window.confirm(`Restore this ${TYPE_LABEL[item.type].toLowerCase()}?\n\n"${item.title}" will come back with its previous status (${item.status || "Draft"}).`)) return;
//         const key = `${item.type}-${item.id}`;
//         setBusyKey(key);
//         try {
//             await api.post(`/trash/${item.type}/${item.id}/restore`, {}, authConfig());
//             toast.success(`${TYPE_LABEL[item.type]} restored.`);
//             setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to restore.");
//         } finally {
//             setBusyKey(null);
//         }
//     };

//     const deleteForever = async (item) => {
//         if (!isAdmin) return;
//         if (!window.confirm(`Delete "${item.title}" permanently?\n\nThis cannot be undone.`)) return;
//         const key = `${item.type}-${item.id}`;
//         setBusyKey(key);
//         try {
//             await api.delete(`/trash/${item.type}/${item.id}`, authConfig());
//             toast.success(`${TYPE_LABEL[item.type]} deleted permanently.`);
//             setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to delete permanently.");
//         } finally {
//             setBusyKey(null);
//         }
//     };

//     const emptyTrash = async () => {
//         if (!isAdmin || !items.length) return;
//         if (!window.confirm(`Empty the Trash?\n\nAll ${items.length} item(s) will be deleted permanently. This cannot be undone.`)) return;
//         setBusyKey("empty");
//         try {
//             await api.delete("/trash", authConfig());
//             toast.success("Trash emptied.");
//             setItems([]);
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to empty the Trash.");
//         } finally {
//             setBusyKey(null);
//         }
//     };

//     if (user && !canDelete) {
//         return (
//             <AuthMainLayout>
//                 <div className="container my-5">
//                     <div className="alert alert-warning">You do not have permission to view the Trash. Please contact an administrator.</div>
//                 </div>
//             </AuthMainLayout>
//         );
//     }

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-body p-4">
//                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
//                             <div>
//                                 <h1 className="h3 mb-1 text-gray-800">Trash</h1>
//                                 <p className="text-muted mb-0" style={{ fontSize: 14 }}>
//                                     Deleted pages, blogs and images wait here. Items are removed for good after {retentionDays} days.
//                                 </p>
//                             </div>
//                             <div className="d-flex gap-2">
//                                 <button type="button" className="btn btn-outline-secondary" onClick={fetchTrash} disabled={loading}>
//                                     Refresh
//                                 </button>
//                                 {isAdmin && (
//                                     <button type="button" className="btn btn-outline-danger" onClick={emptyTrash} disabled={!items.length || busyKey === "empty"}>
//                                         Empty Trash
//                                     </button>
//                                 )}
//                             </div>
//                         </div>

//                         <div className="row g-2 mb-3 align-items-center">
//                             <div className="col-md-6">
//                                 <div className="btn-group" role="group" aria-label="Filter by type">
//                                     {[
//                                         ["all", "All"],
//                                         ["page", "Pages"],
//                                         ["blog", "Blogs"],
//                                         ["image", "Images"],
//                                     ].map(([value, label]) => (
//                                         <button
//                                             key={value}
//                                             type="button"
//                                             className={`btn btn-sm ${typeFilter === value ? "btn-primary" : "btn-outline-primary"}`}
//                                             onClick={() => setTypeFilter(value)}
//                                         >
//                                             {label} ({counts[value]})
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>
//                             <div className="col-md-6">
//                                 <input
//                                     type="search"
//                                     className="form-control"
//                                     placeholder="Search by title, URL, filename or who deleted it"
//                                     value={search}
//                                     onChange={(e) => setSearch(e.target.value)}
//                                 />
//                             </div>
//                         </div>

//                         {loading ? (
//                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
//                         ) : visibleItems.length === 0 ? (
//                             <div className="text-center text-muted py-5 border rounded bg-light">
//                                 {items.length === 0 ? "The Trash is empty." : "Nothing in the Trash matches your filter."}
//                             </div>
//                         ) : (
//                             <div className="table-responsive">
//                                 <table className="table table-hover align-middle border" style={{ width: "100%" }}>
//                                     <thead className="table-light">
//                                         <tr>
//                                             <th>Title</th>
//                                             <th>Type</th>
//                                             <th>Status when deleted</th>
//                                             <th>Deleted by</th>
//                                             <th>Deleted on</th>
//                                             <th>Auto-delete</th>
//                                             <th className="text-end">Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {visibleItems.map((item) => {
//                                             const key = `${item.type}-${item.id}`;
//                                             const busy = busyKey === key;
//                                             return (
//                                                 <tr key={key}>
//                                                     <td>
//                                                         <div className="fw-semibold text-dark">{item.title}</div>
//                                                         {item.slug && (
//                                                             <small className="text-muted d-block">{item.type === "blog" ? `/blog/${item.slug}` : `/${item.slug}`}</small>
//                                                         )}
//                                                         {item.type === "image" && <small className="text-muted d-block">{item.folder}/{item.filename}</small>}
//                                                     </td>
//                                                     <td>
//                                                         <span className={`badge ${item.type === "blog" ? "bg-info text-dark" : item.type === "image" ? "bg-warning text-dark" : "bg-secondary"}`}>{TYPE_LABEL[item.type]}</span>
//                                                     </td>
//                                                     <td>
//                                                         <span className={`badge rounded-pill px-3 py-2 ${item.status === "Published" ? "bg-success" : "bg-warning text-dark"}`}>
//                                                             {item.status || "Draft"}
//                                                         </span>
//                                                     </td>
//                                                     <td>{item.deleted_by || <span className="text-muted">-</span>}</td>
//                                                     <td style={{ whiteSpace: "nowrap" }}>{formatDateTime(item.deleted_at)}</td>
//                                                     <td style={{ whiteSpace: "nowrap" }}>
//                                                         <span className={`badge ${item.days_left <= 7 ? "bg-danger" : "bg-light text-dark border"}`}>
//                                                             {item.days_left === 0 ? "Today" : `in ${item.days_left} day${item.days_left === 1 ? "" : "s"}`}
//                                                         </span>
//                                                     </td>
//                                                     <td className="text-end" style={{ whiteSpace: "nowrap" }}>
//                                                         <button type="button" className="btn btn-sm btn-success me-2 shadow-sm" disabled={busy} onClick={() => restoreItem(item)}>
//                                                             Restore
//                                                         </button>
//                                                         {isAdmin && (
//                                                             <button type="button" className="btn btn-sm btn-danger shadow-sm" disabled={busy} onClick={() => deleteForever(item)}>
//                                                                 Delete forever
//                                                             </button>
//                                                         )}
//                                                     </td>
//                                                 </tr>
//                                             );
//                                         })}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         )}

//                         <p className="text-muted mt-3 mb-0" style={{ fontSize: 13 }}>
//                             A page or blog in the Trash is no longer visible on the website. Images are hidden without moving their files, so their existing URLs remain intact if you restore them.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsTrash;




"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";

const TYPE_LABEL = { page: "Page", blog: "Blog", city: "City", image: "Image" };

const formatDateTime = (value) => {
    if (!value) return "-";
    const d = new Date(value);
    return Number.isNaN(d.getTime())
        ? "-"
        : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

const CmsTrash = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken) || user?.token;
    const { isAdmin, canDelete } = getCmsAccess(user);

    const [items, setItems] = useState([]);
    const [retentionDays, setRetentionDays] = useState(30);
    const [loading, setLoading] = useState(true);
    const [busyKey, setBusyKey] = useState(null);
    const [typeFilter, setTypeFilter] = useState("all");
    const [search, setSearch] = useState("");

    const authConfig = useCallback(() => {
        const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
        return { headers: { Authorization: `Bearer ${token}` } };
    }, [authToken]);

    const fetchTrash = useCallback(async () => {
        setLoading(true);
        try {
            const response = await api.get("/trash", authConfig());
            setItems(response.data?.items || []);
            if (response.data?.retention_days) setRetentionDays(response.data.retention_days);
        } catch (error) {
            if (error?.response?.status === 403) {
                toast.error("You do not have permission to view the Trash.");
            } else {
                toast.error("Could not load the Trash.");
            }
        } finally {
            setLoading(false);
        }
    }, [authConfig]);

    useEffect(() => {
        if (user) fetchTrash();
    }, [user, fetchTrash]);

    const visibleItems = useMemo(() => {
        const q = search.trim().toLowerCase();
        return items.filter((item) => {
            if (typeFilter !== "all" && item.type !== typeFilter) return false;
            if (!q) return true;
            return `${item.title} ${item.slug || ""} ${item.filename || ""} ${item.folder || ""} ${item.deleted_by || ""}`.toLowerCase().includes(q);
        });
    }, [items, typeFilter, search]);

    const counts = useMemo(
        () => ({
            all: items.length,
            page: items.filter((i) => i.type === "page").length,
            blog: items.filter((i) => i.type === "blog").length,
            city: items.filter((i) => i.type === "city").length,
            image: items.filter((i) => i.type === "image").length,
        }),
        [items]
    );

    const restoreItem = async (item) => {
        if (!window.confirm(`Restore this ${TYPE_LABEL[item.type].toLowerCase()}?\n\n"${item.title}" will come back with its previous status (${item.status || "Draft"}).`)) return;
        const key = `${item.type}-${item.id}`;
        setBusyKey(key);
        try {
            await api.post(`/trash/${item.type}/${item.id}/restore`, {}, authConfig());
            toast.success(`${TYPE_LABEL[item.type]} restored.`);
            setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to restore.");
        } finally {
            setBusyKey(null);
        }
    };

    const deleteForever = async (item) => {
        if (!isAdmin) return;
        if (!window.confirm(`Delete "${item.title}" permanently?\n\nThis cannot be undone.`)) return;
        const key = `${item.type}-${item.id}`;
        setBusyKey(key);
        try {
            await api.delete(`/trash/${item.type}/${item.id}`, authConfig());
            toast.success(`${TYPE_LABEL[item.type]} deleted permanently.`);
            setItems((prev) => prev.filter((i) => !(i.type === item.type && i.id === item.id)));
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to delete permanently.");
        } finally {
            setBusyKey(null);
        }
    };

    const emptyTrash = async () => {
        if (!isAdmin || !items.length) return;
        if (!window.confirm(`Empty the Trash?\n\nAll ${items.length} item(s) will be deleted permanently. This cannot be undone.`)) return;
        setBusyKey("empty");
        try {
            await api.delete("/trash", authConfig());
            toast.success("Trash emptied.");
            setItems([]);
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to empty the Trash.");
        } finally {
            setBusyKey(null);
        }
    };

    if (user && !canDelete) {
        return (
            <AuthMainLayout>
                <div className="container my-5">
                    <div className="alert alert-warning">You do not have permission to view the Trash. Please contact an administrator.</div>
                </div>
            </AuthMainLayout>
        );
    }

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div>
                                <h1 className="h3 mb-1 text-gray-800">Trash</h1>
                                <p className="text-muted mb-0" style={{ fontSize: 14 }}>
                                    Deleted pages, blogs, cities and images wait here. Items are removed for good after {retentionDays} days.
                                </p>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="button" className="btn btn-outline-secondary" onClick={fetchTrash} disabled={loading}>
                                    Refresh
                                </button>
                                {isAdmin && (
                                    <button type="button" className="btn btn-outline-danger" onClick={emptyTrash} disabled={!items.length || busyKey === "empty"}>
                                        Empty Trash
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="row g-2 mb-3 align-items-center">
                            <div className="col-md-6">
                                <div className="btn-group" role="group" aria-label="Filter by type">
                                    {[
                                        ["all", "All"],
                                        ["page", "Pages"],
                                        ["blog", "Blogs"],
                                        ["city", "Cities"],
                                        ["image", "Images"],
                                    ].map(([value, label]) => (
                                        <button
                                            key={value}
                                            type="button"
                                            className={`btn btn-sm ${typeFilter === value ? "btn-primary" : "btn-outline-primary"}`}
                                            onClick={() => setTypeFilter(value)}
                                        >
                                            {label} ({counts[value]})
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Search by title, URL, filename or who deleted it"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        {loading ? (
                            <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
                        ) : visibleItems.length === 0 ? (
                            <div className="text-center text-muted py-5 border rounded bg-light">
                                {items.length === 0 ? "The Trash is empty." : "Nothing in the Trash matches your filter."}
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle border" style={{ width: "100%" }}>
                                    <thead className="table-light">
                                        <tr>
                                            <th>Title</th>
                                            <th>Type</th>
                                            <th>Status when deleted</th>
                                            <th>Deleted by</th>
                                            <th>Deleted on</th>
                                            <th>Auto-delete</th>
                                            <th className="text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {visibleItems.map((item) => {
                                            const key = `${item.type}-${item.id}`;
                                            const busy = busyKey === key;
                                            return (
                                                <tr key={key}>
                                                    <td>
                                                        <div className="fw-semibold text-dark">{item.title}</div>
                                                        {item.slug && (
                                                            <small className="text-muted d-block">{item.type === "blog" ? `/blog/${item.slug}` : `/${item.slug}`}</small>
                                                        )}
                                                        {item.type === "image" && <small className="text-muted d-block">{item.folder}/{item.filename}</small>}
                                                    </td>
                                                    <td>
                                                        <span className={`badge ${item.type === "blog" ? "bg-info text-dark" : item.type === "image" ? "bg-warning text-dark" : "bg-secondary"}`}>{TYPE_LABEL[item.type]}</span>
                                                    </td>
                                                    <td>
                                                        <span className={`badge rounded-pill px-3 py-2 ${item.status === "Published" ? "bg-success" : "bg-warning text-dark"}`}>
                                                            {item.status || "Draft"}
                                                        </span>
                                                    </td>
                                                    <td>{item.deleted_by || <span className="text-muted">-</span>}</td>
                                                    <td style={{ whiteSpace: "nowrap" }}>{formatDateTime(item.deleted_at)}</td>
                                                    <td style={{ whiteSpace: "nowrap" }}>
                                                        <span className={`badge ${item.days_left <= 7 ? "bg-danger" : "bg-light text-dark border"}`}>
                                                            {item.days_left === 0 ? "Today" : `in ${item.days_left} day${item.days_left === 1 ? "" : "s"}`}
                                                        </span>
                                                    </td>
                                                    <td className="text-end" style={{ whiteSpace: "nowrap" }}>
                                                        <button type="button" className="btn btn-sm btn-success me-2 shadow-sm" disabled={busy} onClick={() => restoreItem(item)}>
                                                            Restore
                                                        </button>
                                                        {isAdmin && (
                                                            <button type="button" className="btn btn-sm btn-danger shadow-sm" disabled={busy} onClick={() => deleteForever(item)}>
                                                                Delete forever
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <p className="text-muted mt-3 mb-0" style={{ fontSize: 13 }}>
                            A page or blog in the Trash is no longer visible on the website. Images are hidden without moving their files, so their existing URLs remain intact if you restore them.
                        </p>
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsTrash;
