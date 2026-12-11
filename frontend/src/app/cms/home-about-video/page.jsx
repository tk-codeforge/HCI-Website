// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import dynamic from "next/dynamic";

// // // const CKEditorComponent = dynamic(
// // //     () => import("../../components/CKEditorComponent"),
// // //     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// // // );

// // // const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // Set this to whatever tag HomeAbout3D renders the title with today,
// // // // so nothing changes on the live site until someone picks a different tag.
// // // const DEFAULT_TITLE_TAG = "h2";
// // // const MAX_IMAGE_BYTES = 200 * 1024;
// // // const validateImage = (file) => {
// // //     if (file.type !== "image/webp") {
// // //         toast.error("Only .webp images are allowed.");
// // //         return false;
// // //     }
// // //     if (file.size > MAX_IMAGE_BYTES) {
// // //         toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// // //         return false;
// // //     }
// // //     return true;
// // // };

// // // const CmsHomeAboutVideo = () => {
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const [loading, setLoading] = useState(true);
// // //     const [saving, setSaving] = useState(false);

// // //     const [formData, setFormData] = useState({
// // //         title: "",
// // //         title_tag: DEFAULT_TITLE_TAG,
// // //         description: "",
// // //         show_video_desktop: true,
// // //         show_video_mobile: true,
// // //         image_url: "", // Just for preview
// // //                 image_alt: "",
// // //         video_url: ""  // Just for preview
// // //     });
    
// // //     const [imageFile, setImageFile] = useState(null);
// // //     const [videoFile, setVideoFile] = useState(null);

// // //     useEffect(() => {
// // //         const fetchSettings = async () => {
// // //             try {
// // //                 const res = await api.get("/home-about-video");
// // //                 if (res.data) {
// // //                     setFormData({
// // //                         title: res.data.title || "",
// // //                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
// // //                         description: res.data.description || "",
// // //                         show_video_desktop: res.data.show_video_desktop,
// // //                         show_video_mobile: res.data.show_video_mobile,
// // //                         image_url: res.data.image,
// // //                                                 image_alt: res.data.image_alt || "",
// // //                         video_url: res.data.video
// // //                     });
// // //                 }
// // //             } catch (err) {
// // //                 toast.error("Failed to load settings.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };
// // //         fetchSettings();
// // //     }, []);

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);

// // //         const data = new FormData();
// // //         data.append("title", formData.title);
// // //         data.append("title_tag", formData.title_tag); 
// // //         data.append("description", formData.description);
// // //                 data.append("image_alt", formData.image_alt || "");
// // //         data.append("show_video_desktop", formData.show_video_desktop);
// // //         data.append("show_video_mobile", formData.show_video_mobile);
        
// // //         if (imageFile) data.append("image", imageFile);
// // //         if (videoFile) data.append("video", videoFile);

// // //         try {
// // //             await api.patch("/home-about-video", data, {
// // //                 headers: {
// // //                     Authorization: `Bearer ${authToken}`,
// // //                     "Content-Type": "multipart/form-data"
// // //                 }
// // //             });
// // //             toast.success("About Us section updated successfully!");
            
// // //             // Reload page to fetch new preview URLs
// // //             setTimeout(() => window.location.reload(), 1000);
// // //         } catch (err) {
// // //             toast.error("Error saving updates.");
// // //         } finally {
// // //             setSaving(false);
// // //         }
// // //     };

// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <div className="card shadow-sm border-0 rounded-4">
// // //                     <div className="card-header bg-white py-4 border-bottom">
// // //                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
// // //                     </div>
                    
// // //                     {loading ? <p className="text-center p-5">Loading...</p> : (
// // //                         <div className="card-body p-4 p-md-5">
// // //                             <form onSubmit={handleSubmit} className="row g-4">
                                
// // //                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
// // //                                 {/* <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Title</label>
// // //                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
// // //                                 </div>
// // //                                 <div className="col-md-12">
// // //                                     <label className="form-label fw-bold">Description</label>
// // //                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
// // //                                 </div> */}

// // //                                 <div className="col-md-9">
// // //     <label className="form-label fw-bold">Title</label>
// // //     <input type="text" className="form-control" value={formData.title}
// // //         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // // </div>

// // // <div className="col-md-3">
// // //     <label className="form-label fw-bold">Title Tag</label>
// // //     <select className="form-select" value={formData.title_tag}
// // //         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
// // //         {TITLE_TAGS.map((t) => (
// // //             <option key={t} value={t}>{t.toUpperCase()}</option>
// // //         ))}
// // //     </select>
// // // </div>

// // // <div className="col-md-12">
// // //     <label className="form-label fw-bold">Description</label>
// // //     <CKEditorComponent
// // //         pageData={formData.description}
// // //         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
// // //     />
// // // </div>

// // //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

// // //                                 {/* <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">Fallback Image</label>
// // //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
// // //                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
// // //                                     <small className="text-muted">Displays if video is disabled.</small>
// // //                                 </div> */}

// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">
// // //                                         Fallback Image <small className="text-muted fw-normal">(.webp only, max 200 KB)</small>
// // //                                     </label>
// // //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         accept="image/webp"
// // //                                         onChange={(e) => {
// // //                                             const f = e.target.files[0];
// // //                                             if (!f) return;
// // //                                             if (!validateImage(f)) {
// // //                                                 e.target.value = "";
// // //                                                 setImageFile(null);
// // //                                                 return;
// // //                                             }
// // //                                             setImageFile(f);
// // //                                         }}
// // //                                     />
// // //                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

// // //                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         value={formData.image_alt}
// // //                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
// // //                                         placeholder="Describe the image (for SEO & accessibility)"
// // //                                         maxLength={125}
// // //                                     />
// // //                                 </div>
// // //                                 <div className="col-md-6">
// // //                                     <label className="form-label fw-bold">3D Video (MP4)</label>
// // //                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
// // //                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
// // //                                     <small className="text-muted">Max size: 100MB.</small>
// // //                                 </div>

// // //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

// // //                                 <div className="col-md-6">
// // //                                     <div className="form-check form-switch fs-5">
// // //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
// // //                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="col-md-6">
// // //                                     <div className="form-check form-switch fs-5">
// // //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
// // //                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
// // //                                     </div>
// // //                                 </div>

