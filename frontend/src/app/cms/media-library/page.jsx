// // // // // // "use client";

// // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // import { useSelector } from "react-redux";
// // // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // // import api from "@/utils/api";
// // // // // // import { toast } from "react-toastify";
// // // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // const initialUploadForm = {
// // // // // //     file: null,
// // // // // //     alt_text: "",
// // // // // // };

// // // // // // const MediaLibrary = () => {
// // // // // //     const user = useSelector((state) => state.auth.user);
// // // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // // //     const { isAdmin } = getCmsAccess(user);

// // // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // // //     const [loading, setLoading] = useState(true);
// // // // // //     const [uploading, setUploading] = useState(false);
// // // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // // //     const getToken = useCallback(
// // // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // // //         [authToken, user]
// // // // // //     );

// // // // // //     const fetchMedia = useCallback(async () => {
// // // // // //         setLoading(true);
// // // // // //         try {
// // // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // // //             });
// // // // // //             const files = response.data || [];
// // // // // //             setMediaFiles(files);
// // // // // //             setAltDrafts(
// // // // // //                 files.reduce((accumulator, file) => {
// // // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // // //                     return accumulator;
// // // // // //                 }, {})
// // // // // //             );
// // // // // //         } catch (err) {
// // // // // //             console.error("Fetch Media Error:", err);
// // // // // //             toast.error("Failed to load media library.");
// // // // // //         } finally {
// // // // // //             setLoading(false);
// // // // // //         }
// // // // // //     }, [getToken]);

// // // // // //     useEffect(() => {
// // // // // //         fetchMedia();
// // // // // //     }, [fetchMedia]);

// // // // // //     const formatBytes = (bytes) => {
// // // // // //         if (!bytes) return "0 Bytes";
// // // // // //         const k = 1024;
// // // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // // //     };

// // // // // //     const handleCopyUrl = async (url) => {
// // // // // //         await navigator.clipboard.writeText(url);
// // // // // //         toast.success("Image URL copied to clipboard.");
// // // // // //     };

// // // // // //     const handleCopyHtml = async (file) => {
// // // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // // //         toast.success("Image HTML copied with alt text.");
// // // // // //     };

// // // // // //     const handleUploadFieldChange = (event) => {
// // // // // //         const { name, value, files } = event.target;
// // // // // //         if (name === "file") {
// // // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // // //             return;
// // // // // //         }
// // // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // // //     };

// // // // // //     const handleUploadSubmit = async (event) => {
// // // // // //         event.preventDefault();

// // // // // //         if (!uploadForm.file) {
// // // // // //             toast.error("Please choose an image to upload.");
// // // // // //             return;
// // // // // //         }

// // // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // // //             toast.error("Only image files are allowed.");
// // // // // //             return;
// // // // // //         }

// // // // // //         if (!uploadForm.alt_text.trim()) {
// // // // // //             toast.error("Alt text is mandatory before upload.");
// // // // // //             return;
// // // // // //         }

// // // // // //         setUploading(true);

// // // // // //         const formData = new FormData();
// // // // // //         formData.append("image", uploadForm.file);
// // // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // // //         try {
// // // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // // //                 headers: {
// // // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // // //                     "Content-Type": "multipart/form-data",
// // // // // //                 }
// // // // // //             });

// // // // // //             if (response.status === 201 || response.status === 200) {
// // // // // //                 toast.success("Image uploaded to media library.");
// // // // // //                 setUploadForm(initialUploadForm);
// // // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // // //                 await fetchMedia();
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Upload Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // // //         } finally {
// // // // // //             setUploading(false);
// // // // // //         }
// // // // // //     };

// // // // // //     const handleAltDraftChange = (filename, value) => {
// // // // // //         setAltDrafts((prev) => ({
// // // // // //             ...prev,
// // // // // //             [filename]: value,
// // // // // //         }));
// // // // // //     };

// // // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // // //         const altText = altDrafts[filename]?.trim();

// // // // // //         if (!altText) {
// // // // // //             toast.error("Alt text is mandatory.");
// // // // // //             return;
// // // // // //         }

// // // // // //         setSavingAltFor(filename);

// // // // // //         try {
// // // // // //             const response = await api.patch(
// // // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // // //                 {
// // // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // // //                 }
// // // // // //             );

// // // // // //             if (response.status === 200) {
// // // // // //                 toast.success("Alt text updated.");
// // // // // //                 await fetchMedia();
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Update Alt Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // // //         } finally {
// // // // // //             setSavingAltFor("");
// // // // // //         }
// // // // // //     };

// // // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // // //         const file = event.target.files?.[0];
// // // // // //         if (!file) return;

// // // // // //         if (!file.type.startsWith("image/")) {
// // // // // //             toast.error("Please select a valid image file.");
// // // // // //             event.target.value = null;
// // // // // //             return;
// // // // // //         }

// // // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // // //         if (!activeAltText) {
// // // // // //             toast.error("Add alt text before replacing the image.");
// // // // // //             event.target.value = null;
// // // // // //             return;
// // // // // //         }

// // // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // // //             setUploading(true);

// // // // // //             const formData = new FormData();
// // // // // //             formData.append("image", file);
// // // // // //             formData.append("alt_text", activeAltText);
// // // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // // //             try {
// // // // // //                 const response = await api.post(
// // // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // // //                     formData,
// // // // // //                     {
// // // // // //                         headers: {
// // // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // // //                             "Content-Type": "multipart/form-data",
// // // // // //                         }
// // // // // //                     }
// // // // // //                 );

// // // // // //                 if (response.status === 201 || response.status === 200) {
// // // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // // //                     await fetchMedia();
// // // // // //                 }
// // // // // //             } catch (error) {
// // // // // //                 console.error("Replacement Error:", error);
// // // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // // //             } finally {
// // // // // //                 setUploading(false);
// // // // // //                 event.target.value = null;
// // // // // //             }
// // // // // //         } else {
// // // // // //             event.target.value = null;
// // // // // //         }
// // // // // //     };

// // // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // // //         if (!isAdmin) {
// // // // // //             toast.error("Only administrators can delete media files.");
// // // // // //             return;
// // // // // //         }

// // // // // //         const folder = fileRecord.folder || "parent-child";
// // // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // // //         const confirmed = window.confirm(
// // // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // // //         );

// // // // // //         if (!confirmed) return;

// // // // // //         setDeletingMediaKey(mediaKey);

// // // // // //         try {
// // // // // //             await api.delete(
// // // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // // //                 {
// // // // // //                     data: { folder },
// // // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // // //                 }
// // // // // //             );

// // // // // //             setMediaFiles((previous) =>
// // // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // // //             );
// // // // // //             setAltDrafts((previous) => {
// // // // // //                 const next = { ...previous };
// // // // // //                 delete next[fileRecord.filename];
// // // // // //                 return next;
// // // // // //             });

// // // // // //             toast.success("Image permanently deleted from the media library.");
// // // // // //         } catch (error) {
// // // // // //             console.error("Delete Media Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // // //         } finally {
// // // // // //             setDeletingMediaKey("");
// // // // // //         }
// // // // // //     };

// // // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // // //         if (!searchValue) return true;

// // // // // //         return (
// // // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // // //         );
// // // // // //     });

// // // // // //     return (
// // // // // //         <AuthMainLayout>
// // // // // //             <div className="container-fluid my-5">
// // // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // // //                     <div className="card-body p-4">
// // // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // // //                             <div>
// // // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // // //                                 <p className="text-muted mb-0 small">
// // // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // // //                                 </p>
// // // // // //                             </div>
// // // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // // //                         </div>

// // // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // // //                             <div className="col-lg-4 col-md-12">
// // // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // // //                                 <input
// // // // // //                                     key={uploadFieldKey}
// // // // // //                                     type="file"
// // // // // //                                     className="form-control"
// // // // // //                                     name="file"
// // // // // //                                     accept="image/*"
// // // // // //                                     onChange={handleUploadFieldChange}
// // // // // //                                     required
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                             <div className="col-lg-5 col-md-8">
// // // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // // //                                 <input
// // // // // //                                     type="text"
// // // // // //                                     className="form-control"
// // // // // //                                     name="alt_text"
// // // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // // //                                     value={uploadForm.alt_text}
// // // // // //                                     onChange={handleUploadFieldChange}
// // // // // //                                     required
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                             <div className="col-lg-3 col-md-4">
// // // // // //                                 <button
// // // // // //                                     type="submit"
// // // // // //                                     className="btn btn-primary w-100"
// // // // // //                                     disabled={uploading}
// // // // // //                                 >
// // // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // // //                                 </button>
// // // // // //                             </div>
// // // // // //                         </form>

// // // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 </div>

// // // // // //                 <div className="card shadow-sm border-0">
// // // // // //                     <div className="card-body p-4">
// // // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // // //                             <div className="col-md-6">
// // // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // // //                             </div>
// // // // // //                             <div className="col-md-6">
// // // // // //                                 <input
// // // // // //                                     type="text"
// // // // // //                                     className="form-control"
// // // // // //                                     placeholder="Search by filename or alt text"
// // // // // //                                     value={searchTerm}
// // // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                         </div>

// // // // // //                         {loading ? (
// // // // // //                             <div className="text-center py-5">
// // // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // // //                             </div>
// // // // // //                         ) : (
// // // // // //                             <div className="row g-4">
// // // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // // //                                     const folder = file.folder || "parent-child";
// // // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // // // //                                     return (
// // // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // // //                                                 <div
// // // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // // //                                                 >
// // // // // //                                                     <img
// // // // // //                                                         src={file.url}
// // // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // // //                                                         decoding="async"
// // // // // //                                                         loading="lazy"
// // // // // //                                                     />
// // // // // //                                                 </div>

// // // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // // //                                                         {file.filename}
// // // // // //                                                     </h6>
// // // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // // //                                                     </div>
// // // // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // // //                                                     <textarea
// // // // // //                                                         className="form-control form-control-sm mb-3"
// // // // // //                                                         rows="3"
// // // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // // //                                                         placeholder="Describe this image"
// // // // // //                                                     />

// // // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // // //                                                         >
// // // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // // //                                                         </button>
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // // //                                                         >
// // // // // //                                                             Copy URL
// // // // // //                                                         </button>
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // // //                                                         >
// // // // // //                                                             Copy HTML
// // // // // //                                                         </button>

// // // // // //                                                         <input
// // // // // //                                                             type="file"
// // // // // //                                                             id={`replace-${index}`}
// // // // // //                                                             className="d-none"
// // // // // //                                                             accept="image/*"
// // // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // // //                                                         />
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-primary"
// // // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // // //                                                             disabled={uploading || isDeleting}
// // // // // //                                                         >
// // // // // //                                                             Replace Image
// // // // // //                                                         </button>

// // // // // //                                                         {isAdmin && (
// // // // // //                                                             <button
// // // // // //                                                                 type="button"
// // // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // // //                                                                 disabled={isDeleting || uploading}
// // // // // //                                                             >
// // // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // // //                                                             </button>
// // // // // //                                                         )}
// // // // // //                                                     </div>
// // // // // //                                                 </div>
// // // // // //                                             </div>
// // // // // //                                         </div>
// // // // // //                                     );
// // // // // //                                 }) : (
// // // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // // //                                         <h4>No media files found.</h4>
// // // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // // //                                     </div>
// // // // // //                                 )}
// // // // // //                             </div>
// // // // // //                         )}
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // // //                 .group-hover-effect:hover {
// // // // // //                     transform: translateY(-3px);
// // // // // //                     transition: all 0.2s ease-in-out;
// // // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // // //                 }
// // // // // //             ` }} />
// // // // // //         </AuthMainLayout>
// // // // // //     );
// // // // // // };

// // // // // // export default MediaLibrary;




// // // // // // "use client";

// // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // import { useSelector } from "react-redux";
// // // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // // import api from "@/utils/api";
// // // // // // import { toast } from "react-toastify";
// // // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // // const initialUploadForm = {
// // // // // //     file: null,
// // // // // //     alt_text: "",
// // // // // // };

// // // // // // const MediaLibrary = () => {
// // // // // //     const user = useSelector((state) => state.auth.user);
// // // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // // //     const { isAdmin } = getCmsAccess(user);

// // // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // // //     const [loading, setLoading] = useState(true);
// // // // // //     const [uploading, setUploading] = useState(false);
// // // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // // //     const getToken = useCallback(
// // // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // // //         [authToken, user]
// // // // // //     );

// // // // // //     const fetchMedia = useCallback(async () => {
// // // // // //         setLoading(true);
// // // // // //         try {
// // // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // // //             });
// // // // // //             const files = response.data || [];
// // // // // //             setMediaFiles(files);
// // // // // //             setAltDrafts(
// // // // // //                 files.reduce((accumulator, file) => {
// // // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // // //                     return accumulator;
// // // // // //                 }, {})
// // // // // //             );
// // // // // //         } catch (err) {
// // // // // //             console.error("Fetch Media Error:", err);
// // // // // //             toast.error("Failed to load media library.");
// // // // // //         } finally {
// // // // // //             setLoading(false);
// // // // // //         }
// // // // // //     }, [getToken]);

// // // // // //     useEffect(() => {
// // // // // //         fetchMedia();
// // // // // //     }, [fetchMedia]);

// // // // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // // // //     useEffect(() => {
// // // // // //         let cancelled = false;
// // // // // //         const createdObjectUrls = [];

// // // // // //         const loadDraftPreviews = async () => {
// // // // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // // // //             if (drafts.length === 0) {
// // // // // //                 setDraftPreviewUrls({});
// // // // // //                 return;
// // // // // //             }

// // // // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // // // //                 const folder = file.folder || "parent-child";
// // // // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // // // //                 try {
// // // // // //                     const response = await api.get(
// // // // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // // // //                         {
// // // // // //                             params: { folder },
// // // // // //                             responseType: "blob",
// // // // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // // // //                         }
// // // // // //                     );
// // // // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // // // //                     createdObjectUrls.push(objectUrl);
// // // // // //                     return [mediaKey, objectUrl];
// // // // // //                 } catch (error) {
// // // // // //                     console.error("Draft preview error:", error);
// // // // // //                     return null;
// // // // // //                 }
// // // // // //             }));

// // // // // //             if (cancelled) {
// // // // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // // //                 return;
// // // // // //             }

// // // // // //             setDraftPreviewUrls(
// // // // // //                 Object.fromEntries(entries.filter(Boolean))
// // // // // //             );
// // // // // //         };

// // // // // //         loadDraftPreviews();

// // // // // //         return () => {
// // // // // //             cancelled = true;
// // // // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // // //         };
// // // // // //     }, [mediaFiles, getToken]);

// // // // // //     const formatBytes = (bytes) => {
// // // // // //         if (!bytes) return "0 Bytes";
// // // // // //         const k = 1024;
// // // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // // //     };

// // // // // //     const handleCopyUrl = async (url) => {
// // // // // //         await navigator.clipboard.writeText(url);
// // // // // //         toast.success("Image URL copied to clipboard.");
// // // // // //     };

// // // // // //     const handleCopyHtml = async (file) => {
// // // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // // //         toast.success("Image HTML copied with alt text.");
// // // // // //     };

// // // // // //     const handleUploadFieldChange = (event) => {
// // // // // //         const { name, value, files } = event.target;
// // // // // //         if (name === "file") {
// // // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // // //             return;
// // // // // //         }
// // // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // // //     };

// // // // // //     const handleUploadSubmit = async (event) => {
// // // // // //         event.preventDefault();

// // // // // //         if (!uploadForm.file) {
// // // // // //             toast.error("Please choose an image to upload.");
// // // // // //             return;
// // // // // //         }

// // // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // // //             toast.error("Only image files are allowed.");
// // // // // //             return;
// // // // // //         }

// // // // // //         if (!uploadForm.alt_text.trim()) {
// // // // // //             toast.error("Alt text is mandatory before upload.");
// // // // // //             return;
// // // // // //         }

// // // // // //         setUploading(true);

// // // // // //         const formData = new FormData();
// // // // // //         formData.append("image", uploadForm.file);
// // // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // // //         try {
// // // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // // //                 headers: {
// // // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // // //                     "Content-Type": "multipart/form-data",
// // // // // //                 }
// // // // // //             });

// // // // // //             if (response.status === 201 || response.status === 200) {
// // // // // //                 toast.success("Image uploaded to media library.");
// // // // // //                 setUploadForm(initialUploadForm);
// // // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // // //                 await fetchMedia();
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Upload Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // // //         } finally {
// // // // // //             setUploading(false);
// // // // // //         }
// // // // // //     };

// // // // // //     const handleAltDraftChange = (filename, value) => {
// // // // // //         setAltDrafts((prev) => ({
// // // // // //             ...prev,
// // // // // //             [filename]: value,
// // // // // //         }));
// // // // // //     };

// // // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // // //         const altText = altDrafts[filename]?.trim();

// // // // // //         if (!altText) {
// // // // // //             toast.error("Alt text is mandatory.");
// // // // // //             return;
// // // // // //         }

// // // // // //         setSavingAltFor(filename);

// // // // // //         try {
// // // // // //             const response = await api.patch(
// // // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // // //                 {
// // // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // // //                 }
// // // // // //             );

// // // // // //             if (response.status === 200) {
// // // // // //                 toast.success("Alt text updated.");
// // // // // //                 await fetchMedia();
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Update Alt Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // // //         } finally {
// // // // // //             setSavingAltFor("");
// // // // // //         }
// // // // // //     };

// // // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // // //         const file = event.target.files?.[0];
// // // // // //         if (!file) return;

// // // // // //         if (!file.type.startsWith("image/")) {
// // // // // //             toast.error("Please select a valid image file.");
// // // // // //             event.target.value = null;
// // // // // //             return;
// // // // // //         }

// // // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // // //         if (!activeAltText) {
// // // // // //             toast.error("Add alt text before replacing the image.");
// // // // // //             event.target.value = null;
// // // // // //             return;
// // // // // //         }

// // // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // // //             setUploading(true);

// // // // // //             const formData = new FormData();
// // // // // //             formData.append("image", file);
// // // // // //             formData.append("alt_text", activeAltText);
// // // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // // //             try {
// // // // // //                 const response = await api.post(
// // // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // // //                     formData,
// // // // // //                     {
// // // // // //                         headers: {
// // // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // // //                             "Content-Type": "multipart/form-data",
// // // // // //                         }
// // // // // //                     }
// // // // // //                 );

// // // // // //                 if (response.status === 201 || response.status === 200) {
// // // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // // //                     await fetchMedia();
// // // // // //                 }
// // // // // //             } catch (error) {
// // // // // //                 console.error("Replacement Error:", error);
// // // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // // //             } finally {
// // // // // //                 setUploading(false);
// // // // // //                 event.target.value = null;
// // // // // //             }
// // // // // //         } else {
// // // // // //             event.target.value = null;
// // // // // //         }
// // // // // //     };

// // // // // //     const handleToggleDraft = async (fileRecord) => {
// // // // // //         const folder = fileRecord.folder || "parent-child";
// // // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // // //         const nextIsDraft = !fileRecord.is_draft;
// // // // // //         const confirmed = window.confirm(
// // // // // //             nextIsDraft
// // // // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // // // //         );

// // // // // //         if (!confirmed) return;

// // // // // //         setDraftUpdatingMediaKey(mediaKey);
// // // // // //         try {
// // // // // //             await api.patch(
// // // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // // // //                 { folder, is_draft: nextIsDraft },
// // // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // // //             );
// // // // // //             toast.success(nextIsDraft
// // // // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // // // //                 : "Image published successfully.");
// // // // // //             await fetchMedia();
// // // // // //         } catch (error) {
// // // // // //             console.error("Update Media Draft Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // // // //         } finally {
// // // // // //             setDraftUpdatingMediaKey("");
// // // // // //         }
// // // // // //     };

// // // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // // //         if (!isAdmin) {
// // // // // //             toast.error("Only administrators can delete media files.");
// // // // // //             return;
// // // // // //         }

// // // // // //         const folder = fileRecord.folder || "parent-child";
// // // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // // //         const confirmed = window.confirm(
// // // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // // //         );

// // // // // //         if (!confirmed) return;

// // // // // //         setDeletingMediaKey(mediaKey);

// // // // // //         try {
// // // // // //             await api.delete(
// // // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // // //                 {
// // // // // //                     data: { folder },
// // // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // // //                 }
// // // // // //             );

// // // // // //             setMediaFiles((previous) =>
// // // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // // //             );
// // // // // //             setAltDrafts((previous) => {
// // // // // //                 const next = { ...previous };
// // // // // //                 delete next[fileRecord.filename];
// // // // // //                 return next;
// // // // // //             });

// // // // // //             toast.success("Image permanently deleted from the media library.");
// // // // // //         } catch (error) {
// // // // // //             console.error("Delete Media Error:", error);
// // // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // // //         } finally {
// // // // // //             setDeletingMediaKey("");
// // // // // //         }
// // // // // //     };

// // // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // // //         if (!searchValue) return true;

// // // // // //         return (
// // // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // // //         );
// // // // // //     });

// // // // // //     return (
// // // // // //         <AuthMainLayout>
// // // // // //             <div className="container-fluid my-5">
// // // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // // //                     <div className="card-body p-4">
// // // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // // //                             <div>
// // // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // // //                                 <p className="text-muted mb-0 small">
// // // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // // //                                 </p>
// // // // // //                             </div>
// // // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // // //                         </div>

// // // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // // //                             <div className="col-lg-4 col-md-12">
// // // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // // //                                 <input
// // // // // //                                     key={uploadFieldKey}
// // // // // //                                     type="file"
// // // // // //                                     className="form-control"
// // // // // //                                     name="file"
// // // // // //                                     accept="image/*"
// // // // // //                                     onChange={handleUploadFieldChange}
// // // // // //                                     required
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                             <div className="col-lg-5 col-md-8">
// // // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // // //                                 <input
// // // // // //                                     type="text"
// // // // // //                                     className="form-control"
// // // // // //                                     name="alt_text"
// // // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // // //                                     value={uploadForm.alt_text}
// // // // // //                                     onChange={handleUploadFieldChange}
// // // // // //                                     required
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                             <div className="col-lg-3 col-md-4">
// // // // // //                                 <button
// // // // // //                                     type="submit"
// // // // // //                                     className="btn btn-primary w-100"
// // // // // //                                     disabled={uploading}
// // // // // //                                 >
// // // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // // //                                 </button>
// // // // // //                             </div>
// // // // // //                         </form>

// // // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 </div>

// // // // // //                 <div className="card shadow-sm border-0">
// // // // // //                     <div className="card-body p-4">
// // // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // // //                             <div className="col-md-6">
// // // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // // //                             </div>
// // // // // //                             <div className="col-md-6">
// // // // // //                                 <input
// // // // // //                                     type="text"
// // // // // //                                     className="form-control"
// // // // // //                                     placeholder="Search by filename or alt text"
// // // // // //                                     value={searchTerm}
// // // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // // //                                 />
// // // // // //                             </div>
// // // // // //                         </div>

// // // // // //                         {loading ? (
// // // // // //                             <div className="text-center py-5">
// // // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // // //                             </div>
// // // // // //                         ) : (
// // // // // //                             <div className="row g-4">
// // // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // // //                                     const folder = file.folder || "parent-child";
// // // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // // // //                                     const imagePreviewUrl = file.is_draft
// // // // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // // // //                                         : file.url;

// // // // // //                                     return (
// // // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // // //                                                 <div
// // // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // // //                                                 >
// // // // // //                                                     <img
// // // // // //                                                         src={imagePreviewUrl}
// // // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // // //                                                         decoding="async"
// // // // // //                                                         loading="lazy"
// // // // // //                                                     />
// // // // // //                                                 </div>

// // // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // // //                                                         {file.filename}
// // // // // //                                                     </h6>
// // // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // // //                                                     </div>
// // // // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // // // //                                                         </span>
// // // // // //                                                     </div>

// // // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // // //                                                     <textarea
// // // // // //                                                         className="form-control form-control-sm mb-3"
// // // // // //                                                         rows="3"
// // // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // // //                                                         placeholder="Describe this image"
// // // // // //                                                     />

// // // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // // //                                                         >
// // // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // // //                                                         </button>
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // // //                                                         >
// // // // // //                                                             Copy URL
// // // // // //                                                         </button>
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // // //                                                         >
// // // // // //                                                             Copy HTML
// // // // // //                                                         </button>

// // // // // //                                                         <input
// // // // // //                                                             type="file"
// // // // // //                                                             id={`replace-${index}`}
// // // // // //                                                             className="d-none"
// // // // // //                                                             accept="image/*"
// // // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // // //                                                         />
// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className="btn btn-sm btn-primary"
// // // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // // //                                                             disabled={uploading || isDeleting}
// // // // // //                                                         >
// // // // // //                                                             Replace Image
// // // // // //                                                         </button>

// // // // // //                                                         <button
// // // // // //                                                             type="button"
// // // // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // // // //                                                             onClick={() => handleToggleDraft(file)}
// // // // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // // // //                                                         >
// // // // // //                                                             {isDraftUpdating
// // // // // //                                                                 ? "Updating status..."
// // // // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // // // //                                                         </button>

// // // // // //                                                         {isAdmin && (
// // // // // //                                                             <button
// // // // // //                                                                 type="button"
// // // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // // //                                                                 disabled={isDeleting || uploading}
// // // // // //                                                             >
// // // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // // //                                                             </button>
// // // // // //                                                         )}
// // // // // //                                                     </div>
// // // // // //                                                 </div>
// // // // // //                                             </div>
// // // // // //                                         </div>
// // // // // //                                     );
// // // // // //                                 }) : (
// // // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // // //                                         <h4>No media files found.</h4>
// // // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // // //                                     </div>
// // // // // //                                 )}
// // // // // //                             </div>
// // // // // //                         )}
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // // //                 .group-hover-effect:hover {
// // // // // //                     transform: translateY(-3px);
// // // // // //                     transition: all 0.2s ease-in-out;
// // // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // // //                 }
// // // // // //             ` }} />
// // // // // //         </AuthMainLayout>
// // // // // //     );
// // // // // // };

// // // // // // export default MediaLibrary;



// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const TITLE_MAX = 255;
// // // // // const DESCRIPTION_MAX = 1000;

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // //     title: "",
// // // // //     description: "",
// // // // // };

// // // // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // // // const buildDetails = (file) => ({
// // // // //     alt_text: file.alt_text || "",
// // // // //     title: file.title || "",
// // // // //     description: file.description || "",
// // // // // });

// // // // // const getExtension = (name = "") => {
// // // // //     const match = String(name).match(/\.[^.]+$/);
// // // // //     return match ? match[0].toLowerCase() : "";
// // // // // };

// // // // // /**
// // // // //  * Card thumbnail.
// // // // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // // // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // // // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // // // //  */
// // // // // const MediaThumb = ({ file, alt, getToken }) => {
// // // // //     const isDraft = !!file.is_draft;
// // // // //     const folder = file.folder || "parent-child";
// // // // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // // // //     const [previewUrl, setPreviewUrl] = useState("");
// // // // //     const [previewFailed, setPreviewFailed] = useState(false);

// // // // //     useEffect(() => {
// // // // //         if (!isDraft) {
// // // // //             setPreviewUrl("");
// // // // //             setPreviewFailed(false);
// // // // //             return undefined;
// // // // //         }

// // // // //         let cancelled = false;
// // // // //         let objectUrl = "";
// // // // //         setPreviewUrl("");
// // // // //         setPreviewFailed(false);

// // // // //         api.get(
// // // // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // // //             {
// // // // //                 params: { folder },
// // // // //                 responseType: "blob",
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // // // //             }
// // // // //         )
// // // // //             .then((response) => {
// // // // //                 if (cancelled) return;
// // // // //                 objectUrl = URL.createObjectURL(response.data);
// // // // //                 setPreviewUrl(objectUrl);
// // // // //             })
// // // // //             .catch((error) => {
// // // // //                 console.error("Draft preview error:", error);
// // // // //                 if (!cancelled) setPreviewFailed(true);
// // // // //             });

// // // // //         return () => {
// // // // //             cancelled = true;
// // // // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // // // //         };
// // // // //     }, [isDraft, folder, file.filename, version, getToken]);

// // // // //     if (isDraft && !previewUrl) {
// // // // //         return (
// // // // //             <span className="text-muted small">
// // // // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // // // //             </span>
// // // // //         );
// // // // //     }

// // // // //     const src = isDraft
// // // // //         ? previewUrl
// // // // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // // // //     return (
// // // // //         <img
// // // // //             src={src}
// // // // //             alt={alt}
// // // // //             style={{
// // // // //                 maxHeight: "100%",
// // // // //                 maxWidth: "100%",
// // // // //                 objectFit: "contain",
// // // // //                 opacity: isDraft ? 0.6 : 1,
// // // // //             }}
// // // // //             decoding="async"
// // // // //             loading="lazy"
// // // // //         />
// // // // //     );
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingKey, setSavingKey] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // // // //     const [detailDrafts, setDetailDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const authHeaders = useCallback(
// // // // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // // // //         [getToken]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setDetailDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // // // //     const applyUpdatedMedia = useCallback((media) => {
// // // // //         if (!media?.filename) return false;
// // // // //         const key = getMediaKey(media);

// // // // //         setMediaFiles((previous) => {
// // // // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // // // //             return exists
// // // // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // // // //                 : [media, ...previous];
// // // // //         });
// // // // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // // // //         return true;
// // // // //     }, []);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // // // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // // // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // // // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // // // //         await navigator.clipboard.writeText(
// // // // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // // // //         );
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // // // //         formData.append("title", uploadForm.title.trim());
// // // // //         formData.append("description", uploadForm.description.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleDetailChange = (mediaKey, field, value) => {
// // // // //         setDetailDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // // // //         }));
// // // // //     };

// // // // //     // Saves title, description and alt text together.
// // // // //     const handleSaveDetails = async (file) => {
// // // // //         const folder = file.folder || "parent-child";
// // // // //         const mediaKey = getMediaKey(file);
// // // // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // // // //         const altText = (draft.alt_text || "").trim();
// // // // //         const title = (draft.title || "").trim();
// // // // //         const description = (draft.description || "").trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }
// // // // //         if (title.length > TITLE_MAX) {
// // // // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // // // //             return;
// // // // //         }
// // // // //         if (description.length > DESCRIPTION_MAX) {
// // // // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // // // //             return;
// // // // //         }

// // // // //         setSavingKey(mediaKey);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // // // //                 { alt_text: altText, title, description, folder },
// // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Image details updated.");
// // // // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Details Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // // // //         } finally {
// // // // //             setSavingKey("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         // The server keeps the same URL, so the new file must use the same format.
// // // // //         const originalExt = getExtension(fileRecord.filename);
// // // // //         const newExt = getExtension(file.name);
// // // // //         if (originalExt && newExt && originalExt !== newExt) {
// // // // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const mediaKey = getMediaKey(fileRecord);
// // // // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleToggleDraft = async (fileRecord) => {
// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const nextIsDraft = !fileRecord.is_draft;
// // // // //         const confirmed = window.confirm(
// // // // //             nextIsDraft
// // // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDraftUpdatingMediaKey(mediaKey);
// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // // //                 { folder, is_draft: nextIsDraft },
// // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // //             );
// // // // //             toast.success(nextIsDraft
// // // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // // //                 : "Image published successfully.");

// // // // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // // // //             const media = response.data?.media;
// // // // //             if (media?.filename) {
// // // // //                 setMediaFiles((previous) =>
// // // // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // // // //                 );
// // // // //             } else {
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Media Draft Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // // //         } finally {
// // // // //             setDraftUpdatingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // // // //             );
// // // // //             setDetailDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[mediaKey];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue) ||
// // // // //             file.title?.toLowerCase().includes(searchValue) ||
// // // // //             file.description?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-4 col-md-6">
// // // // //                                 <label className="form-label fw-semibold">Image Title</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="title"
// // // // //                                     maxLength={TITLE_MAX}
// // // // //                                     placeholder="Enter image title"
// // // // //                                     value={uploadForm.title}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-4 col-md-6">
// // // // //                                 <label className="form-label fw-semibold">Image Description</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="description"
// // // // //                                     maxLength={DESCRIPTION_MAX}
// // // // //                                     placeholder="Enter image description"
// // // // //                                     value={uploadForm.description}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename, title, description or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // // //                                     const isSaving = savingKey === mediaKey;
// // // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // // // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // // // //                                     const replaceInputId = `replace-${mediaKey}`;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <MediaThumb
// // // // //                                                         file={file}
// // // // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // // // //                                                         getToken={getToken}
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // // // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // // // //                                                             {file.filename}
// // // // //                                                         </h6>
// // // // //                                                         <span
// // // // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // // // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // // // //                                                         >
// // // // //                                                             {file.is_draft ? "Draft" : "Published"}
// // // // //                                                         </span>
// // // // //                                                     </div>
// // // // //                                                     {file.title && (
// // // // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // // // //                                                             {file.title}
// // // // //                                                         </div>
// // // // //                                                     )}
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // // // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // // // //                                                     <input
// // // // //                                                         type="text"
// // // // //                                                         className="form-control form-control-sm mb-2"
// // // // //                                                         maxLength={TITLE_MAX}
// // // // //                                                         value={details.title}
// // // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // // // //                                                         placeholder="Enter image title"
// // // // //                                                     />

// // // // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-2"
// // // // //                                                         rows="2"
// // // // //                                                         maxLength={DESCRIPTION_MAX}
// // // // //                                                         value={details.description}
// // // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // // // //                                                         placeholder="Enter image description"
// // // // //                                                     />

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={details.alt_text}
// // // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveDetails(file)}
// // // // //                                                             disabled={isBusy}
// // // // //                                                         >
// // // // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={replaceInputId}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // // // //                                                             disabled={isBusy}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // // //                                                             onClick={() => handleToggleDraft(file)}
// // // // //                                                             disabled={isBusy}
// // // // //                                                         >
// // // // //                                                             {isDraftUpdating
// // // // //                                                                 ? "Updating status..."
// // // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isBusy}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;



// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={file.url}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;




// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // // //     useEffect(() => {
// // // // //         let cancelled = false;
// // // // //         const createdObjectUrls = [];

// // // // //         const loadDraftPreviews = async () => {
// // // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // // //             if (drafts.length === 0) {
// // // // //                 setDraftPreviewUrls({});
// // // // //                 return;
// // // // //             }

// // // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // // //                 const folder = file.folder || "parent-child";
// // // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // // //                 try {
// // // // //                     const response = await api.get(
// // // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // // //                         {
// // // // //                             params: { folder },
// // // // //                             responseType: "blob",
// // // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                         }
// // // // //                     );
// // // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // // //                     createdObjectUrls.push(objectUrl);
// // // // //                     return [mediaKey, objectUrl];
// // // // //                 } catch (error) {
// // // // //                     console.error("Draft preview error:", error);
// // // // //                     return null;
// // // // //                 }
// // // // //             }));

// // // // //             if (cancelled) {
// // // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //                 return;
// // // // //             }

// // // // //             setDraftPreviewUrls(
// // // // //                 Object.fromEntries(entries.filter(Boolean))
// // // // //             );
// // // // //         };

// // // // //         loadDraftPreviews();

// // // // //         return () => {
// // // // //             cancelled = true;
// // // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //         };
// // // // //     }, [mediaFiles, getToken]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleToggleDraft = async (fileRecord) => {
// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const nextIsDraft = !fileRecord.is_draft;
// // // // //         const confirmed = window.confirm(
// // // // //             nextIsDraft
// // // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDraftUpdatingMediaKey(mediaKey);
// // // // //         try {
// // // // //             await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // // //                 { folder, is_draft: nextIsDraft },
// // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // //             );
// // // // //             toast.success(nextIsDraft
// // // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // // //                 : "Image published successfully.");
// // // // //             await fetchMedia();
// // // // //         } catch (error) {
// // // // //             console.error("Update Media Draft Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // // //         } finally {
// // // // //             setDraftUpdatingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // // //                                     const imagePreviewUrl = file.is_draft
// // // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // // //                                         : file.url;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={imagePreviewUrl}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // // //                                                         </span>
// // // // //                                                     </div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // // //                                                             onClick={() => handleToggleDraft(file)}
// // // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // // //                                                         >
// // // // //                                                             {isDraftUpdating
// // // // //                                                                 ? "Updating status..."
// // // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, isTrashRecord, inferMediaType } from "@/utils/cmsListFilters";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const TITLE_MAX = 255;
// // // // const DESCRIPTION_MAX = 1000;

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // //     title: "",
// // // //     description: "",
// // // // };

// // // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // // const buildDetails = (file) => ({
// // // //     alt_text: file.alt_text || "",
// // // //     title: file.title || "",
// // // //     description: file.description || "",
// // // // });

// // // // const getExtension = (name = "") => {
// // // //     const match = String(name).match(/\.[^.]+$/);
// // // //     return match ? match[0].toLowerCase() : "";
// // // // };

// // // // /**
// // // //  * Card thumbnail.
// // // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // // //  */
// // // // const MediaThumb = ({ file, alt, getToken }) => {
// // // //     const isDraft = !!file.is_draft;
// // // //     const folder = file.folder || "parent-child";
// // // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // // //     const [previewUrl, setPreviewUrl] = useState("");
// // // //     const [previewFailed, setPreviewFailed] = useState(false);

// // // //     useEffect(() => {
// // // //         if (!isDraft) {
// // // //             setPreviewUrl("");
// // // //             setPreviewFailed(false);
// // // //             return undefined;
// // // //         }

// // // //         let cancelled = false;
// // // //         let objectUrl = "";
// // // //         setPreviewUrl("");
// // // //         setPreviewFailed(false);

// // // //         api.get(
// // // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //             {
// // // //                 params: { folder },
// // // //                 responseType: "blob",
// // // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // // //             }
// // // //         )
// // // //             .then((response) => {
// // // //                 if (cancelled) return;
// // // //                 objectUrl = URL.createObjectURL(response.data);
// // // //                 setPreviewUrl(objectUrl);
// // // //             })
// // // //             .catch((error) => {
// // // //                 console.error("Draft preview error:", error);
// // // //                 if (!cancelled) setPreviewFailed(true);
// // // //             });

// // // //         return () => {
// // // //             cancelled = true;
// // // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // // //         };
// // // //     }, [isDraft, folder, file.filename, version, getToken]);

// // // //     if (isDraft && !previewUrl) {
// // // //         return (
// // // //             <span className="text-muted small">
// // // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // // //             </span>
// // // //         );
// // // //     }

// // // //     const src = isDraft
// // // //         ? previewUrl
// // // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // // //     return (
// // // //         <img
// // // //             src={src}
// // // //             alt={alt}
// // // //             style={{
// // // //                 maxHeight: "100%",
// // // //                 maxWidth: "100%",
// // // //                 objectFit: "contain",
// // // //                 opacity: isDraft ? 0.6 : 1,
// // // //             }}
// // // //             decoding="async"
// // // //             loading="lazy"
// // // //         />
// // // //     );
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingKey, setSavingKey] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [mediaFilters, setMediaFilters] = useState({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // // //     const [detailDrafts, setDetailDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const authHeaders = useCallback(
// // // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // // //         [getToken]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setDetailDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // // //     const applyUpdatedMedia = useCallback((media) => {
// // // //         if (!media?.filename) return false;
// // // //         const key = getMediaKey(media);

// // // //         setMediaFiles((previous) => {
// // // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // // //             return exists
// // // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // // //                 : [media, ...previous];
// // // //         });
// // // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // // //         return true;
// // // //     }, []);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // // //         await navigator.clipboard.writeText(
// // // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // // //         );
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // // //         formData.append("title", uploadForm.title.trim());
// // // //         formData.append("description", uploadForm.description.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleDetailChange = (mediaKey, field, value) => {
// // // //         setDetailDrafts((prev) => ({
// // // //             ...prev,
// // // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // // //         }));
// // // //     };

// // // //     // Saves title, description and alt text together.
// // // //     const handleSaveDetails = async (file) => {
// // // //         const folder = file.folder || "parent-child";
// // // //         const mediaKey = getMediaKey(file);
// // // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // // //         const altText = (draft.alt_text || "").trim();
// // // //         const title = (draft.title || "").trim();
// // // //         const description = (draft.description || "").trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }
// // // //         if (title.length > TITLE_MAX) {
// // // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // // //             return;
// // // //         }
// // // //         if (description.length > DESCRIPTION_MAX) {
// // // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // // //             return;
// // // //         }

// // // //         setSavingKey(mediaKey);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // // //                 { alt_text: altText, title, description, folder },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Image details updated.");
// // // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Details Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // // //         } finally {
// // // //             setSavingKey("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         // The server keeps the same URL, so the new file must use the same format.
// // // //         const originalExt = getExtension(fileRecord.filename);
// // // //         const newExt = getExtension(file.name);
// // // //         if (originalExt && newExt && originalExt !== newExt) {
// // // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const mediaKey = getMediaKey(fileRecord);
// // // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");

// // // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // // //             const media = response.data?.media;
// // // //             if (media?.filename) {
// // // //                 setMediaFiles((previous) =>
// // // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // // //                 );
// // // //             } else {
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // // //             );
// // // //             setDetailDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[mediaKey];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const mediaTypeOptions = Array.from(new Set(mediaFiles.map((file) => inferMediaType(file)))).sort();
// // // //     const mediaAuthorFields = ["author", "author_name", "uploaded_by", "created_by"];
// // // //     const mediaCategoryFields = ["category", "category_name", "folder"];
// // // //     const mediaAuthorOptions = getDistinctValues(mediaFiles, mediaAuthorFields);
// // // //     const mediaCategoryOptions = getDistinctValues(mediaFiles, mediaCategoryFields);
// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLocaleLowerCase();
// // // //         const searchMatches = !searchValue || [file.filename, file.name, file.url, file.alt_text, file.title, file.description]
// // // //             .filter(Boolean).join(" ").toLocaleLowerCase().includes(searchValue);
// // // //         const fileStatus = isTrashRecord(file) ? "trash" : (file.is_draft || String(file.status || "").toLocaleLowerCase() === "draft" ? "draft" : "published");
// // // //         const statusMatches = !mediaFilters.status || fileStatus === mediaFilters.status;
// // // //         return searchMatches && statusMatches &&
// // // //             (!mediaFilters.type || inferMediaType(file) === mediaFilters.type) &&
// // // //             matchesFieldFilter(file, mediaAuthorFields, mediaFilters.author) &&
// // // //             matchesFieldFilter(file, mediaCategoryFields, mediaFilters.category) &&
// // // //             matchesDateRange(file, mediaFilters.dateFrom, mediaFilters.dateTo, ["created_at", "uploaded_at", "updated_at", "date"]);
// // // //     });
// // // //     const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
// // // //     const resetMediaFilters = () => { setSearchTerm(""); setMediaFilters({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" }); };

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Title</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="title"
// // // //                                     maxLength={TITLE_MAX}
// // // //                                     placeholder="Enter image title"
// // // //                                     value={uploadForm.title}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Description</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="description"
// // // //                                     maxLength={DESCRIPTION_MAX}
// // // //                                     placeholder="Enter image description"
// // // //                                     value={uploadForm.description}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="mb-4">
// // // //                             <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                                 <span className="small text-muted">Showing {filteredMedia.length} of {mediaFiles.length} files</span>
// // // //                             </div>
// // // //                             <div className="row g-3 align-items-end">
// // // //                                 <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
// // // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option>{mediaTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
// // // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
// // // //                                 {mediaAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={mediaFilters.author} onChange={(event) => updateMediaFilter("author", event.target.value)}><option value="">All authors</option>{mediaAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // //                                 {mediaCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Folder</label><select className="form-select" value={mediaFilters.category} onChange={(event) => updateMediaFilter("category", event.target.value)}><option value="">All categories</option>{mediaCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
// // // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
// // // //                                 <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isSaving = savingKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // // //                                     const replaceInputId = `replace-${mediaKey}`;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <MediaThumb
// // // //                                                         file={file}
// // // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // // //                                                         getToken={getToken}
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // // //                                                             {file.filename}
// // // //                                                         </h6>
// // // //                                                         <span
// // // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // // //                                                         >
// // // //                                                             {file.is_draft ? "Draft" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>
// // // //                                                     {file.title && (
// // // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // // //                                                             {file.title}
// // // //                                                         </div>
// // // //                                                     )}
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // // //                                                     <input
// // // //                                                         type="text"
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         maxLength={TITLE_MAX}
// // // //                                                         value={details.title}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // // //                                                         placeholder="Enter image title"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         rows="2"
// // // //                                                         maxLength={DESCRIPTION_MAX}
// // // //                                                         value={details.description}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // // //                                                         placeholder="Enter image description"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={details.alt_text}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveDetails(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={replaceInputId}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isBusy}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={file.url}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;




// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // // //     useEffect(() => {
// // // // //         let cancelled = false;
// // // // //         const createdObjectUrls = [];

// // // // //         const loadDraftPreviews = async () => {
// // // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // // //             if (drafts.length === 0) {
// // // // //                 setDraftPreviewUrls({});
// // // // //                 return;
// // // // //             }

// // // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // // //                 const folder = file.folder || "parent-child";
// // // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // // //                 try {
// // // // //                     const response = await api.get(
// // // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // // //                         {
// // // // //                             params: { folder },
// // // // //                             responseType: "blob",
// // // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                         }
// // // // //                     );
// // // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // // //                     createdObjectUrls.push(objectUrl);
// // // // //                     return [mediaKey, objectUrl];
// // // // //                 } catch (error) {
// // // // //                     console.error("Draft preview error:", error);
// // // // //                     return null;
// // // // //                 }
// // // // //             }));

// // // // //             if (cancelled) {
// // // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //                 return;
// // // // //             }

// // // // //             setDraftPreviewUrls(
// // // // //                 Object.fromEntries(entries.filter(Boolean))
// // // // //             );
// // // // //         };

// // // // //         loadDraftPreviews();

// // // // //         return () => {
// // // // //             cancelled = true;
// // // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //         };
// // // // //     }, [mediaFiles, getToken]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleToggleDraft = async (fileRecord) => {
// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const nextIsDraft = !fileRecord.is_draft;
// // // // //         const confirmed = window.confirm(
// // // // //             nextIsDraft
// // // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDraftUpdatingMediaKey(mediaKey);
// // // // //         try {
// // // // //             await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // // //                 { folder, is_draft: nextIsDraft },
// // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // //             );
// // // // //             toast.success(nextIsDraft
// // // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // // //                 : "Image published successfully.");
// // // // //             await fetchMedia();
// // // // //         } catch (error) {
// // // // //             console.error("Update Media Draft Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // // //         } finally {
// // // // //             setDraftUpdatingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // // //                                     const imagePreviewUrl = file.is_draft
// // // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // // //                                         : file.url;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={imagePreviewUrl}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // // //                                                         </span>
// // // // //                                                     </div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // // //                                                             onClick={() => handleToggleDraft(file)}
// // // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // // //                                                         >
// // // // //                                                             {isDraftUpdating
// // // // //                                                                 ? "Updating status..."
// // // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const TITLE_MAX = 255;
// // // // const DESCRIPTION_MAX = 1000;

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // //     title: "",
// // // //     description: "",
// // // // };

// // // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // // const buildDetails = (file) => ({
// // // //     alt_text: file.alt_text || "",
// // // //     title: file.title || "",
// // // //     description: file.description || "",
// // // // });

// // // // const getExtension = (name = "") => {
// // // //     const match = String(name).match(/\.[^.]+$/);
// // // //     return match ? match[0].toLowerCase() : "";
// // // // };

// // // // /**
// // // //  * Card thumbnail.
// // // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // // //  */
// // // // const MediaThumb = ({ file, alt, getToken }) => {
// // // //     const isDraft = !!file.is_draft;
// // // //     const folder = file.folder || "parent-child";
// // // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // // //     const [previewUrl, setPreviewUrl] = useState("");
// // // //     const [previewFailed, setPreviewFailed] = useState(false);

// // // //     useEffect(() => {
// // // //         if (!isDraft) {
// // // //             setPreviewUrl("");
// // // //             setPreviewFailed(false);
// // // //             return undefined;
// // // //         }

// // // //         let cancelled = false;
// // // //         let objectUrl = "";
// // // //         setPreviewUrl("");
// // // //         setPreviewFailed(false);

// // // //         api.get(
// // // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //             {
// // // //                 params: { folder },
// // // //                 responseType: "blob",
// // // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // // //             }
// // // //         )
// // // //             .then((response) => {
// // // //                 if (cancelled) return;
// // // //                 objectUrl = URL.createObjectURL(response.data);
// // // //                 setPreviewUrl(objectUrl);
// // // //             })
// // // //             .catch((error) => {
// // // //                 console.error("Draft preview error:", error);
// // // //                 if (!cancelled) setPreviewFailed(true);
// // // //             });

// // // //         return () => {
// // // //             cancelled = true;
// // // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // // //         };
// // // //     }, [isDraft, folder, file.filename, version, getToken]);

// // // //     if (isDraft && !previewUrl) {
// // // //         return (
// // // //             <span className="text-muted small">
// // // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // // //             </span>
// // // //         );
// // // //     }

// // // //     const src = isDraft
// // // //         ? previewUrl
// // // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // // //     return (
// // // //         <img
// // // //             src={src}
// // // //             alt={alt}
// // // //             style={{
// // // //                 maxHeight: "100%",
// // // //                 maxWidth: "100%",
// // // //                 objectFit: "contain",
// // // //                 opacity: isDraft ? 0.6 : 1,
// // // //             }}
// // // //             decoding="async"
// // // //             loading="lazy"
// // // //         />
// // // //     );
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingKey, setSavingKey] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // // //     const [detailDrafts, setDetailDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const authHeaders = useCallback(
// // // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // // //         [getToken]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setDetailDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // // //     const applyUpdatedMedia = useCallback((media) => {
// // // //         if (!media?.filename) return false;
// // // //         const key = getMediaKey(media);

// // // //         setMediaFiles((previous) => {
// // // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // // //             return exists
// // // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // // //                 : [media, ...previous];
// // // //         });
// // // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // // //         return true;
// // // //     }, []);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // // //         await navigator.clipboard.writeText(
// // // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // // //         );
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // // //         formData.append("title", uploadForm.title.trim());
// // // //         formData.append("description", uploadForm.description.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleDetailChange = (mediaKey, field, value) => {
// // // //         setDetailDrafts((prev) => ({
// // // //             ...prev,
// // // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // // //         }));
// // // //     };

// // // //     // Saves title, description and alt text together.
// // // //     const handleSaveDetails = async (file) => {
// // // //         const folder = file.folder || "parent-child";
// // // //         const mediaKey = getMediaKey(file);
// // // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // // //         const altText = (draft.alt_text || "").trim();
// // // //         const title = (draft.title || "").trim();
// // // //         const description = (draft.description || "").trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }
// // // //         if (title.length > TITLE_MAX) {
// // // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // // //             return;
// // // //         }
// // // //         if (description.length > DESCRIPTION_MAX) {
// // // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // // //             return;
// // // //         }

// // // //         setSavingKey(mediaKey);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // // //                 { alt_text: altText, title, description, folder },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Image details updated.");
// // // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Details Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // // //         } finally {
// // // //             setSavingKey("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         // The server keeps the same URL, so the new file must use the same format.
// // // //         const originalExt = getExtension(fileRecord.filename);
// // // //         const newExt = getExtension(file.name);
// // // //         if (originalExt && newExt && originalExt !== newExt) {
// // // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const mediaKey = getMediaKey(fileRecord);
// // // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");

// // // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // // //             const media = response.data?.media;
// // // //             if (media?.filename) {
// // // //                 setMediaFiles((previous) =>
// // // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // // //                 );
// // // //             } else {
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // // //             );
// // // //             setDetailDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[mediaKey];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue) ||
// // // //             file.title?.toLowerCase().includes(searchValue) ||
// // // //             file.description?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Title</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="title"
// // // //                                     maxLength={TITLE_MAX}
// // // //                                     placeholder="Enter image title"
// // // //                                     value={uploadForm.title}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Description</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="description"
// // // //                                     maxLength={DESCRIPTION_MAX}
// // // //                                     placeholder="Enter image description"
// // // //                                     value={uploadForm.description}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename, title, description or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isSaving = savingKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // // //                                     const replaceInputId = `replace-${mediaKey}`;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <MediaThumb
// // // //                                                         file={file}
// // // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // // //                                                         getToken={getToken}
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // // //                                                             {file.filename}
// // // //                                                         </h6>
// // // //                                                         <span
// // // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // // //                                                         >
// // // //                                                             {file.is_draft ? "Draft" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>
// // // //                                                     {file.title && (
// // // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // // //                                                             {file.title}
// // // //                                                         </div>
// // // //                                                     )}
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // // //                                                     <input
// // // //                                                         type="text"
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         maxLength={TITLE_MAX}
// // // //                                                         value={details.title}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // // //                                                         placeholder="Enter image title"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         rows="2"
// // // //                                                         maxLength={DESCRIPTION_MAX}
// // // //                                                         value={details.description}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // // //                                                         placeholder="Enter image description"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={details.alt_text}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveDetails(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={replaceInputId}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isBusy}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={file.url}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;




// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // //     useEffect(() => {
// // // //         let cancelled = false;
// // // //         const createdObjectUrls = [];

// // // //         const loadDraftPreviews = async () => {
// // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // //             if (drafts.length === 0) {
// // // //                 setDraftPreviewUrls({});
// // // //                 return;
// // // //             }

// // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // //                 const folder = file.folder || "parent-child";
// // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // //                 try {
// // // //                     const response = await api.get(
// // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //                         {
// // // //                             params: { folder },
// // // //                             responseType: "blob",
// // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // //                         }
// // // //                     );
// // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // //                     createdObjectUrls.push(objectUrl);
// // // //                     return [mediaKey, objectUrl];
// // // //                 } catch (error) {
// // // //                     console.error("Draft preview error:", error);
// // // //                     return null;
// // // //                 }
// // // //             }));

// // // //             if (cancelled) {
// // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //                 return;
// // // //             }

// // // //             setDraftPreviewUrls(
// // // //                 Object.fromEntries(entries.filter(Boolean))
// // // //             );
// // // //         };

// // // //         loadDraftPreviews();

// // // //         return () => {
// // // //             cancelled = true;
// // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //         };
// // // //     }, [mediaFiles, getToken]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");
// // // //             await fetchMedia();
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const imagePreviewUrl = file.is_draft
// // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // //                                         : file.url;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={imagePreviewUrl}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // "use client";

// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, isTrashRecord, inferMediaType } from "@/utils/cmsListFilters";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // const TITLE_MAX = 255;
// // // const DESCRIPTION_MAX = 1000;

// // // const initialUploadForm = {
// // //     file: null,
// // //     alt_text: "",
// // //     title: "",
// // //     description: "",
// // // };

// // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // const buildDetails = (file) => ({
// // //     alt_text: file.alt_text || "",
// // //     title: file.title || "",
// // //     description: file.description || "",
// // // });

// // // const getExtension = (name = "") => {
// // //     const match = String(name).match(/\.[^.]+$/);
// // //     return match ? match[0].toLowerCase() : "";
// // // };

// // // /**
// // //  * Card thumbnail.
// // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // //  */
// // // const MediaThumb = ({ file, alt, getToken }) => {
// // //     const isDraft = !!file.is_draft;
// // //     const folder = file.folder || "parent-child";
// // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // //     const [previewUrl, setPreviewUrl] = useState("");
// // //     const [previewFailed, setPreviewFailed] = useState(false);

// // //     useEffect(() => {
// // //         if (!isDraft) {
// // //             setPreviewUrl("");
// // //             setPreviewFailed(false);
// // //             return undefined;
// // //         }

// // //         let cancelled = false;
// // //         let objectUrl = "";
// // //         setPreviewUrl("");
// // //         setPreviewFailed(false);

// // //         api.get(
// // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // //             {
// // //                 params: { folder },
// // //                 responseType: "blob",
// // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // //             }
// // //         )
// // //             .then((response) => {
// // //                 if (cancelled) return;
// // //                 objectUrl = URL.createObjectURL(response.data);
// // //                 setPreviewUrl(objectUrl);
// // //             })
// // //             .catch((error) => {
// // //                 console.error("Draft preview error:", error);
// // //                 if (!cancelled) setPreviewFailed(true);
// // //             });

// // //         return () => {
// // //             cancelled = true;
// // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // //         };
// // //     }, [isDraft, folder, file.filename, version, getToken]);

// // //     if (isDraft && !previewUrl) {
// // //         return (
// // //             <span className="text-muted small">
// // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // //             </span>
// // //         );
// // //     }

// // //     const src = isDraft
// // //         ? previewUrl
// // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // //     return (
// // //         <img
// // //             src={src}
// // //             alt={alt}
// // //             style={{
// // //                 maxHeight: "100%",
// // //                 maxWidth: "100%",
// // //                 objectFit: "contain",
// // //                 opacity: isDraft ? 0.6 : 1,
// // //             }}
// // //             decoding="async"
// // //             loading="lazy"
// // //         />
// // //     );
// // // };

// // // const MediaLibrary = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);

// // //     const [mediaFiles, setMediaFiles] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [uploading, setUploading] = useState(false);
// // //     const [savingKey, setSavingKey] = useState("");
// // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [mediaFilters, setMediaFilters] = useState({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // //     const [detailDrafts, setDetailDrafts] = useState({});
// // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // //     const getToken = useCallback(
// // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // //         [authToken, user]
// // //     );

// // //     const authHeaders = useCallback(
// // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // //         [getToken]
// // //     );

// // //     const fetchMedia = useCallback(async () => {
// // //         setLoading(true);
// // //         try {
// // //             const response = await api.get("/cms-parent-child/media-library", {
// // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // //             });
// // //             const files = response.data || [];
// // //             setMediaFiles(files);
// // //             setDetailDrafts(
// // //                 files.reduce((accumulator, file) => {
// // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // //                     return accumulator;
// // //                 }, {})
// // //             );
// // //         } catch (err) {
// // //             console.error("Fetch Media Error:", err);
// // //             toast.error("Failed to load media library.");
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     }, [getToken]);

// // //     useEffect(() => {
// // //         fetchMedia();
// // //     }, [fetchMedia]);

// // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // //     const applyUpdatedMedia = useCallback((media) => {
// // //         if (!media?.filename) return false;
// // //         const key = getMediaKey(media);

// // //         setMediaFiles((previous) => {
// // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // //             return exists
// // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // //                 : [media, ...previous];
// // //         });
// // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // //         return true;
// // //     }, []);

// // //     const formatBytes = (bytes) => {
// // //         if (!bytes) return "0 Bytes";
// // //         const k = 1024;
// // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // //     };

// // //     const handleCopyUrl = async (url) => {
// // //         await navigator.clipboard.writeText(url);
// // //         toast.success("Image URL copied to clipboard.");
// // //     };

// // //     const handleCopyHtml = async (file) => {
// // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // //         await navigator.clipboard.writeText(
// // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // //         );
// // //         toast.success("Image HTML copied with alt text.");
// // //     };

// // //     const handleUploadFieldChange = (event) => {
// // //         const { name, value, files } = event.target;
// // //         if (name === "file") {
// // //             const selectedFile = files?.[0] || null;
// // //             setUploadForm((prev) => ({ ...prev, file: selectedFile }));
// // //             return;
// // //         }
// // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleUploadSubmit = async (event) => {
// // //         event.preventDefault();

// // //         if (!uploadForm.file) {
// // //             toast.error("Please choose an image to upload.");
// // //             return;
// // //         }

// // //         if (!uploadForm.file.type.startsWith("image/")) {
// // //             toast.error("Only image files are allowed.");
// // //             return;
// // //         }

// // //         if (!uploadForm.alt_text.trim()) {
// // //             toast.error("Alt text is mandatory before upload.");
// // //             return;
// // //         }

// // //         // A warning (not a hard limit): users may continue with large source images.
// // //         if (uploadForm.file.size > 1024 * 1024) {
// // //             const sizeMb = (uploadForm.file.size / (1024 * 1024)).toFixed(2);
// // //             const proceed = window.confirm(
// // //                 `This image is ${sizeMb} MB, which is larger than the recommended 1 MB.\n\nThe server will optimize it to WebP (maximum 2000 px wide) while preserving its aspect ratio. Continue with upload?`
// // //             );
// // //             if (!proceed) return;
// // //         }

// // //         setUploading(true);

// // //         const formData = new FormData();
// // //         formData.append("image", uploadForm.file);
// // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // //         formData.append("title", uploadForm.title.trim());
// // //         formData.append("description", uploadForm.description.trim());

// // //         try {
// // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${getToken()}`,
// // //                     "Content-Type": "multipart/form-data",
// // //                 }
// // //             });

// // //             if (response.status === 201 || response.status === 200) {
// // //                 toast.success("Image uploaded to media library.");
// // //                 setUploadForm(initialUploadForm);
// // //                 setUploadFieldKey((prev) => prev + 1);
// // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Upload Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // //         } finally {
// // //             setUploading(false);
// // //         }
// // //     };

// // //     const handleDetailChange = (mediaKey, field, value) => {
// // //         setDetailDrafts((prev) => ({
// // //             ...prev,
// // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // //         }));
// // //     };

// // //     // Saves title, description and alt text together.
// // //     const handleSaveDetails = async (file) => {
// // //         const folder = file.folder || "parent-child";
// // //         const mediaKey = getMediaKey(file);
// // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // //         const altText = (draft.alt_text || "").trim();
// // //         const title = (draft.title || "").trim();
// // //         const description = (draft.description || "").trim();

// // //         if (!altText) {
// // //             toast.error("Alt text is mandatory.");
// // //             return;
// // //         }
// // //         if (title.length > TITLE_MAX) {
// // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // //             return;
// // //         }
// // //         if (description.length > DESCRIPTION_MAX) {
// // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // //             return;
// // //         }

// // //         setSavingKey(mediaKey);

// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // //                 { alt_text: altText, title, description, folder },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );

// // //             if (response.status === 200) {
// // //                 toast.success("Image details updated.");
// // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Details Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // //         } finally {
// // //             setSavingKey("");
// // //         }
// // //     };

// // //     const handleReplaceImage = async (event, fileRecord) => {
// // //         const file = event.target.files?.[0];
// // //         if (!file) return;

// // //         if (!file.type.startsWith("image/")) {
// // //             toast.error("Please select a valid image file.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (file.size > 1024 * 1024) {
// // //             const proceed = window.confirm(
// // //                 `This replacement image is ${(file.size / (1024 * 1024)).toFixed(2)} MB, larger than the recommended 1 MB. The server will optimize it while keeping the existing image URL. Continue?`
// // //             );
// // //             if (!proceed) {
// // //                 event.target.value = null;
// // //                 return;
// // //             }
// // //         }

// // //         // The server keeps the same URL, so the new file must use the same format.
// // //         const originalExt = getExtension(fileRecord.filename);
// // //         const newExt = getExtension(file.name);
// // //         if (originalExt && newExt && originalExt !== newExt) {
// // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         const mediaKey = getMediaKey(fileRecord);
// // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // //         if (!activeAltText) {
// // //             toast.error("Add alt text before replacing the image.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // //             setUploading(true);

// // //             const formData = new FormData();
// // //             formData.append("image", file);
// // //             formData.append("alt_text", activeAltText);
// // //             formData.append("folder", fileRecord.folder || "parent-child");

