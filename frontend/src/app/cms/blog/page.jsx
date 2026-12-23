// // // // // // "use client";
// // // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // // import { useSelector } from "react-redux";
// // // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // // import api from "@/utils/api";
// // // // // // import { toast } from "react-toastify";
// // // // // // import { format } from "date-fns";
// // // // // // import dynamic from "next/dynamic";
// // // // // // // import {
// // // // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // // // } from "@/utils/seoHelpers";

// // // // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // // // import {
// // // // // //     DEFAULT_BLOG_STATE,
// // // // // //     blogSettingsToState,
// // // // // //     joinBlogSettings,
// // // // // //     splitBlogSettings,
// // // // // // } from "@/utils/blogSettings";
// // // // // // import {
// // // // // //     getCmsAccess,
// // // // // //     getDeletePermissionMessage,
// // // // // //     getPublishWorkflowMessage,
// // // // // // } from "@/utils/cmsAccess";

// // // // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // // // const cleanBlogSlug = (v = "") =>
// // // // // //   String(v)
// // // // // //     .trim()
// // // // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // // // //     .replace(/^\/+/, "")
// // // // // //     .replace(/^blog\/+/i, "")
// // // // // //     .replace(/\/+$/, "");

// // // // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // // // const initialFormData = {
// // // // // //     title: "",
// // // // // //     description: "",
// // // // // //     writer_name: "",
// // // // // //     published_on: "",
// // // // // //     image: null,
// // // // // //     image_alt: "",
// // // // // //     status: "Draft",
// // // // // // };

// // // // // // const CmsBlog = () => {
// // // // // //     const user = useSelector((state) => state.auth.user);
// // // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // // // //     const [pagesList, setPagesList] = useState([]);
// // // // // //     const [loading, setLoading] = useState(false);
// // // // // //     const [formData, setFormData] = useState(initialFormData);
// // // // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // // // //     //     slug: "",
// // // // // //     //     canonical_url: "",
// // // // // //     //     meta_title: "",
// // // // // //     //     meta_description: "",
// // // // // //     //     meta_keywords: "",
// // // // // //     //     custom_code: "",
// // // // // //     //     meta_robots_index: "index",
// // // // // //     //     meta_robots_follow: "follow",
// // // // // //     //     include_in_sitemap: true,
// // // // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // // // //     // });

// // // // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // // // //     const [selectedId, setSelectedId] = useState(null);
// // // // // //     const [historyId, setHistoryId] = useState(null);
// // // // // //     const [seoId, setSeoId] = useState(null);
// // // // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // // // //     // --- Versioning & Autosave States ---
// // // // // //     const [versionsList, setVersionsList] = useState([]);
// // // // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // // // //     const skipNextAutosave = useRef(false);

// // // // // //     const fetchContentManagerPages = useCallback(async () => {
// // // // // //         try {
// // // // // //             const response = await api.get("/cms-blog/all", {
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             setPagesList(response.data);
// // // // // //             setLoading(false);
// // // // // //         } catch (err) {
// // // // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // // // //             setLoading(false);
// // // // // //         }
// // // // // //     }, [authToken]);

// // // // // //     useEffect(() => {
// // // // // //         fetchContentManagerPages();
// // // // // //     }, [fetchContentManagerPages]);

// // // // // //     const performAutosave = useCallback(async () => {
// // // // // //         setIsAutosaving(true);
// // // // // //         const formDataToSend = new FormData();
        
// // // // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // // // //         if (selectedId) {
// // // // // //             formDataToSend.append("id", selectedId);
// // // // // //         }
        
// // // // // //         formDataToSend.append("title", formData.title);
// // // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // // // //         formDataToSend.append("status", formData.status || "Draft");

// // // // // //         try {
// // // // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // // // //                 headers: {
// // // // // //                     "Content-Type": "multipart/form-data",
// // // // // //                     Authorization: `Bearer ${authToken}`,
// // // // // //                 },
// // // // // //             });
            
// // // // // //             setLastSavedTime(new Date());

// // // // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // // // //             // so the next autosave doesn't create a duplicate!
// // // // // //             if (!selectedId && response.data?.id) {
// // // // // //                 setSelectedId(response.data.id);
// // // // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Autosave failed", error);
// // // // // //         } finally {
// // // // // //             setIsAutosaving(false);
// // // // // //         }
// // // // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // // // //     useEffect(() => {
// // // // // //         if (skipNextAutosave.current) {
// // // // // //             skipNextAutosave.current = false;
// // // // // //             return;
// // // // // //         }

// // // // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // // // //         if (!formData.title && !formData.description) return;

// // // // // //         const timer = setTimeout(() => {
// // // // // //             performAutosave();
// // // // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // // // //         return () => clearTimeout(timer);
// // // // // //     }, [formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // // // //     const handleInputChange = (e) => {
// // // // // //         const { name, value, files } = e.target;
// // // // // //         if (name === "image" && files.length > 0) {
// // // // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // // // //         } else {
// // // // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // // // //         }
// // // // // //     };

// // // // // //     // --- NEW: Unified Final Form Submission ---
// // // // // //     const handleFormSubmit = async (e) => {
// // // // // //         e.preventDefault();

// // // // // //         const formDataToSend = new FormData();
// // // // // //         formDataToSend.append("title", formData.title);
// // // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // // //         formDataToSend.append("published_on", formData.published_on);
// // // // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // // // //         formDataToSend.append("status", formData.status);

// // // // // //         if (formData.image) {
// // // // // //             formDataToSend.append("image", formData.image);
// // // // // //         }

// // // // // //         try {
// // // // // //             if (!canPublish && formData.status === "Published") {
// // // // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // // // //             }

// // // // // //             let response;
            
// // // // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // // // //             if (selectedId) {
// // // // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // // // //                     headers: {
// // // // // //                         "Content-Type": "multipart/form-data",
// // // // // //                         Authorization: `Bearer ${authToken}`,
// // // // // //                     },
// // // // // //                 });
// // // // // //             } else {
// // // // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // // // //                     headers: {
// // // // // //                         "Content-Type": "multipart/form-data",
// // // // // //                         Authorization: `Bearer ${authToken}`,
// // // // // //                     },
// // // // // //                 });
// // // // // //             }

// // // // // //             if (response.status === 200 || response.status === 201) {
// // // // // //                 fetchContentManagerPages();
// // // // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // // // //                 } else {
// // // // // //                     toast.success("Saved successfully.");
// // // // // //                 }
                
// // // // // //                 setFormData(initialFormData);
// // // // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // // // //                 setBlogTab("content");
// // // // // //                 setSelectedId(null);
                
// // // // // //                 // Safely close whichever modal was open
// // // // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // // // //                 if (editCloseBtn) editCloseBtn.click();
// // // // // //             } else {
// // // // // //                 toast.error("Error submitting form. Please try again.");
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // // //             console.error("Error:", error);
// // // // // //         }
// // // // // //     };

// // // // // //     const handleAddNewClick = () => {
// // // // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // // // //         setSelectedId(null);
// // // // // //         setLastSavedTime(null);
// // // // // //         setFormData(initialFormData);
// // // // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // // // //         setBlogTab("content");
// // // // // //     };

// // // // // //     const handleEditClick = (item) => {
// // // // // //         let nextStatus = item.status || "Draft";

// // // // // //         if (!canPublish && nextStatus === "Published") {
// // // // // //             nextStatus = "Pending Approval";
// // // // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // // // //         }

// // // // // //         skipNextAutosave.current = true; 
// // // // // //         setLastSavedTime(null);
// // // // // //         setSelectedId(item.id);

// // // // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // // // //         setBlogTab("content");
        
// // // // // //         setFormData({
// // // // // //             title: item.title,
// // // // // //             description: articleHtml,
// // // // // //             writer_name: item.writer_name,
// // // // // //             published_on: item.published_on,
// // // // // //             image: null,
// // // // // //             image_alt: item.image_alt || "",
// // // // // //             status: nextStatus,
// // // // // //         });
// // // // // //     };

// // // // // //     // --- History Features ---
// // // // // //     const handleViewHistory = async (id) => {
// // // // // //         // setSelectedId(id);
// // // // // //         setHistoryId(id);
// // // // // //         setVersionsList([]); // Clear previous
// // // // // //         try {
// // // // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             setVersionsList(response.data);
// // // // // //         } catch (error) {
// // // // // //             toast.error("Failed to fetch version history.");
// // // // // //         }
// // // // // //     };

// // // // // //     const handleRestore = async (versionId) => {
// // // // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // // // //             try {
// // // // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 });
// // // // // //                 toast.success("Blog restored to previous version!");
// // // // // //                 fetchContentManagerPages();
// // // // // //                 document.getElementById('historyModalClose').click();
// // // // // //             } catch (error) {
// // // // // //                 toast.error("Failed to restore version.");
// // // // // //             }
// // // // // //         }
// // // // // //     };

// // // // // //     // const handleManageSeoContentClick = (id, item) => {
// // // // // //     //     // setSelectedId(id);
// // // // // //     //     setSeoId(id);
// // // // // //     //     setFormSeoContentData({
// // // // // //     //         slug: item?.slug ?? "",
// // // // // //     //         canonical_url: item?.canonical_url ?? "",
// // // // // //     //         meta_title: item?.meta_title ?? "",
// // // // // //     //         meta_description: item?.meta_description ?? "",
// // // // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // // // //     //         custom_code: item?.custom_code ?? "",
// // // // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //     //     });
// // // // // //     // };

// // // // // //         const normPath = (v) => {
// // // // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // // // //         if (!p.startsWith("/")) p = "/" + p;
// // // // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // // // //         return p;
// // // // // //     };

// // // // // //     const handleManageSeoContentClick = async (id, item) => {
// // // // // //         setSeoId(id);
// // // // // //         setSeoRow(null);
// // // // // //         setSeoFormData(null);

// // // // // //         const slug = item?.slug ?? "";
// // // // // //         setSlugValue(slug);
// // // // // //         setOriginalSlug(slug);
// // // // // //         setLegacySeo({
// // // // // //             canonical_url: item?.canonical_url ?? "",
// // // // // //             meta_title: item?.meta_title ?? "",
// // // // // //             meta_description: item?.meta_description ?? "",
// // // // // //             meta_keywords: item?.meta_keywords ?? "",
// // // // // //             custom_code: item?.custom_code ?? "",
// // // // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //         });

// // // // // //         // const path = slug ? `/${slug}` : "";
// // // // // //         // was: const path = slug ? `/${slug}` : "";
// // // // // // const path = slug ? `/blog/${slug}` : "";
// // // // // // const legacyPath = slug ? `/${slug}` : "";
// // // // // //         if (path) {
// // // // // //             try {
// // // // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // // // //                 // the row the website reads: newest active match, else newest match
// // // // // //                 const match = (Array.isArray(data) ? data : [])
// // // // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // // // //                     .sort((x, y) =>
// // // // // //                         (y.status === "active") - (x.status === "active") ||
// // // // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // // // //                         y.id - x.id)[0];
// // // // // //                 if (match) {
// // // // // //                     setSeoRow(match);
// // // // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // // // //                     if (!canPublish && match.status === "active") {
// // // // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // // // //                     }
// // // // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // // // //                     return;
// // // // // //                 }
// // // // // //             } catch (err) {
// // // // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // // // //                 return;
// // // // // //             }
// // // // // //         }

// // // // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // // // //         let schema = null;
// // // // // //         if (item?.custom_code) {
// // // // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // // // //             catch (e) { schema = null; }
// // // // // //         }
// // // // // //         setSeoFormData({
// // // // // //             page_name: path,
// // // // // //             meta_title: item?.meta_title ?? "",
// // // // // //             meta_description: item?.meta_description ?? "",
// // // // // //             keywords: item?.meta_keywords ?? "",
// // // // // //             canonical_url: item?.canonical_url ?? "",
// // // // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //             custom_schema: schema,
// // // // // //             status: canPublish ? "active" : "inactive",
// // // // // //         });
// // // // // //     };

// // // // // //     const deleteHandler = async (id) => {
// // // // // //         if (!canDelete) {
// // // // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // // // //             return;
// // // // // //         }

// // // // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // // // //             try {
// // // // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 });

// // // // // //                 if (response.status === 200) {
// // // // // //                     fetchContentManagerPages();
// // // // // //                     toast.success("Blog moved to Trash.");
// // // // // //                 } else {
// // // // // //                     toast.error("Failed to delete blog. Please try again.");
// // // // // //                 }
// // // // // //             } catch (error) {
// // // // // //                 toast.error("Failed to delete blog. Please try again.");
// // // // // //                 console.error("Error:", error);
// // // // // //             }
// // // // // //         }
// // // // // //     };

// // // // // //     const setDescriptionData = (data) => {
// // // // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // // // //     };

// // // // // //     const quickApproveHandler = async (id) => {
// // // // // //         try {
// // // // // //             const response = await api.patch(
// // // // // //                 `/cms-blog/${id}`,
// // // // // //                 { status: "Published" },
// // // // // //                 {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 },
// // // // // //             );

// // // // // //             if (response.status === 200) {
// // // // // //                 fetchContentManagerPages();
// // // // // //                 toast.success("Blog approved and published.");
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             toast.error("Failed to approve blog.");
// // // // // //         }
// // // // // //     };

// // // // // //     // const handleSeoContentInputChange = (e) => {
// // // // // //     //     const { name, value, type, checked } = e.target;
// // // // // //     //     setFormSeoContentData((prevData) => ({
// // // // // //     //         ...prevData,
// // // // // //     //         [name]: type === "checkbox" ? checked : value
// // // // // //     //     }));
// // // // // //     // };

// // // // // //     // const handleSeoContentSubmit = async (e) => {
// // // // // //     //     e.preventDefault();

// // // // // //     //     const formDataToSend = {
// // // // // //     //         slug: formSeoContentData.slug,
// // // // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // // // //     //         meta_title: formSeoContentData.meta_title,
// // // // // //     //         meta_description: formSeoContentData.meta_description,
// // // // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // // // //     //         custom_code: formSeoContentData.custom_code,
// // // // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // // // //     //     };

// // // // // //     //     try {
// // // // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // // // //     //         });

// // // // // //     //         if (response.status === 200) {
// // // // // //     //             fetchContentManagerPages();
// // // // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // // // //     //             } else {
// // // // // //     //                 toast.success("SEO Content saved successfully.");
// // // // // //     //             }
// // // // // //     //             document.getElementById('seoContentModalClose').click();
// // // // // //     //         } else {
// // // // // //     //             toast.error("Error submitting form. Please try again.");
// // // // // //     //         }
// // // // // //     //     } catch (error) {
// // // // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // // //     //         console.error("Error:", error);
// // // // // //     //     }
// // // // // //     // }

// // // // // //         const handleSeoSubmit = async (formattedData) => {
// // // // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // // const slug = cleanBlogSlug(slugValue);
// // // // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // // // //         if (slug !== originalSlug) {
// // // // // //             const verdict = await checkSlugNow({
// // // // // //                 type: "blog",
// // // // // //                 slug,
// // // // // //                 excludeId: seoId,
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // // // //         }
// // // // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // // // //         try {
// // // // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // // // //             if (slug !== originalSlug) {
// // // // // //                 const res = await api.patch(
// // // // // //                     `/cms-blog/seo-content/${seoId}`,
// // // // // //                     {
// // // // // //                         ...legacySeo,
// // // // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // // // //                         slug,
// // // // // //                     },
// // // // // //                     { headers }
// // // // // //                 );
// // // // // //                 setOriginalSlug(slug);
// // // // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // // // //                 }
// // // // // //             }

// // // // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // // // //             if (!canPublish && payload.status === "active") {
// // // // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // // // //             }
// // // // // //             if (seoRow) {
// // // // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // // // //             } else {
// // // // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // // // //                 setSeoRow(created.data);
// // // // // //             }

// // // // // //             fetchContentManagerPages();
// // // // // //             toast.success("SEO Content saved successfully.");
// // // // // //             document.getElementById("seoContentModalClose").click();
// // // // // //         } catch (error) {
// // // // // //             const msg = error.response?.data?.message;
// // // // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // // // //             console.error("Error:", error);
// // // // // //         }
// // // // // //     };

// // // // // //     const renderBlogTabNav = () => (
// // // // // //         <ul className="nav nav-tabs" role="tablist">
// // // // // //             <li className="nav-item">
// // // // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // // // //             </li>
// // // // // //             <li className="nav-item">
// // // // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // // // //             </li>
// // // // // //         </ul>
// // // // // //     );

// // // // // //     return (
// // // // // //         <AuthMainLayout>
// // // // // //             <div className="container my-5">
// // // // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // // // //                 {(!canPublish || !canDelete) && (
// // // // // //                     <div className="alert alert-info">
// // // // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // // // //                     </div>
// // // // // //                 )}
// // // // // //                 <div className="d-flex justify-content-end mb-3">
// // // // // //                     <button
// // // // // //                         onClick={handleAddNewClick}
// // // // // //                         type="button"
// // // // // //                         className="btn btn-primary"
// // // // // //                         data-bs-toggle="modal"
// // // // // //                         data-bs-target="#addNewpageModal"
// // // // // //                     >
// // // // // //                         Add New
// // // // // //                     </button>
// // // // // //                 </div>
// // // // // //                 {loading ? (
// // // // // //                     <div className="text-center">Loading...</div>
// // // // // //                 ) : (
// // // // // //                     <div className="table-responsive">
// // // // // //                         <table
// // // // // //                             id="usersTable"
// // // // // //                             className="table display table-striped table-bordered"
// // // // // //                             style={{ width: "100%" }}
// // // // // //                         >
// // // // // //                             <thead>
// // // // // //                                 <tr>
// // // // // //                                     <th>SN</th>
// // // // // //                                     <th>Title</th>
// // // // // //                                     <th>Writer Name</th>
// // // // // //                                     <th>Published On</th>
// // // // // //                                     <th>Status</th>
// // // // // //                                     <th>Image</th>
// // // // // //                                     <th>SEO Content</th>
// // // // // //                                     <th>Action</th>
// // // // // //                                 </tr>
// // // // // //                             </thead>
// // // // // //                             <tbody>
// // // // // //                                 {pagesList && pagesList?.map((item, index) => (
// // // // // //                                     <tr key={item.id}>
// // // // // //                                         <td>{index + 1}</td>
// // // // // //                                         <td>{item.title}</td>
// // // // // //                                         <td>{item.writer_name}</td>
// // // // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // // // //                                         <td>
// // // // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // // // //                                                 {item.status || "Draft"}
// // // // // //                                             </span>
// // // // // //                                         </td>
// // // // // //                                         <td>
// // // // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // // // //                                         </td>
// // // // // //                                         <td width={150}>
// // // // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // // // //                                         </td>
// // // // // //                                         <td>
// // // // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // // // //                                                 Edit
// // // // // //                                             </button>
// // // // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // // // //                                                 History
// // // // // //                                             </button>
// // // // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // // // //                                                     Approve
// // // // // //                                                 </button>
// // // // // //                                             )}
// // // // // //                                             <PinterestPinButton
// // // // // //                                                 authToken={authToken}
// // // // // //                                                 imageUrl={item.image}
// // // // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // // // //                                                 description={item.image_alt || item.title || ""}
// // // // // //                                                 altText={item.image_alt || item.title || ""}
// // // // // //                                                 link={item.seo_content?.slug
// // // // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // // // //                                                     : ""}
// // // // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // // // //                                                 label="Pin to Pinterest"
// // // // // //                                             />
// // // // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // // // //                                                 <a
// // // // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // // // //                                                     target="_blank"
// // // // // //                                                     rel="noopener noreferrer"
// // // // // //                                                 >
// // // // // //                                                     Live Link
// // // // // //                                                 </a>
// // // // // //                                             )}
// // // // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // // // //                                         </td>
// // // // // //                                     </tr>
// // // // // //                                 ))}
// // // // // //                             </tbody>
// // // // // //                         </table>
// // // // // //                     </div>
// // // // // //                 )}
// // // // // //             </div>

// // // // // //             {/* Version History Modal */}
// // // // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-lg">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         <div className="modal-body">
// // // // // //                             {versionsList.length === 0 ? (
// // // // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // // // //                             ) : (
// // // // // //                                 <table className="table table-hover">
// // // // // //                                     <thead>
// // // // // //                                         <tr>
// // // // // //                                             <th>Saved At</th>
// // // // // //                                             <th>Title Record</th>
// // // // // //                                             <th>Action</th>
// // // // // //                                         </tr>
// // // // // //                                     </thead>
// // // // // //                                     <tbody>
// // // // // //                                         {versionsList.map((version) => (
// // // // // //                                             <tr key={version.id}>
// // // // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // // // //                                                 <td>{version.title}</td>
// // // // // //                                                 <td>
// // // // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // // // //                                                         Restore this version
// // // // // //                                                     </button>
// // // // // //                                                 </td>
// // // // // //                                             </tr>
// // // // // //                                         ))}
// // // // // //                                     </tbody>
// // // // // //                                 </table>
// // // // // //                             )}
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* Add New Modal */}
// // // // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-xl">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* 🌟 Unified submission handler */}
// // // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // // //                                 <div className="row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Title</label>
// // // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Description</label>
// // // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Writer Name</label>
// // // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Published On</label>
// // // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image</label>
// // // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Workflow Status</label>
// // // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // // //                                         <option value="Draft">Draft</option>
// // // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* Edit Modal */}
// // // // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-xl">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* 🌟 Unified submission handler */}
// // // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // // //                                 <div className="row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Title</label>
// // // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Description</label>
// // // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Writer Name</label>
// // // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Published On</label>
// // // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image</label>
// // // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // // // //                                         <div className="mt-2">
// // // // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // // // //                                         </div>
// // // // // //                                     ) : null}
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Workflow Status</label>
// // // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // // //                                         <option value="Draft">Draft</option>
// // // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // // // //                                         Save Changes
// // // // // //                                     </button>
// // // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* SEO Modal */}
// // // // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // // // //                 <div className="modal-dialog modal-lg">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Slug</label>
// // // // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Canonical URL</label>
// // // // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Title</label>
// // // // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Description</label>
// // // // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // // // //                                         <option value="index">Index</option>
// // // // // //                                         <option value="noindex">No Index</option>
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Link Following</label>
// // // // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // // // //                                         <option value="follow">Follow</option>
// // // // // //                                         <option value="nofollow">No Follow</option>
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // // // //                                         ))}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Sitemap Priority</label>
// // // // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Keywords</label>
// // // // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Custom Code</label>
// // // // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form> */}

// // // // // //                         <div className="modal-body">
// // // // // //     <div className="mb-4">
// // // // // //         <label className="form-label fw-bold">Slug *</label>
// // // // // //         <div className="input-group">
// // // // // //             {/* <span className="input-group-text">/</span>
// // // // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // // // //             <span className="input-group-text">/blog/</span>
// // // // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // // // //         </div>
// // // // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // // // //         <SlugAvailabilityHint state={slugCheck} />
// // // // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // // // //     </div>
// // // // // //     {seoFormData ? (
// // // // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // // // //     ) : (
// // // // // //         <div className="text-center py-4">Loading...</div>
// // // // // //     )}
// // // // // // </div>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>
// // // // // //         </AuthMainLayout>
// // // // // //     );
// // // // // // };

// // // // // // export default CmsBlog;




// // // // // // "use client";
// // // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // // import { useSelector } from "react-redux";
// // // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // // import api from "@/utils/api";
// // // // // // import { toast } from "react-toastify";
// // // // // // import { format } from "date-fns";
// // // // // // import dynamic from "next/dynamic";
// // // // // // // import {
// // // // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // // // } from "@/utils/seoHelpers";

// // // // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // // // import {
// // // // // //     DEFAULT_BLOG_STATE,
// // // // // //     blogSettingsToState,
// // // // // //     joinBlogSettings,
// // // // // //     splitBlogSettings,
// // // // // // } from "@/utils/blogSettings";
// // // // // // import {
// // // // // //     getCmsAccess,
// // // // // //     getDeletePermissionMessage,
// // // // // //     getPublishWorkflowMessage,
// // // // // // } from "@/utils/cmsAccess";

// // // // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // // // const cleanBlogSlug = (v = "") =>
// // // // // //   String(v)
// // // // // //     .trim()
// // // // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // // // //     .replace(/^\/+/, "")
// // // // // //     .replace(/^blog\/+/i, "")
// // // // // //     .replace(/\/+$/, "");

// // // // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // // // const initialFormData = {
// // // // // //     title: "",
// // // // // //     description: "",
// // // // // //     writer_name: "",
// // // // // //     published_on: "",
// // // // // //     image: null,
// // // // // //     image_alt: "",
// // // // // //     status: "Draft",
// // // // // // };

// // // // // // const CmsBlog = () => {
// // // // // //     const user = useSelector((state) => state.auth.user);
// // // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // // // //     const [pagesList, setPagesList] = useState([]);
// // // // // //     const [loading, setLoading] = useState(false);
// // // // // //     const [formData, setFormData] = useState(initialFormData);
// // // // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // // // //     //     slug: "",
// // // // // //     //     canonical_url: "",
// // // // // //     //     meta_title: "",
// // // // // //     //     meta_description: "",
// // // // // //     //     meta_keywords: "",
// // // // // //     //     custom_code: "",
// // // // // //     //     meta_robots_index: "index",
// // // // // //     //     meta_robots_follow: "follow",
// // // // // //     //     include_in_sitemap: true,
// // // // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // // // //     // });

// // // // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // // // //     const [selectedId, setSelectedId] = useState(null);
// // // // // //     const [historyId, setHistoryId] = useState(null);
// // // // // //     const [seoId, setSeoId] = useState(null);
// // // // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // // // //     // --- Versioning & Autosave States ---
// // // // // //     const [versionsList, setVersionsList] = useState([]);
// // // // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // // // //     const skipNextAutosave = useRef(false);

// // // // // //     const fetchContentManagerPages = useCallback(async () => {
// // // // // //         try {
// // // // // //             const response = await api.get("/cms-blog/all", {
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             setPagesList(response.data);
// // // // // //             setLoading(false);
// // // // // //         } catch (err) {
// // // // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // // // //             setLoading(false);
// // // // // //         }
// // // // // //     }, [authToken]);

// // // // // //     useEffect(() => {
// // // // // //         fetchContentManagerPages();
// // // // // //     }, [fetchContentManagerPages]);

// // // // // //     const performAutosave = useCallback(async () => {
// // // // // //         setIsAutosaving(true);
// // // // // //         const formDataToSend = new FormData();
        
// // // // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // // // //         if (selectedId) {
// // // // // //             formDataToSend.append("id", selectedId);
// // // // // //         }
        
// // // // // //         formDataToSend.append("title", formData.title);
// // // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // // // //         formDataToSend.append("status", formData.status || "Draft");

// // // // // //         try {
// // // // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // // // //                 headers: {
// // // // // //                     "Content-Type": "multipart/form-data",
// // // // // //                     Authorization: `Bearer ${authToken}`,
// // // // // //                 },
// // // // // //             });
            
// // // // // //             setLastSavedTime(new Date());

// // // // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // // // //             // so the next autosave doesn't create a duplicate!
// // // // // //             if (!selectedId && response.data?.id) {
// // // // // //                 setSelectedId(response.data.id);
// // // // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             console.error("Autosave failed", error);
// // // // // //         } finally {
// // // // // //             setIsAutosaving(false);
// // // // // //         }
// // // // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // // // //     useEffect(() => {
// // // // // //         if (skipNextAutosave.current) {
// // // // // //             skipNextAutosave.current = false;
// // // // // //             return;
// // // // // //         }

// // // // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // // // //         if (!formData.title && !formData.description) return;

// // // // // //         const timer = setTimeout(() => {
// // // // // //             performAutosave();
// // // // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // // // //         return () => clearTimeout(timer);
// // // // // //     }, [formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // // // //     const handleInputChange = (e) => {
// // // // // //         const { name, value, files } = e.target;
// // // // // //         if (name === "image" && files.length > 0) {
// // // // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // // // //         } else {
// // // // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // // // //         }
// // // // // //     };

// // // // // //     // --- NEW: Unified Final Form Submission ---
// // // // // //     const handleFormSubmit = async (e) => {
// // // // // //         e.preventDefault();

// // // // // //         const formDataToSend = new FormData();
// // // // // //         formDataToSend.append("title", formData.title);
// // // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // // //         formDataToSend.append("published_on", formData.published_on);
// // // // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // // // //         formDataToSend.append("status", formData.status);

// // // // // //         if (formData.image) {
// // // // // //             formDataToSend.append("image", formData.image);
// // // // // //         }

// // // // // //         try {
// // // // // //             if (!canPublish && formData.status === "Published") {
// // // // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // // // //             }

// // // // // //             let response;
            
// // // // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // // // //             if (selectedId) {
// // // // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // // // //                     headers: {
// // // // // //                         "Content-Type": "multipart/form-data",
// // // // // //                         Authorization: `Bearer ${authToken}`,
// // // // // //                     },
// // // // // //                 });
// // // // // //             } else {
// // // // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // // // //                     headers: {
// // // // // //                         "Content-Type": "multipart/form-data",
// // // // // //                         Authorization: `Bearer ${authToken}`,
// // // // // //                     },
// // // // // //                 });
// // // // // //             }

// // // // // //             if (response.status === 200 || response.status === 201) {
// // // // // //                 fetchContentManagerPages();
// // // // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // // // //                 } else {
// // // // // //                     toast.success("Saved successfully.");
// // // // // //                 }
                
// // // // // //                 setFormData(initialFormData);
// // // // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // // // //                 setBlogTab("content");
// // // // // //                 setSelectedId(null);
                
// // // // // //                 // Safely close whichever modal was open
// // // // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // // // //                 if (editCloseBtn) editCloseBtn.click();
// // // // // //             } else {
// // // // // //                 toast.error("Error submitting form. Please try again.");
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // // //             console.error("Error:", error);
// // // // // //         }
// // // // // //     };

// // // // // //     const handleAddNewClick = () => {
// // // // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // // // //         setSelectedId(null);
// // // // // //         setLastSavedTime(null);
// // // // // //         setFormData(initialFormData);
// // // // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // // // //         setBlogTab("content");
// // // // // //     };

// // // // // //     const handleEditClick = (item) => {
// // // // // //         let nextStatus = item.status || "Draft";

// // // // // //         if (!canPublish && nextStatus === "Published") {
// // // // // //             nextStatus = "Pending Approval";
// // // // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // // // //         }

// // // // // //         skipNextAutosave.current = true; 
// // // // // //         setLastSavedTime(null);
// // // // // //         setSelectedId(item.id);

// // // // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // // // //         setBlogTab("content");
        
// // // // // //         setFormData({
// // // // // //             title: item.title,
// // // // // //             description: articleHtml,
// // // // // //             writer_name: item.writer_name,
// // // // // //             published_on: item.published_on,
// // // // // //             image: null,
// // // // // //             image_alt: item.image_alt || "",
// // // // // //             status: nextStatus,
// // // // // //         });
// // // // // //     };

// // // // // //     // --- History Features ---
// // // // // //     const handleViewHistory = async (id) => {
// // // // // //         // setSelectedId(id);
// // // // // //         setHistoryId(id);
// // // // // //         setVersionsList([]); // Clear previous
// // // // // //         try {
// // // // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             setVersionsList(response.data);
// // // // // //         } catch (error) {
// // // // // //             toast.error("Failed to fetch version history.");
// // // // // //         }
// // // // // //     };

// // // // // //     const handleRestore = async (versionId) => {
// // // // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // // // //             try {
// // // // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 });
// // // // // //                 toast.success("Blog restored to previous version!");
// // // // // //                 fetchContentManagerPages();
// // // // // //                 document.getElementById('historyModalClose').click();
// // // // // //             } catch (error) {
// // // // // //                 toast.error("Failed to restore version.");
// // // // // //             }
// // // // // //         }
// // // // // //     };

// // // // // //     // const handleManageSeoContentClick = (id, item) => {
// // // // // //     //     // setSelectedId(id);
// // // // // //     //     setSeoId(id);
// // // // // //     //     setFormSeoContentData({
// // // // // //     //         slug: item?.slug ?? "",
// // // // // //     //         canonical_url: item?.canonical_url ?? "",
// // // // // //     //         meta_title: item?.meta_title ?? "",
// // // // // //     //         meta_description: item?.meta_description ?? "",
// // // // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // // // //     //         custom_code: item?.custom_code ?? "",
// // // // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //     //     });
// // // // // //     // };

// // // // // //         const normPath = (v) => {
// // // // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // // // //         if (!p.startsWith("/")) p = "/" + p;
// // // // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // // // //         return p;
// // // // // //     };

// // // // // //     const handleManageSeoContentClick = async (id, item) => {
// // // // // //         setSeoId(id);
// // // // // //         setSeoRow(null);
// // // // // //         setSeoFormData(null);

// // // // // //         const slug = item?.slug ?? "";
// // // // // //         setSlugValue(slug);
// // // // // //         setOriginalSlug(slug);
// // // // // //         setLegacySeo({
// // // // // //             canonical_url: item?.canonical_url ?? "",
// // // // // //             meta_title: item?.meta_title ?? "",
// // // // // //             meta_description: item?.meta_description ?? "",
// // // // // //             meta_keywords: item?.meta_keywords ?? "",
// // // // // //             custom_code: item?.custom_code ?? "",
// // // // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //         });

// // // // // //         // const path = slug ? `/${slug}` : "";
// // // // // //         // was: const path = slug ? `/${slug}` : "";
// // // // // // const path = slug ? `/blog/${slug}` : "";
// // // // // // const legacyPath = slug ? `/${slug}` : "";
// // // // // //         if (path) {
// // // // // //             try {
// // // // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // // // //                 // the row the website reads: newest active match, else newest match
// // // // // //                 const match = (Array.isArray(data) ? data : [])
// // // // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // // // //                     .sort((x, y) =>
// // // // // //                         (y.status === "active") - (x.status === "active") ||
// // // // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // // // //                         y.id - x.id)[0];
// // // // // //                 if (match) {
// // // // // //                     setSeoRow(match);
// // // // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // // // //                     if (!canPublish && match.status === "active") {
// // // // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // // // //                     }
// // // // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // // // //                     return;
// // // // // //                 }
// // // // // //             } catch (err) {
// // // // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // // // //                 return;
// // // // // //             }
// // // // // //         }

// // // // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // // // //         let schema = null;
// // // // // //         if (item?.custom_code) {
// // // // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // // // //             catch (e) { schema = null; }
// // // // // //         }
// // // // // //         setSeoFormData({
// // // // // //             page_name: path,
// // // // // //             meta_title: item?.meta_title ?? "",
// // // // // //             meta_description: item?.meta_description ?? "",
// // // // // //             keywords: item?.meta_keywords ?? "",
// // // // // //             canonical_url: item?.canonical_url ?? "",
// // // // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // // //             custom_schema: schema,
// // // // // //             status: canPublish ? "active" : "inactive",
// // // // // //         });
// // // // // //     };

// // // // // //     const deleteHandler = async (id) => {
// // // // // //         if (!canDelete) {
// // // // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // // // //             return;
// // // // // //         }

// // // // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // // // //             try {
// // // // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 });

// // // // // //                 if (response.status === 200) {
// // // // // //                     fetchContentManagerPages();
// // // // // //                     toast.success("Blog moved to Trash.");
// // // // // //                 } else {
// // // // // //                     toast.error("Failed to delete blog. Please try again.");
// // // // // //                 }
// // // // // //             } catch (error) {
// // // // // //                 toast.error("Failed to delete blog. Please try again.");
// // // // // //                 console.error("Error:", error);
// // // // // //             }
// // // // // //         }
// // // // // //     };

// // // // // //     const setDescriptionData = (data) => {
// // // // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // // // //     };

// // // // // //     const quickApproveHandler = async (id) => {
// // // // // //         try {
// // // // // //             const response = await api.patch(
// // // // // //                 `/cms-blog/${id}`,
// // // // // //                 { status: "Published" },
// // // // // //                 {
// // // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // // //                 },
// // // // // //             );

