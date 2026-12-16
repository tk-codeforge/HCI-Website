// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import $ from "jquery";
// // import AuthMainLayout from "../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";


// // const LeadsQuery = () => {
// //     const [queries, setQueries] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState("");

// //     // Get authToken from Redux store
// //     const authToken = useSelector((state) => state.auth.authToken);

// //     useEffect(() => {
// //         const fetchQueries = async () => {
// //             try {
// //                 const response = await api.get("/estimater", {
// //                     headers: {
// //                         Authorization: `Bearer ${authToken}`, // Send auth token
// //                     },
// //                 });

// //                 setQueries(response.data);
// //                 setLoading(false);

// //                 // Load DataTables after data is fetched
// //                 // loadDataTable();
// //             } catch (err) {
// //                 setError("Failed to fetch queries form data. Please try again.");
// //                 setLoading(false);
// //             }
// //         };

// //         fetchQueries();

// //         // Cleanup DataTable on component unmount
// //         return () => {
// //             // if ($.fn.DataTable.isDataTable("#queriesTable")) {
// //             //     $("#queriesTable").DataTable().destroy(true);
// //             // }
// //         };
// //     }, [authToken]);

// //     const handleExportToExcel = () => {
// //         try {
// //             api.get("/estimater/export", {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //                 responseType: "blob",
// //             }).then((response) => {
// //                 const url = window.URL.createObjectURL(new Blob([response.data]));
// //                 const link = document.createElement("a");
// //                 link.href = url;
// //                 link.setAttribute("download", "leads-list.xlsx");
// //                 document.body.appendChild(link);
// //                 link.click();
// //             });
// //         } catch (err) {
// //             toast.error("Failed to export leads list to excel. Please try again.");
// //         }
// //     }

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">Leads List</h1>
// //                 <div className="d-flex justify-content-end mb-3">
// //                     <button
// //                         onClick={() => {handleExportToExcel()}}
// //                         type="button"
// //                         className="btn btn-primary"
// //                     >
// //                         Export to Excel
// //                     </button>
// //                 </div>
// //                 {loading ? (
// //                     <div className="text-center">Loading...</div>
// //                 ) : error ? (
// //                     <div className="text-center alert alert-danger">{error}</div>
// //                 ) : (
// //                     <div className="table-responsive">
// //                         <table
// //                             id="queriesTable"
// //                             className="table display table-striped table-bordered"
// //                             style={{ width: "100%" }}
// //                         >
// //                             <thead>
// //                                 <tr>
// //                                     <th>SN</th>
// //                                     <th>Full Name</th>
// //                                     <th>Email</th>
// //                                     <th>Phone Number</th>
// //                                     <th>Location</th>
// //                                     <th>Selection</th>
// //                                     <th>Total Price</th>
// //                                     <th>Submitted At</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {queries.map((query, index) => (
// //                                     <tr key={query.id}>
// //                                         <td>{index+1}</td>
// //                                         <td>{query.firstName} {query.lastName}</td>
// //                                         <td>{query.email}</td>
// //                                         <td>{query.mobile}</td>
// //                                         <td>{query.query}</td>
// //                                         <td width={250}>
// //                                             {Object&&Object?.entries(query?.json_content)?.map(([key, value]) => (
// //                                                 <div key={key}>
// //                                                     <strong>{key}:</strong> {value === true ? "Yes" : value === false ? "No" : value}
// //                                                 </div>
// //                                             ))}
// //                                         </td>
// //                                         <td>{query.total_price}</td>
// //                                         <td>{new Date(query.created_at).toLocaleString()}</td>
// //                                     </tr>
// //                                 ))}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default LeadsQuery;




// "use client";

// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import $ from "jquery";
// import AuthMainLayout from "../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { getDistinctValues, matchesDateRange, matchesFieldFilter, getRecordSearchText } from "@/utils/cmsListFilters";


