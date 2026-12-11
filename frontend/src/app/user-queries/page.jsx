// "use client";

// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import $ from "jquery";
// import AuthMainLayout from "../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";


// const UserQueries = () => {
//     const [queries, setQueries] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Get authToken from Redux store
//     const authToken = useSelector((state) => state.auth.authToken);

//     useEffect(() => {
//         const fetchQueries = async () => {
//             try {
//                 const response = await api.get("/user-queries", {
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
//             api.get("/user-queries/export", {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//                 responseType: "blob",
//             }).then((response) => {
//                 const url = window.URL.createObjectURL(new Blob([response.data]));
//                 const link = document.createElement("a");
//                 link.href = url;
//                 link.setAttribute("download", "user-queries.xlsx");
//                 document.body.appendChild(link);
//                 link.click();
//             });
//         } catch (err) {
//             toast.error("Failed to export queries to excel. Please try again.");
//         }
//     }

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">User Queries List</h1>
//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         onClick={() => {handleExportToExcel()}}
//                         type="button"
//                         className="btn btn-primary"
//                     >
//                         Export to Excel
//                     </button>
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
//                                     <th>Place</th>
//                                     <th>Lead Form</th>
//                                     <th>Lead Type</th>
//                                     <th>Source URL</th>
//                                     <th>Trigger</th>
//                                     <th>CTA</th>
//                                     <th>Device</th>
//                                     <th>Query</th>
//                                     <th>Submitted At</th>
//                                     <th>IP Address</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {queries.map((query, index) => (
//                                     <tr key={query.id}>
//                                         <td>{index+1}</td>
//                                         <td>{query.name}</td>
//                                         <td>{query.email}</td>
//                                         <td>{query.mobile}</td>
//                                         <td>{query.place}</td>
//                                         <td>{query.lead_form_name || "General Lead Form"}</td>
//                                         <td>{query.lead_form_type || "inline"}</td>
//                                         <td>{query.source_url || "-"}</td>
//                                         <td>{query.trigger_type || "-"}</td>
//                                         <td>{query.cta_text || "-"}</td>
//                                         <td>{query.device_type || "-"}</td>
//                                         <td>{query.query}</td>
//                                         <td>{new Date(query.created_at).toLocaleString()}</td>
//                                         <td>{query.ip_address}</td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default UserQueries;




"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import $ from "jquery";
import AuthMainLayout from "../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getDistinctValues, matchesDateRange, matchesFieldFilter, getRecordSearchText } from "@/utils/cmsListFilters";


const UserQueries = () => {
    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    // Independent filters for User Queries (separate from Leads and the CMS global search).
    const [listFilters, setListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    const querySearchFields = ["name", "email", "mobile", "place", "lead_form_name", "lead_form_type", "lead_type", "source_url", "trigger_type", "cta_text", "device_type", "query", "ip_address", "keyword", "url"];
    const queryTypeFields = ["lead_form_type", "lead_type", "device_type", "trigger_type"];
    const queryStatusFields = ["status"];
    const queryAuthorFields = ["author", "author_name", "assigned_to", "created_by"];
    const queryCategoryFields = ["category", "category_name", "lead_category"];
    const queryTypeOptions = getDistinctValues(queries, queryTypeFields);
    const queryStatusOptions = getDistinctValues(queries, queryStatusFields);
    const queryAuthorOptions = getDistinctValues(queries, queryAuthorFields);
    const queryCategoryOptions = getDistinctValues(queries, queryCategoryFields);
    const filteredQueries = queries.filter((query) => {
        const searchMatches = !listFilters.search || getRecordSearchText(query, querySearchFields).includes(listFilters.search.trim().toLocaleLowerCase());
        return searchMatches &&
            matchesFieldFilter(query, queryTypeFields, listFilters.type) &&
            matchesFieldFilter(query, queryStatusFields, listFilters.status) &&
            matchesFieldFilter(query, queryAuthorFields, listFilters.author) &&
            matchesFieldFilter(query, queryCategoryFields, listFilters.category) &&
            matchesDateRange(query, listFilters.dateFrom, listFilters.dateTo, ["created_at", "submitted_at"]);
    });
    const updateListFilter = (key, value) => setListFilters((current) => ({ ...current, [key]: value }));
    const resetListFilters = () => setListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });

    // Get authToken from Redux store
    const authToken = useSelector((state) => state.auth.authToken);

    useEffect(() => {
        const fetchQueries = async () => {
            try {
                const response = await api.get("/user-queries", {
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
            api.get("/user-queries/export", {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
                responseType: "blob",
            }).then((response) => {
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", "user-queries.xlsx");
                document.body.appendChild(link);
                link.click();
            });
        } catch (err) {
            toast.error("Failed to export queries to excel. Please try again.");
        }
    }

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">User Queries List</h1>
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
                            <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search User Queries</label><input className="form-control" type="search" value={listFilters.search} onChange={(event) => updateListFilter("search", event.target.value)} placeholder="Name, email, phone, URL, CTA, keyword..." /></div>
                            {queryTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={listFilters.type} onChange={(event) => updateListFilter("type", event.target.value)}><option value="">All types</option>{queryTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {queryStatusOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={listFilters.status} onChange={(event) => updateListFilter("status", event.target.value)}><option value="">All statuses</option>{queryStatusOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {queryAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={listFilters.author} onChange={(event) => updateListFilter("author", event.target.value)}><option value="">All authors</option>{queryAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {queryCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category</label><select className="form-select" value={listFilters.category} onChange={(event) => updateListFilter("category", event.target.value)}><option value="">All categories</option>{queryCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted From</label><input className="form-control" type="date" value={listFilters.dateFrom} onChange={(event) => updateListFilter("dateFrom", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Submitted To</label><input className="form-control" type="date" min={listFilters.dateFrom || undefined} value={listFilters.dateTo} onChange={(event) => updateListFilter("dateTo", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetListFilters}>Clear Filters</button></div>
                            <div className="col-12"><small className="text-muted">Showing {filteredQueries.length} of {queries.length} user queries. Optional fields appear as filters only when the API returns them.</small></div>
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
                                    <th>Place</th>
                                    <th>Lead Form</th>
                                    <th>Lead Type</th>
                                    <th>Source URL</th>
                                    <th>Trigger</th>
                                    <th>CTA</th>
                                    <th>Device</th>
                                    <th>Query</th>
                                    <th>Submitted At</th>
                                    <th>IP Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredQueries.map((query, index) => (
                                    <tr key={query.id}>
                                        <td>{index+1}</td>
                                        <td>{query.name}</td>
                                        <td>{query.email}</td>
                                        <td>{query.mobile}</td>
                                        <td>{query.place}</td>
                                        <td>{query.lead_form_name || "General Lead Form"}</td>
                                        <td>{query.lead_form_type || "inline"}</td>
                                        <td>{query.source_url || "-"}</td>
                                        <td>{query.trigger_type || "-"}</td>
                                        <td>{query.cta_text || "-"}</td>
                                        <td>{query.device_type || "-"}</td>
                                        <td>{query.query}</td>
                                        <td>{new Date(query.created_at).toLocaleString()}</td>
                                        <td>{query.ip_address}</td>
                                    </tr>
                                ))}
                                {filteredQueries.length === 0 && <tr><td colSpan="14" className="text-center text-muted py-4">No user queries match the selected search and filters.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default UserQueries;