// // // // // //             if (response.status === 200) {
// // // // // //                 fetchContentManagerPages();
// // // // // //                 toast.success("Blog approved and published.");
// // // // // //             }
// // // // // //         } catch (error) {
// // // // // //             toast.error("Failed to approve blog.");
// // // // // //         }
// // // // // //     };

// // // // // //     // const handleSeoContentInputChange = (e) => {
// // // // // //     //     const { name, value, type, checked } = e.target;
// // // // // //     //     setFormSeoContentData((prevData) => ({
// // // // // //     //         ...prevData,
// // // // // //     //         [name]: type === "checkbox" ? checked : value
// // // // // //     //     }));
// // // // // //     // };

// // // // // //     // const handleSeoContentSubmit = async (e) => {
// // // // // //     //     e.preventDefault();

// // // // // //     //     const formDataToSend = {
// // // // // //     //         slug: formSeoContentData.slug,
// // // // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // // // //     //         meta_title: formSeoContentData.meta_title,
// // // // // //     //         meta_description: formSeoContentData.meta_description,
// // // // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // // // //     //         custom_code: formSeoContentData.custom_code,
// // // // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // // // //     //     };

// // // // // //     //     try {
// // // // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // // // //     //         });

// // // // // //     //         if (response.status === 200) {
// // // // // //     //             fetchContentManagerPages();
// // // // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // // // //     //             } else {
// // // // // //     //                 toast.success("SEO Content saved successfully.");
// // // // // //     //             }
// // // // // //     //             document.getElementById('seoContentModalClose').click();
// // // // // //     //         } else {
// // // // // //     //             toast.error("Error submitting form. Please try again.");
// // // // // //     //         }
// // // // // //     //     } catch (error) {
// // // // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // // //     //         console.error("Error:", error);
// // // // // //     //     }
// // // // // //     // }

// // // // // //         const handleSeoSubmit = async (formattedData) => {
// // // // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // // const slug = cleanBlogSlug(slugValue);
// // // // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // // // //         if (slug !== originalSlug) {
// // // // // //             const verdict = await checkSlugNow({
// // // // // //                 type: "blog",
// // // // // //                 slug,
// // // // // //                 excludeId: seoId,
// // // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // // //             });
// // // // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // // // //         }
// // // // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // // // //         try {
// // // // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // // // //             if (slug !== originalSlug) {
// // // // // //                 const res = await api.patch(
// // // // // //                     `/cms-blog/seo-content/${seoId}`,
// // // // // //                     {
// // // // // //                         ...legacySeo,
// // // // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // // // //                         slug,
// // // // // //                     },
// // // // // //                     { headers }
// // // // // //                 );
// // // // // //                 setOriginalSlug(slug);
// // // // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // // // //                 }
// // // // // //             }

// // // // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // // // //             if (!canPublish && payload.status === "active") {
// // // // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // // // //             }
// // // // // //             if (seoRow) {
// // // // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // // // //             } else {
// // // // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // // // //                 setSeoRow(created.data);
// // // // // //             }

// // // // // //             fetchContentManagerPages();
// // // // // //             toast.success("SEO Content saved successfully.");
// // // // // //             document.getElementById("seoContentModalClose").click();
// // // // // //         } catch (error) {
// // // // // //             const msg = error.response?.data?.message;
// // // // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // // // //             console.error("Error:", error);
// // // // // //         }
// // // // // //     };

// // // // // //     const renderBlogTabNav = () => (
// // // // // //         <ul className="nav nav-tabs" role="tablist">
// // // // // //             <li className="nav-item">
// // // // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // // // //             </li>
// // // // // //             <li className="nav-item">
// // // // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // // // //             </li>
// // // // // //         </ul>
// // // // // //     );

// // // // // //     return (
// // // // // //         <AuthMainLayout>
// // // // // //             <div className="container my-5">
// // // // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // // // //                 {(!canPublish || !canDelete) && (
// // // // // //                     <div className="alert alert-info">
// // // // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // // // //                     </div>
// // // // // //                 )}
// // // // // //                 <div className="d-flex justify-content-end mb-3">
// // // // // //                     <button
// // // // // //                         onClick={handleAddNewClick}
// // // // // //                         type="button"
// // // // // //                         className="btn btn-primary"
// // // // // //                         data-bs-toggle="modal"
// // // // // //                         data-bs-target="#addNewpageModal"
// // // // // //                     >
// // // // // //                         Add New
// // // // // //                     </button>
// // // // // //                 </div>
// // // // // //                 {loading ? (
// // // // // //                     <div className="text-center">Loading...</div>
// // // // // //                 ) : (
// // // // // //                     <div className="table-responsive">
// // // // // //                         <table
// // // // // //                             id="usersTable"
// // // // // //                             className="table display table-striped table-bordered"
// // // // // //                             style={{ width: "100%" }}
// // // // // //                         >
// // // // // //                             <thead>
// // // // // //                                 <tr>
// // // // // //                                     <th>SN</th>
// // // // // //                                     <th>Title</th>
// // // // // //                                     <th>Writer Name</th>
// // // // // //                                     <th>Published On</th>
// // // // // //                                     <th>Status</th>
// // // // // //                                     <th>Image</th>
// // // // // //                                     <th>SEO Content</th>
// // // // // //                                     <th>Action</th>
// // // // // //                                 </tr>
// // // // // //                             </thead>
// // // // // //                             <tbody>
// // // // // //                                 {pagesList && pagesList?.map((item, index) => (
// // // // // //                                     <tr key={item.id}>
// // // // // //                                         <td>{index + 1}</td>
// // // // // //                                         <td>{item.title}</td>
// // // // // //                                         <td>{item.writer_name}</td>
// // // // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // // // //                                         <td>
// // // // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // // // //                                                 {item.status || "Draft"}
// // // // // //                                             </span>
// // // // // //                                         </td>
// // // // // //                                         <td>
// // // // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // // // //                                         </td>
// // // // // //                                         <td width={150}>
// // // // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // // // //                                         </td>
// // // // // //                                         <td>
// // // // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // // // //                                                 Edit
// // // // // //                                             </button>
// // // // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // // // //                                                 History
// // // // // //                                             </button>
// // // // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // // // //                                                     Approve
// // // // // //                                                 </button>
// // // // // //                                             )}
// // // // // //                                             <PinterestPinButton
// // // // // //                                                 authToken={authToken}
// // // // // //                                                 imageUrl={item.image}
// // // // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // // // //                                                 description={item.image_alt || item.title || ""}
// // // // // //                                                 altText={item.image_alt || item.title || ""}
// // // // // //                                                 link={item.seo_content?.slug
// // // // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // // // //                                                     : ""}
// // // // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // // // //                                                 label="Pin to Pinterest"
// // // // // //                                             />
// // // // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // // // //                                                 <a
// // // // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // // // //                                                     target="_blank"
// // // // // //                                                     rel="noopener noreferrer"
// // // // // //                                                 >
// // // // // //                                                     Live Link
// // // // // //                                                 </a>
// // // // // //                                             )}
// // // // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // // // //                                         </td>
// // // // // //                                     </tr>
// // // // // //                                 ))}
// // // // // //                             </tbody>
// // // // // //                         </table>
// // // // // //                     </div>
// // // // // //                 )}
// // // // // //             </div>

// // // // // //             {/* Version History Modal */}
// // // // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-lg">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         <div className="modal-body">
// // // // // //                             {versionsList.length === 0 ? (
// // // // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // // // //                             ) : (
// // // // // //                                 <table className="table table-hover">
// // // // // //                                     <thead>
// // // // // //                                         <tr>
// // // // // //                                             <th>Saved At</th>
// // // // // //                                             <th>Title Record</th>
// // // // // //                                             <th>Action</th>
// // // // // //                                         </tr>
// // // // // //                                     </thead>
// // // // // //                                     <tbody>
// // // // // //                                         {versionsList.map((version) => (
// // // // // //                                             <tr key={version.id}>
// // // // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // // // //                                                 <td>{version.title}</td>
// // // // // //                                                 <td>
// // // // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // // // //                                                         Restore this version
// // // // // //                                                     </button>
// // // // // //                                                 </td>
// // // // // //                                             </tr>
// // // // // //                                         ))}
// // // // // //                                     </tbody>
// // // // // //                                 </table>
// // // // // //                             )}
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* Add New Modal */}
// // // // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-xl">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* 🌟 Unified submission handler */}
// // // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // // //                                 <div className="row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Title</label>
// // // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Description</label>
// // // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Writer Name</label>
// // // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Published On</label>
// // // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image</label>
// // // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Workflow Status</label>
// // // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // // //                                         <option value="Draft">Draft</option>
// // // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* Edit Modal */}
// // // // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // // //                 <div className="modal-dialog modal-xl">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* 🌟 Unified submission handler */}
// // // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // // //                                 <div className="row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Title</label>
// // // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Description</label>
// // // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Writer Name</label>
// // // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Published On</label>
// // // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image</label>
// // // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // // // //                                         <div className="mt-2">
// // // // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // // // //                                         </div>
// // // // // //                                     ) : null}
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Workflow Status</label>
// // // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // // //                                         <option value="Draft">Draft</option>
// // // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 </div>
// // // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // // // //                                         Save Changes
// // // // // //                                     </button>
// // // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>

// // // // // //             {/* SEO Modal */}
// // // // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // // // //                 <div className="modal-dialog modal-lg">
// // // // // //                     <div className="modal-content">
// // // // // //                         <div className="modal-header">
// // // // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // // //                         </div>
// // // // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // // // //                             <div className="modal-body row">
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Slug</label>
// // // // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Canonical URL</label>
// // // // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Title</label>
// // // // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Description</label>
// // // // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // // // //                                         <option value="index">Index</option>
// // // // // //                                         <option value="noindex">No Index</option>
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Link Following</label>
// // // // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // // // //                                         <option value="follow">Follow</option>
// // // // // //                                         <option value="nofollow">No Follow</option>
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // // // //                                         ))}
// // // // // //                                     </select>
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-6">
// // // // // //                                     <label className="form-label">Sitemap Priority</label>
// // // // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Meta Keywords</label>
// // // // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // // // //                                 </div>
// // // // // //                                 <div className="mb-3 col-md-12">
// // // // // //                                     <label className="form-label">Custom Code</label>
// // // // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // // // //                                 </div>
// // // // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // // //                                 </div>
// // // // // //                             </div>
// // // // // //                         </form> */}

// // // // // //                         <div className="modal-body">
// // // // // //     <div className="mb-4">
// // // // // //         <label className="form-label fw-bold">Slug *</label>
// // // // // //         <div className="input-group">
// // // // // //             {/* <span className="input-group-text">/</span>
// // // // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // // // //             <span className="input-group-text">/blog/</span>
// // // // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // // // //         </div>
// // // // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // // // //         <SlugAvailabilityHint state={slugCheck} />
// // // // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // // // //     </div>
// // // // // //     {seoFormData ? (
// // // // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // // // //     ) : (
// // // // // //         <div className="text-center py-4">Loading...</div>
// // // // // //     )}
// // // // // // </div>
// // // // // //                     </div>
// // // // // //                 </div>
// // // // // //             </div>
// // // // // //         </AuthMainLayout>
// // // // // //     );
// // // // // // };

// // // // // // export default CmsBlog;




// // // // // "use client";
// // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
// // // // // import { toast } from "react-toastify";
// // // // // import { format } from "date-fns";
// // // // // import dynamic from "next/dynamic";
// // // // // // import {
// // // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // // } from "@/utils/seoHelpers";

// // // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // // import {
// // // // //     DEFAULT_BLOG_STATE,
// // // // //     blogSettingsToState,
// // // // //     joinBlogSettings,
// // // // //     splitBlogSettings,
// // // // // } from "@/utils/blogSettings";
// // // // // import {
// // // // //     getCmsAccess,
// // // // //     getDeletePermissionMessage,
// // // // //     getPublishWorkflowMessage,
// // // // // } from "@/utils/cmsAccess";

// // // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // // const cleanBlogSlug = (v = "") =>
// // // // //   String(v)
// // // // //     .trim()
// // // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // // //     .replace(/^\/+/, "")
// // // // //     .replace(/^blog\/+/i, "")
// // // // //     .replace(/\/+$/, "");

// // // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // // const initialFormData = {
// // // // //     title: "",
// // // // //     description: "",
// // // // //     writer_name: "",
// // // // //     published_on: "",
// // // // //     image: null,
// // // // //     image_alt: "",
// // // // //     status: "Draft",
// // // // // };

// // // // // const CmsBlog = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // // //     const [pagesList, setPagesList] = useState([]);
// // // // //     // Blog list search/filters are local to this page and independent from the CMS global search.
// // // // //     const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // // // //     const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
// // // // //     const blogTypeFields = ["post_type", "blog_type", "type"];
// // // // //     const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
// // // // //     const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
// // // // //     const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
// // // // //     const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
// // // // //     const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
// // // // //     const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
// // // // //     const filteredBlogsList = pagesList.filter((item) => {
// // // // //         const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
// // // // //         return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
// // // // //             matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
// // // // //             matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
// // // // //             matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
// // // // //     });
// // // // //     const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
// // // // //     const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // // // //     const [loading, setLoading] = useState(false);
// // // // //     const [formData, setFormData] = useState(initialFormData);
// // // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // // //     //     slug: "",
// // // // //     //     canonical_url: "",
// // // // //     //     meta_title: "",
// // // // //     //     meta_description: "",
// // // // //     //     meta_keywords: "",
// // // // //     //     custom_code: "",
// // // // //     //     meta_robots_index: "index",
// // // // //     //     meta_robots_follow: "follow",
// // // // //     //     include_in_sitemap: true,
// // // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // // //     // });

// // // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // // //     const [selectedId, setSelectedId] = useState(null);
// // // // //     const [historyId, setHistoryId] = useState(null);
// // // // //     const [seoId, setSeoId] = useState(null);
// // // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // // //     // --- Versioning & Autosave States ---
// // // // //     const [versionsList, setVersionsList] = useState([]);
// // // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // // //     const skipNextAutosave = useRef(false);

// // // // //     const fetchContentManagerPages = useCallback(async () => {
// // // // //         try {
// // // // //             const response = await api.get("/cms-blog/all", {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setPagesList(response.data);
// // // // //             setLoading(false);
// // // // //         } catch (err) {
// // // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [authToken]);

// // // // //     useEffect(() => {
// // // // //         fetchContentManagerPages();
// // // // //     }, [fetchContentManagerPages]);

// // // // //     const performAutosave = useCallback(async () => {
// // // // //         setIsAutosaving(true);
// // // // //         const formDataToSend = new FormData();
        
// // // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // // //         if (selectedId) {
// // // // //             formDataToSend.append("id", selectedId);
// // // // //         }
        
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status || "Draft");

// // // // //         try {
// // // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // // //                 headers: {
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                     Authorization: `Bearer ${authToken}`,
// // // // //                 },
// // // // //             });
            
// // // // //             setLastSavedTime(new Date());

// // // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // // //             // so the next autosave doesn't create a duplicate!
// // // // //             if (!selectedId && response.data?.id) {
// // // // //                 setSelectedId(response.data.id);
// // // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Autosave failed", error);
// // // // //         } finally {
// // // // //             setIsAutosaving(false);
// // // // //         }
// // // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // // //     useEffect(() => {
// // // // //         if (skipNextAutosave.current) {
// // // // //             skipNextAutosave.current = false;
// // // // //             return;
// // // // //         }

// // // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // // //         if (!formData.title && !formData.description) return;

// // // // //         const timer = setTimeout(() => {
// // // // //             performAutosave();
// // // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // // //         return () => clearTimeout(timer);
// // // // //     }, [formData.title, formData.description, formData.writer_name, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value, files } = e.target;
// // // // //         if (name === "image" && files.length > 0) {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // // //         } else {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // // //         }
// // // // //     };

// // // // //     // --- NEW: Unified Final Form Submission ---
// // // // //     const handleFormSubmit = async (e) => {
// // // // //         e.preventDefault();

// // // // //         const formDataToSend = new FormData();
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         formDataToSend.append("published_on", formData.published_on);
// // // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status);

// // // // //         if (formData.image) {
// // // // //             formDataToSend.append("image", formData.image);
// // // // //         }

// // // // //         try {
// // // // //             if (!canPublish && formData.status === "Published") {
// // // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // // //             }

// // // // //             let response;
            
// // // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // // //             if (selectedId) {
// // // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             } else {
// // // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             }

// // // // //             if (response.status === 200 || response.status === 201) {
// // // // //                 fetchContentManagerPages();
// // // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // // //                 } else {
// // // // //                     toast.success("Saved successfully.");
// // // // //                 }
                
// // // // //                 setFormData(initialFormData);
// // // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //                 setBlogTab("content");
// // // // //                 setSelectedId(null);
                
// // // // //                 // Safely close whichever modal was open
// // // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // // //                 if (editCloseBtn) editCloseBtn.click();
// // // // //             } else {
// // // // //                 toast.error("Error submitting form. Please try again.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const handleAddNewClick = () => {
// // // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // // //         setSelectedId(null);
// // // // //         setLastSavedTime(null);
// // // // //         setFormData(initialFormData);
// // // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //         setBlogTab("content");
// // // // //     };

// // // // //     const handleEditClick = (item) => {
// // // // //         let nextStatus = item.status || "Draft";

// // // // //         if (!canPublish && nextStatus === "Published") {
// // // // //             nextStatus = "Pending Approval";
// // // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // // //         }

// // // // //         skipNextAutosave.current = true; 
// // // // //         setLastSavedTime(null);
// // // // //         setSelectedId(item.id);

// // // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // // //         setBlogTab("content");
        
// // // // //         setFormData({
// // // // //             title: item.title,
// // // // //             description: articleHtml,
// // // // //             writer_name: item.writer_name,
// // // // //             published_on: item.published_on,
// // // // //             image: null,
// // // // //             image_alt: item.image_alt || "",
// // // // //             status: nextStatus,
// // // // //         });
// // // // //     };

// // // // //     // --- History Features ---
// // // // //     const handleViewHistory = async (id) => {
// // // // //         // setSelectedId(id);
// // // // //         setHistoryId(id);
// // // // //         setVersionsList([]); // Clear previous
// // // // //         try {
// // // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setVersionsList(response.data);
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to fetch version history.");
// // // // //         }
// // // // //     };

// // // // //     const handleRestore = async (versionId) => {
// // // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // // //             try {
// // // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });
// // // // //                 toast.success("Blog restored to previous version!");
// // // // //                 fetchContentManagerPages();
// // // // //                 document.getElementById('historyModalClose').click();
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to restore version.");
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     // const handleManageSeoContentClick = (id, item) => {
// // // // //     //     // setSelectedId(id);
// // // // //     //     setSeoId(id);
// // // // //     //     setFormSeoContentData({
// // // // //     //         slug: item?.slug ?? "",
// // // // //     //         canonical_url: item?.canonical_url ?? "",
// // // // //     //         meta_title: item?.meta_title ?? "",
// // // // //     //         meta_description: item?.meta_description ?? "",
// // // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // // //     //         custom_code: item?.custom_code ?? "",
// // // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //     //     });
// // // // //     // };

// // // // //         const normPath = (v) => {
// // // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // // //         if (!p.startsWith("/")) p = "/" + p;
// // // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // // //         return p;
// // // // //     };

// // // // //     const handleManageSeoContentClick = async (id, item) => {
// // // // //         setSeoId(id);
// // // // //         setSeoRow(null);
// // // // //         setSeoFormData(null);

// // // // //         const slug = item?.slug ?? "";
// // // // //         setSlugValue(slug);
// // // // //         setOriginalSlug(slug);
// // // // //         setLegacySeo({
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             meta_keywords: item?.meta_keywords ?? "",
// // // // //             custom_code: item?.custom_code ?? "",
// // // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //         });

// // // // //         // const path = slug ? `/${slug}` : "";
// // // // //         // was: const path = slug ? `/${slug}` : "";
// // // // // const path = slug ? `/blog/${slug}` : "";
// // // // // const legacyPath = slug ? `/${slug}` : "";
// // // // //         if (path) {
// // // // //             try {
// // // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // // //                 // the row the website reads: newest active match, else newest match
// // // // //                 const match = (Array.isArray(data) ? data : [])
// // // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // // //                     .sort((x, y) =>
// // // // //                         (y.status === "active") - (x.status === "active") ||
// // // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // // //                         y.id - x.id)[0];
// // // // //                 if (match) {
// // // // //                     setSeoRow(match);
// // // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // // //                     if (!canPublish && match.status === "active") {
// // // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // // //                     }
// // // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // // //                     return;
// // // // //                 }
// // // // //             } catch (err) {
// // // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // // //                 return;
// // // // //             }
// // // // //         }

// // // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // // //         let schema = null;
// // // // //         if (item?.custom_code) {
// // // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // // //             catch (e) { schema = null; }
// // // // //         }
// // // // //         setSeoFormData({
// // // // //             page_name: path,
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             keywords: item?.meta_keywords ?? "",
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //             custom_schema: schema,
// // // // //             status: canPublish ? "active" : "inactive",
// // // // //         });
// // // // //     };

// // // // //     const deleteHandler = async (id) => {
// // // // //         if (!canDelete) {
// // // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // // //             try {
// // // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });

// // // // //                 if (response.status === 200) {
// // // // //                     fetchContentManagerPages();
// // // // //                     toast.success("Blog moved to Trash.");
// // // // //                 } else {
// // // // //                     toast.error("Failed to delete blog. Please try again.");
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to delete blog. Please try again.");
// // // // //                 console.error("Error:", error);
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     const setDescriptionData = (data) => {
// // // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // // //     };

// // // // //     const quickApproveHandler = async (id) => {
// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-blog/${id}`,
// // // // //                 { status: "Published" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 },
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 fetchContentManagerPages();
// // // // //                 toast.success("Blog approved and published.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to approve blog.");
// // // // //         }
// // // // //     };

// // // // //     // const handleSeoContentInputChange = (e) => {
// // // // //     //     const { name, value, type, checked } = e.target;
// // // // //     //     setFormSeoContentData((prevData) => ({
// // // // //     //         ...prevData,
// // // // //     //         [name]: type === "checkbox" ? checked : value
// // // // //     //     }));
// // // // //     // };

// // // // //     // const handleSeoContentSubmit = async (e) => {
// // // // //     //     e.preventDefault();

// // // // //     //     const formDataToSend = {
// // // // //     //         slug: formSeoContentData.slug,
// // // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // // //     //         meta_title: formSeoContentData.meta_title,
// // // // //     //         meta_description: formSeoContentData.meta_description,
// // // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // // //     //         custom_code: formSeoContentData.custom_code,
// // // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // // //     //     };

// // // // //     //     try {
// // // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // // //     //         });

// // // // //     //         if (response.status === 200) {
// // // // //     //             fetchContentManagerPages();
// // // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // // //     //             } else {
// // // // //     //                 toast.success("SEO Content saved successfully.");
// // // // //     //             }
// // // // //     //             document.getElementById('seoContentModalClose').click();
// // // // //     //         } else {
// // // // //     //             toast.error("Error submitting form. Please try again.");
// // // // //     //         }
// // // // //     //     } catch (error) {
// // // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //     //         console.error("Error:", error);
// // // // //     //     }
// // // // //     // }

// // // // //         const handleSeoSubmit = async (formattedData) => {
// // // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // const slug = cleanBlogSlug(slugValue);
// // // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // // //         if (slug !== originalSlug) {
// // // // //             const verdict = await checkSlugNow({
// // // // //                 type: "blog",
// // // // //                 slug,
// // // // //                 excludeId: seoId,
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // // //         }
// // // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // // //         try {
// // // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // // //             if (slug !== originalSlug) {
// // // // //                 const res = await api.patch(
// // // // //                     `/cms-blog/seo-content/${seoId}`,
// // // // //                     {
// // // // //                         ...legacySeo,
// // // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // // //                         slug,
// // // // //                     },
// // // // //                     { headers }
// // // // //                 );
// // // // //                 setOriginalSlug(slug);
// // // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // // //                 }
// // // // //             }

// // // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // // //             if (!canPublish && payload.status === "active") {
// // // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // // //             }
// // // // //             if (seoRow) {
// // // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // // //             } else {
// // // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // // //                 setSeoRow(created.data);
// // // // //             }

// // // // //             fetchContentManagerPages();
// // // // //             toast.success("SEO Content saved successfully.");
// // // // //             document.getElementById("seoContentModalClose").click();
// // // // //         } catch (error) {
// // // // //             const msg = error.response?.data?.message;
// // // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const renderBlogTabNav = () => (
// // // // //         <ul className="nav nav-tabs" role="tablist">
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // // //             </li>
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // // //             </li>
// // // // //         </ul>
// // // // //     );

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // // //                 {(!canPublish || !canDelete) && (
// // // // //                     <div className="alert alert-info">
// // // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // // //                     </div>
// // // // //                 )}
// // // // //                 <div className="d-flex justify-content-end mb-3">
// // // // //                     <button
// // // // //                         onClick={handleAddNewClick}
// // // // //                         type="button"
// // // // //                         className="btn btn-primary"
// // // // //                         data-bs-toggle="modal"
// // // // //                         data-bs-target="#addNewpageModal"
// // // // //                     >
// // // // //                         Add New
// // // // //                     </button>
// // // // //                 </div>
// // // // //                 <div className="card border-0 bg-light mb-4">
// // // // //                     <div className="card-body">
// // // // //                         <div className="row g-3 align-items-end">
// // // // //                             <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
// // // // //                             {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
// // // // //                             {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // // //                             {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
// // // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
// // // // //                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
// // // // //                             <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //                 {loading ? (
// // // // //                     <div className="text-center">Loading...</div>
// // // // //                 ) : (
// // // // //                     <div className="table-responsive">
// // // // //                         <table
// // // // //                             id="usersTable"
// // // // //                             className="table display table-striped table-bordered"
// // // // //                             style={{ width: "100%" }}
// // // // //                         >
// // // // //                             <thead>
// // // // //                                 <tr>
// // // // //                                     <th>SN</th>
// // // // //                                     <th>Title</th>
// // // // //                                     <th>Writer Name</th>
// // // // //                                     <th>Published On</th>
// // // // //                                     <th>Status</th>
// // // // //                                     <th>Image</th>
// // // // //                                     <th>SEO Content</th>
// // // // //                                     <th>Action</th>
// // // // //                                 </tr>
// // // // //                             </thead>
// // // // //                             <tbody>
// // // // //                                 {filteredBlogsList && filteredBlogsList.map((item, index) => (
// // // // //                                     <tr key={item.id}>
// // // // //                                         <td>{index + 1}</td>
// // // // //                                         <td>{item.title}</td>
// // // // //                                         <td>{item.writer_name}</td>
// // // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // // //                                         <td>
// // // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // // //                                                 {item.status || "Draft"}
// // // // //                                             </span>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // // //                                         </td>
// // // // //                                         <td width={150}>
// // // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // // //                                                 Edit
// // // // //                                             </button>
// // // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // // //                                                 History
// // // // //                                             </button>
// // // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // // //                                                     Approve
// // // // //                                                 </button>
// // // // //                                             )}
// // // // //                                             <PinterestPinButton
// // // // //                                                 authToken={authToken}
// // // // //                                                 imageUrl={item.image}
// // // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // // //                                                 description={item.image_alt || item.title || ""}
// // // // //                                                 altText={item.image_alt || item.title || ""}
// // // // //                                                 link={item.seo_content?.slug
// // // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // // //                                                     : ""}
// // // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // // //                                                 label="Pin to Pinterest"
// // // // //                                             />
// // // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // // //                                                 <a
// // // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // // //                                                     target="_blank"
// // // // //                                                     rel="noopener noreferrer"
// // // // //                                                 >
// // // // //                                                     Live Link
// // // // //                                                 </a>
// // // // //                                             )}
// // // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // // //                                         </td>
// // // // //                                     </tr>
// // // // //                                 ))}
// // // // //                                 {filteredBlogsList.length === 0 && <tr><td colSpan="8" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
// // // // //                             </tbody>
// // // // //                         </table>
// // // // //                     </div>
// // // // //                 )}
// // // // //             </div>

// // // // //             {/* Version History Modal */}
// // // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         <div className="modal-body">
// // // // //                             {versionsList.length === 0 ? (
// // // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // // //                             ) : (
// // // // //                                 <table className="table table-hover">
// // // // //                                     <thead>
// // // // //                                         <tr>
// // // // //                                             <th>Saved At</th>
// // // // //                                             <th>Title Record</th>
// // // // //                                             <th>Action</th>
// // // // //                                         </tr>
// // // // //                                     </thead>
// // // // //                                     <tbody>
// // // // //                                         {versionsList.map((version) => (
// // // // //                                             <tr key={version.id}>
// // // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // // //                                                 <td>{version.title}</td>
// // // // //                                                 <td>
// // // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // // //                                                         Restore this version
// // // // //                                                     </button>
// // // // //                                                 </td>
// // // // //                                             </tr>
// // // // //                                         ))}
// // // // //                                     </tbody>
// // // // //                                 </table>
// // // // //                             )}
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Add New Modal */}
// // // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Edit Modal */}
// // // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // // //                                         <div className="mt-2">
// // // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // // //                                         </div>
// // // // //                                     ) : null}
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // // //                                         Save Changes
// // // // //                                     </button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* SEO Modal */}
// // // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Slug</label>
// // // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Canonical URL</label>
// // // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Title</label>
// // // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Description</label>
// // // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="index">Index</option>
// // // // //                                         <option value="noindex">No Index</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Link Following</label>
// // // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="follow">Follow</option>
// // // // //                                         <option value="nofollow">No Follow</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Priority</label>
// // // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Keywords</label>
// // // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Custom Code</label>
// // // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form> */}

// // // // //                         <div className="modal-body">
// // // // //     <div className="mb-4">
// // // // //         <label className="form-label fw-bold">Slug *</label>
// // // // //         <div className="input-group">
// // // // //             {/* <span className="input-group-text">/</span>
// // // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // // //             <span className="input-group-text">/blog/</span>
// // // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // // //         </div>
// // // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // // //         <SlugAvailabilityHint state={slugCheck} />
// // // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // // //     </div>
// // // // //     {seoFormData ? (
// // // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // // //     ) : (
// // // // //         <div className="text-center py-4">Loading...</div>
// // // // //     )}
// // // // // </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default CmsBlog;



// // // // // "use client";
// // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { format } from "date-fns";
// // // // // import dynamic from "next/dynamic";
// // // // // // import {
// // // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // // } from "@/utils/seoHelpers";

// // // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // // import {
// // // // //     DEFAULT_BLOG_STATE,
// // // // //     blogSettingsToState,
// // // // //     joinBlogSettings,
// // // // //     splitBlogSettings,
// // // // // } from "@/utils/blogSettings";
// // // // // import {
// // // // //     getCmsAccess,
// // // // //     getDeletePermissionMessage,
// // // // //     getPublishWorkflowMessage,
// // // // // } from "@/utils/cmsAccess";

// // // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // // const cleanBlogSlug = (v = "") =>
// // // // //   String(v)
// // // // //     .trim()
// // // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // // //     .replace(/^\/+/, "")
// // // // //     .replace(/^blog\/+/i, "")
// // // // //     .replace(/\/+$/, "");

// // // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // // const initialFormData = {
// // // // //     title: "",
// // // // //     description: "",
// // // // //     writer_name: "",
// // // // //     published_on: "",
// // // // //     image: null,
// // // // //     image_alt: "",
// // // // //     status: "Draft",
// // // // // };

// // // // // const CmsBlog = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // // //     const [pagesList, setPagesList] = useState([]);
// // // // //     const [loading, setLoading] = useState(false);
// // // // //     const [formData, setFormData] = useState(initialFormData);
// // // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // // //     //     slug: "",
// // // // //     //     canonical_url: "",
// // // // //     //     meta_title: "",
// // // // //     //     meta_description: "",
// // // // //     //     meta_keywords: "",
// // // // //     //     custom_code: "",
// // // // //     //     meta_robots_index: "index",
// // // // //     //     meta_robots_follow: "follow",
// // // // //     //     include_in_sitemap: true,
// // // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // // //     // });

// // // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // // //     const [selectedId, setSelectedId] = useState(null);
// // // // //     const [historyId, setHistoryId] = useState(null);
// // // // //     const [seoId, setSeoId] = useState(null);
// // // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // // //     // --- Versioning & Autosave States ---
// // // // //     const [versionsList, setVersionsList] = useState([]);
// // // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // // //     const skipNextAutosave = useRef(false);

// // // // //     const fetchContentManagerPages = useCallback(async () => {
// // // // //         try {
// // // // //             const response = await api.get("/cms-blog/all", {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setPagesList(response.data);
// // // // //             setLoading(false);
// // // // //         } catch (err) {
// // // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [authToken]);

// // // // //     useEffect(() => {
// // // // //         fetchContentManagerPages();
// // // // //     }, [fetchContentManagerPages]);

// // // // //     const performAutosave = useCallback(async () => {
// // // // //         setIsAutosaving(true);
// // // // //         const formDataToSend = new FormData();
        
// // // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // // //         if (selectedId) {
// // // // //             formDataToSend.append("id", selectedId);
// // // // //         }
        
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status || "Draft");

// // // // //         try {
// // // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // // //                 headers: {
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                     Authorization: `Bearer ${authToken}`,
// // // // //                 },
// // // // //             });
            
// // // // //             setLastSavedTime(new Date());

// // // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // // //             // so the next autosave doesn't create a duplicate!
// // // // //             if (!selectedId && response.data?.id) {
// // // // //                 setSelectedId(response.data.id);
// // // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Autosave failed", error);
// // // // //         } finally {
// // // // //             setIsAutosaving(false);
// // // // //         }
// // // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // // //     useEffect(() => {
// // // // //         if (skipNextAutosave.current) {
// // // // //             skipNextAutosave.current = false;
// // // // //             return;
// // // // //         }

// // // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // // //         if (!formData.title && !formData.description) return;

// // // // //         const timer = setTimeout(() => {
// // // // //             performAutosave();
// // // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // // //         return () => clearTimeout(timer);
// // // // //     }, [formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value, files } = e.target;
// // // // //         if (name === "image" && files.length > 0) {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // // //         } else {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // // //         }
// // // // //     };

// // // // //     // --- NEW: Unified Final Form Submission ---
// // // // //     const handleFormSubmit = async (e) => {
// // // // //         e.preventDefault();

// // // // //         const formDataToSend = new FormData();
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         formDataToSend.append("published_on", formData.published_on);
// // // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status);

// // // // //         if (formData.image) {
// // // // //             formDataToSend.append("image", formData.image);
// // // // //         }

// // // // //         try {
// // // // //             if (!canPublish && formData.status === "Published") {
// // // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // // //             }

// // // // //             let response;
            
// // // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // // //             if (selectedId) {
// // // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             } else {
// // // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             }

// // // // //             if (response.status === 200 || response.status === 201) {
// // // // //                 fetchContentManagerPages();
// // // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // // //                 } else {
// // // // //                     toast.success("Saved successfully.");
// // // // //                 }
                
// // // // //                 setFormData(initialFormData);
// // // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //                 setBlogTab("content");
// // // // //                 setSelectedId(null);
                
// // // // //                 // Safely close whichever modal was open
// // // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // // //                 if (editCloseBtn) editCloseBtn.click();
// // // // //             } else {
// // // // //                 toast.error("Error submitting form. Please try again.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const handleAddNewClick = () => {
// // // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // // //         setSelectedId(null);
// // // // //         setLastSavedTime(null);
// // // // //         setFormData(initialFormData);
// // // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //         setBlogTab("content");
// // // // //     };

// // // // //     const handleEditClick = (item) => {
// // // // //         let nextStatus = item.status || "Draft";

// // // // //         if (!canPublish && nextStatus === "Published") {
// // // // //             nextStatus = "Pending Approval";
// // // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // // //         }

// // // // //         skipNextAutosave.current = true; 
// // // // //         setLastSavedTime(null);
// // // // //         setSelectedId(item.id);

// // // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // // //         setBlogTab("content");
        
// // // // //         setFormData({
// // // // //             title: item.title,
// // // // //             description: articleHtml,
// // // // //             writer_name: item.writer_name,
// // // // //             published_on: item.published_on,
// // // // //             image: null,
// // // // //             image_alt: item.image_alt || "",
// // // // //             status: nextStatus,
// // // // //         });
// // // // //     };

// // // // //     // --- History Features ---
// // // // //     const handleViewHistory = async (id) => {
// // // // //         // setSelectedId(id);
// // // // //         setHistoryId(id);
// // // // //         setVersionsList([]); // Clear previous
// // // // //         try {
// // // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setVersionsList(response.data);
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to fetch version history.");
// // // // //         }
// // // // //     };

// // // // //     const handleRestore = async (versionId) => {
// // // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // // //             try {
// // // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });
// // // // //                 toast.success("Blog restored to previous version!");
// // // // //                 fetchContentManagerPages();
// // // // //                 document.getElementById('historyModalClose').click();
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to restore version.");
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     // const handleManageSeoContentClick = (id, item) => {
// // // // //     //     // setSelectedId(id);
// // // // //     //     setSeoId(id);
// // // // //     //     setFormSeoContentData({
// // // // //     //         slug: item?.slug ?? "",
// // // // //     //         canonical_url: item?.canonical_url ?? "",
// // // // //     //         meta_title: item?.meta_title ?? "",
// // // // //     //         meta_description: item?.meta_description ?? "",
// // // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // // //     //         custom_code: item?.custom_code ?? "",
// // // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //     //     });
// // // // //     // };

// // // // //         const normPath = (v) => {
// // // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // // //         if (!p.startsWith("/")) p = "/" + p;
// // // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // // //         return p;
// // // // //     };

// // // // //     const handleManageSeoContentClick = async (id, item) => {
// // // // //         setSeoId(id);
// // // // //         setSeoRow(null);
// // // // //         setSeoFormData(null);

// // // // //         const slug = item?.slug ?? "";
// // // // //         setSlugValue(slug);
// // // // //         setOriginalSlug(slug);
// // // // //         setLegacySeo({
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             meta_keywords: item?.meta_keywords ?? "",
// // // // //             custom_code: item?.custom_code ?? "",
// // // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //         });

// // // // //         // const path = slug ? `/${slug}` : "";
// // // // //         // was: const path = slug ? `/${slug}` : "";
// // // // // const path = slug ? `/blog/${slug}` : "";
// // // // // const legacyPath = slug ? `/${slug}` : "";
// // // // //         if (path) {
// // // // //             try {
// // // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // // //                 // the row the website reads: newest active match, else newest match
// // // // //                 const match = (Array.isArray(data) ? data : [])
// // // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // // //                     .sort((x, y) =>
// // // // //                         (y.status === "active") - (x.status === "active") ||
// // // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // // //                         y.id - x.id)[0];
// // // // //                 if (match) {
// // // // //                     setSeoRow(match);
// // // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // // //                     if (!canPublish && match.status === "active") {
// // // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // // //                     }
// // // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // // //                     return;
// // // // //                 }
// // // // //             } catch (err) {
// // // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // // //                 return;
// // // // //             }
// // // // //         }

// // // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // // //         let schema = null;
// // // // //         if (item?.custom_code) {
// // // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // // //             catch (e) { schema = null; }
// // // // //         }
// // // // //         setSeoFormData({
// // // // //             page_name: path,
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             keywords: item?.meta_keywords ?? "",
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //             custom_schema: schema,
// // // // //             status: canPublish ? "active" : "inactive",
// // // // //         });
// // // // //     };

// // // // //     const deleteHandler = async (id) => {
// // // // //         if (!canDelete) {
// // // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // // //             try {
// // // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });

// // // // //                 if (response.status === 200) {
// // // // //                     fetchContentManagerPages();
// // // // //                     toast.success("Blog moved to Trash.");
// // // // //                 } else {
// // // // //                     toast.error("Failed to delete blog. Please try again.");
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to delete blog. Please try again.");
// // // // //                 console.error("Error:", error);
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     const setDescriptionData = (data) => {
// // // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // // //     };

// // // // //     const quickApproveHandler = async (id) => {
// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-blog/${id}`,
// // // // //                 { status: "Published" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 },
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 fetchContentManagerPages();
// // // // //                 toast.success("Blog approved and published.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to approve blog.");
// // // // //         }
// // // // //     };

// // // // //     // const handleSeoContentInputChange = (e) => {
// // // // //     //     const { name, value, type, checked } = e.target;
// // // // //     //     setFormSeoContentData((prevData) => ({
// // // // //     //         ...prevData,
// // // // //     //         [name]: type === "checkbox" ? checked : value
// // // // //     //     }));
// // // // //     // };

// // // // //     // const handleSeoContentSubmit = async (e) => {
// // // // //     //     e.preventDefault();

// // // // //     //     const formDataToSend = {
// // // // //     //         slug: formSeoContentData.slug,
// // // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // // //     //         meta_title: formSeoContentData.meta_title,
// // // // //     //         meta_description: formSeoContentData.meta_description,
// // // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // // //     //         custom_code: formSeoContentData.custom_code,
// // // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // // //     //     };

// // // // //     //     try {
// // // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // // //     //         });

// // // // //     //         if (response.status === 200) {
// // // // //     //             fetchContentManagerPages();
// // // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // // //     //             } else {
// // // // //     //                 toast.success("SEO Content saved successfully.");
// // // // //     //             }
// // // // //     //             document.getElementById('seoContentModalClose').click();
// // // // //     //         } else {
// // // // //     //             toast.error("Error submitting form. Please try again.");
// // // // //     //         }
// // // // //     //     } catch (error) {
// // // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //     //         console.error("Error:", error);
// // // // //     //     }
// // // // //     // }

// // // // //         const handleSeoSubmit = async (formattedData) => {
// // // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // const slug = cleanBlogSlug(slugValue);
// // // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // // //         if (slug !== originalSlug) {
// // // // //             const verdict = await checkSlugNow({
// // // // //                 type: "blog",
// // // // //                 slug,
// // // // //                 excludeId: seoId,
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // // //         }
// // // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // // //         try {
// // // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // // //             if (slug !== originalSlug) {
// // // // //                 const res = await api.patch(
// // // // //                     `/cms-blog/seo-content/${seoId}`,
// // // // //                     {
// // // // //                         ...legacySeo,
// // // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // // //                         slug,
// // // // //                     },
// // // // //                     { headers }
// // // // //                 );
// // // // //                 setOriginalSlug(slug);
// // // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // // //                 }
// // // // //             }

// // // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // // //             if (!canPublish && payload.status === "active") {
// // // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // // //             }
// // // // //             if (seoRow) {
// // // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // // //             } else {
// // // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // // //                 setSeoRow(created.data);
// // // // //             }

// // // // //             fetchContentManagerPages();
// // // // //             toast.success("SEO Content saved successfully.");
// // // // //             document.getElementById("seoContentModalClose").click();
// // // // //         } catch (error) {
// // // // //             const msg = error.response?.data?.message;
// // // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const renderBlogTabNav = () => (
// // // // //         <ul className="nav nav-tabs" role="tablist">
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // // //             </li>
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // // //             </li>
// // // // //         </ul>
// // // // //     );

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // // //                 {(!canPublish || !canDelete) && (
// // // // //                     <div className="alert alert-info">
// // // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // // //                     </div>
// // // // //                 )}
// // // // //                 <div className="d-flex justify-content-end mb-3">
// // // // //                     <button
// // // // //                         onClick={handleAddNewClick}
// // // // //                         type="button"
// // // // //                         className="btn btn-primary"
// // // // //                         data-bs-toggle="modal"
// // // // //                         data-bs-target="#addNewpageModal"
// // // // //                     >
// // // // //                         Add New
// // // // //                     </button>
// // // // //                 </div>
// // // // //                 {loading ? (
// // // // //                     <div className="text-center">Loading...</div>
// // // // //                 ) : (
// // // // //                     <div className="table-responsive">
// // // // //                         <table
// // // // //                             id="usersTable"
// // // // //                             className="table display table-striped table-bordered"
// // // // //                             style={{ width: "100%" }}
// // // // //                         >
// // // // //                             <thead>
// // // // //                                 <tr>
// // // // //                                     <th>SN</th>
// // // // //                                     <th>Title</th>
// // // // //                                     <th>Writer Name</th>
// // // // //                                     <th>Published On</th>
// // // // //                                     <th>Status</th>
// // // // //                                     <th>Image</th>
// // // // //                                     <th>SEO Content</th>
// // // // //                                     <th>Action</th>
// // // // //                                 </tr>
// // // // //                             </thead>
// // // // //                             <tbody>
// // // // //                                 {pagesList && pagesList?.map((item, index) => (
// // // // //                                     <tr key={item.id}>
// // // // //                                         <td>{index + 1}</td>
// // // // //                                         <td>{item.title}</td>
// // // // //                                         <td>{item.writer_name}</td>
// // // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // // //                                         <td>
// // // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // // //                                                 {item.status || "Draft"}
// // // // //                                             </span>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // // //                                         </td>
// // // // //                                         <td width={150}>
// // // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // // //                                                 Edit
// // // // //                                             </button>
// // // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // // //                                                 History
// // // // //                                             </button>
// // // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // // //                                                     Approve
// // // // //                                                 </button>
// // // // //                                             )}
// // // // //                                             <PinterestPinButton
// // // // //                                                 authToken={authToken}
// // // // //                                                 imageUrl={item.image}
// // // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // // //                                                 description={item.image_alt || item.title || ""}
// // // // //                                                 altText={item.image_alt || item.title || ""}
// // // // //                                                 link={item.seo_content?.slug
// // // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // // //                                                     : ""}
// // // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // // //                                                 label="Pin to Pinterest"
// // // // //                                             />
// // // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // // //                                                 <a
// // // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // // //                                                     target="_blank"
// // // // //                                                     rel="noopener noreferrer"
// // // // //                                                 >
// // // // //                                                     Live Link
// // // // //                                                 </a>
// // // // //                                             )}
// // // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // // //                                         </td>
// // // // //                                     </tr>
// // // // //                                 ))}
// // // // //                             </tbody>
// // // // //                         </table>
// // // // //                     </div>
// // // // //                 )}
// // // // //             </div>

// // // // //             {/* Version History Modal */}
// // // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         <div className="modal-body">
// // // // //                             {versionsList.length === 0 ? (
// // // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // // //                             ) : (
// // // // //                                 <table className="table table-hover">
// // // // //                                     <thead>
// // // // //                                         <tr>
// // // // //                                             <th>Saved At</th>
// // // // //                                             <th>Title Record</th>
// // // // //                                             <th>Action</th>
// // // // //                                         </tr>
// // // // //                                     </thead>
// // // // //                                     <tbody>
// // // // //                                         {versionsList.map((version) => (
// // // // //                                             <tr key={version.id}>
// // // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // // //                                                 <td>{version.title}</td>
// // // // //                                                 <td>
// // // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // // //                                                         Restore this version
// // // // //                                                     </button>
// // // // //                                                 </td>
// // // // //                                             </tr>
// // // // //                                         ))}
// // // // //                                     </tbody>
// // // // //                                 </table>
// // // // //                             )}
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Add New Modal */}
// // // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Edit Modal */}
// // // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // // //                                         <div className="mt-2">
// // // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // // //                                         </div>
// // // // //                                     ) : null}
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // // //                                         Save Changes
// // // // //                                     </button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* SEO Modal */}
// // // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Slug</label>
// // // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Canonical URL</label>
// // // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Title</label>
// // // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Description</label>
// // // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="index">Index</option>
// // // // //                                         <option value="noindex">No Index</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Link Following</label>
// // // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="follow">Follow</option>
// // // // //                                         <option value="nofollow">No Follow</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Priority</label>
// // // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Keywords</label>
// // // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Custom Code</label>
// // // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form> */}

// // // // //                         <div className="modal-body">
// // // // //     <div className="mb-4">
// // // // //         <label className="form-label fw-bold">Slug *</label>
// // // // //         <div className="input-group">
// // // // //             {/* <span className="input-group-text">/</span>
// // // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // // //             <span className="input-group-text">/blog/</span>
// // // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // // //         </div>
// // // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // // //         <SlugAvailabilityHint state={slugCheck} />
// // // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // // //     </div>
// // // // //     {seoFormData ? (
// // // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // // //     ) : (
// // // // //         <div className="text-center py-4">Loading...</div>
// // // // //     )}
// // // // // </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default CmsBlog;




// // // // // "use client";
// // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // import { useSelector } from "react-redux";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { toast } from "react-toastify";
// // // // // import { format } from "date-fns";
// // // // // import dynamic from "next/dynamic";
// // // // // // import {
// // // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // // } from "@/utils/seoHelpers";

// // // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // // import {
// // // // //     DEFAULT_BLOG_STATE,
// // // // //     blogSettingsToState,
// // // // //     joinBlogSettings,
// // // // //     splitBlogSettings,
// // // // // } from "@/utils/blogSettings";
// // // // // import {
// // // // //     getCmsAccess,
// // // // //     getDeletePermissionMessage,
// // // // //     getPublishWorkflowMessage,
// // // // // } from "@/utils/cmsAccess";

// // // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // // const cleanBlogSlug = (v = "") =>
// // // // //   String(v)
// // // // //     .trim()
// // // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // // //     .replace(/^\/+/, "")
// // // // //     .replace(/^blog\/+/i, "")
// // // // //     .replace(/\/+$/, "");

// // // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // // const initialFormData = {
// // // // //     title: "",
// // // // //     description: "",
// // // // //     writer_name: "",
// // // // //     published_on: "",
// // // // //     image: null,
// // // // //     image_alt: "",
// // // // //     status: "Draft",
// // // // // };

// // // // // const CmsBlog = () => {
// // // // //     const user = useSelector((state) => state.auth.user);
// // // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // // //     const [pagesList, setPagesList] = useState([]);
// // // // //     const [loading, setLoading] = useState(false);
// // // // //     const [formData, setFormData] = useState(initialFormData);
// // // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // // //     //     slug: "",
// // // // //     //     canonical_url: "",
// // // // //     //     meta_title: "",
// // // // //     //     meta_description: "",
// // // // //     //     meta_keywords: "",
// // // // //     //     custom_code: "",
// // // // //     //     meta_robots_index: "index",
// // // // //     //     meta_robots_follow: "follow",
// // // // //     //     include_in_sitemap: true,
// // // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // // //     // });

// // // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // // //     const [selectedId, setSelectedId] = useState(null);
// // // // //     const [historyId, setHistoryId] = useState(null);
// // // // //     const [seoId, setSeoId] = useState(null);
// // // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // // //     // --- Versioning & Autosave States ---
// // // // //     const [versionsList, setVersionsList] = useState([]);
// // // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // // //     const skipNextAutosave = useRef(false);

// // // // //     const fetchContentManagerPages = useCallback(async () => {
// // // // //         try {
// // // // //             const response = await api.get("/cms-blog/all", {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setPagesList(response.data);
// // // // //             setLoading(false);
// // // // //         } catch (err) {
// // // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // // //             setLoading(false);
// // // // //         }
// // // // //     }, [authToken]);

// // // // //     useEffect(() => {
// // // // //         fetchContentManagerPages();
// // // // //     }, [fetchContentManagerPages]);

// // // // //     const performAutosave = useCallback(async () => {
// // // // //         setIsAutosaving(true);
// // // // //         const formDataToSend = new FormData();
        
// // // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // // //         if (selectedId) {
// // // // //             formDataToSend.append("id", selectedId);
// // // // //         }
        
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status || "Draft");

// // // // //         try {
// // // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // // //                 headers: {
// // // // //                     "Content-Type": "multipart/form-data",
// // // // //                     Authorization: `Bearer ${authToken}`,
// // // // //                 },
// // // // //             });
            
// // // // //             setLastSavedTime(new Date());

// // // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // // //             // so the next autosave doesn't create a duplicate!
// // // // //             if (!selectedId && response.data?.id) {
// // // // //                 setSelectedId(response.data.id);
// // // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Autosave failed", error);
// // // // //         } finally {
// // // // //             setIsAutosaving(false);
// // // // //         }
// // // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // // //     useEffect(() => {
// // // // //         if (skipNextAutosave.current) {
// // // // //             skipNextAutosave.current = false;
// // // // //             return;
// // // // //         }

// // // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // // //         if (!formData.title && !formData.description) return;

// // // // //         const timer = setTimeout(() => {
// // // // //             performAutosave();
// // // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // // //         return () => clearTimeout(timer);
// // // // //     }, [formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // // //     const handleInputChange = (e) => {
// // // // //         const { name, value, files } = e.target;
// // // // //         if (name === "image" && files.length > 0) {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // // //         } else {
// // // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // // //         }
// // // // //     };

// // // // //     // --- NEW: Unified Final Form Submission ---
// // // // //     const handleFormSubmit = async (e) => {
// // // // //         e.preventDefault();

// // // // //         const formDataToSend = new FormData();
// // // // //         formDataToSend.append("title", formData.title);
// // // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // // //         formDataToSend.append("published_on", formData.published_on);
// // // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // // //         formDataToSend.append("status", formData.status);

// // // // //         if (formData.image) {
// // // // //             formDataToSend.append("image", formData.image);
// // // // //         }

// // // // //         try {
// // // // //             if (!canPublish && formData.status === "Published") {
// // // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // // //             }

// // // // //             let response;
            
// // // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // // //             if (selectedId) {
// // // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             } else {
// // // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // // //                     headers: {
// // // // //                         "Content-Type": "multipart/form-data",
// // // // //                         Authorization: `Bearer ${authToken}`,
// // // // //                     },
// // // // //                 });
// // // // //             }

// // // // //             if (response.status === 200 || response.status === 201) {
// // // // //                 fetchContentManagerPages();
// // // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // // //                 } else {
// // // // //                     toast.success("Saved successfully.");
// // // // //                 }
                
// // // // //                 setFormData(initialFormData);
// // // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //                 setBlogTab("content");
// // // // //                 setSelectedId(null);
                
// // // // //                 // Safely close whichever modal was open
// // // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // // //                 if (editCloseBtn) editCloseBtn.click();
// // // // //             } else {
// // // // //                 toast.error("Error submitting form. Please try again.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const handleAddNewClick = () => {
// // // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // // //         setSelectedId(null);
// // // // //         setLastSavedTime(null);
// // // // //         setFormData(initialFormData);
// // // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // // //         setBlogTab("content");
// // // // //     };

// // // // //     const handleEditClick = (item) => {
// // // // //         let nextStatus = item.status || "Draft";

// // // // //         if (!canPublish && nextStatus === "Published") {
// // // // //             nextStatus = "Pending Approval";
// // // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // // //         }

// // // // //         skipNextAutosave.current = true; 
// // // // //         setLastSavedTime(null);
// // // // //         setSelectedId(item.id);

// // // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // // //         setBlogTab("content");
        
// // // // //         setFormData({
// // // // //             title: item.title,
// // // // //             description: articleHtml,
// // // // //             writer_name: item.writer_name,
// // // // //             published_on: item.published_on,
// // // // //             image: null,
// // // // //             image_alt: item.image_alt || "",
// // // // //             status: nextStatus,
// // // // //         });
// // // // //     };

// // // // //     // --- History Features ---
// // // // //     const handleViewHistory = async (id) => {
// // // // //         // setSelectedId(id);
// // // // //         setHistoryId(id);
// // // // //         setVersionsList([]); // Clear previous
// // // // //         try {
// // // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             setVersionsList(response.data);
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to fetch version history.");
// // // // //         }
// // // // //     };

// // // // //     const handleRestore = async (versionId) => {
// // // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // // //             try {
// // // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });
// // // // //                 toast.success("Blog restored to previous version!");
// // // // //                 fetchContentManagerPages();
// // // // //                 document.getElementById('historyModalClose').click();
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to restore version.");
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     // const handleManageSeoContentClick = (id, item) => {
// // // // //     //     // setSelectedId(id);
// // // // //     //     setSeoId(id);
// // // // //     //     setFormSeoContentData({
// // // // //     //         slug: item?.slug ?? "",
// // // // //     //         canonical_url: item?.canonical_url ?? "",
// // // // //     //         meta_title: item?.meta_title ?? "",
// // // // //     //         meta_description: item?.meta_description ?? "",
// // // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // // //     //         custom_code: item?.custom_code ?? "",
// // // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //     //     });
// // // // //     // };

// // // // //         const normPath = (v) => {
// // // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // // //         if (!p.startsWith("/")) p = "/" + p;
// // // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // // //         return p;
// // // // //     };

// // // // //     const handleManageSeoContentClick = async (id, item) => {
// // // // //         setSeoId(id);
// // // // //         setSeoRow(null);
// // // // //         setSeoFormData(null);

// // // // //         const slug = item?.slug ?? "";
// // // // //         setSlugValue(slug);
// // // // //         setOriginalSlug(slug);
// // // // //         setLegacySeo({
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             meta_keywords: item?.meta_keywords ?? "",
// // // // //             custom_code: item?.custom_code ?? "",
// // // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //         });

// // // // //         // const path = slug ? `/${slug}` : "";
// // // // //         // was: const path = slug ? `/${slug}` : "";
// // // // // const path = slug ? `/blog/${slug}` : "";
// // // // // const legacyPath = slug ? `/${slug}` : "";
// // // // //         if (path) {
// // // // //             try {
// // // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // // //                 // the row the website reads: newest active match, else newest match
// // // // //                 const match = (Array.isArray(data) ? data : [])
// // // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // // //                     .sort((x, y) =>
// // // // //                         (y.status === "active") - (x.status === "active") ||
// // // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // // //                         y.id - x.id)[0];
// // // // //                 if (match) {
// // // // //                     setSeoRow(match);
// // // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // // //                     if (!canPublish && match.status === "active") {
// // // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // // //                     }
// // // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // // //                     return;
// // // // //                 }
// // // // //             } catch (err) {
// // // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // // //                 return;
// // // // //             }
// // // // //         }

// // // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // // //         let schema = null;
// // // // //         if (item?.custom_code) {
// // // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // // //             catch (e) { schema = null; }
// // // // //         }
// // // // //         setSeoFormData({
// // // // //             page_name: path,
// // // // //             meta_title: item?.meta_title ?? "",
// // // // //             meta_description: item?.meta_description ?? "",
// // // // //             keywords: item?.meta_keywords ?? "",
// // // // //             canonical_url: item?.canonical_url ?? "",
// // // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // // //             custom_schema: schema,
// // // // //             status: canPublish ? "active" : "inactive",
// // // // //         });
// // // // //     };

// // // // //     const deleteHandler = async (id) => {
// // // // //         if (!canDelete) {
// // // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // // //             return;
// // // // //         }

// // // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // // //             try {
// // // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 });

// // // // //                 if (response.status === 200) {
// // // // //                     fetchContentManagerPages();
// // // // //                     toast.success("Blog moved to Trash.");
// // // // //                 } else {
// // // // //                     toast.error("Failed to delete blog. Please try again.");
// // // // //                 }
// // // // //             } catch (error) {
// // // // //                 toast.error("Failed to delete blog. Please try again.");
// // // // //                 console.error("Error:", error);
// // // // //             }
// // // // //         }
// // // // //     };

// // // // //     const setDescriptionData = (data) => {
// // // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // // //     };

// // // // //     const quickApproveHandler = async (id) => {
// // // // //         try {
// // // // //             const response = await api.patch(
// // // // //                 `/cms-blog/${id}`,
// // // // //                 { status: "Published" },
// // // // //                 {
// // // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // // //                 },
// // // // //             );

// // // // //             if (response.status === 200) {
// // // // //                 fetchContentManagerPages();
// // // // //                 toast.success("Blog approved and published.");
// // // // //             }
// // // // //         } catch (error) {
// // // // //             toast.error("Failed to approve blog.");
// // // // //         }
// // // // //     };

// // // // //     // const handleSeoContentInputChange = (e) => {
// // // // //     //     const { name, value, type, checked } = e.target;
// // // // //     //     setFormSeoContentData((prevData) => ({
// // // // //     //         ...prevData,
// // // // //     //         [name]: type === "checkbox" ? checked : value
// // // // //     //     }));
// // // // //     // };

// // // // //     // const handleSeoContentSubmit = async (e) => {
// // // // //     //     e.preventDefault();

// // // // //     //     const formDataToSend = {
// // // // //     //         slug: formSeoContentData.slug,
// // // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // // //     //         meta_title: formSeoContentData.meta_title,
// // // // //     //         meta_description: formSeoContentData.meta_description,
// // // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // // //     //         custom_code: formSeoContentData.custom_code,
// // // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // // //     //     };

// // // // //     //     try {
// // // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // // //     //         });

// // // // //     //         if (response.status === 200) {
// // // // //     //             fetchContentManagerPages();
// // // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // // //     //             } else {
// // // // //     //                 toast.success("SEO Content saved successfully.");
// // // // //     //             }
// // // // //     //             document.getElementById('seoContentModalClose').click();
// // // // //     //         } else {
// // // // //     //             toast.error("Error submitting form. Please try again.");
// // // // //     //         }
// // // // //     //     } catch (error) {
// // // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // // //     //         console.error("Error:", error);
// // // // //     //     }
// // // // //     // }

// // // // //         const handleSeoSubmit = async (formattedData) => {
// // // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // // const slug = cleanBlogSlug(slugValue);
// // // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // // //         if (slug !== originalSlug) {
// // // // //             const verdict = await checkSlugNow({
// // // // //                 type: "blog",
// // // // //                 slug,
// // // // //                 excludeId: seoId,
// // // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // // //             });
// // // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // // //         }
// // // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // // //         try {
// // // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // // //             if (slug !== originalSlug) {
// // // // //                 const res = await api.patch(
// // // // //                     `/cms-blog/seo-content/${seoId}`,
// // // // //                     {
// // // // //                         ...legacySeo,
// // // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // // //                         slug,
// // // // //                     },
// // // // //                     { headers }
// // // // //                 );
// // // // //                 setOriginalSlug(slug);
// // // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // // //                 }
// // // // //             }

// // // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // // //             if (!canPublish && payload.status === "active") {
// // // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // // //             }
// // // // //             if (seoRow) {
// // // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // // //             } else {
// // // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // // //                 setSeoRow(created.data);
// // // // //             }

// // // // //             fetchContentManagerPages();
// // // // //             toast.success("SEO Content saved successfully.");
// // // // //             document.getElementById("seoContentModalClose").click();
// // // // //         } catch (error) {
// // // // //             const msg = error.response?.data?.message;
// // // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // // //             console.error("Error:", error);
// // // // //         }
// // // // //     };

// // // // //     const renderBlogTabNav = () => (
// // // // //         <ul className="nav nav-tabs" role="tablist">
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // // //             </li>
// // // // //             <li className="nav-item">
// // // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // // //             </li>
// // // // //         </ul>
// // // // //     );

// // // // //     return (
// // // // //         <AuthMainLayout>
// // // // //             <div className="container my-5">
// // // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // // //                 {(!canPublish || !canDelete) && (
// // // // //                     <div className="alert alert-info">
// // // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // // //                     </div>
// // // // //                 )}
// // // // //                 <div className="d-flex justify-content-end mb-3">
// // // // //                     <button
// // // // //                         onClick={handleAddNewClick}
// // // // //                         type="button"
// // // // //                         className="btn btn-primary"
// // // // //                         data-bs-toggle="modal"
// // // // //                         data-bs-target="#addNewpageModal"
// // // // //                     >
// // // // //                         Add New
// // // // //                     </button>
// // // // //                 </div>
// // // // //                 {loading ? (
// // // // //                     <div className="text-center">Loading...</div>
// // // // //                 ) : (
// // // // //                     <div className="table-responsive">
// // // // //                         <table
// // // // //                             id="usersTable"
// // // // //                             className="table display table-striped table-bordered"
// // // // //                             style={{ width: "100%" }}
// // // // //                         >
// // // // //                             <thead>
// // // // //                                 <tr>
// // // // //                                     <th>SN</th>
// // // // //                                     <th>Title</th>
// // // // //                                     <th>Writer Name</th>
// // // // //                                     <th>Published On</th>
// // // // //                                     <th>Status</th>
// // // // //                                     <th>Image</th>
// // // // //                                     <th>SEO Content</th>
// // // // //                                     <th>Action</th>
// // // // //                                 </tr>
// // // // //                             </thead>
// // // // //                             <tbody>
// // // // //                                 {pagesList && pagesList?.map((item, index) => (
// // // // //                                     <tr key={item.id}>
// // // // //                                         <td>{index + 1}</td>
// // // // //                                         <td>{item.title}</td>
// // // // //                                         <td>{item.writer_name}</td>
// // // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // // //                                         <td>
// // // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // // //                                                 {item.status || "Draft"}
// // // // //                                             </span>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // // //                                         </td>
// // // // //                                         <td width={150}>
// // // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // // //                                         </td>
// // // // //                                         <td>
// // // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // // //                                                 Edit
// // // // //                                             </button>
// // // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // // //                                                 History
// // // // //                                             </button>
// // // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // // //                                                     Approve
// // // // //                                                 </button>
// // // // //                                             )}
// // // // //                                             <PinterestPinButton
// // // // //                                                 authToken={authToken}
// // // // //                                                 imageUrl={item.image}
// // // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // // //                                                 description={item.image_alt || item.title || ""}
// // // // //                                                 altText={item.image_alt || item.title || ""}
// // // // //                                                 link={item.seo_content?.slug
// // // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // // //                                                     : ""}
// // // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // // //                                                 label="Pin to Pinterest"
// // // // //                                             />
// // // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // // //                                                 <a
// // // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // // //                                                     target="_blank"
// // // // //                                                     rel="noopener noreferrer"
// // // // //                                                 >
// // // // //                                                     Live Link
// // // // //                                                 </a>
// // // // //                                             )}
// // // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // // //                                         </td>
// // // // //                                     </tr>
// // // // //                                 ))}
// // // // //                             </tbody>
// // // // //                         </table>
// // // // //                     </div>
// // // // //                 )}
// // // // //             </div>

// // // // //             {/* Version History Modal */}
// // // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         <div className="modal-body">
// // // // //                             {versionsList.length === 0 ? (
// // // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // // //                             ) : (
// // // // //                                 <table className="table table-hover">
// // // // //                                     <thead>
// // // // //                                         <tr>
// // // // //                                             <th>Saved At</th>
// // // // //                                             <th>Title Record</th>
// // // // //                                             <th>Action</th>
// // // // //                                         </tr>
// // // // //                                     </thead>
// // // // //                                     <tbody>
// // // // //                                         {versionsList.map((version) => (
// // // // //                                             <tr key={version.id}>
// // // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // // //                                                 <td>{version.title}</td>
// // // // //                                                 <td>
// // // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // // //                                                         Restore this version
// // // // //                                                     </button>
// // // // //                                                 </td>
// // // // //                                             </tr>
// // // // //                                         ))}
// // // // //                                     </tbody>
// // // // //                                 </table>
// // // // //                             )}
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Add New Modal */}
// // // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* Edit Modal */}
// // // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // // //                 <div className="modal-dialog modal-xl">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* 🌟 Unified submission handler */}
// // // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // // //                                 <div className="row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Title</label>
// // // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Description</label>
// // // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Writer Name</label>
// // // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Published On</label>
// // // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image</label>
// // // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // // //                                         <div className="mt-2">
// // // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // // //                                         </div>
// // // // //                                     ) : null}
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Workflow Status</label>
// // // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // // //                                         <option value="Draft">Draft</option>
// // // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // // //                                         {canPublish && <option value="Published">Published</option>}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 </div>
// // // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // // //                                         Save Changes
// // // // //                                     </button>
// // // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>

// // // // //             {/* SEO Modal */}
// // // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // // //                 <div className="modal-dialog modal-lg">
// // // // //                     <div className="modal-content">
// // // // //                         <div className="modal-header">
// // // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // // //                         </div>
// // // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // // //                             <div className="modal-body row">
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Slug</label>
// // // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Canonical URL</label>
// // // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Title</label>
// // // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Description</label>
// // // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="index">Index</option>
// // // // //                                         <option value="noindex">No Index</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Link Following</label>
// // // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // // //                                         <option value="follow">Follow</option>
// // // // //                                         <option value="nofollow">No Follow</option>
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // // //                                         ))}
// // // // //                                     </select>
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-6">
// // // // //                                     <label className="form-label">Sitemap Priority</label>
// // // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Meta Keywords</label>
// // // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // // //                                 </div>
// // // // //                                 <div className="mb-3 col-md-12">
// // // // //                                     <label className="form-label">Custom Code</label>
// // // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // // //                                 </div>
// // // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </form> */}

// // // // //                         <div className="modal-body">
// // // // //     <div className="mb-4">
// // // // //         <label className="form-label fw-bold">Slug *</label>
// // // // //         <div className="input-group">
// // // // //             {/* <span className="input-group-text">/</span>
// // // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // // //             <span className="input-group-text">/blog/</span>
// // // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // // //         </div>
// // // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // // //         <SlugAvailabilityHint state={slugCheck} />
// // // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // // //     </div>
// // // // //     {seoFormData ? (
// // // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // // //     ) : (
// // // // //         <div className="text-center py-4">Loading...</div>
// // // // //     )}
// // // // // </div>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </div>
// // // // //         </AuthMainLayout>
// // // // //     );
// // // // // };

// // // // // export default CmsBlog;




// // // // "use client";
// // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // import { useSelector } from "react-redux";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
// // // // import { toast } from "react-toastify";
// // // // import { format } from "date-fns";
// // // // import dynamic from "next/dynamic";
// // // // // import {
// // // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // // //     DEFAULT_SITEMAP_PRIORITY,
// // // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // // } from "@/utils/seoHelpers";

// // // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // // import BlogTaxonomyManager from "./BlogTaxonomyManager";
// // // // import {
// // // //     DEFAULT_BLOG_STATE,
// // // //     blogSettingsToState,
// // // //     joinBlogSettings,
// // // //     splitBlogSettings,
// // // // } from "@/utils/blogSettings";
// // // // import {
// // // //     getCmsAccess,
// // // //     getDeletePermissionMessage,
// // // //     getPublishWorkflowMessage,
// // // // } from "@/utils/cmsAccess";

// // // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // // const cleanBlogSlug = (v = "") =>
// // // //   String(v)
// // // //     .trim()
// // // //     .replace(/^https?:\/\/[^/]+/i, "")
// // // //     .replace(/^\/+/, "")
// // // //     .replace(/^blog\/+/i, "")
// // // //     .replace(/\/+$/, "");

// // // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // // const initialFormData = {
// // // //     title: "",
// // // //     description: "",
// // // //     writer_name: "",
// // // //     category_id: "",
// // // //     author_id: "",
// // // //     tags: "",
// // // //     published_on: "",
// // // //     image: null,
// // // //     image_alt: "",
// // // //     status: "Draft",
// // // // };

// // // // const CmsBlog = () => {
// // // //     const user = useSelector((state) => state.auth.user);
// // // //     const authToken = useSelector((state) => state.auth.authToken);
// // // //     const { canPublish, canDelete } = getCmsAccess(user);
// // // //     const [pagesList, setPagesList] = useState([]);
// // // //     const [showTaxonomyManager, setShowTaxonomyManager] = useState(false);
// // // //     const [blogCategories, setBlogCategories] = useState([]);
// // // //     const [blogAuthors, setBlogAuthors] = useState([]);
// // // //     const [blogTags, setBlogTags] = useState([]);
// // // //     // Blog list search/filters are local to this page and independent from the CMS global search.
// // // //     const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // // //     const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
// // // //     const blogTypeFields = ["post_type", "blog_type", "type"];
// // // //     const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
// // // //     const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
// // // //     const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
// // // //     const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
// // // //     const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
// // // //     const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
// // // //     const filteredBlogsList = pagesList.filter((item) => {
// // // //         const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
// // // //         return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
// // // //             matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
// // // //             matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
// // // //             matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
// // // //     });
// // // //     const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
// // // //     const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // // //     const [loading, setLoading] = useState(false);
// // // //     const [formData, setFormData] = useState(initialFormData);
// // // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // // //     //     slug: "",
// // // //     //     canonical_url: "",
// // // //     //     meta_title: "",
// // // //     //     meta_description: "",
// // // //     //     meta_keywords: "",
// // // //     //     custom_code: "",
// // // //     //     meta_robots_index: "index",
// // // //     //     meta_robots_follow: "follow",
// // // //     //     include_in_sitemap: true,
// // // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // // //     // });

// // // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // // //     const [originalSlug, setOriginalSlug] = useState("");
// // // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // // //     const [selectedId, setSelectedId] = useState(null);
// // // //     const [historyId, setHistoryId] = useState(null);
// // // //     const [seoId, setSeoId] = useState(null);
// // // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // // //     // --- Versioning & Autosave States ---
// // // //     const [versionsList, setVersionsList] = useState([]);
// // // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // // //     const skipNextAutosave = useRef(false);

// // // //     const fetchContentManagerPages = useCallback(async () => {
// // // //         try {
// // // //             const response = await api.get("/cms-blog/all", {
// // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // //             });
// // // //             setPagesList(response.data);
// // // //             setLoading(false);
// // // //         } catch (err) {
// // // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // // //             setLoading(false);
// // // //         }
// // // //     }, [authToken]);

// // // //     useEffect(() => {
// // // //         fetchContentManagerPages();
// // // //     }, [fetchContentManagerPages]);

// // // //     useEffect(() => {
// // // //         let mounted = true;
// // // //         Promise.all([
// // // //             api.get("/blog-taxonomy/categories"),
// // // //             api.get("/blog-taxonomy/authors"),
// // // //             api.get("/blog-taxonomy/tags"),
// // // //         ]).then(([categories, authors, tags]) => {
// // // //             if (!mounted) return;
// // // //             setBlogCategories(Array.isArray(categories.data) ? categories.data : []);
// // // //             setBlogAuthors(Array.isArray(authors.data) ? authors.data : []);
// // // //             setBlogTags(Array.isArray(tags.data) ? tags.data : []);
// // // //         }).catch(() => {});
// // // //         return () => { mounted = false; };
// // // //     }, []);

// // // //     const performAutosave = useCallback(async () => {
// // // //         setIsAutosaving(true);
// // // //         const formDataToSend = new FormData();
        
// // // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // // //         if (selectedId) {
// // // //             formDataToSend.append("id", selectedId);
// // // //         }
        
// // // //         formDataToSend.append("title", formData.title);
// // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // //         formDataToSend.append("category_id", formData.category_id || "");
// // // //         formDataToSend.append("author_id", formData.author_id || "");
// // // //         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// // // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // // //         formDataToSend.append("status", formData.status || "Draft");

// // // //         try {
// // // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // // //                 headers: {
// // // //                     "Content-Type": "multipart/form-data",
// // // //                     Authorization: `Bearer ${authToken}`,
// // // //                 },
// // // //             });
            
// // // //             setLastSavedTime(new Date());

// // // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // // //             // so the next autosave doesn't create a duplicate!
// // // //             if (!selectedId && response.data?.id) {
// // // //                 setSelectedId(response.data.id);
// // // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Autosave failed", error);
// // // //         } finally {
// // // //             setIsAutosaving(false);
// // // //         }
// // // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // // //     useEffect(() => {
// // // //         if (skipNextAutosave.current) {
// // // //             skipNextAutosave.current = false;
// // // //             return;
// // // //         }

// // // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // // //         if (!formData.title && !formData.description) return;

// // // //         const timer = setTimeout(() => {
// // // //             performAutosave();
// // // //         }, 3000); // Wait 3 seconds after user stops typing

// // // //         return () => clearTimeout(timer);
// // // //     }, [formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // // //     const handleInputChange = (e) => {
// // // //         const { name, value, files } = e.target;
// // // //         if (name === "image" && files.length > 0) {
// // // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // // //         } else {
// // // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // // //         }
// // // //     };

// // // //     // --- NEW: Unified Final Form Submission ---
// // // //     const handleFormSubmit = async (e) => {
// // // //         e.preventDefault();

// // // //         const formDataToSend = new FormData();
// // // //         formDataToSend.append("title", formData.title);
// // // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // // //         formDataToSend.append("writer_name", formData.writer_name);
// // // //         formDataToSend.append("category_id", formData.category_id || "");
// // // //         formDataToSend.append("author_id", formData.author_id || "");
// // // //         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// // // //         formDataToSend.append("published_on", formData.published_on);
// // // //         formDataToSend.append("image_alt", formData.image_alt);
// // // //         formDataToSend.append("status", formData.status);

// // // //         if (formData.image) {
// // // //             formDataToSend.append("image", formData.image);
// // // //         }

// // // //         try {
// // // //             if (!canPublish && formData.status === "Published") {
// // // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // // //             }

// // // //             let response;
            
// // // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // // //             if (selectedId) {
// // // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // // //                     headers: {
// // // //                         "Content-Type": "multipart/form-data",
// // // //                         Authorization: `Bearer ${authToken}`,
// // // //                     },
// // // //                 });
// // // //             } else {
// // // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // // //                 response = await api.post("/cms-blog", formDataToSend, {
// // // //                     headers: {
// // // //                         "Content-Type": "multipart/form-data",
// // // //                         Authorization: `Bearer ${authToken}`,
// // // //                     },
// // // //                 });
// // // //             }

// // // //             if (response.status === 200 || response.status === 201) {
// // // //                 fetchContentManagerPages();
// // // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // // //                 } else {
// // // //                     toast.success("Saved successfully.");
// // // //                 }
                
// // // //                 setFormData(initialFormData);
// // // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // // //                 setBlogTab("content");
// // // //                 setSelectedId(null);
                
// // // //                 // Safely close whichever modal was open
// // // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // // //                 if (addCloseBtn) addCloseBtn.click();
                
// // // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // // //                 if (editCloseBtn) editCloseBtn.click();
// // // //             } else {
// // // //                 toast.error("Error submitting form. Please try again.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     };

// // // //     const handleAddNewClick = () => {
// // // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // // //         setSelectedId(null);
// // // //         setLastSavedTime(null);
// // // //         setFormData(initialFormData);
// // // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // // //         setBlogTab("content");
// // // //     };

// // // //     const handleEditClick = (item) => {
// // // //         let nextStatus = item.status || "Draft";

// // // //         if (!canPublish && nextStatus === "Published") {
// // // //             nextStatus = "Pending Approval";
// // // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // // //         }

// // // //         skipNextAutosave.current = true; 
// // // //         setLastSavedTime(null);
// // // //         setSelectedId(item.id);

// // // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // // //         setBlogTab("content");
        
// // // //         setFormData({
// // // //             title: item.title,
// // // //             description: articleHtml,
// // // //             writer_name: item.writer_name,
// // // //             category_id: item.category_id ? String(item.category_id) : "",
// // // //             author_id: item.author_id ? String(item.author_id) : "",
// // // //             tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
// // // //             published_on: item.published_on,
// // // //             image: null,
// // // //             image_alt: item.image_alt || "",
// // // //             status: nextStatus,
// // // //         });
// // // //     };

// // // //     // --- History Features ---
// // // //     const handleViewHistory = async (id) => {
// // // //         // setSelectedId(id);
// // // //         setHistoryId(id);
// // // //         setVersionsList([]); // Clear previous
// // // //         try {
// // // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // //             });
// // // //             setVersionsList(response.data);
// // // //         } catch (error) {
// // // //             toast.error("Failed to fetch version history.");
// // // //         }
// // // //     };

// // // //     const handleRestore = async (versionId) => {
// // // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // // //             try {
// // // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // //                 });
// // // //                 toast.success("Blog restored to previous version!");
// // // //                 fetchContentManagerPages();
// // // //                 document.getElementById('historyModalClose').click();
// // // //             } catch (error) {
// // // //                 toast.error("Failed to restore version.");
// // // //             }
// // // //         }
// // // //     };

// // // //     // const handleManageSeoContentClick = (id, item) => {
// // // //     //     // setSelectedId(id);
// // // //     //     setSeoId(id);
// // // //     //     setFormSeoContentData({
// // // //     //         slug: item?.slug ?? "",
// // // //     //         canonical_url: item?.canonical_url ?? "",
// // // //     //         meta_title: item?.meta_title ?? "",
// // // //     //         meta_description: item?.meta_description ?? "",
// // // //     //         meta_keywords: item?.meta_keywords ?? "",
// // // //     //         custom_code: item?.custom_code ?? "",
// // // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // //     //     });
// // // //     // };

// // // //         const normPath = (v) => {
// // // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // // //         if (!p.startsWith("/")) p = "/" + p;
// // // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // // //         return p;
// // // //     };

// // // //     const handleManageSeoContentClick = async (id, item) => {
// // // //         setSeoId(id);
// // // //         setSeoRow(null);
// // // //         setSeoFormData(null);

// // // //         const slug = item?.slug ?? "";
// // // //         setSlugValue(slug);
// // // //         setOriginalSlug(slug);
// // // //         setLegacySeo({
// // // //             canonical_url: item?.canonical_url ?? "",
// // // //             meta_title: item?.meta_title ?? "",
// // // //             meta_description: item?.meta_description ?? "",
// // // //             meta_keywords: item?.meta_keywords ?? "",
// // // //             custom_code: item?.custom_code ?? "",
// // // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // //         });

// // // //         // const path = slug ? `/${slug}` : "";
// // // //         // was: const path = slug ? `/${slug}` : "";
// // // // const path = slug ? `/blog/${slug}` : "";
// // // // const legacyPath = slug ? `/${slug}` : "";
// // // //         if (path) {
// // // //             try {
// // // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // // //                 // the row the website reads: newest active match, else newest match
// // // //                 const match = (Array.isArray(data) ? data : [])
// // // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // // //                     .sort((x, y) =>
// // // //                         (y.status === "active") - (x.status === "active") ||
// // // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // // //                         y.id - x.id)[0];
// // // //                 if (match) {
// // // //                     setSeoRow(match);
// // // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // // //                     if (!canPublish && match.status === "active") {
// // // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // // //                     }
// // // //                     // setSeoFormData({ ...match, status: nextStatus });

// // // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // // //                     return;
// // // //                 }
// // // //             } catch (err) {
// // // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // // //                 return;
// // // //             }
// // // //         }

// // // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // // //         let schema = null;
// // // //         if (item?.custom_code) {
// // // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // // //             catch (e) { schema = null; }
// // // //         }
// // // //         setSeoFormData({
// // // //             page_name: path,
// // // //             meta_title: item?.meta_title ?? "",
// // // //             meta_description: item?.meta_description ?? "",
// // // //             keywords: item?.meta_keywords ?? "",
// // // //             canonical_url: item?.canonical_url ?? "",
// // // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // // //             custom_schema: schema,
// // // //             status: canPublish ? "active" : "inactive",
// // // //         });
// // // //     };

// // // //     const deleteHandler = async (id) => {
// // // //         if (!canDelete) {
// // // //             toast.error(getDeletePermissionMessage("this blog"));
// // // //             return;
// // // //         }

// // // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // // //             try {
// // // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // //                 });

// // // //                 if (response.status === 200) {
// // // //                     fetchContentManagerPages();
// // // //                     toast.success("Blog moved to Trash.");
// // // //                 } else {
// // // //                     toast.error("Failed to delete blog. Please try again.");
// // // //                 }
// // // //             } catch (error) {
// // // //                 toast.error("Failed to delete blog. Please try again.");
// // // //                 console.error("Error:", error);
// // // //             }
// // // //         }
// // // //     };

// // // //     const setDescriptionData = (data) => {
// // // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // // //     };

// // // //     const quickApproveHandler = async (id) => {
// // // //         try {
// // // //             const response = await api.patch(
// // // //                 `/cms-blog/${id}`,
// // // //                 { status: "Published" },
// // // //                 {
// // // //                     headers: { Authorization: `Bearer ${authToken}` },
// // // //                 },
// // // //             );

// // // //             if (response.status === 200) {
// // // //                 fetchContentManagerPages();
// // // //                 toast.success("Blog approved and published.");
// // // //             }
// // // //         } catch (error) {
// // // //             toast.error("Failed to approve blog.");
// // // //         }
// // // //     };

// // // //     // const handleSeoContentInputChange = (e) => {
// // // //     //     const { name, value, type, checked } = e.target;
// // // //     //     setFormSeoContentData((prevData) => ({
// // // //     //         ...prevData,
// // // //     //         [name]: type === "checkbox" ? checked : value
// // // //     //     }));
// // // //     // };

// // // //     // const handleSeoContentSubmit = async (e) => {
// // // //     //     e.preventDefault();

// // // //     //     const formDataToSend = {
// // // //     //         slug: formSeoContentData.slug,
// // // //     //         canonical_url: formSeoContentData.canonical_url,
// // // //     //         meta_title: formSeoContentData.meta_title,
// // // //     //         meta_description: formSeoContentData.meta_description,
// // // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // // //     //         custom_code: formSeoContentData.custom_code,
// // // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // // //     //     };

// // // //     //     try {
// // // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // // //     //         });

// // // //     //         if (response.status === 200) {
// // // //     //             fetchContentManagerPages();
// // // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // // //     //             } else {
// // // //     //                 toast.success("SEO Content saved successfully.");
// // // //     //             }
// // // //     //             document.getElementById('seoContentModalClose').click();
// // // //     //         } else {
// // // //     //             toast.error("Error submitting form. Please try again.");
// // // //     //         }
// // // //     //     } catch (error) {
// // // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // // //     //         console.error("Error:", error);
// // // //     //     }
// // // //     // }

// // // //         const handleSeoSubmit = async (formattedData) => {
// // // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // // const slug = cleanBlogSlug(slugValue);
// // // //         if (!slug) { toast.error("URL slug is required."); return; }
// // // //         if (slug !== originalSlug) {
// // // //             const verdict = await checkSlugNow({
// // // //                 type: "blog",
// // // //                 slug,
// // // //                 excludeId: seoId,
// // // //                 headers: { Authorization: `Bearer ${authToken}` },
// // // //             });
// // // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // // //         }
// // // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // // //         try {
// // // //             const headers = { Authorization: `Bearer ${authToken}` };

// // // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // // //             if (slug !== originalSlug) {
// // // //                 const res = await api.patch(
// // // //                     `/cms-blog/seo-content/${seoId}`,
// // // //                     {
// // // //                         ...legacySeo,
// // // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // // //                         slug,
// // // //                     },
// // // //                     { headers }
// // // //                 );
// // // //                 setOriginalSlug(slug);
// // // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // // //                 }
// // // //             }

// // // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // // //             if (!canPublish && payload.status === "active") {
// // // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // // //             }
// // // //             if (seoRow) {
// // // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // // //             } else {
// // // //                 const created = await api.post("/seo-tag", payload, { headers });
// // // //                 setSeoRow(created.data);
// // // //             }

// // // //             fetchContentManagerPages();
// // // //             toast.success("SEO Content saved successfully.");
// // // //             document.getElementById("seoContentModalClose").click();
// // // //         } catch (error) {
// // // //             const msg = error.response?.data?.message;
// // // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // // //             console.error("Error:", error);
// // // //         }
// // // //     };

// // // //     const renderBlogTabNav = () => (
// // // //         <ul className="nav nav-tabs" role="tablist">
// // // //             <li className="nav-item">
// // // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // // //             </li>
// // // //             <li className="nav-item">
// // // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // // //             </li>
// // // //         </ul>
// // // //     );

// // // //     return (
// // // //         <AuthMainLayout>
// // // //             <div className="container my-5">
// // // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // // //                 {(!canPublish || !canDelete) && (
// // // //                     <div className="alert alert-info">
// // // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // // //                     </div>
// // // //                 )}
// // // //                 <div className="d-flex justify-content-end mb-3">
// // // //                     <button
// // // //                         onClick={handleAddNewClick}
// // // //                         type="button"
// // // //                         className="btn btn-primary"
// // // //                         data-bs-toggle="modal"
// // // //                         data-bs-target="#addNewpageModal"
// // // //                     >
// // // //                         Add New
// // // //                     </button>
// // // //                 </div>
// // // //                 <div className="d-flex justify-content-end mb-3">
// // // //                     <button
// // // //                         type="button"
// // // //                         className="btn btn-outline-primary"
// // // //                         aria-expanded={showTaxonomyManager}
// // // //                         onClick={() => setShowTaxonomyManager((current) => !current)}
// // // //                     >
// // // //                         {showTaxonomyManager ? "Hide Categories, Tags & Authors" : "Manage Categories, Tags & Authors"}
// // // //                     </button>
// // // //                 </div>
// // // //                 {showTaxonomyManager && (
// // // //                     <div className="card border-0 shadow-sm mb-4">
// // // //                         <div className="card-body">
// // // //                             <BlogTaxonomyManager />
// // // //                         </div>
// // // //                     </div>
// // // //                 )}
// // // //                 <div className="card border-0 bg-light mb-4">
// // // //                     <div className="card-body">
// // // //                         <div className="row g-3 align-items-end">
// // // //                             <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
// // // //                             {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
// // // //                             {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // //                             {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
// // // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
// // // //                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
// // // //                             <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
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
// // // //                                     <th>Writer Name</th>
// // // //                                     <th>Category</th>
// // // //                                     <th>Published On</th>
// // // //                                     <th>Status</th>
// // // //                                     <th>Image</th>
// // // //                                     <th>SEO Content</th>
// // // //                                     <th>Action</th>
// // // //                                 </tr>
// // // //                             </thead>
// // // //                             <tbody>
// // // //                                 {filteredBlogsList && filteredBlogsList.map((item, index) => (
// // // //                                     <tr key={item.id}>
// // // //                                         <td>{index + 1}</td>
// // // //                                         <td>{item.title}</td>
// // // //                                         <td>{item.writer_name}</td>
// // // //                                         <td>{item.category?.name || item.category_name || "—"}</td>
// // // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // // //                                         <td>
// // // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // // //                                                 {item.status || "Draft"}
// // // //                                             </span>
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // // //                                         </td>
// // // //                                         <td width={150}>
// // // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // // //                                         </td>
// // // //                                         <td>
// // // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // // //                                                 Edit
// // // //                                             </button>
// // // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // // //                                                 History
// // // //                                             </button>
// // // //                                             {canPublish && item.status === "Pending Approval" && (
// // // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // // //                                                     Approve
// // // //                                                 </button>
// // // //                                             )}
// // // //                                             <PinterestPinButton
// // // //                                                 authToken={authToken}
// // // //                                                 imageUrl={item.image}
// // // //                                                 title={item.title || "High Creation Interior Blog"}
// // // //                                                 description={item.image_alt || item.title || ""}
// // // //                                                 altText={item.image_alt || item.title || ""}
// // // //                                                 link={item.seo_content?.slug
// // // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // // //                                                     : ""}
// // // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // // //                                                 label="Pin to Pinterest"
// // // //                                             />
// // // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // // //                                                 <a
// // // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // // //                                                     href={`/blog/${item.seo_content.slug}`}
// // // //                                                     target="_blank"
// // // //                                                     rel="noopener noreferrer"
// // // //                                                 >
// // // //                                                     Live Link
// // // //                                                 </a>
// // // //                                             )}
// // // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // // //                                         </td>
// // // //                                     </tr>
// // // //                                 ))}
// // // //                                 {filteredBlogsList.length === 0 && <tr><td colSpan="8" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
// // // //                             </tbody>
// // // //                         </table>
// // // //                     </div>
// // // //                 )}
// // // //             </div>

// // // //             {/* Version History Modal */}
// // // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // // //                 <div className="modal-dialog modal-lg">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         <div className="modal-body">
// // // //                             {versionsList.length === 0 ? (
// // // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // // //                             ) : (
// // // //                                 <table className="table table-hover">
// // // //                                     <thead>
// // // //                                         <tr>
// // // //                                             <th>Saved At</th>
// // // //                                             <th>Title Record</th>
// // // //                                             <th>Action</th>
// // // //                                         </tr>
// // // //                                     </thead>
// // // //                                     <tbody>
// // // //                                         {versionsList.map((version) => (
// // // //                                             <tr key={version.id}>
// // // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // // //                                                 <td>{version.title}</td>
// // // //                                                 <td>
// // // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // // //                                                         Restore this version
// // // //                                                     </button>
// // // //                                                 </td>
// // // //                                             </tr>
// // // //                                         ))}
// // // //                                     </tbody>
// // // //                                 </table>
// // // //                             )}
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             {/* Add New Modal */}
// // // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // //                 <div className="modal-dialog modal-xl">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         {/* 🌟 Unified submission handler */}
// // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // //                             <div className="modal-body row">
// // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // //                                 <div className="row">
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Title</label>
// // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Description</label>
// // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Writer Name</label>
// // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // //                                 </div>                                <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Blog Category</label>
// // // //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// // // //                                         <option value="">Uncategorized</option>
// // // //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Author Profile</label>
// // // //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// // // //                                         <option value="">Use Writer Name only</option>
// // // //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Tags (comma separated)</label>
// // // //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// // // //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// // // //                                         {blogTags.map((tag) => {
// // // //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // // //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// // // //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// // // //                                                     onChange={(event) => setFormData((current) => {
// // // //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // // //                                                         const nextTags = event.target.checked
// // // //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// // // //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// // // //                                                         return { ...current, tags: nextTags.join(", ") };
// // // //                                                     })} />
// // // //                                                 {tag.name}
// // // //                                             </label>;
// // // //                                         })}
// // // //                                     </div>}
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Published On</label>
// // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Featured Image</label>
// // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Workflow Status</label>
// // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // //                                         <option value="Draft">Draft</option>
// // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // //                                         {canPublish && <option value="Published">Published</option>}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 </div>
// // // //                                 </div>
// // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // //                                 </div>
// // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // //                                     </div>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </form>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             {/* Edit Modal */}
// // // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // // //                 <div className="modal-dialog modal-xl">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         {/* 🌟 Unified submission handler */}
// // // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // // //                             <div className="modal-body row">
// // // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // // //                                 <div className="row">
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Title</label>
// // // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Description</label>
// // // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Writer Name</label>
// // // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // // //                                 </div>                                <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Blog Category</label>
// // // //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// // // //                                         <option value="">Uncategorized</option>
// // // //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Author Profile</label>
// // // //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// // // //                                         <option value="">Use Writer Name only</option>
// // // //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Tags (comma separated)</label>
// // // //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// // // //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// // // //                                         {blogTags.map((tag) => {
// // // //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // // //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// // // //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// // // //                                                     onChange={(event) => setFormData((current) => {
// // // //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // // //                                                         const nextTags = event.target.checked
// // // //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// // // //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// // // //                                                         return { ...current, tags: nextTags.join(", ") };
// // // //                                                     })} />
// // // //                                                 {tag.name}
// // // //                                             </label>;
// // // //                                         })}
// // // //                                     </div>}
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Published On</label>
// // // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Featured Image</label>
// // // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // // //                                         <div className="mt-2">
// // // //                                             <small className="text-muted d-block">Current featured image:</small>
// // // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // // //                                         </div>
// // // //                                     ) : null}
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Featured Image Alt Text</label>
// // // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Workflow Status</label>
// // // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // // //                                         <option value="Draft">Draft</option>
// // // //                                         <option value="Pending Approval">Pending Approval</option>
// // // //                                         {canPublish && <option value="Published">Published</option>}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 </div>
// // // //                                 </div>
// // // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // // //                                 </div>
// // // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // // //                                     <button className="px-5 read_morebtn" type="submit">
// // // //                                         Save Changes
// // // //                                     </button>
// // // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // // //                                     </div>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </form>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             {/* SEO Modal */}
// // // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // // //                 <div className="modal-dialog modal-lg">
// // // //                     <div className="modal-content">
// // // //                         <div className="modal-header">
// // // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // // //                         </div>
// // // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // // //                             <div className="modal-body row">
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Slug</label>
// // // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Canonical URL</label>
// // // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Meta Title</label>
// // // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Meta Description</label>
// // // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Search Engine Indexing</label>
// // // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // // //                                         <option value="index">Index</option>
// // // //                                         <option value="noindex">No Index</option>
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Link Following</label>
// // // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // // //                                         <option value="follow">Follow</option>
// // // //                                         <option value="nofollow">No Follow</option>
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // // //                                     </div>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // // //                                         ))}
// // // //                                     </select>
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-6">
// // // //                                     <label className="form-label">Sitemap Priority</label>
// // // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Meta Keywords</label>
// // // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // // //                                 </div>
// // // //                                 <div className="mb-3 col-md-12">
// // // //                                     <label className="form-label">Custom Code</label>
// // // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // // //                                 </div>
// // // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </form> */}

// // // //                         <div className="modal-body">
// // // //     <div className="mb-4">
// // // //         <label className="form-label fw-bold">Slug *</label>
// // // //         <div className="input-group">
// // // //             {/* <span className="input-group-text">/</span>
// // // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // // //             <span className="input-group-text">/blog/</span>
// // // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // // //         </div>
// // // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // // //         <SlugAvailabilityHint state={slugCheck} />
// // // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // // //     </div>
// // // //     {seoFormData ? (
// // // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // // //     ) : (
// // // //         <div className="text-center py-4">Loading...</div>
// // // //     )}
// // // // </div>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         </AuthMainLayout>
// // // //     );
// // // // };

// // // // export default CmsBlog;



// // // "use client";
// // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import BulkSeoModal from "@/app/components/BulkSeoModal";
// // // import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
// // // import { toast } from "react-toastify";
// // // import { format } from "date-fns";
// // // import dynamic from "next/dynamic";
// // // // import {
// // // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // // //     DEFAULT_SITEMAP_PRIORITY,
// // // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // // } from "@/utils/seoHelpers";

// // // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // // import BlogTaxonomyManager from "./BlogTaxonomyManager";
// // // import {
// // //     DEFAULT_BLOG_STATE,
// // //     blogSettingsToState,
// // //     joinBlogSettings,
// // //     splitBlogSettings,
// // // } from "@/utils/blogSettings";
// // // import {
// // //     getCmsAccess,
// // //     getDeletePermissionMessage,
// // //     getPublishWorkflowMessage,
// // // } from "@/utils/cmsAccess";

// // // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // // const cleanBlogSlug = (v = "") =>
// // //   String(v)
// // //     .trim()
// // //     .replace(/^https?:\/\/[^/]+/i, "")
// // //     .replace(/^\/+/, "")
// // //     .replace(/^blog\/+/i, "")
// // //     .replace(/\/+$/, "");

// // // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // // const initialFormData = {
// // //     title: "",
// // //     description: "",
// // //     writer_name: "",
// // //     category_id: "",
// // //     author_id: "",
// // //     tags: "",
// // //     published_on: "",
// // //     image: null,
// // //     image_alt: "",
// // //     status: "Draft",
// // // };

// // // const CmsBlog = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish, canDelete, isSeo } = getCmsAccess(user);
// // //     const [pagesList, setPagesList] = useState([]);
// // //     const [selectedBlogIds, setSelectedBlogIds] = useState([]);
// // //     const [blogBulkBusy, setBlogBulkBusy] = useState(false);
// // //     const [showBlogBulkSeo, setShowBlogBulkSeo] = useState(false);
// // //     const [bulkCategoryId, setBulkCategoryId] = useState("");
// // //     const [showTaxonomyManager, setShowTaxonomyManager] = useState(false);
// // //     const [blogCategories, setBlogCategories] = useState([]);
// // //     const [blogAuthors, setBlogAuthors] = useState([]);
// // //     const [blogTags, setBlogTags] = useState([]);
// // //     // Blog list search/filters are local to this page and independent from the CMS global search.
// // //     const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // //     const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
// // //     const blogTypeFields = ["post_type", "blog_type", "type"];
// // //     const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
// // //     const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
// // //     const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
// // //     const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
// // //     const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
// // //     const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
// // //     const filteredBlogsList = pagesList.filter((item) => {
// // //         const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
// // //         return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
// // //             matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
// // //             matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
// // //             matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
// // //     });
// // //     const allVisibleBlogsSelected = filteredBlogsList.length > 0 && filteredBlogsList.every((item) => selectedBlogIds.includes(item.id));
// // //     const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
// // //     const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// // //     const [loading, setLoading] = useState(false);
// // //     const [formData, setFormData] = useState(initialFormData);
// // //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// // //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// // //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// // //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// // //     // const [formSeoContentData, setFormSeoContentData] = useState({
// // //     //     slug: "",
// // //     //     canonical_url: "",
// // //     //     meta_title: "",
// // //     //     meta_description: "",
// // //     //     meta_keywords: "",
// // //     //     custom_code: "",
// // //     //     meta_robots_index: "index",
// // //     //     meta_robots_follow: "follow",
// // //     //     include_in_sitemap: true,
// // //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// // //     // });

// // //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// // //     const [originalSlug, setOriginalSlug] = useState("");
// // //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// // //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// // //     const [seoFormData, setSeoFormData] = useState(null);
    
// // //     const [selectedId, setSelectedId] = useState(null);
// // //     const [historyId, setHistoryId] = useState(null);
// // //     const [seoId, setSeoId] = useState(null);
// // //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// // //     // --- Versioning & Autosave States ---
// // //     const [versionsList, setVersionsList] = useState([]);
// // //     const [isAutosaving, setIsAutosaving] = useState(false);
// // //     const [lastSavedTime, setLastSavedTime] = useState(null);
// // //     const skipNextAutosave = useRef(false);

// // //     const fetchContentManagerPages = useCallback(async () => {
// // //         try {
// // //             const response = await api.get("/cms-blog/all", {
// // //                 headers: { Authorization: `Bearer ${authToken}` },
// // //             });
// // //             setPagesList(response.data || []);
// // //             setSelectedBlogIds((current) => current.filter((id) => (response.data || []).some((item) => item.id === id)));
// // //             setLoading(false);
// // //         } catch (err) {
// // //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// // //             setLoading(false);
// // //         }
// // //     }, [authToken]);

// // //     useEffect(() => {
// // //         fetchContentManagerPages();
// // //     }, [fetchContentManagerPages]);

// // //     useEffect(() => {
// // //         let mounted = true;
// // //         Promise.all([
// // //             api.get("/blog-taxonomy/categories"),
// // //             api.get("/blog-taxonomy/authors"),
// // //             api.get("/blog-taxonomy/tags"),
// // //         ]).then(([categories, authors, tags]) => {
// // //             if (!mounted) return;
// // //             setBlogCategories(Array.isArray(categories.data) ? categories.data : []);
// // //             setBlogAuthors(Array.isArray(authors.data) ? authors.data : []);
// // //             setBlogTags(Array.isArray(tags.data) ? tags.data : []);
// // //         }).catch(() => {});
// // //         return () => { mounted = false; };
// // //     }, []);

// // //     const performAutosave = useCallback(async () => {
// // //         setIsAutosaving(true);
// // //         const formDataToSend = new FormData();
        
// // //         // Pass the ID so the backend knows whether to create a new draft or update the existing one
// // //         if (selectedId) {
// // //             formDataToSend.append("id", selectedId);
// // //         }
        
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // //         formDataToSend.append("writer_name", formData.writer_name);
// // //         formDataToSend.append("category_id", formData.category_id || "");
// // //         formDataToSend.append("author_id", formData.author_id || "");
// // //         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// // //         if (formData.published_on) formDataToSend.append("published_on", formData.published_on);
// // //         if (formData.image_alt) formDataToSend.append("image_alt", formData.image_alt);
// // //         formDataToSend.append("status", formData.status || "Draft");

// // //         try {
// // //             const response = await api.post(`/cms-blog/auto-save`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`,
// // //                 },
// // //             });
            
// // //             setLastSavedTime(new Date());

// // //             // 🌟 CRITICAL: If this was a brand new blog, capture the ID the backend just created
// // //             // so the next autosave doesn't create a duplicate!
// // //             if (!selectedId && response.data?.id) {
// // //                 setSelectedId(response.data.id);
// // //                 fetchContentManagerPages(); // Silently update the table behind the modal
// // //             }
// // //         } catch (error) {
// // //             console.error("Autosave failed", error);
// // //         } finally {
// // //             setIsAutosaving(false);
// // //         }
// // //     }, [authToken, selectedId, formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, fetchContentManagerPages]);

// // //     // --- NEW: Unified Autosave Debouncer (Works for New & Existing Blogs) ---
// // //     useEffect(() => {
// // //         if (skipNextAutosave.current) {
// // //             skipNextAutosave.current = false;
// // //             return;
// // //         }

// // //         // Don't spam empty autosaves if the user hasn't typed anything yet
// // //         if (!formData.title && !formData.description) return;

// // //         const timer = setTimeout(() => {
// // //             performAutosave();
// // //         }, 3000); // Wait 3 seconds after user stops typing

// // //         return () => clearTimeout(timer);
// // //     }, [formData.title, formData.description, formData.writer_name, formData.category_id, formData.author_id, formData.tags, formData.status, formData.image_alt, formData.published_on, blogSettings, performAutosave]);

// // //     const handleInputChange = (e) => {
// // //         const { name, value, files } = e.target;
// // //         if (name === "image" && files.length > 0) {
// // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //         } else {
// // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // //         }
// // //     };

// // //     // --- NEW: Unified Final Form Submission ---
// // //     const handleFormSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// // //         formDataToSend.append("writer_name", formData.writer_name);
// // //         formDataToSend.append("category_id", formData.category_id || "");
// // //         formDataToSend.append("author_id", formData.author_id || "");
// // //         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// // //         formDataToSend.append("published_on", formData.published_on);
// // //         formDataToSend.append("image_alt", formData.image_alt);
// // //         formDataToSend.append("status", formData.status);

// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             if (!canPublish && formData.status === "Published") {
// // //                 toast.info(getPublishWorkflowMessage("This blog"));
// // //             }

// // //             let response;
            
// // //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// // //             if (selectedId) {
// // //                 response = await api.patch(`/cms-blog/${selectedId}`, formDataToSend, {
// // //                     headers: {
// // //                         "Content-Type": "multipart/form-data",
// // //                         Authorization: `Bearer ${authToken}`,
// // //                     },
// // //                 });
// // //             } else {
// // //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// // //                 response = await api.post("/cms-blog", formDataToSend, {
// // //                     headers: {
// // //                         "Content-Type": "multipart/form-data",
// // //                         Authorization: `Bearer ${authToken}`,
// // //                     },
// // //                 });
// // //             }

// // //             if (response.status === 200 || response.status === 201) {
// // //                 fetchContentManagerPages();
// // //                 if (!canPublish && response.data?.status === "Pending Approval") {
// // //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// // //                 } else {
// // //                     toast.success("Saved successfully.");
// // //                 }
                
// // //                 setFormData(initialFormData);
// // //                 setBlogSettings(DEFAULT_BLOG_STATE);
// // //                 setBlogTab("content");
// // //                 setSelectedId(null);
                
// // //                 // Safely close whichever modal was open
// // //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// // //                 if (addCloseBtn) addCloseBtn.click();
                
// // //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// // //                 if (editCloseBtn) editCloseBtn.click();
// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleAddNewClick = () => {
// // //         skipNextAutosave.current = true; // Prevent instant empty autosave
// // //         setSelectedId(null);
// // //         setLastSavedTime(null);
// // //         setFormData(initialFormData);
// // //         setBlogSettings(DEFAULT_BLOG_STATE);
// // //         setBlogTab("content");
// // //     };

// // //     const handleEditClick = (item) => {
// // //         let nextStatus = item.status || "Draft";

// // //         if (!canPublish && nextStatus === "Published") {
// // //             nextStatus = "Pending Approval";
// // //             toast.info("Editing a live blog will move it to Pending Approval.");
// // //         }

// // //         skipNextAutosave.current = true; 
// // //         setLastSavedTime(null);
// // //         setSelectedId(item.id);

// // //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// // //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// // //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// // //         setBlogTab("content");
        