// // //                                 <div className="col-12 mt-5 text-end border-top pt-4">
// // //                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
// // //                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
// // //                                     </button>
// // //                                 </div>
// // //                             </form>
// // //                         </div>
// // //                     )}
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };
// // // export default CmsHomeAboutVideo;



// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import dynamic from "next/dynamic";

// // const GrapesEditorComponent = dynamic(
// //     () => import("../../components/GrapesEditorComponent"),
// //     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// // );

// // const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // Set this to whatever tag HomeAbout3D renders the title with today,
// // // so nothing changes on the live site until someone picks a different tag.
// // const DEFAULT_TITLE_TAG = "h2";
// // const MAX_IMAGE_BYTES = 200 * 1024;
// // const validateImage = (file) => {
// //     if (file.type !== "image/webp") {
// //         toast.error("Only .webp images are allowed.");
// //         return false;
// //     }
// //     if (file.size > MAX_IMAGE_BYTES) {
// //         toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //         return false;
// //     }
// //     return true;
// // };

// // const CmsHomeAboutVideo = () => {
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);

// //     const [formData, setFormData] = useState({
// //         title: "",
// //         title_tag: DEFAULT_TITLE_TAG,
// //         description: "",
// //         show_video_desktop: true,
// //         show_video_mobile: true,
// //         image_url: "", // Just for preview
// //                 image_alt: "",
// //         video_url: ""  // Just for preview
// //     });
    
// //     const [imageFile, setImageFile] = useState(null);
// //     const [videoFile, setVideoFile] = useState(null);

// //     useEffect(() => {
// //         const fetchSettings = async () => {
// //             try {
// //                 const res = await api.get("/home-about-video");
// //                 if (res.data) {
// //                     setFormData({
// //                         title: res.data.title || "",
// //                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
// //                         description: res.data.description || "",
// //                         show_video_desktop: res.data.show_video_desktop,
// //                         show_video_mobile: res.data.show_video_mobile,
// //                         image_url: res.data.image,
// //                                                 image_alt: res.data.image_alt || "",
// //                         video_url: res.data.video
// //                     });
// //                 }
// //             } catch (err) {
// //                 toast.error("Failed to load settings.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         fetchSettings();
// //     }, []);

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setSaving(true);

// //         const data = new FormData();
// //         data.append("title", formData.title);
// //         data.append("title_tag", formData.title_tag); 
// //         data.append("description", formData.description);
// //                 data.append("image_alt", formData.image_alt || "");
// //         data.append("show_video_desktop", formData.show_video_desktop);
// //         data.append("show_video_mobile", formData.show_video_mobile);
        
// //         if (imageFile) data.append("image", imageFile);
// //         if (videoFile) data.append("video", videoFile);

// //         try {
// //             await api.patch("/home-about-video", data, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`,
// //                     "Content-Type": "multipart/form-data"
// //                 }
// //             });
// //             toast.success("About Us section updated successfully!");
            
// //             // Reload page to fetch new preview URLs
// //             setTimeout(() => window.location.reload(), 1000);
// //         } catch (err) {
// //             toast.error("Error saving updates.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="card shadow-sm border-0 rounded-4">
// //                     <div className="card-header bg-white py-4 border-bottom">
// //                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
// //                     </div>
                    
// //                     {loading ? <p className="text-center p-5">Loading...</p> : (
// //                         <div className="card-body p-4 p-md-5">
// //                             <form onSubmit={handleSubmit} className="row g-4">
                                
// //                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
// //                                 {/* <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Title</label>
// //                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Description</label>
// //                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
// //                                 </div> */}

// //                                 <div className="col-md-9">
// //     <label className="form-label fw-bold">Title</label>
// //     <input type="text" className="form-control" value={formData.title}
// //         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // </div>

// // <div className="col-md-3">
// //     <label className="form-label fw-bold">Title Tag</label>
// //     <select className="form-select" value={formData.title_tag}
// //         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
// //         {TITLE_TAGS.map((t) => (
// //             <option key={t} value={t}>{t.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>

// // <div className="col-md-12">
// //     <label className="form-label fw-bold">Description</label>
// //     <GrapesEditorComponent
// //         pageData={formData.description}
// //         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
// //     />
// // </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

// //                                 {/* <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Fallback Image</label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
// //                                     <small className="text-muted">Displays if video is disabled.</small>
// //                                 </div> */}

// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">
// //                                         Fallback Image <small className="text-muted fw-normal">(.webp only, max 200 KB)</small>
// //                                     </label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         accept="image/webp"
// //                                         onChange={(e) => {
// //                                             const f = e.target.files[0];
// //                                             if (!f) return;
// //                                             if (!validateImage(f)) {
// //                                                 e.target.value = "";
// //                                                 setImageFile(null);
// //                                                 return;
// //                                             }
// //                                             setImageFile(f);
// //                                         }}
// //                                     />
// //                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

// //                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         value={formData.image_alt}
// //                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
// //                                         placeholder="Describe the image (for SEO & accessibility)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">3D Video (MP4)</label>
// //                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
// //                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
// //                                     <small className="text-muted">Max size: 100MB.</small>
// //                                 </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-12 mt-5 text-end border-top pt-4">
// //                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
// //                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
// //                                     </button>
// //                                 </div>
// //                             </form>
// //                         </div>
// //                     )}
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };
// // export default CmsHomeAboutVideo;




// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import dynamic from "next/dynamic";

// // const CKEditorComponent = dynamic(
// //     () => import("../../components/CKEditorComponent"),
// //     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// // );

// // const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // Set this to whatever tag HomeAbout3D renders the title with today,
// // // so nothing changes on the live site until someone picks a different tag.
// // const DEFAULT_TITLE_TAG = "h2";
// // const MAX_IMAGE_BYTES = 200 * 1024;
// // const validateImage = (file) => {
// //     if (file.type !== "image/webp") {
// //         toast.error("Only .webp images are allowed.");
// //         return false;
// //     }
// //     if (file.size > MAX_IMAGE_BYTES) {
// //         toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //         return false;
// //     }
// //     return true;
// // };

// // const CmsHomeAboutVideo = () => {
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);

