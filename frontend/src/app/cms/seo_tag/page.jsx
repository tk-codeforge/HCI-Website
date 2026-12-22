// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess, getDeletePermissionMessage, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// // IMPORT THE NEW REUSABLE COMPONENT
// import GlobalSeoForm from "@/app/components/GlobalSeoForm"; 

// const SeoTag = () => {
//     const user = useSelector((state) => state.auth.user);
//     const { canPublish, canDelete } = getCmsAccess(user);
//     const authToken = useSelector((state) => state.auth.authToken);

//     const [queries, setQueries] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [selectedId, setSelectedId] = useState(null);
//     const [activeFormData, setActiveFormData] = useState(null); // Holds data for the modal

//     const fetchQueries = useCallback(async () => { 
//         try {
//             const response = await api.get("/seo-tag", {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             // setQueries(response.data);
//             setQueries(response.data.filter((r) => r.page_name !== "__sitemap_manager__"));
//             setLoading(false);
//         } catch (err) {
//             setError("Failed to fetch queries form data. Please try again.");
//             setLoading(false);
//         }
//     }, [authToken]);

//     useEffect(() => {
//         fetchQueries();
//     }, [fetchQueries]);

// const validateSeoLengths = (data) => {
//     if ((data.meta_title || data.title || "").length > 65) {
//         toast.error("Meta title must be 65 characters or less.");
//         return false;
//     }
//     if ((data.meta_description || "").length > 160) {
//         toast.error("Meta description must be 160 characters or less.");
//         return false;
//     }

//     if ((data.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return false; }
//     if ((data.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return false; }

//     return true;
// };

//     // Handle Create Submit
//     const handleCreate = async (formattedData) => {
//         if (!validateSeoLengths(formattedData)) return;
//         try {
//             if (!canPublish && formattedData.status === "active") {
//                 toast.info(getPublishWorkflowMessage("This SEO record"));
//             }
//             await api.post("/seo-tag", formattedData, {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             document.getElementById('addNewpageModalClose').click();
//             fetchQueries();
//             toast.success("SEO Tag created successfully!");
//         } catch (err) {
//             toast.error("Failed to save data.");
//         }
//     };

//     // Handle Edit Submit
//     const handleUpdate = async (formattedData) => {
//         if (!validateSeoLengths(formattedData)) return;
//         try {
//             if (!canPublish && formattedData.status === "active") {
//                 toast.info(getPublishWorkflowMessage("This SEO record"));
//             }
//             await api.patch(`/seo-tag/${selectedId}`, formattedData, {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             document.getElementById('editNewpageModalClose').click();
//             fetchQueries();
//             toast.success("SEO Tag updated successfully!");
//         } catch (err) {
//             toast.error("Failed to update data.");
//         }
//     };

//     const handleEditClick = (query) => {
//         setSelectedId(query.id);
//         const nextStatus = !canPublish && query.status === "active" ? "inactive" : (query.status || "active");
//         if (!canPublish && query.status === "active") {
//             toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
//         }
        
//         setActiveFormData({ ...query, status: nextStatus });
//     };

//     const deleteHandler = async (id) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this SEO record"));
//             return;
//         }
//         if (window.confirm("Are you sure you want to delete this URL?")) {
//             try {
//                 const response = await api.delete(`/seo-tag/${id}`, {
//                     headers: { Authorization: `Bearer ${authToken}` },
//                 });
//                 if (response.status === 200) fetchQueries();
//             } catch (error) {
//                 toast.error("Failed to delete job.");
//             }
//         }
//     };

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">Global Route SEO Manager</h1>
//                 {(!canPublish || !canDelete) && (
//                     <div className="alert alert-info">
//                         Editors can prepare SEO entries here. Publish and delete access can be granted separately by an admin.
//                     </div>
//                 )}
                
//                 <div className="d-flex justify-content-end mb-3">
//                     <button 
//                         onClick={() => setActiveFormData(null)} 
//                         type="button" 
//                         className="btn btn-primary" 
//                         data-bs-toggle="modal" 
//                         data-bs-target="#addNewpageModal"
//                     >
//                         Add New Route
//                     </button>
//                 </div>