// // //         setFormData({
// // //             title: item.title,
// // //             description: articleHtml,
// // //             writer_name: item.writer_name,
// // //             category_id: item.category_id ? String(item.category_id) : "",
// // //             author_id: item.author_id ? String(item.author_id) : "",
// // //             tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
// // //             published_on: item.published_on,
// // //             image: null,
// // //             image_alt: item.image_alt || "",
// // //             status: nextStatus,
// // //         });
// // //     };

// // //     // --- History Features ---
// // //     const handleViewHistory = async (id) => {
// // //         // setSelectedId(id);
// // //         setHistoryId(id);
// // //         setVersionsList([]); // Clear previous
// // //         try {
// // //             const response = await api.get(`/cms-blog/${id}/versions`, {
// // //                 headers: { Authorization: `Bearer ${authToken}` },
// // //             });
// // //             setVersionsList(response.data);
// // //         } catch (error) {
// // //             toast.error("Failed to fetch version history.");
// // //         }
// // //     };

// // //     const handleRestore = async (versionId) => {
// // //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// // //             try {
// // //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// // //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// // //                     headers: { Authorization: `Bearer ${authToken}` },
// // //                 });
// // //                 toast.success("Blog restored to previous version!");
// // //                 fetchContentManagerPages();
// // //                 document.getElementById('historyModalClose').click();
// // //             } catch (error) {
// // //                 toast.error("Failed to restore version.");
// // //             }
// // //         }
// // //     };

// // //     // const handleManageSeoContentClick = (id, item) => {
// // //     //     // setSelectedId(id);
// // //     //     setSeoId(id);
// // //     //     setFormSeoContentData({
// // //     //         slug: item?.slug ?? "",
// // //     //         canonical_url: item?.canonical_url ?? "",
// // //     //         meta_title: item?.meta_title ?? "",
// // //     //         meta_description: item?.meta_description ?? "",
// // //     //         meta_keywords: item?.meta_keywords ?? "",
// // //     //         custom_code: item?.custom_code ?? "",
// // //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// // //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// // //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // //     //     });
// // //     // };

// // //         const normPath = (v) => {
// // //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // //         if (!p.startsWith("/")) p = "/" + p;
// // //         if (p.length > 1) p = p.replace(/\/+$/, "");
// // //         return p;
// // //     };

// // //     const handleManageSeoContentClick = async (id, item) => {
// // //         setSeoId(id);
// // //         setSeoRow(null);
// // //         setSeoFormData(null);

// // //         const slug = item?.slug ?? "";
// // //         setSlugValue(slug);
// // //         setOriginalSlug(slug);
// // //         setLegacySeo({
// // //             canonical_url: item?.canonical_url ?? "",
// // //             meta_title: item?.meta_title ?? "",
// // //             meta_description: item?.meta_description ?? "",
// // //             meta_keywords: item?.meta_keywords ?? "",
// // //             custom_code: item?.custom_code ?? "",
// // //             meta_robots_index: item?.meta_robots_index ?? "index",
// // //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // //         });

// // //         // const path = slug ? `/${slug}` : "";
// // //         // was: const path = slug ? `/${slug}` : "";
// // // const path = slug ? `/blog/${slug}` : "";
// // // const legacyPath = slug ? `/${slug}` : "";
// // //         if (path) {
// // //             try {
// // //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// // //                 // the row the website reads: newest active match, else newest match
// // //                 const match = (Array.isArray(data) ? data : [])
// // //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// // //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// // //                     .sort((x, y) =>
// // //                         (y.status === "active") - (x.status === "active") ||
// // //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// // //                         y.id - x.id)[0];
// // //                 if (match) {
// // //                     setSeoRow(match);
// // //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // //                     if (!canPublish && match.status === "active") {
// // //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // //                     }
// // //                     // setSeoFormData({ ...match, status: nextStatus });

// // //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// // //                     return;
// // //                 }
// // //             } catch (err) {
// // //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// // //                 return;
// // //             }
// // //         }

// // //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// // //         let schema = null;
// // //         if (item?.custom_code) {
// // //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// // //             catch (e) { schema = null; }
// // //         }
// // //         setSeoFormData({
// // //             page_name: path,
// // //             meta_title: item?.meta_title ?? "",
// // //             meta_description: item?.meta_description ?? "",
// // //             keywords: item?.meta_keywords ?? "",
// // //             canonical_url: item?.canonical_url ?? "",
// // //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// // //             include_in_sitemap: item?.include_in_sitemap ?? true,
// // //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// // //             custom_schema: schema,
// // //             status: canPublish ? "active" : "inactive",
// // //         });
// // //     };

// // //     const toggleBlogSelection = (id) => setSelectedBlogIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
// // //     const toggleAllVisibleBlogs = (checked) => {
// // //         const visibleIds = filteredBlogsList.map((item) => item.id);
// // //         setSelectedBlogIds((current) => checked ? Array.from(new Set([...current, ...visibleIds])) : current.filter((id) => !visibleIds.includes(id)));
// // //     };
// // //     const runBlogBulkAction = async (action, extra = {}) => {
// // //         if (!selectedBlogIds.length || blogBulkBusy) return;
// // //         if (action === "category" && !bulkCategoryId) { toast.error("Select a category first."); return; }
// // //         const prompt = action === "seo"
// // //             ? `Apply the entered SEO fields to ${selectedBlogIds.length} selected blog(s)? Only filled fields will change.`
// // //             : `Apply ${action === "trash" ? "Move to Trash" : action === "category" ? "category change" : action} to ${selectedBlogIds.length} selected blog(s)?`;
// // //         if (!window.confirm(prompt)) return;
// // //         setBlogBulkBusy(true);
// // //         try {
// // //             const token = authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// // //             const payload = { ids: selectedBlogIds, action, ...(action === "seo" ? { seo: extra } : {}), ...(action === "category" ? { category_id: bulkCategoryId } : {}) };
// // //             const response = await api.patch("/cms-blog/bulk", payload, { headers: { Authorization: `Bearer ${token}` } });
// // //             toast.success(response.data?.message || "Bulk action completed.");
// // //             setSelectedBlogIds([]);
// // //             if (action === "category") setBulkCategoryId("");
// // //             setShowBlogBulkSeo(false);
// // //             await fetchContentManagerPages();
// // //         } catch (error) {
// // //             const message = error?.response?.data?.message;
// // //             toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
// // //         } finally {
// // //             setBlogBulkBusy(false);
// // //         }
// // //     };

// // //     const deleteHandler = async (id) => {
// // //         if (!canDelete) {
// // //             toast.error(getDeletePermissionMessage("this blog"));
// // //             return;
// // //         }

// // //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// // //             try {
// // //                 const response = await api.delete(`/cms-blog/${id}`, {
// // //                     headers: { Authorization: `Bearer ${authToken}` },
// // //                 });

// // //                 if (response.status === 200) {
// // //                     fetchContentManagerPages();
// // //                     toast.success("Blog moved to Trash.");
// // //                 } else {
// // //                     toast.error("Failed to delete blog. Please try again.");
// // //                 }
// // //             } catch (error) {
// // //                 toast.error("Failed to delete blog. Please try again.");
// // //                 console.error("Error:", error);
// // //             }
// // //         }
// // //     };

// // //     const setDescriptionData = (data) => {
// // //         setFormData((prevData) => ({ ...prevData, description: data }));
// // //     };

// // //     const quickApproveHandler = async (id) => {
// // //         try {
// // //             const response = await api.patch(
// // //                 `/cms-blog/${id}`,
// // //                 { status: "Published" },
// // //                 {
// // //                     headers: { Authorization: `Bearer ${authToken}` },
// // //                 },
// // //             );

// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Blog approved and published.");
// // //             }
// // //         } catch (error) {
// // //             toast.error("Failed to approve blog.");
// // //         }
// // //     };

// // //     // const handleSeoContentInputChange = (e) => {
// // //     //     const { name, value, type, checked } = e.target;
// // //     //     setFormSeoContentData((prevData) => ({
// // //     //         ...prevData,
// // //     //         [name]: type === "checkbox" ? checked : value
// // //     //     }));
// // //     // };

// // //     // const handleSeoContentSubmit = async (e) => {
// // //     //     e.preventDefault();

// // //     //     const formDataToSend = {
// // //     //         slug: formSeoContentData.slug,
// // //     //         canonical_url: formSeoContentData.canonical_url,
// // //     //         meta_title: formSeoContentData.meta_title,
// // //     //         meta_description: formSeoContentData.meta_description,
// // //     //         meta_keywords: formSeoContentData.meta_keywords,
// // //     //         custom_code: formSeoContentData.custom_code,
// // //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// // //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// // //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// // //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// // //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// // //     //     };

// // //     //     try {
// // //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// // //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// // //     //             headers: { Authorization: `Bearer ${authToken}` },
// // //     //         });

// // //     //         if (response.status === 200) {
// // //     //             fetchContentManagerPages();
// // //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// // //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// // //     //             } else {
// // //     //                 toast.success("SEO Content saved successfully.");
// // //     //             }
// // //     //             document.getElementById('seoContentModalClose').click();
// // //     //         } else {
// // //     //             toast.error("Error submitting form. Please try again.");
// // //     //         }
// // //     //     } catch (error) {
// // //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// // //     //         console.error("Error:", error);
// // //     //     }
// // //     // }

// // //         const handleSeoSubmit = async (formattedData) => {
// // //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // // const slug = cleanBlogSlug(slugValue);
// // //         if (!slug) { toast.error("URL slug is required."); return; }
// // //         if (slug !== originalSlug) {
// // //             const verdict = await checkSlugNow({
// // //                 type: "blog",
// // //                 slug,
// // //                 excludeId: seoId,
// // //                 headers: { Authorization: `Bearer ${authToken}` },
// // //             });
// // //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// // //         }
// // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // //         try {
// // //             const headers = { Authorization: `Bearer ${authToken}` };

// // //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// // //             if (slug !== originalSlug) {
// // //                 const res = await api.patch(
// // //                     `/cms-blog/seo-content/${seoId}`,
// // //                     {
// // //                         ...legacySeo,
// // //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// // //                         // was: ... || `https://hcinterior.in/${slug}`,
// // // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// // //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// // //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// // //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// // //                         slug,
// // //                     },
// // //                     { headers }
// // //                 );
// // //                 setOriginalSlug(slug);
// // //                 if (!canPublish && res.data?.status === "Pending Approval") {
// // //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// // //                 }
// // //             }

// // //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// // //             // const payload = { ...formattedData, page_name: `/${slug}` };

// // //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// // //             if (!canPublish && payload.status === "active") {
// // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // //             }
// // //             if (seoRow) {
// // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // //             } else {
// // //                 const created = await api.post("/seo-tag", payload, { headers });
// // //                 setSeoRow(created.data);
// // //             }

// // //             fetchContentManagerPages();
// // //             toast.success("SEO Content saved successfully.");
// // //             document.getElementById("seoContentModalClose").click();
// // //         } catch (error) {
// // //             const msg = error.response?.data?.message;
// // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const renderBlogTabNav = () => (
// // //         <ul className="nav nav-tabs" role="tablist">
// // //             <li className="nav-item">
// // //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// // //             </li>
// // //             <li className="nav-item">
// // //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// // //             </li>
// // //         </ul>
// // //     );

// // //     return (
// // //         <AuthMainLayout>
// // //             <BulkSeoModal open={showBlogBulkSeo} selectedCount={selectedBlogIds.length} busy={blogBulkBusy} onClose={() => setShowBlogBulkSeo(false)} onSubmit={(seo) => runBlogBulkAction("seo", seo)} />
// // //             <div className="container my-5">
// // //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// // //                 {(!canPublish || !canDelete) && (
// // //                     <div className="alert alert-info">
// // //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// // //                     </div>
// // //                 )}
// // //                 <div className="d-flex justify-content-end mb-3">
// // //                     <button
// // //                         onClick={handleAddNewClick}
// // //                         type="button"
// // //                         className="btn btn-primary"
// // //                         data-bs-toggle="modal"
// // //                         data-bs-target="#addNewpageModal"
// // //                     >
// // //                         Add New
// // //                     </button>
// // //                 </div>
// // //                 <div className="d-flex justify-content-end mb-3">
// // //                     <button
// // //                         type="button"
// // //                         className="btn btn-outline-primary"
// // //                         aria-expanded={showTaxonomyManager}
// // //                         onClick={() => setShowTaxonomyManager((current) => !current)}
// // //                     >
// // //                         {showTaxonomyManager ? "Hide Categories, Tags & Authors" : "Manage Categories, Tags & Authors"}
// // //                     </button>
// // //                 </div>
// // //                 {showTaxonomyManager && (
// // //                     <div className="card border-0 shadow-sm mb-4">
// // //                         <div className="card-body">
// // //                             <BlogTaxonomyManager />
// // //                         </div>
// // //                     </div>
// // //                 )}
// // //                 <div className="card border-0 bg-light mb-4">
// // //                     <div className="card-body">
// // //                         <div className="row g-3 align-items-end">
// // //                             <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
// // //                             {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
// // //                             {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                             {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
// // //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
// // //                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
// // //                             <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //                 <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 border rounded bg-white">
// // //                     <label className="form-check mb-0 me-2">
// // //                         <input type="checkbox" className="form-check-input" checked={allVisibleBlogsSelected} onChange={(event) => toggleAllVisibleBlogs(event.target.checked)} disabled={!filteredBlogsList.length || blogBulkBusy} />
// // //                         <span className="form-check-label">Select visible blogs</span>
// // //                     </label>
// // //                     <span className="small text-muted me-auto">{selectedBlogIds.length} selected</span>
// // //                     {canPublish && <>
// // //                         <button type="button" className="btn btn-sm btn-success" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("publish")}>Publish</button>
// // //                         <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("unpublish")}>Unpublish</button>
// // //                     </>}
// // //                     {blogCategories.length > 0 && !isSeo && <>
// // //                         <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 170 }} value={bulkCategoryId} onChange={(event) => setBulkCategoryId(event.target.value)} aria-label="Bulk blog category">
// // //                             <option value="">Choose category</option>
// // //                             {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// // //                         </select>
// // //                         <button type="button" className="btn btn-sm btn-outline-primary" disabled={!selectedBlogIds.length || !bulkCategoryId || blogBulkBusy} onClick={() => runBlogBulkAction("category")}>Change Category</button>
// // //                     </>}
// // //                     <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => setShowBlogBulkSeo(true)}>Edit SEO</button>
// // //                     {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("trash")}>Move to Trash</button>}
// // //                     {selectedBlogIds.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={blogBulkBusy} onClick={() => setSelectedBlogIds([])}>Clear selection</button>}
// // //                 </div>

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
// // //                                     <th><span className="visually-hidden">Select</span></th>
// // //                                     <th>SN</th>
// // //                                     <th>Title</th>
// // //                                     <th>Writer Name</th>
// // //                                     <th>Category</th>
// // //                                     <th>Published On</th>
// // //                                     <th>Status</th>
// // //                                     <th>Image</th>
// // //                                     <th>SEO Content</th>
// // //                                     <th>Action</th>
// // //                                 </tr>
// // //                             </thead>
// // //                             <tbody>
// // //                                 {filteredBlogsList && filteredBlogsList.map((item, index) => (
// // //                                     <tr key={item.id}>
// // //                                         <td><input type="checkbox" className="form-check-input" aria-label={`Select blog ${item.title || item.id}`} checked={selectedBlogIds.includes(item.id)} onChange={() => toggleBlogSelection(item.id)} disabled={blogBulkBusy} /></td>
// // //                                         <td>{index + 1}</td>
// // //                                         <td>{item.title}</td>
// // //                                         <td>{item.writer_name}</td>
// // //                                         <td>{item.category?.name || item.category_name || "—"}</td>
// // //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// // //                                         <td>
// // //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// // //                                                 {item.status || "Draft"}
// // //                                             </span>
// // //                                         </td>
// // //                                         <td>
// // //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// // //                                         </td>
// // //                                         <td width={150}>
// // //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// // //                                         </td>
// // //                                         <td>
// // //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // //                                                 Edit
// // //                                             </button>
// // //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// // //                                                 History
// // //                                             </button>
// // //                                             {canPublish && item.status === "Pending Approval" && (
// // //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// // //                                                     Approve
// // //                                                 </button>
// // //                                             )}
// // //                                             <PinterestPinButton
// // //                                                 authToken={authToken}
// // //                                                 imageUrl={item.image}
// // //                                                 title={item.title || "High Creation Interior Blog"}
// // //                                                 description={item.image_alt || item.title || ""}
// // //                                                 altText={item.image_alt || item.title || ""}
// // //                                                 link={item.seo_content?.slug
// // //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// // //                                                     : ""}
// // //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// // //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// // //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// // //                                                 label="Pin to Pinterest"
// // //                                             />
// // //                                             {item.status === "Published" && item.seo_content?.slug && (
// // //                                                 <a
// // //                                                     className="ms-2 btn btn-outline-success mb-2"
// // //                                                     href={`/blog/${item.seo_content.slug}`}
// // //                                                     target="_blank"
// // //                                                     rel="noopener noreferrer"
// // //                                                 >
// // //                                                     Live Link
// // //                                                 </a>
// // //                                             )}
// // //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // //                                         </td>
// // //                                     </tr>
// // //                                 ))}
// // //                                 {filteredBlogsList.length === 0 && <tr><td colSpan="10" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
// // //                             </tbody>
// // //                         </table>
// // //                     </div>
// // //                 )}
// // //             </div>

// // //             {/* Version History Modal */}
// // //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// // //                 <div className="modal-dialog modal-lg">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// // //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <div className="modal-body">
// // //                             {versionsList.length === 0 ? (
// // //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// // //                             ) : (
// // //                                 <table className="table table-hover">
// // //                                     <thead>
// // //                                         <tr>
// // //                                             <th>Saved At</th>
// // //                                             <th>Title Record</th>
// // //                                             <th>Action</th>
// // //                                         </tr>
// // //                                     </thead>
// // //                                     <tbody>
// // //                                         {versionsList.map((version) => (
// // //                                             <tr key={version.id}>
// // //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// // //                                                 <td>{version.title}</td>
// // //                                                 <td>
// // //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// // //                                                         Restore this version
// // //                                                     </button>
// // //                                                 </td>
// // //                                             </tr>
// // //                                         ))}
// // //                                     </tbody>
// // //                                 </table>
// // //                             )}
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             {/* Add New Modal */}
// // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // //                 {/* <div className="modal-dialog modal-xl"> */}
// // //                 <div className="modal-dialog modal-fullscreen">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// // //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         {/* 🌟 Unified submission handler */}
// // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // //                             <div className="modal-body row">
// // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // //                                 <div className="row">
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Writer Name</label>
// // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // //                                 </div>                                <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Blog Category</label>
// // //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// // //                                         <option value="">Uncategorized</option>
// // //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Author Profile</label>
// // //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// // //                                         <option value="">Use Writer Name only</option>
// // //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Tags (comma separated)</label>
// // //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// // //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// // //                                         {blogTags.map((tag) => {
// // //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// // //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// // //                                                     onChange={(event) => setFormData((current) => {
// // //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // //                                                         const nextTags = event.target.checked
// // //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// // //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// // //                                                         return { ...current, tags: nextTags.join(", ") };
// // //                                                     })} />
// // //                                                 {tag.name}
// // //                                             </label>;
// // //                                         })}
// // //                                     </div>}
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Published On</label>
// // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Featured Image</label>
// // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Featured Image Alt Text</label>
// // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Workflow Status</label>
// // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // //                                         <option value="Draft">Draft</option>
// // //                                         <option value="Pending Approval">Pending Approval</option>
// // //                                         {canPublish && <option value="Published">Published</option>}
// // //                                     </select>
// // //                                 </div>
// // //                                 </div>
// // //                                 </div>
// // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // //                                 </div>
// // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // //                                     </div>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             {/* Edit Modal */}
// // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// // //                 {/* <div className="modal-dialog modal-xl"> */}
// // //                 <div className="modal-dialog modal-fullscreen">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         {/* 🌟 Unified submission handler */}
// // //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// // //                             <div className="modal-body row">
// // //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// // //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// // //                                 <div className="row">
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Title</label>
// // //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Description</label>
// // //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Writer Name</label>
// // //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// // //                                 </div>                                <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Blog Category</label>
// // //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// // //                                         <option value="">Uncategorized</option>
// // //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Author Profile</label>
// // //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// // //                                         <option value="">Use Writer Name only</option>
// // //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Tags (comma separated)</label>
// // //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// // //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// // //                                         {blogTags.map((tag) => {
// // //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// // //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// // //                                                     onChange={(event) => setFormData((current) => {
// // //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// // //                                                         const nextTags = event.target.checked
// // //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// // //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// // //                                                         return { ...current, tags: nextTags.join(", ") };
// // //                                                     })} />
// // //                                                 {tag.name}
// // //                                             </label>;
// // //                                         })}
// // //                                     </div>}
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Published On</label>
// // //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Featured Image</label>
// // //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// // //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// // //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// // //                                         <div className="mt-2">
// // //                                             <small className="text-muted d-block">Current featured image:</small>
// // //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// // //                                         </div>
// // //                                     ) : null}
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Featured Image Alt Text</label>
// // //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Workflow Status</label>
// // //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// // //                                         <option value="Draft">Draft</option>
// // //                                         <option value="Pending Approval">Pending Approval</option>
// // //                                         {canPublish && <option value="Published">Published</option>}
// // //                                     </select>
// // //                                 </div>
// // //                                 </div>
// // //                                 </div>
// // //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// // //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// // //                                 </div>
// // //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// // //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// // //                                     </div>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             {/* SEO Modal */}
// // //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog modal-lg">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// // //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         {/* <form onSubmit={handleSeoContentSubmit}>
// // //                             <div className="modal-body row">
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Slug</label>
// // //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Canonical URL</label>
// // //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Meta Title</label>
// // //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Meta Description</label>
// // //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Search Engine Indexing</label>
// // //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// // //                                         <option value="index">Index</option>
// // //                                         <option value="noindex">No Index</option>
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Link Following</label>
// // //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// // //                                         <option value="follow">Follow</option>
// // //                                         <option value="nofollow">No Follow</option>
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <div className="form-check form-switch bg-light rounded border p-3">
// // //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// // //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// // //                                     </div>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Sitemap Change Frequency</label>
// // //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// // //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// // //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// // //                                         ))}
// // //                                     </select>
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-6">
// // //                                     <label className="form-label">Sitemap Priority</label>
// // //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Meta Keywords</label>
// // //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Custom Code</label>
// // //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// // //                                 </div>
// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// // //                                 </div>
// // //                             </div>
// // //                         </form> */}

// // //                         <div className="modal-body">
// // //     <div className="mb-4">
// // //         <label className="form-label fw-bold">Slug *</label>
// // //         <div className="input-group">
// // //             {/* <span className="input-group-text">/</span>
// // //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// // //             <span className="input-group-text">/blog/</span>
// // // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// // //         </div>
// // //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// // //         <SlugAvailabilityHint state={slugCheck} />
// // //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// // //     </div>
// // //     {seoFormData ? (
// // //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // //     ) : (
// // //         <div className="text-center py-4">Loading...</div>
// // //     )}
// // // </div>
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default CmsBlog;




// // "use client";
// // import React, { useState, useEffect, useCallback, useRef } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import BulkSeoModal from "@/app/components/BulkSeoModal";
// // import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
// // import { toast } from "react-toastify";
// // import { format } from "date-fns";
// // import dynamic from "next/dynamic";
// // // import {
// // //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// // //     DEFAULT_SITEMAP_PRIORITY,
// // //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // // } from "@/utils/seoHelpers";

// // import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// // import PinterestPinButton from "@/app/components/PinterestPinButton";
// // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// // import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// // import BlogTaxonomyManager from "./BlogTaxonomyManager";
// // import {
// //     DEFAULT_BLOG_STATE,
// //     blogSettingsToState,
// //     joinBlogSettings,
// //     splitBlogSettings,
// // } from "@/utils/blogSettings";
// // import {
// //     getCmsAccess,
// //     getDeletePermissionMessage,
// //     getPublishWorkflowMessage,
// // } from "@/utils/cmsAccess";

// // // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// // const cleanBlogSlug = (v = "") =>
// //   String(v)
// //     .trim()
// //     .replace(/^https?:\/\/[^/]+/i, "")
// //     .replace(/^\/+/, "")
// //     .replace(/^blog\/+/i, "")
// //     .replace(/\/+$/, "");

// // const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// // const initialFormData = {
// //     title: "",
// //     description: "",
// //     writer_name: "",
// //     category_id: "",
// //     author_id: "",
// //     tags: "",
// //     published_on: "",
// //     image: null,
// //     image_alt: "",
// //     status: "Draft",
// // };

// // // Everything autosave watches, as one string, so "did anything really change?" is easy to answer
// // const getAutosaveSignature = (data, settings) => JSON.stringify([
// //     data.title, data.description, data.writer_name, data.category_id, data.author_id,
// //     data.tags, data.status, data.image_alt, data.published_on, settings,
// // ]);

// // const CmsBlog = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish, canDelete, isSeo } = getCmsAccess(user);
// //     const [pagesList, setPagesList] = useState([]);
// //     const [selectedBlogIds, setSelectedBlogIds] = useState([]);
// //     const [blogBulkBusy, setBlogBulkBusy] = useState(false);
// //     const [showBlogBulkSeo, setShowBlogBulkSeo] = useState(false);
// //     const [bulkCategoryId, setBulkCategoryId] = useState("");
// //     const [showTaxonomyManager, setShowTaxonomyManager] = useState(false);
// //     const [blogCategories, setBlogCategories] = useState([]);
// //     const [blogAuthors, setBlogAuthors] = useState([]);
// //     const [blogTags, setBlogTags] = useState([]);
// //     // Blog list search/filters are local to this page and independent from the CMS global search.
// //     const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// //     const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
// //     const blogTypeFields = ["post_type", "blog_type", "type"];
// //     const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
// //     const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
// //     const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
// //     const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
// //     const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
// //     const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
// //     const filteredBlogsList = pagesList.filter((item) => {
// //         const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
// //         return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
// //             matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
// //             matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
// //             matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
// //     });
// //     const allVisibleBlogsSelected = filteredBlogsList.length > 0 && filteredBlogsList.every((item) => selectedBlogIds.includes(item.id));
// //     const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
// //     const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
// //     const [loading, setLoading] = useState(false);
// //     const [formData, setFormData] = useState(initialFormData);
// //     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
// //     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
// //     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
// //     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
// //     // const [formSeoContentData, setFormSeoContentData] = useState({
// //     //     slug: "",
// //     //     canonical_url: "",
// //     //     meta_title: "",
// //     //     meta_description: "",
// //     //     meta_keywords: "",
// //     //     custom_code: "",
// //     //     meta_robots_index: "index",
// //     //     meta_robots_follow: "follow",
// //     //     include_in_sitemap: true,
// //     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// //     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
// //     // });

// //         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
// //     const [originalSlug, setOriginalSlug] = useState("");
// //     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
// //     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
// //     const [seoFormData, setSeoFormData] = useState(null);
    
// //     const [selectedId, setSelectedId] = useState(null);
// //     const [historyId, setHistoryId] = useState(null);
// //     const [seoId, setSeoId] = useState(null);
// //     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

// //     // --- Versioning & Autosave States ---
// //     const [versionsList, setVersionsList] = useState([]);
// //     const [isAutosaving, setIsAutosaving] = useState(false);
// //     const [lastSavedTime, setLastSavedTime] = useState(null);
// //     const skipNextAutosave = useRef(false);
// //     const autosaveBaseline = useRef("");      // what is already on the server
// //     const autosaveQueue = useRef(null);       // saves run one after another (no duplicate drafts)
// //     const autosaveSession = useRef(0);        // changes when another blog is opened
// //     const selectedIdRef = useRef(null);
// //     const isSubmittingRef = useRef(false);
// //     useEffect(() => { selectedIdRef.current = selectedId; }, [selectedId]);

// //     const fetchContentManagerPages = useCallback(async () => {
// //         try {
// //             const response = await api.get("/cms-blog/all", {
// //                 headers: { Authorization: `Bearer ${authToken}` },
// //             });
// //             setPagesList(response.data || []);
// //             setSelectedBlogIds((current) => current.filter((id) => (response.data || []).some((item) => item.id === id)));
// //             setLoading(false);
// //         } catch (err) {
// //             toast.error(err.response?.data?.message ?? "Error fetching data.");
// //             setLoading(false);
// //         }
// //     }, [authToken]);

// //     useEffect(() => {
// //         fetchContentManagerPages();
// //     }, [fetchContentManagerPages]);

// //     useEffect(() => {
// //         let mounted = true;
// //         Promise.all([
// //             api.get("/blog-taxonomy/categories"),
// //             api.get("/blog-taxonomy/authors"),
// //             api.get("/blog-taxonomy/tags"),
// //         ]).then(([categories, authors, tags]) => {
// //             if (!mounted) return;
// //             setBlogCategories(Array.isArray(categories.data) ? categories.data : []);
// //             setBlogAuthors(Array.isArray(authors.data) ? authors.data : []);
// //             setBlogTags(Array.isArray(tags.data) ? tags.data : []);
// //         }).catch(() => {});
// //         return () => { mounted = false; };
// //     }, []);

// //     const performAutosave = useCallback(() => {
// //         const session = autosaveSession.current;
// //         const signature = getAutosaveSignature(formData, blogSettings);

// //         const save = async () => {
// //             if (isSubmittingRef.current || session !== autosaveSession.current) return;
// //             setIsAutosaving(true);
// //             const currentId = selectedIdRef.current;
// //             const body = new FormData();
// //             if (currentId) body.append("id", currentId);
// //             body.append("title", formData.title || "");
// //             body.append("description", joinBlogSettings(formData.description, blogSettings));
// //             body.append("writer_name", formData.writer_name || "");
// //             body.append("category_id", formData.category_id || "");
// //             body.append("author_id", formData.author_id || "");
// //             body.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// //             if (formData.published_on) body.append("published_on", formData.published_on);
// //             if (formData.image_alt) body.append("image_alt", formData.image_alt);
// //             body.append("status", formData.status || "Draft");

// //             try {
// //                 const { data } = await api.post(`/cms-blog/auto-save`, body, {
// //                     headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${authToken}` },
// //                 });
// //                 if (session === autosaveSession.current) {
// //                     autosaveBaseline.current = signature;
// //                     setLastSavedTime(new Date());
// //                     if (!currentId && data?.id) {
// //                         selectedIdRef.current = data.id;
// //                         setSelectedId(data.id);
// //                     }
// //                 }
// //                 // keep the table (and a later "Edit") in step with what was just saved
// //                 if (data?.id) {
// //                     if (!currentId) fetchContentManagerPages();
// //                     else setPagesList((list) => list.map((item) => (item.id === data.id ? { ...item, ...data } : item)));
// //                 }
// //             } catch (error) {
// //                 console.error("Autosave failed", error);
// //                 toast.error(error.response?.data?.message ?? "Draft autosave failed.", { toastId: "blog-autosave" });
// //             } finally {
// //                 setIsAutosaving(false);
// //             }
// //         };

// //         autosaveQueue.current = (autosaveQueue.current || Promise.resolve()).then(save);
// //         return autosaveQueue.current;
// //     }, [authToken, formData, blogSettings, fetchContentManagerPages]);

// //     // Save 2 seconds after the last change, for new and existing blogs
// //     useEffect(() => {
// //         const signature = getAutosaveSignature(formData, blogSettings);
// //         if (skipNextAutosave.current) {
// //             skipNextAutosave.current = false;
// //             autosaveBaseline.current = signature; // a blog was just opened: nothing to save yet
// //             return;
// //         }

// //         const hasContent = [formData.title, formData.description, formData.writer_name, formData.category_id,
// //             formData.author_id, formData.tags, formData.image_alt, formData.published_on].some(Boolean);
// //         if (!hasContent || signature === autosaveBaseline.current) return;

// //         const timer = setTimeout(performAutosave, 2000);
// //         return () => clearTimeout(timer);
// //     }, [formData, blogSettings, performAutosave]);

// //     const handleInputChange = (e) => {
// //         const { name, value, files } = e.target;
// //         if (name === "image" && files.length > 0) {
// //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //         } else {
// //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// //         }
// //     };

// //     // --- NEW: Unified Final Form Submission ---
// //     const handleFormSubmit = async (e) => {
// //         e.preventDefault();

// //         isSubmittingRef.current = true;
// //         if (autosaveQueue.current) await autosaveQueue.current;
// //         const targetId = selectedIdRef.current;

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
// //         formDataToSend.append("writer_name", formData.writer_name);
// //         formDataToSend.append("category_id", formData.category_id || "");
// //         formDataToSend.append("author_id", formData.author_id || "");
// //         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
// //         formDataToSend.append("published_on", formData.published_on);
// //         formDataToSend.append("image_alt", formData.image_alt);
// //         formDataToSend.append("status", formData.status);

// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             if (!canPublish && formData.status === "Published") {
// //                 toast.info(getPublishWorkflowMessage("This blog"));
// //             }

// //             let response;
            
// //             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
// //             if (targetId) {
// //                 response = await api.patch(`/cms-blog/${targetId}`, formDataToSend, {
// //                     headers: {
// //                         "Content-Type": "multipart/form-data",
// //                         Authorization: `Bearer ${authToken}`,
// //                     },
// //                 });
// //             } else {
// //                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
// //                 response = await api.post("/cms-blog", formDataToSend, {
// //                     headers: {
// //                         "Content-Type": "multipart/form-data",
// //                         Authorization: `Bearer ${authToken}`,
// //                     },
// //                 });
// //             }

// //             if (response.status === 200 || response.status === 201) {
// //                 fetchContentManagerPages();
// //                 if (!canPublish && response.data?.status === "Pending Approval") {
// //                     toast.info("Blog saved/moved to Pending Approval for admin review.");
// //                 } else {
// //                     toast.success("Saved successfully.");
// //                 }
                
// //                 setFormData(initialFormData);
// //                 setBlogSettings(DEFAULT_BLOG_STATE);
// //                 setBlogTab("content");
// //                 setSelectedId(null);
                
// //                 // Safely close whichever modal was open
// //                 const addCloseBtn = document.getElementById('addNewpageModalClose');
// //                 if (addCloseBtn) addCloseBtn.click();
                
// //                 const editCloseBtn = document.getElementById('editNewpageModalClose');
// //                 if (editCloseBtn) editCloseBtn.click();
// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.response?.data?.message ?? "Error submitting form.");
// //             console.error("Error:", error);
// //         } finally {
// //             isSubmittingRef.current = false;
// //         }
// //     };

// //     const handleAddNewClick = () => {
// //         skipNextAutosave.current = false;
// //         autosaveBaseline.current = "";
// //         autosaveSession.current += 1;
// //         selectedIdRef.current = null;
// //         setSelectedId(null);
// //         setLastSavedTime(null);
// //         setFormData(initialFormData);
// //         setBlogSettings(DEFAULT_BLOG_STATE);
// //         setBlogTab("content");
// //     };

// //     const handleEditClick = (item) => {
// //         let nextStatus = item.status || "Draft";

// //         if (!canPublish && nextStatus === "Published") {
// //             nextStatus = "Pending Approval";
// //             toast.info("Editing a live blog will move it to Pending Approval.");
// //         }

// //         skipNextAutosave.current = true; 
// //         setLastSavedTime(null);
// //         setSelectedId(item.id);
// //         autosaveSession.current += 1;
// //         selectedIdRef.current = item.id;

// //         // the FAQ / sidebar settings live in a hidden comment at the end of the description
// //         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
// //         setBlogSettings(blogSettingsToState(savedBlogSettings));
// //         setBlogTab("content");
        
// //         setFormData({
// //             title: item.title,
// //             description: articleHtml,
// //             writer_name: item.writer_name,
// //             category_id: item.category_id ? String(item.category_id) : "",
// //             author_id: item.author_id ? String(item.author_id) : "",
// //             tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
// //             published_on: item.published_on,
// //             image: null,
// //             image_alt: item.image_alt || "",
// //             status: nextStatus,
// //         });
// //     };