// //     const [formData, setFormData] = useState({
// //         title: "",
// //         title_tag: DEFAULT_TITLE_TAG,
// //         description: "",
// //         show_video_desktop: true,
// //         show_video_mobile: true,
// //         image_url: "", // Just for preview
// //                 image_alt: "",
// //         video_url: ""  // Just for preview
// //     });
    
// //     const [imageFile, setImageFile] = useState(null);
// //     const [videoFile, setVideoFile] = useState(null);

// //     useEffect(() => {
// //         const fetchSettings = async () => {
// //             try {
// //                 const res = await api.get("/home-about-video");
// //                 if (res.data) {
// //                     setFormData({
// //                         title: res.data.title || "",
// //                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
// //                         description: res.data.description || "",
// //                         show_video_desktop: res.data.show_video_desktop,
// //                         show_video_mobile: res.data.show_video_mobile,
// //                         image_url: res.data.image,
// //                                                 image_alt: res.data.image_alt || "",
// //                         video_url: res.data.video
// //                     });
// //                 }
// //             } catch (err) {
// //                 toast.error("Failed to load settings.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         fetchSettings();
// //     }, []);

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setSaving(true);

// //         const data = new FormData();
// //         data.append("title", formData.title);
// //         data.append("title_tag", formData.title_tag); 
// //         data.append("description", formData.description);
// //                 data.append("image_alt", formData.image_alt || "");
// //         data.append("show_video_desktop", formData.show_video_desktop);
// //         data.append("show_video_mobile", formData.show_video_mobile);
        
// //         if (imageFile) data.append("image", imageFile);
// //         if (videoFile) data.append("video", videoFile);

// //         try {
// //             await api.patch("/home-about-video", data, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`,
// //                     "Content-Type": "multipart/form-data"
// //                 }
// //             });
// //             toast.success("About Us section updated successfully!");
            
// //             // Reload page to fetch new preview URLs
// //             setTimeout(() => window.location.reload(), 1000);
// //         } catch (err) {
// //             toast.error("Error saving updates.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="card shadow-sm border-0 rounded-4">
// //                     <div className="card-header bg-white py-4 border-bottom">
// //                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
// //                     </div>
                    
// //                     {loading ? <p className="text-center p-5">Loading...</p> : (
// //                         <div className="card-body p-4 p-md-5">
// //                             <form onSubmit={handleSubmit} className="row g-4">
                                
// //                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
// //                                 {/* <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Title</label>
// //                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Description</label>
// //                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
// //                                 </div> */}

// //                                 <div className="col-md-9">
// //     <label className="form-label fw-bold">Title</label>
// //     <input type="text" className="form-control" value={formData.title}
// //         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // </div>

// // <div className="col-md-3">
// //     <label className="form-label fw-bold">Title Tag</label>
// //     <select className="form-select" value={formData.title_tag}
// //         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
// //         {TITLE_TAGS.map((t) => (
// //             <option key={t} value={t}>{t.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>

// // <div className="col-md-12">
// //     <label className="form-label fw-bold">Description</label>
// //     <CKEditorComponent
// //         pageData={formData.description}
// //         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
// //     />
// // </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

// //                                 {/* <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Fallback Image</label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
// //                                     <small className="text-muted">Displays if video is disabled.</small>
// //                                 </div> */}

// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">
// //                                         Fallback Image <small className="text-muted fw-normal">(.webp only, max 200 KB)</small>
// //                                     </label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         accept="image/webp"
// //                                         onChange={(e) => {
// //                                             const f = e.target.files[0];
// //                                             if (!f) return;
// //                                             if (!validateImage(f)) {
// //                                                 e.target.value = "";
// //                                                 setImageFile(null);
// //                                                 return;
// //                                             }
// //                                             setImageFile(f);
// //                                         }}
// //                                     />
// //                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

// //                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         value={formData.image_alt}
// //                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
// //                                         placeholder="Describe the image (for SEO & accessibility)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">3D Video (MP4)</label>
// //                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
// //                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
// //                                     <small className="text-muted">Max size: 100MB.</small>
// //                                 </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-12 mt-5 text-end border-top pt-4">
// //                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
// //                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
// //                                     </button>
// //                                 </div>
// //                             </form>
// //                         </div>
// //                     )}
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };
// // export default CmsHomeAboutVideo;



// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import dynamic from "next/dynamic";

// const GrapesEditorComponent = dynamic(
//     () => import("../../components/GrapesEditorComponent"),
//     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// );

// const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // Set this to whatever tag HomeAbout3D renders the title with today,
// // so nothing changes on the live site until someone picks a different tag.
// const DEFAULT_TITLE_TAG = "h2";
// const MAX_IMAGE_BYTES = 200 * 1024;
// const MAX_VIDEO_BYTES = 10 * 1024 * 1024;
// const MAX_POSTER_BYTES = 200 * 1024;

// const validateImage = (file) => {
//     if (file.type !== "image/webp" && !/\.webp$/i.test(file.name || "")) {
//         toast.error("Only .webp images are allowed.");
//         return false;
//     }
//     if (file.size > MAX_IMAGE_BYTES) {
//         toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//         return false;
//     }
//     return true;
// };

// const validateVideo = (file) => {
//     const isAllowedFormat =
//         ["video/mp4", "video/webm"].includes(file.type) || /\.(mp4|webm)$/i.test(file.name || "");
//     if (!isAllowedFormat) {
//         toast.error("Only MP4 and WebM videos are allowed.");
//         return false;
//     }
//     if (file.size > MAX_VIDEO_BYTES) {
//         toast.error(`Video must be 10 MB or smaller (selected: ${(file.size / 1024 / 1024).toFixed(1)} MB).`);
//         return false;
//     }
//     return true;
// };

// const validatePoster = (file) => {
//     if (file.type !== "image/webp" && !/\.webp$/i.test(file.name || "")) {
//         toast.error("Poster image must be WebP (.webp).");
//         return false;
//     }
//     if (file.size > MAX_POSTER_BYTES) {
//         toast.error("Poster image must be 200 KB or smaller.");
//         return false;
//     }
//     return true;
// };

// const CmsHomeAboutVideo = () => {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);