// const LeadsQuery = () => {
//     const [queries, setQueries] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     // This page owns its own filters; they do not share state with the CMS header search.
//     const [listFilters, setListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
//     const leadSearchFields = ["firstName", "lastName", "name", "email", "mobile", "phone", "query", "total_price", "source_url", "image_name", "file_name", "json_content"];
//     const leadTypeFields = ["lead_type", "form_type", "type", "query_type"];
//     const leadStatusFields = ["status"];
//     const leadAuthorFields = ["author", "author_name", "assigned_to", "created_by"];
//     const leadCategoryFields = ["category", "category_name", "lead_category"];
//     const leadTypeOptions = getDistinctValues(queries, leadTypeFields);
//     const leadStatusOptions = getDistinctValues(queries, leadStatusFields);
//     const leadAuthorOptions = getDistinctValues(queries, leadAuthorFields);
//     const leadCategoryOptions = getDistinctValues(queries, leadCategoryFields);
//     const filteredQueries = queries.filter((query) => {
//         const searchMatches = !listFilters.search || getRecordSearchText(query, leadSearchFields).includes(listFilters.search.trim().toLocaleLowerCase());
//         return searchMatches &&
//             matchesFieldFilter(query, leadTypeFields, listFilters.type) &&
//             matchesFieldFilter(query, leadStatusFields, listFilters.status) &&
//             matchesFieldFilter(query, leadAuthorFields, listFilters.author) &&
//             matchesFieldFilter(query, leadCategoryFields, listFilters.category) &&
//             matchesDateRange(query, listFilters.dateFrom, listFilters.dateTo, ["created_at", "submitted_at"]);
//     });
//     const updateListFilter = (key, value) => setListFilters((current) => ({ ...current, [key]: value }));
//     const resetListFilters = () => setListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });

//     // Get authToken from Redux store
//     const authToken = useSelector((state) => state.auth.authToken);

//     useEffect(() => {
//         const fetchQueries = async () => {
//             try {
//                 const response = await api.get("/estimater", {
//                     headers: {
//                         Authorization: `Bearer ${authToken}`, // Send auth token
//                     },
//                 });

//                 setQueries(response.data);
//                 setLoading(false);

//                 // Load DataTables after data is fetched
//                 // loadDataTable();
//             } catch (err) {
//                 setError("Failed to fetch queries form data. Please try again.");
//                 setLoading(false);
//             }
//         };

//         fetchQueries();

//         // Cleanup DataTable on component unmount
//         return () => {
//             // if ($.fn.DataTable.isDataTable("#queriesTable")) {
//             //     $("#queriesTable").DataTable().destroy(true);
//             // }
//         };
//     }, [authToken]);

//     const handleExportToExcel = () => {
//         try {
//             api.get("/estimater/export", {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//                 responseType: "blob",
//             }).then((response) => {
//                 const url = window.URL.createObjectURL(new Blob([response.data]));
//                 const link = document.createElement("a");
//                 link.href = url;
//                 link.setAttribute("download", "leads-list.xlsx");
//                 document.body.appendChild(link);
//                 link.click();
//             });
//         } catch (err) {
//             toast.error("Failed to export leads list to excel. Please try again.");
//         }
//     }

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">Leads List</h1>
//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         onClick={() => {handleExportToExcel()}}
//                         type="button"
//                         className="btn btn-primary"
//                     >
//                         Export to Excel
//                     </button>
//                 </div>
//                 <div className="card border-0 shadow-sm mb-3">
//                     <div className="card-body">
//                         <div className="row g-3 align-items-end">
//                             <div className="col-lg-4 col-md-6">
//                                 <label className="form-label fw-semibold">Search Leads</label>
//                                 <input className="form-control" type="search" value={listFilters.search} onChange={(event) => updateListFilter("search", event.target.value)} placeholder="Name, email, phone, location, keyword..." />
//                             </div>
//                             {leadTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={listFilters.type} onChange={(event) => updateListFilter("type", event.target.value)}><option value="">All types</option>{leadTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             {leadStatusOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={listFilters.status} onChange={(event) => updateListFilter("status", event.target.value)}><option value="">All statuses</option>{leadStatusOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             {leadAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={listFilters.author} onChange={(event) => updateListFilter("author", event.target.value)}><option value="">All authors</option>{leadAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             {leadCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category</label><select className="form-select" value={listFilters.category} onChange={(event) => updateListFilter("category", event.target.value)}><option value="">All categories</option>{leadCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted From</label><input className="form-control" type="date" value={listFilters.dateFrom} onChange={(event) => updateListFilter("dateFrom", event.target.value)} /></div>
//                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted To</label><input className="form-control" type="date" value={listFilters.dateTo} min={listFilters.dateFrom || undefined} onChange={(event) => updateListFilter("dateTo", event.target.value)} /></div>
//                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetListFilters}>Clear Filters</button></div>
//                             <div className="col-12"><small className="text-muted">Showing {filteredQueries.length} of {queries.length} leads. Filters are applied only to this list.</small></div>
//                         </div>
//                     </div>
//                 </div>
//                 {loading ? (
//                     <div className="text-center">Loading...</div>
//                 ) : error ? (
//                     <div className="text-center alert alert-danger">{error}</div>
//                 ) : (
//                     <div className="table-responsive">
//                         <table
//                             id="queriesTable"
//                             className="table display table-striped table-bordered"
//                             style={{ width: "100%" }}
//                         >
//                             <thead>
//                                 <tr>
//                                     <th>SN</th>
//                                     <th>Full Name</th>
//                                     <th>Email</th>
//                                     <th>Phone Number</th>
//                                     <th>Location</th>
//                                     <th>Selection</th>
//                                     <th>Total Price</th>
//                                     <th>Submitted At</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {filteredQueries.map((query, index) => (
//                                     <tr key={query.id}>
//                                         <td>{index+1}</td>
//                                         <td>{query.firstName} {query.lastName}</td>
//                                         <td>{query.email}</td>
//                                         <td>{query.mobile}</td>
//                                         <td>{query.query}</td>
//                                         <td width={250}>
//                                             {Object&&Object?.entries(query?.json_content)?.map(([key, value]) => (
//                                                 <div key={key}>
//                                                     <strong>{key}:</strong> {value === true ? "Yes" : value === false ? "No" : value}
//                                                 </div>
//                                             ))}
//                                         </td>
//                                         <td>{query.total_price}</td>
//                                         <td>{new Date(query.created_at).toLocaleString()}</td>
//                                     </tr>
//                                 ))}
//                                 {filteredQueries.length === 0 && <tr><td colSpan="8" className="text-center text-muted py-4">No leads match the selected search and filters.</td></tr>}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default LeadsQuery;




