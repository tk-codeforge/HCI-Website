// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import $ from "jquery";
// import AuthMainLayout from "../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";


// const ManageJob = () => {
//     const [queries, setQueries] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Get authToken from Redux store
//     const authToken = useSelector((state) => state.auth.authToken);

//     const fetchQueries = useCallback(async () => {
//         try {
//             const response = await api.get("/job-application", {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             setQueries(response.data);
//             setLoading(false);
//         } catch (err) {
//             setError("Failed to fetch queries form data. Please try again.");
//             setLoading(false);
//         }
//     }, [authToken]);

//     useEffect(() => {
//         fetchQueries();
//     }, [fetchQueries]);

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">Job Application List</h1>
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
//                                     <th>Job Posting</th>
//                                     <th>Full Name</th>
//                                     <th>Email</th>
//                                     <th>contact No</th>
//                                     <th>Job Position</th>
//                                     <th>Applied On</th>
//                                     <th>Resume</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {queries.map((query, index) => (
//                                     <tr key={query.id}>
//                                         <td>{index+1}</td>
//                                         <td>{query?.manageJob?.title ?? "-"}</td>
//                                         <td>{query.name}</td>
//                                         <td>{query.email}</td>
//                                         <td>{query.phone}</td>
//                                         <td>{query.your_job_title}</td>
//                                         <td>{new Date(query.created_at).toLocaleString()}</td>
//                                         <td>
//                                             <a
//                                                 href={query.resume}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                             >
//                                                 View
//                                             </a>
//                                         </td>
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

// export default ManageJob;




"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import $ from "jquery";
import AuthMainLayout from "../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import {
    getDistinctValues,
    matchesDateRange,
    matchesFieldFilter,
    matchesCmsStatus,
    getRecordSearchText,
    isTrashRecord,
} from "@/utils/cmsListFilters";