//     const [formData, setFormData] = useState({
//         title: "",
//         title_tag: DEFAULT_TITLE_TAG,
//         description: "",
//         show_video_desktop: true,
//         show_video_mobile: true,
//         image_url: "", // Just for preview
//                 image_alt: "",
//         video_url: "", // Just for preview
//         poster_url: "", // Saved poster image URL
//     });
    
//     const [imageFile, setImageFile] = useState(null);
//     const [videoFile, setVideoFile] = useState(null);
//     const [posterFile, setPosterFile] = useState(null);
//     const [posterPreview, setPosterPreview] = useState("");

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const res = await api.get("/home-about-video");
//                 if (res.data) {
//                     setFormData({
//                         title: res.data.title || "",
//                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
//                         description: res.data.description || "",
//                         show_video_desktop: res.data.show_video_desktop,
//                         show_video_mobile: res.data.show_video_mobile,
//                         image_url: res.data.image,
//                                                 image_alt: res.data.image_alt || "",
//                         video_url: res.data.video || "",
//                         poster_url: res.data.poster || "",
//                     });
//                 }
//             } catch (err) {
//                 toast.error("Failed to load settings.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         // Every saved video must have a poster, either an existing one or a new upload.
//         if ((videoFile || formData.video_url) && !(posterFile || formData.poster_url)) {
//             toast.error("Please upload a poster image for the video.");
//             return;
//         }

//         setSaving(true);

//         const data = new FormData();
//         data.append("title", formData.title);
//         data.append("title_tag", formData.title_tag); 
//         data.append("description", formData.description);
//                 data.append("image_alt", formData.image_alt || "");
//         data.append("show_video_desktop", formData.show_video_desktop);
//         data.append("show_video_mobile", formData.show_video_mobile);
        
//         if (imageFile) data.append("image", imageFile);
//         if (videoFile) data.append("video", videoFile);
//         if (posterFile) data.append("poster", posterFile);

//         try {
//             await api.patch("/home-about-video", data, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`,
//                     "Content-Type": "multipart/form-data"
//                 }
//             });
//             toast.success("About Us section updated successfully!");
            
//             // Reload page to fetch new preview URLs
//             setTimeout(() => window.location.reload(), 1000);
//         } catch (err) {
//             toast.error("Error saving updates.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0 rounded-4">
//                     <div className="card-header bg-white py-4 border-bottom">
//                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
//                     </div>
                    
//                     {loading ? <p className="text-center p-5">Loading...</p> : (
//                         <div className="card-body p-4 p-md-5">
//                             <form onSubmit={handleSubmit} className="row g-4">
                                
//                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
//                                 {/* <div className="col-md-12">
//                                     <label className="form-label fw-bold">Title</label>
//                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
//                                 </div>
//                                 <div className="col-md-12">
//                                     <label className="form-label fw-bold">Description</label>
//                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
//                                 </div> */}

//                                 <div className="col-md-9">
//     <label className="form-label fw-bold">Title</label>
//     <input type="text" className="form-control" value={formData.title}
//         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// </div>

// <div className="col-md-3">
//     <label className="form-label fw-bold">Title Tag</label>
//     <select className="form-select" value={formData.title_tag}
//         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
//         {TITLE_TAGS.map((t) => (
//             <option key={t} value={t}>{t.toUpperCase()}</option>
//         ))}
//     </select>
// </div>

// <div className="col-md-12">
//     <label className="form-label fw-bold">Description</label>
//     <GrapesEditorComponent
//         pageData={formData.description}
//         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
//     />
// </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

//                                 {/* <div className="col-md-6">
//                                     <label className="form-label fw-bold">Fallback Image</label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
//                                     <small className="text-muted">Displays if video is disabled.</small>
//                                 </div> */}

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">
//                                         Fallback Image <small className="text-muted fw-normal">(.webp only, max 200 KB)</small>
//                                     </label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         accept="image/webp"
//                                         onChange={(e) => {
//                                             const f = e.target.files[0];
//                                             if (!f) return;
//                                             if (!validateImage(f)) {
//                                                 e.target.value = "";
//                                                 setImageFile(null);
//                                                 return;
//                                             }
//                                             setImageFile(f);
//                                         }}
//                                     />
//                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

//                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value={formData.image_alt}
//                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
//                                         placeholder="Describe the image (for SEO & accessibility)"
//                                         maxLength={125}
//                                     />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">3D Video (MP4 / WebM)</label>
//                                     {formData.video_url && (
//                                         <div className="mb-2">
//                                             <video
//                                                 src={formData.video_url}
//                                                 poster={formData.poster_url || undefined}
//                                                 style={{ height: "100px", maxWidth: "100%", borderRadius: "8px" }}
//                                                 muted
//                                                 controls
//                                                 preload="metadata"
//                                             />
//                                         </div>
//                                     )}
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         accept=".mp4,.webm,video/mp4,video/webm"
//                                         onChange={(e) => {
//                                             const file = e.target.files?.[0];
//                                             if (!file) return;
//                                             if (!validateVideo(file)) {
//                                                 e.target.value = "";
//                                                 setVideoFile(null);
//                                                 return;
//                                             }
//                                             setVideoFile(file);
//                                         }}
//                                     />
//                                     <small className="text-muted d-block mt-1">MP4 or WebM only. Maximum 10 MB.</small>
//                                 </div>

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">Video Poster Image <span className="text-danger">*</span></label>
//                                     {(posterPreview || formData.poster_url) && (
//                                         <div className="mb-2">
//                                             <img src={posterPreview || formData.poster_url} alt="Video poster preview" style={{ height: "100px", maxWidth: "100%", objectFit: "cover", borderRadius: "8px" }} />
//                                         </div>
//                                     )}
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         accept=".webp,image/webp"
//                                         onChange={(e) => {
//                                             const file = e.target.files?.[0];
//                                             if (!file) return;
//                                             if (!validatePoster(file)) {
//                                                 e.target.value = "";
//                                                 setPosterFile(null);
//                                                 setPosterPreview("");
//                                                 return;
//                                             }
//                                             setPosterFile(file);
//                                             setPosterPreview(URL.createObjectURL(file));
//                                         }}
//                                     />
//                                     <small className="text-muted d-block mt-1">Required when a video is used. WebP only, maximum 200 KB. Shown until the video loads.</small>
//                                 </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12 mt-5 text-end border-top pt-4">
//                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
//                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };
// export default CmsHomeAboutVideo;



// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import dynamic from "next/dynamic";

// // const CKEditorComponent = dynamic(
// //     () => import("../../components/CKEditorComponent"),
// //     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// // );

// // const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // Set this to whatever tag HomeAbout3D renders the title with today,
// // // so nothing changes on the live site until someone picks a different tag.
// // const DEFAULT_TITLE_TAG = "h2";
// // const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// // const validateImage = (file) => {
// //     if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
// //         toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
// //         return false;
// //     }
// //     if (file.size > MAX_IMAGE_BYTES) {
// //         toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //         return false;
// //     }
// //     return true;
// // };

// // const CmsHomeAboutVideo = () => {
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);

// //     const [formData, setFormData] = useState({
// //         title: "",
// //         title_tag: DEFAULT_TITLE_TAG,
// //         description: "",
// //         show_video_desktop: true,
// //         show_video_mobile: true,
// //         image_url: "", // Just for preview
// //                 image_alt: "",
// //         video_url: ""  // Just for preview
// //     });
    
// //     const [imageFile, setImageFile] = useState(null);
// //     const [videoFile, setVideoFile] = useState(null);

// //     useEffect(() => {
// //         const fetchSettings = async () => {
// //             try {
// //                 const res = await api.get("/home-about-video");
// //                 if (res.data) {
// //                     setFormData({
// //                         title: res.data.title || "",
// //                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
// //                         description: res.data.description || "",
// //                         show_video_desktop: res.data.show_video_desktop,
// //                         show_video_mobile: res.data.show_video_mobile,
// //                         image_url: res.data.image,
// //                                                 image_alt: res.data.image_alt || "",
// //                         video_url: res.data.video
// //                     });
// //                 }
// //             } catch (err) {
// //                 toast.error("Failed to load settings.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         fetchSettings();
// //     }, []);

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setSaving(true);

// //         const data = new FormData();
// //         data.append("title", formData.title);
// //         data.append("title_tag", formData.title_tag); 
// //         data.append("description", formData.description);
// //                 data.append("image_alt", formData.image_alt || "");
// //         data.append("show_video_desktop", formData.show_video_desktop);
// //         data.append("show_video_mobile", formData.show_video_mobile);
        
// //         if (imageFile) data.append("image", imageFile);
// //         if (videoFile) data.append("video", videoFile);

// //         try {
// //             await api.patch("/home-about-video", data, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`,
// //                     "Content-Type": "multipart/form-data"
// //                 }
// //             });
// //             toast.success("About Us section updated successfully!");
            
// //             // Reload page to fetch new preview URLs
// //             setTimeout(() => window.location.reload(), 1000);
// //         } catch (err) {
// //             toast.error("Error saving updates.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="card shadow-sm border-0 rounded-4">
// //                     <div className="card-header bg-white py-4 border-bottom">
// //                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
// //                     </div>
                    
// //                     {loading ? <p className="text-center p-5">Loading...</p> : (
// //                         <div className="card-body p-4 p-md-5">
// //                             <form onSubmit={handleSubmit} className="row g-4">
                                
// //                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
// //                                 {/* <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Title</label>
// //                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
// //                                 </div>
// //                                 <div className="col-md-12">
// //                                     <label className="form-label fw-bold">Description</label>
// //                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
// //                                 </div> */}

// //                                 <div className="col-md-9">
// //     <label className="form-label fw-bold">Title</label>
// //     <input type="text" className="form-control" value={formData.title}
// //         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // </div>

// // <div className="col-md-3">
// //     <label className="form-label fw-bold">Title Tag</label>
// //     <select className="form-select" value={formData.title_tag}
// //         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
// //         {TITLE_TAGS.map((t) => (
// //             <option key={t} value={t}>{t.toUpperCase()}</option>
// //         ))}
// //     </select>
// // </div>

// // <div className="col-md-12">
// //     <label className="form-label fw-bold">Description</label>
// //     <CKEditorComponent
// //         pageData={formData.description}
// //         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
// //     />
// // </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

// //                                 {/* <div className="col-md-6">
// //                                     <label className="form-label fw-bold">Fallback Image</label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
// //                                     <small className="text-muted">Displays if video is disabled.</small>
// //                                 </div> */}

// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">
// //                                         Fallback Image <small className="text-muted fw-normal">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small>
// //                                     </label>
// //                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         accept="image/jpeg,image/png,image/webp,image/avif"
// //                                         onChange={(e) => {
// //                                             const f = e.target.files[0];
// //                                             if (!f) return;
// //                                             if (!validateImage(f)) {
// //                                                 e.target.value = "";
// //                                                 setImageFile(null);
// //                                                 return;
// //                                             }
// //                                             setImageFile(f);
// //                                         }}
// //                                     />
// //                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

// //                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         value={formData.image_alt}
// //                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
// //                                         placeholder="Describe the image (for SEO & accessibility)"
// //                                         maxLength={125}
// //                                     />
// //                                 </div>
// //                                 <div className="col-md-6">
// //                                     <label className="form-label fw-bold">3D Video (MP4)</label>
// //                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
// //                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
// //                                     <small className="text-muted">Max size: 100MB.</small>
// //                                 </div>

// //                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-md-6">
// //                                     <div className="form-check form-switch fs-5">
// //                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
// //                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
// //                                     </div>
// //                                 </div>

// //                                 <div className="col-12 mt-5 text-end border-top pt-4">
// //                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
// //                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
// //                                     </button>
// //                                 </div>
// //                             </form>
// //                         </div>
// //                     )}
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };
// // export default CmsHomeAboutVideo;



// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import dynamic from "next/dynamic";

// const GrapesEditorComponent = dynamic(
//     () => import("../../components/GrapesEditorComponent"),
//     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// );

// const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // Set this to whatever tag HomeAbout3D renders the title with today,
// // so nothing changes on the live site until someone picks a different tag.
// const DEFAULT_TITLE_TAG = "h2";
// const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// const validateImage = (file) => {
//     if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
//         toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
//         return false;
//     }
//     if (file.size > MAX_IMAGE_BYTES) {
//         toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//         return false;
//     }
//     return true;
// };

