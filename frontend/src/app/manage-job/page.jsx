// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import $ from "jquery";
// import AuthMainLayout from "../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { format } from "date-fns";
// import { toast } from "react-toastify";


// const ManageJob = () => {
//     const [queries, setQueries] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [selectedId, setSelectedId] = useState(null);
//     const [formData, setFormData] = useState({
//         title: "",
//         experience_required: "",
//         location: "",
//         job_opening: "",
//         last_date: "",
//         status: "active"
//      });

//     // Get authToken from Redux store
//     const authToken = useSelector((state) => state.auth.authToken);

//     const fetchQueries = useCallback(async () => {
//         try {
//             const response = await api.get("/manage-job", {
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


//     const handleInputChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             await api.post("/manage-job", formData, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Close modal
//             document.getElementById('addNewpageModalClose').click();

//             // Fetch updated data
//             fetchQueries();
//         } catch (err) {
//             toast.error("Failed to save job data. Please try again.");
//             console.error("Failed to save job data:", err);
//         }
//     }
    
//     const handleEditClick = (query) => {
//         setSelectedId(query.id);
//         setFormData({
//             title: query.title,
//             experience_required: query.experience_required,
//             location: query.location,
//             job_opening: query.job_opening,
//             last_date: query.last_date,
//             status: query.status
//         });
//     }

//     const handleEditSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             await api.patch(`/manage-job/${selectedId}`, formData, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Close modal
//             document.getElementById('editNewpageModalClose').click();

//             // Fetch updated data
//             fetchQueries();
//         } catch (err) {
//             toast.error("Failed to save job data. Please try again.");
//             console.error("Failed to save job data:", err);
//         }
//     }

//     //delete handler with javascript confirm
//     const deleteHandler = async (id) => {
//         if (window.confirm("Are you sure you want to delete this job?")) {
//             try {
//                 const response = await api.delete(`/manage-job/${id}`, {
//                     headers: {
//                         Authorization: `Bearer ${authToken}`, // Send auth token
//                     },
//                 });

//                 if (response.status === 200) {
//                     fetchQueries();
//                 } else {
//                     toast.error("Failed to delete job. Please try again.");
//                 }
//             } catch (error) {
//                 toast.error("Failed to delete job. Please try again.");
//                 console.error("Error:", error);
//             }
//         }
//     };

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">Manage Job List</h1>
//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         onClick={() => setFormData({ title: "", experience_required: "", location: "", job_opening: "", last_date: "", status: "active" })} // Clear form data
//                         type="button"
//                         className="btn btn-primary"
//                         data-bs-toggle="modal"
//                         data-bs-target="#addNewpageModal"
//                     >
//                         Add New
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
//                                     <th>Job Posting</th>
//                                     <th>Job Opening</th>
//                                     <th>Experience</th>
//                                     <th>Location</th>
//                                     <th>Status</th>
//                                     <th>Posted On</th>
//                                     <th>Last Date</th>
//                                     <th>Action</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {queries.map((query, index) => (
//                                     <tr key={query.id}>
//                                         <td>{index+1}</td>
//                                         <td>{query.title}</td>
//                                         <td>{query.job_opening}</td>
//                                         <td>{query.experience_required}</td>
//                                         <td>{query.location}</td>
//                                         <td className="text-capitalize">{query.status}</td>
//                                         <td>{query.created_at ? new Date(query.created_at).toLocaleString() : ""}</td>
//                                         <td>{query.last_date ? new Date(query.last_date).toLocaleString() : ""}</td>
//                                         <td>
//                                             <button
//                                                 onClick={() => handleEditClick(query)}
//                                                 type="button"
//                                                 className="btn btn-primary"
//                                                 data-bs-toggle="modal"
//                                                 data-bs-target="#editNewpageModal"
//                                             >
//                                                 Edit
//                                             </button>
//                                             <button className="ms-2 btn btn-danger" onClick={() => deleteHandler(query.id)}>Delete</button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>

//             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//                 <div className="modal-dialog">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
//                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleSubmit}>
//                             <div className="modal-body row">

//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Title</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="title"
//                                         placeholder="Title"
//                                         value={formData.title}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Experience Required</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="experience_required"
//                                         placeholder="Experience Required"
//                                         value={formData.experience_required}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Job Opening</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="job_opening"
//                                         placeholder="Job Opening"
//                                         value={formData.job_opening}
//                                         onChange={handleInputChange}
                                         
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Location</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="location"
//                                         placeholder="Location"
//                                         value={formData.location}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Last Date</label>
//                                     <input
//                                         type="date"
//                                         className="form-control"
//                                         name="last_date"
//                                         value={formData.last_date}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Status</label>
//                                     <select
//                                         className="form-control"
//                                         name="status"
//                                         value={formData.status}
//                                         onChange={handleInputChange}
//                                         required
//                                     >
//                                         <option value="active">Active</option>
//                                         <option value="inactive">Inactive</option>
//                                     </select>
//                                 </div>

