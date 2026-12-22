// // // // "use client";
// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // // // import dynamic from "next/dynamic";
// // // // const CKEditorComponent = dynamic(() => import("../../../components/CKEditorComponent"), { ssr: false });

// // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // // // const MAX_IMAGE_BYTES = 200 * 1024;
// // // // const validateImage = (file) => {
// // // //   if (file.type !== "image/webp") {
// // // //     toast.error("Only .webp images are allowed.");
// // // //     return false;
// // // //   }
// // // //   if (file.size > MAX_IMAGE_BYTES) {
// // // //     toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// // // //     return false;
// // // //   }
// // // //   return true;
// // // // };

// // // // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // // // const stripHtml = (html = "") =>
// // // //   String(html ?? "")
// // // //     .replace(/<br\s*\/?>/gi, " ")
// // // //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// // // //     .replace(/<[^>]*>/g, "")
// // // //     .replace(/&nbsp;/g, " ")
// // // //     .replace(/&lt;/g, "<")
// // // //     .replace(/&gt;/g, ">")
// // // //     .replace(/&quot;/g, '"')
// // // //     .replace(/&#39;/g, "'")
// // // //     .replace(/&amp;/g, "&")
// // // //     .replace(/\s+/g, " ")
// // // //     .trim();


// // // // const CmsProjectPortfolio = () => {

// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { canPublish } = getCmsAccess(user);
// // // //     const [pagesList, setPagesList] = useState([]);
// // // //     const [loading, setLoading] = useState(false);
// // // //     // const [formData, setFormData] = useState({
// // // //     //     title: "",
// // // //     //     description: "",
// // // //     //     image: null,
// // // //     //     status: null,
// // // //     // });

// // // //     const [formData, setFormData] = useState(EMPTY_FORM);
// // // // const [editorKey, setEditorKey] = useState(0);
// // // //     const [selectedId, setSelectedId] = useState(null);
// // // //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// // // //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// // // //     const slug = window?.location?.pathname.split('/').pop();

// // // //     const fetchContentManagerPages = useCallback(async () => {
// // // //         try {
// // // //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // // //                 },
// // // //             });

// // // //             setPagesList(response.data);
// // // //             setLoading(false);


// // // //         } catch (err) {
// // // //             toast.error(err.message || "Failed to fetch data. Please try again.");
// // // //             setLoading(false);
// // // //         }
// // // //     }, [authToken, slug]);

// // // //     useEffect(() => {
// // // //         fetchContentManagerPages();
// // // //     }, [fetchContentManagerPages]);

// // // //     // Handle input change for text fields and image
// // // //     const handleInputChange = (e) => {
// // // //         const { name, value, files, type, checked } = e.target;
// // // //         // if (name === "image" && files.length > 0) {
// // // //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // //                 if (name === "image" && files.length > 0) {
// // // //             if (!validateImage(files[0])) {
// // // //                 e.target.value = "";
// // // //                 return;
// // // //             }
// // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // //         } else if (type === "checkbox") {
// // // //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// // // //         } else {
// // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // //         }
// // // //     };

// // // //     const handleDescriptionChange = (data) => {
// // // //     setFormData((prev) => ({ ...prev, description: data }));
// // // // };

// // // // const isDescriptionEmpty = (html) =>
// // // //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// // // //     // Handle form submission
// // // //     const handleEditSubmit = async (e) => {
// // // //         e.preventDefault();

// // // //         const formDataToSend = new FormData();
// // // //         formDataToSend.append("title", formData.title);
// // // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // // //         formDataToSend.append("description", formData.description);
// // // //         formDataToSend.append("status", formData.status);
// // // //         if (formData.image) {
// // // //             formDataToSend.append("image", formData.image);
// // // //         }

// // // //         try {
// // // //             if (!canPublish && formData.status) {
// // // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // // //             }
// // // //             // Send POST request to save form data
// // // //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// // // //                 headers: {
// // // //                     "Content-Type": "multipart/form-data",
// // // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // // //                 },
// // // //             });

// // // //             // Handle success response
// // // //             if (response.status === 200) {
// // // //                 fetchContentManagerPages();
// // // //                 toast.success("Form submitted successfully.");
// // // //                 // setFormData({
// // // //                 //     title: "",
// // // //                 //     description: "",
// // // //                 //     image: null,
// // // //                 //     status: null,
// // // //                 // });

// // // //                 setFormData(EMPTY_FORM);
// // // // setEditorKey((k) => k + 1);

// // // //                 // Close modal and clear form data
// // // //                 document.getElementById('editNewpageModalClose').click();

// // // //             } else {
// // // //                 toast.error("Error submitting form. Please try again.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     };

// // // //     const handleAddSubmit = async (e) => {
// // // //         e.preventDefault();

// // // //         const formDataToSend = new FormData();
// // // //         formDataToSend.append("title", formData.title);
// // // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // // //         formDataToSend.append("description", formData.description);
// // // //         formDataToSend.append("status", formData.status);
// // // //         formDataToSend.append("type", slug);
// // // //         if (formData.image) {
// // // //             formDataToSend.append("image", formData.image);
// // // //         }

// // // //         try {
// // // //             if (!canPublish && formData.status) {
// // // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // // //             }
// // // //             // Send POST request to save form data
// // // //             const response = await api.post('/portfolio-project', formDataToSend, {
// // // //                 headers: {
// // // //                     "Content-Type": "multipart/form-data",
// // // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // // //                 },
// // // //             });

// // // //             // Handle success response
// // // //             if (response.status === 201) {
// // // //                 fetchContentManagerPages();
// // // //                 toast.success("Form submitted successfully.");
// // // //                 // setFormData({
// // // //                 //     title: "",
// // // //                 //     description: "",
// // // //                 //     image: null,
// // // //                 //     status: null,
// // // //                 // });

// // // //                 setFormData(EMPTY_FORM);
// // // // setEditorKey((k) => k + 1);
// // // //                 // Close modal and clear form data
// // // //                 document.getElementById('addNewpageModalClose').click();

// // // //             } else {
// // // //                 toast.error("Error submitting form. Please try again.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     };

// // // //     // Set form data when edit button is clicked
// // // //     const handleEditClick = (item) => {
// // // //         const nextStatus = canPublish ? item.status : false;
// // // //         if (!canPublish && item.status) {
// // // //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// // // //         }
// // // //         // setSelectedId(item.id);
// // // //         // setFormData({
// // // //         //     title: item.title,
// // // //         //     description: item.description,
// // // //         //     image: null, // Reset image field
// // // //         //     status: nextStatus,
// // // //         // });

// // // //         setEditorKey((k) => k + 1);
// // // // setSelectedId(item.id);
// // // // setFormData({
// // // //     title: item.title ?? "",
// // // //     title_tag: item.title_tag || "h2",
// // // //         image_alt: item.image_alt ?? "",
// // // //     description: item.description ?? "",
// // // //     image: null,
// // // //     status: nextStatus,
// // // // });
// // // //     };


// // // //     const handleChildImageChange = async (index, e) => {
// // // //         e.preventDefault();

// // // //         if (e.target.files.length === 0) {
// // // //             return;
// // // //         }

// // // //                 if (!validateImage(e.target.files[0])) {
// // // //             e.target.value = "";
// // // //             return;
// // // //         }

// // // //         const childDataToSend = new FormData();
// // // //         childDataToSend.append('childImageIndex', index);
// // // //         childDataToSend.append('image', e.target.files[0]);
// // // //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// // // //         try {
// // // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // // //                 headers: {
// // // //                     "Content-Type": "multipart/form-data",
// // // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // // //                 },
// // // //             });

// // // //             if (response.status === 200) {
// // // //                 fetchContentManagerPages();
// // // //                 toast.success("Child image updated successfully.");
// // // //             } else {
// // // //                 toast.error("Error updating child image. Please try again.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     }
// // // //     const handleChildAltSave = async (index) => {
// // // //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// // // //         const childDataToSend = new FormData();
// // // //         childDataToSend.append('childImageIndex', index);
// // // //         childDataToSend.append('image_alt', alt);

// // // //         try {
// // // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // // //                 headers: {
// // // //                     "Content-Type": "multipart/form-data",
// // // //                     Authorization: `Bearer ${authToken}`,
// // // //                 },
// // // //             });

// // // //             if (response.status === 200) {
// // // //                 fetchContentManagerPages();
// // // //                 toast.success("Alt text updated.");
// // // //             } else {
// // // //                 toast.error("Error updating alt text. Please try again.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     };

// // // //     const handleManageChild = (id) => {
// // // //                 setSelectedId(id);
// // // //         setChildAlts({});
// // // //     }



// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// // // //                 {!canPublish && (
// // // //                     <div className="alert alert-info">
// // // //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// // // //                     </div>
// // // //                 )}
// // // //                 {pagesList?.length > 0 &&
// // // //                     <div className="d-flex justify-content-end mb-3">
// // // //                         <button
// // // //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// // // //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// // // //                             type="button"
// // // //                             className="btn btn-primary"
// // // //                             data-bs-toggle="modal"
// // // //                             data-bs-target="#addNewpageModal"
// // // //                         >
// // // //                             Add New
// // // //                         </button>
// // // //                     </div>
// // // //                 }
// // // //                 {loading ? (
// // // //                     <div className="text-center">Loading...</div>
// // // //                 ) : (
// // // //                     <div className="table-responsive">
// // // //                         <table
// // // //                             id="usersTable"
// // // //                             className="table display table-striped table-bordered"
// // // //                             style={{ width: "100%" }}
// // // //                         >
// // // //                             <thead>
// // // //                                 <tr>
// // // //                                     <th>SN</th>
// // // //                                     <th>Title</th>
// // // //                                     <th>Description</th>
// // // //                                     <th width="80">Image</th>
// // // //                                     <th>Status</th>
// // // //                                     <th>Actions</th>
// // // //                                 </tr>
// // // //                             </thead>
// // // //                             <tbody>
// // // //                                 {pagesList && pagesList?.map((item, index) => (
// // // //                                     <tr key={index}>
// // // //                                         <td>{index + 1}</td>
// // // //                                         <td>
// // // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // // //                                                 {item.title}
// // // //                                             </span>
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // // //                                                 {/* {item.description} */}
// // // //                                                 {stripHtml(item.description)}
// // // //                                             </span>
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             {item.status === true ? "Active" : "Inactive"}
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// // // //                                                 Manage Child
// // // //                                             </button>
// // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // //                                                 Edit
// // // //                                             </button>
// // // //                                         </td>
// // // //                                     </tr>
// // // //                                 ))}
// // // //                             </tbody>
// // // //                         </table>
// // // //                     </div>
// // // //                 )}
// // // //             </div>

// // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // // //                 {/* <div className="modal-dialog"> */}
// // // //                 <div className="modal-dialog modal-xl">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// // // //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         <form onSubmit={handleAddSubmit}>
// // // //                             <div className="modal-body row">

// // // //                                 {/* <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Title</label>
// // // //                                     <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="title"
// // // //                                         placeholder="Title"
// // // //                                         value={formData.title}
// // // //                                         onChange={handleInputChange}
// // // //                                         required
// // // //                                     />
// // // //                                 </div> */}

// // // //                                 <div className="mb-3 col-md-3">
// // // //     <label className="form-label">Heading Tag</label>
// // // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // // //         {HEADING_TAGS.map((tag) => (
// // // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // // //         ))}
// // // //     </select>
// // // // </div>
// // // // <div className="mb-3 col-md-9">
// // // //     <label className="form-label">Title</label>
// // // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // // //         value={formData.title} onChange={handleInputChange} required />
// // // // </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Description</label>
// // // //                                     {/* <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="description"
// // // //                                         placeholder="Description"
// // // //                                         value={formData.description}
// // // //                                         onChange={handleInputChange}
// // // //                                         required
// // // //                                     /> */}

// // // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // // //                                 </div>

// // // //                                 {/* <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Image</label>
// // // //                                     <input
// // // //                                         type="file"
// // // //                                         className="form-control"
// // // //                                         name="image"
// // // //                                         accept="image/*"
// // // //                                         onChange={handleInputChange}
// // // //                                         required
// // // //                                     />
// // // //                                 </div> */}