"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import $ from "jquery";
import AuthMainLayout from "../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getDistinctValues, matchesDateRange, matchesFieldFilter, getRecordSearchText } from "@/utils/cmsListFilters";


const LeadsQuery = () => {
    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    // This page owns its own filters; they do not share state with the CMS header search.
    const [listFilters, setListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", source: "", dateFrom: "", dateTo: "" });
    const leadSearchFields = ["firstName", "lastName", "name", "email", "mobile", "phone", "query", "total_price", "source_url", "image_name", "file_name", "json_content"];
    const leadTypeFields = ["lead_type", "form_type", "type", "query_type"];
    const leadStatusFields = ["status"];
    const leadAuthorFields = ["author", "author_name", "assigned_to", "created_by"];
    const leadCategoryFields = ["category", "category_name", "lead_category"];
    // Public page path the lead was submitted from, e.g. /estimator-for-home or /estimator-for-home-delhi-ncr.
    const leadSourceFields = ["source_url"];
    const leadTypeOptions = getDistinctValues(queries, leadTypeFields);
    const leadStatusOptions = getDistinctValues(queries, leadStatusFields);
    const leadAuthorOptions = getDistinctValues(queries, leadAuthorFields);
    const leadCategoryOptions = getDistinctValues(queries, leadCategoryFields);
    const leadSourceOptions = getDistinctValues(queries, leadSourceFields);
    const filteredQueries = queries.filter((query) => {
        const searchMatches = !listFilters.search || getRecordSearchText(query, leadSearchFields).includes(listFilters.search.trim().toLocaleLowerCase());
        return searchMatches &&
            matchesFieldFilter(query, leadTypeFields, listFilters.type) &&
            matchesFieldFilter(query, leadStatusFields, listFilters.status) &&
            matchesFieldFilter(query, leadAuthorFields, listFilters.author) &&
            matchesFieldFilter(query, leadCategoryFields, listFilters.category) &&
            matchesFieldFilter(query, leadSourceFields, listFilters.source) &&
            matchesDateRange(query, listFilters.dateFrom, listFilters.dateTo, ["created_at", "submitted_at"]);
    });
    const updateListFilter = (key, value) => setListFilters((current) => ({ ...current, [key]: value }));
    const resetListFilters = () => setListFilters({ search: "", type: "", status: "", author: "", category: "", source: "", dateFrom: "", dateTo: "" });

    // Get authToken from Redux store
    const authToken = useSelector((state) => state.auth.authToken);

    useEffect(() => {
        const fetchQueries = async () => {
            try {
                const response = await api.get("/estimater", {
                    headers: {
                        Authorization: `Bearer ${authToken}`, // Send auth token
                    },
                });

                setQueries(response.data);
                setLoading(false);

                // Load DataTables after data is fetched
                // loadDataTable();
            } catch (err) {
                setError("Failed to fetch queries form data. Please try again.");
                setLoading(false);
            }
        };

        fetchQueries();

        // Cleanup DataTable on component unmount
        return () => {
            // if ($.fn.DataTable.isDataTable("#queriesTable")) {
            //     $("#queriesTable").DataTable().destroy(true);
            // }
        };
    }, [authToken]);

    const handleExportToExcel = () => {
        try {
            api.get("/estimater/export", {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
                responseType: "blob",
            }).then((response) => {
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", "leads-list.xlsx");
                document.body.appendChild(link);
                link.click();
            }).catch(() => {
                toast.error("Failed to export leads list to excel. Please try again.");
            });
        } catch (err) {
            toast.error("Failed to export leads list to excel. Please try again.");
        }
    }

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">Leads List</h1>
                <div className="d-flex justify-content-end mb-3">
                    <button
                        onClick={() => {handleExportToExcel()}}
                        type="button"
                        className="btn btn-primary"
                    >
                        Export to Excel
                    </button>
                </div>
                <div className="card border-0 shadow-sm mb-3">
                    <div className="card-body">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-4 col-md-6">
                                <label className="form-label fw-semibold">Search Leads</label>
                                <input className="form-control" type="search" value={listFilters.search} onChange={(event) => updateListFilter("search", event.target.value)} placeholder="Name, email, phone, location, page URL, keyword..." />
                            </div>
                            {leadTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={listFilters.type} onChange={(event) => updateListFilter("type", event.target.value)}><option value="">All types</option>{leadTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {leadStatusOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={listFilters.status} onChange={(event) => updateListFilter("status", event.target.value)}><option value="">All statuses</option>{leadStatusOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {leadAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={listFilters.author} onChange={(event) => updateListFilter("author", event.target.value)}><option value="">All authors</option>{leadAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {leadCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category</label><select className="form-select" value={listFilters.category} onChange={(event) => updateListFilter("category", event.target.value)}><option value="">All categories</option>{leadCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {leadSourceOptions.length > 0 && <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Page (Source URL)</label><select className="form-select" value={listFilters.source} onChange={(event) => updateListFilter("source", event.target.value)}><option value="">All pages</option>{leadSourceOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted From</label><input className="form-control" type="date" value={listFilters.dateFrom} onChange={(event) => updateListFilter("dateFrom", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted To</label><input className="form-control" type="date" value={listFilters.dateTo} min={listFilters.dateFrom || undefined} onChange={(event) => updateListFilter("dateTo", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetListFilters}>Clear Filters</button></div>
                            <div className="col-12"><small className="text-muted">Showing {filteredQueries.length} of {queries.length} leads. Filters are applied only to this list.</small></div>
                        </div>
                    </div>
                </div>
                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : error ? (
                    <div className="text-center alert alert-danger">{error}</div>
                ) : (
                    <div className="table-responsive">
                        <table
                            id="queriesTable"
                            className="table display table-striped table-bordered"
                            style={{ width: "100%" }}
                        >
                            <thead>
                                <tr>
                                    <th>SN</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Phone Number</th>
                                    <th>Location</th>
                                    <th>Source URL</th>
                                    <th>Selection</th>
                                    <th>Total Price</th>
                                    <th>Submitted At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredQueries.map((query, index) => (
                                    <tr key={query.id}>
                                        <td>{index+1}</td>
                                        <td>{query.firstName} {query.lastName}</td>
                                        <td>{query.email}</td>
                                        <td>{query.mobile}</td>
                                        <td>{query.query}</td>
                                        <td>{query.source_url || "-"}</td>
                                        <td width={250}>
                                            {Object.entries(query?.json_content || {}).map(([key, value]) => (
                                                <div key={key}>
                                                    <strong>{key}:</strong> {value === true ? "Yes" : value === false ? "No" : value}
                                                </div>
                                            ))}
                                        </td>
                                        <td>{query.total_price}</td>
                                        <td>{new Date(query.created_at).toLocaleString()}</td>
                                    </tr>
                                ))}
                                {filteredQueries.length === 0 && <tr><td colSpan="9" className="text-center text-muted py-4">No leads match the selected search and filters.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default LeadsQuery;