//                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
//                                     <button className="px-5 read_morebtn" type="submit">
//                                         Save Changes
//                                     </button>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>

//             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//                 <div className="modal-dialog">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
//                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleEditSubmit}>
//                             <div className="modal-body row">

//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Title</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="title"
//                                         placeholder="Title"
//                                         value={formData.title}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Experience Required</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="experience_required"
//                                         placeholder="Experience Required"
//                                         value={formData.experience_required}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Job opening</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="job_opening"
//                                         placeholder="Job Opening"
//                                         value={formData.job_opening}
//                                         onChange={handleInputChange}
                                         
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Location</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="location"
//                                         placeholder="Location"
//                                         value={formData.location}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Last Date</label>
//                                     <input
//                                         type="date"
//                                         className="form-control"
//                                         name="last_date"
//                                         value={formData.last_date && !isNaN(new Date(formData.last_date)) ? format(new Date(formData.last_date), "yyyy-MM-dd") : ""}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Status</label>
//                                     <select
//                                         className="form-control"
//                                         name="status"
//                                         value={formData.status}
//                                         onChange={handleInputChange}
//                                         required
//                                     >
//                                         <option value="active">Active</option>
//                                         <option value="inactive">Inactive</option>
//                                     </select>
//                                 </div>

//                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
//                                     <button className="px-5 read_morebtn" type="submit">
//                                         Save Changes
//                                     </button>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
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
import { format } from "date-fns";
import { toast } from "react-toastify";
import { getDistinctValues, matchesDateRange, matchesFieldFilter, getRecordSearchText } from "@/utils/cmsListFilters";