//                 {loading ? (
//                     <div className="text-center">Loading...</div>
//                 ) : error ? (
//                     <div className="text-center alert alert-danger">{error}</div>
//                 ) : (
//                     <div className="table-responsive">
//                         <table className="table display table-striped table-bordered" style={{ width: "100%" }}>
//                             <thead>
//                                 <tr>
//                                     <th>SN</th>
//                                     <th>Route Path</th>
//                                     <th>Meta Title</th>
//                                     <th>Canonical URL</th>
//                                     <th>Sitemap</th>
//                                     <th>Status</th>
//                                     <th>Action</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {queries.map((query, index) => (
//                                     <tr key={query.id}>
//                                         <td>{index + 1}</td>
//                                         <td><strong>{query.page_name}</strong></td>
//                                         <td>{query.meta_title}</td>
//                                         <td>{query.canonical_url}</td>
//                                         <td>
//                                             <span className={`badge ${query.include_in_sitemap === false ? "bg-secondary" : "bg-success"}`}>
//                                                 {query.include_in_sitemap === false ? "Excluded" : "Included"}
//                                             </span>
//                                         </td>
//                                         <td className="text-capitalize">{query.status}</td>
//                                         <td>
//                                             <button onClick={() => handleEditClick(query)} className="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#editNewpageModal">Edit</button>
//                                             {canDelete && <button className="ms-2 btn btn-sm btn-danger" onClick={() => deleteHandler(query.id)}>Delete</button>}
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>

//             {/* ADD NEW MODAL */}
//             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5">Add New Route SEO</h1>
//                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal"></button>
//                         </div>
//                         <div className="modal-body">
//                             {/* REUSABLE FORM HERE */}
//                             <GlobalSeoForm initialData={activeFormData} onSubmit={handleCreate} canPublish={canPublish} />
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* EDIT MODAL */}
//             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5">Edit Route SEO</h1>
//                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal"></button>
//                         </div>
//                         <div className="modal-body">
//                             {/* REUSABLE FORM HERE */}
//                             {activeFormData && (
//                                 <GlobalSeoForm initialData={activeFormData} onSubmit={handleUpdate} canPublish={canPublish} />
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default SeoTag;



"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess, getDeletePermissionMessage, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// IMPORT THE NEW REUSABLE COMPONENT
import GlobalSeoForm from "@/app/components/GlobalSeoForm"; 
import { getRecordSearchText, matchesDateRange } from "@/utils/cmsListFilters";

const EMPTY_FILTERS = { search: "", type: "", status: "", robots: "", sitemap: "", dateFrom: "", dateTo: "" };
const SEARCH_FIELDS = ["page_name", "canonical", "meta_title", "meta_description", "keywords", "og_title", "og_description", "og_image"];

// canonical_url can be a plain URL or a full <link rel="canonical" href="..."> tag: search only the URL
const getCanonicalHref = (value) => {
    const text = String(value || "");
    return text.match(/href=["']([^"']+)["']/i)?.[1] || text;
};

const isBlogRoute = (path) => /^(https?:\/\/[^/]+)?\/?blog\//i.test(String(path || "").trim());