// //     // --- History Features ---
// //     const handleViewHistory = async (id) => {
// //         // setSelectedId(id);
// //         setHistoryId(id);
// //         setVersionsList([]); // Clear previous
// //         try {
// //             const response = await api.get(`/cms-blog/${id}/versions`, {
// //                 headers: { Authorization: `Bearer ${authToken}` },
// //             });
// //             setVersionsList(response.data);
// //         } catch (error) {
// //             toast.error("Failed to fetch version history.");
// //         }
// //     };

// //     const handleRestore = async (versionId) => {
// //         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
// //             try {
// //                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
// //                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
// //                     headers: { Authorization: `Bearer ${authToken}` },
// //                 });
// //                 toast.success("Blog restored to previous version!");
// //                 fetchContentManagerPages();
// //                 document.getElementById('historyModalClose').click();
// //             } catch (error) {
// //                 toast.error("Failed to restore version.");
// //             }
// //         }
// //     };

// //     // const handleManageSeoContentClick = (id, item) => {
// //     //     // setSelectedId(id);
// //     //     setSeoId(id);
// //     //     setFormSeoContentData({
// //     //         slug: item?.slug ?? "",
// //     //         canonical_url: item?.canonical_url ?? "",
// //     //         meta_title: item?.meta_title ?? "",
// //     //         meta_description: item?.meta_description ?? "",
// //     //         meta_keywords: item?.meta_keywords ?? "",
// //     //         custom_code: item?.custom_code ?? "",
// //     //         meta_robots_index: item?.meta_robots_index ?? "index",
// //     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
// //     //         include_in_sitemap: item?.include_in_sitemap ?? true,
// //     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// //     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// //     //     });
// //     // };

// //         const normPath = (v) => {
// //         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// //         if (!p.startsWith("/")) p = "/" + p;
// //         if (p.length > 1) p = p.replace(/\/+$/, "");
// //         return p;
// //     };

// //     const handleManageSeoContentClick = async (id, item) => {
// //         setSeoId(id);
// //         setSeoRow(null);
// //         setSeoFormData(null);

// //         const slug = item?.slug ?? "";
// //         setSlugValue(slug);
// //         setOriginalSlug(slug);
// //         setLegacySeo({
// //             canonical_url: item?.canonical_url ?? "",
// //             meta_title: item?.meta_title ?? "",
// //             meta_description: item?.meta_description ?? "",
// //             meta_keywords: item?.meta_keywords ?? "",
// //             custom_code: item?.custom_code ?? "",
// //             meta_robots_index: item?.meta_robots_index ?? "index",
// //             meta_robots_follow: item?.meta_robots_follow ?? "follow",
// //             include_in_sitemap: item?.include_in_sitemap ?? true,
// //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// //         });

// //         // const path = slug ? `/${slug}` : "";
// //         // was: const path = slug ? `/${slug}` : "";
// // const path = slug ? `/blog/${slug}` : "";
// // const legacyPath = slug ? `/${slug}` : "";
// //         if (path) {
// //             try {
// //                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
// //                 // the row the website reads: newest active match, else newest match
// //                 const match = (Array.isArray(data) ? data : [])
// //                     // .filter((r) => normPath(r.page_name) === normPath(path))
// //                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// // .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
// //                     .sort((x, y) =>
// //                         (y.status === "active") - (x.status === "active") ||
// //                         new Date(y.updated_at) - new Date(x.updated_at) ||
// //                         y.id - x.id)[0];
// //                 if (match) {
// //                     setSeoRow(match);
// //                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// //                     if (!canPublish && match.status === "active") {
// //                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// //                     }
// //                     // setSeoFormData({ ...match, status: nextStatus });

// //                     // was: setSeoFormData({ ...match, status: nextStatus });
// // setSeoFormData({ ...match, page_name: path, status: nextStatus });
// //                     return;
// //                 }
// //             } catch (err) {
// //                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
// //                 return;
// //             }
// //         }

// //         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
// //         let schema = null;
// //         if (item?.custom_code) {
// //             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
// //             catch (e) { schema = null; }
// //         }
// //         setSeoFormData({
// //             page_name: path,
// //             meta_title: item?.meta_title ?? "",
// //             meta_description: item?.meta_description ?? "",
// //             keywords: item?.meta_keywords ?? "",
// //             canonical_url: item?.canonical_url ?? "",
// //             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
// //             include_in_sitemap: item?.include_in_sitemap ?? true,
// //             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// //             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
// //             custom_schema: schema,
// //             status: canPublish ? "active" : "inactive",
// //         });
// //     };

// //     const toggleBlogSelection = (id) => setSelectedBlogIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
// //     const toggleAllVisibleBlogs = (checked) => {
// //         const visibleIds = filteredBlogsList.map((item) => item.id);
// //         setSelectedBlogIds((current) => checked ? Array.from(new Set([...current, ...visibleIds])) : current.filter((id) => !visibleIds.includes(id)));
// //     };
// //     const runBlogBulkAction = async (action, extra = {}) => {
// //         if (!selectedBlogIds.length || blogBulkBusy) return;
// //         if (action === "category" && !bulkCategoryId) { toast.error("Select a category first."); return; }
// //         const prompt = action === "seo"
// //             ? `Apply the entered SEO fields to ${selectedBlogIds.length} selected blog(s)? Only filled fields will change.`
// //             : `Apply ${action === "trash" ? "Move to Trash" : action === "category" ? "category change" : action} to ${selectedBlogIds.length} selected blog(s)?`;
// //         if (!window.confirm(prompt)) return;
// //         setBlogBulkBusy(true);
// //         try {
// //             const token = authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
// //             const payload = { ids: selectedBlogIds, action, ...(action === "seo" ? { seo: extra } : {}), ...(action === "category" ? { category_id: bulkCategoryId } : {}) };
// //             const response = await api.patch("/cms-blog/bulk", payload, { headers: { Authorization: `Bearer ${token}` } });
// //             toast.success(response.data?.message || "Bulk action completed.");
// //             setSelectedBlogIds([]);
// //             if (action === "category") setBulkCategoryId("");
// //             setShowBlogBulkSeo(false);
// //             await fetchContentManagerPages();
// //         } catch (error) {
// //             const message = error?.response?.data?.message;
// //             toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
// //         } finally {
// //             setBlogBulkBusy(false);
// //         }
// //     };

// //     const deleteHandler = async (id) => {
// //         if (!canDelete) {
// //             toast.error(getDeletePermissionMessage("this blog"));
// //             return;
// //         }

// //         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
// //             try {
// //                 const response = await api.delete(`/cms-blog/${id}`, {
// //                     headers: { Authorization: `Bearer ${authToken}` },
// //                 });

// //                 if (response.status === 200) {
// //                     fetchContentManagerPages();
// //                     toast.success("Blog moved to Trash.");
// //                 } else {
// //                     toast.error("Failed to delete blog. Please try again.");
// //                 }
// //             } catch (error) {
// //                 toast.error("Failed to delete blog. Please try again.");
// //                 console.error("Error:", error);
// //             }
// //         }
// //     };

// //     const setDescriptionData = (data) => {
// //         setFormData((prevData) => ({ ...prevData, description: data }));
// //     };

// //     const quickApproveHandler = async (id) => {
// //         try {
// //             const response = await api.patch(
// //                 `/cms-blog/${id}`,
// //                 { status: "Published" },
// //                 {
// //                     headers: { Authorization: `Bearer ${authToken}` },
// //                 },
// //             );

// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Blog approved and published.");
// //             }
// //         } catch (error) {
// //             toast.error("Failed to approve blog.");
// //         }
// //     };

// //     // const handleSeoContentInputChange = (e) => {
// //     //     const { name, value, type, checked } = e.target;
// //     //     setFormSeoContentData((prevData) => ({
// //     //         ...prevData,
// //     //         [name]: type === "checkbox" ? checked : value
// //     //     }));
// //     // };

// //     // const handleSeoContentSubmit = async (e) => {
// //     //     e.preventDefault();

// //     //     const formDataToSend = {
// //     //         slug: formSeoContentData.slug,
// //     //         canonical_url: formSeoContentData.canonical_url,
// //     //         meta_title: formSeoContentData.meta_title,
// //     //         meta_description: formSeoContentData.meta_description,
// //     //         meta_keywords: formSeoContentData.meta_keywords,
// //     //         custom_code: formSeoContentData.custom_code,
// //     //         meta_robots_index: formSeoContentData.meta_robots_index,
// //     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
// //     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
// //     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
// //     //         sitemap_priority: formSeoContentData.sitemap_priority,
// //     //     };

// //     //     try {
// //     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
// //     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
// //     //             headers: { Authorization: `Bearer ${authToken}` },
// //     //         });

// //     //         if (response.status === 200) {
// //     //             fetchContentManagerPages();
// //     //             if (!canPublish && response.data?.status === "Pending Approval") {
// //     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
// //     //             } else {
// //     //                 toast.success("SEO Content saved successfully.");
// //     //             }
// //     //             document.getElementById('seoContentModalClose').click();
// //     //         } else {
// //     //             toast.error("Error submitting form. Please try again.");
// //     //         }
// //     //     } catch (error) {
// //     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
// //     //         console.error("Error:", error);
// //     //     }
// //     // }

// //         const handleSeoSubmit = async (formattedData) => {
// //         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// //         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// // const slug = cleanBlogSlug(slugValue);
// //         if (!slug) { toast.error("URL slug is required."); return; }
// //         if (slug !== originalSlug) {
// //             const verdict = await checkSlugNow({
// //                 type: "blog",
// //                 slug,
// //                 excludeId: seoId,
// //                 headers: { Authorization: `Bearer ${authToken}` },
// //             });
// //             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
// //         }
// //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// //         try {
// //             const headers = { Authorization: `Bearer ${authToken}` };

// //             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
// //             if (slug !== originalSlug) {
// //                 const res = await api.patch(
// //                     `/cms-blog/seo-content/${seoId}`,
// //                     {
// //                         ...legacySeo,
// //                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
// //                         // was: ... || `https://hcinterior.in/${slug}`,
// // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
// //                         meta_title: legacySeo.meta_title || formattedData.meta_title,
// //                         meta_description: legacySeo.meta_description || formattedData.meta_description,
// //                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
// //                         slug,
// //                     },
// //                     { headers }
// //                 );
// //                 setOriginalSlug(slug);
// //                 if (!canPublish && res.data?.status === "Pending Approval") {
// //                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
// //                 }
// //             }

// //             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
// //             // const payload = { ...formattedData, page_name: `/${slug}` };

// //             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// // const payload = { ...formattedData, page_name: `/blog/${slug}` };
// //             if (!canPublish && payload.status === "active") {
// //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// //             }
// //             if (seoRow) {
// //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// //             } else {
// //                 const created = await api.post("/seo-tag", payload, { headers });
// //                 setSeoRow(created.data);
// //             }

// //             fetchContentManagerPages();
// //             toast.success("SEO Content saved successfully.");
// //             document.getElementById("seoContentModalClose").click();
// //         } catch (error) {
// //             const msg = error.response?.data?.message;
// //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const renderBlogTabNav = () => (
// //         <ul className="nav nav-tabs" role="tablist">
// //             <li className="nav-item">
// //                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
// //             </li>
// //             <li className="nav-item">
// //                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
// //             </li>
// //         </ul>
// //     );

// //     return (
// //         <AuthMainLayout>
// //             <BulkSeoModal open={showBlogBulkSeo} selectedCount={selectedBlogIds.length} busy={blogBulkBusy} onClose={() => setShowBlogBulkSeo(false)} onSubmit={(seo) => runBlogBulkAction("seo", seo)} />
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">CMS - Blog</h1>
// //                 {(!canPublish || !canDelete) && (
// //                     <div className="alert alert-info">
// //                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
// //                     </div>
// //                 )}
// //                 <div className="d-flex justify-content-end mb-3">
// //                     <button
// //                         onClick={handleAddNewClick}
// //                         type="button"
// //                         className="btn btn-primary"
// //                         data-bs-toggle="modal"
// //                         data-bs-target="#addNewpageModal"
// //                     >
// //                         Add New
// //                     </button>
// //                 </div>
// //                 <div className="d-flex justify-content-end mb-3">
// //                     <button
// //                         type="button"
// //                         className="btn btn-outline-primary"
// //                         aria-expanded={showTaxonomyManager}
// //                         onClick={() => setShowTaxonomyManager((current) => !current)}
// //                     >
// //                         {showTaxonomyManager ? "Hide Categories, Tags & Authors" : "Manage Categories, Tags & Authors"}
// //                     </button>
// //                 </div>
// //                 {showTaxonomyManager && (
// //                     <div className="card border-0 shadow-sm mb-4">
// //                         <div className="card-body">
// //                             <BlogTaxonomyManager />
// //                         </div>
// //                     </div>
// //                 )}
// //                 <div className="card border-0 bg-light mb-4">
// //                     <div className="card-body">
// //                         <div className="row g-3 align-items-end">
// //                             <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
// //                             {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
// //                             {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// //                             {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
// //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
// //                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
// //                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
// //                             <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
// //                         </div>
// //                     </div>
// //                 </div>
// //                 <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 border rounded bg-white">
// //                     <label className="form-check mb-0 me-2">
// //                         <input type="checkbox" className="form-check-input" checked={allVisibleBlogsSelected} onChange={(event) => toggleAllVisibleBlogs(event.target.checked)} disabled={!filteredBlogsList.length || blogBulkBusy} />
// //                         <span className="form-check-label">Select visible blogs</span>
// //                     </label>
// //                     <span className="small text-muted me-auto">{selectedBlogIds.length} selected</span>
// //                     {canPublish && <>
// //                         <button type="button" className="btn btn-sm btn-success" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("publish")}>Publish</button>
// //                         <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("unpublish")}>Unpublish</button>
// //                     </>}
// //                     {blogCategories.length > 0 && !isSeo && <>
// //                         <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 170 }} value={bulkCategoryId} onChange={(event) => setBulkCategoryId(event.target.value)} aria-label="Bulk blog category">
// //                             <option value="">Choose category</option>
// //                             {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// //                         </select>
// //                         <button type="button" className="btn btn-sm btn-outline-primary" disabled={!selectedBlogIds.length || !bulkCategoryId || blogBulkBusy} onClick={() => runBlogBulkAction("category")}>Change Category</button>
// //                     </>}
// //                     <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => setShowBlogBulkSeo(true)}>Edit SEO</button>
// //                     {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("trash")}>Move to Trash</button>}
// //                     {selectedBlogIds.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={blogBulkBusy} onClick={() => setSelectedBlogIds([])}>Clear selection</button>}
// //                 </div>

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
// //                                     <th><span className="visually-hidden">Select</span></th>
// //                                     <th>SN</th>
// //                                     <th>Title</th>
// //                                     <th>Writer Name</th>
// //                                     <th>Category</th>
// //                                     <th>Published On</th>
// //                                     <th>Status</th>
// //                                     <th>Image</th>
// //                                     <th>SEO Content</th>
// //                                     <th>Action</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {filteredBlogsList && filteredBlogsList.map((item, index) => (
// //                                     <tr key={item.id}>
// //                                         <td><input type="checkbox" className="form-check-input" aria-label={`Select blog ${item.title || item.id}`} checked={selectedBlogIds.includes(item.id)} onChange={() => toggleBlogSelection(item.id)} disabled={blogBulkBusy} /></td>
// //                                         <td>{index + 1}</td>
// //                                         <td>{item.title}</td>
// //                                         <td>{item.writer_name}</td>
// //                                         <td>{item.category?.name || item.category_name || "—"}</td>
// //                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
// //                                         <td>
// //                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
// //                                                 {item.status || "Draft"}
// //                                             </span>
// //                                         </td>
// //                                         <td>
// //                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
// //                                         </td>
// //                                         <td width={150}>
// //                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
// //                                         </td>
// //                                         <td>
// //                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// //                                                 Edit
// //                                             </button>
// //                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
// //                                                 History
// //                                             </button>
// //                                             {canPublish && item.status === "Pending Approval" && (
// //                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
// //                                                     Approve
// //                                                 </button>
// //                                             )}
// //                                             <PinterestPinButton
// //                                                 authToken={authToken}
// //                                                 imageUrl={item.image}
// //                                                 title={item.title || "High Creation Interior Blog"}
// //                                                 description={item.image_alt || item.title || ""}
// //                                                 altText={item.image_alt || item.title || ""}
// //                                                 link={item.seo_content?.slug
// //                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
// //                                                     : ""}
// //                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
// //                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
// //                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
// //                                                 label="Pin to Pinterest"
// //                                             />
// //                                             {item.status === "Published" && item.seo_content?.slug && (
// //                                                 <a
// //                                                     className="ms-2 btn btn-outline-success mb-2"
// //                                                     href={`/blog/${item.seo_content.slug}`}
// //                                                     target="_blank"
// //                                                     rel="noopener noreferrer"
// //                                                 >
// //                                                     Live Link
// //                                                 </a>
// //                                             )}
// //                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
// //                                         </td>
// //                                     </tr>
// //                                 ))}
// //                                 {filteredBlogsList.length === 0 && <tr><td colSpan="10" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>

// //             {/* Version History Modal */}
// //             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
// //                 <div className="modal-dialog modal-lg">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
// //                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <div className="modal-body">
// //                             {versionsList.length === 0 ? (
// //                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
// //                             ) : (
// //                                 <table className="table table-hover">
// //                                     <thead>
// //                                         <tr>
// //                                             <th>Saved At</th>
// //                                             <th>Title Record</th>
// //                                             <th>Action</th>
// //                                         </tr>
// //                                     </thead>
// //                                     <tbody>
// //                                         {versionsList.map((version) => (
// //                                             <tr key={version.id}>
// //                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
// //                                                 <td>{version.title}</td>
// //                                                 <td>
// //                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
// //                                                         Restore this version
// //                                                     </button>
// //                                                 </td>
// //                                             </tr>
// //                                         ))}
// //                                     </tbody>
// //                                 </table>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Add New Modal */}
// //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// //                 {/* <div className="modal-dialog modal-xl"> */}
// //                 <div className="modal-dialog modal-fullscreen">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
// //                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         {/* 🌟 Unified submission handler */}
// //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// //                             <div className="modal-body row">
// //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// //                                 <div className="row">
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Writer Name</label>
// //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// //                                 </div>                                <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Blog Category</label>
// //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// //                                         <option value="">Uncategorized</option>
// //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Author Profile</label>
// //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// //                                         <option value="">Use Writer Name only</option>
// //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Tags (comma separated)</label>
// //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// //                                         {blogTags.map((tag) => {
// //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// //                                                     onChange={(event) => setFormData((current) => {
// //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// //                                                         const nextTags = event.target.checked
// //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// //                                                         return { ...current, tags: nextTags.join(", ") };
// //                                                     })} />
// //                                                 {tag.name}
// //                                             </label>;
// //                                         })}
// //                                     </div>}
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Published On</label>
// //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Featured Image</label>
// //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Featured Image Alt Text</label>
// //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Workflow Status</label>
// //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// //                                         <option value="Draft">Draft</option>
// //                                         <option value="Pending Approval">Pending Approval</option>
// //                                         {canPublish && <option value="Published">Published</option>}
// //                                     </select>
// //                                 </div>
// //                                 </div>
// //                                 </div>
// //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// //                                 </div>
// //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Edit Modal */}
// //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
// //                 {/* <div className="modal-dialog modal-xl"> */}
// //                 <div className="modal-dialog modal-fullscreen">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// //                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         {/* 🌟 Unified submission handler */}
// //                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
// //                             <div className="modal-body row">
// //                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
// //                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
// //                                 <div className="row">
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Title</label>
// //                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Description</label>
// //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Writer Name</label>
// //                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
// //                                 </div>                                <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Blog Category</label>
// //                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
// //                                         <option value="">Uncategorized</option>
// //                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Author Profile</label>
// //                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
// //                                         <option value="">Use Writer Name only</option>
// //                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Tags (comma separated)</label>
// //                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
// //                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
// //                                         {blogTags.map((tag) => {
// //                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// //                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
// //                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
// //                                                     onChange={(event) => setFormData((current) => {
// //                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
// //                                                         const nextTags = event.target.checked
// //                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
// //                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
// //                                                         return { ...current, tags: nextTags.join(", ") };
// //                                                     })} />
// //                                                 {tag.name}
// //                                             </label>;
// //                                         })}
// //                                     </div>}
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Published On</label>
// //                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Featured Image</label>
// //                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
// //                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
// //                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
// //                                         <div className="mt-2">
// //                                             <small className="text-muted d-block">Current featured image:</small>
// //                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
// //                                         </div>
// //                                     ) : null}
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Featured Image Alt Text</label>
// //                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Workflow Status</label>
// //                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
// //                                         <option value="Draft">Draft</option>
// //                                         <option value="Pending Approval">Pending Approval</option>
// //                                         {canPublish && <option value="Published">Published</option>}
// //                                     </select>
// //                                 </div>
// //                                 </div>
// //                                 </div>
// //                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
// //                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
// //                                 </div>
// //                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
// //                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* SEO Modal */}
// //             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-lg">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
// //                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         {/* <form onSubmit={handleSeoContentSubmit}>
// //                             <div className="modal-body row">
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Slug</label>
// //                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Canonical URL</label>
// //                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Meta Title</label>
// //                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Meta Description</label>
// //                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Search Engine Indexing</label>
// //                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
// //                                         <option value="index">Index</option>
// //                                         <option value="noindex">No Index</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Link Following</label>
// //                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
// //                                         <option value="follow">Follow</option>
// //                                         <option value="nofollow">No Follow</option>
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <div className="form-check form-switch bg-light rounded border p-3">
// //                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
// //                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
// //                                     </div>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Sitemap Change Frequency</label>
// //                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
// //                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
// //                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
// //                                         ))}
// //                                     </select>
// //                                 </div>
// //                                 <div className="mb-3 col-md-6">
// //                                     <label className="form-label">Sitemap Priority</label>
// //                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Meta Keywords</label>
// //                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Custom Code</label>
// //                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
// //                                 </div>
// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">Save</button>
// //                                 </div>
// //                             </div>
// //                         </form> */}

// //                         <div className="modal-body">
// //     <div className="mb-4">
// //         <label className="form-label fw-bold">Slug *</label>
// //         <div className="input-group">
// //             {/* <span className="input-group-text">/</span>
// //             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

// //             <span className="input-group-text">/blog/</span>
// // <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
// //         </div>
// //         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

// //         <SlugAvailabilityHint state={slugCheck} />
// //         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
// //     </div>
// //     {seoFormData ? (
// //         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// //     ) : (
// //         <div className="text-center py-4">Loading...</div>
// //     )}
// // </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsBlog;



// "use client";
// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import BulkSeoModal from "@/app/components/BulkSeoModal";
// import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
// import { toast } from "react-toastify";
// import { format } from "date-fns";
// import dynamic from "next/dynamic";
// // import {
// //     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
// //     DEFAULT_SITEMAP_PRIORITY,
// //     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// // } from "@/utils/seoHelpers";

// import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
// import PinterestPinButton from "@/app/components/PinterestPinButton";
// import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
// import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
// import BlogBannerFields from "@/app/components/BlogBannerFields";
// import BlogTaxonomyManager from "./BlogTaxonomyManager";
// import {
//     DEFAULT_BLOG_STATE,
//     blogSettingsToState,
//     joinBlogSettings,
//     splitBlogSettings,
// } from "@/utils/blogSettings";
// import {
//     getCmsAccess,
//     getDeletePermissionMessage,
//     getPublishWorkflowMessage,
// } from "@/utils/cmsAccess";

// // slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
// const cleanBlogSlug = (v = "") =>
//   String(v)
//     .trim()
//     .replace(/^https?:\/\/[^/]+/i, "")
//     .replace(/^\/+/, "")
//     .replace(/^blog\/+/i, "")
//     .replace(/\/+$/, "");

// const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

// const initialFormData = {
//     title: "",
//     description: "",
//     writer_name: "",
//     category_id: "",
//     author_id: "",
//     tags: "",
//     published_on: "",
//     image: null,
//     image_alt: "",
//     status: "Draft",
// };

// // Everything autosave watches, as one string, so "did anything really change?" is easy to answer
// const getAutosaveSignature = (data, settings) => JSON.stringify([
//     data.title, data.description, data.writer_name, data.category_id, data.author_id,
//     data.tags, data.status, data.image_alt, data.published_on, settings,
// ]);

// const CmsBlog = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish, canDelete, isSeo } = getCmsAccess(user);
//     const [pagesList, setPagesList] = useState([]);
//     const [selectedBlogIds, setSelectedBlogIds] = useState([]);
//     const [blogBulkBusy, setBlogBulkBusy] = useState(false);
//     const [showBlogBulkSeo, setShowBlogBulkSeo] = useState(false);
//     const [bulkCategoryId, setBulkCategoryId] = useState("");
//     const [showTaxonomyManager, setShowTaxonomyManager] = useState(false);
//     const [blogCategories, setBlogCategories] = useState([]);
//     const [blogAuthors, setBlogAuthors] = useState([]);
//     const [blogTags, setBlogTags] = useState([]);
//     // Blog list search/filters are local to this page and independent from the CMS global search.
//     const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
//     const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
//     const blogTypeFields = ["post_type", "blog_type", "type"];
//     const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
//     const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
//     const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
//     const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
//     const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
//     const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
//     const filteredBlogsList = pagesList.filter((item) => {
//         const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
//         return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
//             matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
//             matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
//             matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
//     });
//     const allVisibleBlogsSelected = filteredBlogsList.length > 0 && filteredBlogsList.every((item) => selectedBlogIds.includes(item.id));
//     const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
//     const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
//     const [loading, setLoading] = useState(false);
//     const [formData, setFormData] = useState(initialFormData);
//     // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
//     // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
//     const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
//     const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
//     // const [formSeoContentData, setFormSeoContentData] = useState({
//     //     slug: "",
//     //     canonical_url: "",
//     //     meta_title: "",
//     //     meta_description: "",
//     //     meta_keywords: "",
//     //     custom_code: "",
//     //     meta_robots_index: "index",
//     //     meta_robots_follow: "follow",
//     //     include_in_sitemap: true,
//     //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
//     //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
//     // });

//         const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
//     const [originalSlug, setOriginalSlug] = useState("");
//     const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
//     const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
//     const [seoFormData, setSeoFormData] = useState(null);
    
//     const [selectedId, setSelectedId] = useState(null);
//     const [historyId, setHistoryId] = useState(null);
//     const [seoId, setSeoId] = useState(null);
//     const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

//     // --- Versioning & Autosave States ---
//     const [versionsList, setVersionsList] = useState([]);
//     const [isAutosaving, setIsAutosaving] = useState(false);
//     const [lastSavedTime, setLastSavedTime] = useState(null);
//     const skipNextAutosave = useRef(false);
//     const autosaveBaseline = useRef("");      // what is already on the server
//     const autosaveQueue = useRef(null);       // saves run one after another (no duplicate drafts)
//     const autosaveSession = useRef(0);        // changes when another blog is opened
//     const selectedIdRef = useRef(null);
//     const isSubmittingRef = useRef(false);
//     useEffect(() => { selectedIdRef.current = selectedId; }, [selectedId]);

//     const fetchContentManagerPages = useCallback(async () => {
//         try {
//             const response = await api.get("/cms-blog/all", {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             setPagesList(response.data || []);
//             setSelectedBlogIds((current) => current.filter((id) => (response.data || []).some((item) => item.id === id)));
//             setLoading(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message ?? "Error fetching data.");
//             setLoading(false);
//         }
//     }, [authToken]);

//     useEffect(() => {
//         fetchContentManagerPages();
//     }, [fetchContentManagerPages]);

//     useEffect(() => {
//         let mounted = true;
//         Promise.all([
//             api.get("/blog-taxonomy/categories"),
//             api.get("/blog-taxonomy/authors"),
//             api.get("/blog-taxonomy/tags"),
//         ]).then(([categories, authors, tags]) => {
//             if (!mounted) return;
//             setBlogCategories(Array.isArray(categories.data) ? categories.data : []);
//             setBlogAuthors(Array.isArray(authors.data) ? authors.data : []);
//             setBlogTags(Array.isArray(tags.data) ? tags.data : []);
//         }).catch(() => {});
//         return () => { mounted = false; };
//     }, []);

//     const performAutosave = useCallback(() => {
//         const session = autosaveSession.current;
//         const signature = getAutosaveSignature(formData, blogSettings);

//         const save = async () => {
//             if (isSubmittingRef.current || session !== autosaveSession.current) return;
//             setIsAutosaving(true);
//             const currentId = selectedIdRef.current;
//             const body = new FormData();
//             if (currentId) body.append("id", currentId);
//             body.append("title", formData.title || "");
//             body.append("description", joinBlogSettings(formData.description, blogSettings));
//             body.append("writer_name", formData.writer_name || "");
//             body.append("category_id", formData.category_id || "");
//             body.append("author_id", formData.author_id || "");
//             body.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
//             if (formData.published_on) body.append("published_on", formData.published_on);
//             if (formData.image_alt) body.append("image_alt", formData.image_alt);
//             body.append("status", formData.status || "Draft");

//             try {
//                 const { data } = await api.post(`/cms-blog/auto-save`, body, {
//                     headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${authToken}` },
//                 });
//                 if (session === autosaveSession.current) {
//                     autosaveBaseline.current = signature;
//                     setLastSavedTime(new Date());
//                     if (!currentId && data?.id) {
//                         selectedIdRef.current = data.id;
//                         setSelectedId(data.id);
//                     }
//                 }
//                 // keep the table (and a later "Edit") in step with what was just saved
//                 if (data?.id) {
//                     if (!currentId) fetchContentManagerPages();
//                     else setPagesList((list) => list.map((item) => (item.id === data.id ? { ...item, ...data } : item)));
//                 }
//             } catch (error) {
//                 console.error("Autosave failed", error);
//                 toast.error(error.response?.data?.message ?? "Draft autosave failed.", { toastId: "blog-autosave" });
//             } finally {
//                 setIsAutosaving(false);
//             }
//         };

//         autosaveQueue.current = (autosaveQueue.current || Promise.resolve()).then(save);
//         return autosaveQueue.current;
//     }, [authToken, formData, blogSettings, fetchContentManagerPages]);

//     // Save 2 seconds after the last change, for new and existing blogs
//     useEffect(() => {
//         const signature = getAutosaveSignature(formData, blogSettings);
//         if (skipNextAutosave.current) {
//             skipNextAutosave.current = false;
//             autosaveBaseline.current = signature; // a blog was just opened: nothing to save yet
//             return;
//         }

//         const hasContent = [formData.title, formData.description, formData.writer_name, formData.category_id,
//             formData.author_id, formData.tags, formData.image_alt, formData.published_on,
//             blogSettings.bannerDesktop, blogSettings.bannerMobile].some(Boolean);
//         if (!hasContent || signature === autosaveBaseline.current) return;

//         const timer = setTimeout(performAutosave, 2000);
//         return () => clearTimeout(timer);
//     }, [formData, blogSettings, performAutosave]);

//     const handleInputChange = (e) => {
//         const { name, value, files } = e.target;
//         if (name === "image" && files.length > 0) {
//             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
//         } else {
//             setFormData((prevData) => ({ ...prevData, [name]: value }));
//         }
//     };

//     // --- NEW: Unified Final Form Submission ---
//     const handleFormSubmit = async (e) => {
//         e.preventDefault();

//         // cms_blog.description is a MySQL TEXT column: anything above 65,535 bytes cannot be stored
//         const descriptionBytes = new TextEncoder().encode(joinBlogSettings(formData.description, blogSettings)).length;
//         if (descriptionBytes > 65535) {
//             toast.error(`Article text and FAQs are too large to save (${Math.ceil(descriptionBytes / 1024)} KB, limit 64 KB). Please shorten them.`);
//             return;
//         }

//                 if ((blogSettings.bannerDesktop || blogSettings.bannerMobile) && !blogSettings.bannerAlt?.trim()) {
//             toast.error("Please add alt text for the banner.");
//             return;
//         }

//         isSubmittingRef.current = true;
//         if (autosaveQueue.current) await autosaveQueue.current;
//         const targetId = selectedIdRef.current;

//         const formDataToSend = new FormData();
//         formDataToSend.append("title", formData.title);
//         formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
//         formDataToSend.append("writer_name", formData.writer_name);
//         formDataToSend.append("category_id", formData.category_id || "");
//         formDataToSend.append("author_id", formData.author_id || "");
//         formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
//         formDataToSend.append("published_on", formData.published_on);
//         formDataToSend.append("image_alt", formData.image_alt);
//         formDataToSend.append("status", formData.status);

//         if (formData.image) {
//             formDataToSend.append("image", formData.image);
//         }

//         try {
//             if (!canPublish && formData.status === "Published") {
//                 toast.info(getPublishWorkflowMessage("This blog"));
//             }

//             let response;
            
//             // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
//             if (targetId) {
//                 response = await api.patch(`/cms-blog/${targetId}`, formDataToSend, {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                         Authorization: `Bearer ${authToken}`,
//                     },
//                 });
//             } else {
//                 // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
//                 response = await api.post("/cms-blog", formDataToSend, {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                         Authorization: `Bearer ${authToken}`,
//                     },
//                 });
//             }

//             if (response.status === 200 || response.status === 201) {
//                 fetchContentManagerPages();
//                 if (!canPublish && response.data?.status === "Pending Approval") {
//                     toast.info("Blog saved/moved to Pending Approval for admin review.");
//                 } else {
//                     toast.success("Saved successfully.");
//                 }
                
//                 setFormData(initialFormData);
//                 setBlogSettings(DEFAULT_BLOG_STATE);
//                 setBlogTab("content");
//                 setSelectedId(null);
                
//                 // Safely close whichever modal was open
//                 const addCloseBtn = document.getElementById('addNewpageModalClose');
//                 if (addCloseBtn) addCloseBtn.click();
                
//                 const editCloseBtn = document.getElementById('editNewpageModalClose');
//                 if (editCloseBtn) editCloseBtn.click();
//             } else {
//                 toast.error("Error submitting form. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.response?.data?.message ?? "Error submitting form.");
//             console.error("Error:", error);
//         } finally {
//             isSubmittingRef.current = false;
//         }
//     };

//     const handleAddNewClick = () => {
//         skipNextAutosave.current = false;
//         autosaveBaseline.current = "";
//         autosaveSession.current += 1;
//         selectedIdRef.current = null;
//         setSelectedId(null);
//         setLastSavedTime(null);
//         setFormData(initialFormData);
//         setBlogSettings(DEFAULT_BLOG_STATE);
//         setBlogTab("content");
//     };

//     const handleEditClick = (item) => {
//         let nextStatus = item.status || "Draft";

//         if (!canPublish && nextStatus === "Published") {
//             nextStatus = "Pending Approval";
//             toast.info("Editing a live blog will move it to Pending Approval.");
//         }

//         skipNextAutosave.current = true; 
//         setLastSavedTime(null);
//         setSelectedId(item.id);
//         autosaveSession.current += 1;
//         selectedIdRef.current = item.id;

//         // the FAQ / sidebar settings live in a hidden comment at the end of the description
//         const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
//         setBlogSettings(blogSettingsToState(savedBlogSettings));
//         setBlogTab("content");
        
//         setFormData({
//             title: item.title,
//             description: articleHtml,
//             writer_name: item.writer_name,
//             category_id: item.category_id ? String(item.category_id) : "",
//             author_id: item.author_id ? String(item.author_id) : "",
//             tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
//             published_on: item.published_on,
//             image: null,
//             image_alt: item.image_alt || "",
//             status: nextStatus,
//         });
//     };