const ManageJob = () => {
    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filters are owned by Job Applications and do not affect any other CMS screen.
    const [applicationFilters, setApplicationFilters] = useState({
        search: "",
        type: "",
        posting: "",
        status: "",
        author: "",
        category: "",
        dateFrom: "",
        dateTo: "",
    });

    const applicationSearchFields = [
        "name", "email", "phone", "mobile", "your_job_title",
        "manageJob.title", "resume", "resume_url", "resume_name",
        "resume.filename", "resume.file_name", "cv", "file_name", "filename",
    ];
    const applicationTypeFields = ["your_job_title", "job_type", "application_type", "type"];
    const applicationPostingFields = ["manageJob.title", "job_title", "job_posting"];
    const applicationStatusFields = ["status", "application_status", "applicationStatus"];
    const applicationAuthorFields = ["author", "author_name", "created_by", "assigned_to", "recruiter"];
    const applicationCategoryFields = ["category", "category_name", "job_category", "department", "manageJob.department"];

    const applicationTypeOptions = getDistinctValues(queries, applicationTypeFields);
    const applicationPostingOptions = getDistinctValues(queries, applicationPostingFields);
    const applicationStatusOptions = Array.from(new Set([
        ...getDistinctValues(queries, applicationStatusFields),
        ...(queries.some((query) => isTrashRecord(query)) ? ["Trash"] : []),
    ]));
    const applicationAuthorOptions = getDistinctValues(queries, applicationAuthorFields);
    const applicationCategoryOptions = getDistinctValues(queries, applicationCategoryFields);

    const filteredQueries = queries.filter((query) => {
        const searchMatches = !applicationFilters.search ||
            getRecordSearchText(query, applicationSearchFields).includes(applicationFilters.search.trim().toLocaleLowerCase());
        const statusMatches = !applicationFilters.status ||
            matchesFieldFilter(query, applicationStatusFields, applicationFilters.status) ||
            matchesCmsStatus(query, applicationFilters.status);

        return searchMatches && statusMatches &&
            matchesFieldFilter(query, applicationTypeFields, applicationFilters.type) &&
            matchesFieldFilter(query, applicationPostingFields, applicationFilters.posting) &&
            matchesFieldFilter(query, applicationAuthorFields, applicationFilters.author) &&
            matchesFieldFilter(query, applicationCategoryFields, applicationFilters.category) &&
            matchesDateRange(query, applicationFilters.dateFrom, applicationFilters.dateTo,
                ["created_at", "applied_at", "applied_on", "submitted_at", "date"]);
    });

    const updateApplicationFilter = (key, value) => {
        setApplicationFilters((current) => ({ ...current, [key]: value }));
    };
    const resetApplicationFilters = () => {
        setApplicationFilters({ search: "", type: "", posting: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    };

    // Get authToken from Redux store.
    const authToken = useSelector((state) => state.auth.authToken);

    const fetchQueries = useCallback(async () => {
        try {
            const response = await api.get("/job-application", {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            });

            setQueries(response.data);
            setLoading(false);
        } catch (err) {
            setError("Failed to fetch queries form data. Please try again.");
            setLoading(false);
        }
    }, [authToken]);

    useEffect(() => {
        fetchQueries();
    }, [fetchQueries]);

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">Job Application List</h1>

                <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-4 col-md-6">
                                <label className="form-label fw-semibold">Search Applications</label>
                                <input
                                    type="search"
                                    className="form-control"
                                    value={applicationFilters.search}
                                    onChange={(event) => updateApplicationFilter("search", event.target.value)}
                                    placeholder="Name, email, phone, job title or resume filename..."
                                />
                            </div>
                            {applicationTypeOptions.length > 0 && (
                                <div className="col-lg-2 col-md-6">
                                    <label className="form-label fw-semibold">Type / Position</label>
                                    <select className="form-select" value={applicationFilters.type}
                                        onChange={(event) => updateApplicationFilter("type", event.target.value)}>
                                        <option value="">All types</option>
                                        {applicationTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                                    </select>
                                </div>
                            )}
                            {applicationPostingOptions.length > 0 && (
                                <div className="col-lg-2 col-md-6">
                                    <label className="form-label fw-semibold">Job Posting</label>
                                    <select className="form-select" value={applicationFilters.posting}
                                        onChange={(event) => updateApplicationFilter("posting", event.target.value)}>
                                        <option value="">All job postings</option>
                                        {applicationPostingOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                                    </select>
                                </div>
                            )}
                            {applicationStatusOptions.length > 0 && (
                                <div className="col-lg-2 col-md-6">
                                    <label className="form-label fw-semibold">Status</label>
                                    <select className="form-select" value={applicationFilters.status}
                                        onChange={(event) => updateApplicationFilter("status", event.target.value)}>
                                        <option value="">All statuses</option>
                                        {applicationStatusOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                                    </select>
                                </div>
                            )}
                            {applicationAuthorOptions.length > 0 && (
                                <div className="col-lg-2 col-md-6">
                                    <label className="form-label fw-semibold">Author</label>
                                    <select className="form-select" value={applicationFilters.author}
                                        onChange={(event) => updateApplicationFilter("author", event.target.value)}>
                                        <option value="">All authors</option>
                                        {applicationAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                                    </select>
                                </div>
                            )}
                            {applicationCategoryOptions.length > 0 && (
                                <div className="col-lg-2 col-md-6">
                                    <label className="form-label fw-semibold">Category</label>
                                    <select className="form-select" value={applicationFilters.category}
                                        onChange={(event) => updateApplicationFilter("category", event.target.value)}>
                                        <option value="">All categories</option>
                                        {applicationCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                                    </select>
                                </div>
                            )}
                            <div className="col-lg-2 col-md-6">
                                <label className="form-label fw-semibold">Applied From</label>
                                <input type="date" className="form-control" value={applicationFilters.dateFrom}
                                    onChange={(event) => updateApplicationFilter("dateFrom", event.target.value)} />
                            </div>
                            <div className="col-lg-2 col-md-6">
                                <label className="form-label fw-semibold">Applied To</label>
                                <input type="date" className="form-control" min={applicationFilters.dateFrom || undefined}
                                    value={applicationFilters.dateTo}
                                    onChange={(event) => updateApplicationFilter("dateTo", event.target.value)} />
                            </div>
                            <div className="col-lg-2 col-md-6">
                                <button type="button" className="btn btn-outline-secondary w-100" onClick={resetApplicationFilters}>
                                    Clear Filters
                                </button>
                            </div>
                            <div className="col-12">
                                <small className="text-muted">Showing {filteredQueries.length} of {queries.length} applications. Optional status, author and category filters appear when those fields are provided by the applications API.</small>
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
                        <table
                            id="queriesTable"
                            className="table display table-striped table-bordered"
                            style={{ width: "100%" }}
                        >
                            <thead>
                                <tr>
                                    <th>SN</th>
                                    <th>Job Posting</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>contact No</th>
                                    <th>Job Position</th>
                                    <th>Applied On</th>
                                    <th>Resume</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredQueries.map((query, index) => (
                                    <tr key={query.id}>
                                        <td>{index + 1}</td>
                                        <td>{query?.manageJob?.title ?? "-"}</td>
                                        <td>{query.name}</td>
                                        <td>{query.email}</td>
                                        <td>{query.phone}</td>
                                        <td>{query.your_job_title}</td>
                                        <td>{query.created_at ? new Date(query.created_at).toLocaleString() : ""}</td>
                                        <td>
                                            {query.resume ? (
                                                <a href={query.resume} target="_blank" rel="noopener noreferrer">View</a>
                                            ) : "-"}
                                        </td>
                                    </tr>
                                ))}
                                {filteredQueries.length === 0 && (
                                    <tr><td colSpan="8" className="text-center text-muted py-4">No job applications match the selected search and filters.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default ManageJob;