// const CmsHomeAboutVideo = () => {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);

//     const [formData, setFormData] = useState({
//         title: "",
//         title_tag: DEFAULT_TITLE_TAG,
//         description: "",
//         show_video_desktop: true,
//         show_video_mobile: true,
//         image_url: "", // Just for preview
//                 image_alt: "",
//         video_url: ""  // Just for preview
//     });
    
//     const [imageFile, setImageFile] = useState(null);
//     const [videoFile, setVideoFile] = useState(null);

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const res = await api.get("/home-about-video");
//                 if (res.data) {
//                     setFormData({
//                         title: res.data.title || "",
//                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
//                         description: res.data.description || "",
//                         show_video_desktop: res.data.show_video_desktop,
//                         show_video_mobile: res.data.show_video_mobile,
//                         image_url: res.data.image,
//                                                 image_alt: res.data.image_alt || "",
//                         video_url: res.data.video
//                     });
//                 }
//             } catch (err) {
//                 toast.error("Failed to load settings.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setSaving(true);

//         const data = new FormData();
//         data.append("title", formData.title);
//         data.append("title_tag", formData.title_tag); 
//         data.append("description", formData.description);
//                 data.append("image_alt", formData.image_alt || "");
//         data.append("show_video_desktop", formData.show_video_desktop);
//         data.append("show_video_mobile", formData.show_video_mobile);
        
//         if (imageFile) data.append("image", imageFile);
//         if (videoFile) data.append("video", videoFile);

//         try {
//             await api.patch("/home-about-video", data, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`,
//                     "Content-Type": "multipart/form-data"
//                 }
//             });
//             toast.success("About Us section updated successfully!");
            
//             // Reload page to fetch new preview URLs
//             setTimeout(() => window.location.reload(), 1000);
//         } catch (err) {
//             toast.error("Error saving updates.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0 rounded-4">
//                     <div className="card-header bg-white py-4 border-bottom">
//                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
//                     </div>
                    
//                     {loading ? <p className="text-center p-5">Loading...</p> : (
//                         <div className="card-body p-4 p-md-5">
//                             <form onSubmit={handleSubmit} className="row g-4">
                                
//                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
//                                 {/* <div className="col-md-12">
//                                     <label className="form-label fw-bold">Title</label>
//                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
//                                 </div>
//                                 <div className="col-md-12">
//                                     <label className="form-label fw-bold">Description</label>
//                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
//                                 </div> */}

//                                 <div className="col-md-9">
//     <label className="form-label fw-bold">Title</label>
//     <input type="text" className="form-control" value={formData.title}
//         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// </div>

// <div className="col-md-3">
//     <label className="form-label fw-bold">Title Tag</label>
//     <select className="form-select" value={formData.title_tag}
//         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
//         {TITLE_TAGS.map((t) => (
//             <option key={t} value={t}>{t.toUpperCase()}</option>
//         ))}
//     </select>
// </div>

// <div className="col-md-12">
//     <label className="form-label fw-bold">Description</label>
//     <GrapesEditorComponent
//         pageData={formData.description}
//         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
//     />
// </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

//                                 {/* <div className="col-md-6">
//                                     <label className="form-label fw-bold">Fallback Image</label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
//                                     <small className="text-muted">Displays if video is disabled.</small>
//                                 </div> */}

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">
//                                         Fallback Image <small className="text-muted fw-normal">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small>
//                                     </label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         accept="image/jpeg,image/png,image/webp,image/avif"
//                                         onChange={(e) => {
//                                             const f = e.target.files[0];
//                                             if (!f) return;
//                                             if (!validateImage(f)) {
//                                                 e.target.value = "";
//                                                 setImageFile(null);
//                                                 return;
//                                             }
//                                             setImageFile(f);
//                                         }}
//                                     />
//                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

//                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value={formData.image_alt}
//                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
//                                         placeholder="Describe the image (for SEO & accessibility)"
//                                         maxLength={125}
//                                     />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">3D Video (MP4)</label>
//                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
//                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
//                                     <small className="text-muted">Max size: 100MB.</small>
//                                 </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12 mt-5 text-end border-top pt-4">
//                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
//                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };
// export default CmsHomeAboutVideo;




// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import dynamic from "next/dynamic";

// const CKEditorComponent = dynamic(
//     () => import("../../components/CKEditorComponent"),
//     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// );

// const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // Set this to whatever tag HomeAbout3D renders the title with today,
// // so nothing changes on the live site until someone picks a different tag.
// const DEFAULT_TITLE_TAG = "h2";
// const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// const validateImage = (file) => {
//     if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
//         toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
//         return false;
//     }
//     if (file.size > MAX_IMAGE_BYTES) {
//         toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//         return false;
//     }
//     return true;
// };

// const CmsHomeAboutVideo = () => {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);

//     const [formData, setFormData] = useState({
//         title: "",
//         title_tag: DEFAULT_TITLE_TAG,
//         description: "",
//         show_video_desktop: true,
//         show_video_mobile: true,
//         image_url: "", // Just for preview
//                 image_alt: "",
//         video_url: ""  // Just for preview
//     });
    
//     const [imageFile, setImageFile] = useState(null);
//     const [videoFile, setVideoFile] = useState(null);

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const res = await api.get("/home-about-video");
//                 if (res.data) {
//                     setFormData({
//                         title: res.data.title || "",
//                         title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
//                         description: res.data.description || "",
//                         show_video_desktop: res.data.show_video_desktop,
//                         show_video_mobile: res.data.show_video_mobile,
//                         image_url: res.data.image,
//                                                 image_alt: res.data.image_alt || "",
//                         video_url: res.data.video
//                     });
//                 }
//             } catch (err) {
//                 toast.error("Failed to load settings.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setSaving(true);

//         const data = new FormData();
//         data.append("title", formData.title);
//         data.append("title_tag", formData.title_tag); 
//         data.append("description", formData.description);
//                 data.append("image_alt", formData.image_alt || "");
//         data.append("show_video_desktop", formData.show_video_desktop);
//         data.append("show_video_mobile", formData.show_video_mobile);
        
//         if (imageFile) data.append("image", imageFile);
//         if (videoFile) data.append("video", videoFile);