// // //             try {
// // //                 const response = await api.post(
// // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // //                     formData,
// // //                     {
// // //                         headers: {
// // //                             Authorization: `Bearer ${getToken()}`,
// // //                             "Content-Type": "multipart/form-data",
// // //                         }
// // //                     }
// // //                 );

// // //                 if (response.status === 201 || response.status === 200) {
// // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //                 }
// // //             } catch (error) {
// // //                 console.error("Replacement Error:", error);
// // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // //             } finally {
// // //                 setUploading(false);
// // //                 event.target.value = null;
// // //             }
// // //         } else {
// // //             event.target.value = null;
// // //         }
// // //     };

// // //     const handleToggleDraft = async (fileRecord) => {
// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const nextIsDraft = !fileRecord.is_draft;
// // //         const confirmed = window.confirm(
// // //             nextIsDraft
// // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDraftUpdatingMediaKey(mediaKey);
// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // //                 { folder, is_draft: nextIsDraft },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );
// // //             toast.success(nextIsDraft
// // //                 ? "Image moved to Draft. The original file and page references were retained."
// // //                 : "Image published successfully.");

// // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // //             const media = response.data?.media;
// // //             if (media?.filename) {
// // //                 setMediaFiles((previous) =>
// // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // //                 );
// // //             } else {
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Media Draft Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // //         } finally {
// // //             setDraftUpdatingMediaKey("");
// // //         }
// // //     };

// // //     const handleDeleteMedia = async (fileRecord) => {
// // //         if (!isAdmin) {
// // //             toast.error("Only administrators can delete media files.");
// // //             return;
// // //         }

// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const confirmed = window.confirm(
// // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDeletingMediaKey(mediaKey);

// // //         try {
// // //             await api.delete(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // //                 {
// // //                     data: { folder },
// // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // //                 }
// // //             );

// // //             setMediaFiles((previous) =>
// // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // //             );
// // //             setDetailDrafts((previous) => {
// // //                 const next = { ...previous };
// // //                 delete next[mediaKey];
// // //                 return next;
// // //             });

// // //             toast.success("Image permanently deleted from the media library.");
// // //         } catch (error) {
// // //             console.error("Delete Media Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // //         } finally {
// // //             setDeletingMediaKey("");
// // //         }
// // //     };

// // //     const mediaTypeOptions = Array.from(new Set(mediaFiles.map((file) => inferMediaType(file)))).sort();
// // //     const mediaAuthorFields = ["author", "author_name", "uploaded_by", "created_by"];
// // //     const mediaCategoryFields = ["category", "category_name", "folder"];
// // //     const mediaAuthorOptions = getDistinctValues(mediaFiles, mediaAuthorFields);
// // //     const mediaCategoryOptions = getDistinctValues(mediaFiles, mediaCategoryFields);
// // //     const filteredMedia = mediaFiles.filter((file) => {
// // //         const searchValue = searchTerm.trim().toLocaleLowerCase();
// // //         const searchMatches = !searchValue || [file.filename, file.name, file.url, file.alt_text, file.title, file.description]
// // //             .filter(Boolean).join(" ").toLocaleLowerCase().includes(searchValue);
// // //         const fileStatus = isTrashRecord(file) ? "trash" : (file.is_draft || String(file.status || "").toLocaleLowerCase() === "draft" ? "draft" : "published");
// // //         const statusMatches = !mediaFilters.status || fileStatus === mediaFilters.status;
// // //         return searchMatches && statusMatches &&
// // //             (!mediaFilters.type || inferMediaType(file) === mediaFilters.type) &&
// // //             matchesFieldFilter(file, mediaAuthorFields, mediaFilters.author) &&
// // //             matchesFieldFilter(file, mediaCategoryFields, mediaFilters.category) &&
// // //             matchesDateRange(file, mediaFilters.dateFrom, mediaFilters.dateTo, ["created_at", "uploaded_at", "updated_at", "date"]);
// // //     });
// // //     const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
// // //     const resetMediaFilters = () => { setSearchTerm(""); setMediaFilters({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" }); };

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container-fluid my-5">
// // //                 <div className="card shadow-sm border-0 mb-4">
// // //                     <div className="card-body p-4">
// // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // //                             <div>
// // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // //                                 <p className="text-muted mb-0 small">
// // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // //                                 </p>
// // //                             </div>
// // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // //                         </div>

// // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // //                             <div className="col-lg-4 col-md-12">
// // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // //                                 <input
// // //                                     key={uploadFieldKey}
// // //                                     type="file"
// // //                                     className="form-control"
// // //                                     name="file"
// // //                                     accept="image/*"
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                                 {uploadForm.file && uploadForm.file.size > 1024 * 1024 && (
// // //                                     <div className="form-text text-warning" role="status">
// // //                                         Large image ({formatBytes(uploadForm.file.size)}). Recommended maximum: 1 MB. It will be optimized during upload.
// // //                                     </div>
// // //                                 )}
// // //                                 {uploadForm.file && uploadForm.file.size <= 1024 * 1024 && (
// // //                                     <div className="form-text text-muted">
// // //                                         Selected: {formatBytes(uploadForm.file.size)}. Images are converted to WebP on the server.
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Title</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="title"
// // //                                     maxLength={TITLE_MAX}
// // //                                     placeholder="Enter image title"
// // //                                     value={uploadForm.title}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Description</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="description"
// // //                                     maxLength={DESCRIPTION_MAX}
// // //                                     placeholder="Enter image description"
// // //                                     value={uploadForm.description}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-5 col-md-8">
// // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="alt_text"
// // //                                     placeholder="Describe the image for SEO and accessibility"
// // //                                     value={uploadForm.alt_text}
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-3 col-md-4">
// // //                                 <button
// // //                                     type="submit"
// // //                                     className="btn btn-primary w-100"
// // //                                     disabled={uploading}
// // //                                 >
// // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // //                                 </button>
// // //                             </div>
// // //                         </form>

// // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // //                         </div>
// // //                     </div>
// // //                 </div>

// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-body p-4">
// // //                         <div className="mb-4">
// // //                             <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
// // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // //                                 <span className="small text-muted">Showing {filteredMedia.length} of {mediaFiles.length} files</span>
// // //                             </div>
// // //                             <div className="row g-3 align-items-end">
// // //                                 <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option>{mediaTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
// // //                                 {mediaAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={mediaFilters.author} onChange={(event) => updateMediaFilter("author", event.target.value)}><option value="">All authors</option>{mediaAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                                 {mediaCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Folder</label><select className="form-select" value={mediaFilters.category} onChange={(event) => updateMediaFilter("category", event.target.value)}><option value="">All categories</option>{mediaCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
// // //                             </div>
// // //                         </div>

// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status"></div>
// // //                             </div>
// // //                         ) : (
// // //                             <div className="row g-4">
// // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // //                                     const folder = file.folder || "parent-child";
// // //                                     const mediaKey = `${folder}/${file.filename}`;
// // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // //                                     const isSaving = savingKey === mediaKey;
// // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // //                                     const replaceInputId = `replace-${mediaKey}`;

// // //                                     return (
// // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // //                                                 <div
// // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // //                                                 >
// // //                                                     <MediaThumb
// // //                                                         file={file}
// // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // //                                                         getToken={getToken}
// // //                                                     />
// // //                                                 </div>

// // //                                                 <div className="card-body p-3 d-flex flex-column">
// // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // //                                                             {file.filename}
// // //                                                         </h6>
// // //                                                         <span
// // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // //                                                         >
// // //                                                             {file.is_draft ? "Draft" : "Published"}
// // //                                                         </span>
// // //                                                     </div>
// // //                                                     {file.title && (
// // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // //                                                             {file.title}
// // //                                                         </div>
// // //                                                     )}
// // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // //                                                         <span>
// // //                                                             {formatBytes(file.size_bytes)}
// // //                                                             {file.width && file.height ? ` · ${file.width} × ${file.height}px` : ""}
// // //                                                         </span>
// // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // //                                                     </div>
// // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // //                                                     <input
// // //                                                         type="text"
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         maxLength={TITLE_MAX}
// // //                                                         value={details.title}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // //                                                         placeholder="Enter image title"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         rows="2"
// // //                                                         maxLength={DESCRIPTION_MAX}
// // //                                                         value={details.description}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // //                                                         placeholder="Enter image description"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-3"
// // //                                                         rows="3"
// // //                                                         value={details.alt_text}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // //                                                         placeholder="Describe this image"
// // //                                                     />

// // //                                                     <div className="d-grid gap-2 mt-auto">
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-primary"
// // //                                                             onClick={() => handleSaveDetails(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-secondary"
// // //                                                             onClick={() => handleCopyUrl(file.url)}
// // //                                                         >
// // //                                                             Copy URL
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-dark"
// // //                                                             onClick={() => handleCopyHtml(file)}
// // //                                                         >
// // //                                                             Copy HTML
// // //                                                         </button>

// // //                                                         <input
// // //                                                             type="file"
// // //                                                             id={replaceInputId}
// // //                                                             className="d-none"
// // //                                                             accept="image/*"
// // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // //                                                         />
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-primary"
// // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             Replace Image
// // //                                                         </button>

// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // //                                                             onClick={() => handleToggleDraft(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isDraftUpdating
// // //                                                                 ? "Updating status..."
// // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // //                                                         </button>

// // //                                                         {isAdmin && (
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-danger"
// // //                                                                 onClick={() => handleDeleteMedia(file)}
// // //                                                                 disabled={isBusy}
// // //                                                             >
// // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // //                                                             </button>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         </div>
// // //                                     );
// // //                                 }) : (
// // //                                     <div className="col-12 text-center py-5 text-muted">
// // //                                         <h4>No media files found.</h4>
// // //                                         <p>Upload a new image above or adjust your search.</p>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <style dangerouslySetInnerHTML={{ __html: `
// // //                 .group-hover-effect:hover {
// // //                     transform: translateY(-3px);
// // //                     transition: all 0.2s ease-in-out;
// // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // //                 }
// // //             ` }} />
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default MediaLibrary;




// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={file.url}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;




// // // // // "use client";

// // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // // const initialUploadForm = {
// // // // //     file: null,
// // // // //     alt_text: "",
// // // // // };

// // // // // const MediaLibrary = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { isAdmin } = getCmsAccess(user);

// // // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     const [uploading, setUploading] = useState(false);
// // // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // // //     const [searchTerm, setSearchTerm] = useState("");
// // // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // // //     const [altDrafts, setAltDrafts] = useState({});
// // // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // // //     const getToken = useCallback(
// // // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // // //         [authToken, user]
// // // // //     );

// // // // //     const fetchMedia = useCallback(async () => {
// // // // //         setLoading(true);
// // // // //         try {
// // // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // // //             });
// // // // //             const files = response.data || [];
// // // // //             setMediaFiles(files);
// // // // //             setAltDrafts(
// // // // //                 files.reduce((accumulator, file) => {
// // // // //                     accumulator[file.filename] = file.alt_text || "";
// // // // //                     return accumulator;
// // // // //                 }, {})
// // // // //             );
// // // // //         } catch (err) {
// // // // //             console.error("Fetch Media Error:", err);
// // // // //             toast.error("Failed to load media library.");
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [getToken]);

// // // // //     useEffect(() => {
// // // // //         fetchMedia();
// // // // //     }, [fetchMedia]);

// // // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // // //     useEffect(() => {
// // // // //         let cancelled = false;
// // // // //         const createdObjectUrls = [];

// // // // //         const loadDraftPreviews = async () => {
// // // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // // //             if (drafts.length === 0) {
// // // // //                 setDraftPreviewUrls({});
// // // // //                 return;
// // // // //             }

// // // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // // //                 const folder = file.folder || "parent-child";
// // // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // // //                 try {
// // // // //                     const response = await api.get(
// // // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // // //                         {
// // // // //                             params: { folder },
// // // // //                             responseType: "blob",
// // // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                         }
// // // // //                     );
// // // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // // //                     createdObjectUrls.push(objectUrl);
// // // // //                     return [mediaKey, objectUrl];
// // // // //                 } catch (error) {
// // // // //                     console.error("Draft preview error:", error);
// // // // //                     return null;
// // // // //                 }
// // // // //             }));

// // // // //             if (cancelled) {
// // // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //                 return;
// // // // //             }

// // // // //             setDraftPreviewUrls(
// // // // //                 Object.fromEntries(entries.filter(Boolean))
// // // // //             );
// // // // //         };

// // // // //         loadDraftPreviews();

// // // // //         return () => {
// // // // //             cancelled = true;
// // // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // // //         };
// // // // //     }, [mediaFiles, getToken]);

// // // // //     const formatBytes = (bytes) => {
// // // // //         if (!bytes) return "0 Bytes";
// // // // //         const k = 1024;
// // // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // // //     };

// // // // //     const handleCopyUrl = async (url) => {
// // // // //         await navigator.clipboard.writeText(url);
// // // // //         toast.success("Image URL copied to clipboard.");
// // // // //     };

// // // // //     const handleCopyHtml = async (file) => {
// // // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // // //         toast.success("Image HTML copied with alt text.");
// // // // //     };

// // // // //     const handleUploadFieldChange = (event) => {
// // // // //         const { name, value, files } = event.target;
// // // // //         if (name === "file") {
// // // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // // //             return;
// // // // //         }
// // // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleUploadSubmit = async (event) => {
// // // // //         event.preventDefault();

// // // // //         if (!uploadForm.file) {
// // // // //             toast.error("Please choose an image to upload.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // // //             toast.error("Only image files are allowed.");
// // // // //             return;
// // // // //         }

// // // // //         if (!uploadForm.alt_text.trim()) {
// // // // //             toast.error("Alt text is mandatory before upload.");
// // // // //             return;
// // // // //         }

// // // // //         setUploading(true);

// // // // //         const formData = new FormData();
// // // // //         formData.append("image", uploadForm.file);
// // // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // // //         try {
// // // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // // //                 headers: {
// // // // //                     Authorization: `Bearer ${getToken()}`,
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                 }
// // // // //             });

// // // // //             if (response.status === 201 || response.status === 200) {
// // // // //                 toast.success("Image uploaded to media library.");
// // // // //                 setUploadForm(initialUploadForm);
// // // // //                 setUploadFieldKey((prev) => prev + 1);
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Upload Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // // //         } finally {
// // // // //             setUploading(false);
// // // // //         }
// // // // //     };

// // // // //     const handleAltDraftChange = (filename, value) => {
// // // // //         setAltDrafts((prev) => ({
// // // // //             ...prev,
// // // // //             [filename]: value,
// // // // //         }));
// // // // //     };

// // // // //     const handleSaveAlt = async (filename, folder) => {
// // // // //         const altText = altDrafts[filename]?.trim();

// // // // //         if (!altText) {
// // // // //             toast.error("Alt text is mandatory.");
// // // // //             return;
// // // // //         }

// // // // //         setSavingAltFor(filename);

// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // // //                 }
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 toast.success("Alt text updated.");
// // // // //                 await fetchMedia();
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Update Alt Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // // //         } finally {
// // // // //             setSavingAltFor("");
// // // // //         }
// // // // //     };

// // // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // // //         const file = event.target.files?.[0];
// // // // //         if (!file) return;

// // // // //         if (!file.type.startsWith("image/")) {
// // // // //             toast.error("Please select a valid image file.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // // //         if (!activeAltText) {
// // // // //             toast.error("Add alt text before replacing the image.");
// // // // //             event.target.value = null;
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // // //             setUploading(true);

// // // // //             const formData = new FormData();
// // // // //             formData.append("image", file);
// // // // //             formData.append("alt_text", activeAltText);
// // // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // // //             try {
// // // // //                 const response = await api.post(
// // // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                     formData,
// // // // //                     {
// // // // //                         headers: {
// // // // //                             Authorization: `Bearer ${getToken()}`,
// // // // //                             "Content-Type": "multipart/form-data",
// // // // //                         }
// // // // //                     }
// // // // //                 );

// // // // //                 if (response.status === 201 || response.status === 200) {
// // // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // // //                     await fetchMedia();
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 console.error("Replacement Error:", error);
// // // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // // //             } finally {
// // // // //                 setUploading(false);
// // // // //                 event.target.value = null;
// // // // //             }
// // // // //         } else {
// // // // //             event.target.value = null;
// // // // //         }
// // // // //     };

// // // // //     const handleToggleDraft = async (fileRecord) => {
// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const nextIsDraft = !fileRecord.is_draft;
// // // // //         const confirmed = window.confirm(
// // // // //             nextIsDraft
// // // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDraftUpdatingMediaKey(mediaKey);
// // // // //         try {
// // // // //             await api.patch(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // // //                 { folder, is_draft: nextIsDraft },
// // // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // // //             );
// // // // //             toast.success(nextIsDraft
// // // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // // //                 : "Image published successfully.");
// // // // //             await fetchMedia();
// // // // //         } catch (error) {
// // // // //             console.error("Update Media Draft Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // // //         } finally {
// // // // //             setDraftUpdatingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const handleDeleteMedia = async (fileRecord) => {
// // // // //         if (!isAdmin) {
// // // // //             toast.error("Only administrators can delete media files.");
// // // // //             return;
// // // // //         }

// // // // //         const folder = fileRecord.folder || "parent-child";
// // // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // // //         const confirmed = window.confirm(
// // // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // // //         );

// // // // //         if (!confirmed) return;

// // // // //         setDeletingMediaKey(mediaKey);

// // // // //         try {
// // // // //             await api.delete(
// // // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // // //                 {
// // // // //                     data: { folder },
// // // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // // //                 }
// // // // //             );

// // // // //             setMediaFiles((previous) =>
// // // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // // //             );
// // // // //             setAltDrafts((previous) => {
// // // // //                 const next = { ...previous };
// // // // //                 delete next[fileRecord.filename];
// // // // //                 return next;
// // // // //             });

// // // // //             toast.success("Image permanently deleted from the media library.");
// // // // //         } catch (error) {
// // // // //             console.error("Delete Media Error:", error);
// // // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // // //         } finally {
// // // // //             setDeletingMediaKey("");
// // // // //         }
// // // // //     };

// // // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // // //         if (!searchValue) return true;

// // // // //         return (
// // // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // // //         );
// // // // //     });

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container-fluid my-5">
// // // // //                 <div className="card shadow-sm border-0 mb-4">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // // //                             <div>
// // // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // // //                                 <p className="text-muted mb-0 small">
// // // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // // //                                 </p>
// // // // //                             </div>
// // // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // // //                         </div>

// // // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-4 col-md-12">
// // // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // // //                                 <input
// // // // //                                     key={uploadFieldKey}
// // // // //                                     type="file"
// // // // //                                     className="form-control"
// // // // //                                     name="file"
// // // // //                                     accept="image/*"
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-5 col-md-8">
// // // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     name="alt_text"
// // // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // // //                                     value={uploadForm.alt_text}
// // // // //                                     onChange={handleUploadFieldChange}
// // // // //                                     required
// // // // //                                 />
// // // // //                             </div>
// // // // //                             <div className="col-lg-3 col-md-4">
// // // // //                                 <button
// // // // //                                     type="submit"
// // // // //                                     className="btn btn-primary w-100"
// // // // //                                     disabled={uploading}
// // // // //                                 >
// // // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </form>

// // // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 <div className="card shadow-sm border-0">
// // // // //                     <div className="card-body p-4">
// // // // //                         <div className="row g-3 align-items-center mb-4">
// // // // //                             <div className="col-md-6">
// // // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // // //                             </div>
// // // // //                             <div className="col-md-6">
// // // // //                                 <input
// // // // //                                     type="text"
// // // // //                                     className="form-control"
// // // // //                                     placeholder="Search by filename or alt text"
// // // // //                                     value={searchTerm}
// // // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // // //                                 />
// // // // //                             </div>
// // // // //                         </div>

// // // // //                         {loading ? (
// // // // //                             <div className="text-center py-5">
// // // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // // //                             </div>
// // // // //                         ) : (
// // // // //                             <div className="row g-4">
// // // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // // //                                     const folder = file.folder || "parent-child";
// // // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // // //                                     const imagePreviewUrl = file.is_draft
// // // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // // //                                         : file.url;

// // // // //                                     return (
// // // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // // //                                                 <div
// // // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // // //                                                 >
// // // // //                                                     <img
// // // // //                                                         src={imagePreviewUrl}
// // // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // // //                                                         decoding="async"
// // // // //                                                         loading="lazy"
// // // // //                                                     />
// // // // //                                                 </div>

// // // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // // //                                                         {file.filename}
// // // // //                                                     </h6>
// // // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // // //                                                     </div>
// // // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // // //                                                         </span>
// // // // //                                                     </div>

// // // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // // //                                                     <textarea
// // // // //                                                         className="form-control form-control-sm mb-3"
// // // // //                                                         rows="3"
// // // // //                                                         value={altDrafts[file.filename] || ""}
// // // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // // //                                                         placeholder="Describe this image"
// // // // //                                                     />

// // // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-primary"
// // // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // // //                                                         >
// // // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // // //                                                         >
// // // // //                                                             Copy URL
// // // // //                                                         </button>
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-outline-dark"
// // // // //                                                             onClick={() => handleCopyHtml(file)}
// // // // //                                                         >
// // // // //                                                             Copy HTML
// // // // //                                                         </button>

// // // // //                                                         <input
// // // // //                                                             type="file"
// // // // //                                                             id={`replace-${index}`}
// // // // //                                                             className="d-none"
// // // // //                                                             accept="image/*"
// // // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // // //                                                         />
// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className="btn btn-sm btn-primary"
// // // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // // //                                                             disabled={uploading || isDeleting}
// // // // //                                                         >
// // // // //                                                             Replace Image
// // // // //                                                         </button>

// // // // //                                                         <button
// // // // //                                                             type="button"
// // // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // // //                                                             onClick={() => handleToggleDraft(file)}
// // // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // // //                                                         >
// // // // //                                                             {isDraftUpdating
// // // // //                                                                 ? "Updating status..."
// // // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // // //                                                         </button>

// // // // //                                                         {isAdmin && (
// // // // //                                                             <button
// // // // //                                                                 type="button"
// // // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // // //                                                                 disabled={isDeleting || uploading}
// // // // //                                                             >
// // // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // // //                                                             </button>
// // // // //                                                         )}
// // // // //                                                     </div>
// // // // //                                                 </div>
// // // // //                                             </div>
// // // // //                                         </div>
// // // // //                                     );
// // // // //                                 }) : (
// // // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // // //                                         <h4>No media files found.</h4>
// // // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // // //                                     </div>
// // // // //                                 )}
// // // // //                             </div>
// // // // //                         )}
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // // //                 .group-hover-effect:hover {
// // // // //                     transform: translateY(-3px);
// // // // //                     transition: all 0.2s ease-in-out;
// // // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // // //                 }
// // // // //             ` }} />
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const TITLE_MAX = 255;
// // // // const DESCRIPTION_MAX = 1000;

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // //     title: "",
// // // //     description: "",
// // // // };

// // // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // // const buildDetails = (file) => ({
// // // //     alt_text: file.alt_text || "",
// // // //     title: file.title || "",
// // // //     description: file.description || "",
// // // // });

// // // // const getExtension = (name = "") => {
// // // //     const match = String(name).match(/\.[^.]+$/);
// // // //     return match ? match[0].toLowerCase() : "";
// // // // };

// // // // /**
// // // //  * Card thumbnail.
// // // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // // //  */
// // // // const MediaThumb = ({ file, alt, getToken }) => {
// // // //     const isDraft = !!file.is_draft;
// // // //     const folder = file.folder || "parent-child";
// // // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // // //     const [previewUrl, setPreviewUrl] = useState("");
// // // //     const [previewFailed, setPreviewFailed] = useState(false);

// // // //     useEffect(() => {
// // // //         if (!isDraft) {
// // // //             setPreviewUrl("");
// // // //             setPreviewFailed(false);
// // // //             return undefined;
// // // //         }

// // // //         let cancelled = false;
// // // //         let objectUrl = "";
// // // //         setPreviewUrl("");
// // // //         setPreviewFailed(false);

// // // //         api.get(
// // // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //             {
// // // //                 params: { folder },
// // // //                 responseType: "blob",
// // // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // // //             }
// // // //         )
// // // //             .then((response) => {
// // // //                 if (cancelled) return;
// // // //                 objectUrl = URL.createObjectURL(response.data);
// // // //                 setPreviewUrl(objectUrl);
// // // //             })
// // // //             .catch((error) => {
// // // //                 console.error("Draft preview error:", error);
// // // //                 if (!cancelled) setPreviewFailed(true);
// // // //             });

// // // //         return () => {
// // // //             cancelled = true;
// // // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // // //         };
// // // //     }, [isDraft, folder, file.filename, version, getToken]);

// // // //     if (isDraft && !previewUrl) {
// // // //         return (
// // // //             <span className="text-muted small">
// // // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // // //             </span>
// // // //         );
// // // //     }

// // // //     const src = isDraft
// // // //         ? previewUrl
// // // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // // //     return (
// // // //         <img
// // // //             src={src}
// // // //             alt={alt}
// // // //             style={{
// // // //                 maxHeight: "100%",
// // // //                 maxWidth: "100%",
// // // //                 objectFit: "contain",
// // // //                 opacity: isDraft ? 0.6 : 1,
// // // //             }}
// // // //             decoding="async"
// // // //             loading="lazy"
// // // //         />
// // // //     );
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingKey, setSavingKey] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // // //     const [detailDrafts, setDetailDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const authHeaders = useCallback(
// // // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // // //         [getToken]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setDetailDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // // //     const applyUpdatedMedia = useCallback((media) => {
// // // //         if (!media?.filename) return false;
// // // //         const key = getMediaKey(media);

// // // //         setMediaFiles((previous) => {
// // // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // // //             return exists
// // // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // // //                 : [media, ...previous];
// // // //         });
// // // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // // //         return true;
// // // //     }, []);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // // //         await navigator.clipboard.writeText(
// // // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // // //         );
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // // //         formData.append("title", uploadForm.title.trim());
// // // //         formData.append("description", uploadForm.description.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleDetailChange = (mediaKey, field, value) => {
// // // //         setDetailDrafts((prev) => ({
// // // //             ...prev,
// // // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // // //         }));
// // // //     };

// // // //     // Saves title, description and alt text together.
// // // //     const handleSaveDetails = async (file) => {
// // // //         const folder = file.folder || "parent-child";
// // // //         const mediaKey = getMediaKey(file);
// // // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // // //         const altText = (draft.alt_text || "").trim();
// // // //         const title = (draft.title || "").trim();
// // // //         const description = (draft.description || "").trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }
// // // //         if (title.length > TITLE_MAX) {
// // // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // // //             return;
// // // //         }
// // // //         if (description.length > DESCRIPTION_MAX) {
// // // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // // //             return;
// // // //         }

// // // //         setSavingKey(mediaKey);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // // //                 { alt_text: altText, title, description, folder },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Image details updated.");
// // // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Details Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // // //         } finally {
// // // //             setSavingKey("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         // The server keeps the same URL, so the new file must use the same format.
// // // //         const originalExt = getExtension(fileRecord.filename);
// // // //         const newExt = getExtension(file.name);
// // // //         if (originalExt && newExt && originalExt !== newExt) {
// // // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const mediaKey = getMediaKey(fileRecord);
// // // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");

// // // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // // //             const media = response.data?.media;
// // // //             if (media?.filename) {
// // // //                 setMediaFiles((previous) =>
// // // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // // //                 );
// // // //             } else {
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // // //             );
// // // //             setDetailDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[mediaKey];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue) ||
// // // //             file.title?.toLowerCase().includes(searchValue) ||
// // // //             file.description?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Title</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="title"
// // // //                                     maxLength={TITLE_MAX}
// // // //                                     placeholder="Enter image title"
// // // //                                     value={uploadForm.title}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-4 col-md-6">
// // // //                                 <label className="form-label fw-semibold">Image Description</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="description"
// // // //                                     maxLength={DESCRIPTION_MAX}
// // // //                                     placeholder="Enter image description"
// // // //                                     value={uploadForm.description}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename, title, description or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isSaving = savingKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // // //                                     const replaceInputId = `replace-${mediaKey}`;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <MediaThumb
// // // //                                                         file={file}
// // // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // // //                                                         getToken={getToken}
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // // //                                                             {file.filename}
// // // //                                                         </h6>
// // // //                                                         <span
// // // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // // //                                                         >
// // // //                                                             {file.is_draft ? "Draft" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>
// // // //                                                     {file.title && (
// // // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // // //                                                             {file.title}
// // // //                                                         </div>
// // // //                                                     )}
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // // //                                                     <input
// // // //                                                         type="text"
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         maxLength={TITLE_MAX}
// // // //                                                         value={details.title}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // // //                                                         placeholder="Enter image title"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-2"
// // // //                                                         rows="2"
// // // //                                                         maxLength={DESCRIPTION_MAX}
// // // //                                                         value={details.description}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // // //                                                         placeholder="Enter image description"
// // // //                                                     />

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={details.alt_text}
// // // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveDetails(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={replaceInputId}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isBusy}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isBusy}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={file.url}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;




// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // //     useEffect(() => {
// // // //         let cancelled = false;
// // // //         const createdObjectUrls = [];

// // // //         const loadDraftPreviews = async () => {
// // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // //             if (drafts.length === 0) {
// // // //                 setDraftPreviewUrls({});
// // // //                 return;
// // // //             }

// // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // //                 const folder = file.folder || "parent-child";
// // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // //                 try {
// // // //                     const response = await api.get(
// // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //                         {
// // // //                             params: { folder },
// // // //                             responseType: "blob",
// // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // //                         }
// // // //                     );
// // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // //                     createdObjectUrls.push(objectUrl);
// // // //                     return [mediaKey, objectUrl];
// // // //                 } catch (error) {
// // // //                     console.error("Draft preview error:", error);
// // // //                     return null;
// // // //                 }
// // // //             }));

// // // //             if (cancelled) {
// // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //                 return;
// // // //             }

// // // //             setDraftPreviewUrls(
// // // //                 Object.fromEntries(entries.filter(Boolean))
// // // //             );
// // // //         };

// // // //         loadDraftPreviews();

// // // //         return () => {
// // // //             cancelled = true;
// // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //         };
// // // //     }, [mediaFiles, getToken]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");
// // // //             await fetchMedia();
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const imagePreviewUrl = file.is_draft
// // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // //                                         : file.url;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={imagePreviewUrl}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // "use client";

// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, isTrashRecord, inferMediaType } from "@/utils/cmsListFilters";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // const TITLE_MAX = 255;
// // // const DESCRIPTION_MAX = 1000;

// // // const initialUploadForm = {
// // //     file: null,
// // //     alt_text: "",
// // //     title: "",
// // //     description: "",
// // // };

// // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // const buildDetails = (file) => ({
// // //     alt_text: file.alt_text || "",
// // //     title: file.title || "",
// // //     description: file.description || "",
// // // });

// // // const getExtension = (name = "") => {
// // //     const match = String(name).match(/\.[^.]+$/);
// // //     return match ? match[0].toLowerCase() : "";
// // // };

// // // /**
// // //  * Card thumbnail.
// // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // //  */
// // // const MediaThumb = ({ file, alt, getToken }) => {
// // //     const isDraft = !!file.is_draft;
// // //     const folder = file.folder || "parent-child";
// // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // //     const [previewUrl, setPreviewUrl] = useState("");
// // //     const [previewFailed, setPreviewFailed] = useState(false);

// // //     useEffect(() => {
// // //         if (!isDraft) {
// // //             setPreviewUrl("");
// // //             setPreviewFailed(false);
// // //             return undefined;
// // //         }

// // //         let cancelled = false;
// // //         let objectUrl = "";
// // //         setPreviewUrl("");
// // //         setPreviewFailed(false);