// // // //                                                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // // //                                     <input
// // // //                                         type="file"
// // // //                                         className="form-control"
// // // //                                         name="image"
// // // //                                         accept="image/webp"
// // // //                                         onChange={handleInputChange}
// // // //                                     />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Image Alt Text</label>
// // // //                                     <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="image_alt"
// // // //                                         value={formData.image_alt || ""}
// // // //                                         onChange={handleInputChange}
// // // //                                         placeholder="Describe the image (for SEO)"
// // // //                                         maxLength={125}
// // // //                                     />
// // // //                                 </div>

// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <div className="form-check form-switch ms-1">
// // // //                                         <input
// // // //                                             className="form-check-input"
// // // //                                             type="checkbox"
// // // //                                             role="switch"
// // // //                                             id="flexSwitchCheckDefault"
// // // //                                             name="status"
// // // //                                             onChange={(e) => handleInputChange(e)}
// // // //                                             checked={formData.status}
// // // //                                             disabled={!canPublish}
// // // //                                         />
// // // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // // //                                     </div>
// // // //                                 </div>

// // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // //                                         Save Changes
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </form>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // // //                 {/* <div className="modal-dialog"> */}
// // // //                 <div className="modal-dialog modal-xl">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         <form onSubmit={handleEditSubmit}>
// // // //                             <div className="modal-body row">

// // // //                                 {/* <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Title</label>
// // // //                                     <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="title"
// // // //                                         placeholder="Title"
// // // //                                         value={formData.title}
// // // //                                         onChange={handleInputChange}
// // // //                                         required
// // // //                                     />
// // // //                                 </div> */}

// // // //                                 <div className="mb-3 col-md-3">
// // // //     <label className="form-label">Heading Tag</label>
// // // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // // //         {HEADING_TAGS.map((tag) => (
// // // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // // //         ))}
// // // //     </select>
// // // // </div>
// // // // <div className="mb-3 col-md-9">
// // // //     <label className="form-label">Title</label>
// // // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // // //         value={formData.title} onChange={handleInputChange} required />
// // // // </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Description</label>
// // // //                                     {/* <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="description"
// // // //                                         placeholder="Description"
// // // //                                         value={formData.description}
// // // //                                         onChange={handleInputChange}
// // // //                                         required
// // // //                                     /> */}
// // // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // // //                                 </div>

// // // //                                 {/* <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Image</label>
// // // //                                     <input
// // // //                                         type="file"
// // // //                                         className="form-control"
// // // //                                         name="image"
// // // //                                         accept="image/*"
// // // //                                         onChange={handleInputChange}
// // // //                                     />
// // // //                                 </div> */}

// // // //                                                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // // //                                     <input
// // // //                                         type="file"
// // // //                                         className="form-control"
// // // //                                         name="image"
// // // //                                         accept="image/webp"
// // // //                                         onChange={handleInputChange}
// // // //                                     />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Image Alt Text</label>
// // // //                                     <input
// // // //                                         type="text"
// // // //                                         className="form-control"
// // // //                                         name="image_alt"
// // // //                                         value={formData.image_alt || ""}
// // // //                                         onChange={handleInputChange}
// // // //                                         placeholder="Describe the image (for SEO)"
// // // //                                         maxLength={125}
// // // //                                     />
// // // //                                 </div>

// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <div className="form-check form-switch ms-1">
// // // //                                         <input
// // // //                                             className="form-check-input"
// // // //                                             type="checkbox"
// // // //                                             role="switch"
// // // //                                             id="flexSwitchCheckDefault"
// // // //                                             name="status"
// // // //                                             onChange={(e) => handleInputChange(e)}
// // // //                                             checked={formData.status}
// // // //                                             disabled={!canPublish}
// // // //                                         />
// // // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // // //                                     </div>
// // // //                                 </div>

// // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // //                                         Save Changes
// // // //                                     </button>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </form>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// // // //                 <div className="modal-dialog modal-lg">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// // // //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         <div className="modal-body">
// // // //                             {selectedPage?.child_images?.map((imageItem, index) => (
// // // //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// // // //                                     <div className="mb-2 col-md-6">
// // // //                                         <label className="form-label">Image {index + 1}</label>
// // // //                                         <input
// // // //                                             type="file"
// // // //                                             className="form-control"
// // // //                                             accept="image/webp"
// // // //                                             onChange={(e) => handleChildImageChange(index, e)}
// // // //                                         />
// // // //                                                                                 <input
// // // //                                             type="text"
// // // //                                             className="form-control mt-2"
// // // //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// // // //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// // // //                                             placeholder="Alt text for this image"
// // // //                                             maxLength={125}
// // // //                                         />
// // // //                                         <button
// // // //                                             type="button"
// // // //                                             className="btn btn-sm btn-outline-success mt-2"
// // // //                                             onClick={() => handleChildAltSave(index)}
// // // //                                         >
// // // //                                             Save Alt Text
// // // //                                         </button>
// // // //                                     </div>
// // // //                                     <div className="col-md-6">
// // // //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// // // //                                     </div>
// // // //                                 </div>
// // // //                             ))}
// // // //                         </div>
// // // //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// // // //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// // // //                                 Save Changes
// // // //                             </button>
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default CmsProjectPortfolio;




// // // "use client";
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // // import dynamic from "next/dynamic";
// // // const GrapesEditorComponent = dynamic(() => import("../../../components/GrapesEditorComponent"), { ssr: false });

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // // const MAX_IMAGE_BYTES = 200 * 1024;
// // // const validateImage = (file) => {
// // //   if (file.type !== "image/webp") {
// // //     toast.error("Only .webp images are allowed.");
// // //     return false;
// // //   }
// // //   if (file.size > MAX_IMAGE_BYTES) {
// // //     toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// // //     return false;
// // //   }
// // //   return true;
// // // };

// // // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // // const stripHtml = (html = "") =>
// // //   String(html ?? "")
// // //     .replace(/<br\s*\/?>/gi, " ")
// // //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// // //     .replace(/<[^>]*>/g, "")
// // //     .replace(/&nbsp;/g, " ")
// // //     .replace(/&lt;/g, "<")
// // //     .replace(/&gt;/g, ">")
// // //     .replace(/&quot;/g, '"')
// // //     .replace(/&#39;/g, "'")
// // //     .replace(/&amp;/g, "&")
// // //     .replace(/\s+/g, " ")
// // //     .trim();


// // // const CmsProjectPortfolio = () => {

// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish } = getCmsAccess(user);
// // //     const [pagesList, setPagesList] = useState([]);
// // //     const [loading, setLoading] = useState(false);
// // //     // const [formData, setFormData] = useState({
// // //     //     title: "",
// // //     //     description: "",
// // //     //     image: null,
// // //     //     status: null,
// // //     // });

// // //     const [formData, setFormData] = useState(EMPTY_FORM);
// // // const [editorKey, setEditorKey] = useState(0);
// // //     const [selectedId, setSelectedId] = useState(null);
// // //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// // //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// // //     const slug = window?.location?.pathname.split('/').pop();

// // //     const fetchContentManagerPages = useCallback(async () => {
// // //         try {
// // //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             setPagesList(response.data);
// // //             setLoading(false);


// // //         } catch (err) {
// // //             toast.error(err.message || "Failed to fetch data. Please try again.");
// // //             setLoading(false);
// // //         }
// // //     }, [authToken, slug]);

// // //     useEffect(() => {
// // //         fetchContentManagerPages();
// // //     }, [fetchContentManagerPages]);

// // //     // Handle input change for text fields and image
// // //     const handleInputChange = (e) => {
// // //         const { name, value, files, type, checked } = e.target;
// // //         // if (name === "image" && files.length > 0) {
// // //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //                 if (name === "image" && files.length > 0) {
// // //             if (!validateImage(files[0])) {
// // //                 e.target.value = "";
// // //                 return;
// // //             }
// // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //         } else if (type === "checkbox") {
// // //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// // //         } else {
// // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // //         }
// // //     };

// // //     const handleDescriptionChange = (data) => {
// // //     setFormData((prev) => ({ ...prev, description: data }));
// // // };

// // // const isDescriptionEmpty = (html) =>
// // //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// // //     // Handle form submission
// // //     const handleEditSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);

// // //                 // Close modal and clear form data
// // //                 document.getElementById('editNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleAddSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         formDataToSend.append("type", slug);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.post('/portfolio-project', formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 201) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);
// // //                 // Close modal and clear form data
// // //                 document.getElementById('addNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     // Set form data when edit button is clicked
// // //     const handleEditClick = (item) => {
// // //         const nextStatus = canPublish ? item.status : false;
// // //         if (!canPublish && item.status) {
// // //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// // //         }
// // //         // setSelectedId(item.id);
// // //         // setFormData({
// // //         //     title: item.title,
// // //         //     description: item.description,
// // //         //     image: null, // Reset image field
// // //         //     status: nextStatus,
// // //         // });

// // //         setEditorKey((k) => k + 1);
// // // setSelectedId(item.id);
// // // setFormData({
// // //     title: item.title ?? "",
// // //     title_tag: item.title_tag || "h2",
// // //         image_alt: item.image_alt ?? "",
// // //     description: item.description ?? "",
// // //     image: null,
// // //     status: nextStatus,
// // // });
// // //     };


// // //     const handleChildImageChange = async (index, e) => {
// // //         e.preventDefault();

// // //         if (e.target.files.length === 0) {
// // //             return;
// // //         }