//         try {
//             await api.patch("/home-about-video", data, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`,
//                     "Content-Type": "multipart/form-data"
//                 }
//             });
//             toast.success("About Us section updated successfully!");
            
//             // Reload page to fetch new preview URLs
//             setTimeout(() => window.location.reload(), 1000);
//         } catch (err) {
//             toast.error("Error saving updates.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0 rounded-4">
//                     <div className="card-header bg-white py-4 border-bottom">
//                         <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
//                     </div>
                    
//                     {loading ? <p className="text-center p-5">Loading...</p> : (
//                         <div className="card-body p-4 p-md-5">
//                             <form onSubmit={handleSubmit} className="row g-4">
                                
//                                 <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
//                                 {/* <div className="col-md-12">
//                                     <label className="form-label fw-bold">Title</label>
//                                     <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
//                                 </div>
//                                 <div className="col-md-12">
//                                     <label className="form-label fw-bold">Description</label>
//                                     <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
//                                 </div> */}

//                                 <div className="col-md-9">
//     <label className="form-label fw-bold">Title</label>
//     <input type="text" className="form-control" value={formData.title}
//         onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// </div>

// <div className="col-md-3">
//     <label className="form-label fw-bold">Title Tag</label>
//     <select className="form-select" value={formData.title_tag}
//         onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
//         {TITLE_TAGS.map((t) => (
//             <option key={t} value={t}>{t.toUpperCase()}</option>
//         ))}
//     </select>
// </div>

// <div className="col-md-12">
//     <label className="form-label fw-bold">Description</label>
//     <CKEditorComponent
//         pageData={formData.description}
//         setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
//     />
// </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

//                                 {/* <div className="col-md-6">
//                                     <label className="form-label fw-bold">Fallback Image</label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
//                                     <small className="text-muted">Displays if video is disabled.</small>
//                                 </div> */}

//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">
//                                         Fallback Image <small className="text-muted fw-normal">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small>
//                                     </label>
//                                     {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         accept="image/jpeg,image/png,image/webp,image/avif"
//                                         onChange={(e) => {
//                                             const f = e.target.files[0];
//                                             if (!f) return;
//                                             if (!validateImage(f)) {
//                                                 e.target.value = "";
//                                                 setImageFile(null);
//                                                 return;
//                                             }
//                                             setImageFile(f);
//                                         }}
//                                     />
//                                                                         <small className="text-muted d-block">Displays if video is disabled.</small>

//                                                                         <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value={formData.image_alt}
//                                         onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
//                                         placeholder="Describe the image (for SEO & accessibility)"
//                                         maxLength={125}
//                                     />
//                                 </div>
//                                 <div className="col-md-6">
//                                     <label className="form-label fw-bold">3D Video (MP4)</label>
//                                     {formData.video_url && <div className="mb-2"><video src={formData.video_url} style={{height: '80px', borderRadius: '8px'}} muted /></div>}
//                                     <input type="file" className="form-control" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
//                                     <small className="text-muted">Max size: 100MB.</small>
//                                 </div>

//                                 <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-6">
//                                     <div className="form-check form-switch fs-5">
//                                         <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
//                                         <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
//                                     </div>
//                                 </div>

//                                 <div className="col-12 mt-5 text-end border-top pt-4">
//                                     <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
//                                         {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };
// export default CmsHomeAboutVideo;



"use client";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";

const GrapesEditorComponent = dynamic(
    () => import("../../components/GrapesEditorComponent"),
    { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
);

const TITLE_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// Set this to whatever tag HomeAbout3D renders the title with today,
// so nothing changes on the live site until someone picks a different tag.
const DEFAULT_TITLE_TAG = "h2";
const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
const MAX_VIDEO_BYTES = 10 * 1024 * 1024;
const MAX_POSTER_BYTES = 1024 * 1024;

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

const validateVideo = (file) => {
    const isAllowedFormat =
        ["video/mp4", "video/webm"].includes(file.type) || /\.(mp4|webm)$/i.test(file.name || "");
    if (!isAllowedFormat) {
        toast.error("Only MP4 and WebM videos are allowed.");
        return false;
    }
    if (file.size > MAX_VIDEO_BYTES) {
        toast.error(`Video must be 10 MB or smaller (selected: ${(file.size / 1024 / 1024).toFixed(1)} MB).`);
        return false;
    }
    return true;
};

const validatePoster = (file) => {
    if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) {
        toast.error("Poster must be a JPG, PNG, WebP or AVIF image.");
        return false;
    }
    if (file.size > MAX_POSTER_BYTES) {
        toast.error("Poster image must be 1 MB or smaller.");
        return false;
    }
    return true;
};