// // //         api.get(
// // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // //             {
// // //                 params: { folder },
// // //                 responseType: "blob",
// // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // //             }
// // //         )
// // //             .then((response) => {
// // //                 if (cancelled) return;
// // //                 objectUrl = URL.createObjectURL(response.data);
// // //                 setPreviewUrl(objectUrl);
// // //             })
// // //             .catch((error) => {
// // //                 console.error("Draft preview error:", error);
// // //                 if (!cancelled) setPreviewFailed(true);
// // //             });

// // //         return () => {
// // //             cancelled = true;
// // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // //         };
// // //     }, [isDraft, folder, file.filename, version, getToken]);

// // //     if (isDraft && !previewUrl) {
// // //         return (
// // //             <span className="text-muted small">
// // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // //             </span>
// // //         );
// // //     }

// // //     const src = isDraft
// // //         ? previewUrl
// // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // //     return (
// // //         <img
// // //             src={src}
// // //             alt={alt}
// // //             style={{
// // //                 maxHeight: "100%",
// // //                 maxWidth: "100%",
// // //                 objectFit: "contain",
// // //                 opacity: isDraft ? 0.6 : 1,
// // //             }}
// // //             decoding="async"
// // //             loading="lazy"
// // //         />
// // //     );
// // // };

// // // const MediaLibrary = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);

// // //     const [mediaFiles, setMediaFiles] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [uploading, setUploading] = useState(false);
// // //     const [savingKey, setSavingKey] = useState("");
// // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [mediaFilters, setMediaFilters] = useState({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // //     const [detailDrafts, setDetailDrafts] = useState({});
// // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // //     const getToken = useCallback(
// // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // //         [authToken, user]
// // //     );

// // //     const authHeaders = useCallback(
// // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // //         [getToken]
// // //     );

// // //     const fetchMedia = useCallback(async () => {
// // //         setLoading(true);
// // //         try {
// // //             const response = await api.get("/cms-parent-child/media-library", {
// // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // //             });
// // //             const files = response.data || [];
// // //             setMediaFiles(files);
// // //             setDetailDrafts(
// // //                 files.reduce((accumulator, file) => {
// // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // //                     return accumulator;
// // //                 }, {})
// // //             );
// // //         } catch (err) {
// // //             console.error("Fetch Media Error:", err);
// // //             toast.error("Failed to load media library.");
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     }, [getToken]);

// // //     useEffect(() => {
// // //         fetchMedia();
// // //     }, [fetchMedia]);

// // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // //     const applyUpdatedMedia = useCallback((media) => {
// // //         if (!media?.filename) return false;
// // //         const key = getMediaKey(media);

// // //         setMediaFiles((previous) => {
// // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // //             return exists
// // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // //                 : [media, ...previous];
// // //         });
// // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // //         return true;
// // //     }, []);

// // //     const formatBytes = (bytes) => {
// // //         if (!bytes) return "0 Bytes";
// // //         const k = 1024;
// // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // //     };

// // //     const handleCopyUrl = async (url) => {
// // //         await navigator.clipboard.writeText(url);
// // //         toast.success("Image URL copied to clipboard.");
// // //     };

// // //     const handleCopyHtml = async (file) => {
// // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // //         await navigator.clipboard.writeText(
// // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // //         );
// // //         toast.success("Image HTML copied with alt text.");
// // //     };

// // //     const handleUploadFieldChange = (event) => {
// // //         const { name, value, files } = event.target;
// // //         if (name === "file") {
// // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // //             return;
// // //         }
// // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleUploadSubmit = async (event) => {
// // //         event.preventDefault();

// // //         if (!uploadForm.file) {
// // //             toast.error("Please choose an image to upload.");
// // //             return;
// // //         }

// // //         if (!uploadForm.file.type.startsWith("image/")) {
// // //             toast.error("Only image files are allowed.");
// // //             return;
// // //         }

// // //         if (!uploadForm.alt_text.trim()) {
// // //             toast.error("Alt text is mandatory before upload.");
// // //             return;
// // //         }

// // //         setUploading(true);

// // //         const formData = new FormData();
// // //         formData.append("image", uploadForm.file);
// // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // //         formData.append("title", uploadForm.title.trim());
// // //         formData.append("description", uploadForm.description.trim());

// // //         try {
// // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${getToken()}`,
// // //                     "Content-Type": "multipart/form-data",
// // //                 }
// // //             });

// // //             if (response.status === 201 || response.status === 200) {
// // //                 toast.success("Image uploaded to media library.");
// // //                 setUploadForm(initialUploadForm);
// // //                 setUploadFieldKey((prev) => prev + 1);
// // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Upload Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // //         } finally {
// // //             setUploading(false);
// // //         }
// // //     };

// // //     const handleDetailChange = (mediaKey, field, value) => {
// // //         setDetailDrafts((prev) => ({
// // //             ...prev,
// // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // //         }));
// // //     };

// // //     // Saves title, description and alt text together.
// // //     const handleSaveDetails = async (file) => {
// // //         const folder = file.folder || "parent-child";
// // //         const mediaKey = getMediaKey(file);
// // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // //         const altText = (draft.alt_text || "").trim();
// // //         const title = (draft.title || "").trim();
// // //         const description = (draft.description || "").trim();

// // //         if (!altText) {
// // //             toast.error("Alt text is mandatory.");
// // //             return;
// // //         }
// // //         if (title.length > TITLE_MAX) {
// // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // //             return;
// // //         }
// // //         if (description.length > DESCRIPTION_MAX) {
// // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // //             return;
// // //         }

// // //         setSavingKey(mediaKey);

// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // //                 { alt_text: altText, title, description, folder },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );

// // //             if (response.status === 200) {
// // //                 toast.success("Image details updated.");
// // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Details Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // //         } finally {
// // //             setSavingKey("");
// // //         }
// // //     };

// // //     const handleReplaceImage = async (event, fileRecord) => {
// // //         const file = event.target.files?.[0];
// // //         if (!file) return;

// // //         if (!file.type.startsWith("image/")) {
// // //             toast.error("Please select a valid image file.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         // The server keeps the same URL, so the new file must use the same format.
// // //         const originalExt = getExtension(fileRecord.filename);
// // //         const newExt = getExtension(file.name);
// // //         if (originalExt && newExt && originalExt !== newExt) {
// // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         const mediaKey = getMediaKey(fileRecord);
// // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // //         if (!activeAltText) {
// // //             toast.error("Add alt text before replacing the image.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // //             setUploading(true);

// // //             const formData = new FormData();
// // //             formData.append("image", file);
// // //             formData.append("alt_text", activeAltText);
// // //             formData.append("folder", fileRecord.folder || "parent-child");

// // //             try {
// // //                 const response = await api.post(
// // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // //                     formData,
// // //                     {
// // //                         headers: {
// // //                             Authorization: `Bearer ${getToken()}`,
// // //                             "Content-Type": "multipart/form-data",
// // //                         }
// // //                     }
// // //                 );

// // //                 if (response.status === 201 || response.status === 200) {
// // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //                 }
// // //             } catch (error) {
// // //                 console.error("Replacement Error:", error);
// // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // //             } finally {
// // //                 setUploading(false);
// // //                 event.target.value = null;
// // //             }
// // //         } else {
// // //             event.target.value = null;
// // //         }
// // //     };

// // //     const handleToggleDraft = async (fileRecord) => {
// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const nextIsDraft = !fileRecord.is_draft;
// // //         const confirmed = window.confirm(
// // //             nextIsDraft
// // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDraftUpdatingMediaKey(mediaKey);
// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // //                 { folder, is_draft: nextIsDraft },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );
// // //             toast.success(nextIsDraft
// // //                 ? "Image moved to Draft. The original file and page references were retained."
// // //                 : "Image published successfully.");

// // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // //             const media = response.data?.media;
// // //             if (media?.filename) {
// // //                 setMediaFiles((previous) =>
// // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // //                 );
// // //             } else {
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Media Draft Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // //         } finally {
// // //             setDraftUpdatingMediaKey("");
// // //         }
// // //     };

// // //     const handleDeleteMedia = async (fileRecord) => {
// // //         if (!isAdmin) {
// // //             toast.error("Only administrators can delete media files.");
// // //             return;
// // //         }

// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const confirmed = window.confirm(
// // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDeletingMediaKey(mediaKey);

// // //         try {
// // //             await api.delete(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // //                 {
// // //                     data: { folder },
// // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // //                 }
// // //             );

// // //             setMediaFiles((previous) =>
// // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // //             );
// // //             setDetailDrafts((previous) => {
// // //                 const next = { ...previous };
// // //                 delete next[mediaKey];
// // //                 return next;
// // //             });

// // //             toast.success("Image permanently deleted from the media library.");
// // //         } catch (error) {
// // //             console.error("Delete Media Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // //         } finally {
// // //             setDeletingMediaKey("");
// // //         }
// // //     };

// // //     const mediaTypeOptions = Array.from(new Set(mediaFiles.map((file) => inferMediaType(file)))).sort();
// // //     const mediaAuthorFields = ["author", "author_name", "uploaded_by", "created_by"];
// // //     const mediaCategoryFields = ["category", "category_name", "folder"];
// // //     const mediaAuthorOptions = getDistinctValues(mediaFiles, mediaAuthorFields);
// // //     const mediaCategoryOptions = getDistinctValues(mediaFiles, mediaCategoryFields);
// // //     const filteredMedia = mediaFiles.filter((file) => {
// // //         const searchValue = searchTerm.trim().toLocaleLowerCase();
// // //         const searchMatches = !searchValue || [file.filename, file.name, file.url, file.alt_text, file.title, file.description]
// // //             .filter(Boolean).join(" ").toLocaleLowerCase().includes(searchValue);
// // //         const fileStatus = isTrashRecord(file) ? "trash" : (file.is_draft || String(file.status || "").toLocaleLowerCase() === "draft" ? "draft" : "published");
// // //         const statusMatches = !mediaFilters.status || fileStatus === mediaFilters.status;
// // //         return searchMatches && statusMatches &&
// // //             (!mediaFilters.type || inferMediaType(file) === mediaFilters.type) &&
// // //             matchesFieldFilter(file, mediaAuthorFields, mediaFilters.author) &&
// // //             matchesFieldFilter(file, mediaCategoryFields, mediaFilters.category) &&
// // //             matchesDateRange(file, mediaFilters.dateFrom, mediaFilters.dateTo, ["created_at", "uploaded_at", "updated_at", "date"]);
// // //     });
// // //     const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
// // //     const resetMediaFilters = () => { setSearchTerm(""); setMediaFilters({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" }); };

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container-fluid my-5">
// // //                 <div className="card shadow-sm border-0 mb-4">
// // //                     <div className="card-body p-4">
// // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // //                             <div>
// // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // //                                 <p className="text-muted mb-0 small">
// // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // //                                 </p>
// // //                             </div>
// // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // //                         </div>

// // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // //                             <div className="col-lg-4 col-md-12">
// // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // //                                 <input
// // //                                     key={uploadFieldKey}
// // //                                     type="file"
// // //                                     className="form-control"
// // //                                     name="file"
// // //                                     accept="image/*"
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Title</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="title"
// // //                                     maxLength={TITLE_MAX}
// // //                                     placeholder="Enter image title"
// // //                                     value={uploadForm.title}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Description</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="description"
// // //                                     maxLength={DESCRIPTION_MAX}
// // //                                     placeholder="Enter image description"
// // //                                     value={uploadForm.description}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-5 col-md-8">
// // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="alt_text"
// // //                                     placeholder="Describe the image for SEO and accessibility"
// // //                                     value={uploadForm.alt_text}
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-3 col-md-4">
// // //                                 <button
// // //                                     type="submit"
// // //                                     className="btn btn-primary w-100"
// // //                                     disabled={uploading}
// // //                                 >
// // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // //                                 </button>
// // //                             </div>
// // //                         </form>

// // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // //                         </div>
// // //                     </div>
// // //                 </div>

// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-body p-4">
// // //                         <div className="mb-4">
// // //                             <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
// // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // //                                 <span className="small text-muted">Showing {filteredMedia.length} of {mediaFiles.length} files</span>
// // //                             </div>
// // //                             <div className="row g-3 align-items-end">
// // //                                 <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option>{mediaTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
// // //                                 {mediaAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={mediaFilters.author} onChange={(event) => updateMediaFilter("author", event.target.value)}><option value="">All authors</option>{mediaAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                                 {mediaCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Folder</label><select className="form-select" value={mediaFilters.category} onChange={(event) => updateMediaFilter("category", event.target.value)}><option value="">All categories</option>{mediaCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
// // //                                 <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
// // //                             </div>
// // //                         </div>

// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status"></div>
// // //                             </div>
// // //                         ) : (
// // //                             <div className="row g-4">
// // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // //                                     const folder = file.folder || "parent-child";
// // //                                     const mediaKey = `${folder}/${file.filename}`;
// // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // //                                     const isSaving = savingKey === mediaKey;
// // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // //                                     const replaceInputId = `replace-${mediaKey}`;

// // //                                     return (
// // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // //                                                 <div
// // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // //                                                 >
// // //                                                     <MediaThumb
// // //                                                         file={file}
// // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // //                                                         getToken={getToken}
// // //                                                     />
// // //                                                 </div>

// // //                                                 <div className="card-body p-3 d-flex flex-column">
// // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // //                                                             {file.filename}
// // //                                                         </h6>
// // //                                                         <span
// // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // //                                                         >
// // //                                                             {file.is_draft ? "Draft" : "Published"}
// // //                                                         </span>
// // //                                                     </div>
// // //                                                     {file.title && (
// // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // //                                                             {file.title}
// // //                                                         </div>
// // //                                                     )}
// // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // //                                                     </div>
// // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // //                                                     <input
// // //                                                         type="text"
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         maxLength={TITLE_MAX}
// // //                                                         value={details.title}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // //                                                         placeholder="Enter image title"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         rows="2"
// // //                                                         maxLength={DESCRIPTION_MAX}
// // //                                                         value={details.description}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // //                                                         placeholder="Enter image description"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-3"
// // //                                                         rows="3"
// // //                                                         value={details.alt_text}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // //                                                         placeholder="Describe this image"
// // //                                                     />

// // //                                                     <div className="d-grid gap-2 mt-auto">
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-primary"
// // //                                                             onClick={() => handleSaveDetails(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-secondary"
// // //                                                             onClick={() => handleCopyUrl(file.url)}
// // //                                                         >
// // //                                                             Copy URL
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-dark"
// // //                                                             onClick={() => handleCopyHtml(file)}
// // //                                                         >
// // //                                                             Copy HTML
// // //                                                         </button>

// // //                                                         <input
// // //                                                             type="file"
// // //                                                             id={replaceInputId}
// // //                                                             className="d-none"
// // //                                                             accept="image/*"
// // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // //                                                         />
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-primary"
// // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             Replace Image
// // //                                                         </button>

// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // //                                                             onClick={() => handleToggleDraft(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isDraftUpdating
// // //                                                                 ? "Updating status..."
// // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // //                                                         </button>

// // //                                                         {isAdmin && (
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-danger"
// // //                                                                 onClick={() => handleDeleteMedia(file)}
// // //                                                                 disabled={isBusy}
// // //                                                             >
// // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // //                                                             </button>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         </div>
// // //                                     );
// // //                                 }) : (
// // //                                     <div className="col-12 text-center py-5 text-muted">
// // //                                         <h4>No media files found.</h4>
// // //                                         <p>Upload a new image above or adjust your search.</p>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <style dangerouslySetInnerHTML={{ __html: `
// // //                 .group-hover-effect:hover {
// // //                     transform: translateY(-3px);
// // //                     transition: all 0.2s ease-in-out;
// // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // //                 }
// // //             ` }} />
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default MediaLibrary;



// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={file.url}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;




// // // // "use client";

// // // // import React, { useState, useEffect, useCallback } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { toast } from "react-toastify";
// // // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // // const initialUploadForm = {
// // // //     file: null,
// // // //     alt_text: "",
// // // // };

// // // // const MediaLibrary = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { isAdmin } = getCmsAccess(user);

// // // //     const [mediaFiles, setMediaFiles] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [uploading, setUploading] = useState(false);
// // // //     const [savingAltFor, setSavingAltFor] = useState("");
// // // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // // //     const [altDrafts, setAltDrafts] = useState({});
// // // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // // //     const getToken = useCallback(
// // // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // // //         [authToken, user]
// // // //     );

// // // //     const fetchMedia = useCallback(async () => {
// // // //         setLoading(true);
// // // //         try {
// // // //             const response = await api.get("/cms-parent-child/media-library", {
// // // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // // //             });
// // // //             const files = response.data || [];
// // // //             setMediaFiles(files);
// // // //             setAltDrafts(
// // // //                 files.reduce((accumulator, file) => {
// // // //                     accumulator[file.filename] = file.alt_text || "";
// // // //                     return accumulator;
// // // //                 }, {})
// // // //             );
// // // //         } catch (err) {
// // // //             console.error("Fetch Media Error:", err);
// // // //             toast.error("Failed to load media library.");
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     }, [getToken]);

// // // //     useEffect(() => {
// // // //         fetchMedia();
// // // //     }, [fetchMedia]);

// // // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // // //     // original bytes through the authenticated CMS preview endpoint so the
// // // //     // Media Library can continue showing thumbnails to authorized editors.
// // // //     useEffect(() => {
// // // //         let cancelled = false;
// // // //         const createdObjectUrls = [];

// // // //         const loadDraftPreviews = async () => {
// // // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // // //             if (drafts.length === 0) {
// // // //                 setDraftPreviewUrls({});
// // // //                 return;
// // // //             }

// // // //             const entries = await Promise.all(drafts.map(async (file) => {
// // // //                 const folder = file.folder || "parent-child";
// // // //                 const mediaKey = `${folder}/${file.filename}`;
// // // //                 try {
// // // //                     const response = await api.get(
// // // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // // //                         {
// // // //                             params: { folder },
// // // //                             responseType: "blob",
// // // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // // //                         }
// // // //                     );
// // // //                     const objectUrl = URL.createObjectURL(response.data);
// // // //                     createdObjectUrls.push(objectUrl);
// // // //                     return [mediaKey, objectUrl];
// // // //                 } catch (error) {
// // // //                     console.error("Draft preview error:", error);
// // // //                     return null;
// // // //                 }
// // // //             }));

// // // //             if (cancelled) {
// // // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //                 return;
// // // //             }

// // // //             setDraftPreviewUrls(
// // // //                 Object.fromEntries(entries.filter(Boolean))
// // // //             );
// // // //         };

// // // //         loadDraftPreviews();

// // // //         return () => {
// // // //             cancelled = true;
// // // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // // //         };
// // // //     }, [mediaFiles, getToken]);

// // // //     const formatBytes = (bytes) => {
// // // //         if (!bytes) return "0 Bytes";
// // // //         const k = 1024;
// // // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // // //     };

// // // //     const handleCopyUrl = async (url) => {
// // // //         await navigator.clipboard.writeText(url);
// // // //         toast.success("Image URL copied to clipboard.");
// // // //     };

// // // //     const handleCopyHtml = async (file) => {
// // // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // // //         toast.success("Image HTML copied with alt text.");
// // // //     };

// // // //     const handleUploadFieldChange = (event) => {
// // // //         const { name, value, files } = event.target;
// // // //         if (name === "file") {
// // // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // // //             return;
// // // //         }
// // // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleUploadSubmit = async (event) => {
// // // //         event.preventDefault();

// // // //         if (!uploadForm.file) {
// // // //             toast.error("Please choose an image to upload.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.file.type.startsWith("image/")) {
// // // //             toast.error("Only image files are allowed.");
// // // //             return;
// // // //         }

// // // //         if (!uploadForm.alt_text.trim()) {
// // // //             toast.error("Alt text is mandatory before upload.");
// // // //             return;
// // // //         }

// // // //         setUploading(true);

// // // //         const formData = new FormData();
// // // //         formData.append("image", uploadForm.file);
// // // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // // //         try {
// // // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // // //                 headers: {
// // // //                     Authorization: `Bearer ${getToken()}`,
// // // //                     "Content-Type": "multipart/form-data",
// // // //                 }
// // // //             });

// // // //             if (response.status === 201 || response.status === 200) {
// // // //                 toast.success("Image uploaded to media library.");
// // // //                 setUploadForm(initialUploadForm);
// // // //                 setUploadFieldKey((prev) => prev + 1);
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Upload Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // // //         } finally {
// // // //             setUploading(false);
// // // //         }
// // // //     };

// // // //     const handleAltDraftChange = (filename, value) => {
// // // //         setAltDrafts((prev) => ({
// // // //             ...prev,
// // // //             [filename]: value,
// // // //         }));
// // // //     };

// // // //     const handleSaveAlt = async (filename, folder) => {
// // // //         const altText = altDrafts[filename]?.trim();

// // // //         if (!altText) {
// // // //             toast.error("Alt text is mandatory.");
// // // //             return;
// // // //         }

// // // //         setSavingAltFor(filename);

// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // // //                 { alt_text: altText, folder: folder || "parent-child" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // // //                 }
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 toast.success("Alt text updated.");
// // // //                 await fetchMedia();
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Update Alt Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // // //         } finally {
// // // //             setSavingAltFor("");
// // // //         }
// // // //     };

// // // //     const handleReplaceImage = async (event, fileRecord) => {
// // // //         const file = event.target.files?.[0];
// // // //         if (!file) return;

// // // //         if (!file.type.startsWith("image/")) {
// // // //             toast.error("Please select a valid image file.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // // //         if (!activeAltText) {
// // // //             toast.error("Add alt text before replacing the image.");
// // // //             event.target.value = null;
// // // //             return;
// // // //         }

// // // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // // //             setUploading(true);

// // // //             const formData = new FormData();
// // // //             formData.append("image", file);
// // // //             formData.append("alt_text", activeAltText);
// // // //             formData.append("folder", fileRecord.folder || "parent-child");

// // // //             try {
// // // //                 const response = await api.post(
// // // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // // //                     formData,
// // // //                     {
// // // //                         headers: {
// // // //                             Authorization: `Bearer ${getToken()}`,
// // // //                             "Content-Type": "multipart/form-data",
// // // //                         }
// // // //                     }
// // // //                 );

// // // //                 if (response.status === 201 || response.status === 200) {
// // // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // // //                     await fetchMedia();
// // // //                 }
// // // //             } catch (error) {
// // // //                 console.error("Replacement Error:", error);
// // // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // // //             } finally {
// // // //                 setUploading(false);
// // // //                 event.target.value = null;
// // // //             }
// // // //         } else {
// // // //             event.target.value = null;
// // // //         }
// // // //     };

// // // //     const handleToggleDraft = async (fileRecord) => {
// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const nextIsDraft = !fileRecord.is_draft;
// // // //         const confirmed = window.confirm(
// // // //             nextIsDraft
// // // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDraftUpdatingMediaKey(mediaKey);
// // // //         try {
// // // //             await api.patch(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // // //                 { folder, is_draft: nextIsDraft },
// // // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // // //             );
// // // //             toast.success(nextIsDraft
// // // //                 ? "Image moved to Draft. The original file and page references were retained."
// // // //                 : "Image published successfully.");
// // // //             await fetchMedia();
// // // //         } catch (error) {
// // // //             console.error("Update Media Draft Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // // //         } finally {
// // // //             setDraftUpdatingMediaKey("");
// // // //         }
// // // //     };

// // // //     const handleDeleteMedia = async (fileRecord) => {
// // // //         if (!isAdmin) {
// // // //             toast.error("Only administrators can delete media files.");
// // // //             return;
// // // //         }

// // // //         const folder = fileRecord.folder || "parent-child";
// // // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // // //         const confirmed = window.confirm(
// // // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // // //         );

// // // //         if (!confirmed) return;

// // // //         setDeletingMediaKey(mediaKey);

// // // //         try {
// // // //             await api.delete(
// // // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // // //                 {
// // // //                     data: { folder },
// // // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // // //                 }
// // // //             );

// // // //             setMediaFiles((previous) =>
// // // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // // //             );
// // // //             setAltDrafts((previous) => {
// // // //                 const next = { ...previous };
// // // //                 delete next[fileRecord.filename];
// // // //                 return next;
// // // //             });

// // // //             toast.success("Image permanently deleted from the media library.");
// // // //         } catch (error) {
// // // //             console.error("Delete Media Error:", error);
// // // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // // //         } finally {
// // // //             setDeletingMediaKey("");
// // // //         }
// // // //     };

// // // //     const filteredMedia = mediaFiles.filter((file) => {
// // // //         const searchValue = searchTerm.trim().toLowerCase();
// // // //         if (!searchValue) return true;

// // // //         return (
// // // //             file.filename?.toLowerCase().includes(searchValue) ||
// // // //             file.alt_text?.toLowerCase().includes(searchValue)
// // // //         );
// // // //     });

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container-fluid my-5">
// // // //                 <div className="card shadow-sm border-0 mb-4">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // // //                             <div>
// // // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // // //                                 <p className="text-muted mb-0 small">
// // // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // // //                                 </p>
// // // //                             </div>
// // // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // // //                         </div>

// // // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // // //                             <div className="col-lg-4 col-md-12">
// // // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // // //                                 <input
// // // //                                     key={uploadFieldKey}
// // // //                                     type="file"
// // // //                                     className="form-control"
// // // //                                     name="file"
// // // //                                     accept="image/*"
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-5 col-md-8">
// // // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     name="alt_text"
// // // //                                     placeholder="Describe the image for SEO and accessibility"
// // // //                                     value={uploadForm.alt_text}
// // // //                                     onChange={handleUploadFieldChange}
// // // //                                     required
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="col-lg-3 col-md-4">
// // // //                                 <button
// // // //                                     type="submit"
// // // //                                     className="btn btn-primary w-100"
// // // //                                     disabled={uploading}
// // // //                                 >
// // // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </form>

// // // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>

// // // //                 <div className="card shadow-sm border-0">
// // // //                     <div className="card-body p-4">
// // // //                         <div className="row g-3 align-items-center mb-4">
// // // //                             <div className="col-md-6">
// // // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // // //                             </div>
// // // //                             <div className="col-md-6">
// // // //                                 <input
// // // //                                     type="text"
// // // //                                     className="form-control"
// // // //                                     placeholder="Search by filename or alt text"
// // // //                                     value={searchTerm}
// // // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // // //                                 />
// // // //                             </div>
// // // //                         </div>

// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status"></div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <div className="row g-4">
// // // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // // //                                     const folder = file.folder || "parent-child";
// // // //                                     const mediaKey = `${folder}/${file.filename}`;
// // // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // // //                                     const imagePreviewUrl = file.is_draft
// // // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // // //                                         : file.url;

// // // //                                     return (
// // // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // // //                                                 <div
// // // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // // //                                                 >
// // // //                                                     <img
// // // //                                                         src={imagePreviewUrl}
// // // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // // //                                                         decoding="async"
// // // //                                                         loading="lazy"
// // // //                                                     />
// // // //                                                 </div>

// // // //                                                 <div className="card-body p-3 d-flex flex-column">
// // // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // // //                                                         {file.filename}
// // // //                                                     </h6>
// // // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // // //                                                     </div>
// // // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // // //                                                         </span>
// // // //                                                     </div>

// // // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // // //                                                     <textarea
// // // //                                                         className="form-control form-control-sm mb-3"
// // // //                                                         rows="3"
// // // //                                                         value={altDrafts[file.filename] || ""}
// // // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // // //                                                         placeholder="Describe this image"
// // // //                                                     />

// // // //                                                     <div className="d-grid gap-2 mt-auto">
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-primary"
// // // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // // //                                                         >
// // // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-secondary"
// // // //                                                             onClick={() => handleCopyUrl(file.url)}
// // // //                                                         >
// // // //                                                             Copy URL
// // // //                                                         </button>
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-outline-dark"
// // // //                                                             onClick={() => handleCopyHtml(file)}
// // // //                                                         >
// // // //                                                             Copy HTML
// // // //                                                         </button>

// // // //                                                         <input
// // // //                                                             type="file"
// // // //                                                             id={`replace-${index}`}
// // // //                                                             className="d-none"
// // // //                                                             accept="image/*"
// // // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // // //                                                         />
// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className="btn btn-sm btn-primary"
// // // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // // //                                                             disabled={uploading || isDeleting}
// // // //                                                         >
// // // //                                                             Replace Image
// // // //                                                         </button>

// // // //                                                         <button
// // // //                                                             type="button"
// // // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // // //                                                             onClick={() => handleToggleDraft(file)}
// // // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // // //                                                         >
// // // //                                                             {isDraftUpdating
// // // //                                                                 ? "Updating status..."
// // // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // // //                                                         </button>

// // // //                                                         {isAdmin && (
// // // //                                                             <button
// // // //                                                                 type="button"
// // // //                                                                 className="btn btn-sm btn-outline-danger"
// // // //                                                                 onClick={() => handleDeleteMedia(file)}
// // // //                                                                 disabled={isDeleting || uploading}
// // // //                                                             >
// // // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // // //                                                             </button>
// // // //                                                         )}
// // // //                                                     </div>
// // // //                                                 </div>
// // // //                                             </div>
// // // //                                         </div>
// // // //                                     );
// // // //                                 }) : (
// // // //                                     <div className="col-12 text-center py-5 text-muted">
// // // //                                         <h4>No media files found.</h4>
// // // //                                         <p>Upload a new image above or adjust your search.</p>
// // // //                                     </div>
// // // //                                 )}
// // // //                             </div>
// // // //                         )}
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             <style dangerouslySetInnerHTML={{ __html: `
// // // //                 .group-hover-effect:hover {
// // // //                     transform: translateY(-3px);
// // // //                     transition: all 0.2s ease-in-out;
// // // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // // //                 }
// // // //             ` }} />
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default MediaLibrary;



// // // "use client";

// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // const TITLE_MAX = 255;
// // // const DESCRIPTION_MAX = 1000;

// // // const initialUploadForm = {
// // //     file: null,
// // //     alt_text: "",
// // //     title: "",
// // //     description: "",
// // // };

// // // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // // const buildDetails = (file) => ({
// // //     alt_text: file.alt_text || "",
// // //     title: file.title || "",
// // //     description: file.description || "",
// // // });

// // // const getExtension = (name = "") => {
// // //     const match = String(name).match(/\.[^.]+$/);
// // //     return match ? match[0].toLowerCase() : "";
// // // };

// // // /**
// // //  * Card thumbnail.
// // //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// // //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// // //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// // //  */
// // // const MediaThumb = ({ file, alt, getToken }) => {
// // //     const isDraft = !!file.is_draft;
// // //     const folder = file.folder || "parent-child";
// // //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// // //     const [previewUrl, setPreviewUrl] = useState("");
// // //     const [previewFailed, setPreviewFailed] = useState(false);

// // //     useEffect(() => {
// // //         if (!isDraft) {
// // //             setPreviewUrl("");
// // //             setPreviewFailed(false);
// // //             return undefined;
// // //         }

// // //         let cancelled = false;
// // //         let objectUrl = "";
// // //         setPreviewUrl("");
// // //         setPreviewFailed(false);

// // //         api.get(
// // //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // //             {
// // //                 params: { folder },
// // //                 responseType: "blob",
// // //                 headers: { Authorization: `Bearer ${getToken()}` },
// // //             }
// // //         )
// // //             .then((response) => {
// // //                 if (cancelled) return;
// // //                 objectUrl = URL.createObjectURL(response.data);
// // //                 setPreviewUrl(objectUrl);
// // //             })
// // //             .catch((error) => {
// // //                 console.error("Draft preview error:", error);
// // //                 if (!cancelled) setPreviewFailed(true);
// // //             });

// // //         return () => {
// // //             cancelled = true;
// // //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// // //         };
// // //     }, [isDraft, folder, file.filename, version, getToken]);

// // //     if (isDraft && !previewUrl) {
// // //         return (
// // //             <span className="text-muted small">
// // //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// // //             </span>
// // //         );
// // //     }