// // //                 if (!validateImage(e.target.files[0])) {
// // //             e.target.value = "";
// // //             return;
// // //         }

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image', e.target.files[0]);
// // //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Child image updated successfully.");
// // //             } else {
// // //                 toast.error("Error updating child image. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     }
// // //     const handleChildAltSave = async (index) => {
// // //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image_alt', alt);

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`,
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Alt text updated.");
// // //             } else {
// // //                 toast.error("Error updating alt text. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleManageChild = (id) => {
// // //                 setSelectedId(id);
// // //         setChildAlts({});
// // //     }



// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// // //                 {!canPublish && (
// // //                     <div className="alert alert-info">
// // //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// // //                     </div>
// // //                 )}
// // //                 {pagesList?.length > 0 &&
// // //                     <div className="d-flex justify-content-end mb-3">
// // //                         <button
// // //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// // //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// // //                             type="button"
// // //                             className="btn btn-primary"
// // //                             data-bs-toggle="modal"
// // //                             data-bs-target="#addNewpageModal"
// // //                         >
// // //                             Add New
// // //                         </button>
// // //                     </div>
// // //                 }
// // //                 {loading ? (
// // //                     <div className="text-center">Loading...</div>
// // //                 ) : (
// // //                     <div className="table-responsive">
// // //                         <table
// // //                             id="usersTable"
// // //                             className="table display table-striped table-bordered"
// // //                             style={{ width: "100%" }}
// // //                         >
// // //                             <thead>
// // //                                 <tr>
// // //                                     <th>SN</th>
// // //                                     <th>Title</th>
// // //                                     <th>Description</th>
// // //                                     <th width="80">Image</th>
// // //                                     <th>Status</th>
// // //                                     <th>Actions</th>
// // //                                 </tr>
// // //                             </thead>
// // //                             <tbody>
// // //                                 {pagesList && pagesList?.map((item, index) => (
// // //                                     <tr key={index}>
// // //                                         <td>{index + 1}</td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {item.title}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {/* {item.description} */}
// // //                                                 {stripHtml(item.description)}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// // //                                         </td>
// // //                                         <td>
// // //                                             {item.status === true ? "Active" : "Inactive"}
// // //                                         </td>
// // //                                         <td>
// // //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// // //                                                 Manage Child
// // //                                             </button>
// // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // //                                                 Edit
// // //                                             </button>
// // //                                         </td>
// // //                                     </tr>
// // //                                 ))}
// // //                             </tbody>
// // //                         </table>
// // //                     </div>
// // //                 )}
// // //             </div>

// // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// // //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleAddSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}

// // //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/webp"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleEditSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}
// // //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/webp"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog modal-lg">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// // //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <div className="modal-body">
// // //                             {selectedPage?.child_images?.map((imageItem, index) => (
// // //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// // //                                     <div className="mb-2 col-md-6">
// // //                                         <label className="form-label">Image {index + 1}</label>
// // //                                         <input
// // //                                             type="file"
// // //                                             className="form-control"
// // //                                             accept="image/webp"
// // //                                             onChange={(e) => handleChildImageChange(index, e)}
// // //                                         />
// // //                                                                                 <input
// // //                                             type="text"
// // //                                             className="form-control mt-2"
// // //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// // //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// // //                                             placeholder="Alt text for this image"
// // //                                             maxLength={125}
// // //                                         />
// // //                                         <button
// // //                                             type="button"
// // //                                             className="btn btn-sm btn-outline-success mt-2"
// // //                                             onClick={() => handleChildAltSave(index)}
// // //                                         >
// // //                                             Save Alt Text
// // //                                         </button>
// // //                                     </div>
// // //                                     <div className="col-md-6">
// // //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// // //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// // //                                 Save Changes
// // //                             </button>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default CmsProjectPortfolio;




// // // "use client";
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // // import dynamic from "next/dynamic";
// // // const CKEditorComponent = dynamic(() => import("../../../components/CKEditorComponent"), { ssr: false });

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // // const MAX_IMAGE_BYTES = 200 * 1024;
// // // const validateImage = (file) => {
// // //   if (file.type !== "image/webp") {
// // //     toast.error("Only .webp images are allowed.");
// // //     return false;
// // //   }
// // //   if (file.size > MAX_IMAGE_BYTES) {
// // //     toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// // //     return false;
// // //   }
// // //   return true;
// // // };

// // // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // // const stripHtml = (html = "") =>
// // //   String(html ?? "")
// // //     .replace(/<br\s*\/?>/gi, " ")
// // //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// // //     .replace(/<[^>]*>/g, "")
// // //     .replace(/&nbsp;/g, " ")
// // //     .replace(/&lt;/g, "<")
// // //     .replace(/&gt;/g, ">")
// // //     .replace(/&quot;/g, '"')
// // //     .replace(/&#39;/g, "'")
// // //     .replace(/&amp;/g, "&")
// // //     .replace(/\s+/g, " ")
// // //     .trim();


// // // const CmsProjectPortfolio = () => {

// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish } = getCmsAccess(user);
// // //     const [pagesList, setPagesList] = useState([]);
// // //     const [loading, setLoading] = useState(false);
// // //     // const [formData, setFormData] = useState({
// // //     //     title: "",
// // //     //     description: "",
// // //     //     image: null,
// // //     //     status: null,
// // //     // });

// // //     const [formData, setFormData] = useState(EMPTY_FORM);
// // // const [editorKey, setEditorKey] = useState(0);
// // //     const [selectedId, setSelectedId] = useState(null);
// // //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// // //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// // //     const slug = window?.location?.pathname.split('/').pop();

// // //     const fetchContentManagerPages = useCallback(async () => {
// // //         try {
// // //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             setPagesList(response.data);
// // //             setLoading(false);


// // //         } catch (err) {
// // //             toast.error(err.message || "Failed to fetch data. Please try again.");
// // //             setLoading(false);
// // //         }
// // //     }, [authToken, slug]);

// // //     useEffect(() => {
// // //         fetchContentManagerPages();
// // //     }, [fetchContentManagerPages]);

// // //     // Handle input change for text fields and image
// // //     const handleInputChange = (e) => {
// // //         const { name, value, files, type, checked } = e.target;
// // //         // if (name === "image" && files.length > 0) {
// // //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //                 if (name === "image" && files.length > 0) {
// // //             if (!validateImage(files[0])) {
// // //                 e.target.value = "";
// // //                 return;
// // //             }
// // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //         } else if (type === "checkbox") {
// // //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// // //         } else {
// // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // //         }
// // //     };

// // //     const handleDescriptionChange = (data) => {
// // //     setFormData((prev) => ({ ...prev, description: data }));
// // // };

// // // const isDescriptionEmpty = (html) =>
// // //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// // //     // Handle form submission
// // //     const handleEditSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);

// // //                 // Close modal and clear form data
// // //                 document.getElementById('editNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleAddSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         formDataToSend.append("type", slug);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.post('/portfolio-project', formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 201) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);
// // //                 // Close modal and clear form data
// // //                 document.getElementById('addNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     // Set form data when edit button is clicked
// // //     const handleEditClick = (item) => {
// // //         const nextStatus = canPublish ? item.status : false;
// // //         if (!canPublish && item.status) {
// // //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// // //         }
// // //         // setSelectedId(item.id);
// // //         // setFormData({
// // //         //     title: item.title,
// // //         //     description: item.description,
// // //         //     image: null, // Reset image field
// // //         //     status: nextStatus,
// // //         // });

// // //         setEditorKey((k) => k + 1);
// // // setSelectedId(item.id);
// // // setFormData({
// // //     title: item.title ?? "",
// // //     title_tag: item.title_tag || "h2",
// // //         image_alt: item.image_alt ?? "",
// // //     description: item.description ?? "",
// // //     image: null,
// // //     status: nextStatus,
// // // });
// // //     };


// // //     const handleChildImageChange = async (index, e) => {
// // //         e.preventDefault();

// // //         if (e.target.files.length === 0) {
// // //             return;
// // //         }

// // //                 if (!validateImage(e.target.files[0])) {
// // //             e.target.value = "";
// // //             return;
// // //         }

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image', e.target.files[0]);
// // //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Child image updated successfully.");
// // //             } else {
// // //                 toast.error("Error updating child image. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     }
// // //     const handleChildAltSave = async (index) => {
// // //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image_alt', alt);

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`,
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Alt text updated.");
// // //             } else {
// // //                 toast.error("Error updating alt text. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleManageChild = (id) => {
// // //                 setSelectedId(id);
// // //         setChildAlts({});
// // //     }



// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// // //                 {!canPublish && (
// // //                     <div className="alert alert-info">
// // //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// // //                     </div>
// // //                 )}
// // //                 {pagesList?.length > 0 &&
// // //                     <div className="d-flex justify-content-end mb-3">
// // //                         <button
// // //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// // //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// // //                             type="button"
// // //                             className="btn btn-primary"
// // //                             data-bs-toggle="modal"
// // //                             data-bs-target="#addNewpageModal"
// // //                         >
// // //                             Add New
// // //                         </button>
// // //                     </div>
// // //                 }
// // //                 {loading ? (
// // //                     <div className="text-center">Loading...</div>
// // //                 ) : (
// // //                     <div className="table-responsive">
// // //                         <table
// // //                             id="usersTable"
// // //                             className="table display table-striped table-bordered"
// // //                             style={{ width: "100%" }}
// // //                         >
// // //                             <thead>
// // //                                 <tr>
// // //                                     <th>SN</th>
// // //                                     <th>Title</th>
// // //                                     <th>Description</th>
// // //                                     <th width="80">Image</th>
// // //                                     <th>Status</th>
// // //                                     <th>Actions</th>
// // //                                 </tr>
// // //                             </thead>
// // //                             <tbody>
// // //                                 {pagesList && pagesList?.map((item, index) => (
// // //                                     <tr key={index}>
// // //                                         <td>{index + 1}</td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {item.title}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {/* {item.description} */}
// // //                                                 {stripHtml(item.description)}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// // //                                         </td>
// // //                                         <td>
// // //                                             {item.status === true ? "Active" : "Inactive"}
// // //                                         </td>
// // //                                         <td>
// // //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// // //                                                 Manage Child
// // //                                             </button>
// // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // //                                                 Edit
// // //                                             </button>
// // //                                         </td>
// // //                                     </tr>
// // //                                 ))}
// // //                             </tbody>
// // //                         </table>
// // //                     </div>
// // //                 )}
// // //             </div>

// // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// // //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleAddSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}

// // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/webp"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleEditSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}
// // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/webp"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog modal-lg">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// // //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <div className="modal-body">
// // //                             {selectedPage?.child_images?.map((imageItem, index) => (
// // //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// // //                                     <div className="mb-2 col-md-6">
// // //                                         <label className="form-label">Image {index + 1}</label>
// // //                                         <input
// // //                                             type="file"
// // //                                             className="form-control"
// // //                                             accept="image/webp"
// // //                                             onChange={(e) => handleChildImageChange(index, e)}
// // //                                         />
// // //                                                                                 <input
// // //                                             type="text"
// // //                                             className="form-control mt-2"
// // //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// // //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// // //                                             placeholder="Alt text for this image"
// // //                                             maxLength={125}
// // //                                         />
// // //                                         <button
// // //                                             type="button"
// // //                                             className="btn btn-sm btn-outline-success mt-2"
// // //                                             onClick={() => handleChildAltSave(index)}
// // //                                         >
// // //                                             Save Alt Text
// // //                                         </button>
// // //                                     </div>
// // //                                     <div className="col-md-6">
// // //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// // //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// // //                                 Save Changes
// // //                             </button>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default CmsProjectPortfolio;




// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import ManageSeoButton from "@/app/components/ManageSeoButton";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // import dynamic from "next/dynamic";
// // const GrapesEditorComponent = dynamic(() => import("../../../components/GrapesEditorComponent"), { ssr: false });

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // const MAX_IMAGE_BYTES = 200 * 1024;
// // const validateImage = (file) => {
// //   if (file.type !== "image/webp") {
// //     toast.error("Only .webp images are allowed.");
// //     return false;
// //   }
// //   if (file.size > MAX_IMAGE_BYTES) {
// //     toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //     return false;
// //   }
// //   return true;
// // };

// // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // const stripHtml = (html = "") =>
// //   String(html ?? "")
// //     .replace(/<br\s*\/?>/gi, " ")
// //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// //     .replace(/<[^>]*>/g, "")
// //     .replace(/&nbsp;/g, " ")
// //     .replace(/&lt;/g, "<")
// //     .replace(/&gt;/g, ">")
// //     .replace(/&quot;/g, '"')
// //     .replace(/&#39;/g, "'")
// //     .replace(/&amp;/g, "&")
// //     .replace(/\s+/g, " ")
// //     .trim();


// // const CmsProjectPortfolio = () => {

// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish } = getCmsAccess(user);
// //     const [pagesList, setPagesList] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     // const [formData, setFormData] = useState({
// //     //     title: "",
// //     //     description: "",
// //     //     image: null,
// //     //     status: null,
// //     // });

// //     const [formData, setFormData] = useState(EMPTY_FORM);
// // const [editorKey, setEditorKey] = useState(0);
// //     const [selectedId, setSelectedId] = useState(null);
// //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// //     const slug = window?.location?.pathname.split('/').pop();

// //     const fetchContentManagerPages = useCallback(async () => {
// //         try {
// //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             setPagesList(response.data);
// //             setLoading(false);


// //         } catch (err) {
// //             toast.error(err.message || "Failed to fetch data. Please try again.");
// //             setLoading(false);
// //         }
// //     }, [authToken, slug]);

// //     useEffect(() => {
// //         fetchContentManagerPages();
// //     }, [fetchContentManagerPages]);

// //     // Handle input change for text fields and image
// //     const handleInputChange = (e) => {
// //         const { name, value, files, type, checked } = e.target;
// //         // if (name === "image" && files.length > 0) {
// //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //                 if (name === "image" && files.length > 0) {
// //             if (!validateImage(files[0])) {
// //                 e.target.value = "";
// //                 return;
// //             }
// //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //         } else if (type === "checkbox") {
// //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// //         } else {
// //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// //         }
// //     };

// //     const handleDescriptionChange = (data) => {
// //     setFormData((prev) => ({ ...prev, description: data }));
// // };

// // const isDescriptionEmpty = (html) =>
// //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// //     // Handle form submission
// //     const handleEditSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);