//     // --- History Features ---
//     const handleViewHistory = async (id) => {
//         // setSelectedId(id);
//         setHistoryId(id);
//         setVersionsList([]); // Clear previous
//         try {
//             const response = await api.get(`/cms-blog/${id}/versions`, {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             setVersionsList(response.data);
//         } catch (error) {
//             toast.error("Failed to fetch version history.");
//         }
//     };

//     const handleRestore = async (versionId) => {
//         if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
//             try {
//                 // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
//                 await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
//                     headers: { Authorization: `Bearer ${authToken}` },
//                 });
//                 toast.success("Blog restored to previous version!");
//                 fetchContentManagerPages();
//                 document.getElementById('historyModalClose').click();
//             } catch (error) {
//                 toast.error("Failed to restore version.");
//             }
//         }
//     };

//     // const handleManageSeoContentClick = (id, item) => {
//     //     // setSelectedId(id);
//     //     setSeoId(id);
//     //     setFormSeoContentData({
//     //         slug: item?.slug ?? "",
//     //         canonical_url: item?.canonical_url ?? "",
//     //         meta_title: item?.meta_title ?? "",
//     //         meta_description: item?.meta_description ?? "",
//     //         meta_keywords: item?.meta_keywords ?? "",
//     //         custom_code: item?.custom_code ?? "",
//     //         meta_robots_index: item?.meta_robots_index ?? "index",
//     //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
//     //         include_in_sitemap: item?.include_in_sitemap ?? true,
//     //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
//     //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
//     //     });
//     // };

//         const normPath = (v) => {
//         let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
//         if (!p.startsWith("/")) p = "/" + p;
//         if (p.length > 1) p = p.replace(/\/+$/, "");
//         return p;
//     };

//     const handleManageSeoContentClick = async (id, item) => {
//         setSeoId(id);
//         setSeoRow(null);
//         setSeoFormData(null);

//         const slug = item?.slug ?? "";
//         setSlugValue(slug);
//         setOriginalSlug(slug);
//         setLegacySeo({
//             canonical_url: item?.canonical_url ?? "",
//             meta_title: item?.meta_title ?? "",
//             meta_description: item?.meta_description ?? "",
//             meta_keywords: item?.meta_keywords ?? "",
//             custom_code: item?.custom_code ?? "",
//             meta_robots_index: item?.meta_robots_index ?? "index",
//             meta_robots_follow: item?.meta_robots_follow ?? "follow",
//             include_in_sitemap: item?.include_in_sitemap ?? true,
//             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
//             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
//         });

//         // const path = slug ? `/${slug}` : "";
//         // was: const path = slug ? `/${slug}` : "";
// const path = slug ? `/blog/${slug}` : "";
// const legacyPath = slug ? `/${slug}` : "";
//         if (path) {
//             try {
//                 const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
//                 // the row the website reads: newest active match, else newest match
//                 const match = (Array.isArray(data) ? data : [])
//                     // .filter((r) => normPath(r.page_name) === normPath(path))
//                     // was: .filter((r) => normPath(r.page_name) === normPath(path))
// .filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
//                     .sort((x, y) =>
//                         (y.status === "active") - (x.status === "active") ||
//                         new Date(y.updated_at) - new Date(x.updated_at) ||
//                         y.id - x.id)[0];
//                 if (match) {
//                     setSeoRow(match);
//                     const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
//                     if (!canPublish && match.status === "active") {
//                         toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
//                     }
//                     // setSeoFormData({ ...match, status: nextStatus });

//                     // was: setSeoFormData({ ...match, status: nextStatus });
// setSeoFormData({ ...match, page_name: path, status: nextStatus });
//                     return;
//                 }
//             } catch (err) {
//                 toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
//                 return;
//             }
//         }

//         // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
//         let schema = null;
//         if (item?.custom_code) {
//             try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
//             catch (e) { schema = null; }
//         }
//         setSeoFormData({
//             page_name: path,
//             meta_title: item?.meta_title ?? "",
//             meta_description: item?.meta_description ?? "",
//             keywords: item?.meta_keywords ?? "",
//             canonical_url: item?.canonical_url ?? "",
//             meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
//             include_in_sitemap: item?.include_in_sitemap ?? true,
//             sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
//             sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
//             custom_schema: schema,
//             status: canPublish ? "active" : "inactive",
//         });
//     };

//     const toggleBlogSelection = (id) => setSelectedBlogIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
//     const toggleAllVisibleBlogs = (checked) => {
//         const visibleIds = filteredBlogsList.map((item) => item.id);
//         setSelectedBlogIds((current) => checked ? Array.from(new Set([...current, ...visibleIds])) : current.filter((id) => !visibleIds.includes(id)));
//     };
//     const runBlogBulkAction = async (action, extra = {}) => {
//         if (!selectedBlogIds.length || blogBulkBusy) return;
//         if (action === "category" && !bulkCategoryId) { toast.error("Select a category first."); return; }
//         const prompt = action === "seo"
//             ? `Apply the entered SEO fields to ${selectedBlogIds.length} selected blog(s)? Only filled fields will change.`
//             : `Apply ${action === "trash" ? "Move to Trash" : action === "category" ? "category change" : action} to ${selectedBlogIds.length} selected blog(s)?`;
//         if (!window.confirm(prompt)) return;
//         setBlogBulkBusy(true);
//         try {
//             const token = authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//             const payload = { ids: selectedBlogIds, action, ...(action === "seo" ? { seo: extra } : {}), ...(action === "category" ? { category_id: bulkCategoryId } : {}) };
//             const response = await api.patch("/cms-blog/bulk", payload, { headers: { Authorization: `Bearer ${token}` } });
//             toast.success(response.data?.message || "Bulk action completed.");
//             setSelectedBlogIds([]);
//             if (action === "category") setBulkCategoryId("");
//             setShowBlogBulkSeo(false);
//             await fetchContentManagerPages();
//         } catch (error) {
//             const message = error?.response?.data?.message;
//             toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
//         } finally {
//             setBlogBulkBusy(false);
//         }
//     };

//     const deleteHandler = async (id) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this blog"));
//             return;
//         }

//         if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
//             try {
//                 const response = await api.delete(`/cms-blog/${id}`, {
//                     headers: { Authorization: `Bearer ${authToken}` },
//                 });

//                 if (response.status === 200) {
//                     fetchContentManagerPages();
//                     toast.success("Blog moved to Trash.");
//                 } else {
//                     toast.error("Failed to delete blog. Please try again.");
//                 }
//             } catch (error) {
//                 toast.error("Failed to delete blog. Please try again.");
//                 console.error("Error:", error);
//             }
//         }
//     };

//     const setDescriptionData = (data) => {
//         setFormData((prevData) => ({ ...prevData, description: data }));
//     };

//     const quickApproveHandler = async (id) => {
//         try {
//             const response = await api.patch(
//                 `/cms-blog/${id}`,
//                 { status: "Published" },
//                 {
//                     headers: { Authorization: `Bearer ${authToken}` },
//                 },
//             );

//             if (response.status === 200) {
//                 fetchContentManagerPages();
//                 toast.success("Blog approved and published.");
//             }
//         } catch (error) {
//             toast.error("Failed to approve blog.");
//         }
//     };

//     // const handleSeoContentInputChange = (e) => {
//     //     const { name, value, type, checked } = e.target;
//     //     setFormSeoContentData((prevData) => ({
//     //         ...prevData,
//     //         [name]: type === "checkbox" ? checked : value
//     //     }));
//     // };

//     // const handleSeoContentSubmit = async (e) => {
//     //     e.preventDefault();

//     //     const formDataToSend = {
//     //         slug: formSeoContentData.slug,
//     //         canonical_url: formSeoContentData.canonical_url,
//     //         meta_title: formSeoContentData.meta_title,
//     //         meta_description: formSeoContentData.meta_description,
//     //         meta_keywords: formSeoContentData.meta_keywords,
//     //         custom_code: formSeoContentData.custom_code,
//     //         meta_robots_index: formSeoContentData.meta_robots_index,
//     //         meta_robots_follow: formSeoContentData.meta_robots_follow,
//     //         include_in_sitemap: formSeoContentData.include_in_sitemap,
//     //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
//     //         sitemap_priority: formSeoContentData.sitemap_priority,
//     //     };

//     //     try {
//     //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
//     //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
//     //             headers: { Authorization: `Bearer ${authToken}` },
//     //         });

//     //         if (response.status === 200) {
//     //             fetchContentManagerPages();
//     //             if (!canPublish && response.data?.status === "Pending Approval") {
//     //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
//     //             } else {
//     //                 toast.success("SEO Content saved successfully.");
//     //             }
//     //             document.getElementById('seoContentModalClose').click();
//     //         } else {
//     //             toast.error("Error submitting form. Please try again.");
//     //         }
//     //     } catch (error) {
//     //         toast.error(error.response?.data?.message ?? "Error submitting form.");
//     //         console.error("Error:", error);
//     //     }
//     // }

//         const handleSeoSubmit = async (formattedData) => {
//         // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
//         // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
// const slug = cleanBlogSlug(slugValue);
//         if (!slug) { toast.error("URL slug is required."); return; }
//         if (slug !== originalSlug) {
//             const verdict = await checkSlugNow({
//                 type: "blog",
//                 slug,
//                 excludeId: seoId,
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
//         }
//         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
//         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
//         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
//         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

//         try {
//             const headers = { Authorization: `Bearer ${authToken}` };

//             // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
//             if (slug !== originalSlug) {
//                 const res = await api.patch(
//                     `/cms-blog/seo-content/${seoId}`,
//                     {
//                         ...legacySeo,
//                         // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
//                         // was: ... || `https://hcinterior.in/${slug}`,
// canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
//                         meta_title: legacySeo.meta_title || formattedData.meta_title,
//                         meta_description: legacySeo.meta_description || formattedData.meta_description,
//                         meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
//                         slug,
//                     },
//                     { headers }
//                 );
//                 setOriginalSlug(slug);
//                 if (!canPublish && res.data?.status === "Pending Approval") {
//                     toast.info("The slug change moved this blog to Pending Approval for admin review.");
//                 }
//             }

//             // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
//             // const payload = { ...formattedData, page_name: `/${slug}` };

//             // was: const payload = { ...formattedData, page_name: `/${slug}` };
// const payload = { ...formattedData, page_name: `/blog/${slug}` };
//             if (!canPublish && payload.status === "active") {
//                 toast.info(getPublishWorkflowMessage("This SEO record"));
//             }
//             if (seoRow) {
//                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
//             } else {
//                 const created = await api.post("/seo-tag", payload, { headers });
//                 setSeoRow(created.data);
//             }

//             fetchContentManagerPages();
//             toast.success("SEO Content saved successfully.");
//             document.getElementById("seoContentModalClose").click();
//         } catch (error) {
//             const msg = error.response?.data?.message;
//             toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
//             console.error("Error:", error);
//         }
//     };

//     const renderBlogTabNav = () => (
//         <ul className="nav nav-tabs" role="tablist">
//             <li className="nav-item">
//                 <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
//             </li>
//             <li className="nav-item">
//                 <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
//             </li>
//         </ul>
//     );

//     return (
//         <AuthMainLayout>
//             <BulkSeoModal open={showBlogBulkSeo} selectedCount={selectedBlogIds.length} busy={blogBulkBusy} onClose={() => setShowBlogBulkSeo(false)} onSubmit={(seo) => runBlogBulkAction("seo", seo)} />
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">CMS - Blog</h1>
//                 {(!canPublish || !canDelete) && (
//                     <div className="alert alert-info">
//                         Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
//                     </div>
//                 )}
//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         onClick={handleAddNewClick}
//                         type="button"
//                         className="btn btn-primary"
//                         data-bs-toggle="modal"
//                         data-bs-target="#addNewpageModal"
//                     >
//                         Add New
//                     </button>
//                 </div>
//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         type="button"
//                         className="btn btn-outline-primary"
//                         aria-expanded={showTaxonomyManager}
//                         onClick={() => setShowTaxonomyManager((current) => !current)}
//                     >
//                         {showTaxonomyManager ? "Hide Categories, Tags & Authors" : "Manage Categories, Tags & Authors"}
//                     </button>
//                 </div>
//                 {showTaxonomyManager && (
//                     <div className="card border-0 shadow-sm mb-4">
//                         <div className="card-body">
//                             <BlogTaxonomyManager />
//                         </div>
//                     </div>
//                 )}
//                 <div className="card border-0 bg-light mb-4">
//                     <div className="card-body">
//                         <div className="row g-3 align-items-end">
//                             <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
//                             {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
//                             {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
//                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
//                             <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
//                             <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
//                             <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 border rounded bg-white">
//                     <label className="form-check mb-0 me-2">
//                         <input type="checkbox" className="form-check-input" checked={allVisibleBlogsSelected} onChange={(event) => toggleAllVisibleBlogs(event.target.checked)} disabled={!filteredBlogsList.length || blogBulkBusy} />
//                         <span className="form-check-label">Select visible blogs</span>
//                     </label>
//                     <span className="small text-muted me-auto">{selectedBlogIds.length} selected</span>
//                     {canPublish && <>
//                         <button type="button" className="btn btn-sm btn-success" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("publish")}>Publish</button>
//                         <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("unpublish")}>Unpublish</button>
//                     </>}
//                     {blogCategories.length > 0 && !isSeo && <>
//                         <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 170 }} value={bulkCategoryId} onChange={(event) => setBulkCategoryId(event.target.value)} aria-label="Bulk blog category">
//                             <option value="">Choose category</option>
//                             {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
//                         </select>
//                         <button type="button" className="btn btn-sm btn-outline-primary" disabled={!selectedBlogIds.length || !bulkCategoryId || blogBulkBusy} onClick={() => runBlogBulkAction("category")}>Change Category</button>
//                     </>}
//                     <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => setShowBlogBulkSeo(true)}>Edit SEO</button>
//                     {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("trash")}>Move to Trash</button>}
//                     {selectedBlogIds.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={blogBulkBusy} onClick={() => setSelectedBlogIds([])}>Clear selection</button>}
//                 </div>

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
//                                     <th><span className="visually-hidden">Select</span></th>
//                                     <th>SN</th>
//                                     <th>Title</th>
//                                     <th>Writer Name</th>
//                                     <th>Category</th>
//                                     <th>Published On</th>
//                                     <th>Status</th>
//                                     <th>Image</th>
//                                     <th>SEO Content</th>
//                                     <th>Action</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {filteredBlogsList && filteredBlogsList.map((item, index) => (
//                                     <tr key={item.id}>
//                                         <td><input type="checkbox" className="form-check-input" aria-label={`Select blog ${item.title || item.id}`} checked={selectedBlogIds.includes(item.id)} onChange={() => toggleBlogSelection(item.id)} disabled={blogBulkBusy} /></td>
//                                         <td>{index + 1}</td>
//                                         <td>{item.title}</td>
//                                         <td>{item.writer_name}</td>
//                                         <td>{item.category?.name || item.category_name || "—"}</td>
//                                         <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
//                                         <td>
//                                             <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
//                                                 {item.status || "Draft"}
//                                             </span>
//                                         </td>
//                                         <td>
//                                             <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
//                                         </td>
//                                         <td width={150}>
//                                             <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
//                                         </td>
//                                         <td>
//                                             <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
//                                                 Edit
//                                             </button>
//                                             <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
//                                                 History
//                                             </button>
//                                             {canPublish && item.status === "Pending Approval" && (
//                                                 <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
//                                                     Approve
//                                                 </button>
//                                             )}
//                                             <PinterestPinButton
//                                                 authToken={authToken}
//                                                 imageUrl={item.image}
//                                                 title={item.title || "High Creation Interior Blog"}
//                                                 description={item.image_alt || item.title || ""}
//                                                 altText={item.image_alt || item.title || ""}
//                                                 link={item.seo_content?.slug
//                                                     ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
//                                                     : ""}
//                                                 disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
//                                                 disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
//                                                 className="ms-2 btn btn-outline-danger btn-sm mb-2"
//                                                 label="Pin to Pinterest"
//                                             />
//                                             {item.status === "Published" && item.seo_content?.slug && (
//                                                 <a
//                                                     className="ms-2 btn btn-outline-success mb-2"
//                                                     href={`/blog/${item.seo_content.slug}`}
//                                                     target="_blank"
//                                                     rel="noopener noreferrer"
//                                                 >
//                                                     Live Link
//                                                 </a>
//                                             )}
//                                             {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
//                                         </td>
//                                     </tr>
//                                 ))}
//                                 {filteredBlogsList.length === 0 && <tr><td colSpan="10" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>

//             {/* Version History Modal */}
//             <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
//                             <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <div className="modal-body">
//                             {versionsList.length === 0 ? (
//                                 <p className="text-center my-4 text-muted">No history found for this blog.</p>
//                             ) : (
//                                 <table className="table table-hover">
//                                     <thead>
//                                         <tr>
//                                             <th>Saved At</th>
//                                             <th>Title Record</th>
//                                             <th>Action</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {versionsList.map((version) => (
//                                             <tr key={version.id}>
//                                                 <td>{new Date(version.savedAt).toLocaleString()}</td>
//                                                 <td>{version.title}</td>
//                                                 <td>
//                                                     <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
//                                                         Restore this version
//                                                     </button>
//                                                 </td>
//                                             </tr>
//                                         ))}
//                                     </tbody>
//                                 </table>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Add New Modal */}
//             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
//                 {/* <div className="modal-dialog modal-xl"> */}
//                 <div className="modal-dialog modal-fullscreen">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
//                             <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         {/* 🌟 Unified submission handler */}
//                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
//                             <div className="modal-body row">
//                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
//                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
//                                 <div className="row">
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Title</label>
//                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Description</label>
//                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Writer Name</label>
//                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
//                                 </div>                                <div className="mb-3 col-md-6">
//                                     <label className="form-label">Blog Category</label>
//                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
//                                         <option value="">Uncategorized</option>
//                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Author Profile</label>
//                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
//                                         <option value="">Use Writer Name only</option>
//                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Tags (comma separated)</label>
//                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
//                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
//                                         {blogTags.map((tag) => {
//                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
//                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
//                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
//                                                     onChange={(event) => setFormData((current) => {
//                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
//                                                         const nextTags = event.target.checked
//                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
//                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
//                                                         return { ...current, tags: nextTags.join(", ") };
//                                                     })} />
//                                                 {tag.name}
//                                             </label>;
//                                         })}
//                                     </div>}
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Published On</label>
//                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Featured Image</label>
//                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
//                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Featured Image Alt Text</label>
//                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
//                                 </div>
//                                 <BlogBannerFields value={blogSettings} onChange={setBlogSettings} authToken={authToken} />
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Workflow Status</label>
//                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
//                                         <option value="Draft">Draft</option>
//                                         <option value="Pending Approval">Pending Approval</option>
//                                         {canPublish && <option value="Published">Published</option>}
//                                     </select>
//                                 </div>
//                                 </div>
//                                 </div>
//                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
//                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
//                                 </div>
//                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
//                                     <button className="px-5 read_morebtn" type="submit">Save</button>
//                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
//                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
//                                     </div>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>

//             {/* Edit Modal */}
//             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
//                 {/* <div className="modal-dialog modal-xl"> */}
//                 <div className="modal-dialog modal-fullscreen">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
//                             <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         {/* 🌟 Unified submission handler */}
//                         <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
//                             <div className="modal-body row">
//                                 <div className="col-12 mb-3">{renderBlogTabNav()}</div>
//                                 <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
//                                 <div className="row">
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Title</label>
//                                     <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Description</label>
//                                     <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Writer Name</label>
//                                     <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
//                                 </div>                                <div className="mb-3 col-md-6">
//                                     <label className="form-label">Blog Category</label>
//                                     <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
//                                         <option value="">Uncategorized</option>
//                                         {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Author Profile</label>
//                                     <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
//                                         <option value="">Use Writer Name only</option>
//                                         {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Tags (comma separated)</label>
//                                     <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
//                                     {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
//                                         {blogTags.map((tag) => {
//                                             const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
//                                             return <label key={tag.id} className="small d-flex align-items-center gap-1">
//                                                 <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
//                                                     onChange={(event) => setFormData((current) => {
//                                                         const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
//                                                         const nextTags = event.target.checked
//                                                             ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
//                                                             : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
//                                                         return { ...current, tags: nextTags.join(", ") };
//                                                     })} />
//                                                 {tag.name}
//                                             </label>;
//                                         })}
//                                     </div>}
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Published On</label>
//                                     <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Featured Image</label>
//                                     <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
//                                     <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
//                                     {pagesList.find((b) => b.id === selectedId)?.image ? (
//                                         <div className="mt-2">
//                                             <small className="text-muted d-block">Current featured image:</small>
//                                             <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
//                                         </div>
//                                     ) : null}
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Featured Image Alt Text</label>
//                                     <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
//                                 </div>
//                                 <BlogBannerFields value={blogSettings} onChange={setBlogSettings} authToken={authToken} />
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Workflow Status</label>
//                                     <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
//                                         <option value="Draft">Draft</option>
//                                         <option value="Pending Approval">Pending Approval</option>
//                                         {canPublish && <option value="Published">Published</option>}
//                                     </select>
//                                 </div>
//                                 </div>
//                                 </div>
//                                 <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
//                                     <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
//                                 </div>
//                                 <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
//                                     <button className="px-5 read_morebtn" type="submit">
//                                         Save Changes
//                                     </button>
//                                     <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
//                                         {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
//                                     </div>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>

//             {/* SEO Modal */}
//             <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
//                 <div className="modal-dialog modal-lg">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
//                             <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         {/* <form onSubmit={handleSeoContentSubmit}>
//                             <div className="modal-body row">
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Slug</label>
//                                     <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Canonical URL</label>
//                                     <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Meta Title</label>
//                                     <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Meta Description</label>
//                                     <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Search Engine Indexing</label>
//                                     <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
//                                         <option value="index">Index</option>
//                                         <option value="noindex">No Index</option>
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Link Following</label>
//                                     <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
//                                         <option value="follow">Follow</option>
//                                         <option value="nofollow">No Follow</option>
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <div className="form-check form-switch bg-light rounded border p-3">
//                                         <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
//                                         <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
//                                     </div>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Sitemap Change Frequency</label>
//                                     <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
//                                         {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
//                                             <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
//                                         ))}
//                                     </select>
//                                 </div>
//                                 <div className="mb-3 col-md-6">
//                                     <label className="form-label">Sitemap Priority</label>
//                                     <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Meta Keywords</label>
//                                     <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Custom Code</label>
//                                     <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
//                                 </div>
//                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
//                                     <button className="px-5 read_morebtn" type="submit">Save</button>
//                                 </div>
//                             </div>
//                         </form> */}

//                         <div className="modal-body">
//     <div className="mb-4">
//         <label className="form-label fw-bold">Slug *</label>
//         <div className="input-group">
//             {/* <span className="input-group-text">/</span>
//             <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

//             <span className="input-group-text">/blog/</span>
// <input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
//         </div>
//         {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

//         <SlugAvailabilityHint state={slugCheck} />
//         <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
//     </div>
//     {seoFormData ? (
//         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
//     ) : (
//         <div className="text-center py-4">Loading...</div>
//     )}
// </div>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsBlog;




"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import BulkSeoModal from "@/app/components/BulkSeoModal";
import { getDistinctValues, matchesDateRange, matchesFieldFilter, matchesCmsStatus, getRecordSearchText } from "@/utils/cmsListFilters";
import { toast } from "react-toastify";
import { format } from "date-fns";
import dynamic from "next/dynamic";
// import {
//     DEFAULT_SITEMAP_CHANGE_FREQUENCY,
//     DEFAULT_SITEMAP_PRIORITY,
//     SITEMAP_CHANGE_FREQUENCY_OPTIONS
// } from "@/utils/seoHelpers";

import { DEFAULT_SITEMAP_CHANGE_FREQUENCY, DEFAULT_SITEMAP_PRIORITY, SITE_URL } from "@/utils/seoHelpers";
import PinterestPinButton from "@/app/components/PinterestPinButton";
import GlobalSeoForm from "@/app/components/GlobalSeoForm";
import { useSlugAvailability, SlugAvailabilityHint, slugInputClass, checkSlugNow } from "@/app/components/SlugAvailability";
import BlogLayoutEditor from "@/app/components/BlogLayoutEditor";
import BlogBannerFields from "@/app/components/BlogBannerFields";
import BlogTaxonomyManager from "./BlogTaxonomyManager";
import {
    DEFAULT_BLOG_STATE,
    blogSettingsToState,
    joinBlogSettings,
    splitBlogSettings,
} from "@/utils/blogSettings";
import {
    getCmsAccess,
    getDeletePermissionMessage,
    getPublishWorkflowMessage,
} from "@/utils/cmsAccess";

// slug is stored without "/blog/"; strip domain, leading "/" and a typed "blog/" prefix
const cleanBlogSlug = (v = "") =>
  String(v)
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/+/, "")
    .replace(/^blog\/+/i, "")
    .replace(/\/+$/, "");

const GrapesEditorComponent = dynamic(() => import('@/app/components/GrapesEditorComponent'), { ssr: false });

const initialFormData = {
    title: "",
    description: "",
    writer_name: "",
    category_id: "",
    author_id: "",
    tags: "",
    published_on: "",
    image: null,
    image_alt: "",
    status: "Draft",
};

// Everything autosave watches, as one string, so "did anything really change?" is easy to answer
const getAutosaveSignature = (data, settings) => JSON.stringify([
    data.title, data.description, data.writer_name, data.category_id, data.author_id,
    data.tags, data.status, data.image_alt, data.published_on, settings,
]);