// // //     const src = isDraft
// // //         ? previewUrl
// // //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// // //     return (
// // //         <img
// // //             src={src}
// // //             alt={alt}
// // //             style={{
// // //                 maxHeight: "100%",
// // //                 maxWidth: "100%",
// // //                 objectFit: "contain",
// // //                 opacity: isDraft ? 0.6 : 1,
// // //             }}
// // //             decoding="async"
// // //             loading="lazy"
// // //         />
// // //     );
// // // };

// // // const MediaLibrary = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);

// // //     const [mediaFiles, setMediaFiles] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [uploading, setUploading] = useState(false);
// // //     const [savingKey, setSavingKey] = useState("");
// // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // //     // Editable alt text / title / description per image, keyed by "folder/filename".
// // //     const [detailDrafts, setDetailDrafts] = useState({});
// // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // //     const getToken = useCallback(
// // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // //         [authToken, user]
// // //     );

// // //     const authHeaders = useCallback(
// // //         () => ({ Authorization: `Bearer ${getToken()}` }),
// // //         [getToken]
// // //     );

// // //     const fetchMedia = useCallback(async () => {
// // //         setLoading(true);
// // //         try {
// // //             const response = await api.get("/cms-parent-child/media-library", {
// // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // //             });
// // //             const files = response.data || [];
// // //             setMediaFiles(files);
// // //             setDetailDrafts(
// // //                 files.reduce((accumulator, file) => {
// // //                     accumulator[getMediaKey(file)] = buildDetails(file);
// // //                     return accumulator;
// // //                 }, {})
// // //             );
// // //         } catch (err) {
// // //             console.error("Fetch Media Error:", err);
// // //             toast.error("Failed to load media library.");
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     }, [getToken]);

// // //     useEffect(() => {
// // //         fetchMedia();
// // //     }, [fetchMedia]);

// // //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// // //     const applyUpdatedMedia = useCallback((media) => {
// // //         if (!media?.filename) return false;
// // //         const key = getMediaKey(media);

// // //         setMediaFiles((previous) => {
// // //             const exists = previous.some((item) => getMediaKey(item) === key);
// // //             return exists
// // //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// // //                 : [media, ...previous];
// // //         });
// // //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// // //         return true;
// // //     }, []);

// // //     const formatBytes = (bytes) => {
// // //         if (!bytes) return "0 Bytes";
// // //         const k = 1024;
// // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // //     };

// // //     const handleCopyUrl = async (url) => {
// // //         await navigator.clipboard.writeText(url);
// // //         toast.success("Image URL copied to clipboard.");
// // //     };

// // //     const handleCopyHtml = async (file) => {
// // //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// // //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// // //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// // //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// // //         await navigator.clipboard.writeText(
// // //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// // //         );
// // //         toast.success("Image HTML copied with alt text.");
// // //     };

// // //     const handleUploadFieldChange = (event) => {
// // //         const { name, value, files } = event.target;
// // //         if (name === "file") {
// // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // //             return;
// // //         }
// // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleUploadSubmit = async (event) => {
// // //         event.preventDefault();

// // //         if (!uploadForm.file) {
// // //             toast.error("Please choose an image to upload.");
// // //             return;
// // //         }

// // //         if (!uploadForm.file.type.startsWith("image/")) {
// // //             toast.error("Only image files are allowed.");
// // //             return;
// // //         }

// // //         if (!uploadForm.alt_text.trim()) {
// // //             toast.error("Alt text is mandatory before upload.");
// // //             return;
// // //         }

// // //         setUploading(true);

// // //         const formData = new FormData();
// // //         formData.append("image", uploadForm.file);
// // //         formData.append("alt_text", uploadForm.alt_text.trim());
// // //         formData.append("title", uploadForm.title.trim());
// // //         formData.append("description", uploadForm.description.trim());

// // //         try {
// // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${getToken()}`,
// // //                     "Content-Type": "multipart/form-data",
// // //                 }
// // //             });

// // //             if (response.status === 201 || response.status === 200) {
// // //                 toast.success("Image uploaded to media library.");
// // //                 setUploadForm(initialUploadForm);
// // //                 setUploadFieldKey((prev) => prev + 1);
// // //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Upload Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // //         } finally {
// // //             setUploading(false);
// // //         }
// // //     };

// // //     const handleDetailChange = (mediaKey, field, value) => {
// // //         setDetailDrafts((prev) => ({
// // //             ...prev,
// // //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// // //         }));
// // //     };

// // //     // Saves title, description and alt text together.
// // //     const handleSaveDetails = async (file) => {
// // //         const folder = file.folder || "parent-child";
// // //         const mediaKey = getMediaKey(file);
// // //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// // //         const altText = (draft.alt_text || "").trim();
// // //         const title = (draft.title || "").trim();
// // //         const description = (draft.description || "").trim();

// // //         if (!altText) {
// // //             toast.error("Alt text is mandatory.");
// // //             return;
// // //         }
// // //         if (title.length > TITLE_MAX) {
// // //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// // //             return;
// // //         }
// // //         if (description.length > DESCRIPTION_MAX) {
// // //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// // //             return;
// // //         }

// // //         setSavingKey(mediaKey);

// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// // //                 { alt_text: altText, title, description, folder },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );

// // //             if (response.status === 200) {
// // //                 toast.success("Image details updated.");
// // //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Details Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image details.");
// // //         } finally {
// // //             setSavingKey("");
// // //         }
// // //     };

// // //     const handleReplaceImage = async (event, fileRecord) => {
// // //         const file = event.target.files?.[0];
// // //         if (!file) return;

// // //         if (!file.type.startsWith("image/")) {
// // //             toast.error("Please select a valid image file.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         // The server keeps the same URL, so the new file must use the same format.
// // //         const originalExt = getExtension(fileRecord.filename);
// // //         const newExt = getExtension(file.name);
// // //         if (originalExt && newExt && originalExt !== newExt) {
// // //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         const mediaKey = getMediaKey(fileRecord);
// // //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// // //         if (!activeAltText) {
// // //             toast.error("Add alt text before replacing the image.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// // //             setUploading(true);

// // //             const formData = new FormData();
// // //             formData.append("image", file);
// // //             formData.append("alt_text", activeAltText);
// // //             formData.append("folder", fileRecord.folder || "parent-child");

// // //             try {
// // //                 const response = await api.post(
// // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // //                     formData,
// // //                     {
// // //                         headers: {
// // //                             Authorization: `Bearer ${getToken()}`,
// // //                             "Content-Type": "multipart/form-data",
// // //                         }
// // //                     }
// // //                 );

// // //                 if (response.status === 201 || response.status === 200) {
// // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// // //                 }
// // //             } catch (error) {
// // //                 console.error("Replacement Error:", error);
// // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // //             } finally {
// // //                 setUploading(false);
// // //                 event.target.value = null;
// // //             }
// // //         } else {
// // //             event.target.value = null;
// // //         }
// // //     };

// // //     const handleToggleDraft = async (fileRecord) => {
// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const nextIsDraft = !fileRecord.is_draft;
// // //         const confirmed = window.confirm(
// // //             nextIsDraft
// // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDraftUpdatingMediaKey(mediaKey);
// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // //                 { folder, is_draft: nextIsDraft },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );
// // //             toast.success(nextIsDraft
// // //                 ? "Image moved to Draft. The original file and page references were retained."
// // //                 : "Image published successfully.");

// // //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// // //             const media = response.data?.media;
// // //             if (media?.filename) {
// // //                 setMediaFiles((previous) =>
// // //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// // //                 );
// // //             } else {
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Media Draft Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // //         } finally {
// // //             setDraftUpdatingMediaKey("");
// // //         }
// // //     };

// // //     const handleDeleteMedia = async (fileRecord) => {
// // //         if (!isAdmin) {
// // //             toast.error("Only administrators can delete media files.");
// // //             return;
// // //         }

// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const confirmed = window.confirm(
// // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDeletingMediaKey(mediaKey);

// // //         try {
// // //             await api.delete(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // //                 {
// // //                     data: { folder },
// // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // //                 }
// // //             );

// // //             setMediaFiles((previous) =>
// // //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// // //             );
// // //             setDetailDrafts((previous) => {
// // //                 const next = { ...previous };
// // //                 delete next[mediaKey];
// // //                 return next;
// // //             });

// // //             toast.success("Image permanently deleted from the media library.");
// // //         } catch (error) {
// // //             console.error("Delete Media Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // //         } finally {
// // //             setDeletingMediaKey("");
// // //         }
// // //     };

// // //     const filteredMedia = mediaFiles.filter((file) => {
// // //         const searchValue = searchTerm.trim().toLowerCase();
// // //         if (!searchValue) return true;

// // //         return (
// // //             file.filename?.toLowerCase().includes(searchValue) ||
// // //             file.alt_text?.toLowerCase().includes(searchValue) ||
// // //             file.title?.toLowerCase().includes(searchValue) ||
// // //             file.description?.toLowerCase().includes(searchValue)
// // //         );
// // //     });

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container-fluid my-5">
// // //                 <div className="card shadow-sm border-0 mb-4">
// // //                     <div className="card-body p-4">
// // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // //                             <div>
// // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // //                                 <p className="text-muted mb-0 small">
// // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // //                                 </p>
// // //                             </div>
// // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // //                         </div>

// // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // //                             <div className="col-lg-4 col-md-12">
// // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // //                                 <input
// // //                                     key={uploadFieldKey}
// // //                                     type="file"
// // //                                     className="form-control"
// // //                                     name="file"
// // //                                     accept="image/*"
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Title</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="title"
// // //                                     maxLength={TITLE_MAX}
// // //                                     placeholder="Enter image title"
// // //                                     value={uploadForm.title}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-4 col-md-6">
// // //                                 <label className="form-label fw-semibold">Image Description</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="description"
// // //                                     maxLength={DESCRIPTION_MAX}
// // //                                     placeholder="Enter image description"
// // //                                     value={uploadForm.description}
// // //                                     onChange={handleUploadFieldChange}
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-5 col-md-8">
// // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="alt_text"
// // //                                     placeholder="Describe the image for SEO and accessibility"
// // //                                     value={uploadForm.alt_text}
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-3 col-md-4">
// // //                                 <button
// // //                                     type="submit"
// // //                                     className="btn btn-primary w-100"
// // //                                     disabled={uploading}
// // //                                 >
// // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // //                                 </button>
// // //                             </div>
// // //                         </form>

// // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // //                         </div>
// // //                     </div>
// // //                 </div>

// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-body p-4">
// // //                         <div className="row g-3 align-items-center mb-4">
// // //                             <div className="col-md-6">
// // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // //                             </div>
// // //                             <div className="col-md-6">
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     placeholder="Search by filename, title, description or alt text"
// // //                                     value={searchTerm}
// // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // //                                 />
// // //                             </div>
// // //                         </div>

// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status"></div>
// // //                             </div>
// // //                         ) : (
// // //                             <div className="row g-4">
// // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// // //                                     const folder = file.folder || "parent-child";
// // //                                     const mediaKey = `${folder}/${file.filename}`;
// // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // //                                     const isSaving = savingKey === mediaKey;
// // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// // //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// // //                                     const replaceInputId = `replace-${mediaKey}`;

// // //                                     return (
// // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // //                                                 <div
// // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // //                                                 >
// // //                                                     <MediaThumb
// // //                                                         file={file}
// // //                                                         alt={details.alt_text || file.alt_text || file.filename}
// // //                                                         getToken={getToken}
// // //                                                     />
// // //                                                 </div>

// // //                                                 <div className="card-body p-3 d-flex flex-column">
// // //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// // //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// // //                                                             {file.filename}
// // //                                                         </h6>
// // //                                                         <span
// // //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// // //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// // //                                                         >
// // //                                                             {file.is_draft ? "Draft" : "Published"}
// // //                                                         </span>
// // //                                                     </div>
// // //                                                     {file.title && (
// // //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// // //                                                             {file.title}
// // //                                                         </div>
// // //                                                     )}
// // //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // //                                                     </div>
// // //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// // //                                                     <label className="form-label small fw-semibold">Image Title</label>
// // //                                                     <input
// // //                                                         type="text"
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         maxLength={TITLE_MAX}
// // //                                                         value={details.title}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// // //                                                         placeholder="Enter image title"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Image Description</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-2"
// // //                                                         rows="2"
// // //                                                         maxLength={DESCRIPTION_MAX}
// // //                                                         value={details.description}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// // //                                                         placeholder="Enter image description"
// // //                                                     />

// // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-3"
// // //                                                         rows="3"
// // //                                                         value={details.alt_text}
// // //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// // //                                                         placeholder="Describe this image"
// // //                                                     />

// // //                                                     <div className="d-grid gap-2 mt-auto">
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-primary"
// // //                                                             onClick={() => handleSaveDetails(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-secondary"
// // //                                                             onClick={() => handleCopyUrl(file.url)}
// // //                                                         >
// // //                                                             Copy URL
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-dark"
// // //                                                             onClick={() => handleCopyHtml(file)}
// // //                                                         >
// // //                                                             Copy HTML
// // //                                                         </button>

// // //                                                         <input
// // //                                                             type="file"
// // //                                                             id={replaceInputId}
// // //                                                             className="d-none"
// // //                                                             accept="image/*"
// // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // //                                                         />
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-primary"
// // //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             Replace Image
// // //                                                         </button>

// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // //                                                             onClick={() => handleToggleDraft(file)}
// // //                                                             disabled={isBusy}
// // //                                                         >
// // //                                                             {isDraftUpdating
// // //                                                                 ? "Updating status..."
// // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // //                                                         </button>

// // //                                                         {isAdmin && (
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-danger"
// // //                                                                 onClick={() => handleDeleteMedia(file)}
// // //                                                                 disabled={isBusy}
// // //                                                             >
// // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // //                                                             </button>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         </div>
// // //                                     );
// // //                                 }) : (
// // //                                     <div className="col-12 text-center py-5 text-muted">
// // //                                         <h4>No media files found.</h4>
// // //                                         <p>Upload a new image above or adjust your search.</p>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <style dangerouslySetInnerHTML={{ __html: `
// // //                 .group-hover-effect:hover {
// // //                     transform: translateY(-3px);
// // //                     transition: all 0.2s ease-in-out;
// // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // //                 }
// // //             ` }} />
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default MediaLibrary;



// // // "use client";

// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // const initialUploadForm = {
// // //     file: null,
// // //     alt_text: "",
// // // };

// // // const MediaLibrary = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);

// // //     const [mediaFiles, setMediaFiles] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [uploading, setUploading] = useState(false);
// // //     const [savingAltFor, setSavingAltFor] = useState("");
// // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // //     const [altDrafts, setAltDrafts] = useState({});
// // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // //     const getToken = useCallback(
// // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // //         [authToken, user]
// // //     );

// // //     const fetchMedia = useCallback(async () => {
// // //         setLoading(true);
// // //         try {
// // //             const response = await api.get("/cms-parent-child/media-library", {
// // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // //             });
// // //             const files = response.data || [];
// // //             setMediaFiles(files);
// // //             setAltDrafts(
// // //                 files.reduce((accumulator, file) => {
// // //                     accumulator[file.filename] = file.alt_text || "";
// // //                     return accumulator;
// // //                 }, {})
// // //             );
// // //         } catch (err) {
// // //             console.error("Fetch Media Error:", err);
// // //             toast.error("Failed to load media library.");
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     }, [getToken]);

// // //     useEffect(() => {
// // //         fetchMedia();
// // //     }, [fetchMedia]);

// // //     const formatBytes = (bytes) => {
// // //         if (!bytes) return "0 Bytes";
// // //         const k = 1024;
// // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // //     };

// // //     const handleCopyUrl = async (url) => {
// // //         await navigator.clipboard.writeText(url);
// // //         toast.success("Image URL copied to clipboard.");
// // //     };

// // //     const handleCopyHtml = async (file) => {
// // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // //         toast.success("Image HTML copied with alt text.");
// // //     };

// // //     const handleUploadFieldChange = (event) => {
// // //         const { name, value, files } = event.target;
// // //         if (name === "file") {
// // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // //             return;
// // //         }
// // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleUploadSubmit = async (event) => {
// // //         event.preventDefault();

// // //         if (!uploadForm.file) {
// // //             toast.error("Please choose an image to upload.");
// // //             return;
// // //         }

// // //         if (!uploadForm.file.type.startsWith("image/")) {
// // //             toast.error("Only image files are allowed.");
// // //             return;
// // //         }

// // //         if (!uploadForm.alt_text.trim()) {
// // //             toast.error("Alt text is mandatory before upload.");
// // //             return;
// // //         }

// // //         setUploading(true);

// // //         const formData = new FormData();
// // //         formData.append("image", uploadForm.file);
// // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // //         try {
// // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${getToken()}`,
// // //                     "Content-Type": "multipart/form-data",
// // //                 }
// // //             });

// // //             if (response.status === 201 || response.status === 200) {
// // //                 toast.success("Image uploaded to media library.");
// // //                 setUploadForm(initialUploadForm);
// // //                 setUploadFieldKey((prev) => prev + 1);
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Upload Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // //         } finally {
// // //             setUploading(false);
// // //         }
// // //     };

// // //     const handleAltDraftChange = (filename, value) => {
// // //         setAltDrafts((prev) => ({
// // //             ...prev,
// // //             [filename]: value,
// // //         }));
// // //     };

// // //     const handleSaveAlt = async (filename, folder) => {
// // //         const altText = altDrafts[filename]?.trim();

// // //         if (!altText) {
// // //             toast.error("Alt text is mandatory.");
// // //             return;
// // //         }

// // //         setSavingAltFor(filename);

// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // //                 { alt_text: altText, folder: folder || "parent-child" },
// // //                 {
// // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // //                 }
// // //             );

// // //             if (response.status === 200) {
// // //                 toast.success("Alt text updated.");
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Alt Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // //         } finally {
// // //             setSavingAltFor("");
// // //         }
// // //     };

// // //     const handleReplaceImage = async (event, fileRecord) => {
// // //         const file = event.target.files?.[0];
// // //         if (!file) return;

// // //         if (!file.type.startsWith("image/")) {
// // //             toast.error("Please select a valid image file.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // //         if (!activeAltText) {
// // //             toast.error("Add alt text before replacing the image.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // //             setUploading(true);

// // //             const formData = new FormData();
// // //             formData.append("image", file);
// // //             formData.append("alt_text", activeAltText);
// // //             formData.append("folder", fileRecord.folder || "parent-child");

// // //             try {
// // //                 const response = await api.post(
// // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // //                     formData,
// // //                     {
// // //                         headers: {
// // //                             Authorization: `Bearer ${getToken()}`,
// // //                             "Content-Type": "multipart/form-data",
// // //                         }
// // //                     }
// // //                 );

// // //                 if (response.status === 201 || response.status === 200) {
// // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // //                     await fetchMedia();
// // //                 }
// // //             } catch (error) {
// // //                 console.error("Replacement Error:", error);
// // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // //             } finally {
// // //                 setUploading(false);
// // //                 event.target.value = null;
// // //             }
// // //         } else {
// // //             event.target.value = null;
// // //         }
// // //     };

// // //     const handleDeleteMedia = async (fileRecord) => {
// // //         if (!isAdmin) {
// // //             toast.error("Only administrators can delete media files.");
// // //             return;
// // //         }

// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const confirmed = window.confirm(
// // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDeletingMediaKey(mediaKey);

// // //         try {
// // //             await api.delete(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // //                 {
// // //                     data: { folder },
// // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // //                 }
// // //             );

// // //             setMediaFiles((previous) =>
// // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // //             );
// // //             setAltDrafts((previous) => {
// // //                 const next = { ...previous };
// // //                 delete next[fileRecord.filename];
// // //                 return next;
// // //             });

// // //             toast.success("Image permanently deleted from the media library.");
// // //         } catch (error) {
// // //             console.error("Delete Media Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // //         } finally {
// // //             setDeletingMediaKey("");
// // //         }
// // //     };

// // //     const filteredMedia = mediaFiles.filter((file) => {
// // //         const searchValue = searchTerm.trim().toLowerCase();
// // //         if (!searchValue) return true;

// // //         return (
// // //             file.filename?.toLowerCase().includes(searchValue) ||
// // //             file.alt_text?.toLowerCase().includes(searchValue)
// // //         );
// // //     });

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container-fluid my-5">
// // //                 <div className="card shadow-sm border-0 mb-4">
// // //                     <div className="card-body p-4">
// // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // //                             <div>
// // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // //                                 <p className="text-muted mb-0 small">
// // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // //                                 </p>
// // //                             </div>
// // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // //                         </div>

// // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // //                             <div className="col-lg-4 col-md-12">
// // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // //                                 <input
// // //                                     key={uploadFieldKey}
// // //                                     type="file"
// // //                                     className="form-control"
// // //                                     name="file"
// // //                                     accept="image/*"
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-5 col-md-8">
// // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="alt_text"
// // //                                     placeholder="Describe the image for SEO and accessibility"
// // //                                     value={uploadForm.alt_text}
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-3 col-md-4">
// // //                                 <button
// // //                                     type="submit"
// // //                                     className="btn btn-primary w-100"
// // //                                     disabled={uploading}
// // //                                 >
// // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // //                                 </button>
// // //                             </div>
// // //                         </form>

// // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // //                         </div>
// // //                     </div>
// // //                 </div>

// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-body p-4">
// // //                         <div className="row g-3 align-items-center mb-4">
// // //                             <div className="col-md-6">
// // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // //                             </div>
// // //                             <div className="col-md-6">
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     placeholder="Search by filename or alt text"
// // //                                     value={searchTerm}
// // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // //                                 />
// // //                             </div>
// // //                         </div>

// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status"></div>
// // //                             </div>
// // //                         ) : (
// // //                             <div className="row g-4">
// // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // //                                     const folder = file.folder || "parent-child";
// // //                                     const mediaKey = `${folder}/${file.filename}`;
// // //                                     const isDeleting = deletingMediaKey === mediaKey;

// // //                                     return (
// // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // //                                                 <div
// // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // //                                                 >
// // //                                                     <img
// // //                                                         src={file.url}
// // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // //                                                         decoding="async"
// // //                                                         loading="lazy"
// // //                                                     />
// // //                                                 </div>

// // //                                                 <div className="card-body p-3 d-flex flex-column">
// // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // //                                                         {file.filename}
// // //                                                     </h6>
// // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // //                                                     </div>
// // //                                                     <div className="text-muted small mb-2">Folder: {folder}</div>

// // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-3"
// // //                                                         rows="3"
// // //                                                         value={altDrafts[file.filename] || ""}
// // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // //                                                         placeholder="Describe this image"
// // //                                                     />

// // //                                                     <div className="d-grid gap-2 mt-auto">
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-primary"
// // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // //                                                         >
// // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-secondary"
// // //                                                             onClick={() => handleCopyUrl(file.url)}
// // //                                                         >
// // //                                                             Copy URL
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-dark"
// // //                                                             onClick={() => handleCopyHtml(file)}
// // //                                                         >
// // //                                                             Copy HTML
// // //                                                         </button>

// // //                                                         <input
// // //                                                             type="file"
// // //                                                             id={`replace-${index}`}
// // //                                                             className="d-none"
// // //                                                             accept="image/*"
// // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // //                                                         />
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-primary"
// // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // //                                                             disabled={uploading || isDeleting}
// // //                                                         >
// // //                                                             Replace Image
// // //                                                         </button>

// // //                                                         {isAdmin && (
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-danger"
// // //                                                                 onClick={() => handleDeleteMedia(file)}
// // //                                                                 disabled={isDeleting || uploading}
// // //                                                             >
// // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // //                                                             </button>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         </div>
// // //                                     );
// // //                                 }) : (
// // //                                     <div className="col-12 text-center py-5 text-muted">
// // //                                         <h4>No media files found.</h4>
// // //                                         <p>Upload a new image above or adjust your search.</p>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <style dangerouslySetInnerHTML={{ __html: `
// // //                 .group-hover-effect:hover {
// // //                     transform: translateY(-3px);
// // //                     transition: all 0.2s ease-in-out;
// // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // //                 }
// // //             ` }} />
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default MediaLibrary;




// // // "use client";

// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess } from "@/utils/cmsAccess";

// // // const initialUploadForm = {
// // //     file: null,
// // //     alt_text: "",
// // // };

// // // const MediaLibrary = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { isAdmin } = getCmsAccess(user);

// // //     const [mediaFiles, setMediaFiles] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [uploading, setUploading] = useState(false);
// // //     const [savingAltFor, setSavingAltFor] = useState("");
// // //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// // //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// // //     const [draftPreviewUrls, setDraftPreviewUrls] = useState({});
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// // //     const [altDrafts, setAltDrafts] = useState({});
// // //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// // //     const getToken = useCallback(
// // //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// // //         [authToken, user]
// // //     );

// // //     const fetchMedia = useCallback(async () => {
// // //         setLoading(true);
// // //         try {
// // //             const response = await api.get("/cms-parent-child/media-library", {
// // //                 headers: { Authorization: `Bearer ${getToken()}` }
// // //             });
// // //             const files = response.data || [];
// // //             setMediaFiles(files);
// // //             setAltDrafts(
// // //                 files.reduce((accumulator, file) => {
// // //                     accumulator[file.filename] = file.alt_text || "";
// // //                     return accumulator;
// // //                 }, {})
// // //             );
// // //         } catch (err) {
// // //             console.error("Fetch Media Error:", err);
// // //             toast.error("Failed to load media library.");
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     }, [getToken]);

// // //     useEffect(() => {
// // //         fetchMedia();
// // //     }, [fetchMedia]);

// // //     // Draft files are hidden by the public /uploads endpoint. Fetch their
// // //     // original bytes through the authenticated CMS preview endpoint so the
// // //     // Media Library can continue showing thumbnails to authorized editors.
// // //     useEffect(() => {
// // //         let cancelled = false;
// // //         const createdObjectUrls = [];

// // //         const loadDraftPreviews = async () => {
// // //             const drafts = mediaFiles.filter((file) => file.is_draft);
// // //             if (drafts.length === 0) {
// // //                 setDraftPreviewUrls({});
// // //                 return;
// // //             }

// // //             const entries = await Promise.all(drafts.map(async (file) => {
// // //                 const folder = file.folder || "parent-child";
// // //                 const mediaKey = `${folder}/${file.filename}`;
// // //                 try {
// // //                     const response = await api.get(
// // //                         `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// // //                         {
// // //                             params: { folder },
// // //                             responseType: "blob",
// // //                             headers: { Authorization: `Bearer ${getToken()}` },
// // //                         }
// // //                     );
// // //                     const objectUrl = URL.createObjectURL(response.data);
// // //                     createdObjectUrls.push(objectUrl);
// // //                     return [mediaKey, objectUrl];
// // //                 } catch (error) {
// // //                     console.error("Draft preview error:", error);
// // //                     return null;
// // //                 }
// // //             }));

// // //             if (cancelled) {
// // //                 createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // //                 return;
// // //             }

// // //             setDraftPreviewUrls(
// // //                 Object.fromEntries(entries.filter(Boolean))
// // //             );
// // //         };

// // //         loadDraftPreviews();

// // //         return () => {
// // //             cancelled = true;
// // //             createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
// // //         };
// // //     }, [mediaFiles, getToken]);

// // //     const formatBytes = (bytes) => {
// // //         if (!bytes) return "0 Bytes";
// // //         const k = 1024;
// // //         const sizes = ["Bytes", "KB", "MB", "GB"];
// // //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// // //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// // //     };

// // //     const handleCopyUrl = async (url) => {
// // //         await navigator.clipboard.writeText(url);
// // //         toast.success("Image URL copied to clipboard.");
// // //     };

// // //     const handleCopyHtml = async (file) => {
// // //         const altText = (altDrafts[file.filename] || file.alt_text || file.filename).replace(/"/g, "&quot;");
// // //         await navigator.clipboard.writeText(`<img src="${file.url}" alt="${altText}" decoding="async" loading="lazy" />`);
// // //         toast.success("Image HTML copied with alt text.");
// // //     };

// // //     const handleUploadFieldChange = (event) => {
// // //         const { name, value, files } = event.target;
// // //         if (name === "file") {
// // //             setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
// // //             return;
// // //         }
// // //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleUploadSubmit = async (event) => {
// // //         event.preventDefault();

// // //         if (!uploadForm.file) {
// // //             toast.error("Please choose an image to upload.");
// // //             return;
// // //         }

// // //         if (!uploadForm.file.type.startsWith("image/")) {
// // //             toast.error("Only image files are allowed.");
// // //             return;
// // //         }

// // //         if (!uploadForm.alt_text.trim()) {
// // //             toast.error("Alt text is mandatory before upload.");
// // //             return;
// // //         }

// // //         setUploading(true);

// // //         const formData = new FormData();
// // //         formData.append("image", uploadForm.file);
// // //         formData.append("alt_text", uploadForm.alt_text.trim());

// // //         try {
// // //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${getToken()}`,
// // //                     "Content-Type": "multipart/form-data",
// // //                 }
// // //             });

// // //             if (response.status === 201 || response.status === 200) {
// // //                 toast.success("Image uploaded to media library.");
// // //                 setUploadForm(initialUploadForm);
// // //                 setUploadFieldKey((prev) => prev + 1);
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Upload Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to upload image.");
// // //         } finally {
// // //             setUploading(false);
// // //         }
// // //     };

// // //     const handleAltDraftChange = (filename, value) => {
// // //         setAltDrafts((prev) => ({
// // //             ...prev,
// // //             [filename]: value,
// // //         }));
// // //     };

// // //     const handleSaveAlt = async (filename, folder) => {
// // //         const altText = altDrafts[filename]?.trim();

// // //         if (!altText) {
// // //             toast.error("Alt text is mandatory.");
// // //             return;
// // //         }

// // //         setSavingAltFor(filename);

// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(filename)}/alt`,
// // //                 { alt_text: altText, folder: folder || "parent-child" },
// // //                 {
// // //                     headers: { Authorization: `Bearer ${getToken()}` }
// // //                 }
// // //             );

// // //             if (response.status === 200) {
// // //                 toast.success("Alt text updated.");
// // //                 await fetchMedia();
// // //             }
// // //         } catch (error) {
// // //             console.error("Update Alt Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update alt text.");
// // //         } finally {
// // //             setSavingAltFor("");
// // //         }
// // //     };

// // //     const handleReplaceImage = async (event, fileRecord) => {
// // //         const file = event.target.files?.[0];
// // //         if (!file) return;

// // //         if (!file.type.startsWith("image/")) {
// // //             toast.error("Please select a valid image file.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         const activeAltText = (altDrafts[fileRecord.filename] || fileRecord.alt_text || "").trim();
// // //         if (!activeAltText) {
// // //             toast.error("Add alt text before replacing the image.");
// // //             event.target.value = null;
// // //             return;
// // //         }

// // //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL will stay the same.`)) {
// // //             setUploading(true);

// // //             const formData = new FormData();
// // //             formData.append("image", file);
// // //             formData.append("alt_text", activeAltText);
// // //             formData.append("folder", fileRecord.folder || "parent-child");

// // //             try {
// // //                 const response = await api.post(
// // //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// // //                     formData,
// // //                     {
// // //                         headers: {
// // //                             Authorization: `Bearer ${getToken()}`,
// // //                             "Content-Type": "multipart/form-data",
// // //                         }
// // //                     }
// // //                 );

// // //                 if (response.status === 201 || response.status === 200) {
// // //                     toast.success("Image replaced. Existing URLs will keep working.");
// // //                     await fetchMedia();
// // //                 }
// // //             } catch (error) {
// // //                 console.error("Replacement Error:", error);
// // //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// // //             } finally {
// // //                 setUploading(false);
// // //                 event.target.value = null;
// // //             }
// // //         } else {
// // //             event.target.value = null;
// // //         }
// // //     };