// //                 // Close modal and clear form data
// //                 document.getElementById('editNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleAddSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         formDataToSend.append("type", slug);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.post('/portfolio-project', formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 201) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);
// //                 // Close modal and clear form data
// //                 document.getElementById('addNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     // Set form data when edit button is clicked
// //     const handleEditClick = (item) => {
// //         const nextStatus = canPublish ? item.status : false;
// //         if (!canPublish && item.status) {
// //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// //         }
// //         // setSelectedId(item.id);
// //         // setFormData({
// //         //     title: item.title,
// //         //     description: item.description,
// //         //     image: null, // Reset image field
// //         //     status: nextStatus,
// //         // });

// //         setEditorKey((k) => k + 1);
// // setSelectedId(item.id);
// // setFormData({
// //     title: item.title ?? "",
// //     title_tag: item.title_tag || "h2",
// //         image_alt: item.image_alt ?? "",
// //     description: item.description ?? "",
// //     image: null,
// //     status: nextStatus,
// // });
// //     };


// //     const handleChildImageChange = async (index, e) => {
// //         e.preventDefault();

// //         if (e.target.files.length === 0) {
// //             return;
// //         }

// //                 if (!validateImage(e.target.files[0])) {
// //             e.target.value = "";
// //             return;
// //         }

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image', e.target.files[0]);
// //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Child image updated successfully.");
// //             } else {
// //                 toast.error("Error updating child image. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     }
// //     const handleChildAltSave = async (index) => {
// //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image_alt', alt);

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`,
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Alt text updated.");
// //             } else {
// //                 toast.error("Error updating alt text. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleManageChild = (id) => {
// //                 setSelectedId(id);
// //         setChildAlts({});
// //     }



// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// //                 <div className="d-flex justify-content-end mb-3"><ManageSeoButton route={({residential_projects:"/residential-project",luxury_projects:"/luxury-projects"})[slug] || ""} /></div>
// //                 {!canPublish && (
// //                     <div className="alert alert-info">
// //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// //                     </div>
// //                 )}
// //                 {pagesList?.length > 0 &&
// //                     <div className="d-flex justify-content-end mb-3">
// //                         <button
// //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// //                             type="button"
// //                             className="btn btn-primary"
// //                             data-bs-toggle="modal"
// //                             data-bs-target="#addNewpageModal"
// //                         >
// //                             Add New
// //                         </button>
// //                     </div>
// //                 }
// //                 {loading ? (
// //                     <div className="text-center">Loading...</div>
// //                 ) : (
// //                     <div className="table-responsive">
// //                         <table
// //                             id="usersTable"
// //                             className="table display table-striped table-bordered"
// //                             style={{ width: "100%" }}
// //                         >
// //                             <thead>
// //                                 <tr>
// //                                     <th>SN</th>
// //                                     <th>Title</th>
// //                                     <th>Description</th>
// //                                     <th width="80">Image</th>
// //                                     <th>Status</th>
// //                                     <th>Actions</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {pagesList && pagesList?.map((item, index) => (
// //                                     <tr key={index}>
// //                                         <td>{index + 1}</td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {item.title}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {/* {item.description} */}
// //                                                 {stripHtml(item.description)}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// //                                         </td>
// //                                         <td>
// //                                             {item.status === true ? "Active" : "Inactive"}
// //                                         </td>
// //                                         <td>
// //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// //                                                 Manage Child
// //                                             </button>
// //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// //                                                 Edit
// //                                             </button>
// //                                         </td>
// //                                     </tr>
// //                                 ))}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>

// //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleAddSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}

// //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/webp"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleEditSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}
// //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(.webp, max 200 KB)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/webp"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-lg">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <div className="modal-body">
// //                             {selectedPage?.child_images?.map((imageItem, index) => (
// //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// //                                     <div className="mb-2 col-md-6">
// //                                         <label className="form-label">Image {index + 1}</label>
// //                                         <input
// //                                             type="file"
// //                                             className="form-control"
// //                                             accept="image/webp"
// //                                             onChange={(e) => handleChildImageChange(index, e)}
// //                                         />
// //                                                                                 <input
// //                                             type="text"
// //                                             className="form-control mt-2"
// //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// //                                             placeholder="Alt text for this image"
// //                                             maxLength={125}
// //                                         />
// //                                         <button
// //                                             type="button"
// //                                             className="btn btn-sm btn-outline-success mt-2"
// //                                             onClick={() => handleChildAltSave(index)}
// //                                         >
// //                                             Save Alt Text
// //                                         </button>
// //                                     </div>
// //                                     <div className="col-md-6">
// //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// //                                 Save Changes
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>

// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsProjectPortfolio;




// // // "use client";
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // // import dynamic from "next/dynamic";
// // // const CKEditorComponent = dynamic(() => import("../../../components/CKEditorComponent"), { ssr: false });

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // // const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// // // const validateImage = (file) => {
// // //   if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
// // //     toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
// // //     return false;
// // //   }
// // //   if (file.size > MAX_IMAGE_BYTES) {
// // //     toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// // //     return false;
// // //   }
// // //   return true;
// // // };

// // // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // // const stripHtml = (html = "") =>
// // //   String(html ?? "")
// // //     .replace(/<br\s*\/?>/gi, " ")
// // //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// // //     .replace(/<[^>]*>/g, "")
// // //     .replace(/&nbsp;/g, " ")
// // //     .replace(/&lt;/g, "<")
// // //     .replace(/&gt;/g, ">")
// // //     .replace(/&quot;/g, '"')
// // //     .replace(/&#39;/g, "'")
// // //     .replace(/&amp;/g, "&")
// // //     .replace(/\s+/g, " ")
// // //     .trim();


// // // const CmsProjectPortfolio = () => {

// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish } = getCmsAccess(user);
// // //     const [pagesList, setPagesList] = useState([]);
// // //     const [loading, setLoading] = useState(false);
// // //     // const [formData, setFormData] = useState({
// // //     //     title: "",
// // //     //     description: "",
// // //     //     image: null,
// // //     //     status: null,
// // //     // });

// // //     const [formData, setFormData] = useState(EMPTY_FORM);
// // // const [editorKey, setEditorKey] = useState(0);
// // //     const [selectedId, setSelectedId] = useState(null);
// // //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// // //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// // //     const slug = window?.location?.pathname.split('/').pop();

// // //     const fetchContentManagerPages = useCallback(async () => {
// // //         try {
// // //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             setPagesList(response.data);
// // //             setLoading(false);


// // //         } catch (err) {
// // //             toast.error(err.message || "Failed to fetch data. Please try again.");
// // //             setLoading(false);
// // //         }
// // //     }, [authToken, slug]);

// // //     useEffect(() => {
// // //         fetchContentManagerPages();
// // //     }, [fetchContentManagerPages]);

// // //     // Handle input change for text fields and image
// // //     const handleInputChange = (e) => {
// // //         const { name, value, files, type, checked } = e.target;
// // //         // if (name === "image" && files.length > 0) {
// // //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //                 if (name === "image" && files.length > 0) {
// // //             if (!validateImage(files[0])) {
// // //                 e.target.value = "";
// // //                 return;
// // //             }
// // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //         } else if (type === "checkbox") {
// // //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// // //         } else {
// // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // //         }
// // //     };

// // //     const handleDescriptionChange = (data) => {
// // //     setFormData((prev) => ({ ...prev, description: data }));
// // // };

// // // const isDescriptionEmpty = (html) =>
// // //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// // //     // Handle form submission
// // //     const handleEditSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);

// // //                 // Close modal and clear form data
// // //                 document.getElementById('editNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleAddSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// // //                 formDataToSend.append("image_alt", formData.image_alt || "");
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("status", formData.status);
// // //         formDataToSend.append("type", slug);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status) {
// // //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// // //             }
// // //             // Send POST request to save form data
// // //             const response = await api.post('/portfolio-project', formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 201) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 // setFormData({
// // //                 //     title: "",
// // //                 //     description: "",
// // //                 //     image: null,
// // //                 //     status: null,
// // //                 // });

// // //                 setFormData(EMPTY_FORM);
// // // setEditorKey((k) => k + 1);
// // //                 // Close modal and clear form data
// // //                 document.getElementById('addNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     // Set form data when edit button is clicked
// // //     const handleEditClick = (item) => {
// // //         const nextStatus = canPublish ? item.status : false;
// // //         if (!canPublish && item.status) {
// // //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// // //         }
// // //         // setSelectedId(item.id);
// // //         // setFormData({
// // //         //     title: item.title,
// // //         //     description: item.description,
// // //         //     image: null, // Reset image field
// // //         //     status: nextStatus,
// // //         // });

// // //         setEditorKey((k) => k + 1);
// // // setSelectedId(item.id);
// // // setFormData({
// // //     title: item.title ?? "",
// // //     title_tag: item.title_tag || "h2",
// // //         image_alt: item.image_alt ?? "",
// // //     description: item.description ?? "",
// // //     image: null,
// // //     status: nextStatus,
// // // });
// // //     };


// // //     const handleChildImageChange = async (index, e) => {
// // //         e.preventDefault();

// // //         if (e.target.files.length === 0) {
// // //             return;
// // //         }

// // //                 if (!validateImage(e.target.files[0])) {
// // //             e.target.value = "";
// // //             return;
// // //         }

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image', e.target.files[0]);
// // //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Child image updated successfully.");
// // //             } else {
// // //                 toast.error("Error updating child image. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     }
// // //     const handleChildAltSave = async (index) => {
// // //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// // //         const childDataToSend = new FormData();
// // //         childDataToSend.append('childImageIndex', index);
// // //         childDataToSend.append('image_alt', alt);

// // //         try {
// // //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`,
// // //                 },
// // //             });

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Alt text updated.");
// // //             } else {
// // //                 toast.error("Error updating alt text. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleManageChild = (id) => {
// // //                 setSelectedId(id);
// // //         setChildAlts({});
// // //     }



// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// // //                 {!canPublish && (
// // //                     <div className="alert alert-info">
// // //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// // //                     </div>
// // //                 )}
// // //                 {pagesList?.length > 0 &&
// // //                     <div className="d-flex justify-content-end mb-3">
// // //                         <button
// // //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// // //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// // //                             type="button"
// // //                             className="btn btn-primary"
// // //                             data-bs-toggle="modal"
// // //                             data-bs-target="#addNewpageModal"
// // //                         >
// // //                             Add New
// // //                         </button>
// // //                     </div>
// // //                 }
// // //                 {loading ? (
// // //                     <div className="text-center">Loading...</div>
// // //                 ) : (
// // //                     <div className="table-responsive">
// // //                         <table
// // //                             id="usersTable"
// // //                             className="table display table-striped table-bordered"
// // //                             style={{ width: "100%" }}
// // //                         >
// // //                             <thead>
// // //                                 <tr>
// // //                                     <th>SN</th>
// // //                                     <th>Title</th>
// // //                                     <th>Description</th>
// // //                                     <th width="80">Image</th>
// // //                                     <th>Status</th>
// // //                                     <th>Actions</th>
// // //                                 </tr>
// // //                             </thead>
// // //                             <tbody>
// // //                                 {pagesList && pagesList?.map((item, index) => (
// // //                                     <tr key={index}>
// // //                                         <td>{index + 1}</td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {item.title}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// // //                                                 {/* {item.description} */}
// // //                                                 {stripHtml(item.description)}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// // //                                         </td>
// // //                                         <td>
// // //                                             {item.status === true ? "Active" : "Inactive"}
// // //                                         </td>
// // //                                         <td>
// // //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// // //                                                 Manage Child
// // //                                             </button>
// // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // //                                                 Edit
// // //                                             </button>
// // //                                         </td>
// // //                                     </tr>
// // //                                 ))}
// // //                             </tbody>
// // //                         </table>
// // //                     </div>
// // //                 )}
// // //             </div>

// // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// // //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleAddSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}

// // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 {/* <div className="modal-dialog"> */}
// // //                 <div className="modal-dialog modal-xl">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleEditSubmit}>
// // //                             <div className="modal-body row">

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="mb-3 col-md-3">
// // //     <label className="form-label">Heading Tag</label>
// // //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// // //         {HEADING_TAGS.map((tag) => (
// // //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>
// // // <div className="mb-3 col-md-9">
// // //     <label className="form-label">Title</label>
// // //     <input type="text" className="form-control" name="title" placeholder="Title"
// // //         value={formData.title} onChange={handleInputChange} required />
// // // </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     {/* <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     /> */}
// // //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div> */}

// // //                                                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="image_alt"
// // //                                         value={formData.image_alt || ""}
// // //                                         onChange={handleInputChange}
// // //                                         placeholder="Describe the image (for SEO)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch ms-1">
// // //                                         <input
// // //                                             className="form-check-input"
// // //                                             type="checkbox"
// // //                                             role="switch"
// // //                                             id="flexSwitchCheckDefault"
// // //                                             name="status"
// // //                                             onChange={(e) => handleInputChange(e)}
// // //                                             checked={formData.status}
// // //                                             disabled={!canPublish}
// // //                                         />
// // //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog modal-lg">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// // //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <div className="modal-body">
// // //                             {selectedPage?.child_images?.map((imageItem, index) => (
// // //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// // //                                     <div className="mb-2 col-md-6">
// // //                                         <label className="form-label">Image {index + 1}</label>
// // //                                         <input
// // //                                             type="file"
// // //                                             className="form-control"
// // //                                             accept="image/jpeg,image/png,image/webp,image/avif"
// // //                                             onChange={(e) => handleChildImageChange(index, e)}
// // //                                         />
// // //                                                                                 <input
// // //                                             type="text"
// // //                                             className="form-control mt-2"
// // //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// // //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// // //                                             placeholder="Alt text for this image"
// // //                                             maxLength={125}
// // //                                         />
// // //                                         <button
// // //                                             type="button"
// // //                                             className="btn btn-sm btn-outline-success mt-2"
// // //                                             onClick={() => handleChildAltSave(index)}
// // //                                         >
// // //                                             Save Alt Text
// // //                                         </button>
// // //                                     </div>
// // //                                     <div className="col-md-6">
// // //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// // //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// // //                                 Save Changes
// // //                             </button>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default CmsProjectPortfolio;




// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // import dynamic from "next/dynamic";
// // const GrapesEditorComponent = dynamic(() => import("../../../components/GrapesEditorComponent"), { ssr: false });

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// // const validateImage = (file) => {
// //   if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
// //     toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
// //     return false;
// //   }
// //   if (file.size > MAX_IMAGE_BYTES) {
// //     toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //     return false;
// //   }
// //   return true;
// // };

// // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // const stripHtml = (html = "") =>
// //   String(html ?? "")
// //     .replace(/<br\s*\/?>/gi, " ")
// //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// //     .replace(/<[^>]*>/g, "")
// //     .replace(/&nbsp;/g, " ")
// //     .replace(/&lt;/g, "<")
// //     .replace(/&gt;/g, ">")
// //     .replace(/&quot;/g, '"')
// //     .replace(/&#39;/g, "'")
// //     .replace(/&amp;/g, "&")
// //     .replace(/\s+/g, " ")
// //     .trim();


// // const CmsProjectPortfolio = () => {

// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish } = getCmsAccess(user);
// //     const [pagesList, setPagesList] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     // const [formData, setFormData] = useState({
// //     //     title: "",
// //     //     description: "",
// //     //     image: null,
// //     //     status: null,
// //     // });

// //     const [formData, setFormData] = useState(EMPTY_FORM);
// // const [editorKey, setEditorKey] = useState(0);
// //     const [selectedId, setSelectedId] = useState(null);
// //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// //     const slug = window?.location?.pathname.split('/').pop();

// //     const fetchContentManagerPages = useCallback(async () => {
// //         try {
// //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             setPagesList(response.data);
// //             setLoading(false);


// //         } catch (err) {
// //             toast.error(err.message || "Failed to fetch data. Please try again.");
// //             setLoading(false);
// //         }
// //     }, [authToken, slug]);

// //     useEffect(() => {
// //         fetchContentManagerPages();
// //     }, [fetchContentManagerPages]);

// //     // Handle input change for text fields and image
// //     const handleInputChange = (e) => {
// //         const { name, value, files, type, checked } = e.target;
// //         // if (name === "image" && files.length > 0) {
// //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //                 if (name === "image" && files.length > 0) {
// //             if (!validateImage(files[0])) {
// //                 e.target.value = "";
// //                 return;
// //             }
// //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //         } else if (type === "checkbox") {
// //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// //         } else {
// //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// //         }
// //     };

// //     const handleDescriptionChange = (data) => {
// //     setFormData((prev) => ({ ...prev, description: data }));
// // };

// // const isDescriptionEmpty = (html) =>
// //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// //     // Handle form submission
// //     const handleEditSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);

// //                 // Close modal and clear form data
// //                 document.getElementById('editNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleAddSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         formDataToSend.append("type", slug);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.post('/portfolio-project', formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 201) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);
// //                 // Close modal and clear form data
// //                 document.getElementById('addNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     // Set form data when edit button is clicked
// //     const handleEditClick = (item) => {
// //         const nextStatus = canPublish ? item.status : false;
// //         if (!canPublish && item.status) {
// //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// //         }
// //         // setSelectedId(item.id);
// //         // setFormData({
// //         //     title: item.title,
// //         //     description: item.description,
// //         //     image: null, // Reset image field
// //         //     status: nextStatus,
// //         // });

// //         setEditorKey((k) => k + 1);
// // setSelectedId(item.id);
// // setFormData({
// //     title: item.title ?? "",
// //     title_tag: item.title_tag || "h2",
// //         image_alt: item.image_alt ?? "",
// //     description: item.description ?? "",
// //     image: null,
// //     status: nextStatus,
// // });
// //     };


// //     const handleChildImageChange = async (index, e) => {
// //         e.preventDefault();

// //         if (e.target.files.length === 0) {
// //             return;
// //         }

// //                 if (!validateImage(e.target.files[0])) {
// //             e.target.value = "";
// //             return;
// //         }

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image', e.target.files[0]);
// //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Child image updated successfully.");
// //             } else {
// //                 toast.error("Error updating child image. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     }
// //     const handleChildAltSave = async (index) => {
// //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image_alt', alt);

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`,
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Alt text updated.");
// //             } else {
// //                 toast.error("Error updating alt text. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleManageChild = (id) => {
// //                 setSelectedId(id);
// //         setChildAlts({});
// //     }



// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// //                 {!canPublish && (
// //                     <div className="alert alert-info">
// //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// //                     </div>
// //                 )}
// //                 {pagesList?.length > 0 &&
// //                     <div className="d-flex justify-content-end mb-3">
// //                         <button
// //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// //                             type="button"
// //                             className="btn btn-primary"
// //                             data-bs-toggle="modal"
// //                             data-bs-target="#addNewpageModal"
// //                         >
// //                             Add New
// //                         </button>
// //                     </div>
// //                 }
// //                 {loading ? (
// //                     <div className="text-center">Loading...</div>
// //                 ) : (
// //                     <div className="table-responsive">
// //                         <table
// //                             id="usersTable"
// //                             className="table display table-striped table-bordered"
// //                             style={{ width: "100%" }}
// //                         >
// //                             <thead>
// //                                 <tr>
// //                                     <th>SN</th>
// //                                     <th>Title</th>
// //                                     <th>Description</th>
// //                                     <th width="80">Image</th>
// //                                     <th>Status</th>
// //                                     <th>Actions</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {pagesList && pagesList?.map((item, index) => (
// //                                     <tr key={index}>
// //                                         <td>{index + 1}</td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {item.title}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {/* {item.description} */}
// //                                                 {stripHtml(item.description)}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// //                                         </td>
// //                                         <td>
// //                                             {item.status === true ? "Active" : "Inactive"}
// //                                         </td>
// //                                         <td>
// //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// //                                                 Manage Child
// //                                             </button>
// //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// //                                                 Edit
// //                                             </button>
// //                                         </td>
// //                                     </tr>
// //                                 ))}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>

// //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleAddSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}

// //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleEditSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}
// //                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-lg">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <div className="modal-body">
// //                             {selectedPage?.child_images?.map((imageItem, index) => (
// //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// //                                     <div className="mb-2 col-md-6">
// //                                         <label className="form-label">Image {index + 1}</label>
// //                                         <input
// //                                             type="file"
// //                                             className="form-control"
// //                                             accept="image/jpeg,image/png,image/webp,image/avif"
// //                                             onChange={(e) => handleChildImageChange(index, e)}
// //                                         />
// //                                                                                 <input
// //                                             type="text"
// //                                             className="form-control mt-2"
// //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// //                                             placeholder="Alt text for this image"
// //                                             maxLength={125}
// //                                         />
// //                                         <button
// //                                             type="button"
// //                                             className="btn btn-sm btn-outline-success mt-2"
// //                                             onClick={() => handleChildAltSave(index)}
// //                                         >
// //                                             Save Alt Text
// //                                         </button>
// //                                     </div>
// //                                     <div className="col-md-6">
// //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// //                                 Save Changes
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>

// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsProjectPortfolio;




// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// // import dynamic from "next/dynamic";
// // const CKEditorComponent = dynamic(() => import("../../../components/CKEditorComponent"), { ssr: false });

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// // const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// // const validateImage = (file) => {
// //   if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
// //     toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
// //     return false;
// //   }
// //   if (file.size > MAX_IMAGE_BYTES) {
// //     toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //     return false;
// //   }
// //   return true;
// // };

// // // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// // const stripHtml = (html = "") =>
// //   String(html ?? "")
// //     .replace(/<br\s*\/?>/gi, " ")
// //     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
// //     .replace(/<[^>]*>/g, "")
// //     .replace(/&nbsp;/g, " ")
// //     .replace(/&lt;/g, "<")
// //     .replace(/&gt;/g, ">")
// //     .replace(/&quot;/g, '"')
// //     .replace(/&#39;/g, "'")
// //     .replace(/&amp;/g, "&")
// //     .replace(/\s+/g, " ")
// //     .trim();


// // const CmsProjectPortfolio = () => {

// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish } = getCmsAccess(user);
// //     const [pagesList, setPagesList] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     // const [formData, setFormData] = useState({
// //     //     title: "",
// //     //     description: "",
// //     //     image: null,
// //     //     status: null,
// //     // });

// //     const [formData, setFormData] = useState(EMPTY_FORM);
// // const [editorKey, setEditorKey] = useState(0);
// //     const [selectedId, setSelectedId] = useState(null);
// //         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
// //     const selectedPage = pagesList?.find(page => page.id === selectedId);
// //     const slug = window?.location?.pathname.split('/').pop();

// //     const fetchContentManagerPages = useCallback(async () => {
// //         try {
// //             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             setPagesList(response.data);
// //             setLoading(false);


// //         } catch (err) {
// //             toast.error(err.message || "Failed to fetch data. Please try again.");
// //             setLoading(false);
// //         }
// //     }, [authToken, slug]);

// //     useEffect(() => {
// //         fetchContentManagerPages();
// //     }, [fetchContentManagerPages]);

// //     // Handle input change for text fields and image
// //     const handleInputChange = (e) => {
// //         const { name, value, files, type, checked } = e.target;
// //         // if (name === "image" && files.length > 0) {
// //         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //                 if (name === "image" && files.length > 0) {
// //             if (!validateImage(files[0])) {
// //                 e.target.value = "";
// //                 return;
// //             }
// //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //         } else if (type === "checkbox") {
// //             setFormData((prevData) => ({ ...prevData, [name]: checked }));
// //         } else {
// //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// //         }
// //     };

// //     const handleDescriptionChange = (data) => {
// //     setFormData((prev) => ({ ...prev, description: data }));
// // };

// // const isDescriptionEmpty = (html) =>
// //     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

// //     // Handle form submission
// //     const handleEditSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);

// //                 // Close modal and clear form data
// //                 document.getElementById('editNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleAddSubmit = async (e) => {
// //         e.preventDefault();

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("title_tag", formData.title_tag || "h2");
// //                 formDataToSend.append("image_alt", formData.image_alt || "");
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("status", formData.status);
// //         formDataToSend.append("type", slug);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status) {
// //                 toast.info(getPublishWorkflowMessage("This portfolio project"));
// //             }
// //             // Send POST request to save form data
// //             const response = await api.post('/portfolio-project', formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 201) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 // setFormData({
// //                 //     title: "",
// //                 //     description: "",
// //                 //     image: null,
// //                 //     status: null,
// //                 // });

// //                 setFormData(EMPTY_FORM);
// // setEditorKey((k) => k + 1);
// //                 // Close modal and clear form data
// //                 document.getElementById('addNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     // Set form data when edit button is clicked
// //     const handleEditClick = (item) => {
// //         const nextStatus = canPublish ? item.status : false;
// //         if (!canPublish && item.status) {
// //             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
// //         }
// //         // setSelectedId(item.id);
// //         // setFormData({
// //         //     title: item.title,
// //         //     description: item.description,
// //         //     image: null, // Reset image field
// //         //     status: nextStatus,
// //         // });

// //         setEditorKey((k) => k + 1);
// // setSelectedId(item.id);
// // setFormData({
// //     title: item.title ?? "",
// //     title_tag: item.title_tag || "h2",
// //         image_alt: item.image_alt ?? "",
// //     description: item.description ?? "",
// //     image: null,
// //     status: nextStatus,
// // });
// //     };


// //     const handleChildImageChange = async (index, e) => {
// //         e.preventDefault();

// //         if (e.target.files.length === 0) {
// //             return;
// //         }

// //                 if (!validateImage(e.target.files[0])) {
// //             e.target.value = "";
// //             return;
// //         }

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image', e.target.files[0]);
// //                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Child image updated successfully.");
// //             } else {
// //                 toast.error("Error updating child image. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     }
// //     const handleChildAltSave = async (index) => {
// //         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

// //         const childDataToSend = new FormData();
// //         childDataToSend.append('childImageIndex', index);
// //         childDataToSend.append('image_alt', alt);

// //         try {
// //             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`,
// //                 },
// //             });

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Alt text updated.");
// //             } else {
// //                 toast.error("Error updating alt text. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleManageChild = (id) => {
// //                 setSelectedId(id);
// //         setChildAlts({});
// //     }



// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
// //                 {!canPublish && (
// //                     <div className="alert alert-info">
// //                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
// //                     </div>
// //                 )}
// //                 {pagesList?.length > 0 &&
// //                     <div className="d-flex justify-content-end mb-3">
// //                         <button
// //                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
// //                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
// //                             type="button"
// //                             className="btn btn-primary"
// //                             data-bs-toggle="modal"
// //                             data-bs-target="#addNewpageModal"
// //                         >
// //                             Add New
// //                         </button>
// //                     </div>
// //                 }
// //                 {loading ? (
// //                     <div className="text-center">Loading...</div>
// //                 ) : (
// //                     <div className="table-responsive">
// //                         <table
// //                             id="usersTable"
// //                             className="table display table-striped table-bordered"
// //                             style={{ width: "100%" }}
// //                         >
// //                             <thead>
// //                                 <tr>
// //                                     <th>SN</th>
// //                                     <th>Title</th>
// //                                     <th>Description</th>
// //                                     <th width="80">Image</th>
// //                                     <th>Status</th>
// //                                     <th>Actions</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {pagesList && pagesList?.map((item, index) => (
// //                                     <tr key={index}>
// //                                         <td>{index + 1}</td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {item.title}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
// //                                                 {/* {item.description} */}
// //                                                 {stripHtml(item.description)}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
// //                                         </td>
// //                                         <td>
// //                                             {item.status === true ? "Active" : "Inactive"}
// //                                         </td>
// //                                         <td>
// //                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
// //                                                 Manage Child
// //                                             </button>
// //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// //                                                 Edit
// //                                             </button>
// //                                         </td>
// //                                     </tr>
// //                                 ))}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>

// //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
// //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleAddSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}

// //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 {/* <div className="modal-dialog"> */}
// //                 <div className="modal-dialog modal-xl">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleEditSubmit}>
// //                             <div className="modal-body row">

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 <div className="mb-3 col-md-3">
// //     <label className="form-label">Heading Tag</label>
// //     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
// //         {HEADING_TAGS.map((tag) => (
// //             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>
// // <div className="mb-3 col-md-9">
// //     <label className="form-label">Title</label>
// //     <input type="text" className="form-control" name="title" placeholder="Title"
// //         value={formData.title} onChange={handleInputChange} required />
// // </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     {/* <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="description"
// //                                         placeholder="Description"
// //                                         value={formData.description}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     /> */}
// //                                     <CKEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div> */}

// //                                                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="image_alt"
// //                                         value={formData.image_alt || ""}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Describe the image (for SEO)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>

// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch ms-1">
// //                                         <input
// //                                             className="form-check-input"
// //                                             type="checkbox"
// //                                             role="switch"
// //                                             id="flexSwitchCheckDefault"
// //                                             name="status"
// //                                             onChange={(e) => handleInputChange(e)}
// //                                             checked={formData.status}
// //                                             disabled={!canPublish}
// //                                         />
// //                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-lg">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
// //                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <div className="modal-body">
// //                             {selectedPage?.child_images?.map((imageItem, index) => (
// //                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
// //                                     <div className="mb-2 col-md-6">
// //                                         <label className="form-label">Image {index + 1}</label>
// //                                         <input
// //                                             type="file"
// //                                             className="form-control"
// //                                             accept="image/jpeg,image/png,image/webp,image/avif"
// //                                             onChange={(e) => handleChildImageChange(index, e)}
// //                                         />
// //                                                                                 <input
// //                                             type="text"
// //                                             className="form-control mt-2"
// //                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
// //                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
// //                                             placeholder="Alt text for this image"
// //                                             maxLength={125}
// //                                         />
// //                                         <button
// //                                             type="button"
// //                                             className="btn btn-sm btn-outline-success mt-2"
// //                                             onClick={() => handleChildAltSave(index)}
// //                                         >
// //                                             Save Alt Text
// //                                         </button>
// //                                     </div>
// //                                     <div className="col-md-6">
// //                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
// //                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
// //                                 Save Changes
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>

// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsProjectPortfolio;




// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import ManageSeoButton from "@/app/components/ManageSeoButton";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
// import dynamic from "next/dynamic";
// const GrapesEditorComponent = dynamic(() => import("../../../components/GrapesEditorComponent"), { ssr: false });

// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

// const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// const validateImage = (file) => {
//   if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
//     toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
//     return false;
//   }
//   if (file.size > MAX_IMAGE_BYTES) {
//     toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//     return false;
//   }
//   return true;
// };

// // Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
// const stripHtml = (html = "") =>
//   String(html ?? "")
//     .replace(/<br\s*\/?>/gi, " ")
//     .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
//     .replace(/<[^>]*>/g, "")
//     .replace(/&nbsp;/g, " ")
//     .replace(/&lt;/g, "<")
//     .replace(/&gt;/g, ">")
//     .replace(/&quot;/g, '"')
//     .replace(/&#39;/g, "'")
//     .replace(/&amp;/g, "&")
//     .replace(/\s+/g, " ")
//     .trim();


// const CmsProjectPortfolio = () => {

//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish } = getCmsAccess(user);
//     const [pagesList, setPagesList] = useState([]);
//     const [loading, setLoading] = useState(false);
//     // const [formData, setFormData] = useState({
//     //     title: "",
//     //     description: "",
//     //     image: null,
//     //     status: null,
//     // });

//     const [formData, setFormData] = useState(EMPTY_FORM);
// const [editorKey, setEditorKey] = useState(0);
//     const [selectedId, setSelectedId] = useState(null);
//         const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
//     const selectedPage = pagesList?.find(page => page.id === selectedId);
//     const slug = window?.location?.pathname.split('/').pop();

//     const fetchContentManagerPages = useCallback(async () => {
//         try {
//             const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             setPagesList(response.data);
//             setLoading(false);


//         } catch (err) {
//             toast.error(err.message || "Failed to fetch data. Please try again.");
//             setLoading(false);
//         }
//     }, [authToken, slug]);

//     useEffect(() => {
//         fetchContentManagerPages();
//     }, [fetchContentManagerPages]);

//     // Handle input change for text fields and image
//     const handleInputChange = (e) => {
//         const { name, value, files, type, checked } = e.target;
//         // if (name === "image" && files.length > 0) {
//         //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
//                 if (name === "image" && files.length > 0) {
//             if (!validateImage(files[0])) {
//                 e.target.value = "";
//                 return;
//             }
//             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
//         } else if (type === "checkbox") {
//             setFormData((prevData) => ({ ...prevData, [name]: checked }));
//         } else {
//             setFormData((prevData) => ({ ...prevData, [name]: value }));
//         }
//     };

//     const handleDescriptionChange = (data) => {
//     setFormData((prev) => ({ ...prev, description: data }));
// };

// const isDescriptionEmpty = (html) =>
//     !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

//     // Handle form submission
//     const handleEditSubmit = async (e) => {
//         e.preventDefault();

//         const formDataToSend = new FormData();
//         formDataToSend.append("title", formData.title);
//         formDataToSend.append("title_tag", formData.title_tag || "h2");
//                 formDataToSend.append("image_alt", formData.image_alt || "");
//         formDataToSend.append("description", formData.description);
//         formDataToSend.append("status", formData.status);
//         if (formData.image) {
//             formDataToSend.append("image", formData.image);
//         }

//         try {
//             if (!canPublish && formData.status) {
//                 toast.info(getPublishWorkflowMessage("This portfolio project"));
//             }
//             // Send POST request to save form data
//             const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Handle success response
//             if (response.status === 200) {
//                 fetchContentManagerPages();
//                 toast.success("Form submitted successfully.");
//                 // setFormData({
//                 //     title: "",
//                 //     description: "",
//                 //     image: null,
//                 //     status: null,
//                 // });

//                 setFormData(EMPTY_FORM);
// setEditorKey((k) => k + 1);

//                 // Close modal and clear form data
//                 document.getElementById('editNewpageModalClose').click();

//             } else {
//                 toast.error("Error submitting form. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.message ?? "Error submitting form. Please try again.");
//             console.error("Error:", error);
//         }
//     };

//     const handleAddSubmit = async (e) => {
//         e.preventDefault();

//         const formDataToSend = new FormData();
//         formDataToSend.append("title", formData.title);
//         formDataToSend.append("title_tag", formData.title_tag || "h2");
//                 formDataToSend.append("image_alt", formData.image_alt || "");
//         formDataToSend.append("description", formData.description);
//         formDataToSend.append("status", formData.status);
//         formDataToSend.append("type", slug);
//         if (formData.image) {
//             formDataToSend.append("image", formData.image);
//         }

//         try {
//             if (!canPublish && formData.status) {
//                 toast.info(getPublishWorkflowMessage("This portfolio project"));
//             }
//             // Send POST request to save form data
//             const response = await api.post('/portfolio-project', formDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Handle success response
//             if (response.status === 201) {
//                 fetchContentManagerPages();
//                 toast.success("Form submitted successfully.");
//                 // setFormData({
//                 //     title: "",
//                 //     description: "",
//                 //     image: null,
//                 //     status: null,
//                 // });

//                 setFormData(EMPTY_FORM);
// setEditorKey((k) => k + 1);
//                 // Close modal and clear form data
//                 document.getElementById('addNewpageModalClose').click();

//             } else {
//                 toast.error("Error submitting form. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.message ?? "Error submitting form. Please try again.");
//             console.error("Error:", error);
//         }
//     };

//     // Set form data when edit button is clicked
//     const handleEditClick = (item) => {
//         const nextStatus = canPublish ? item.status : false;
//         if (!canPublish && item.status) {
//             toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
//         }
//         // setSelectedId(item.id);
//         // setFormData({
//         //     title: item.title,
//         //     description: item.description,
//         //     image: null, // Reset image field
//         //     status: nextStatus,
//         // });