const CmsBlog = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish, canDelete, isSeo } = getCmsAccess(user);
    const [pagesList, setPagesList] = useState([]);
    const [selectedBlogIds, setSelectedBlogIds] = useState([]);
    const [blogBulkBusy, setBlogBulkBusy] = useState(false);
    const [duplicatingId, setDuplicatingId] = useState(null);
    const [showBlogBulkSeo, setShowBlogBulkSeo] = useState(false);
    const [bulkCategoryId, setBulkCategoryId] = useState("");
    const [showTaxonomyManager, setShowTaxonomyManager] = useState(false);
    const [blogCategories, setBlogCategories] = useState([]);
    const [blogAuthors, setBlogAuthors] = useState([]);
    const [blogTags, setBlogTags] = useState([]);
    // Blog list search/filters are local to this page and independent from the CMS global search.
    const [blogListFilters, setBlogListFilters] = useState({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    const blogSearchFields = ["title", "description", "writer_name", "image", "image_alt", "image_name", "filename", "file_name", "seo_content.slug", "seo_content.canonical_url", "seo_content.meta_title", "seo_content.meta_description", "seo_content.meta_keywords", "keywords", "tags", "category"];
    const blogTypeFields = ["post_type", "blog_type", "type"];
    const blogAuthorFields = ["writer_name", "author", "author_name", "created_by"];
    const blogCategoryFields = ["category", "category_name", "blog_category", "categories", "tags"];
    const blogTypeOptions = getDistinctValues(pagesList, blogTypeFields);
    const blogAuthorOptions = getDistinctValues(pagesList, blogAuthorFields);
    const blogCategoryOptions = getDistinctValues(pagesList, blogCategoryFields);
    const blogStatusOptions = Array.from(new Set(["Published", "Draft", "Trash", ...getDistinctValues(pagesList, ["status"]) ]));
    const filteredBlogsList = pagesList.filter((item) => {
        const searchMatches = !blogListFilters.search || getRecordSearchText(item, blogSearchFields).includes(blogListFilters.search.trim().toLocaleLowerCase());
        return searchMatches && matchesFieldFilter(item, blogTypeFields, blogListFilters.type) &&
            matchesCmsStatus(item, blogListFilters.status) && matchesFieldFilter(item, blogAuthorFields, blogListFilters.author) &&
            matchesFieldFilter(item, blogCategoryFields, blogListFilters.category) &&
            matchesDateRange(item, blogListFilters.dateFrom, blogListFilters.dateTo, ["published_on", "created_at", "updated_at"]);
    });
    const allVisibleBlogsSelected = filteredBlogsList.length > 0 && filteredBlogsList.every((item) => selectedBlogIds.includes(item.id));
    const updateBlogListFilter = (key, value) => setBlogListFilters((current) => ({ ...current, [key]: value }));
    const resetBlogListFilters = () => setBlogListFilters({ search: "", type: "", status: "", author: "", category: "", dateFrom: "", dateTo: "" });
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    // FAQs, sidebar blocks and section order of the blog. They are kept OUT of formData.description while
    // editing and are added back to the description as one hidden comment when saving (see utils/blogSettings.js).
    const [blogSettings, setBlogSettings] = useState(DEFAULT_BLOG_STATE);
    const [blogTab, setBlogTab] = useState("content"); // "content" | "layout"
    // const [formSeoContentData, setFormSeoContentData] = useState({
    //     slug: "",
    //     canonical_url: "",
    //     meta_title: "",
    //     meta_description: "",
    //     meta_keywords: "",
    //     custom_code: "",
    //     meta_robots_index: "index",
    //     meta_robots_follow: "follow",
    //     include_in_sitemap: true,
    //     sitemap_change_frequency: DEFAULT_SITEMAP_CHANGE_FREQUENCY,
    //     sitemap_priority: String(DEFAULT_SITEMAP_PRIORITY),
    // });

        const [slugValue, setSlugValue] = useState("");      // URL slug: stays on the blog record
    const [originalSlug, setOriginalSlug] = useState("");
    const [legacySeo, setLegacySeo] = useState({});      // the old seo_content, re-sent unchanged with the slug
    const [seoRow, setSeoRow] = useState(null);          // existing seo_tag row (null = will be created)
    const [seoFormData, setSeoFormData] = useState(null);
    
    const [selectedId, setSelectedId] = useState(null);
    const [historyId, setHistoryId] = useState(null);
    const [seoId, setSeoId] = useState(null);
    const slugCheck = useSlugAvailability({ type: "blog", slug: slugValue, originalSlug, excludeId: seoId, headers: { Authorization: `Bearer ${authToken}` } });

    // --- Versioning & Autosave States ---
    const [versionsList, setVersionsList] = useState([]);
    const [isAutosaving, setIsAutosaving] = useState(false);
    const [lastSavedTime, setLastSavedTime] = useState(null);
    const skipNextAutosave = useRef(false);
    const autosaveBaseline = useRef("");      // what is already on the server
    const autosaveQueue = useRef(null);       // saves run one after another (no duplicate drafts)
    const autosaveSession = useRef(0);        // changes when another blog is opened
    const selectedIdRef = useRef(null);
    const isSubmittingRef = useRef(false);
    useEffect(() => { selectedIdRef.current = selectedId; }, [selectedId]);

    const fetchContentManagerPages = useCallback(async () => {
        try {
            const response = await api.get("/cms-blog/all", {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            setPagesList(response.data || []);
            setSelectedBlogIds((current) => current.filter((id) => (response.data || []).some((item) => item.id === id)));
            setLoading(false);
        } catch (err) {
            toast.error(err.response?.data?.message ?? "Error fetching data.");
            setLoading(false);
        }
    }, [authToken]);

    useEffect(() => {
        fetchContentManagerPages();
    }, [fetchContentManagerPages]);

    useEffect(() => {
        let mounted = true;
        Promise.all([
            api.get("/blog-taxonomy/categories"),
            api.get("/blog-taxonomy/authors"),
            api.get("/blog-taxonomy/tags"),
        ]).then(([categories, authors, tags]) => {
            if (!mounted) return;
            setBlogCategories(Array.isArray(categories.data) ? categories.data : []);
            setBlogAuthors(Array.isArray(authors.data) ? authors.data : []);
            setBlogTags(Array.isArray(tags.data) ? tags.data : []);
        }).catch(() => {});
        return () => { mounted = false; };
    }, []);

    const performAutosave = useCallback(() => {
        const session = autosaveSession.current;
        const signature = getAutosaveSignature(formData, blogSettings);

        const save = async () => {
            if (isSubmittingRef.current || session !== autosaveSession.current) return;
            setIsAutosaving(true);
            const currentId = selectedIdRef.current;
            const body = new FormData();
            if (currentId) body.append("id", currentId);
            body.append("title", formData.title || "");
            body.append("description", joinBlogSettings(formData.description, blogSettings));
            body.append("writer_name", formData.writer_name || "");
            body.append("category_id", formData.category_id || "");
            body.append("author_id", formData.author_id || "");
            body.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
            if (formData.published_on) body.append("published_on", formData.published_on);
            if (formData.image_alt) body.append("image_alt", formData.image_alt);
            body.append("status", formData.status || "Draft");

            try {
                const { data } = await api.post(`/cms-blog/auto-save`, body, {
                    headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${authToken}` },
                });
                if (session === autosaveSession.current) {
                    autosaveBaseline.current = signature;
                    setLastSavedTime(new Date());
                    if (!currentId && data?.id) {
                        selectedIdRef.current = data.id;
                        setSelectedId(data.id);
                    }
                }
                // keep the table (and a later "Edit") in step with what was just saved
                if (data?.id) {
                    if (!currentId) fetchContentManagerPages();
                    else setPagesList((list) => list.map((item) => (item.id === data.id ? { ...item, ...data } : item)));
                }
            } catch (error) {
                console.error("Autosave failed", error);
                toast.error(error.response?.data?.message ?? "Draft autosave failed.", { toastId: "blog-autosave" });
            } finally {
                setIsAutosaving(false);
            }
        };

        autosaveQueue.current = (autosaveQueue.current || Promise.resolve()).then(save);
        return autosaveQueue.current;
    }, [authToken, formData, blogSettings, fetchContentManagerPages]);

    // Save 2 seconds after the last change, for new and existing blogs
    useEffect(() => {
        const signature = getAutosaveSignature(formData, blogSettings);
        if (skipNextAutosave.current) {
            skipNextAutosave.current = false;
            autosaveBaseline.current = signature; // a blog was just opened: nothing to save yet
            return;
        }

        const hasContent = [formData.title, formData.description, formData.writer_name, formData.category_id,
            formData.author_id, formData.tags, formData.image_alt, formData.published_on,
            blogSettings.bannerDesktop, blogSettings.bannerMobile].some(Boolean);
        if (!hasContent || signature === autosaveBaseline.current) return;

        const timer = setTimeout(performAutosave, 2000);
        return () => clearTimeout(timer);
    }, [formData, blogSettings, performAutosave]);

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image" && files.length > 0) {
            setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
        } else {
            setFormData((prevData) => ({ ...prevData, [name]: value }));
        }
    };

    // --- NEW: Unified Final Form Submission ---
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        // cms_blog.description is a MySQL TEXT column: anything above 65,535 bytes cannot be stored
        const descriptionBytes = new TextEncoder().encode(joinBlogSettings(formData.description, blogSettings)).length;
        if (descriptionBytes > 65535) {
            toast.error(`Article text and FAQs are too large to save (${Math.ceil(descriptionBytes / 1024)} KB, limit 64 KB). Please shorten them.`);
            return;
        }

                if ((blogSettings.bannerDesktop || blogSettings.bannerMobile) && !blogSettings.bannerAlt?.trim()) {
            toast.error("Please add alt text for the banner.");
            return;
        }

        isSubmittingRef.current = true;
        if (autosaveQueue.current) await autosaveQueue.current;
        const targetId = selectedIdRef.current;

        const formDataToSend = new FormData();
        formDataToSend.append("title", formData.title);
        formDataToSend.append("description", joinBlogSettings(formData.description, blogSettings));
        formDataToSend.append("writer_name", formData.writer_name);
        formDataToSend.append("category_id", formData.category_id || "");
        formDataToSend.append("author_id", formData.author_id || "");
        formDataToSend.append("tags", JSON.stringify(String(formData.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean)));
        formDataToSend.append("published_on", formData.published_on);
        formDataToSend.append("image_alt", formData.image_alt);
        formDataToSend.append("status", formData.status);

        if (formData.image) {
            formDataToSend.append("image", formData.image);
        }

        try {
            if (!canPublish && formData.status === "Published") {
                toast.info(getPublishWorkflowMessage("This blog"));
            }

            let response;
            
            // If we have a selectedId, it was either explicitly edited OR autosaved as a new draft
            if (targetId) {
                response = await api.patch(`/cms-blog/${targetId}`, formDataToSend, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${authToken}`,
                    },
                });
            } else {
                // Failsafe: User typed incredibly fast and hit "Save" before the 3s autosave triggered
                response = await api.post("/cms-blog", formDataToSend, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${authToken}`,
                    },
                });
            }

            if (response.status === 200 || response.status === 201) {
                fetchContentManagerPages();
                if (!canPublish && response.data?.status === "Pending Approval") {
                    toast.info("Blog saved/moved to Pending Approval for admin review.");
                } else {
                    toast.success("Saved successfully.");
                }
                
                setFormData(initialFormData);
                setBlogSettings(DEFAULT_BLOG_STATE);
                setBlogTab("content");
                setSelectedId(null);
                
                // Safely close whichever modal was open
                const addCloseBtn = document.getElementById('addNewpageModalClose');
                if (addCloseBtn) addCloseBtn.click();
                
                const editCloseBtn = document.getElementById('editNewpageModalClose');
                if (editCloseBtn) editCloseBtn.click();
            } else {
                toast.error("Error submitting form. Please try again.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message ?? "Error submitting form.");
            console.error("Error:", error);
        } finally {
            isSubmittingRef.current = false;
        }
    };

    const handleAddNewClick = () => {
        skipNextAutosave.current = false;
        autosaveBaseline.current = "";
        autosaveSession.current += 1;
        selectedIdRef.current = null;
        setSelectedId(null);
        setLastSavedTime(null);
        setFormData(initialFormData);
        setBlogSettings(DEFAULT_BLOG_STATE);
        setBlogTab("content");
    };

    const handleEditClick = (item) => {
        let nextStatus = item.status || "Draft";

        if (!canPublish && nextStatus === "Published") {
            nextStatus = "Pending Approval";
            toast.info("Editing a live blog will move it to Pending Approval.");
        }

        skipNextAutosave.current = true; 
        setLastSavedTime(null);
        setSelectedId(item.id);
        autosaveSession.current += 1;
        selectedIdRef.current = item.id;

        // the FAQ / sidebar settings live in a hidden comment at the end of the description
        const { html: articleHtml, settings: savedBlogSettings } = splitBlogSettings(item.description);
        setBlogSettings(blogSettingsToState(savedBlogSettings));
        setBlogTab("content");
        
        setFormData({
            title: item.title,
            description: articleHtml,
            writer_name: item.writer_name,
            category_id: item.category_id ? String(item.category_id) : "",
            author_id: item.author_id ? String(item.author_id) : "",
            tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
            published_on: item.published_on,
            image: null,
            image_alt: item.image_alt || "",
            status: nextStatus,
        });
    };

    // --- History Features ---
    const handleViewHistory = async (id) => {
        // setSelectedId(id);
        setHistoryId(id);
        setVersionsList([]); // Clear previous
        try {
            const response = await api.get(`/cms-blog/${id}/versions`, {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            setVersionsList(response.data);
        } catch (error) {
            toast.error("Failed to fetch version history.");
        }
    };

    const handleRestore = async (versionId) => {
        if (window.confirm("Are you sure you want to restore this version? Your current state will be backed up.")) {
            try {
                // await api.post(`/cms-blog/${selectedId}/restore/${versionId}`, {}, {
                await api.post(`/cms-blog/${historyId}/restore/${versionId}`, {}, {
                    headers: { Authorization: `Bearer ${authToken}` },
                });
                toast.success("Blog restored to previous version!");
                fetchContentManagerPages();
                document.getElementById('historyModalClose').click();
            } catch (error) {
                toast.error("Failed to restore version.");
            }
        }
    };

    // const handleManageSeoContentClick = (id, item) => {
    //     // setSelectedId(id);
    //     setSeoId(id);
    //     setFormSeoContentData({
    //         slug: item?.slug ?? "",
    //         canonical_url: item?.canonical_url ?? "",
    //         meta_title: item?.meta_title ?? "",
    //         meta_description: item?.meta_description ?? "",
    //         meta_keywords: item?.meta_keywords ?? "",
    //         custom_code: item?.custom_code ?? "",
    //         meta_robots_index: item?.meta_robots_index ?? "index",
    //         meta_robots_follow: item?.meta_robots_follow ?? "follow",
    //         include_in_sitemap: item?.include_in_sitemap ?? true,
    //         sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
    //         sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
    //     });
    // };

        const normPath = (v) => {
        let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
        if (!p.startsWith("/")) p = "/" + p;
        if (p.length > 1) p = p.replace(/\/+$/, "");
        return p;
    };

    const handleManageSeoContentClick = async (id, item) => {
        setSeoId(id);
        setSeoRow(null);
        setSeoFormData(null);

        const slug = item?.slug ?? "";
        setSlugValue(slug);
        setOriginalSlug(slug);
        setLegacySeo({
            canonical_url: item?.canonical_url ?? "",
            meta_title: item?.meta_title ?? "",
            meta_description: item?.meta_description ?? "",
            meta_keywords: item?.meta_keywords ?? "",
            custom_code: item?.custom_code ?? "",
            meta_robots_index: item?.meta_robots_index ?? "index",
            meta_robots_follow: item?.meta_robots_follow ?? "follow",
            include_in_sitemap: item?.include_in_sitemap ?? true,
            sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
            sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
        });

        // const path = slug ? `/${slug}` : "";
        // was: const path = slug ? `/${slug}` : "";
const path = slug ? `/blog/${slug}` : "";
const legacyPath = slug ? `/${slug}` : "";
        if (path) {
            try {
                const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${authToken}` } });
                // the row the website reads: newest active match, else newest match
                const match = (Array.isArray(data) ? data : [])
                    // .filter((r) => normPath(r.page_name) === normPath(path))
                    // was: .filter((r) => normPath(r.page_name) === normPath(path))
.filter((r) => [normPath(path), normPath(legacyPath)].includes(normPath(r.page_name)))
                    .sort((x, y) =>
                        (y.status === "active") - (x.status === "active") ||
                        new Date(y.updated_at) - new Date(x.updated_at) ||
                        y.id - x.id)[0];
                if (match) {
                    setSeoRow(match);
                    const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
                    if (!canPublish && match.status === "active") {
                        toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
                    }
                    // setSeoFormData({ ...match, status: nextStatus });

                    // was: setSeoFormData({ ...match, status: nextStatus });
setSeoFormData({ ...match, page_name: path, status: nextStatus });
                    return;
                }
            } catch (err) {
                toast.error(err.response?.data?.message ?? "Could not load SEO data. Please try again.");
                return;
            }
        }

        // No seo_tag row yet: prefill from the blog's old seo_content so nothing is lost on first save
        let schema = null;
        if (item?.custom_code) {
            try { schema = JSON.parse(String(item.custom_code).replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "")); }
            catch (e) { schema = null; }
        }
        setSeoFormData({
            page_name: path,
            meta_title: item?.meta_title ?? "",
            meta_description: item?.meta_description ?? "",
            keywords: item?.meta_keywords ?? "",
            canonical_url: item?.canonical_url ?? "",
            meta_robots: `${item?.meta_robots_index ?? "index"}, ${item?.meta_robots_follow ?? "follow"}`,
            include_in_sitemap: item?.include_in_sitemap ?? true,
            sitemap_change_frequency: item?.sitemap_change_frequency ?? DEFAULT_SITEMAP_CHANGE_FREQUENCY,
            sitemap_priority: String(item?.sitemap_priority ?? DEFAULT_SITEMAP_PRIORITY),
            custom_schema: schema,
            status: canPublish ? "active" : "inactive",
        });
    };

    const duplicateHandler = async (id) => {
        if (duplicatingId) return;
        setDuplicatingId(id);
        try {
            const { data } = await api.post(`/cms-blog/${id}/duplicate`, {}, {
                headers: { Authorization: `Bearer ${authToken}` },
            });
            await fetchContentManagerPages();
            toast.success(`Draft copy created: /blog/${data?.seo_content?.slug || ""}`);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to duplicate this blog.");
        } finally {
            setDuplicatingId(null);
        }
    };

    const toggleBlogSelection = (id) => setSelectedBlogIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
    const toggleAllVisibleBlogs = (checked) => {
        const visibleIds = filteredBlogsList.map((item) => item.id);
        setSelectedBlogIds((current) => checked ? Array.from(new Set([...current, ...visibleIds])) : current.filter((id) => !visibleIds.includes(id)));
    };
    const runBlogBulkAction = async (action, extra = {}) => {
        if (!selectedBlogIds.length || blogBulkBusy) return;
        if (action === "category" && !bulkCategoryId) { toast.error("Select a category first."); return; }
        const prompt = action === "seo"
            ? `Apply the entered SEO fields to ${selectedBlogIds.length} selected blog(s)? Only filled fields will change.`
            : `Apply ${action === "trash" ? "Move to Trash" : action === "category" ? "category change" : action} to ${selectedBlogIds.length} selected blog(s)?`;
        if (!window.confirm(prompt)) return;
        setBlogBulkBusy(true);
        try {
            const token = authToken || user?.token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
            const payload = { ids: selectedBlogIds, action, ...(action === "seo" ? { seo: extra } : {}), ...(action === "category" ? { category_id: bulkCategoryId } : {}) };
            const response = await api.patch("/cms-blog/bulk", payload, { headers: { Authorization: `Bearer ${token}` } });
            toast.success(response.data?.message || "Bulk action completed.");
            setSelectedBlogIds([]);
            if (action === "category") setBulkCategoryId("");
            setShowBlogBulkSeo(false);
            await fetchContentManagerPages();
        } catch (error) {
            const message = error?.response?.data?.message;
            toast.error(Array.isArray(message) ? message.join(", ") : message || "Bulk action failed.");
        } finally {
            setBlogBulkBusy(false);
        }
    };

    const deleteHandler = async (id) => {
        if (!canDelete) {
            toast.error(getDeletePermissionMessage("this blog"));
            return;
        }

        if (window.confirm("Move this blog to Trash? You can restore it later from the Trash.")) {
            try {
                const response = await api.delete(`/cms-blog/${id}`, {
                    headers: { Authorization: `Bearer ${authToken}` },
                });

                if (response.status === 200) {
                    fetchContentManagerPages();
                    toast.success("Blog moved to Trash.");
                } else {
                    toast.error("Failed to delete blog. Please try again.");
                }
            } catch (error) {
                toast.error("Failed to delete blog. Please try again.");
                console.error("Error:", error);
            }
        }
    };

    const setDescriptionData = (data) => {
        setFormData((prevData) => ({ ...prevData, description: data }));
    };

    const quickApproveHandler = async (id) => {
        try {
            const response = await api.patch(
                `/cms-blog/${id}`,
                { status: "Published" },
                {
                    headers: { Authorization: `Bearer ${authToken}` },
                },
            );

            if (response.status === 200) {
                fetchContentManagerPages();
                toast.success("Blog approved and published.");
            }
        } catch (error) {
            toast.error("Failed to approve blog.");
        }
    };

    // const handleSeoContentInputChange = (e) => {
    //     const { name, value, type, checked } = e.target;
    //     setFormSeoContentData((prevData) => ({
    //         ...prevData,
    //         [name]: type === "checkbox" ? checked : value
    //     }));
    // };

    // const handleSeoContentSubmit = async (e) => {
    //     e.preventDefault();

    //     const formDataToSend = {
    //         slug: formSeoContentData.slug,
    //         canonical_url: formSeoContentData.canonical_url,
    //         meta_title: formSeoContentData.meta_title,
    //         meta_description: formSeoContentData.meta_description,
    //         meta_keywords: formSeoContentData.meta_keywords,
    //         custom_code: formSeoContentData.custom_code,
    //         meta_robots_index: formSeoContentData.meta_robots_index,
    //         meta_robots_follow: formSeoContentData.meta_robots_follow,
    //         include_in_sitemap: formSeoContentData.include_in_sitemap,
    //         sitemap_change_frequency: formSeoContentData.sitemap_change_frequency,
    //         sitemap_priority: formSeoContentData.sitemap_priority,
    //     };

    //     try {
    //         // const response = await api.patch(`/cms-blog/seo-content/${selectedId}`, formDataToSend, {
    //         const response = await api.patch(`/cms-blog/seo-content/${seoId}`, formDataToSend, {
    //             headers: { Authorization: `Bearer ${authToken}` },
    //         });

    //         if (response.status === 200) {
    //             fetchContentManagerPages();
    //             if (!canPublish && response.data?.status === "Pending Approval") {
    //                 toast.info("SEO changes moved this blog to Pending Approval for admin review.");
    //             } else {
    //                 toast.success("SEO Content saved successfully.");
    //             }
    //             document.getElementById('seoContentModalClose').click();
    //         } else {
    //             toast.error("Error submitting form. Please try again.");
    //         }
    //     } catch (error) {
    //         toast.error(error.response?.data?.message ?? "Error submitting form.");
    //         console.error("Error:", error);
    //     }
    // }

        const handleSeoSubmit = async (formattedData) => {
        // const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
        // was: const slug = slugValue.trim().replace(/^\/+|\/+$/g, "");
const slug = cleanBlogSlug(slugValue);
        if (!slug) { toast.error("URL slug is required."); return; }
        if (slug !== originalSlug) {
            const verdict = await checkSlugNow({
                type: "blog",
                slug,
                excludeId: seoId,
                headers: { Authorization: `Bearer ${authToken}` },
            });
            if (!verdict.available) { toast.error(verdict.message || "This URL already exists. Please enter a unique URL."); return; }
        }
        if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
        if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
        if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
        if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

        try {
            const headers = { Authorization: `Bearer ${authToken}` };

            // 1) the slug defines the blog URL, so it stays on the blog record (only sent when it changed)
            if (slug !== originalSlug) {
                const res = await api.patch(
                    `/cms-blog/seo-content/${seoId}`,
                    {
                        ...legacySeo,
                        // canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/${slug}`,
                        // was: ... || `https://hcinterior.in/${slug}`,
canonical_url: legacySeo.canonical_url || formattedData.canonical_url || `https://hcinterior.in/blog/${slug}`,
                        meta_title: legacySeo.meta_title || formattedData.meta_title,
                        meta_description: legacySeo.meta_description || formattedData.meta_description,
                        meta_keywords: legacySeo.meta_keywords || formattedData.keywords || "",
                        slug,
                    },
                    { headers }
                );
                setOriginalSlug(slug);
                if (!canPublish && res.data?.status === "Pending Approval") {
                    toast.info("The slug change moved this blog to Pending Approval for admin review.");
                }
            }

            // 2) all SEO data goes to the global seo_tag table; its Route Path always follows the slug
            // const payload = { ...formattedData, page_name: `/${slug}` };

            // was: const payload = { ...formattedData, page_name: `/${slug}` };
const payload = { ...formattedData, page_name: `/blog/${slug}` };
            if (!canPublish && payload.status === "active") {
                toast.info(getPublishWorkflowMessage("This SEO record"));
            }
            if (seoRow) {
                await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
            } else {
                const created = await api.post("/seo-tag", payload, { headers });
                setSeoRow(created.data);
            }

            fetchContentManagerPages();
            toast.success("SEO Content saved successfully.");
            document.getElementById("seoContentModalClose").click();
        } catch (error) {
            const msg = error.response?.data?.message;
            toast.error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Error submitting form.");
            console.error("Error:", error);
        }
    };

    const renderBlogTabNav = () => (
        <ul className="nav nav-tabs" role="tablist">
            <li className="nav-item">
                <button type="button" role="tab" aria-selected={blogTab === "content"} className={`nav-link ${blogTab === "content" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("content")}>Blog Content</button>
            </li>
            <li className="nav-item">
                <button type="button" role="tab" aria-selected={blogTab === "layout"} className={`nav-link ${blogTab === "layout" ? "active fw-bold" : ""}`} onClick={() => setBlogTab("layout")}>FAQs, Sidebar &amp; Layout</button>
            </li>
        </ul>
    );

    return (
        <AuthMainLayout>
            <BulkSeoModal open={showBlogBulkSeo} selectedCount={selectedBlogIds.length} busy={blogBulkBusy} onClose={() => setShowBlogBulkSeo(false)} onSubmit={(seo) => runBlogBulkAction("seo", seo)} />
            <div className="container my-5">
                <h1 className="mb-4 text-center">CMS - Blog</h1>
                {(!canPublish || !canDelete) && (
                    <div className="alert alert-info">
                        Editors can create and update blogs. Publish and delete access can be granted separately by an admin.
                    </div>
                )}
                <div className="d-flex justify-content-end mb-3">
                    <button
                        onClick={handleAddNewClick}
                        type="button"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#addNewpageModal"
                    >
                        Add New
                    </button>
                </div>
                <div className="d-flex justify-content-end mb-3">
                    <button
                        type="button"
                        className="btn btn-outline-primary"
                        aria-expanded={showTaxonomyManager}
                        onClick={() => setShowTaxonomyManager((current) => !current)}
                    >
                        {showTaxonomyManager ? "Hide Categories, Tags & Authors" : "Manage Categories, Tags & Authors"}
                    </button>
                </div>
                {showTaxonomyManager && (
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body">
                            <BlogTaxonomyManager />
                        </div>
                    </div>
                )}
                <div className="card border-0 bg-light mb-4">
                    <div className="card-body">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-3 col-md-6"><label className="form-label fw-semibold">Search Blogs</label><input type="search" className="form-control" value={blogListFilters.search} onChange={(event) => updateBlogListFilter("search", event.target.value)} placeholder="Title, URL, keyword, image or filename..." /></div>
                            {blogTypeOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Type</label><select className="form-select" value={blogListFilters.type} onChange={(event) => updateBlogListFilter("type", event.target.value)}><option value="">All types</option>{blogTypeOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Status</label><select className="form-select" value={blogListFilters.status} onChange={(event) => updateBlogListFilter("status", event.target.value)}><option value="">All statuses</option>{blogStatusOptions.map((value) => <option key={value} value={value.toLocaleLowerCase()}>{value}</option>)}</select></div>
                            {blogAuthorOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Author</label><select className="form-select" value={blogListFilters.author} onChange={(event) => updateBlogListFilter("author", event.target.value)}><option value="">All authors</option>{blogAuthorOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            {blogCategoryOptions.length > 0 && <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Category / Tag</label><select className="form-select" value={blogListFilters.category} onChange={(event) => updateBlogListFilter("category", event.target.value)}><option value="">All categories</option>{blogCategoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>}
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date From</label><input type="date" className="form-control" value={blogListFilters.dateFrom} onChange={(event) => updateBlogListFilter("dateFrom", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><label className="form-label fw-semibold">Date To</label><input type="date" className="form-control" min={blogListFilters.dateFrom || undefined} value={blogListFilters.dateTo} onChange={(event) => updateBlogListFilter("dateTo", event.target.value)} /></div>
                            <div className="col-lg-2 col-md-6"><button type="button" className="btn btn-outline-secondary w-100" onClick={resetBlogListFilters}>Clear Filters</button></div>
                            <div className="col-12"><small className="text-muted">Showing {filteredBlogsList.length} of {pagesList.length} blogs. Category/tag filters use values stored on each blog record.</small></div>
                        </div>
                    </div>
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 border rounded bg-white">
                    <label className="form-check mb-0 me-2">
                        <input type="checkbox" className="form-check-input" checked={allVisibleBlogsSelected} onChange={(event) => toggleAllVisibleBlogs(event.target.checked)} disabled={!filteredBlogsList.length || blogBulkBusy} />
                        <span className="form-check-label">Select visible blogs</span>
                    </label>
                    <span className="small text-muted me-auto">{selectedBlogIds.length} selected</span>
                    {canPublish && <>
                        <button type="button" className="btn btn-sm btn-success" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("publish")}>Publish</button>
                        <button type="button" className="btn btn-sm btn-outline-warning" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("unpublish")}>Unpublish</button>
                    </>}
                    {blogCategories.length > 0 && !isSeo && <>
                        <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 170 }} value={bulkCategoryId} onChange={(event) => setBulkCategoryId(event.target.value)} aria-label="Bulk blog category">
                            <option value="">Choose category</option>
                            {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                        </select>
                        <button type="button" className="btn btn-sm btn-outline-primary" disabled={!selectedBlogIds.length || !bulkCategoryId || blogBulkBusy} onClick={() => runBlogBulkAction("category")}>Change Category</button>
                    </>}
                    <button type="button" className="btn btn-sm btn-outline-info" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => setShowBlogBulkSeo(true)}>Edit SEO</button>
                    {canDelete && <button type="button" className="btn btn-sm btn-outline-danger" disabled={!selectedBlogIds.length || blogBulkBusy} onClick={() => runBlogBulkAction("trash")}>Move to Trash</button>}
                    {selectedBlogIds.length > 0 && <button type="button" className="btn btn-sm btn-link text-secondary" disabled={blogBulkBusy} onClick={() => setSelectedBlogIds([])}>Clear selection</button>}
                </div>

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
                                    <th><span className="visually-hidden">Select</span></th>
                                    <th>SN</th>
                                    <th>Title</th>
                                    <th>Writer Name</th>
                                    <th>Category</th>
                                    <th>Published On</th>
                                    <th>Status</th>
                                    <th>Image</th>
                                    <th>SEO Content</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredBlogsList && filteredBlogsList.map((item, index) => (
                                    <tr key={item.id}>
                                        <td><input type="checkbox" className="form-check-input" aria-label={`Select blog ${item.title || item.id}`} checked={selectedBlogIds.includes(item.id)} onChange={() => toggleBlogSelection(item.id)} disabled={blogBulkBusy} /></td>
                                        <td>{index + 1}</td>
                                        <td>{item.title}</td>
                                        <td>{item.writer_name}</td>
                                        <td>{item.category?.name || item.category_name || "—"}</td>
                                        <td>{item?.published_on ? new Date(item?.published_on).toLocaleDateString() : ""}</td>
                                        <td>
                                            <span className={`badge ${item.status === "Published" ? "bg-success" : item.status === "Pending Approval" ? "bg-info text-dark" : "bg-warning text-dark"}`}>
                                                {item.status || "Draft"}
                                            </span>
                                        </td>
                                        <td>
                                            <img src={item.image} alt={item.image_alt || item.title || "Blog Image"} height="80" decoding="async"  loading="lazy" />
                                        </td>
                                        <td width={150}>
                                            <button onClick={() => handleManageSeoContentClick(item.id, item.seo_content)} className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="#seoContentModal">SEO Content</button>
                                        </td>
                                        <td>
                                            <button onClick={() => handleEditClick(item)} type="button" className="read_morebtn mb-2" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
                                                Edit
                                            </button>
                                            <button onClick={() => handleViewHistory(item.id)} type="button" className="ms-2 btn btn-secondary mb-2" data-bs-toggle="modal" data-bs-target="#historyModal">
                                                History
                                            </button>
                                            {!isSeo && (
                                                <button type="button" className="ms-2 btn btn-outline-primary mb-2" disabled={duplicatingId !== null} onClick={() => duplicateHandler(item.id)}>
                                                    {duplicatingId === item.id ? "Duplicating..." : "Duplicate"}
                                                </button>
                                            )}
                                            {canPublish && item.status === "Pending Approval" && (
                                                <button className="ms-2 btn btn-success mb-2" onClick={() => quickApproveHandler(item.id)}>
                                                    Approve
                                                </button>
                                            )}
                                            <PinterestPinButton
                                                authToken={authToken}
                                                imageUrl={item.image}
                                                title={item.title || "High Creation Interior Blog"}
                                                description={item.image_alt || item.title || ""}
                                                altText={item.image_alt || item.title || ""}
                                                link={item.seo_content?.slug
                                                    ? `${SITE_URL}/blog/${cleanBlogSlug(item.seo_content.slug)}`
                                                    : ""}
                                                disabled={item.status !== "Published" || !item.seo_content?.slug || !item.image}
                                                disabledReason="Publish this blog, set its SEO slug and add a featured image before pinning."
                                                className="ms-2 btn btn-outline-danger btn-sm mb-2"
                                                label="Pin to Pinterest"
                                            />
                                            {item.status === "Published" && item.seo_content?.slug && (
                                                <a
                                                    className="ms-2 btn btn-outline-success mb-2"
                                                    href={`/blog/${item.seo_content.slug}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Live Link
                                                </a>
                                            )}
                                            {canDelete && <button className="ms-2 btn btn-danger mb-2" onClick={() => deleteHandler(item.id)}>Delete</button>}
                                        </td>
                                    </tr>
                                ))}
                                {filteredBlogsList.length === 0 && <tr><td colSpan="10" className="text-center text-muted py-4">No blogs match the selected search and filters.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Version History Modal */}
            <div className="modal fade" id="historyModal" tabIndex="-1" aria-labelledby="historyModalLabel" aria-hidden="true" data-bs-focus="false">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="historyModalLabel">Version History</h1>
                            <button type="button" id="historyModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            {versionsList.length === 0 ? (
                                <p className="text-center my-4 text-muted">No history found for this blog.</p>
                            ) : (
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Saved At</th>
                                            <th>Title Record</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {versionsList.map((version) => (
                                            <tr key={version.id}>
                                                <td>{new Date(version.savedAt).toLocaleString()}</td>
                                                <td>{version.title}</td>
                                                <td>
                                                    <button onClick={() => handleRestore(version.id)} className="btn btn-sm btn-warning">
                                                        Restore this version
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add New Modal */}
            <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
                {/* <div className="modal-dialog modal-xl"> */}
                <div className="modal-dialog modal-fullscreen">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Add New Page</h1>
                            <button type="button" id="addNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        {/* 🌟 Unified submission handler */}
                        <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
                            <div className="modal-body row">
                                <div className="col-12 mb-3">{renderBlogTabNav()}</div>
                                <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
                                <div className="row">
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Title</label>
                                    <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Description</label>
                                    <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Writer Name</label>
                                    <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
                                </div>                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Blog Category</label>
                                    <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
                                        <option value="">Uncategorized</option>
                                        {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Author Profile</label>
                                    <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
                                        <option value="">Use Writer Name only</option>
                                        {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
                                    </select>
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Tags (comma separated)</label>
                                    <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
                                    {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
                                        {blogTags.map((tag) => {
                                            const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
                                            return <label key={tag.id} className="small d-flex align-items-center gap-1">
                                                <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
                                                    onChange={(event) => setFormData((current) => {
                                                        const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
                                                        const nextTags = event.target.checked
                                                            ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
                                                            : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
                                                        return { ...current, tags: nextTags.join(", ") };
                                                    })} />
                                                {tag.name}
                                            </label>;
                                        })}
                                    </div>}
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Published On</label>
                                    <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on} onChange={handleInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Featured Image</label>
                                    <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
                                    <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Featured Image Alt Text</label>
                                    <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
                                </div>
                                <BlogBannerFields value={blogSettings} onChange={setBlogSettings} authToken={authToken} />
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Workflow Status</label>
                                    <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
                                        <option value="Draft">Draft</option>
                                        <option value="Pending Approval">Pending Approval</option>
                                        {canPublish && <option value="Published">Published</option>}
                                    </select>
                                </div>
                                </div>
                                </div>
                                <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
                                    <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
                                </div>
                                <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
                                    <button className="px-5 read_morebtn" type="submit">Save</button>
                                    <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
                                        {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-bs-focus="false">
                {/* <div className="modal-dialog modal-xl"> */}
                <div className="modal-dialog modal-fullscreen">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
                            <button type="button" id="editNewpageModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        {/* 🌟 Unified submission handler */}
                        <form onSubmit={handleFormSubmit} onInvalidCapture={() => setBlogTab("content")}>
                            <div className="modal-body row">
                                <div className="col-12 mb-3">{renderBlogTabNav()}</div>
                                <div className={blogTab === "content" ? "col-12" : "col-12 d-none"}>
                                <div className="row">
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Title</label>
                                    <input type="text" className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Description</label>
                                    <GrapesEditorComponent pageData={formData.description} setPageData={setDescriptionData} liveSync />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Writer Name</label>
                                    <input type="text" className="form-control" name="writer_name" placeholder="Writer Name" value={formData.writer_name} onChange={handleInputChange} required />
                                </div>                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Blog Category</label>
                                    <select className="form-select" name="category_id" value={formData.category_id || ""} onChange={handleInputChange}>
                                        <option value="">Uncategorized</option>
                                        {blogCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Author Profile</label>
                                    <select className="form-select" name="author_id" value={formData.author_id || ""} onChange={handleInputChange}>
                                        <option value="">Use Writer Name only</option>
                                        {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
                                    </select>
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Tags (comma separated)</label>
                                    <input type="text" className="form-control" name="tags" value={formData.tags || ""} onChange={handleInputChange} placeholder="kitchen design, modular kitchen" />
                                    {blogTags.length > 0 && <div className="d-flex flex-wrap gap-3 mt-2">
                                        {blogTags.map((tag) => {
                                            const selectedTags = String(formData.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
                                            return <label key={tag.id} className="small d-flex align-items-center gap-1">
                                                <input type="checkbox" checked={selectedTags.some((value) => value.toLowerCase() === tag.name.toLowerCase())}
                                                    onChange={(event) => setFormData((current) => {
                                                        const currentTags = String(current.tags || "").split(",").map((value) => value.trim()).filter(Boolean);
                                                        const nextTags = event.target.checked
                                                            ? [...currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase()), tag.name]
                                                            : currentTags.filter((value) => value.toLowerCase() !== tag.name.toLowerCase());
                                                        return { ...current, tags: nextTags.join(", ") };
                                                    })} />
                                                {tag.name}
                                            </label>;
                                        })}
                                    </div>}
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Published On</label>
                                    <input type="date" className="form-control" name="published_on" placeholder="Published On" value={formData.published_on && !isNaN(new Date(formData.published_on)) ? format(new Date(formData.published_on), "yyyy-MM-dd") : ''} onChange={handleInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Featured Image</label>
                                    <input type="file" className="form-control" name="image" accept="image/*" onChange={handleInputChange} />
                                    <small className="text-muted d-block mt-1">Used as the thumbnail in the blog listing and related posts, and as the image shown when this link is shared (a share image set in Global SEO Tags still takes priority).</small>
                                    {pagesList.find((b) => b.id === selectedId)?.image ? (
                                        <div className="mt-2">
                                            <small className="text-muted d-block">Current featured image:</small>
                                            <img src={pagesList.find((b) => b.id === selectedId).image} alt={formData.image_alt || "Current featured image"} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} decoding="async" loading="lazy" />
                                        </div>
                                    ) : null}
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Featured Image Alt Text</label>
                                    <input type="text" className="form-control" name="image_alt" placeholder="Describe the featured image" value={formData.image_alt} onChange={handleInputChange} required />
                                </div>
                                <BlogBannerFields value={blogSettings} onChange={setBlogSettings} authToken={authToken} />
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Workflow Status</label>
                                    <select className="form-control" name="status" value={formData.status} onChange={handleInputChange}>
                                        <option value="Draft">Draft</option>
                                        <option value="Pending Approval">Pending Approval</option>
                                        {canPublish && <option value="Published">Published</option>}
                                    </select>
                                </div>
                                </div>
                                </div>
                                <div className={blogTab === "layout" ? "col-12 mb-3" : "col-12 mb-3 d-none"}>
                                    <BlogLayoutEditor value={blogSettings} onChange={setBlogSettings} blogsList={(pagesList || []).filter((blog) => blog.status === "Published")} authToken={authToken} />
                                </div>
                                <div className="m-auto mt-2 col-12 d-flex flex-column align-items-center">
                                    <button className="px-5 read_morebtn" type="submit">
                                        Save Changes
                                    </button>
                                    <div className="mt-2 text-muted small" style={{ minHeight: '20px' }}>
                                        {isAutosaving ? "Saving draft..." : (lastSavedTime ? `Draft autosaved at ${lastSavedTime.toLocaleTimeString()}` : "")}
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* SEO Modal */}
            <div className="modal fade" id="seoContentModal" tabIndex="-1" aria-labelledby="seoContentModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="seoContentModalLabel">Manage SEO Content</h1>
                            <button type="button" id="seoContentModalClose" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        {/* <form onSubmit={handleSeoContentSubmit}>
                            <div className="modal-body row">
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Slug</label>
                                    <input type="text" className="form-control" name="slug" placeholder="Slug" value={formSeoContentData.slug} onChange={handleSeoContentInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Canonical URL</label>
                                    <input type="text" className="form-control" name="canonical_url" placeholder="Canonical URL" value={formSeoContentData.canonical_url} onChange={handleSeoContentInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Meta Title</label>
                                    <input type="text" className="form-control" name="meta_title" placeholder="Meta Title" value={formSeoContentData.meta_title} onChange={handleSeoContentInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Meta Description</label>
                                    <textarea className="form-control" name="meta_description" placeholder="Meta Description" value={formSeoContentData.meta_description} onChange={handleSeoContentInputChange} rows="3" required></textarea>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Search Engine Indexing</label>
                                    <select className="form-control" name="meta_robots_index" value={formSeoContentData.meta_robots_index} onChange={handleSeoContentInputChange}>
                                        <option value="index">Index</option>
                                        <option value="noindex">No Index</option>
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Link Following</label>
                                    <select className="form-control" name="meta_robots_follow" value={formSeoContentData.meta_robots_follow} onChange={handleSeoContentInputChange}>
                                        <option value="follow">Follow</option>
                                        <option value="nofollow">No Follow</option>
                                    </select>
                                </div>
                                <div className="mb-3 col-md-12">
                                    <div className="form-check form-switch bg-light rounded border p-3">
                                        <input className="form-check-input" type="checkbox" role="switch" id="blogIncludeInSitemap" name="include_in_sitemap" checked={Boolean(formSeoContentData.include_in_sitemap)} onChange={handleSeoContentInputChange} />
                                        <label className="form-check-label fw-bold ms-2" htmlFor="blogIncludeInSitemap">Include this blog in sitemap.xml</label>
                                    </div>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Sitemap Change Frequency</label>
                                    <select className="form-control" name="sitemap_change_frequency" value={formSeoContentData.sitemap_change_frequency} onChange={handleSeoContentInputChange}>
                                        {SITEMAP_CHANGE_FREQUENCY_OPTIONS.map((option) => (
                                            <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">Sitemap Priority</label>
                                    <input type="number" className="form-control" name="sitemap_priority" min="0" max="1" step="0.1" value={formSeoContentData.sitemap_priority} onChange={handleSeoContentInputChange} />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Meta Keywords</label>
                                    <input type="text" className="form-control" name="meta_keywords" placeholder="Meta Keywords" value={formSeoContentData.meta_keywords} onChange={handleSeoContentInputChange} required />
                                </div>
                                <div className="mb-3 col-md-12">
                                    <label className="form-label">Custom Code</label>
                                    <textarea className="form-control" name="custom_code" placeholder="Custom Code" rows="3" value={formSeoContentData.custom_code} onChange={handleSeoContentInputChange}></textarea>
                                </div>
                                <div className="m-auto mt-2 col-12 d-flex justify-content-center">
                                    <button className="px-5 read_morebtn" type="submit">Save</button>
                                </div>
                            </div>
                        </form> */}

                        <div className="modal-body">
    <div className="mb-4">
        <label className="form-label fw-bold">Slug *</label>
        <div className="input-group">
            {/* <span className="input-group-text">/</span>
            <input type="text" className="form-control" placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} /> */}

            <span className="input-group-text">/blog/</span>
<input type="text" className={slugInputClass(slugCheck)} placeholder="my-blog-post" value={slugValue} onChange={(e) => setSlugValue(cleanBlogSlug(e.target.value))} />
        </div>
        {/* <small className="text-muted">The SEO record below belongs to /{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small> */}

        <SlugAvailabilityHint state={slugCheck} />
        <small className="text-muted">The SEO record below belongs to /blog/{slugValue.trim() || "your-slug"}. Changing the slug moves the record to the new URL.</small>
    </div>
    {seoFormData ? (
        <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
    ) : (
        <div className="text-center py-4">Loading...</div>
    )}
</div>
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsBlog;