// // //     const handleToggleDraft = async (fileRecord) => {
// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const nextIsDraft = !fileRecord.is_draft;
// // //         const confirmed = window.confirm(
// // //             nextIsDraft
// // //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// // //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDraftUpdatingMediaKey(mediaKey);
// // //         try {
// // //             await api.patch(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// // //                 { folder, is_draft: nextIsDraft },
// // //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// // //             );
// // //             toast.success(nextIsDraft
// // //                 ? "Image moved to Draft. The original file and page references were retained."
// // //                 : "Image published successfully.");
// // //             await fetchMedia();
// // //         } catch (error) {
// // //             console.error("Update Media Draft Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// // //         } finally {
// // //             setDraftUpdatingMediaKey("");
// // //         }
// // //     };

// // //     const handleDeleteMedia = async (fileRecord) => {
// // //         if (!isAdmin) {
// // //             toast.error("Only administrators can delete media files.");
// // //             return;
// // //         }

// // //         const folder = fileRecord.folder || "parent-child";
// // //         const mediaKey = `${folder}/${fileRecord.filename}`;
// // //         const confirmed = window.confirm(
// // //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nThis action cannot be undone.`
// // //         );

// // //         if (!confirmed) return;

// // //         setDeletingMediaKey(mediaKey);

// // //         try {
// // //             await api.delete(
// // //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// // //                 {
// // //                     data: { folder },
// // //                     headers: { Authorization: `Bearer ${getToken()}` },
// // //                 }
// // //             );

// // //             setMediaFiles((previous) =>
// // //                 previous.filter((item) => `${item.folder || "parent-child"}/${item.filename}` !== mediaKey)
// // //             );
// // //             setAltDrafts((previous) => {
// // //                 const next = { ...previous };
// // //                 delete next[fileRecord.filename];
// // //                 return next;
// // //             });

// // //             toast.success("Image permanently deleted from the media library.");
// // //         } catch (error) {
// // //             console.error("Delete Media Error:", error);
// // //             toast.error(error.response?.data?.message || "Failed to delete image.");
// // //         } finally {
// // //             setDeletingMediaKey("");
// // //         }
// // //     };

// // //     const filteredMedia = mediaFiles.filter((file) => {
// // //         const searchValue = searchTerm.trim().toLowerCase();
// // //         if (!searchValue) return true;

// // //         return (
// // //             file.filename?.toLowerCase().includes(searchValue) ||
// // //             file.alt_text?.toLowerCase().includes(searchValue)
// // //         );
// // //     });

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container-fluid my-5">
// // //                 <div className="card shadow-sm border-0 mb-4">
// // //                     <div className="card-body p-4">
// // //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// // //                             <div>
// // //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// // //                                 <p className="text-muted mb-0 small">
// // //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// // //                                 </p>
// // //                             </div>
// // //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// // //                         </div>

// // //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// // //                             <div className="col-lg-4 col-md-12">
// // //                                 <label className="form-label fw-semibold">Upload Image</label>
// // //                                 <input
// // //                                     key={uploadFieldKey}
// // //                                     type="file"
// // //                                     className="form-control"
// // //                                     name="file"
// // //                                     accept="image/*"
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-5 col-md-8">
// // //                                 <label className="form-label fw-semibold">Alt Text</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     name="alt_text"
// // //                                     placeholder="Describe the image for SEO and accessibility"
// // //                                     value={uploadForm.alt_text}
// // //                                     onChange={handleUploadFieldChange}
// // //                                     required
// // //                                 />
// // //                             </div>
// // //                             <div className="col-lg-3 col-md-4">
// // //                                 <button
// // //                                     type="submit"
// // //                                     className="btn btn-primary w-100"
// // //                                     disabled={uploading}
// // //                                 >
// // //                                     {uploading ? "Uploading..." : "Upload to Library"}
// // //                                 </button>
// // //                             </div>
// // //                         </form>

// // //                         <div className="alert alert-light border mt-4 mb-0 small">
// // //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// // //                         </div>
// // //                     </div>
// // //                 </div>

// // //                 <div className="card shadow-sm border-0">
// // //                     <div className="card-body p-4">
// // //                         <div className="row g-3 align-items-center mb-4">
// // //                             <div className="col-md-6">
// // //                                 <h2 className="h5 mb-0">Library Assets</h2>
// // //                             </div>
// // //                             <div className="col-md-6">
// // //                                 <input
// // //                                     type="text"
// // //                                     className="form-control"
// // //                                     placeholder="Search by filename or alt text"
// // //                                     value={searchTerm}
// // //                                     onChange={(event) => setSearchTerm(event.target.value)}
// // //                                 />
// // //                             </div>
// // //                         </div>

// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status"></div>
// // //                             </div>
// // //                         ) : (
// // //                             <div className="row g-4">
// // //                                 {filteredMedia.length > 0 ? filteredMedia.map((file, index) => {
// // //                                     const folder = file.folder || "parent-child";
// // //                                     const mediaKey = `${folder}/${file.filename}`;
// // //                                     const isDeleting = deletingMediaKey === mediaKey;
// // //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// // //                                     const imagePreviewUrl = file.is_draft
// // //                                         ? (draftPreviewUrls[mediaKey] || file.url)
// // //                                         : file.url;

// // //                                     return (
// // //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// // //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// // //                                                 <div
// // //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// // //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// // //                                                 >
// // //                                                     <img
// // //                                                         src={imagePreviewUrl}
// // //                                                         alt={altDrafts[file.filename] || file.alt_text || file.filename}
// // //                                                         style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
// // //                                                         decoding="async"
// // //                                                         loading="lazy"
// // //                                                     />
// // //                                                 </div>

// // //                                                 <div className="card-body p-3 d-flex flex-column">
// // //                                                     <h6 className="card-title text-truncate mb-1" title={file.filename}>
// // //                                                         {file.filename}
// // //                                                     </h6>
// // //                                                     <div className="d-flex justify-content-between text-muted small mb-3">
// // //                                                         <span>{formatBytes(file.size_bytes)}</span>
// // //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// // //                                                     </div>
// // //                                                     <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
// // //                                                         <span className="text-muted small">Folder: {folder}</span>
// // //                                                         <span className={`badge ${file.is_draft ? "bg-secondary" : "bg-success"}`}>
// // //                                                             {file.is_draft ? "Draft — hidden from website" : "Published"}
// // //                                                         </span>
// // //                                                     </div>

// // //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// // //                                                     <textarea
// // //                                                         className="form-control form-control-sm mb-3"
// // //                                                         rows="3"
// // //                                                         value={altDrafts[file.filename] || ""}
// // //                                                         onChange={(event) => handleAltDraftChange(file.filename, event.target.value)}
// // //                                                         placeholder="Describe this image"
// // //                                                     />

// // //                                                     <div className="d-grid gap-2 mt-auto">
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-primary"
// // //                                                             onClick={() => handleSaveAlt(file.filename, folder)}
// // //                                                             disabled={savingAltFor === file.filename || isDeleting}
// // //                                                         >
// // //                                                             {savingAltFor === file.filename ? "Saving..." : "Save Alt Text"}
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-secondary"
// // //                                                             onClick={() => handleCopyUrl(file.url)}
// // //                                                         >
// // //                                                             Copy URL
// // //                                                         </button>
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-outline-dark"
// // //                                                             onClick={() => handleCopyHtml(file)}
// // //                                                         >
// // //                                                             Copy HTML
// // //                                                         </button>

// // //                                                         <input
// // //                                                             type="file"
// // //                                                             id={`replace-${index}`}
// // //                                                             className="d-none"
// // //                                                             accept="image/*"
// // //                                                             onChange={(event) => handleReplaceImage(event, file)}
// // //                                                         />
// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className="btn btn-sm btn-primary"
// // //                                                             onClick={() => document.getElementById(`replace-${index}`).click()}
// // //                                                             disabled={uploading || isDeleting}
// // //                                                         >
// // //                                                             Replace Image
// // //                                                         </button>

// // //                                                         <button
// // //                                                             type="button"
// // //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// // //                                                             onClick={() => handleToggleDraft(file)}
// // //                                                             disabled={isDraftUpdating || isDeleting || uploading}
// // //                                                         >
// // //                                                             {isDraftUpdating
// // //                                                                 ? "Updating status..."
// // //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// // //                                                         </button>

// // //                                                         {isAdmin && (
// // //                                                             <button
// // //                                                                 type="button"
// // //                                                                 className="btn btn-sm btn-outline-danger"
// // //                                                                 onClick={() => handleDeleteMedia(file)}
// // //                                                                 disabled={isDeleting || uploading}
// // //                                                             >
// // //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// // //                                                             </button>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         </div>
// // //                                     );
// // //                                 }) : (
// // //                                     <div className="col-12 text-center py-5 text-muted">
// // //                                         <h4>No media files found.</h4>
// // //                                         <p>Upload a new image above or adjust your search.</p>
// // //                                     </div>
// // //                                 )}
// // //                             </div>
// // //                         )}
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <style dangerouslySetInnerHTML={{ __html: `
// // //                 .group-hover-effect:hover {
// // //                     transform: translateY(-3px);
// // //                     transition: all 0.2s ease-in-out;
// // //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// // //                 }
// // //             ` }} />
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default MediaLibrary;



// // "use client";

// // import React, { useState, useEffect, useCallback } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { getDistinctValues, matchesDateRange, matchesFieldFilter, isTrashRecord, inferMediaType } from "@/utils/cmsListFilters";
// // import { toast } from "react-toastify";
// // import { getCmsAccess } from "@/utils/cmsAccess";

// // const TITLE_MAX = 255;
// // const DESCRIPTION_MAX = 1000;

// // const initialUploadForm = {
// //     file: null,
// //     alt_text: "",
// //     title: "",
// //     description: "",
// // };

// // const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// // const buildDetails = (file) => ({
// //     alt_text: file.alt_text || "",
// //     title: file.title || "",
// //     description: file.description || "",
// // });

// // const getExtension = (name = "") => {
// //     const match = String(name).match(/\.[^.]+$/);
// //     return match ? match[0].toLowerCase() : "";
// // };

// // /**
// //  * Card thumbnail.
// //  * Published images load from their public /uploads URL (cache-busted by updated_at so a
// //  * replaced image shows immediately). Draft images are hidden from the public site, so their
// //  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
// //  */
// // const MediaThumb = ({ file, alt, getToken }) => {
// //     const isDraft = !!file.is_draft;
// //     const folder = file.folder || "parent-child";
// //     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
// //     const [previewUrl, setPreviewUrl] = useState("");
// //     const [previewFailed, setPreviewFailed] = useState(false);

// //     useEffect(() => {
// //         if (!isDraft) {
// //             setPreviewUrl("");
// //             setPreviewFailed(false);
// //             return undefined;
// //         }

// //         let cancelled = false;
// //         let objectUrl = "";
// //         setPreviewUrl("");
// //         setPreviewFailed(false);

// //         api.get(
// //             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
// //             {
// //                 params: { folder },
// //                 responseType: "blob",
// //                 headers: { Authorization: `Bearer ${getToken()}` },
// //             }
// //         )
// //             .then((response) => {
// //                 if (cancelled) return;
// //                 objectUrl = URL.createObjectURL(response.data);
// //                 setPreviewUrl(objectUrl);
// //             })
// //             .catch((error) => {
// //                 console.error("Draft preview error:", error);
// //                 if (!cancelled) setPreviewFailed(true);
// //             });

// //         return () => {
// //             cancelled = true;
// //             if (objectUrl) URL.revokeObjectURL(objectUrl);
// //         };
// //     }, [isDraft, folder, file.filename, version, getToken]);

// //     if (isDraft && !previewUrl) {
// //         return (
// //             <span className="text-muted small">
// //                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
// //             </span>
// //         );
// //     }

// //     const src = isDraft
// //         ? previewUrl
// //         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

// //     return (
// //         <img
// //             src={src}
// //             alt={alt}
// //             style={{
// //                 maxHeight: "100%",
// //                 maxWidth: "100%",
// //                 objectFit: "contain",
// //                 opacity: isDraft ? 0.6 : 1,
// //             }}
// //             decoding="async"
// //             loading="lazy"
// //         />
// //     );
// // };

// // const MediaLibrary = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { isAdmin } = getCmsAccess(user);

// //     const [mediaFiles, setMediaFiles] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [uploading, setUploading] = useState(false);
// //     const [savingKey, setSavingKey] = useState("");
// //     const [deletingMediaKey, setDeletingMediaKey] = useState("");
// //     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
// //     const [searchTerm, setSearchTerm] = useState("");
// //     const [mediaFilters, setMediaFilters] = useState({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// //     const [uploadForm, setUploadForm] = useState(initialUploadForm);
// //     // Editable alt text / title / description per image, keyed by "folder/filename".
// //     const [detailDrafts, setDetailDrafts] = useState({});
// //     const [uploadFieldKey, setUploadFieldKey] = useState(0);

// //     const getToken = useCallback(
// //         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
// //         [authToken, user]
// //     );

// //     const authHeaders = useCallback(
// //         () => ({ Authorization: `Bearer ${getToken()}` }),
// //         [getToken]
// //     );

// //     const fetchMedia = useCallback(async () => {
// //         setLoading(true);
// //         try {
// //             const response = await api.get("/cms-parent-child/media-library", {
// //                 headers: { Authorization: `Bearer ${getToken()}` }
// //             });
// //             const files = response.data || [];
// //             setMediaFiles(files);
// //             setDetailDrafts(
// //                 files.reduce((accumulator, file) => {
// //                     accumulator[getMediaKey(file)] = buildDetails(file);
// //                     return accumulator;
// //                 }, {})
// //             );
// //         } catch (err) {
// //             console.error("Fetch Media Error:", err);
// //             toast.error("Failed to load media library.");
// //         } finally {
// //             setLoading(false);
// //         }
// //     }, [getToken]);

// //     useEffect(() => {
// //         fetchMedia();
// //     }, [fetchMedia]);

// //     // Updates one card from a server response, so unsaved edits on other cards are not lost.
// //     const applyUpdatedMedia = useCallback((media) => {
// //         if (!media?.filename) return false;
// //         const key = getMediaKey(media);

// //         setMediaFiles((previous) => {
// //             const exists = previous.some((item) => getMediaKey(item) === key);
// //             return exists
// //                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
// //                 : [media, ...previous];
// //         });
// //         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
// //         return true;
// //     }, []);

// //     const formatBytes = (bytes) => {
// //         if (!bytes) return "0 Bytes";
// //         const k = 1024;
// //         const sizes = ["Bytes", "KB", "MB", "GB"];
// //         const i = Math.floor(Math.log(bytes) / Math.log(k));
// //         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
// //     };

// //     const handleCopyUrl = async (url) => {
// //         await navigator.clipboard.writeText(url);
// //         toast.success("Image URL copied to clipboard.");
// //     };

// //     const handleCopyHtml = async (file) => {
// //         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
// //         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
// //         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
// //         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

// //         await navigator.clipboard.writeText(
// //             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
// //         );
// //         toast.success("Image HTML copied with alt text.");
// //     };

// //     const handleUploadFieldChange = (event) => {
// //         const { name, value, files } = event.target;
// //         if (name === "file") {
// //             const selectedFile = files?.[0] || null;
// //             setUploadForm((prev) => ({ ...prev, file: selectedFile }));
// //             return;
// //         }
// //         setUploadForm((prev) => ({ ...prev, [name]: value }));
// //     };

// //     const handleUploadSubmit = async (event) => {
// //         event.preventDefault();

// //         if (!uploadForm.file) {
// //             toast.error("Please choose an image to upload.");
// //             return;
// //         }

// //         if (!uploadForm.file.type.startsWith("image/")) {
// //             toast.error("Only image files are allowed.");
// //             return;
// //         }

// //         if (!uploadForm.alt_text.trim()) {
// //             toast.error("Alt text is mandatory before upload.");
// //             return;
// //         }

// //         // Hard limit: CMS images must be 1 MB or smaller (the server converts them to WebP under 200 KB).
// //         if (uploadForm.file.size > 1024 * 1024) {
// //             const sizeMb = (uploadForm.file.size / (1024 * 1024)).toFixed(2);
// //             toast.error(`This image is ${sizeMb} MB. Images must be 1 MB or smaller - please choose a smaller file.`);
// //             return;
// //         }

// //         setUploading(true);

// //         const formData = new FormData();
// //         formData.append("image", uploadForm.file);
// //         formData.append("alt_text", uploadForm.alt_text.trim());
// //         formData.append("title", uploadForm.title.trim());
// //         formData.append("description", uploadForm.description.trim());

// //         try {
// //             const response = await api.post("/cms-parent-child/upload-image", formData, {
// //                 headers: {
// //                     Authorization: `Bearer ${getToken()}`,
// //                     "Content-Type": "multipart/form-data",
// //                 }
// //             });

// //             if (response.status === 201 || response.status === 200) {
// //                 toast.success("Image uploaded to media library.");
// //                 setUploadForm(initialUploadForm);
// //                 setUploadFieldKey((prev) => prev + 1);
// //                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
// //             }
// //         } catch (error) {
// //             console.error("Upload Error:", error);
// //             toast.error(error.response?.data?.message || "Failed to upload image.");
// //         } finally {
// //             setUploading(false);
// //         }
// //     };

// //     const handleDetailChange = (mediaKey, field, value) => {
// //         setDetailDrafts((prev) => ({
// //             ...prev,
// //             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
// //         }));
// //     };

// //     // Saves title, description and alt text together.
// //     const handleSaveDetails = async (file) => {
// //         const folder = file.folder || "parent-child";
// //         const mediaKey = getMediaKey(file);
// //         const draft = detailDrafts[mediaKey] || buildDetails(file);
// //         const altText = (draft.alt_text || "").trim();
// //         const title = (draft.title || "").trim();
// //         const description = (draft.description || "").trim();

// //         if (!altText) {
// //             toast.error("Alt text is mandatory.");
// //             return;
// //         }
// //         if (title.length > TITLE_MAX) {
// //             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
// //             return;
// //         }
// //         if (description.length > DESCRIPTION_MAX) {
// //             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
// //             return;
// //         }

// //         setSavingKey(mediaKey);

// //         try {
// //             const response = await api.patch(
// //                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
// //                 { alt_text: altText, title, description, folder },
// //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// //             );

// //             if (response.status === 200) {
// //                 toast.success("Image details updated.");
// //                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// //             }
// //         } catch (error) {
// //             console.error("Update Details Error:", error);
// //             toast.error(error.response?.data?.message || "Failed to update image details.");
// //         } finally {
// //             setSavingKey("");
// //         }
// //     };

// //     const handleReplaceImage = async (event, fileRecord) => {
// //         const file = event.target.files?.[0];
// //         if (!file) return;

// //         if (!file.type.startsWith("image/")) {
// //             toast.error("Please select a valid image file.");
// //             event.target.value = null;
// //             return;
// //         }

// //         if (file.size > 1024 * 1024) {
// //             toast.error(`This replacement image is ${(file.size / (1024 * 1024)).toFixed(2)} MB. Images must be 1 MB or smaller - please choose a smaller file.`);
// //             event.target.value = null;
// //             return;
// //         }

// //         // The server keeps the same URL, so the new file must use the same format.
// //         const originalExt = getExtension(fileRecord.filename);
// //         const newExt = getExtension(file.name);
// //         if (originalExt && newExt && originalExt !== newExt) {
// //             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
// //             event.target.value = null;
// //             return;
// //         }

// //         const mediaKey = getMediaKey(fileRecord);
// //         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
// //         if (!activeAltText) {
// //             toast.error("Add alt text before replacing the image.");
// //             event.target.value = null;
// //             return;
// //         }

// //         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
// //             setUploading(true);

// //             const formData = new FormData();
// //             formData.append("image", file);
// //             formData.append("alt_text", activeAltText);
// //             formData.append("folder", fileRecord.folder || "parent-child");

// //             try {
// //                 const response = await api.post(
// //                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
// //                     formData,
// //                     {
// //                         headers: {
// //                             Authorization: `Bearer ${getToken()}`,
// //                             "Content-Type": "multipart/form-data",
// //                         }
// //                     }
// //                 );

// //                 if (response.status === 201 || response.status === 200) {
// //                     toast.success("Image replaced. Existing URLs will keep working.");
// //                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
// //                 }
// //             } catch (error) {
// //                 console.error("Replacement Error:", error);
// //                 toast.error(error.response?.data?.message || "Failed to replace image.");
// //             } finally {
// //                 setUploading(false);
// //                 event.target.value = null;
// //             }
// //         } else {
// //             event.target.value = null;
// //         }
// //     };

// //     const handleToggleDraft = async (fileRecord) => {
// //         const folder = fileRecord.folder || "parent-child";
// //         const mediaKey = `${folder}/${fileRecord.filename}`;
// //         const nextIsDraft = !fileRecord.is_draft;
// //         const confirmed = window.confirm(
// //             nextIsDraft
// //                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
// //                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
// //         );

// //         if (!confirmed) return;

// //         setDraftUpdatingMediaKey(mediaKey);
// //         try {
// //             const response = await api.patch(
// //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
// //                 { folder, is_draft: nextIsDraft },
// //                 { headers: { Authorization: `Bearer ${getToken()}` } }
// //             );
// //             toast.success(nextIsDraft
// //                 ? "Image moved to Draft. The original file and page references were retained."
// //                 : "Image published successfully.");

// //             // Only change the draft flag on this card; keep any unsaved text the editor typed.
// //             const media = response.data?.media;
// //             if (media?.filename) {
// //                 setMediaFiles((previous) =>
// //                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
// //                 );
// //             } else {
// //                 await fetchMedia();
// //             }
// //         } catch (error) {
// //             console.error("Update Media Draft Error:", error);
// //             toast.error(error.response?.data?.message || "Failed to update image publication status.");
// //         } finally {
// //             setDraftUpdatingMediaKey("");
// //         }
// //     };

// //     const handleDeleteMedia = async (fileRecord) => {
// //         if (!isAdmin) {
// //             toast.error("Only administrators can delete media files.");
// //             return;
// //         }

// //         const folder = fileRecord.folder || "parent-child";
// //         const mediaKey = `${folder}/${fileRecord.filename}`;
// //         const confirmed = window.confirm(
// //             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
// //         );

// //         if (!confirmed) return;

// //         setDeletingMediaKey(mediaKey);

// //         try {
// //             await api.delete(
// //                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
// //                 {
// //                     data: { folder },
// //                     headers: { Authorization: `Bearer ${getToken()}` },
// //                 }
// //             );

// //             setMediaFiles((previous) =>
// //                 previous.filter((item) => getMediaKey(item) !== mediaKey)
// //             );
// //             setDetailDrafts((previous) => {
// //                 const next = { ...previous };
// //                 delete next[mediaKey];
// //                 return next;
// //             });

// //             toast.success("Image permanently deleted from the media library.");
// //         } catch (error) {
// //             console.error("Delete Media Error:", error);
// //             toast.error(error.response?.data?.message || "Failed to delete image.");
// //         } finally {
// //             setDeletingMediaKey("");
// //         }
// //     };

// //     const mediaTypeOptions = Array.from(new Set(mediaFiles.map((file) => inferMediaType(file)))).sort();
// //     const mediaAuthorFields = ["author", "author_name", "uploaded_by", "created_by"];
// //     const mediaCategoryFields = ["category", "category_name", "folder"];
// //     const mediaAuthorOptions = getDistinctValues(mediaFiles, mediaAuthorFields);
// //     const mediaCategoryOptions = getDistinctValues(mediaFiles, mediaCategoryFields);
// //     const filteredMedia = mediaFiles.filter((file) => {
// //         const searchValue = searchTerm.trim().toLocaleLowerCase();
// //         const searchMatches = !searchValue || [file.filename, file.name, file.url, file.alt_text, file.title, file.description]
// //             .filter(Boolean).join(" ").toLocaleLowerCase().includes(searchValue);
// //         const fileStatus = isTrashRecord(file) ? "trash" : (file.is_draft || String(file.status || "").toLocaleLowerCase() === "draft" ? "draft" : "published");
// //         const statusMatches = !mediaFilters.status || fileStatus === mediaFilters.status;
// //         return searchMatches && statusMatches &&
// //             (!mediaFilters.type || inferMediaType(file) === mediaFilters.type) &&
// //             matchesFieldFilter(file, mediaAuthorFields, mediaFilters.author) &&
// //             matchesFieldFilter(file, mediaCategoryFields, mediaFilters.category) &&
// //             matchesDateRange(file, mediaFilters.dateFrom, mediaFilters.dateTo, ["created_at", "uploaded_at", "updated_at", "date"]);
// //     });
// //     const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
// //     const resetMediaFilters = () => { setSearchTerm(""); setMediaFilters({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" }); };

// //     return (
// //         <AuthMainLayout>
// //             <div className="container-fluid my-5">
// //                 <div className="card shadow-sm border-0 mb-4">
// //                     <div className="card-body p-4">
// //                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
// //                             <div>
// //                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
// //                                 <p className="text-muted mb-0 small">
// //                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
// //                                 </p>
// //                             </div>
// //                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
// //                         </div>

// //                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
// //                             <div className="col-lg-4 col-md-12">
// //                                 <label className="form-label fw-semibold">Upload Image</label>
// //                                 <input
// //                                     key={uploadFieldKey}
// //                                     type="file"
// //                                     className="form-control"
// //                                     name="file"
// //                                     accept="image/*"
// //                                     onChange={handleUploadFieldChange}
// //                                     required
// //                                 />
// //                                 {uploadForm.file && uploadForm.file.size > 1024 * 1024 && (
// //                                     <div className="form-text text-danger" role="alert">
// //                                         Too large ({formatBytes(uploadForm.file.size)}). Images must be 1 MB or smaller - choose a smaller file.
// //                                     </div>
// //                                 )}
// //                                 {uploadForm.file && uploadForm.file.size <= 1024 * 1024 && (
// //                                     <div className="form-text text-muted">
// //                                         Selected: {formatBytes(uploadForm.file.size)}. Images are converted to WebP under 200 KB on the server.
// //                                     </div>
// //                                 )}
// //                             </div>
// //                             <div className="col-lg-4 col-md-6">
// //                                 <label className="form-label fw-semibold">Image Title</label>
// //                                 <input
// //                                     type="text"
// //                                     className="form-control"
// //                                     name="title"
// //                                     maxLength={TITLE_MAX}
// //                                     placeholder="Enter image title"
// //                                     value={uploadForm.title}
// //                                     onChange={handleUploadFieldChange}
// //                                 />
// //                             </div>
// //                             <div className="col-lg-4 col-md-6">
// //                                 <label className="form-label fw-semibold">Image Description</label>
// //                                 <input
// //                                     type="text"
// //                                     className="form-control"
// //                                     name="description"
// //                                     maxLength={DESCRIPTION_MAX}
// //                                     placeholder="Enter image description"
// //                                     value={uploadForm.description}
// //                                     onChange={handleUploadFieldChange}
// //                                 />
// //                             </div>
// //                             <div className="col-lg-5 col-md-8">
// //                                 <label className="form-label fw-semibold">Alt Text</label>
// //                                 <input
// //                                     type="text"
// //                                     className="form-control"
// //                                     name="alt_text"
// //                                     placeholder="Describe the image for SEO and accessibility"
// //                                     value={uploadForm.alt_text}
// //                                     onChange={handleUploadFieldChange}
// //                                     required
// //                                 />
// //                             </div>
// //                             <div className="col-lg-3 col-md-4">
// //                                 <button
// //                                     type="submit"
// //                                     className="btn btn-primary w-100"
// //                                     disabled={uploading}
// //                                 >
// //                                     {uploading ? "Uploading..." : "Upload to Library"}
// //                                 </button>
// //                             </div>
// //                         </form>

// //                         <div className="alert alert-light border mt-4 mb-0 small">
// //                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
// //                         </div>
// //                     </div>
// //                 </div>

// //                 <div className="card shadow-sm border-0">
// //                     <div className="card-body p-4">
// //                         <div className="mb-4">
// //                             <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
// //                                 <h2 className="h5 mb-0">Library Assets</h2>
// //                                 <span className="small text-muted">Showing {filteredMedia.length} of {mediaFiles.length} files</span>
// //                             </div>
// //                             <div className="row g-3 align-items-end">
// //                                 <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
// //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option>{mediaTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
// //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
// //                                 {mediaAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={mediaFilters.author} onChange={(event) => updateMediaFilter("author", event.target.value)}><option value="">All authors</option>{mediaAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// //                                 {mediaCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Folder</label><select className="form-select" value={mediaFilters.category} onChange={(event) => updateMediaFilter("category", event.target.value)}><option value="">All categories</option>{mediaCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
// //                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
// //                                 <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
// //                             </div>
// //                         </div>

// //                         {loading ? (
// //                             <div className="text-center py-5">
// //                                 <div className="spinner-border text-primary" role="status"></div>
// //                             </div>
// //                         ) : (
// //                             <div className="row g-4">
// //                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
// //                                     const folder = file.folder || "parent-child";
// //                                     const mediaKey = `${folder}/${file.filename}`;
// //                                     const isDeleting = deletingMediaKey === mediaKey;
// //                                     const isSaving = savingKey === mediaKey;
// //                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
// //                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
// //                                     const details = detailDrafts[mediaKey] || buildDetails(file);
// //                                     const replaceInputId = `replace-${mediaKey}`;

// //                                     return (
// //                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
// //                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
// //                                                 <div
// //                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
// //                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
// //                                                 >
// //                                                     <MediaThumb
// //                                                         file={file}
// //                                                         alt={details.alt_text || file.alt_text || file.filename}
// //                                                         getToken={getToken}
// //                                                     />
// //                                                 </div>

// //                                                 <div className="card-body p-3 d-flex flex-column">
// //                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
// //                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
// //                                                             {file.filename}
// //                                                         </h6>
// //                                                         <span
// //                                                             className={`badge flex-shrink-0 ${file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
// //                                                             title={file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
// //                                                         >
// //                                                             {file.is_draft ? "Draft" : "Published"}
// //                                                         </span>
// //                                                     </div>
// //                                                     {file.title && (
// //                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
// //                                                             {file.title}
// //                                                         </div>
// //                                                     )}
// //                                                     <div className="d-flex justify-content-between text-muted small mb-2">
// //                                                         <span>
// //                                                             {formatBytes(file.size_bytes)}
// //                                                             {file.width && file.height ? ` · ${file.width} × ${file.height}px` : ""}
// //                                                         </span>
// //                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
// //                                                     </div>
// //                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

// //                                                     <label className="form-label small fw-semibold">Image Title</label>
// //                                                     <input
// //                                                         type="text"
// //                                                         className="form-control form-control-sm mb-2"
// //                                                         maxLength={TITLE_MAX}
// //                                                         value={details.title}
// //                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
// //                                                         placeholder="Enter image title"
// //                                                     />

// //                                                     <label className="form-label small fw-semibold">Image Description</label>
// //                                                     <textarea
// //                                                         className="form-control form-control-sm mb-2"
// //                                                         rows="2"
// //                                                         maxLength={DESCRIPTION_MAX}
// //                                                         value={details.description}
// //                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
// //                                                         placeholder="Enter image description"
// //                                                     />

// //                                                     <label className="form-label small fw-semibold">Alt Text</label>
// //                                                     <textarea
// //                                                         className="form-control form-control-sm mb-3"
// //                                                         rows="3"
// //                                                         value={details.alt_text}
// //                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
// //                                                         placeholder="Describe this image"
// //                                                     />

// //                                                     <div className="d-grid gap-2 mt-auto">
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-sm btn-outline-primary"
// //                                                             onClick={() => handleSaveDetails(file)}
// //                                                             disabled={isBusy}
// //                                                         >
// //                                                             {isSaving ? "Saving..." : "Save Image Details"}
// //                                                         </button>
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-sm btn-outline-secondary"
// //                                                             onClick={() => handleCopyUrl(file.url)}
// //                                                         >
// //                                                             Copy URL
// //                                                         </button>
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-sm btn-outline-dark"
// //                                                             onClick={() => handleCopyHtml(file)}
// //                                                         >
// //                                                             Copy HTML
// //                                                         </button>