//         setEditorKey((k) => k + 1);
// setSelectedId(item.id);
// setFormData({
//     title: item.title ?? "",
//     title_tag: item.title_tag || "h2",
//         image_alt: item.image_alt ?? "",
//     description: item.description ?? "",
//     image: null,
//     status: nextStatus,
// });
//     };


//     const handleChildImageChange = async (index, e) => {
//         e.preventDefault();

//         if (e.target.files.length === 0) {
//             return;
//         }

//                 if (!validateImage(e.target.files[0])) {
//             e.target.value = "";
//             return;
//         }

//         const childDataToSend = new FormData();
//         childDataToSend.append('childImageIndex', index);
//         childDataToSend.append('image', e.target.files[0]);
//                 childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

//         try {
//             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             if (response.status === 200) {
//                 fetchContentManagerPages();
//                 toast.success("Child image updated successfully.");
//             } else {
//                 toast.error("Error updating child image. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
//             console.error("Error:", error);
//         }
//     }
//     const handleChildAltSave = async (index) => {
//         const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

//         const childDataToSend = new FormData();
//         childDataToSend.append('childImageIndex', index);
//         childDataToSend.append('image_alt', alt);

//         try {
//             const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`,
//                 },
//             });

//             if (response.status === 200) {
//                 fetchContentManagerPages();
//                 toast.success("Alt text updated.");
//             } else {
//                 toast.error("Error updating alt text. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
//             console.error("Error:", error);
//         }
//     };

//     const handleManageChild = (id) => {
//                 setSelectedId(id);
//         setChildAlts({});
//     }



//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
//                 <div className="d-flex justify-content-end mb-3"><ManageSeoButton route={({residential_projects:"/residential-project",luxury_projects:"/luxury-projects"})[slug] || ""} /></div>
//                 {!canPublish && (
//                     <div className="alert alert-info">
//                         Editors can prepare portfolio entries here. An admin must activate them for the live site.
//                     </div>
//                 )}
//                 {pagesList?.length > 0 &&
//                     <div className="d-flex justify-content-end mb-3">
//                         <button
//                             // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
//                             onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
//                             type="button"
//                             className="btn btn-primary"
//                             data-bs-toggle="modal"
//                             data-bs-target="#addNewpageModal"
//                         >
//                             Add New
//                         </button>
//                     </div>
//                 }
//                 {loading ? (
//                     <div className="text-center">Loading...</div>
//                 ) : (
//                     <div className="table-responsive">
//                         <table
//                             id="usersTable"
//                             className="table display table-striped table-bordered"
//                             style={{ width: "100%" }}
//                         >
//                             <thead>
//                                 <tr>
//                                     <th>SN</th>
//                                     <th>Title</th>
//                                     <th>Description</th>
//                                     <th width="80">Image</th>
//                                     <th>Status</th>
//                                     <th>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {pagesList && pagesList?.map((item, index) => (
//                                     <tr key={index}>
//                                         <td>{index + 1}</td>
//                                         <td>
//                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
//                                                 {item.title}
//                                             </span>
//                                         </td>
//                                         <td>
//                                             <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
//                                                 {/* {item.description} */}
//                                                 {stripHtml(item.description)}
//                                             </span>
//                                         </td>
//                                         <td>
//                                             <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
//                                         </td>
//                                         <td>
//                                             {item.status === true ? "Active" : "Inactive"}
//                                         </td>
//                                         <td>
//                                             <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
//                                                 Manage Child
//                                             </button>
//                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
//                                                 Edit
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>

//             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//                 {/* <div className="modal-dialog"> */}
//                 <div className="modal-dialog modal-xl">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
//                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleAddSubmit}>
//                             <div className="modal-body row">

//                                 {/* <div className="mb-3 col-md-12">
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
//                                 </div> */}

//                                 <div className="mb-3 col-md-3">
//     <label className="form-label">Heading Tag</label>
//     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
//         {HEADING_TAGS.map((tag) => (
//             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
//         ))}
//     </select>
// </div>
// <div className="mb-3 col-md-9">
//     <label className="form-label">Title</label>
//     <input type="text" className="form-control" name="title" placeholder="Title"
//         value={formData.title} onChange={handleInputChange} required />
// </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Description</label>
//                                     {/* <input
//                                         type="text"
//                                         className="form-control"
//                                         name="description"
//                                         placeholder="Description"
//                                         value={formData.description}
//                                         onChange={handleInputChange}
//                                         required
//                                     /> */}

//                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
//                                 </div>

//                                 {/* <div className="mb-3 col-md-12">
//                                     <label className="form-label">Image</label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/*"
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div> */}

//                                                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/jpeg,image/png,image/webp,image/avif"
//                                         onChange={handleInputChange}
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Image Alt Text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="image_alt"
//                                         value={formData.image_alt || ""}
//                                         onChange={handleInputChange}
//                                         placeholder="Describe the image (for SEO)"
//                                         maxLength={125}
//                                     />
//                                 </div>

//                                 <div className="mb-3 col-md-12">
//                                     <div className="form-check form-switch ms-1">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             role="switch"
//                                             id="flexSwitchCheckDefault"
//                                             name="status"
//                                             onChange={(e) => handleInputChange(e)}
//                                             checked={formData.status}
//                                             disabled={!canPublish}
//                                         />
//                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
//                                     </div>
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
//                 {/* <div className="modal-dialog"> */}
//                 <div className="modal-dialog modal-xl">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
//                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleEditSubmit}>
//                             <div className="modal-body row">

//                                 {/* <div className="mb-3 col-md-12">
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
//                                 </div> */}

//                                 <div className="mb-3 col-md-3">
//     <label className="form-label">Heading Tag</label>
//     <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
//         {HEADING_TAGS.map((tag) => (
//             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
//         ))}
//     </select>
// </div>
// <div className="mb-3 col-md-9">
//     <label className="form-label">Title</label>
//     <input type="text" className="form-control" name="title" placeholder="Title"
//         value={formData.title} onChange={handleInputChange} required />
// </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Description</label>
//                                     {/* <input
//                                         type="text"
//                                         className="form-control"
//                                         name="description"
//                                         placeholder="Description"
//                                         value={formData.description}
//                                         onChange={handleInputChange}
//                                         required
//                                     /> */}
//                                     <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
//                                 </div>

//                                 {/* <div className="mb-3 col-md-12">
//                                     <label className="form-label">Image</label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/*"
//                                         onChange={handleInputChange}
//                                     />
//                                 </div> */}

//                                                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/jpeg,image/png,image/webp,image/avif"
//                                         onChange={handleInputChange}
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Image Alt Text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="image_alt"
//                                         value={formData.image_alt || ""}
//                                         onChange={handleInputChange}
//                                         placeholder="Describe the image (for SEO)"
//                                         maxLength={125}
//                                     />
//                                 </div>

//                                 <div className="mb-3 col-md-12">
//                                     <div className="form-check form-switch ms-1">
//                                         <input
//                                             className="form-check-input"
//                                             type="checkbox"
//                                             role="switch"
//                                             id="flexSwitchCheckDefault"
//                                             name="status"
//                                             onChange={(e) => handleInputChange(e)}
//                                             checked={formData.status}
//                                             disabled={!canPublish}
//                                         />
//                                         <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
//                                     </div>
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

//             <div className="modal fade" id="manageChildModal" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
//                             <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <div className="modal-body">
//                             {selectedPage?.child_images?.map((imageItem, index) => (
//                                 <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
//                                     <div className="mb-2 col-md-6">
//                                         <label className="form-label">Image {index + 1}</label>
//                                         <input
//                                             type="file"
//                                             className="form-control"
//                                             accept="image/jpeg,image/png,image/webp,image/avif"
//                                             onChange={(e) => handleChildImageChange(index, e)}
//                                         />
//                                                                                 <input
//                                             type="text"
//                                             className="form-control mt-2"
//                                             value={childAlts[index] ?? imageItem?.image_alt ?? ""}
//                                             onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
//                                             placeholder="Alt text for this image"
//                                             maxLength={125}
//                                         />
//                                         <button
//                                             type="button"
//                                             className="btn btn-sm btn-outline-success mt-2"
//                                             onClick={() => handleChildAltSave(index)}
//                                         >
//                                             Save Alt Text
//                                         </button>
//                                     </div>
//                                     <div className="col-md-6">
//                                         {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                         <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
//                             <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
//                                 Save Changes
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </AuthMainLayout>
//     );
// };

// export default CmsProjectPortfolio;




"use client";
import { SITE_URL } from "@/utils/seoHelpers";
import PinterestPinButton from "@/app/components/PinterestPinButton";
import { GalleryPageEditor, ChildContentEditor } from "../../../components/GalleryContent";
import React, { useState, useEffect, useCallback } from "react";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
import dynamic from "next/dynamic";
const GrapesEditorComponent = dynamic(() => import("../../../components/GrapesEditorComponent"), { ssr: false });
const pinText = (v) => (v || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const EMPTY_FORM = { title: "", title_tag: "h2", description: "", image: null, image_alt: "", status: null };

const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
const validateImage = (file) => {
  if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
    toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
    return false;
  }
  if (file.size > MAX_IMAGE_BYTES) {
    toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
    return false;
  }
  return true;
};