const ManageJob = () => {
    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    // This screen has a dedicated filter state and does not reuse the global CMS search.
    const [listFilters, setListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    const jobSearchFields = ["title", "job_opening", "experience_required", "location", "job_type", "department", "category", "description", "keyword"];
    const jobTypeFields = ["job_type", "job_opening", "department"];
    const jobAuthorFields = ["author", "author_name", "created_by", "posted_by"];
    const jobCategoryFields = ["category", "category_name", "department"];
    const jobTypeOptions = getDistinctValues(queries, jobTypeFields);
    const jobAuthorOptions = getDistinctValues(queries, jobAuthorFields);
    const jobCategoryOptions = getDistinctValues(queries, jobCategoryFields);
    const filteredQueries = queries.filter((query) => {
        const searchMatches = !listFilters.search || getRecordSearchText(query, jobSearchFields).includes(listFilters.search.trim().toLocaleLowerCase());
        const statusMatches = !listFilters.status || String(query.status || "").toLocaleLowerCase() === listFilters.status.toLocaleLowerCase();
        return searchMatches && statusMatches &&
            matchesFieldFilter(query, jobTypeFields, listFilters.type) &&
            matchesFieldFilter(query, jobAuthorFields, listFilters.author) &&
            matchesFieldFilter(query, jobCategoryFields, listFilters.category) &&
            matchesDateRange(query, listFilters.dateFrom, listFilters.dateTo, ["created_at", "posted_on"]);
    });
    const updateListFilter = (key, value) => setListFilters((current) => ({ ...current, [key]: value }));
    const resetListFilters = () => setListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    const [selectedId, setSelectedId] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        experience_required: "",
        location: "",
        job_opening: "",
        last_date: "",
        status: "active"
     });

    // Get authToken from Redux store
    const authToken = useSelector((state) => state.auth.authToken);

    const fetchQueries = useCallback(async () => {
        try {
            const response = await api.get("/manage-job", {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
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


    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/manage-job", formData, {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            // Close modal
            document.getElementById('addNewpageModalClose').click();

            // Fetch updated data
            fetchQueries();
        } catch (err) {
            toast.error("Failed to save job data. Please try again.");
            console.error("Failed to save job data:", err);
        }
    }
    
    const handleEditClick = (query) => {
        setSelectedId(query.id);
        setFormData({
            title: query.title,
            experience_required: query.experience_required,
            location: query.location,
            job_opening: query.job_opening,
            last_date: query.last_date,
            status: query.status
        });
    }

    const handleEditSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.patch(`/manage-job/${selectedId}`, formData, {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            // Close modal
            document.getElementById('editNewpageModalClose').click();

            // Fetch updated data
            fetchQueries();
        } catch (err) {
            toast.error("Failed to save job data. Please try again.");
            console.error("Failed to save job data:", err);
        }
    }

    //delete handler with javascript confirm
    const deleteHandler = async (id) => {
        if (window.confirm("Are you sure you want to delete this job?")) {
            try {
                const response = await api.delete(`/manage-job/${id}`, {
                    headers: {
                        Authorization: `Bearer ${authToken}`, // Send auth token
                    },
                });

                if (response.status === 200) {
                    fetchQueries();
                } else {
                    toast.error("Failed to delete job. Please try again.");
                }
            } catch (error) {
                toast.error("Failed to delete job. Please try again.");
                console.error("Error:", error);
            }
        }
    };

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">Manage Job List</h1>
                <div className="d-flex justify-content-end mb-3">
                    <button
                        onClick={() => setFormData({ title: "", experience_required: "", location: "", job_opening: "", last_date: "", status: "active" })} // Clear form data
                        type="button"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#addNewpageModal"
                    >
                        Add New
                    </button>
                </div>
                <div className="card border-0 shadow-sm mb-3">
                    <div className="card-body">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Jobs</label><input className="form-control" type="search" value={listFilters.search} onChange={(event) => updateListFilter("search", event.target.value)} placeholder="Job title, opening, experience, location..." /></div>
                            {jobTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type / Department</label><select className="form-select" value={listFilters.type} onChange={(event) => updateListFilter("type", event.target.value)}><option value="">All types</option>{jobTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={listFilters.status} onChange={(event) => updateListFilter("status", event.target.value)}><option value="">All statuses</option>{getDistinctValues(queries, ["status"]).map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
                            {jobAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={listFilters.author} onChange={(event) => updateListFilter("author", event.target.value)}><option value="">All authors</option>{jobAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {jobCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category</label><select className="form-select" value={listFilters.category} onChange={(event) => updateListFilter("category", event.target.value)}><option value="">All categories</option>{jobCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Posted From</label><input className="form-control" type="date" value={listFilters.dateFrom} onChange={(event) => updateListFilter("dateFrom", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Posted To</label><input className="form-control" type="date" min={listFilters.dateFrom || undefined} value={listFilters.dateTo} onChange={(event) => updateListFilter("dateTo", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetListFilters}>Clear Filters</button></div>
                            <div className="col-12"><small className="text-muted">Showing {filteredQueries.length} of {queries.length} job postings.</small></div>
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
                                    <th>Job Opening</th>
                                    <th>Experience</th>
                                    <th>Location</th>
                                    <th>Status</th>
                                    <th>Posted On</th>
                                    <th>Last Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredQueries.map((query, index) => (
                                    <tr key={query.id}>
                                        <td>{index+1}</td>
                                        <td>{query.title}</td>
                                        <td>{query.job_opening}</td>
                                        <td>{query.experience_required}</td>
                                        <td>{query.location}</td>
                                        <td className="text-capitalize">{query.status}</td>
                                        <td>{query.created_at ? new Date(query.created_at).toLocaleString() : ""}</td>
                                        <td>{query.last_date ? new Date(query.last_date).toLocaleString() : ""}</td>
                                        <td>
                                            <button
                                                onClick={() => handleEditClick(query)}
                                                type="button"
                                                className="btn btn-primary"
                                                data-bs-toggle="modal"
                                                data-bs-target="#editNewpageModal"
                                            >
                                                Edit
                                            </button>
                                            <button className="ms-2 btn btn-danger" onClick={() => deleteHandler(query.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredQueries.length === 0 && <tr><td colSpan="9" className="text-center text-muted py-4">No jobs match the selected search and filters.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
                            <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body row">

                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="title"
                                        placeholder="Title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Experience Required</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="experience_required"
                                        placeholder="Experience Required"
                                        value={formData.experience_required}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Job Opening</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="job_opening"
                                        placeholder="Job Opening"
                                        value={formData.job_opening}
                                        onChange={handleInputChange}
                                         
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Location</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="location"
                                        placeholder="Location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Last Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="last_date"
                                        value={formData.last_date}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Status</label>
                                    <select
                                        className="form-control"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                <div className="m-auto mt-2 col-12 d-flex justify-content-center">
                                    <button className="px-5 read_morebtn" type="submit">
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
                            <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleEditSubmit}>
                            <div className="modal-body row">

                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="title"
                                        placeholder="Title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Experience Required</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="experience_required"
                                        placeholder="Experience Required"
                                        value={formData.experience_required}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Job opening</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="job_opening"
                                        placeholder="Job Opening"
                                        value={formData.job_opening}
                                        onChange={handleInputChange}
                                         
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Location</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="location"
                                        placeholder="Location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Last Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="last_date"
                                        value={formData.last_date && !isNaN(new Date(formData.last_date)) ? format(new Date(formData.last_date), "yyyy-MM-dd") : ""}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Status</label>
                                    <select
                                        className="form-control"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                <div className="m-auto mt-2 col-12 d-flex justify-content-center">
                                    <button className="px-5 read_morebtn" type="submit">
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </AuthMainLayout>
    );
};

export default ManageJob;