// //                                                         <input
// //                                                             type="file"
// //                                                             id={replaceInputId}
// //                                                             className="d-none"
// //                                                             accept="image/*"
// //                                                             onChange={(event) => handleReplaceImage(event, file)}
// //                                                         />
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-sm btn-primary"
// //                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
// //                                                             disabled={isBusy}
// //                                                         >
// //                                                             Replace Image
// //                                                         </button>

// //                                                         <button
// //                                                             type="button"
// //                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
// //                                                             onClick={() => handleToggleDraft(file)}
// //                                                             disabled={isBusy}
// //                                                         >
// //                                                             {isDraftUpdating
// //                                                                 ? "Updating status..."
// //                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
// //                                                         </button>

// //                                                         {isAdmin && (
// //                                                             <button
// //                                                                 type="button"
// //                                                                 className="btn btn-sm btn-outline-danger"
// //                                                                 onClick={() => handleDeleteMedia(file)}
// //                                                                 disabled={isBusy}
// //                                                             >
// //                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
// //                                                             </button>
// //                                                         )}
// //                                                     </div>
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     );
// //                                 }) : (
// //                                     <div className="col-12 text-center py-5 text-muted">
// //                                         <h4>No media files found.</h4>
// //                                         <p>Upload a new image above or adjust your search.</p>
// //                                     </div>
// //                                 )}
// //                             </div>
// //                         )}
// //                     </div>
// //                 </div>
// //             </div>

// //             <style dangerouslySetInnerHTML={{ __html: `
// //                 .group-hover-effect:hover {
// //                     transform: translateY(-3px);
// //                     transition: all 0.2s ease-in-out;
// //                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
// //                 }
// //             ` }} />
// //         </AuthMainLayout>
// //     );
// // };

// // export default MediaLibrary;





// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import BulkMediaDetailsModal from "@/app/components/BulkMediaDetailsModal";
// import { getDistinctValues, matchesDateRange, matchesFieldFilter, isTrashRecord, inferMediaType } from "@/utils/cmsListFilters";
// import { toast } from "react-toastify";
// import { getCmsAccess } from "@/utils/cmsAccess";

// const TITLE_MAX = 255;
// const DESCRIPTION_MAX = 1000;

// const initialUploadForm = {
//     file: null,
//     alt_text: "",
//     title: "",
//     description: "",
// };

// const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

// const buildDetails = (file) => ({
//     alt_text: file.alt_text || "",
//     title: file.title || "",
//     description: file.description || "",
// });

// const getExtension = (name = "") => {
//     const match = String(name).match(/\.[^.]+$/);
//     return match ? match[0].toLowerCase() : "";
// };

// /**
//  * Card thumbnail.
//  * Published images load from their public /uploads URL (cache-busted by updated_at so a
//  * replaced image shows immediately). Draft images are hidden from the public site, so their
//  * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
//  */
// const MediaThumb = ({ file, alt, getToken }) => {
//     const isDraft = !!file.is_draft || !!file.is_trashed;
//     const folder = file.folder || "parent-child";
//     const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
//     const [previewUrl, setPreviewUrl] = useState("");
//     const [previewFailed, setPreviewFailed] = useState(false);

//     useEffect(() => {
//         if (!isDraft) {
//             setPreviewUrl("");
//             setPreviewFailed(false);
//             return undefined;
//         }

//         let cancelled = false;
//         let objectUrl = "";
//         setPreviewUrl("");
//         setPreviewFailed(false);

//         api.get(
//             `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
//             {
//                 params: { folder },
//                 responseType: "blob",
//                 headers: { Authorization: `Bearer ${getToken()}` },
//             }
//         )
//             .then((response) => {
//                 if (cancelled) return;
//                 objectUrl = URL.createObjectURL(response.data);
//                 setPreviewUrl(objectUrl);
//             })
//             .catch((error) => {
//                 console.error("Draft preview error:", error);
//                 if (!cancelled) setPreviewFailed(true);
//             });

//         return () => {
//             cancelled = true;
//             if (objectUrl) URL.revokeObjectURL(objectUrl);
//         };
//     }, [isDraft, folder, file.filename, version, getToken]);

//     if (isDraft && !previewUrl) {
//         return (
//             <span className="text-muted small">
//                 {previewFailed ? "Preview unavailable" : "Loading preview..."}
//             </span>
//         );
//     }

//     const src = isDraft
//         ? previewUrl
//         : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

//     return (
//         <img
//             src={src}
//             alt={alt}
//             style={{
//                 maxHeight: "100%",
//                 maxWidth: "100%",
//                 objectFit: "contain",
//                 opacity: isDraft ? 0.6 : 1,
//             }}
//             decoding="async"
//             loading="lazy"
//         />
//     );
// };

// const MediaLibrary = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { isAdmin, canPublish, canDelete } = getCmsAccess(user);

//     const [mediaFiles, setMediaFiles] = useState([]);
//     const [selectedMediaKeys, setSelectedMediaKeys] = useState([]);
//     const [mediaBulkBusy, setMediaBulkBusy] = useState(false);
//     const [showBulkMediaDetails, setShowBulkMediaDetails] = useState(false);
//     const [loading, setLoading] = useState(true);
//     const [uploading, setUploading] = useState(false);
//     const [savingKey, setSavingKey] = useState("");
//     const [deletingMediaKey, setDeletingMediaKey] = useState("");
//     const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
//     const [searchTerm, setSearchTerm] = useState("");
//     const [mediaFilters, setMediaFilters] = useState({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
//     const [uploadForm, setUploadForm] = useState(initialUploadForm);
//     // Editable alt text / title / description per image, keyed by "folder/filename".
//     const [detailDrafts, setDetailDrafts] = useState({});
//     const [uploadFieldKey, setUploadFieldKey] = useState(0);

//     const getToken = useCallback(
//         () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
//         [authToken, user]
//     );

//     const authHeaders = useCallback(
//         () => ({ Authorization: `Bearer ${getToken()}` }),
//         [getToken]
//     );

//     const fetchMedia = useCallback(async () => {
//         setLoading(true);
//         try {
//             const response = await api.get("/cms-parent-child/media-library", {
//                 headers: { Authorization: `Bearer ${getToken()}` }
//             });
//             const files = response.data || [];
//             setMediaFiles(files);
//             setSelectedMediaKeys((current) => current.filter((key) => files.some((file) => getMediaKey(file) === key && !(file.is_trashed || isTrashRecord(file)))));
//             setDetailDrafts(
//                 files.reduce((accumulator, file) => {
//                     accumulator[getMediaKey(file)] = buildDetails(file);
//                     return accumulator;
//                 }, {})
//             );
//         } catch (err) {
//             console.error("Fetch Media Error:", err);
//             toast.error("Failed to load media library.");
//         } finally {
//             setLoading(false);
//         }
//     }, [getToken]);

//     useEffect(() => {
//         fetchMedia();
//     }, [fetchMedia]);

//     // Updates one card from a server response, so unsaved edits on other cards are not lost.
//     const applyUpdatedMedia = useCallback((media) => {
//         if (!media?.filename) return false;
//         const key = getMediaKey(media);

//         setMediaFiles((previous) => {
//             const exists = previous.some((item) => getMediaKey(item) === key);
//             return exists
//                 ? previous.map((item) => (getMediaKey(item) === key ? media : item))
//                 : [media, ...previous];
//         });
//         setDetailDrafts((previous) => ({ ...previous, [key]: buildDetails(media) }));
//         return true;
//     }, []);

//     const formatBytes = (bytes) => {
//         if (!bytes) return "0 Bytes";
//         const k = 1024;
//         const sizes = ["Bytes", "KB", "MB", "GB"];
//         const i = Math.floor(Math.log(bytes) / Math.log(k));
//         return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
//     };

//     const handleCopyUrl = async (url) => {
//         await navigator.clipboard.writeText(url);
//         toast.success("Image URL copied to clipboard.");
//     };

//     const handleCopyHtml = async (file) => {
//         const details = detailDrafts[getMediaKey(file)] || buildDetails(file);
//         const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
//         const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
//         const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";

//         await navigator.clipboard.writeText(
//             `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
//         );
//         toast.success("Image HTML copied with alt text.");
//     };

//     const handleUploadFieldChange = (event) => {
//         const { name, value, files } = event.target;
//         if (name === "file") {
//             const selectedFile = files?.[0] || null;
//             setUploadForm((prev) => ({ ...prev, file: selectedFile }));
//             return;
//         }
//         setUploadForm((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleUploadSubmit = async (event) => {
//         event.preventDefault();

//         if (!uploadForm.file) {
//             toast.error("Please choose an image to upload.");
//             return;
//         }

//         if (!uploadForm.file.type.startsWith("image/")) {
//             toast.error("Only image files are allowed.");
//             return;
//         }

//         if (!uploadForm.alt_text.trim()) {
//             toast.error("Alt text is mandatory before upload.");
//             return;
//         }

//         // Hard limit: CMS images must be 1 MB or smaller (the server converts them to WebP under 200 KB).
//         if (uploadForm.file.size > 1024 * 1024) {
//             const sizeMb = (uploadForm.file.size / (1024 * 1024)).toFixed(2);
//             toast.error(`This image is ${sizeMb} MB. Images must be 1 MB or smaller - please choose a smaller file.`);
//             return;
//         }

//         setUploading(true);

//         const formData = new FormData();
//         formData.append("image", uploadForm.file);
//         formData.append("alt_text", uploadForm.alt_text.trim());
//         formData.append("title", uploadForm.title.trim());
//         formData.append("description", uploadForm.description.trim());

//         try {
//             const response = await api.post("/cms-parent-child/upload-image", formData, {
//                 headers: {
//                     Authorization: `Bearer ${getToken()}`,
//                     "Content-Type": "multipart/form-data",
//                 }
//             });

//             if (response.status === 201 || response.status === 200) {
//                 toast.success("Image uploaded to media library.");
//                 setUploadForm(initialUploadForm);
//                 setUploadFieldKey((prev) => prev + 1);
//                 if (!applyUpdatedMedia(response.data)) await fetchMedia();
//             }
//         } catch (error) {
//             console.error("Upload Error:", error);
//             toast.error(error.response?.data?.message || "Failed to upload image.");
//         } finally {
//             setUploading(false);
//         }
//     };

//     const handleDetailChange = (mediaKey, field, value) => {
//         setDetailDrafts((prev) => ({
//             ...prev,
//             [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
//         }));
//     };

//     // Saves title, description and alt text together.
//     const handleSaveDetails = async (file) => {
//         const folder = file.folder || "parent-child";
//         const mediaKey = getMediaKey(file);
//         const draft = detailDrafts[mediaKey] || buildDetails(file);
//         const altText = (draft.alt_text || "").trim();
//         const title = (draft.title || "").trim();
//         const description = (draft.description || "").trim();

//         if (!altText) {
//             toast.error("Alt text is mandatory.");
//             return;
//         }
//         if (title.length > TITLE_MAX) {
//             toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
//             return;
//         }
//         if (description.length > DESCRIPTION_MAX) {
//             toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
//             return;
//         }

//         setSavingKey(mediaKey);

//         try {
//             const response = await api.patch(
//                 `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
//                 { alt_text: altText, title, description, folder },
//                 { headers: { Authorization: `Bearer ${getToken()}` } }
//             );

//             if (response.status === 200) {
//                 toast.success("Image details updated.");
//                 if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
//             }
//         } catch (error) {
//             console.error("Update Details Error:", error);
//             toast.error(error.response?.data?.message || "Failed to update image details.");
//         } finally {
//             setSavingKey("");
//         }
//     };

//     const handleReplaceImage = async (event, fileRecord) => {
//         const file = event.target.files?.[0];
//         if (!file) return;

//         if (!file.type.startsWith("image/")) {
//             toast.error("Please select a valid image file.");
//             event.target.value = null;
//             return;
//         }

//         if (file.size > 1024 * 1024) {
//             toast.error(`This replacement image is ${(file.size / (1024 * 1024)).toFixed(2)} MB. Images must be 1 MB or smaller - please choose a smaller file.`);
//             event.target.value = null;
//             return;
//         }

//         // The server keeps the same URL, so the new file must use the same format.
//         const originalExt = getExtension(fileRecord.filename);
//         const newExt = getExtension(file.name);
//         if (originalExt && newExt && originalExt !== newExt) {
//             toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
//             event.target.value = null;
//             return;
//         }

//         const mediaKey = getMediaKey(fileRecord);
//         const activeAltText = (detailDrafts[mediaKey]?.alt_text || fileRecord.alt_text || "").trim();
//         if (!activeAltText) {
//             toast.error("Add alt text before replacing the image.");
//             event.target.value = null;
//             return;
//         }

//         if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
//             setUploading(true);

//             const formData = new FormData();
//             formData.append("image", file);
//             formData.append("alt_text", activeAltText);
//             formData.append("folder", fileRecord.folder || "parent-child");

//             try {
//                 const response = await api.post(
//                     `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
//                     formData,
//                     {
//                         headers: {
//                             Authorization: `Bearer ${getToken()}`,
//                             "Content-Type": "multipart/form-data",
//                         }
//                     }
//                 );

//                 if (response.status === 201 || response.status === 200) {
//                     toast.success("Image replaced. Existing URLs will keep working.");
//                     if (!applyUpdatedMedia(response.data?.media)) await fetchMedia();
//                 }
//             } catch (error) {
//                 console.error("Replacement Error:", error);
//                 toast.error(error.response?.data?.message || "Failed to replace image.");
//             } finally {
//                 setUploading(false);
//                 event.target.value = null;
//             }
//         } else {
//             event.target.value = null;
//         }
//     };

//     const handleToggleDraft = async (fileRecord) => {
//         const folder = fileRecord.folder || "parent-child";
//         const mediaKey = `${folder}/${fileRecord.filename}`;
//         const nextIsDraft = !fileRecord.is_draft;
//         const confirmed = window.confirm(
//             nextIsDraft
//                 ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
//                 : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
//         );

//         if (!confirmed) return;

//         setDraftUpdatingMediaKey(mediaKey);
//         try {
//             const response = await api.patch(
//                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
//                 { folder, is_draft: nextIsDraft },
//                 { headers: { Authorization: `Bearer ${getToken()}` } }
//             );
//             toast.success(nextIsDraft
//                 ? "Image moved to Draft. The original file and page references were retained."
//                 : "Image published successfully.");

//             // Only change the draft flag on this card; keep any unsaved text the editor typed.
//             const media = response.data?.media;
//             if (media?.filename) {
//                 setMediaFiles((previous) =>
//                     previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
//                 );
//             } else {
//                 await fetchMedia();
//             }
//         } catch (error) {
//             console.error("Update Media Draft Error:", error);
//             toast.error(error.response?.data?.message || "Failed to update image publication status.");
//         } finally {
//             setDraftUpdatingMediaKey("");
//         }
//     };

//     const handleDeleteMedia = async (fileRecord) => {
//         if (!isAdmin) {
//             toast.error("Only administrators can delete media files.");
//             return;
//         }

//         const folder = fileRecord.folder || "parent-child";
//         const mediaKey = `${folder}/${fileRecord.filename}`;
//         const confirmed = window.confirm(
//             `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
//         );

//         if (!confirmed) return;

//         setDeletingMediaKey(mediaKey);

//         try {
//             await api.delete(
//                 `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
//                 {
//                     data: { folder },
//                     headers: { Authorization: `Bearer ${getToken()}` },
//                 }
//             );

//             setMediaFiles((previous) =>
//                 previous.filter((item) => getMediaKey(item) !== mediaKey)
//             );
//             setDetailDrafts((previous) => {
//                 const next = { ...previous };
//                 delete next[mediaKey];
//                 return next;
//             });

//             toast.success("Image permanently deleted from the media library.");
//         } catch (error) {
//             console.error("Delete Media Error:", error);
//             toast.error(error.response?.data?.message || "Failed to delete image.");
//         } finally {
//             setDeletingMediaKey("");
//         }
//     };

//     const mediaTypeOptions = Array.from(new Set(mediaFiles.map((file) => inferMediaType(file)))).sort();
//     const mediaAuthorFields = ["author", "author_name", "uploaded_by", "created_by"];
//     const mediaCategoryFields = ["category", "category_name", "folder"];
//     const mediaAuthorOptions = getDistinctValues(mediaFiles, mediaAuthorFields);
//     const mediaCategoryOptions = getDistinctValues(mediaFiles, mediaCategoryFields);
//     const filteredMedia = mediaFiles.filter((file) => {
//         const searchValue = searchTerm.trim().toLocaleLowerCase();
//         const searchMatches = !searchValue || [file.filename, file.name, file.url, file.alt_text, file.title, file.description]
//             .filter(Boolean).join(" ").toLocaleLowerCase().includes(searchValue);
//         const fileStatus = (file.is_trashed || isTrashRecord(file)) ? "trash" : (file.is_draft || String(file.status || "").toLocaleLowerCase() === "draft" ? "draft" : "published");
//         const statusMatches = mediaFilters.status ? fileStatus === mediaFilters.status : fileStatus !== "trash";
//         return searchMatches && statusMatches &&
//             (!mediaFilters.type || inferMediaType(file) === mediaFilters.type) &&
//             matchesFieldFilter(file, mediaAuthorFields, mediaFilters.author) &&
//             matchesFieldFilter(file, mediaCategoryFields, mediaFilters.category) &&
//             matchesDateRange(file, mediaFilters.dateFrom, mediaFilters.dateTo, ["created_at", "uploaded_at", "updated_at", "date"]);
//     });
//     const selectableVisibleMedia = filteredMedia.filter((file) => !(file.is_trashed || isTrashRecord(file)));
//     const allVisibleMediaSelected = selectableVisibleMedia.length > 0 && selectableVisibleMedia.every((file) => selectedMediaKeys.includes(getMediaKey(file)));
//     const toggleMediaSelection = (file) => {
//         const key = getMediaKey(file);
//         setSelectedMediaKeys((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key]);
//     };
//     const toggleAllVisibleMedia = (checked) => {
//         const visibleKeys = selectableVisibleMedia.map(getMediaKey);
//         setSelectedMediaKeys((current) => checked ? Array.from(new Set([...current, ...visibleKeys])) : current.filter((key) => !visibleKeys.includes(key)));
//     };
//     const runMediaBulkAction = async (action, details = {}) => {
//         if (!selectedMediaKeys.length || mediaBulkBusy) return;
//         const selected = mediaFiles.filter((file) => selectedMediaKeys.includes(getMediaKey(file)) && !(file.is_trashed || isTrashRecord(file)));
//         if (!selected.length) { setSelectedMediaKeys([]); toast.info("Select active images first."); return; }
//         const labels = { publish: "publish", unpublish: "unpublish", trash: "move to Trash", details: "update image SEO details for" };
//         const prompt = action === "details"
//             ? `Apply the entered image SEO fields to ${selected.length} selected image(s)? Only filled fields will change.`
//             : `Are you sure you want to ${labels[action]} ${selected.length} selected image(s)?`;
//         if (!window.confirm(prompt)) return;
//         setMediaBulkBusy(true);
//         try {
//             const response = await api.patch("/cms-parent-child/media-library/bulk", {
//                 action,
//                 items: selected.map((file) => ({ filename: file.filename, folder: file.folder || "parent-child" })),
//                 ...(action === "details" ? { details } : {}),
//             }, { headers: authHeaders() });
//             toast.success(response.data?.message || "Bulk action completed.");
//             setSelectedMediaKeys([]);
//             setShowBulkMediaDetails(false);
//             await fetchMedia();
//         } catch (error) {
//             const message = error?.response?.data?.message;
//             toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
//         } finally {
//             setMediaBulkBusy(false);
//         }
//     };

//     const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
//     const resetMediaFilters = () => { setSearchTerm(""); setMediaFilters({ type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" }); };

//     return (
//         <AuthMainLayout>
//             <BulkMediaDetailsModal open={showBulkMediaDetails} selectedCount={selectedMediaKeys.length} busy={mediaBulkBusy} onClose={() => setShowBulkMediaDetails(false)} onSubmit={(details) => runMediaBulkAction("details", details)} />
//             <div className="container-fluid my-5">
//                 <div className="card shadow-sm border-0 mb-4">
//                     <div className="card-body p-4">
//                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
//                             <div>
//                                 <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
//                                 <p className="text-muted mb-0 small">
//                                     Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
//                                 </p>
//                             </div>
//                             <span className="badge bg-primary fs-6">{mediaFiles.length} Files</span>
//                         </div>

//                         <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
//                             <div className="col-lg-4 col-md-12">
//                                 <label className="form-label fw-semibold">Upload Image</label>
//                                 <input
//                                     key={uploadFieldKey}
//                                     type="file"
//                                     className="form-control"
//                                     name="file"
//                                     accept="image/*"
//                                     onChange={handleUploadFieldChange}
//                                     required
//                                 />
//                                 {uploadForm.file && uploadForm.file.size > 1024 * 1024 && (
//                                     <div className="form-text text-danger" role="alert">
//                                         Too large ({formatBytes(uploadForm.file.size)}). Images must be 1 MB or smaller - choose a smaller file.
//                                     </div>
//                                 )}
//                                 {uploadForm.file && uploadForm.file.size <= 1024 * 1024 && (
//                                     <div className="form-text text-muted">
//                                         Selected: {formatBytes(uploadForm.file.size)}. Images are converted to WebP under 200 KB on the server.
//                                     </div>
//                                 )}
//                             </div>
//                             <div className="col-lg-4 col-md-6">
//                                 <label className="form-label fw-semibold">Image Title</label>
//                                 <input
//                                     type="text"
//                                     className="form-control"
//                                     name="title"
//                                     maxLength={TITLE_MAX}
//                                     placeholder="Enter image title"
//                                     value={uploadForm.title}
//                                     onChange={handleUploadFieldChange}
//                                 />
//                             </div>
//                             <div className="col-lg-4 col-md-6">
//                                 <label className="form-label fw-semibold">Image Description</label>
//                                 <input
//                                     type="text"
//                                     className="form-control"
//                                     name="description"
//                                     maxLength={DESCRIPTION_MAX}
//                                     placeholder="Enter image description"
//                                     value={uploadForm.description}
//                                     onChange={handleUploadFieldChange}
//                                 />
//                             </div>
//                             <div className="col-lg-5 col-md-8">
//                                 <label className="form-label fw-semibold">Alt Text</label>
//                                 <input
//                                     type="text"
//                                     className="form-control"
//                                     name="alt_text"
//                                     placeholder="Describe the image for SEO and accessibility"
//                                     value={uploadForm.alt_text}
//                                     onChange={handleUploadFieldChange}
//                                     required
//                                 />
//                             </div>
//                             <div className="col-lg-3 col-md-4">
//                                 <button
//                                     type="submit"
//                                     className="btn btn-primary w-100"
//                                     disabled={uploading}
//                                 >
//                                     {uploading ? "Uploading..." : "Upload to Library"}
//                                 </button>
//                             </div>
//                         </form>

//                         <div className="alert alert-light border mt-4 mb-0 small">
//                             Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
//                         </div>
//                     </div>
//                 </div>

//                 <div className="card shadow-sm border-0">
//                     <div className="card-body p-4">
//                         <div className="mb-4">
//                             <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
//                                 <h2 className="h5 mb-0">Library Assets</h2>
//                                 <span className="small text-muted">Showing {filteredMedia.length} of {mediaFiles.length} files</span>
//                             </div>
//                             <div className="row g-3 align-items-end">
//                                 <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
//                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option>{mediaTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
//                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
//                                 {mediaAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={mediaFilters.author} onChange={(event) => updateMediaFilter("author", event.target.value)}><option value="">All authors</option>{mediaAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                                 {mediaCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Folder</label><select className="form-select" value={mediaFilters.category} onChange={(event) => updateMediaFilter("category", event.target.value)}><option value="">All categories</option>{mediaCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
//                                 <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
//                                 <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
//                             </div>
//                         </div>

//                         <div className="d-flex flex-wrap align-items-center gap-2 mt-3 mb-3 p-3 border rounded bg-white">
//                             <label className="form-check mb-0 me-2">
//                                 <input type="checkbox" className="form-check-input" checked={allVisibleMediaSelected} onChange={(event) => toggleAllVisibleMedia(event.target.checked)} disabled={!selectableVisibleMedia.length || mediaBulkBusy} />
//                                 <span className="form-check-label">Select visible images</span>
//                             </label>
//                             <span className="small text-muted me-auto">{selectedMediaKeys.length} selected</span>
//                             {canPublish && <>
//                                 <button type="button" className="btn btn-sm btn-success" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("publish")}>Publish</button>
//                                 <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("unpublish")}>Unpublish</button>
//                             </>}
//                             <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => setShowBulkMediaDetails(true)}>Edit Image SEO</button>
//                             {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("trash")}>Move to Trash</button>}
//                             {selectedMediaKeys.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={mediaBulkBusy} onClick={() => setSelectedMediaKeys([])}>Clear selection</button>}
//                         </div>
//                         <div className="small text-muted mb-3">Image folders form part of the public URL, so bulk folder/category moves are disabled to avoid breaking existing website references.</div>

//                         {loading ? (
//                             <div className="text-center py-5">
//                                 <div className="spinner-border text-primary" role="status"></div>
//                             </div>
//                         ) : (
//                             <div className="row g-4">
//                                 {filteredMedia.length > 0 ? filteredMedia.map((file) => {
//                                     const folder = file.folder || "parent-child";
//                                     const mediaKey = `${folder}/${file.filename}`;
//                                     const isDeleting = deletingMediaKey === mediaKey;
//                                     const isSaving = savingKey === mediaKey;
//                                     const isDraftUpdating = draftUpdatingMediaKey === mediaKey;
//                                     const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
//                                     const details = detailDrafts[mediaKey] || buildDetails(file);
//                                     const replaceInputId = `replace-${mediaKey}`;

//                                     return (
//                                         <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
//                                             <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
//                                                 {!(file.is_trashed || isTrashRecord(file)) && <label className="position-absolute top-0 start-0 m-2 bg-white rounded px-2 py-1 shadow-sm" style={{ zIndex: 2 }}>
//                                                     <input type="checkbox" className="form-check-input mt-0" aria-label={`Select image ${file.filename}`} checked={selectedMediaKeys.includes(mediaKey)} onChange={() => toggleMediaSelection(file)} disabled={mediaBulkBusy} />
//                                                 </label>}
//                                                 <div
//                                                     className="bg-light d-flex align-items-center justify-content-center p-2"
//                                                     style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
//                                                 >
//                                                     <MediaThumb
//                                                         file={file}
//                                                         alt={details.alt_text || file.alt_text || file.filename}
//                                                         getToken={getToken}
//                                                     />
//                                                 </div>

//                                                 <div className="card-body p-3 d-flex flex-column">
//                                                     <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
//                                                         <h6 className="card-title text-truncate mb-0" title={file.filename}>
//                                                             {file.filename}
//                                                         </h6>
//                                                         <span
//                                                             className={`badge flex-shrink-0 ${file.is_trashed ? "bg-danger" : file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
//                                                             title={file.is_trashed ? "In Trash: hidden from the website" : file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
//                                                         >
//                                                             {file.is_trashed ? "Trash" : file.is_draft ? "Draft" : "Published"}
//                                                         </span>
//                                                     </div>
//                                                     {file.title && (
//                                                         <div className="small fw-semibold text-truncate mb-1" title={file.title}>
//                                                             {file.title}
//                                                         </div>
//                                                     )}
//                                                     <div className="d-flex justify-content-between text-muted small mb-2">
//                                                         <span>
//                                                             {formatBytes(file.size_bytes)}
//                                                             {file.width && file.height ? ` · ${file.width} × ${file.height}px` : ""}
//                                                         </span>
//                                                         <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
//                                                     </div>
//                                                     <div className="text-muted small mb-3">Folder: {folder}</div>

//                                                     {file.is_trashed ? <div className="alert alert-warning small mt-2 mb-0">This image is in Trash. Restore it from the Trash screen before editing.</div> : <>
//                                                     <label className="form-label small fw-semibold">Image Title</label>
//                                                     <input
//                                                         type="text"
//                                                         className="form-control form-control-sm mb-2"
//                                                         maxLength={TITLE_MAX}
//                                                         value={details.title}
//                                                         onChange={(event) => handleDetailChange(mediaKey, "title", event.target.value)}
//                                                         placeholder="Enter image title"
//                                                     />

//                                                     <label className="form-label small fw-semibold">Image Description</label>
//                                                     <textarea
//                                                         className="form-control form-control-sm mb-2"
//                                                         rows="2"
//                                                         maxLength={DESCRIPTION_MAX}
//                                                         value={details.description}
//                                                         onChange={(event) => handleDetailChange(mediaKey, "description", event.target.value)}
//                                                         placeholder="Enter image description"
//                                                     />

//                                                     <label className="form-label small fw-semibold">Alt Text</label>
//                                                     <textarea
//                                                         className="form-control form-control-sm mb-3"
//                                                         rows="3"
//                                                         value={details.alt_text}
//                                                         onChange={(event) => handleDetailChange(mediaKey, "alt_text", event.target.value)}
//                                                         placeholder="Describe this image"
//                                                     />

//                                                     <div className="d-grid gap-2 mt-auto">
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-sm btn-outline-primary"
//                                                             onClick={() => handleSaveDetails(file)}
//                                                             disabled={isBusy}
//                                                         >
//                                                             {isSaving ? "Saving..." : "Save Image Details"}
//                                                         </button>
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-sm btn-outline-secondary"
//                                                             onClick={() => handleCopyUrl(file.url)}
//                                                         >
//                                                             Copy URL
//                                                         </button>
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-sm btn-outline-dark"
//                                                             onClick={() => handleCopyHtml(file)}
//                                                         >
//                                                             Copy HTML
//                                                         </button>

//                                                         <input
//                                                             type="file"
//                                                             id={replaceInputId}
//                                                             className="d-none"
//                                                             accept="image/*"
//                                                             onChange={(event) => handleReplaceImage(event, file)}
//                                                         />
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-sm btn-primary"
//                                                             onClick={() => document.getElementById(replaceInputId)?.click()}
//                                                             disabled={isBusy}
//                                                         >
//                                                             Replace Image
//                                                         </button>

//                                                         <button
//                                                             type="button"
//                                                             className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
//                                                             onClick={() => handleToggleDraft(file)}
//                                                             disabled={isBusy}
//                                                         >
//                                                             {isDraftUpdating
//                                                                 ? "Updating status..."
//                                                                 : (file.is_draft ? "Publish Image" : "Move to Draft")}
//                                                         </button>

//                                                         {isAdmin && (
//                                                             <button
//                                                                 type="button"
//                                                                 className="btn btn-sm btn-outline-danger"
//                                                                 onClick={() => handleDeleteMedia(file)}
//                                                                 disabled={isBusy}
//                                                             >
//                                                                 {isDeleting ? "Deleting..." : "Delete Image"}
//                                                             </button>
//                                                         )}
//                                                     </div>
//                                                     </>}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     );
//                                 }) : (
//                                     <div className="col-12 text-center py-5 text-muted">
//                                         <h4>No media files found.</h4>
//                                         <p>Upload a new image above or adjust your search.</p>
//                                     </div>
//                                 )}
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             <style dangerouslySetInnerHTML={{ __html: `
//                 .group-hover-effect:hover {
//                     transform: translateY(-3px);
//                     transition: all 0.2s ease-in-out;
//                     box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
//                 }
//             ` }} />
//         </AuthMainLayout>
//     );
// };

// export default MediaLibrary;




"use client";

import React, { useState, useEffect, useCallback, useRef, memo } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import BulkMediaDetailsModal from "@/app/components/BulkMediaDetailsModal";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";