const CmsHomeAboutVideo = () => {
    const authToken = useSelector((state) => state.auth.authToken);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        title_tag: DEFAULT_TITLE_TAG,
        description: "",
        show_video_desktop: true,
        show_video_mobile: true,
        image_url: "", // Just for preview
                image_alt: "",
        video_url: "", // Just for preview
        poster_url: "", // Saved poster image URL
    });
    
    const [imageFile, setImageFile] = useState(null);
    const [videoFile, setVideoFile] = useState(null);
    const [posterFile, setPosterFile] = useState(null);
    const [posterPreview, setPosterPreview] = useState("");

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await api.get("/home-about-video");
                if (res.data) {
                    setFormData({
                        title: res.data.title || "",
                        title_tag: res.data.title_tag || DEFAULT_TITLE_TAG,
                        description: res.data.description || "",
                        show_video_desktop: res.data.show_video_desktop,
                        show_video_mobile: res.data.show_video_mobile,
                        image_url: res.data.image,
                                                image_alt: res.data.image_alt || "",
                        video_url: res.data.video || "",
                        poster_url: res.data.poster || "",
                    });
                }
            } catch (err) {
                toast.error("Failed to load settings.");
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Every saved video must have a poster, either an existing one or a new upload.
        if ((videoFile || formData.video_url) && !(posterFile || formData.poster_url)) {
            toast.error("Please upload a poster image for the video.");
            return;
        }

        setSaving(true);

        const data = new FormData();
        data.append("title", formData.title);
        data.append("title_tag", formData.title_tag); 
        data.append("description", formData.description);
                data.append("image_alt", formData.image_alt || "");
        data.append("show_video_desktop", formData.show_video_desktop);
        data.append("show_video_mobile", formData.show_video_mobile);
        
        if (imageFile) data.append("image", imageFile);
        if (videoFile) data.append("video", videoFile);
        if (posterFile) data.append("poster", posterFile);

        try {
            await api.patch("/home-about-video", data, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                    "Content-Type": "multipart/form-data"
                }
            });
            toast.success("About Us section updated successfully!");
            
            // Reload page to fetch new preview URLs
            setTimeout(() => window.location.reload(), 1000);
        } catch (err) {
            toast.error("Error saving updates.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-4 border-bottom">
                        <h2 className="h4 mb-0 fw-bold">{`Manage "About Us" 3D Video Section`}</h2>
                    </div>
                    
                    {loading ? <p className="text-center p-5">Loading...</p> : (
                        <div className="card-body p-4 p-md-5">
                            <form onSubmit={handleSubmit} className="row g-4">
                                
                                <div className="col-12"><h5 className="text-primary fw-bold">1. Text Content</h5></div>
                                
                                {/* <div className="col-md-12">
                                    <label className="form-label fw-bold">Title</label>
                                    <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                                </div>
                                <div className="col-md-12">
                                    <label className="form-label fw-bold">Description</label>
                                    <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                                </div> */}

                                <div className="col-md-9">
    <label className="form-label fw-bold">Title</label>
    <input type="text" className="form-control" value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
</div>

<div className="col-md-3">
    <label className="form-label fw-bold">Title Tag</label>
    <select className="form-select" value={formData.title_tag}
        onChange={(e) => setFormData({ ...formData, title_tag: e.target.value })}>
        {TITLE_TAGS.map((t) => (
            <option key={t} value={t}>{t.toUpperCase()}</option>
        ))}
    </select>
</div>

<div className="col-md-12">
    <label className="form-label fw-bold">Description</label>
    <GrapesEditorComponent
        pageData={formData.description}
        setPageData={(val) => setFormData((prev) => ({ ...prev, description: val }))}
    />
</div>

                                <div className="col-12 mt-5"><h5 className="text-primary fw-bold">2. Media Uploads</h5></div>

                                {/* <div className="col-md-6">
                                    <label className="form-label fw-bold">Fallback Image</label>
                                    {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt="preview" style={{height: '80px', borderRadius: '8px'}} /></div>}
                                    <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
                                    <small className="text-muted">Displays if video is disabled.</small>
                                </div> */}

                                <div className="col-md-6">
                                    <label className="form-label fw-bold">
                                        Fallback Image <small className="text-muted fw-normal">(JPG, PNG or WebP, max 1 MB - auto-converted to WebP)</small>
                                    </label>
                                    {formData.image_url && <div className="mb-2"><img src={formData.image_url} alt={formData.image_alt || "preview"} style={{height: '80px', borderRadius: '8px'}} /></div>}
                                    <input
                                        type="file"
                                        className="form-control"
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        onChange={(e) => {
                                            const f = e.target.files[0];
                                            if (!f) return;
                                            if (!validateImage(f)) {
                                                e.target.value = "";
                                                setImageFile(null);
                                                return;
                                            }
                                            setImageFile(f);
                                        }}
                                    />
                                                                        <small className="text-muted d-block">Displays if video is disabled.</small>

                                                                        <label className="form-label fw-bold d-block mt-3">Image Alt Text</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.image_alt}
                                        onChange={(e) => setFormData({ ...formData, image_alt: e.target.value })}
                                        placeholder="Describe the image (for SEO & accessibility)"
                                        maxLength={125}
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold">3D Video (MP4 / WebM)</label>
                                    {formData.video_url && (
                                        <div className="mb-2">
                                            <video
                                                src={formData.video_url}
                                                poster={formData.poster_url || undefined}
                                                style={{ height: "100px", maxWidth: "100%", borderRadius: "8px" }}
                                                muted
                                                controls
                                                preload="metadata"
                                            />
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        className="form-control"
                                        accept=".mp4,.webm,video/mp4,video/webm"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            if (!validateVideo(file)) {
                                                e.target.value = "";
                                                setVideoFile(null);
                                                return;
                                            }
                                            setVideoFile(file);
                                        }}
                                    />
                                    <small className="text-muted d-block mt-1">MP4 or WebM only. Maximum 10 MB.</small>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-bold">Video Poster Image <span className="text-danger">*</span></label>
                                    {(posterPreview || formData.poster_url) && (
                                        <div className="mb-2">
                                            <img src={posterPreview || formData.poster_url} alt="Video poster preview" style={{ height: "100px", maxWidth: "100%", objectFit: "cover", borderRadius: "8px" }} />
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        className="form-control"
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            if (!validatePoster(file)) {
                                                e.target.value = "";
                                                setPosterFile(null);
                                                setPosterPreview("");
                                                return;
                                            }
                                            setPosterFile(file);
                                            setPosterPreview(URL.createObjectURL(file));
                                        }}
                                    />
                                    <small className="text-muted d-block mt-1">Required when a video is used. JPG, PNG or WebP, max 1 MB (auto-converted to WebP). Shown until the video loads.</small>
                                </div>

                                <div className="col-12 mt-5"><h5 className="text-primary fw-bold">3. Video Visibility Controls</h5></div>

                                <div className="col-md-6">
                                    <div className="form-check form-switch fs-5">
                                        <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_desktop} onChange={(e) => setFormData({...formData, show_video_desktop: e.target.checked})} />
                                        <label className="form-check-label ms-2 mt-1">Play Video on Desktop</label>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-check form-switch fs-5">
                                        <input className="form-check-input ms-0 me-2" type="checkbox" style={{cursor: 'pointer'}} checked={formData.show_video_mobile} onChange={(e) => setFormData({...formData, show_video_mobile: e.target.checked})} />
                                        <label className="form-check-label ms-2 mt-1">Play Video on Mobile</label>
                                    </div>
                                </div>

                                <div className="col-12 mt-5 text-end border-top pt-4">
                                    <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-pill" disabled={saving}>
                                        {saving ? "SAVING UPDATES..." : "SAVE ABOUT US SECTION"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </AuthMainLayout>
    );
};
export default CmsHomeAboutVideo;