const SeoTag = () => {
    const user = useSelector((state) => state.auth.user);
    const { canPublish, canDelete } = getCmsAccess(user);
    const authToken = useSelector((state) => state.auth.authToken);

    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedId, setSelectedId] = useState(null);
    const [activeFormData, setActiveFormData] = useState(null); // Holds data for the modal
    const [filters, setFilters] = useState(EMPTY_FILTERS);

    const fetchQueries = useCallback(async () => { 
        try {
            const response = await api.get("/seo-tag", {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            // setQueries(response.data);
            setQueries(response.data.filter((r) => r.page_name !== "__sitemap_manager__"));
            setLoading(false);
        } catch (err) {
            setError("Failed to fetch queries form data. Please try again.");
            setLoading(false);
        }
    }, [authToken]);

    useEffect(() => {
        fetchQueries();
    }, [fetchQueries]);

    // The top header search highlights a row on this page: clear the filters so that row is not hidden
    useEffect(() => {
        const clearFilters = () => setFilters(EMPTY_FILTERS);
        window.addEventListener("hc:highlight", clearFilters);
        return () => window.removeEventListener("hc:highlight", clearFilters);
    }, []);

    const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

    const searchTerm = filters.search.trim().toLocaleLowerCase();
    const filteredQueries = queries.filter((item) => {
        const record = { ...item, canonical: getCanonicalHref(item.canonical_url) };
        const robots = String(item.meta_robots || "index, follow").toLowerCase();
        return (!searchTerm || getRecordSearchText(record, SEARCH_FIELDS).includes(searchTerm)) &&
            (!filters.type || (filters.type === "blog") === isBlogRoute(item.page_name)) &&
            (!filters.status || item.status === filters.status) &&
            (!filters.robots || (filters.robots === "noindex") === robots.includes("noindex")) &&
            (!filters.sitemap || (filters.sitemap === "excluded") === (item.include_in_sitemap === false)) &&
            matchesDateRange(item, filters.dateFrom, filters.dateTo, ["updated_at", "created_at"]);
    });

const validateSeoLengths = (data) => {
    if ((data.meta_title || data.title || "").length > 65) {
        toast.error("Meta title must be 65 characters or less.");
        return false;
    }
    if ((data.meta_description || "").length > 160) {
        toast.error("Meta description must be 160 characters or less.");
        return false;
    }

    if ((data.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return false; }
    if ((data.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return false; }

    return true;
};

    // Handle Create Submit
    const handleCreate = async (formattedData) => {
        if (!validateSeoLengths(formattedData)) return;
        try {
            if (!canPublish && formattedData.status === "active") {
                toast.info(getPublishWorkflowMessage("This SEO record"));
            }
            await api.post("/seo-tag", formattedData, {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            document.getElementById('addNewpageModalClose').click();
            fetchQueries();
            toast.success("SEO Tag created successfully!");
        } catch (err) {
            toast.error("Failed to save data.");
        }
    };

    // Handle Edit Submit
    const handleUpdate = async (formattedData) => {
        if (!validateSeoLengths(formattedData)) return;
        try {
            if (!canPublish && formattedData.status === "active") {
                toast.info(getPublishWorkflowMessage("This SEO record"));
            }
            await api.patch(`/seo-tag/${selectedId}`, formattedData, {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            document.getElementById('editNewpageModalClose').click();
            fetchQueries();
            toast.success("SEO Tag updated successfully!");
        } catch (err) {
            toast.error("Failed to update data.");
        }
    };

    const handleEditClick = (query) => {
        setSelectedId(query.id);
        const nextStatus = !canPublish && query.status === "active" ? "inactive" : (query.status || "active");
        if (!canPublish && query.status === "active") {
            toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
        }
        
        setActiveFormData({ ...query, status: nextStatus });
    };

    const deleteHandler = async (id) => {
        if (!canDelete) {
            toast.error(getDeletePermissionMessage("this SEO record"));
            return;
        }
        if (window.confirm("Are you sure you want to delete this URL?")) {
            try {
                const response = await api.delete(`/seo-tag/${id}`, {
                    headers: { Authorization: `Bearer ${authToken}` },
                });
                if (response.status === 200) fetchQueries();
            } catch (error) {
                toast.error("Failed to delete job.");
            }
        }
    };

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">Global Route SEO Manager</h1>
                {(!canPublish || !canDelete) && (
                    <div className="alert alert-info">
                        Editors can prepare SEO entries here. Publish and delete access can be granted separately by an admin.
                    </div>
                )}
                
                <div className="d-flex justify-content-end mb-3">
                    <button 
                        onClick={() => setActiveFormData(null)} 
                        type="button" 
                        className="btn btn-primary" 
                        data-bs-toggle="modal" 
                        data-bs-target="#addNewpageModal"
                    >
                        Add New Route
                    </button>
                </div>

                <div className="card border-0 bg-light mb-4">
                    <div className="card-body">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-search">Search SEO Routes</label>
                                <input id="seo-filter-search" type="search" className="form-control" placeholder="Route path, URL, meta title, description or keyword..." value={filters.search} onChange={(e) => updateFilter("search", e.target.value)} />
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-type">Type</label>
                                <select id="seo-filter-type" className="form-select" value={filters.type} onChange={(e) => updateFilter("type", e.target.value)}>
                                    <option value="">All types</option>
                                    <option value="page">Pages</option>
                                    <option value="blog">Blogs</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-status">Status</label>
                                <select id="seo-filter-status" className="form-select" value={filters.status} onChange={(e) => updateFilter("status", e.target.value)}>
                                    <option value="">All statuses</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-robots">Indexing</label>
                                <select id="seo-filter-robots" className="form-select" value={filters.robots} onChange={(e) => updateFilter("robots", e.target.value)}>
                                    <option value="">All</option>
                                    <option value="index">Index</option>
                                    <option value="noindex">No Index</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-sitemap">Sitemap</label>
                                <select id="seo-filter-sitemap" className="form-select" value={filters.sitemap} onChange={(e) => updateFilter("sitemap", e.target.value)}>
                                    <option value="">All</option>
                                    <option value="included">Included</option>
                                    <option value="excluded">Excluded</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-dateFrom">Updated From</label>
                                <input id="seo-filter-dateFrom" type="date" className="form-control" value={filters.dateFrom} onChange={(e) => updateFilter("dateFrom", e.target.value)} />
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <label className="form-label fw-semibold" htmlFor="seo-filter-dateTo">Updated To</label>
                                <input id="seo-filter-dateTo" type="date" className="form-control" min={filters.dateFrom || undefined} value={filters.dateTo} onChange={(e) => updateFilter("dateTo", e.target.value)} />
                            </div>
                            <div className="col-lg-3 col-md-6">
                                <button type="button" className="btn btn-outline-secondary w-100" onClick={() => setFilters(EMPTY_FILTERS)}>Clear Filters</button>
                            </div>
                            <div className="col-12">
                                <small className="text-muted">Showing {filteredQueries.length} of {queries.length} routes.</small>
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : error ? (
                    <div className="text-center alert alert-danger">{error}</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table display table-striped table-bordered" style={{ width: "100%" }}>
                            <thead>
                                <tr>
                                    <th>SN</th>
                                    <th>Route Path</th>
                                    <th>Meta Title</th>
                                    <th>Canonical URL</th>
                                    <th>Sitemap</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredQueries.length === 0 && (
                                    <tr><td colSpan={7} className="text-center text-muted py-4">No SEO routes found.</td></tr>
                                )}
                                {filteredQueries.map((query, index) => (
                                    <tr key={query.id}>
                                        <td>{index + 1}</td>
                                        <td><strong>{query.page_name}</strong></td>
                                        <td>{query.meta_title}</td>
                                        <td>{query.canonical_url}</td>
                                        <td>
                                            <span className={`badge ${query.include_in_sitemap === false ? "bg-secondary" : "bg-success"}`}>
                                                {query.include_in_sitemap === false ? "Excluded" : "Included"}
                                            </span>
                                        </td>
                                        <td className="text-capitalize">{query.status}</td>
                                        <td>
                                            <button onClick={() => handleEditClick(query)} className="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#editNewpageModal">Edit</button>
                                            {canDelete && <button className="ms-2 btn btn-sm btn-danger" onClick={() => deleteHandler(query.id)}>Delete</button>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ADD NEW MODAL */}
            <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">Add New Route SEO</h1>
                            <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            {/* REUSABLE FORM HERE */}
                            <GlobalSeoForm initialData={activeFormData} onSubmit={handleCreate} canPublish={canPublish} />
                        </div>
                    </div>
                </div>
            </div>

            {/* EDIT MODAL */}
            <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">Edit Route SEO</h1>
                            <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            {/* REUSABLE FORM HERE */}
                            {activeFormData && (
                                <GlobalSeoForm initialData={activeFormData} onSubmit={handleUpdate} canPublish={canPublish} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default SeoTag;