const TITLE_MAX = 255;
const DESCRIPTION_MAX = 1000;
const PAGE_SIZE = 10;
const EMPTY_FILTERS = { type: "", status: "", folder: "", dateFrom: "", dateTo: "" };
const isVideo = (name = "") => /\.(mp4|webm|mov|m4v|ogv)$/i.test(name);
const isImage = (name = "") => /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(name);
const formatBytes = (bytes) => {
    if (!bytes) return "0 Bytes";
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
};

const initialUploadForm = {
    file: null,
    alt_text: "",
    title: "",
    description: "",
};

const getMediaKey = (file) => `${file.folder || "parent-child"}/${file.filename}`;

const buildDetails = (file) => ({
    alt_text: file.alt_text || "",
    title: file.title || "",
    description: file.description || "",
});

const getExtension = (name = "") => {
    const match = String(name).match(/\.[^.]+$/);
    return match ? match[0].toLowerCase() : "";
};

/**
 * Card thumbnail.
 * Published images load from their public /uploads URL (cache-busted by updated_at so a
 * replaced image shows immediately). Draft images are hidden from the public site, so their
 * bytes are fetched through the authenticated preview endpoint and stay visible to editors.
 */
const MediaThumb = ({ file, alt, getToken }) => {
    const isDraft = !!file.is_draft || !!file.is_trashed;
    const folder = file.folder || "parent-child";
    const version = file.updated_at ? new Date(file.updated_at).getTime() : "";
    const [previewUrl, setPreviewUrl] = useState("");
    const [previewFailed, setPreviewFailed] = useState(false);

    useEffect(() => {
        if (!isDraft) {
            setPreviewUrl("");
            setPreviewFailed(false);
            return undefined;
        }

        let cancelled = false;
        let objectUrl = "";
        setPreviewUrl("");
        setPreviewFailed(false);

        api.get(
            `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/preview`,
            {
                params: { folder },
                responseType: "blob",
                headers: { Authorization: `Bearer ${getToken()}` },
            }
        )
            .then((response) => {
                if (cancelled) return;
                objectUrl = URL.createObjectURL(response.data);
                setPreviewUrl(objectUrl);
            })
            .catch((error) => {
                console.error("Draft preview error:", error);
                if (!cancelled) setPreviewFailed(true);
            });

        return () => {
            cancelled = true;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [isDraft, folder, file.filename, version, getToken]);

    if (isDraft && !previewUrl) {
        return (
            <span className="text-muted small">
                {previewFailed ? "Preview unavailable" : "Loading preview..."}
            </span>
        );
    }

    const src = isDraft
        ? previewUrl
        : `${file.url}${file.url.includes("?") ? "&" : "?"}v=${version}`;

    const mediaStyle = { maxHeight: "100%", maxWidth: "100%", objectFit: "contain", opacity: isDraft ? 0.6 : 1 };

    if (isVideo(file.filename)) {
        // "#t=0.1" makes the browser paint the first scene instead of a blank box
        return <video src={`${src}#t=0.1`} style={mediaStyle} preload="metadata" muted playsInline controls />;
    }
    if (!isImage(file.filename)) {
        return <a href={file.url} target="_blank" rel="noreferrer" className="small">Open file</a>;
    }

    return (
        <img
            src={src}
            alt={alt}
            style={{
                maxHeight: "100%",
                maxWidth: "100%",
                objectFit: "contain",
                opacity: isDraft ? 0.6 : 1,
            }}
            decoding="async"
            loading="lazy"
        />
    );
};

/** One card. It owns its input text, so typing re-renders only this card, not the whole library. */
const MediaCard = memo(function MediaCard({ file, selected, bulkBusy, isSaving, isDeleting, isDraftUpdating, uploading, isAdmin, getToken, actions }) {
    const [details, setDetails] = useState(() => buildDetails(file));
    useEffect(() => setDetails(buildDetails(file)), [file]);
    const change = (field, value) => setDetails((current) => ({ ...current, [field]: value }));

    const folder = file.folder || "parent-child";
    const mediaKey = getMediaKey(file);
    const isBusy = isDeleting || isSaving || isDraftUpdating || uploading;
    const replaceInputId = `replace-${mediaKey}`;

    return (
        <div className="card h-100 shadow-sm border-light position-relative overflow-hidden group-hover-effect">
                                                {!file.is_trashed && <label className="position-absolute top-0 start-0 m-2 bg-white rounded px-2 py-1 shadow-sm" style={{ zIndex: 2 }}>
                                                    <input type="checkbox" className="form-check-input mt-0" aria-label={`Select image ${file.filename}`} checked={selected} onChange={() => actions.current.toggle(file)} disabled={bulkBusy} />
                                                </label>}
                                                <div
                                                    className="bg-light d-flex align-items-center justify-content-center p-2"
                                                    style={{ height: "180px", borderBottom: "1px solid #f0f0f0" }}
                                                >
                                                    <MediaThumb
                                                        file={file}
                                                        alt={details.alt_text || file.alt_text || file.filename}
                                                        getToken={getToken}
                                                    />
                                                </div>

                                                <div className="card-body p-3 d-flex flex-column">
                                                    <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                                                        <h6 className="card-title text-truncate mb-0" title={file.filename}>
                                                            {file.filename}
                                                        </h6>
                                                        <span
                                                            className={`badge flex-shrink-0 ${file.is_trashed ? "bg-danger" : file.is_draft ? "bg-warning text-dark" : "bg-success"}`}
                                                            title={file.is_trashed ? "In Trash: hidden from the website" : file.is_draft ? "Draft: hidden from the website" : "Published: visible on the website"}
                                                        >
                                                            {file.is_trashed ? "Trash" : file.is_draft ? "Draft" : "Published"}
                                                        </span>
                                                    </div>
                                                    {file.title && (
                                                        <div className="small fw-semibold text-truncate mb-1" title={file.title}>
                                                            {file.title}
                                                        </div>
                                                    )}
                                                    <div className="d-flex justify-content-between text-muted small mb-2">
                                                        <span>
                                                            {formatBytes(file.size_bytes)}
                                                            {file.width && file.height ? ` · ${file.width} × ${file.height}px` : ""}
                                                        </span>
                                                        <span>{new Date(file.updated_at || file.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                    <div className="text-muted small mb-3">Folder: {folder}</div>

                                                    {file.is_trashed ? <div className="alert alert-warning small mt-2 mb-0">This image is in Trash. Restore it from the Trash screen before editing.</div> : <>
                                                    <label className="form-label small fw-semibold">Image Title</label>
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm mb-2"
                                                        maxLength={TITLE_MAX}
                                                        value={details.title}
                                                        onChange={(event) => change("title", event.target.value)}
                                                        placeholder="Enter image title"
                                                    />

                                                    <label className="form-label small fw-semibold">Image Description</label>
                                                    <textarea
                                                        className="form-control form-control-sm mb-2"
                                                        rows="2"
                                                        maxLength={DESCRIPTION_MAX}
                                                        value={details.description}
                                                        onChange={(event) => change("description", event.target.value)}
                                                        placeholder="Enter image description"
                                                    />

                                                    <label className="form-label small fw-semibold">Alt Text</label>
                                                    <textarea
                                                        className="form-control form-control-sm mb-3"
                                                        rows="3"
                                                        value={details.alt_text}
                                                        onChange={(event) => change("alt_text", event.target.value)}
                                                        placeholder="Describe this image"
                                                    />

                                                    <div className="d-grid gap-2 mt-auto">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => actions.current.save(file, details)}
                                                            disabled={isBusy}
                                                        >
                                                            {isSaving ? "Saving..." : "Save Image Details"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-secondary"
                                                            onClick={() => actions.current.copyUrl(file.url)}
                                                        >
                                                            Copy URL
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-dark"
                                                            onClick={() => actions.current.copyHtml(file, details)}
                                                        >
                                                            Copy HTML
                                                        </button>

                                                        <input
                                                            type="file"
                                                            id={replaceInputId}
                                                            className="d-none"
                                                            accept={isVideo(file.filename) ? "video/mp4,video/webm" : "image/*"}
                                                            onChange={(event) => actions.current.replace(event, file, details)}
                                                        />
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-primary"
                                                            onClick={() => document.getElementById(replaceInputId)?.click()}
                                                            disabled={isBusy}
                                                        >
                                                            Replace Image
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className={`btn btn-sm ${file.is_draft ? "btn-outline-success" : "btn-outline-warning"}`}
                                                            onClick={() => actions.current.toggleDraft(file)}
                                                            disabled={isBusy}
                                                        >
                                                            {isDraftUpdating
                                                                ? "Updating status..."
                                                                : (file.is_draft ? "Publish Image" : "Move to Draft")}
                                                        </button>

                                                        {isAdmin && (
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => actions.current.remove(file)}
                                                                disabled={isBusy}
                                                            >
                                                                {isDeleting ? "Deleting..." : "Delete Image"}
                                                            </button>
                                                        )}
                                                    </div>
                                                    </>}
                                                </div>
                                            </div>
    );
});

const MediaLibrary = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { isAdmin, canPublish, canDelete } = getCmsAccess(user);

    const [mediaFiles, setMediaFiles] = useState([]);
    const [selectedMediaKeys, setSelectedMediaKeys] = useState([]);
    const [mediaBulkBusy, setMediaBulkBusy] = useState(false);
    const [showBulkMediaDetails, setShowBulkMediaDetails] = useState(false);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [savingKey, setSavingKey] = useState("");
    const [deletingMediaKey, setDeletingMediaKey] = useState("");
    const [draftUpdatingMediaKey, setDraftUpdatingMediaKey] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [search, setSearch] = useState("");
    const [mediaFilters, setMediaFilters] = useState(EMPTY_FILTERS);
    const [total, setTotal] = useState(0);
    const [allTotal, setAllTotal] = useState(0);
    const [folders, setFolders] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false);
    const [loadError, setLoadError] = useState("");
    const [syncing, setSyncing] = useState(false);
    const requestRef = useRef(0);
    const busyRef = useRef(false);
    const sentinelRef = useRef(null);
    const [uploadForm, setUploadForm] = useState(initialUploadForm);
    // Editable alt text / title / description per image, keyed by "folder/filename".
    const [uploadFieldKey, setUploadFieldKey] = useState(0);

    const getToken = useCallback(
        () => authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : ""),
        [authToken, user]
    );

    const authHeaders = useCallback(
        () => ({ Authorization: `Bearer ${getToken()}` }),
        [getToken]
    );

    /** Loads 10 files; offset 0 starts again (new filter, or after a bulk action). */
    const loadMedia = useCallback(async (offset = 0) => {
        if (offset > 0 && busyRef.current) return;
        const request = ++requestRef.current;
        busyRef.current = true;
        setLoadError("");
        if (offset === 0) setLoading(true);
        else setLoadingMore(true);
        try {
            const { data } = await api.get("/cms-parent-child/media-sync/list", {
                params: { ...mediaFilters, search, offset, limit: PAGE_SIZE },
                headers: { Authorization: `Bearer ${getToken()}` },
                timeout: 30000,
            });
            if (request !== requestRef.current) return; // a newer search replaced this one
            setMediaFiles((previous) => {
                if (offset === 0) return data.items;
                const seen = new Set(previous.map(getMediaKey));
                return [...previous, ...data.items.filter((file) => !seen.has(getMediaKey(file)))];
            });
            setTotal(data.total);
            setAllTotal(data.allTotal);
            setFolders(data.folders);
        } catch (err) {
            if (request !== requestRef.current) return;
            console.error("Fetch Media Error:", err);
            setLoadError(err.response?.data?.message || "The media library did not respond. Please try again.");
        } finally {
            if (request === requestRef.current) {
                busyRef.current = false;
                setLoading(false);
                setLoadingMore(false);
            }
        }
    }, [getToken, mediaFilters, search]);

    useEffect(() => {
        const timer = setTimeout(() => setSearch(searchTerm.trim()), 400);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    useEffect(() => {
        setSelectedMediaKeys([]);
        loadMedia(0);
    }, [loadMedia]);

    const hasMore = mediaFiles.length < total;

    // next 10 when the bottom of the grid comes into view
    useEffect(() => {
        const node = sentinelRef.current;
        if (!node || !hasMore || loading || loadingMore || loadError) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) loadMedia(mediaFiles.length);
        });
        observer.observe(node);
        return () => observer.disconnect();
    }, [hasMore, loading, loadingMore, loadError, loadMedia, mediaFiles.length]);

    const applyUpdatedMedia = useCallback((media) => {
        if (!media?.filename) return false;
        const key = getMediaKey(media);
        setMediaFiles((previous) =>
            previous.some((item) => getMediaKey(item) === key)
                ? previous.map((item) => (getMediaKey(item) === key ? media : item))
                : [media, ...previous]
        );
        return true;
    }, []);

    const handleCopyUrl = async (url) => {
        await navigator.clipboard.writeText(url);
        toast.success("Image URL copied to clipboard.");
    };

    const handleCopyHtml = async (file, details) => {
        const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        const altText = escapeAttr(details.alt_text || file.alt_text || file.filename);
        const titleAttr = details.title?.trim() ? ` title="${escapeAttr(details.title.trim())}"` : "";
        await navigator.clipboard.writeText(
            `<img src="${file.url}" alt="${altText}"${titleAttr} decoding="async" loading="lazy" />`
        );
        toast.success("Image HTML copied with alt text.");
    };

    const handleSyncAlt = async () => {
        if (!window.confirm("Copy the alt text already saved on your pages into the Media Library? Alt text you have typed in the library is not changed.")) return;
        setSyncing(true);
        try {
            const { data } = await api.post("/cms-parent-child/media-sync/import-alt", {}, { headers: authHeaders() });
            toast.success(data.message);
            await loadMedia(0);
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not sync alt text.");
        } finally {
            setSyncing(false);
        }
    };

    const handleUploadFieldChange = (event) => {
        const { name, value, files } = event.target;
        if (name === "file") {
            const selectedFile = files?.[0] || null;
            setUploadForm((prev) => ({ ...prev, file: selectedFile }));
            return;
        }
        setUploadForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleUploadSubmit = async (event) => {
        event.preventDefault();

        if (!uploadForm.file) {
            toast.error("Please choose an image to upload.");
            return;
        }

        if (!uploadForm.file.type.startsWith("image/")) {
            toast.error("Only image files are allowed.");
            return;
        }

        if (!uploadForm.alt_text.trim()) {
            toast.error("Alt text is mandatory before upload.");
            return;
        }

        // Hard limit: CMS images must be 1 MB or smaller (the server converts them to WebP under 200 KB).
        if (uploadForm.file.size > 1024 * 1024) {
            const sizeMb = (uploadForm.file.size / (1024 * 1024)).toFixed(2);
            toast.error(`This image is ${sizeMb} MB. Images must be 1 MB or smaller - please choose a smaller file.`);
            return;
        }

        setUploading(true);

        const formData = new FormData();
        formData.append("image", uploadForm.file);
        formData.append("alt_text", uploadForm.alt_text.trim());
        formData.append("title", uploadForm.title.trim());
        formData.append("description", uploadForm.description.trim());

        try {
            const response = await api.post("/cms-parent-child/upload-image", formData, {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                    "Content-Type": "multipart/form-data",
                }
            });

            if (response.status === 201 || response.status === 200) {
                toast.success("Image uploaded to media library.");
                setUploadForm(initialUploadForm);
                setUploadFieldKey((prev) => prev + 1);
                if (!applyUpdatedMedia(response.data)) await loadMedia(0);
            }
        } catch (error) {
            console.error("Upload Error:", error);
            toast.error(error.response?.data?.message || "Failed to upload image.");
        } finally {
            setUploading(false);
        }
    };

    const handleDetailChange = (mediaKey, field, value) => {
        setDetailDrafts((prev) => ({
            ...prev,
            [mediaKey]: { ...(prev[mediaKey] || {}), [field]: value },
        }));
    };

    // Saves title, description and alt text together.
    const handleSaveDetails = async (file, draft) => {
        const folder = file.folder || "parent-child";
        const mediaKey = getMediaKey(file);
        const altText = (draft.alt_text || "").trim();
        const title = (draft.title || "").trim();
        const description = (draft.description || "").trim();

        if (!altText) {
            toast.error("Alt text is mandatory.");
            return;
        }
        if (title.length > TITLE_MAX) {
            toast.error(`Title must be ${TITLE_MAX} characters or fewer.`);
            return;
        }
        if (description.length > DESCRIPTION_MAX) {
            toast.error(`Description must be ${DESCRIPTION_MAX} characters or fewer.`);
            return;
        }

        setSavingKey(mediaKey);

        try {
            const response = await api.patch(
                `/cms-parent-child/media-library/${encodeURIComponent(file.filename)}/details`,
                { alt_text: altText, title, description, folder },
                { headers: { Authorization: `Bearer ${getToken()}` } }
            );

            if (response.status === 200) {
                toast.success("Image details updated.");
                if (!applyUpdatedMedia(response.data?.media)) await loadMedia(0);
            }
        } catch (error) {
            console.error("Update Details Error:", error);
            toast.error(error.response?.data?.message || "Failed to update image details.");
        } finally {
            setSavingKey("");
        }
    };

    const handleReplaceImage = async (event, fileRecord, details) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const video = isVideo(fileRecord.filename);
        if (!file.type.startsWith(video ? "video/" : "image/")) {
            toast.error(`Please select a valid ${video ? "video" : "image"} file.`);
            event.target.value = null;
            return;
        }

        if (file.size > (video ? 10 : 1) * 1024 * 1024) {
            toast.error(`This replacement image is ${(file.size / (1024 * 1024)).toFixed(2)} MB. The limit is ${video ? 10 : 1} MB - please choose a smaller file.`);
            event.target.value = null;
            return;
        }

        // The server keeps the same URL, so the new file must use the same format.
        const originalExt = getExtension(fileRecord.filename);
        const newExt = getExtension(file.name);
        if (originalExt && newExt && originalExt !== newExt) {
            toast.error(`Replacement must be a ${originalExt} file so the existing URL keeps working.`);
            event.target.value = null;
            return;
        }

        const activeAltText = (details.alt_text || fileRecord.alt_text || "").trim();
        if (!activeAltText) {
            toast.error("Add alt text before replacing the image.");
            event.target.value = null;
            return;
        }

        if (window.confirm(`Replace "${fileRecord.filename}" everywhere it is used? The public URL, title, description and draft status will stay the same.`)) {
            setUploading(true);

            const formData = new FormData();
            formData.append("image", file);
            formData.append("alt_text", activeAltText);
            formData.append("folder", fileRecord.folder || "parent-child");

            try {
                const response = await api.post(
                    `/cms-parent-child/replace-image/${encodeURIComponent(fileRecord.filename)}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${getToken()}`,
                            "Content-Type": "multipart/form-data",
                        }
                    }
                );

                if (response.status === 201 || response.status === 200) {
                    toast.success("Image replaced. Existing URLs will keep working.");
                    if (!applyUpdatedMedia(response.data?.media)) await loadMedia(0);
                }
            } catch (error) {
                console.error("Replacement Error:", error);
                toast.error(error.response?.data?.message || "Failed to replace image.");
            } finally {
                setUploading(false);
                event.target.value = null;
            }
        } else {
            event.target.value = null;
        }
    };

    const handleToggleDraft = async (fileRecord) => {
        const folder = fileRecord.folder || "parent-child";
        const mediaKey = `${folder}/${fileRecord.filename}`;
        const nextIsDraft = !fileRecord.is_draft;
        const confirmed = window.confirm(
            nextIsDraft
                ? `Move "${fileRecord.filename}" to Draft? It will be hidden on public website pages wherever this image URL is used. The image file and existing CMS references will not be deleted.`
                : `Publish "${fileRecord.filename}" again? Its existing URL will become publicly visible wherever it is used.`
        );

        if (!confirmed) return;

        setDraftUpdatingMediaKey(mediaKey);
        try {
            const response = await api.patch(
                `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}/draft`,
                { folder, is_draft: nextIsDraft },
                { headers: { Authorization: `Bearer ${getToken()}` } }
            );
            toast.success(nextIsDraft
                ? "Image moved to Draft. The original file and page references were retained."
                : "Image published successfully.");

            // Only change the draft flag on this card; keep any unsaved text the editor typed.
            const media = response.data?.media;
            if (media?.filename) {
                setMediaFiles((previous) =>
                    previous.map((item) => (getMediaKey(item) === mediaKey ? media : item))
                );
            } else {
                await loadMedia(0);
            }
        } catch (error) {
            console.error("Update Media Draft Error:", error);
            toast.error(error.response?.data?.message || "Failed to update image publication status.");
        } finally {
            setDraftUpdatingMediaKey("");
        }
    };

    const handleDeleteMedia = async (fileRecord) => {
        if (!isAdmin) {
            toast.error("Only administrators can delete media files.");
            return;
        }

        const folder = fileRecord.folder || "parent-child";
        const mediaKey = `${folder}/${fileRecord.filename}`;
        const confirmed = window.confirm(
            `Permanently delete "${fileRecord.filename}" from the "${folder}" folder?\n\nThis removes the actual image file. Any website page or content that currently uses this image URL may display a broken image.\n\nTip: use "Move to Draft" instead if you only want to hide it from the website.\n\nThis action cannot be undone.`
        );

        if (!confirmed) return;

        setDeletingMediaKey(mediaKey);

        try {
            await api.delete(
                `/cms-parent-child/media-library/${encodeURIComponent(fileRecord.filename)}`,
                {
                    data: { folder },
                    headers: { Authorization: `Bearer ${getToken()}` },
                }
            );

            setMediaFiles((previous) =>
                previous.filter((item) => getMediaKey(item) !== mediaKey)
            );
            setTotal((count) => Math.max(count - 1, 0));
            setAllTotal((count) => Math.max(count - 1, 0));

            toast.success("Image permanently deleted from the media library.");
        } catch (error) {
            console.error("Delete Media Error:", error);
            toast.error(error.response?.data?.message || "Failed to delete image.");
        } finally {
            setDeletingMediaKey("");
        }
    };

    const selectableVisibleMedia = mediaFiles.filter((file) => !file.is_trashed);
    const allVisibleMediaSelected = selectableVisibleMedia.length > 0 && selectableVisibleMedia.every((file) => selectedMediaKeys.includes(getMediaKey(file)));
    const toggleMediaSelection = (file) => {
        const key = getMediaKey(file);
        setSelectedMediaKeys((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key]);
    };
    const toggleAllVisibleMedia = (checked) => {
        const visibleKeys = selectableVisibleMedia.map(getMediaKey);
        setSelectedMediaKeys((current) => checked ? Array.from(new Set([...current, ...visibleKeys])) : current.filter((key) => !visibleKeys.includes(key)));
    };
    const runMediaBulkAction = async (action, details = {}) => {
        if (!selectedMediaKeys.length || mediaBulkBusy) return;
        const selected = mediaFiles.filter((file) => selectedMediaKeys.includes(getMediaKey(file)) && !file.is_trashed);
        if (!selected.length) { setSelectedMediaKeys([]); toast.info("Select active images first."); return; }
        const labels = { publish: "publish", unpublish: "unpublish", trash: "move to Trash", details: "update image SEO details for" };
        const prompt = action === "details"
            ? `Apply the entered image SEO fields to ${selected.length} selected image(s)? Only filled fields will change.`
            : `Are you sure you want to ${labels[action]} ${selected.length} selected image(s)?`;
        if (!window.confirm(prompt)) return;
        setMediaBulkBusy(true);
        try {
            const response = await api.patch("/cms-parent-child/media-library/bulk", {
                action,
                items: selected.map((file) => ({ filename: file.filename, folder: file.folder || "parent-child" })),
                ...(action === "details" ? { details } : {}),
            }, { headers: authHeaders() });
            toast.success(response.data?.message || "Bulk action completed.");
            setSelectedMediaKeys([]);
            setShowBulkMediaDetails(false);
            await loadMedia(0);
        } catch (error) {
            const message = error?.response?.data?.message;
            toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
        } finally {
            setMediaBulkBusy(false);
        }
    };

    const updateMediaFilter = (key, value) => setMediaFilters((current) => ({ ...current, [key]: value }));
    const resetMediaFilters = () => { setSearchTerm(""); setSearch(""); setMediaFilters(EMPTY_FILTERS); };

    // cards call the latest handlers through this ref, so they do not re-render when handlers change
    const actions = useRef({});
    actions.current = {
        toggle: toggleMediaSelection, save: handleSaveDetails, copyUrl: handleCopyUrl, copyHtml: handleCopyHtml,
        replace: handleReplaceImage, toggleDraft: handleToggleDraft, remove: handleDeleteMedia,
    };

    return (
        <AuthMainLayout>
            <BulkMediaDetailsModal open={showBulkMediaDetails} selectedCount={selectedMediaKeys.length} busy={mediaBulkBusy} onClose={() => setShowBulkMediaDetails(false)} onSubmit={(details) => runMediaBulkAction("details", details)} />
            <div className="container-fluid my-5">
                <div className="card shadow-sm border-0 mb-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-3">
                            <div>
                                <h1 className="h3 mb-1 text-gray-800">Media Library</h1>
                                <p className="text-muted mb-0 small">
                                    Upload reusable images, keep alt text mandatory, and replace files without changing live URLs.
                                </p>
                            </div>
                            <span className="badge bg-primary fs-6">{allTotal} Files</span>
                        </div>

                        <form onSubmit={handleUploadSubmit} className="row g-3 align-items-end">
                            <div className="col-lg-4 col-md-12">
                                <label className="form-label fw-semibold">Upload Image</label>
                                <input
                                    key={uploadFieldKey}
                                    type="file"
                                    className="form-control"
                                    name="file"
                                    accept="image/*"
                                    onChange={handleUploadFieldChange}
                                    required
                                />
                                {uploadForm.file && uploadForm.file.size > 1024 * 1024 && (
                                    <div className="form-text text-danger" role="alert">
                                        Too large ({formatBytes(uploadForm.file.size)}). Images must be 1 MB or smaller - choose a smaller file.
                                    </div>
                                )}
                                {uploadForm.file && uploadForm.file.size <= 1024 * 1024 && (
                                    <div className="form-text text-muted">
                                        Selected: {formatBytes(uploadForm.file.size)}. Images are converted to WebP under 200 KB on the server.
                                    </div>
                                )}
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <label className="form-label fw-semibold">Image Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    maxLength={TITLE_MAX}
                                    placeholder="Enter image title"
                                    value={uploadForm.title}
                                    onChange={handleUploadFieldChange}
                                />
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <label className="form-label fw-semibold">Image Description</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="description"
                                    maxLength={DESCRIPTION_MAX}
                                    placeholder="Enter image description"
                                    value={uploadForm.description}
                                    onChange={handleUploadFieldChange}
                                />
                            </div>
                            <div className="col-lg-5 col-md-8">
                                <label className="form-label fw-semibold">Alt Text</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="alt_text"
                                    placeholder="Describe the image for SEO and accessibility"
                                    value={uploadForm.alt_text}
                                    onChange={handleUploadFieldChange}
                                    required
                                />
                            </div>
                            <div className="col-lg-3 col-md-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={uploading}
                                >
                                    {uploading ? "Uploading..." : "Upload to Library"}
                                </button>
                            </div>
                        </form>

                        <div className="alert alert-light border mt-4 mb-0 small">
                            Replacement keeps the same URL active, but use the same file format when swapping assets so browser delivery stays correct.
                        </div>
                    </div>
                </div>

                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="mb-4">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                <h2 className="h5 mb-0">Library Assets</h2>
                                <span className="small text-muted">Showing {mediaFiles.length} of {total} files</span>
                                {(isAdmin || canPublish) && <button type="button" className="btn btn-sm btn-outline-primary" onClick={handleSyncAlt} disabled={syncing}>{syncing ? "Syncing..." : "Sync alt text from pages"}</button>}
                            </div>
                            <div className="row g-3 align-items-end">
                                <div className="col-lg-4 col-md-6"><label className="form-label fw-semibold">Search Media</label><input type="search" className="form-control" placeholder="Filename, URL, title, description or alt text..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
                                <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={mediaFilters.type} onChange={(event) => updateMediaFilter("type", event.target.value)}><option value="">All types</option><option value="image">Images</option><option value="video">Videos</option><option value="other">Other</option></select></div>
                                <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={mediaFilters.status} onChange={(event) => updateMediaFilter("status", event.target.value)}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="trash">Trash</option></select></div>
                                <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Folder</label><select className="form-select" value={mediaFilters.folder} onChange={(event) => updateMediaFilter("folder", event.target.value)}><option value="">All folders</option>{folders.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
                                <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded From</label><input type="date" className="form-control" value={mediaFilters.dateFrom} onChange={(event) => updateMediaFilter("dateFrom", event.target.value)} /></div>
                                <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Uploaded To</label><input type="date" className="form-control" min={mediaFilters.dateFrom || undefined} value={mediaFilters.dateTo} onChange={(event) => updateMediaFilter("dateTo", event.target.value)} /></div>
                                <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetMediaFilters}>Clear Filters</button></div>
                            </div>
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-2 mt-3 mb-3 p-3 border rounded bg-white">
                            <label className="form-check mb-0 me-2">
                                <input type="checkbox" className="form-check-input" checked={allVisibleMediaSelected} onChange={(event) => toggleAllVisibleMedia(event.target.checked)} disabled={!selectableVisibleMedia.length || mediaBulkBusy} />
                                <span className="form-check-label">Select visible images</span>
                            </label>
                            <span className="small text-muted me-auto">{selectedMediaKeys.length} selected</span>
                            {canPublish && <>
                                <button type="button" className="btn btn-sm btn-success" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("publish")}>Publish</button>
                                <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("unpublish")}>Unpublish</button>
                            </>}
                            <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => setShowBulkMediaDetails(true)}>Edit Image SEO</button>
                            {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedMediaKeys.length || mediaBulkBusy} onClick={() => runMediaBulkAction("trash")}>Move to Trash</button>}
                            {selectedMediaKeys.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={mediaBulkBusy} onClick={() => setSelectedMediaKeys([])}>Clear selection</button>}
                        </div>
                        <div className="small text-muted mb-3">Image folders form part of the public URL, so bulk folder/category moves are disabled to avoid breaking existing website references.</div>

                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status"></div>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {mediaFiles.length > 0 ? mediaFiles.map((file) => {
                                    const mediaKey = getMediaKey(file);
                                    return (
                                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12" key={mediaKey}>
                                            <MediaCard
                                                file={file}
                                                selected={selectedMediaKeys.includes(mediaKey)}
                                                bulkBusy={mediaBulkBusy}
                                                isSaving={savingKey === mediaKey}
                                                isDeleting={deletingMediaKey === mediaKey}
                                                isDraftUpdating={draftUpdatingMediaKey === mediaKey}
                                                uploading={uploading}
                                                isAdmin={isAdmin}
                                                getToken={getToken}
                                                actions={actions}
                                            />
                                        </div>
                                    );
                                }) : !loadError && (
                                    <div className="col-12 text-center py-5 text-muted">
                                        <h4>No media files found.</h4>
                                        <p>Upload a new image above or adjust your search.</p>
                                    </div>
                                )}
                            </div>
                        )}
                        {loadError && (
                            <div className="alert alert-danger d-flex justify-content-between align-items-center mt-3" role="alert">
                                <span>{loadError}</span>
                                <button type="button" className="btn btn-sm btn-danger" onClick={() => loadMedia(mediaFiles.length)}>Retry</button>
                            </div>
                        )}
                        <div ref={sentinelRef} style={{ height: 1 }} />
                        {loadingMore && <div className="text-center py-3"><div className="spinner-border text-primary" role="status"></div></div>}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .group-hover-effect:hover {
                    transform: translateY(-3px);
                    transition: all 0.2s ease-in-out;
                    box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
                }
            ` }} />
        </AuthMainLayout>
    );
};

export default MediaLibrary;