// Table preview: CKEditor saves HTML, so show it as plain text in the truncated cell
const stripHtml = (html = "") =>
  String(html ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();


const CmsProjectPortfolio = () => {

    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish } = getCmsAccess(user);
    const [pagesList, setPagesList] = useState([]);
    const [loading, setLoading] = useState(false);
    // const [formData, setFormData] = useState({
    //     title: "",
    //     description: "",
    //     image: null,
    //     status: null,
    // });

    const [formData, setFormData] = useState(EMPTY_FORM);
const [editorKey, setEditorKey] = useState(0);
    const [selectedId, setSelectedId] = useState(null);
        const [childAlts, setChildAlts] = useState({}); // { index: alt text draft }
    const selectedPage = pagesList?.find(page => page.id === selectedId);
    const slug = window?.location?.pathname.split('/').pop();

    const fetchContentManagerPages = useCallback(async () => {
        try {
            const response = await api.get(`/portfolio-project/${slug}/page/1/limit/1000`, {
                headers: {
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            setPagesList(response.data);
            setLoading(false);


        } catch (err) {
            toast.error(err.message || "Failed to fetch data. Please try again.");
            setLoading(false);
        }
    }, [authToken, slug]);

    useEffect(() => {
        fetchContentManagerPages();
    }, [fetchContentManagerPages]);

    // Handle input change for text fields and image
    const handleInputChange = (e) => {
        const { name, value, files, type, checked } = e.target;
        // if (name === "image" && files.length > 0) {
        //     setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
                if (name === "image" && files.length > 0) {
            if (!validateImage(files[0])) {
                e.target.value = "";
                return;
            }
            setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
        } else if (type === "checkbox") {
            setFormData((prevData) => ({ ...prevData, [name]: checked }));
        } else {
            setFormData((prevData) => ({ ...prevData, [name]: value }));
        }
    };

    const handleDescriptionChange = (data) => {
    setFormData((prev) => ({ ...prev, description: data }));
};

const isDescriptionEmpty = (html) =>
    !html || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

    // Handle form submission
    const handleEditSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        formDataToSend.append("title", formData.title);
        formDataToSend.append("title_tag", formData.title_tag || "h2");
                formDataToSend.append("image_alt", formData.image_alt || "");
        formDataToSend.append("description", formData.description);
        formDataToSend.append("status", formData.status);
        if (formData.image) {
            formDataToSend.append("image", formData.image);
        }

        try {
            if (!canPublish && formData.status) {
                toast.info(getPublishWorkflowMessage("This portfolio project"));
            }
            // Send POST request to save form data
            const response = await api.patch(`/portfolio-project/${selectedId}`, formDataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            // Handle success response
            if (response.status === 200) {
                fetchContentManagerPages();
                toast.success("Form submitted successfully.");
                // setFormData({
                //     title: "",
                //     description: "",
                //     image: null,
                //     status: null,
                // });

                setFormData(EMPTY_FORM);
setEditorKey((k) => k + 1);

                // Close modal and clear form data
                document.getElementById('editNewpageModalClose').click();

            } else {
                toast.error("Error submitting form. Please try again.");
            }
        } catch (error) {
            toast.error(error.message ?? "Error submitting form. Please try again.");
            console.error("Error:", error);
        }
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        formDataToSend.append("title", formData.title);
        formDataToSend.append("title_tag", formData.title_tag || "h2");
                formDataToSend.append("image_alt", formData.image_alt || "");
        formDataToSend.append("description", formData.description);
        formDataToSend.append("status", formData.status);
        formDataToSend.append("type", slug);
        if (formData.image) {
            formDataToSend.append("image", formData.image);
        }

        try {
            if (!canPublish && formData.status) {
                toast.info(getPublishWorkflowMessage("This portfolio project"));
            }
            // Send POST request to save form data
            const response = await api.post('/portfolio-project', formDataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            // Handle success response
            if (response.status === 201) {
                fetchContentManagerPages();
                toast.success("Form submitted successfully.");
                // setFormData({
                //     title: "",
                //     description: "",
                //     image: null,
                //     status: null,
                // });

                setFormData(EMPTY_FORM);
setEditorKey((k) => k + 1);
                // Close modal and clear form data
                document.getElementById('addNewpageModalClose').click();

            } else {
                toast.error("Error submitting form. Please try again.");
            }
        } catch (error) {
            toast.error(error.message ?? "Error submitting form. Please try again.");
            console.error("Error:", error);
        }
    };

    // Set form data when edit button is clicked
    const handleEditClick = (item) => {
        const nextStatus = canPublish ? item.status : false;
        if (!canPublish && item.status) {
            toast.info("Editing an active portfolio project will save it as inactive until an admin republishes it.");
        }
        // setSelectedId(item.id);
        // setFormData({
        //     title: item.title,
        //     description: item.description,
        //     image: null, // Reset image field
        //     status: nextStatus,
        // });

        setEditorKey((k) => k + 1);
setSelectedId(item.id);
setFormData({
    title: item.title ?? "",
    title_tag: item.title_tag || "h2",
        image_alt: item.image_alt ?? "",
    description: item.description ?? "",
    image: null,
    status: nextStatus,
});
    };


    const handleChildImageChange = async (index, e) => {
        e.preventDefault();

        if (e.target.files.length === 0) {
            return;
        }

                if (!validateImage(e.target.files[0])) {
            e.target.value = "";
            return;
        }

        const childDataToSend = new FormData();
        childDataToSend.append('childImageIndex', index);
        childDataToSend.append('image', e.target.files[0]);
                childDataToSend.append('image_alt', childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "");

        try {
            const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${authToken}`, // Send auth token
                },
            });

            if (response.status === 200) {
                fetchContentManagerPages();
                toast.success("Child image updated successfully.");
            } else {
                toast.error("Error updating child image. Please try again.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message ?? "Error updating child image. Please try again.");
            console.error("Error:", error);
        }
    }
    const handleChildAltSave = async (index) => {
        const alt = (childAlts[index] ?? selectedPage?.child_images?.[index]?.image_alt ?? "").trim();

        const childDataToSend = new FormData();
        childDataToSend.append('childImageIndex', index);
        childDataToSend.append('image_alt', alt);

        try {
            const response = await api.patch(`/portfolio-project/update-child-image/${selectedId}`, childDataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${authToken}`,
                },
            });

            if (response.status === 200) {
                fetchContentManagerPages();
                toast.success("Alt text updated.");
            } else {
                toast.error("Error updating alt text. Please try again.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message ?? "Error updating alt text. Please try again.");
            console.error("Error:", error);
        }
    };

    const handleManageChild = (id) => {
                setSelectedId(id);
        setChildAlts({});
    }



    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">Portfolio Project - {slug === "residential_projects" ? "Residential Projects" : "Luxury Projects"}</h1>
                <div className="d-flex justify-content-end mb-3"><ManageSeoButton route={({residential_projects:"/residential-project",luxury_projects:"/luxury-projects"})[slug] || ""} /></div>
                {!canPublish && (
                    <div className="alert alert-info">
                        Editors can prepare portfolio entries here. An admin must activate them for the live site.
                    </div>
                )}
<GalleryPageEditor pageKey={`gallery_page_${slug}`} authToken={authToken} />
                                {pagesList?.length > 0 &&
                    <div className="d-flex justify-content-end mb-3">
                        <button
                            // onClick={() => setFormData({ title: "", description: "", image: null, status: canPublish })} // Clear form data
                            onClick={() => { setFormData({ ...EMPTY_FORM, status: canPublish }); setEditorKey((k) => k + 1); }}
                            type="button"
                            className="btn btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#addNewpageModal"
                        >
                            Add New
                        </button>
                    </div>
                }
                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : (
                    <div className="table-responsive">
                        <table
                            id="usersTable"
                            className="table display table-striped table-bordered"
                            style={{ width: "100%" }}
                        >
                            <thead>
                                <tr>
                                    <th>SN</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th width="80">Image</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagesList && pagesList?.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
                                                {item.title}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="d-inline-block text-truncate" style={{ width: "250px" }}>
                                                {/* {item.description} */}
                                                {stripHtml(item.description)}
                                            </span>
                                        </td>
                                        <td>
                                            <img src={item?.image} alt={item.image_alt || item.title} height="80" decoding="async"  loading="lazy" />
                                        </td>
                                        <td>
                                            {item.status === true ? "Active" : "Inactive"}
                                        </td>
                                        <td>
                                            <button onClick={() => handleManageChild(item.id)} type="button" className="btn btn-info me-1" data-bs-toggle="modal" data-bs-target="#manageChildModal">
                                                Manage Child
                                            </button>
<PinterestPinButton
    authToken={authToken}
    imageUrl={item?.image}
    title={item?.title || "High Creation Project"}
    description={pinText(item?.description || item?.image_alt)}
    altText={item?.image_alt || item?.title || ""}
    link={`${SITE_URL}/${slug === "luxury_projects" ? "luxury-projects" : "residential-projects"}/project-gallery?id=${item.id}`}
    className="btn btn-sm btn-outline-danger me-1"
/>
                                            <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                {/* <div className="modal-dialog"> */}
                <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
                            <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleAddSubmit}>
                            <div className="modal-body row">

                                {/* <div className="mb-3 col-md-12">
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
                                </div> */}

                                <div className="mb-3 col-md-3">
    <label className="form-label">Heading Tag</label>
    <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
        {HEADING_TAGS.map((tag) => (
            <option key={tag} value={tag}>{tag.toUpperCase()}</option>
        ))}
    </select>
</div>
<div className="mb-3 col-md-9">
    <label className="form-label">Title</label>
    <input type="text" className="form-control" name="title" placeholder="Title"
        value={formData.title} onChange={handleInputChange} required />
</div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Description</label>
                                    {/* <input
                                        type="text"
                                        className="form-control"
                                        name="description"
                                        placeholder="Description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        required
                                    /> */}

                                    <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
                                </div>

                                {/* <div className="mb-3 col-md-12">
                                    <label className="form-label">Image</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div> */}

                                                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="image"
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Image Alt Text</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="image_alt"
                                        value={formData.image_alt || ""}
                                        onChange={handleInputChange}
                                        placeholder="Describe the image (for SEO)"
                                        maxLength={125}
                                    />
                                </div>

                                <div className="mb-3 col-md-12">
                                    <div className="form-check form-switch ms-1">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id="flexSwitchCheckDefault"
                                            name="status"
                                            onChange={(e) => handleInputChange(e)}
                                            checked={formData.status}
                                            disabled={!canPublish}
                                        />
                                        <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
                                    </div>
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
                {/* <div className="modal-dialog"> */}
                <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
                            <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleEditSubmit}>
                            <div className="modal-body row">

                                {/* <div className="mb-3 col-md-12">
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
                                </div> */}

                                <div className="mb-3 col-md-3">
    <label className="form-label">Heading Tag</label>
    <select className="form-select" name="title_tag" value={formData.title_tag} onChange={handleInputChange}>
        {HEADING_TAGS.map((tag) => (
            <option key={tag} value={tag}>{tag.toUpperCase()}</option>
        ))}
    </select>
</div>
<div className="mb-3 col-md-9">
    <label className="form-label">Title</label>
    <input type="text" className="form-control" name="title" placeholder="Title"
        value={formData.title} onChange={handleInputChange} required />
</div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Description</label>
                                    {/* <input
                                        type="text"
                                        className="form-control"
                                        name="description"
                                        placeholder="Description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        required
                                    /> */}
                                    <GrapesEditorComponent key={editorKey} pageData={formData.description} setPageData={handleDescriptionChange} />
                                </div>

                                {/* <div className="mb-3 col-md-12">
                                    <label className="form-label">Image</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleInputChange}
                                    />
                                </div> */}

                                                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Image <small className="text-muted">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small></label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="image"
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Image Alt Text</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="image_alt"
                                        value={formData.image_alt || ""}
                                        onChange={handleInputChange}
                                        placeholder="Describe the image (for SEO)"
                                        maxLength={125}
                                    />
                                </div>

                                <div className="mb-3 col-md-12">
                                    <div className="form-check form-switch ms-1">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id="flexSwitchCheckDefault"
                                            name="status"
                                            onChange={(e) => handleInputChange(e)}
                                            checked={formData.status}
                                            disabled={!canPublish}
                                        />
                                        <p className="text-xs text-nowrap mb-0">Status {formData.status ? "Active" : "Inactive"}</p>
                                    </div>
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

            <div className="modal fade" id="manageChildModal" data-bs-focus="false" tabIndex="-1" aria-labelledby="manageChildModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="manageChildModalLabel">Manage Child Images</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            {selectedId && pagesList?.some((page) => page.id === selectedId) && (
                                <div className="col-12">
                                    <ChildContentEditor
                                        key={selectedId}
                                        recordId={selectedId}
                                        initial={selectedPage?.child_html}
                                        endpoint="/portfolio-project"
                                        authToken={authToken}
                                        onSaved={fetchContentManagerPages}
                                    />
                                </div>
                            )}
                            {selectedPage?.child_images?.map((imageItem, index) => (
                                <div className={`row border-bottom ${index !== 0 ? 'py-2' : ''}`} key={index}>
                                    <div className="mb-2 col-md-6">
                                        <label className="form-label">Image {index + 1}</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            accept="image/jpeg,image/png,image/webp,image/avif"
                                            onChange={(e) => handleChildImageChange(index, e)}
                                        />
                                                                                <input
                                            type="text"
                                            className="form-control mt-2"
                                            value={childAlts[index] ?? imageItem?.image_alt ?? ""}
                                            onChange={(e) => setChildAlts((prev) => ({ ...prev, [index]: e.target.value }))}
                                            placeholder="Alt text for this image"
                                            maxLength={125}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-success mt-2"
                                            onClick={() => handleChildAltSave(index)}
                                        >
                                            Save Alt Text
                                        </button>
                                    </div>
                                    <div className="col-md-6">
                                        {imageItem && <img src={imageItem.image} alt={`imageItem.image_alt || Image ${index + 1}`} style={{ height: '100px', marginTop: '10px' }} decoding="async"  loading="lazy" />}
{imageItem?.image && !imageItem.image.endsWith("default.png") && (
    <div className="mt-2">
        <PinterestPinButton
            authToken={authToken}
            imageUrl={imageItem.image}
            title={`${selectedPage?.title || "High Creation Project"} - Image ${index + 1}`}
            description={childAlts[index] ?? imageItem.image_alt ?? pinText(selectedPage?.description)}
            altText={childAlts[index] ?? imageItem.image_alt ?? ""}
            link={`${SITE_URL}/${slug === "luxury_projects" ? "luxury-projects" : "residential-projects"}/project-gallery?id=${selectedPage?.id}`}
        />
    </div>
)}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="m-auto mt-2 col-12 d-flex justify-content-center mb-4">
                            <button className="px-5 read_morebtn" type="button" data-bs-dismiss="modal">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </AuthMainLayout>
    );
};

export default CmsProjectPortfolio;
