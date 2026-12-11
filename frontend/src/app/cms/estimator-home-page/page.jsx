// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import dynamic from "next/dynamic";
// // import { toast } from "react-toastify";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";

// // const GrapesEditorComponent = dynamic(
// //     () => import("../../components/GrapesEditorComponent"),
// //     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// // );

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const MAX_IMAGE_BYTES = 200 * 1024; // 200 KB
// // const ALLOWED_IMAGE_TYPES = ["image/webp"];

// // // Same images the live page uses today, shown when no custom image is set.
// // const HOME_TYPES = [
// //     { key: "apartment", label: "Apartments", fallback: "/images/apartmen.jpeg", defaultAlt: "Apartment" },
// //     { key: "villa", label: "Villa", fallback: "/images/vill.jpeg", defaultAlt: "Villa" },
// //     { key: "flat", label: "Flat", fallback: "/images/vill.jpeg", defaultAlt: "flat" },
// // ];

// // // Size controls shown inside every card. Empty = keep the website's current default size.
// // // min / max must match SIZE_FIELDS in estimator-home-page.service.ts
// // const SIZE_FIELDS = [
// //     { suffix: "bhk_label_size", label: "1BHK–4BHK text", min: 10, max: 40 },
// //     { suffix: "bhk_radio_size", label: "1BHK–4BHK checkbox", min: 12, max: 48 },
// //     { suffix: "check_size", label: "Top-left circle", min: 16, max: 64 },
// // ];

// // // Image size inside every card, in % of the current default image box (100 = as it is today).
// // const IMAGE_SIZE = { suffix: "image_size", label: "Image size (%)", min: 50, max: 200 };
// // const DEFAULT_IMAGE_BOX = 160; // px, same as the live page

// // const PAGE_FIELDS = { heading: "", heading_tag: "h3", content: "" };

// // const buildEmptyForm = () => {
// //     const form = { ...PAGE_FIELDS };
// //     HOME_TYPES.forEach(({ key }) => {
// //         form[`${key}_heading`] = "";
// //         form[`${key}_heading_tag`] = "h5";
// //         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = ""));
// //         form[`${key}_${IMAGE_SIZE.suffix}`] = "";
// //         form[`${key}_image`] = null;
// //         form[`${key}_image_alt`] = "";
// //     });
// //     return form;
// // };

// // const sizeToString = (v) => (v ? String(v) : "");

// // const fromResponse = (data = {}) => {
// //     const form = {
// //         heading: data.heading || "Choose Your HOME",
// //         heading_tag: HEADING_TAGS.includes(data.heading_tag) ? data.heading_tag : "h3",
// //         content: data.content || "",
// //     };
// //     HOME_TYPES.forEach(({ key }) => {
// //         form[`${key}_heading`] = data[`${key}_heading`] || "";
// //         form[`${key}_heading_tag`] = HEADING_TAGS.includes(data[`${key}_heading_tag`])
// //             ? data[`${key}_heading_tag`]
// //             : "h5";
// //         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = sizeToString(data[`${key}_${s.suffix}`])));
// //         form[`${key}_${IMAGE_SIZE.suffix}`] = sizeToString(data[`${key}_${IMAGE_SIZE.suffix}`]);
// //         form[`${key}_image`] = data[`${key}_image`] || null;
// //         form[`${key}_image_alt`] = data[`${key}_image_alt`] || "";
// //     });
// //     return form;
// // };

// // const num = (v) => (Number(v) > 0 ? Number(v) : null);

// // const CmsEstimatorHomePage = () => {
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);
// //     const [formData, setFormData] = useState(buildEmptyForm());
// //     const [imageFiles, setImageFiles] = useState({}); // { apartment: File, ... }
// //     const [previews, setPreviews] = useState({}); // { apartment: blobUrl, ... }
// //     const [resetFlags, setResetFlags] = useState({}); // { apartment: true, ... }

// //     useEffect(() => {
// //         const fetchSettings = async () => {
// //             try {
// //                 const res = await api.get("/estimator-home-page");
// //                 setFormData(fromResponse(res.data));
// //             } catch (err) {
// //                 toast.error("Failed to load estimator page settings.");
// //                 setFormData(fromResponse({}));
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         fetchSettings();
// //     }, []);

// //     const setField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

// //     const handleImagePick = (key, file, inputEl) => {
// //         if (!file) return;

// //         if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
// //             toast.error("Only .webp images are allowed.");
// //             inputEl.value = "";
// //             return;
// //         }
// //         if (file.size > MAX_IMAGE_BYTES) {
// //             toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
// //             inputEl.value = "";
// //             return;
// //         }

// //         if (previews[key]) URL.revokeObjectURL(previews[key]);

// //         setImageFiles((prev) => ({ ...prev, [key]: file }));
// //         setResetFlags((prev) => ({ ...prev, [key]: false }));
// //         setPreviews((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
// //     };

// //     const resetCardSizes = (key) => {
// //         setFormData((prev) => {
// //             const next = { ...prev };
// //             SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = ""));
// //             next[`${key}_${IMAGE_SIZE.suffix}`] = "";
// //             return next;
// //         });
// //     };

// //     // Copy this card's three sizes to the other two cards
// //     const applySizesToAll = (fromKey) => {
// //         setFormData((prev) => {
// //             const next = { ...prev };
// //             HOME_TYPES.forEach(({ key }) => {
// //                 SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = prev[`${fromKey}_${s.suffix}`]));
// //                 next[`${key}_${IMAGE_SIZE.suffix}`] = prev[`${fromKey}_${IMAGE_SIZE.suffix}`];
// //             });
// //             return next;
// //         });
// //         toast.info("Sizes copied to all cards. Click Save to keep them.");
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();

// //         if (!formData.heading.trim()) {
// //             toast.error("Heading is required.");
// //             return;
// //         }

// //         // Size fields: empty is allowed (= default), otherwise must be inside min..max
// //         for (const item of HOME_TYPES) {
// //             for (const s of [...SIZE_FIELDS, IMAGE_SIZE]) {
// //                 const raw = String(formData[`${item.key}_${s.suffix}`] ?? "").trim();
// //                 if (raw === "") continue;
// //                 const n = Number(raw);
// //                 if (!Number.isFinite(n) || n < s.min || n > s.max) {
// //                     toast.error(
// //                         `${item.label} card: "${s.label}" must be between ${s.min} and ${s.max} px (or leave empty for default).`
// //                     );
// //                     return;
// //                 }
// //             }
// //         }

// //         setSaving(true);

// //         const data = new FormData();
// //         data.append("heading", formData.heading.trim());
// //         data.append("heading_tag", formData.heading_tag);
// //         data.append("content", formData.content || "");

// //         HOME_TYPES.forEach(({ key }) => {
// //             data.append(`${key}_heading`, (formData[`${key}_heading`] || "").trim());
// //             data.append(`${key}_heading_tag`, formData[`${key}_heading_tag`]);
// //             SIZE_FIELDS.forEach((s) => data.append(`${key}_${s.suffix}`, String(formData[`${key}_${s.suffix}`] ?? "").trim()));
// //             data.append(`${key}_${IMAGE_SIZE.suffix}`, String(formData[`${key}_${IMAGE_SIZE.suffix}`] ?? "").trim());
// //             data.append(`${key}_image_alt`, formData[`${key}_image_alt`] || "");
// //             if (imageFiles[key]) data.append(`${key}_image`, imageFiles[key]);
// //             if (resetFlags[key]) data.append(`reset_${key}_image`, "true");
// //         });

// //         try {
// //             const res = await api.patch("/estimator-home-page", data, {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`,
// //                     "Content-Type": "multipart/form-data",
// //                 },
// //             });
// //             toast.success("Estimator page updated. The live page refreshes within a minute.");
// //             setFormData(fromResponse(res.data));
// //             setImageFiles({});
// //             setPreviews({});
// //             setResetFlags({});
// //         } catch (err) {
// //             toast.error(err?.response?.data?.message || "Error saving updates.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     const currentImage = ({ key, fallback }) => {
// //         if (previews[key]) return previews[key];
// //         if (resetFlags[key]) return fallback;
// //         return formData[`${key}_image`] || fallback;
// //     };

// //     const sectionLabel = (text, hint) => (
// //         <div className="mb-2">
// //             <div className="small fw-bold text-uppercase text-muted" style={{ letterSpacing: 0.5 }}>
// //                 {text}
// //             </div>
// //             {hint && <div className="text-muted" style={{ fontSize: 12 }}>{hint}</div>}
// //         </div>
// //     );

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="card shadow-sm border-0 rounded-4">
// //                     <div className="card-header bg-white py-4 border-bottom">
// //                         <h2 className="h4 mb-0 fw-bold">Manage Estimator Page (Choose Your Home)</h2>
// //                         <small className="text-muted">Page: /estimator-for-home</small>
// //                     </div>

// //                     {loading ? (
// //                         <p className="text-center p-5">Loading...</p>
// //                     ) : (
// //                         <div className="card-body p-4 p-md-5">
// //                             <form onSubmit={handleSubmit} className="row g-4">
// //                                 {/* ---------------- 1. Page heading ---------------- */}
// //                                 <div className="col-12">
// //                                     <h5 className="text-primary fw-bold">1. Heading</h5>
// //                                 </div>

// //                                 <div className="col-md-9">
// //                                     <label className="form-label fw-bold">Heading text</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         value={formData.heading}
// //                                         maxLength={255}
// //                                         onChange={(e) => setField("heading", e.target.value)}
// //                                         required
// //                                     />
// //                                     <small className="text-muted">
// //                                         One normal heading. Type capital letters yourself where needed, e.g. Choose Your HOME.
// //                                     </small>
// //                                 </div>

// //                                 <div className="col-md-3">
// //                                     <label className="form-label fw-bold">Heading tag</label>
// //                                     <select
// //                                         className="form-select"
// //                                         value={formData.heading_tag}
// //                                         onChange={(e) => setField("heading_tag", e.target.value)}
// //                                     >
// //                                         {HEADING_TAGS.map((tag) => (
// //                                             <option key={tag} value={tag}>
// //                                                 {tag.toUpperCase()}
// //                                             </option>
// //                                         ))}
// //                                     </select>
// //                                     <small className="text-muted">Currently H3 on the live page.</small>
// //                                 </div>

// //                                 {/* ---------------- 2. Content ---------------- */}
// //                                 <div className="col-12 mt-4">
// //                                     <h5 className="text-primary fw-bold">2. Content (shown below the heading)</h5>
// //                                 </div>

// //                                 <div className="col-12">
// //                                     <GrapesEditorComponent
// //                                         pageData={formData.content}
// //                                         setPageData={(val) => setFormData((prev) => ({ ...prev, content: val }))}
// //                                     />
// //                                     <small className="text-muted">Leave empty to show nothing under the heading.</small>
// //                                 </div>

// //                                 {/* ---------------- 3. Cards (everything for one card in one place) ---------------- */}
// //                                 <div className="col-12 mt-5">
// //                                     <h5 className="text-primary fw-bold">3. Home type cards</h5>
// //                                     <small className="text-muted">
// //                                         Each card has its own heading, image and sizes. Empty fields keep the current look. These
// //                                         only change how the cards look, not how the calculator works.
// //                                     </small>
// //                                 </div>

// //                                 {HOME_TYPES.map((item) => {
// //                                     const k = item.key;
// //                                     const f = (suffix) => `${k}_${suffix}`;
// //                                     const pvLabel = num(formData[f("bhk_label_size")]) || 16;
// //                                     const pvRadio = num(formData[f("bhk_radio_size")]) || 16;
// //                                     const pvImageBox = Math.round((DEFAULT_IMAGE_BOX * (num(formData[f(IMAGE_SIZE.suffix)]) || 100)) / 100);
// //                                     const PreviewTag = HEADING_TAGS.includes(formData[f("heading_tag")])
// //                                         ? formData[f("heading_tag")]
// //                                         : "h5";

// //                                     return (
// //                                         <div className="col-lg-4" key={k}>
// //                                             <div className="card h-100 border rounded-4 shadow-sm">
// //                                                 <div className="card-header fw-bold bg-light rounded-top-4">
// //                                                     {item.label} card
// //                                                 </div>

// //                                                 <div className="card-body">
// //                                                     {/* Heading + tag */}
// //                                                     {sectionLabel("Heading")}
// //                                                     <div className="row g-2 mb-4">
// //                                                         <div className="col-8">
// //                                                             <input
// //                                                                 type="text"
// //                                                                 className="form-control"
// //                                                                 value={formData[f("heading")]}
// //                                                                 maxLength={255}
// //                                                                 placeholder={item.label}
// //                                                                 onChange={(e) => setField(f("heading"), e.target.value)}
// //                                                             />
// //                                                         </div>
// //                                                         <div className="col-4">
// //                                                             <select
// //                                                                 className="form-select"
// //                                                                 value={formData[f("heading_tag")]}
// //                                                                 onChange={(e) => setField(f("heading_tag"), e.target.value)}
// //                                                                 aria-label={`${item.label} heading tag`}
// //                                                             >
// //                                                                 {HEADING_TAGS.map((tag) => (
// //                                                                     <option key={tag} value={tag}>
// //                                                                         {tag.toUpperCase()}
// //                                                                     </option>
// //                                                                 ))}
// //                                                             </select>
// //                                                         </div>
// //                                                         <div className="col-12 text-muted" style={{ fontSize: 12 }}>
// //                                                             Empty heading = default text. Live page uses H5 today.
// //                                                         </div>
// //                                                     </div>

// //                                                     {/* Image */}
// //                                                     {sectionLabel("Image", ".webp only, max 200 KB")}
// //                                                     <div
// //                                                         className="mb-2 d-flex align-items-center justify-content-center bg-light rounded"
// //                                                         style={{ height: pvImageBox }}
// //                                                     >
// //                                                         {/* eslint-disable-next-line @next/next/no-img-element */}
// //                                                         <img
// //                                                             src={currentImage(item)}
// //                                                             alt={formData[f("image_alt")] || item.defaultAlt}
// //                                                             style={{ maxHeight: pvImageBox, maxWidth: "100%", objectFit: "contain" }}
// //                                                         />
// //                                                     </div>
// //                                                     <input
// //                                                         type="file"
// //                                                         className="form-control"
// //                                                         accept="image/webp"
// //                                                         onChange={(e) => handleImagePick(k, e.target.files[0], e.target)}
// //                                                     />
// //                                                     <input
// //                                                         type="text"
// //                                                         className="form-control mt-2"
// //                                                         value={formData[f("image_alt")]}
// //                                                         onChange={(e) => setField(f("image_alt"), e.target.value)}
// //                                                         placeholder={`Image alt text, e.g. ${item.defaultAlt} interior design`}
// //                                                         maxLength={125}
// //                                                     />

// //                                                     <div className="row g-2 mt-1 align-items-center">
// //                                                         <div className="col-6">
// //                                                             <label className="form-label mb-0" style={{ fontSize: 12, fontWeight: 600 }}>
// //                                                                 {IMAGE_SIZE.label}
// //                                                             </label>
// //                                                         </div>
// //                                                         <div className="col-6">
// //                                                             <input
// //                                                                 type="number"
// //                                                                 className="form-control"
// //                                                                 min={IMAGE_SIZE.min}
// //                                                                 max={IMAGE_SIZE.max}
// //                                                                 step={1}
// //                                                                 value={formData[f(IMAGE_SIZE.suffix)]}
// //                                                                 placeholder="100 (default)"
// //                                                                 onChange={(e) => setField(f(IMAGE_SIZE.suffix), e.target.value)}
// //                                                             />
// //                                                         </div>
// //                                                         <div className="col-12 text-muted" style={{ fontSize: 11 }}>
// //                                                             {IMAGE_SIZE.min}–{IMAGE_SIZE.max}% of the current image size. 100 = as it is now.
// //                                                         </div>
// //                                                     </div>

// //                                                     {(formData[f("image")] || imageFiles[k]) && (
// //                                                         <div className="form-check mt-2">
// //                                                             <input
// //                                                                 className="form-check-input"
// //                                                                 type="checkbox"
// //                                                                 id={`reset-${k}`}
// //                                                                 checked={!!resetFlags[k]}
// //                                                                 onChange={(e) => {
// //                                                                     const checked = e.target.checked;
// //                                                                     setResetFlags((prev) => ({ ...prev, [k]: checked }));
// //                                                                     if (checked) {
// //                                                                         setImageFiles((prev) => {
// //                                                                             const next = { ...prev };
// //                                                                             delete next[k];
// //                                                                             return next;
// //                                                                         });
// //                                                                         setPreviews((prev) => {
// //                                                                             const next = { ...prev };
// //                                                                             delete next[k];
// //                                                                             return next;
// //                                                                         });
// //                                                                     }
// //                                                                 }}
// //                                                             />
// //                                                             <label className="form-check-label" htmlFor={`reset-${k}`}>
// //                                                                 Go back to the default image
// //                                                             </label>
// //                                                         </div>
// //                                                     )}

// //                                                     {/* Sizes */}
// //                                                     <hr className="my-4" />
// //                                                     {sectionLabel("Sizes (px)", "Leave empty for default size")}
// //                                                     <div className="row g-2">
// //                                                         {SIZE_FIELDS.map((s) => (
// //                                                             <div className="col-4" key={s.suffix}>
// //                                                                 <label className="form-label mb-1" style={{ fontSize: 12, fontWeight: 600 }}>
// //                                                                     {s.label}
// //                                                                 </label>
// //                                                                 <input
// //                                                                     type="number"
// //                                                                     className="form-control"
// //                                                                     min={s.min}
// //                                                                     max={s.max}
// //                                                                     step={1}
// //                                                                     value={formData[f(s.suffix)]}
// //                                                                     placeholder="Default"
// //                                                                     onChange={(e) => setField(f(s.suffix), e.target.value)}
// //                                                                 />
// //                                                                 <div className="text-muted" style={{ fontSize: 11 }}>
// //                                                                     {s.min}–{s.max}
// //                                                                 </div>
// //                                                             </div>
// //                                                         ))}
// //                                                     </div>

// //                                                     <div className="d-flex flex-wrap gap-2 mt-3">
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-outline-secondary btn-sm"
// //                                                             onClick={() => resetCardSizes(k)}
// //                                                         >
// //                                                             Reset sizes
// //                                                         </button>
// //                                                         <button
// //                                                             type="button"
// //                                                             className="btn btn-outline-primary btn-sm"
// //                                                             onClick={() => applySizesToAll(k)}
// //                                                         >
// //                                                             Use these sizes for all cards
// //                                                         </button>
// //                                                     </div>

// //                                                     {/* Mini preview */}
// //                                                     <div className="border rounded-3 p-3 bg-light mt-3">
// //                                                         <div className="text-muted mb-1" style={{ fontSize: 11 }}>
// //                                                             Preview (approximate)
// //                                                         </div>
// //                                                         <PreviewTag className="text-center mb-2">
// //                                                             {formData[f("heading")] || item.label}
// //                                                         </PreviewTag>
// //                                                         <div className="d-flex flex-wrap justify-content-center" style={{ gap: "8px 14px" }}>
// //                                                             {["1BHK", "2BHK", "3BHK", "4BHK"].map((bhk) => (
// //                                                                 <span key={bhk} className="d-inline-flex align-items-center" style={{ gap: 6 }}>
// //                                                                     <input
// //                                                                         type="radio"
// //                                                                         readOnly
// //                                                                         style={{ width: pvRadio, height: pvRadio, margin: 0 }}
// //                                                                     />
// //                                                                     <span style={{ fontSize: pvLabel }}>{bhk}</span>
// //                                                                 </span>
// //                                                             ))}
// //                                                         </div>
// //                                                     </div>
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     );
// //                                 })}

// //                                 <div className="col-12 mt-5 text-end border-top pt-4">
// //                                     <button
// //                                         type="submit"
// //                                         className="btn btn-primary px-5 py-3 fw-bold rounded-pill"
// //                                         disabled={saving}
// //                                     >
// //                                         {saving ? "SAVING..." : "SAVE ESTIMATOR PAGE"}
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

// // export default CmsEstimatorHomePage;




// "use client";
// import React, { useState, useEffect } from "react";
// import ManageSeoButton from "@/app/components/ManageSeoButton";
// import { useSelector } from "react-redux";
// import dynamic from "next/dynamic";
// import { toast } from "react-toastify";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";

// const GrapesEditorComponent = dynamic(
//     () => import("../../components/GrapesEditorComponent"),
//     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// );

// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const MAX_IMAGE_BYTES = 200 * 1024; // 200 KB
// const ALLOWED_IMAGE_TYPES = ["image/webp"];

// // Same images the live page uses today, shown when no custom image is set.
// const HOME_TYPES = [
//     { key: "apartment", label: "Apartments", fallback: "/images/apartmen.jpeg", defaultAlt: "Apartment" },
//     { key: "villa", label: "Villa", fallback: "/images/vill.jpeg", defaultAlt: "Villa" },
//     { key: "flat", label: "Flat", fallback: "/images/vill.jpeg", defaultAlt: "flat" },
// ];

// // Size controls shown inside every card. Empty = keep the website's current default size.
// // min / max must match SIZE_FIELDS in estimator-home-page.service.ts
// const SIZE_FIELDS = [
//     { suffix: "bhk_label_size", label: "1BHK–4BHK text", min: 10, max: 40 },
//     { suffix: "bhk_radio_size", label: "1BHK–4BHK checkbox", min: 12, max: 48 },
//     { suffix: "check_size", label: "Top-left circle", min: 16, max: 64 },
// ];

// // Image size inside every card, in % of the current default image box (100 = as it is today).
// const IMAGE_SIZE = { suffix: "image_size", label: "Image size (%)", min: 50, max: 200 };
// const DEFAULT_IMAGE_BOX = 160; // px, same as the live page

// const PAGE_FIELDS = { heading: "", heading_tag: "h3", content: "" };

// const buildEmptyForm = () => {
//     const form = { ...PAGE_FIELDS };
//     HOME_TYPES.forEach(({ key }) => {
//         form[`${key}_heading`] = "";
//         form[`${key}_heading_tag`] = "h5";
//         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = ""));
//         form[`${key}_${IMAGE_SIZE.suffix}`] = "";
//         form[`${key}_image`] = null;
//         form[`${key}_image_alt`] = "";
//     });
//     return form;
// };

// const sizeToString = (v) => (v ? String(v) : "");

// const fromResponse = (data = {}) => {
//     const form = {
//         heading: data.heading || "Choose Your HOME",
//         heading_tag: HEADING_TAGS.includes(data.heading_tag) ? data.heading_tag : "h3",
//         content: data.content || "",
//     };
//     HOME_TYPES.forEach(({ key }) => {
//         form[`${key}_heading`] = data[`${key}_heading`] || "";
//         form[`${key}_heading_tag`] = HEADING_TAGS.includes(data[`${key}_heading_tag`])
//             ? data[`${key}_heading_tag`]
//             : "h5";
//         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = sizeToString(data[`${key}_${s.suffix}`])));
//         form[`${key}_${IMAGE_SIZE.suffix}`] = sizeToString(data[`${key}_${IMAGE_SIZE.suffix}`]);
//         form[`${key}_image`] = data[`${key}_image`] || null;
//         form[`${key}_image_alt`] = data[`${key}_image_alt`] || "";
//     });
//     return form;
// };

// const num = (v) => (Number(v) > 0 ? Number(v) : null);

// const CmsEstimatorHomePage = () => {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [formData, setFormData] = useState(buildEmptyForm());
//     const [imageFiles, setImageFiles] = useState({}); // { apartment: File, ... }
//     const [previews, setPreviews] = useState({}); // { apartment: blobUrl, ... }
//     const [resetFlags, setResetFlags] = useState({}); // { apartment: true, ... }

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const res = await api.get("/estimator-home-page");
//                 setFormData(fromResponse(res.data));
//             } catch (err) {
//                 toast.error("Failed to load estimator page settings.");
//                 setFormData(fromResponse({}));
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     const setField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

//     const handleImagePick = (key, file, inputEl) => {
//         if (!file) return;

//         if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
//             toast.error("Only .webp images are allowed.");
//             inputEl.value = "";
//             return;
//         }
//         if (file.size > MAX_IMAGE_BYTES) {
//             toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//             inputEl.value = "";
//             return;
//         }

//         if (previews[key]) URL.revokeObjectURL(previews[key]);

//         setImageFiles((prev) => ({ ...prev, [key]: file }));
//         setResetFlags((prev) => ({ ...prev, [key]: false }));
//         setPreviews((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
//     };

//     const resetCardSizes = (key) => {
//         setFormData((prev) => {
//             const next = { ...prev };
//             SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = ""));
//             next[`${key}_${IMAGE_SIZE.suffix}`] = "";
//             return next;
//         });
//     };

//     // Copy this card's three sizes to the other two cards
//     const applySizesToAll = (fromKey) => {
//         setFormData((prev) => {
//             const next = { ...prev };
//             HOME_TYPES.forEach(({ key }) => {
//                 SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = prev[`${fromKey}_${s.suffix}`]));
//                 next[`${key}_${IMAGE_SIZE.suffix}`] = prev[`${fromKey}_${IMAGE_SIZE.suffix}`];
//             });
//             return next;
//         });
//         toast.info("Sizes copied to all cards. Click Save to keep them.");
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!formData.heading.trim()) {
//             toast.error("Heading is required.");
//             return;
//         }

//         // Size fields: empty is allowed (= default), otherwise must be inside min..max
//         for (const item of HOME_TYPES) {
//             for (const s of [...SIZE_FIELDS, IMAGE_SIZE]) {
//                 const raw = String(formData[`${item.key}_${s.suffix}`] ?? "").trim();
//                 if (raw === "") continue;
//                 const n = Number(raw);
//                 if (!Number.isFinite(n) || n < s.min || n > s.max) {
//                     toast.error(
//                         `${item.label} card: "${s.label}" must be between ${s.min} and ${s.max} px (or leave empty for default).`
//                     );
//                     return;
//                 }
//             }
//         }

//         setSaving(true);

//         const data = new FormData();
//         data.append("heading", formData.heading.trim());
//         data.append("heading_tag", formData.heading_tag);
//         data.append("content", formData.content || "");

//         HOME_TYPES.forEach(({ key }) => {
//             data.append(`${key}_heading`, (formData[`${key}_heading`] || "").trim());
//             data.append(`${key}_heading_tag`, formData[`${key}_heading_tag`]);
//             SIZE_FIELDS.forEach((s) => data.append(`${key}_${s.suffix}`, String(formData[`${key}_${s.suffix}`] ?? "").trim()));
//             data.append(`${key}_${IMAGE_SIZE.suffix}`, String(formData[`${key}_${IMAGE_SIZE.suffix}`] ?? "").trim());
//             data.append(`${key}_image_alt`, formData[`${key}_image_alt`] || "");
//             if (imageFiles[key]) data.append(`${key}_image`, imageFiles[key]);
//             if (resetFlags[key]) data.append(`reset_${key}_image`, "true");
//         });

//         try {
//             const res = await api.patch("/estimator-home-page", data, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`,
//                     "Content-Type": "multipart/form-data",
//                 },
//             });
//             toast.success("Estimator page updated. The live page refreshes within a minute.");
//             setFormData(fromResponse(res.data));
//             setImageFiles({});
//             setPreviews({});
//             setResetFlags({});
//         } catch (err) {
//             toast.error(err?.response?.data?.message || "Error saving updates.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const currentImage = ({ key, fallback }) => {
//         if (previews[key]) return previews[key];
//         if (resetFlags[key]) return fallback;
//         return formData[`${key}_image`] || fallback;
//     };

//     const sectionLabel = (text, hint) => (
//         <div className="mb-2">
//             <div className="small fw-bold text-uppercase text-muted" style={{ letterSpacing: 0.5 }}>
//                 {text}
//             </div>
//             {hint && <div className="text-muted" style={{ fontSize: 12 }}>{hint}</div>}
//         </div>
//     );

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0 rounded-4">
//                     <div className="card-header bg-white py-4 border-bottom">
//                         <h2 className="h4 mb-0 fw-bold">Manage Estimator Page (Choose Your Home)</h2>
//                         <small className="text-muted">Page: /estimator-for-home</small>
//                         <div className="mt-2"><ManageSeoButton route="/estimator-for-home" /></div>
//                     </div>

//                     {loading ? (
//                         <p className="text-center p-5">Loading...</p>
//                     ) : (
//                         <div className="card-body p-4 p-md-5">
//                             <form onSubmit={handleSubmit} className="row g-4">
//                                 {/* ---------------- 1. Page heading ---------------- */}
//                                 <div className="col-12">
//                                     <h5 className="text-primary fw-bold">1. Heading</h5>
//                                 </div>

//                                 <div className="col-md-9">
//                                     <label className="form-label fw-bold">Heading text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value={formData.heading}
//                                         maxLength={255}
//                                         onChange={(e) => setField("heading", e.target.value)}
//                                         required
//                                     />
//                                     <small className="text-muted">
//                                         One normal heading. Type capital letters yourself where needed, e.g. Choose Your HOME.
//                                     </small>
//                                 </div>

//                                 <div className="col-md-3">
//                                     <label className="form-label fw-bold">Heading tag</label>
//                                     <select
//                                         className="form-select"
//                                         value={formData.heading_tag}
//                                         onChange={(e) => setField("heading_tag", e.target.value)}
//                                     >
//                                         {HEADING_TAGS.map((tag) => (
//                                             <option key={tag} value={tag}>
//                                                 {tag.toUpperCase()}
//                                             </option>
//                                         ))}
//                                     </select>
//                                     <small className="text-muted">Currently H3 on the live page.</small>
//                                 </div>

//                                 {/* ---------------- 2. Content ---------------- */}
//                                 <div className="col-12 mt-4">
//                                     <h5 className="text-primary fw-bold">2. Content (shown below the heading)</h5>
//                                 </div>

//                                 <div className="col-12">
//                                     <GrapesEditorComponent
//                                         pageData={formData.content}
//                                         setPageData={(val) => setFormData((prev) => ({ ...prev, content: val }))}
//                                     />
//                                     <small className="text-muted">Leave empty to show nothing under the heading.</small>
//                                 </div>

//                                 {/* ---------------- 3. Cards (everything for one card in one place) ---------------- */}
//                                 <div className="col-12 mt-5">
//                                     <h5 className="text-primary fw-bold">3. Home type cards</h5>
//                                     <small className="text-muted">
//                                         Each card has its own heading, image and sizes. Empty fields keep the current look. These
//                                         only change how the cards look, not how the calculator works.
//                                     </small>
//                                 </div>

//                                 {HOME_TYPES.map((item) => {
//                                     const k = item.key;
//                                     const f = (suffix) => `${k}_${suffix}`;
//                                     const pvLabel = num(formData[f("bhk_label_size")]) || 16;
//                                     const pvRadio = num(formData[f("bhk_radio_size")]) || 16;
//                                     const pvImageBox = Math.round((DEFAULT_IMAGE_BOX * (num(formData[f(IMAGE_SIZE.suffix)]) || 100)) / 100);
//                                     const PreviewTag = HEADING_TAGS.includes(formData[f("heading_tag")])
//                                         ? formData[f("heading_tag")]
//                                         : "h5";

//                                     return (
//                                         <div className="col-lg-4" key={k}>
//                                             <div className="card h-100 border rounded-4 shadow-sm">
//                                                 <div className="card-header fw-bold bg-light rounded-top-4">
//                                                     {item.label} card
//                                                 </div>

//                                                 <div className="card-body">
//                                                     {/* Heading + tag */}
//                                                     {sectionLabel("Heading")}
//                                                     <div className="row g-2 mb-4">
//                                                         <div className="col-8">
//                                                             <input
//                                                                 type="text"
//                                                                 className="form-control"
//                                                                 value={formData[f("heading")]}
//                                                                 maxLength={255}
//                                                                 placeholder={item.label}
//                                                                 onChange={(e) => setField(f("heading"), e.target.value)}
//                                                             />
//                                                         </div>
//                                                         <div className="col-4">
//                                                             <select
//                                                                 className="form-select"
//                                                                 value={formData[f("heading_tag")]}
//                                                                 onChange={(e) => setField(f("heading_tag"), e.target.value)}
//                                                                 aria-label={`${item.label} heading tag`}
//                                                             >
//                                                                 {HEADING_TAGS.map((tag) => (
//                                                                     <option key={tag} value={tag}>
//                                                                         {tag.toUpperCase()}
//                                                                     </option>
//                                                                 ))}
//                                                             </select>
//                                                         </div>
//                                                         <div className="col-12 text-muted" style={{ fontSize: 12 }}>
//                                                             Empty heading = default text. Live page uses H5 today.
//                                                         </div>
//                                                     </div>

//                                                     {/* Image */}
//                                                     {sectionLabel("Image", ".webp only, max 200 KB")}
//                                                     <div
//                                                         className="mb-2 d-flex align-items-center justify-content-center bg-light rounded"
//                                                         style={{ height: pvImageBox }}
//                                                     >
//                                                         {/* eslint-disable-next-line @next/next/no-img-element */}
//                                                         <img
//                                                             src={currentImage(item)}
//                                                             alt={formData[f("image_alt")] || item.defaultAlt}
//                                                             style={{ maxHeight: pvImageBox, maxWidth: "100%", objectFit: "contain" }}
//                                                         />
//                                                     </div>
//                                                     <input
//                                                         type="file"
//                                                         className="form-control"
//                                                         accept="image/webp"
//                                                         onChange={(e) => handleImagePick(k, e.target.files[0], e.target)}
//                                                     />
//                                                     <input
//                                                         type="text"
//                                                         className="form-control mt-2"
//                                                         value={formData[f("image_alt")]}
//                                                         onChange={(e) => setField(f("image_alt"), e.target.value)}
//                                                         placeholder={`Image alt text, e.g. ${item.defaultAlt} interior design`}
//                                                         maxLength={125}
//                                                     />

//                                                     <div className="row g-2 mt-1 align-items-center">
//                                                         <div className="col-6">
//                                                             <label className="form-label mb-0" style={{ fontSize: 12, fontWeight: 600 }}>
//                                                                 {IMAGE_SIZE.label}
//                                                             </label>
//                                                         </div>
//                                                         <div className="col-6">
//                                                             <input
//                                                                 type="number"
//                                                                 className="form-control"
//                                                                 min={IMAGE_SIZE.min}
//                                                                 max={IMAGE_SIZE.max}
//                                                                 step={1}
//                                                                 value={formData[f(IMAGE_SIZE.suffix)]}
//                                                                 placeholder="100 (default)"
//                                                                 onChange={(e) => setField(f(IMAGE_SIZE.suffix), e.target.value)}
//                                                             />
//                                                         </div>
//                                                         <div className="col-12 text-muted" style={{ fontSize: 11 }}>
//                                                             {IMAGE_SIZE.min}–{IMAGE_SIZE.max}% of the current image size. 100 = as it is now.
//                                                         </div>
//                                                     </div>

//                                                     {(formData[f("image")] || imageFiles[k]) && (
//                                                         <div className="form-check mt-2">
//                                                             <input
//                                                                 className="form-check-input"
//                                                                 type="checkbox"
//                                                                 id={`reset-${k}`}
//                                                                 checked={!!resetFlags[k]}
//                                                                 onChange={(e) => {
//                                                                     const checked = e.target.checked;
//                                                                     setResetFlags((prev) => ({ ...prev, [k]: checked }));
//                                                                     if (checked) {
//                                                                         setImageFiles((prev) => {
//                                                                             const next = { ...prev };
//                                                                             delete next[k];
//                                                                             return next;
//                                                                         });
//                                                                         setPreviews((prev) => {
//                                                                             const next = { ...prev };
//                                                                             delete next[k];
//                                                                             return next;
//                                                                         });
//                                                                     }
//                                                                 }}
//                                                             />
//                                                             <label className="form-check-label" htmlFor={`reset-${k}`}>
//                                                                 Go back to the default image
//                                                             </label>
//                                                         </div>
//                                                     )}

//                                                     {/* Sizes */}
//                                                     <hr className="my-4" />
//                                                     {sectionLabel("Sizes (px)", "Leave empty for default size")}
//                                                     <div className="row g-2">
//                                                         {SIZE_FIELDS.map((s) => (
//                                                             <div className="col-4" key={s.suffix}>
//                                                                 <label className="form-label mb-1" style={{ fontSize: 12, fontWeight: 600 }}>
//                                                                     {s.label}
//                                                                 </label>
//                                                                 <input
//                                                                     type="number"
//                                                                     className="form-control"
//                                                                     min={s.min}
//                                                                     max={s.max}
//                                                                     step={1}
//                                                                     value={formData[f(s.suffix)]}
//                                                                     placeholder="Default"
//                                                                     onChange={(e) => setField(f(s.suffix), e.target.value)}
//                                                                 />
//                                                                 <div className="text-muted" style={{ fontSize: 11 }}>
//                                                                     {s.min}–{s.max}
//                                                                 </div>
//                                                             </div>
//                                                         ))}
//                                                     </div>

//                                                     <div className="d-flex flex-wrap gap-2 mt-3">
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-outline-secondary btn-sm"
//                                                             onClick={() => resetCardSizes(k)}
//                                                         >
//                                                             Reset sizes
//                                                         </button>
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-outline-primary btn-sm"
//                                                             onClick={() => applySizesToAll(k)}
//                                                         >
//                                                             Use these sizes for all cards
//                                                         </button>
//                                                     </div>

//                                                     {/* Mini preview */}
//                                                     <div className="border rounded-3 p-3 bg-light mt-3">
//                                                         <div className="text-muted mb-1" style={{ fontSize: 11 }}>
//                                                             Preview (approximate)
//                                                         </div>
//                                                         <PreviewTag className="text-center mb-2">
//                                                             {formData[f("heading")] || item.label}
//                                                         </PreviewTag>
//                                                         <div className="d-flex flex-wrap justify-content-center" style={{ gap: "8px 14px" }}>
//                                                             {["1BHK", "2BHK", "3BHK", "4BHK"].map((bhk) => (
//                                                                 <span key={bhk} className="d-inline-flex align-items-center" style={{ gap: 6 }}>
//                                                                     <input
//                                                                         type="radio"
//                                                                         readOnly
//                                                                         style={{ width: pvRadio, height: pvRadio, margin: 0 }}
//                                                                     />
//                                                                     <span style={{ fontSize: pvLabel }}>{bhk}</span>
//                                                                 </span>
//                                                             ))}
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     );
//                                 })}

//                                 <div className="col-12 mt-5 text-end border-top pt-4">
//                                     <button
//                                         type="submit"
//                                         className="btn btn-primary px-5 py-3 fw-bold rounded-pill"
//                                         disabled={saving}
//                                     >
//                                         {saving ? "SAVING..." : "SAVE ESTIMATOR PAGE"}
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

// export default CmsEstimatorHomePage;




// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import dynamic from "next/dynamic";
// import { toast } from "react-toastify";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";

// const GrapesEditorComponent = dynamic(
//     () => import("../../components/GrapesEditorComponent"),
//     { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
// );

// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
// const ALLOWED_IMAGE_TYPES = ["image/webp", "image/jpeg", "image/png", "image/avif"];

// // Same images the live page uses today, shown when no custom image is set.
// const HOME_TYPES = [
//     { key: "apartment", label: "Apartments", fallback: "/images/apartmen.jpeg", defaultAlt: "Apartment" },
//     { key: "villa", label: "Villa", fallback: "/images/vill.jpeg", defaultAlt: "Villa" },
//     { key: "flat", label: "Flat", fallback: "/images/vill.jpeg", defaultAlt: "flat" },
// ];

// // Size controls shown inside every card. Empty = keep the website's current default size.
// // min / max must match SIZE_FIELDS in estimator-home-page.service.ts
// const SIZE_FIELDS = [
//     { suffix: "bhk_label_size", label: "1BHK–4BHK text", min: 10, max: 40 },
//     { suffix: "bhk_radio_size", label: "1BHK–4BHK checkbox", min: 12, max: 48 },
//     { suffix: "check_size", label: "Top-left circle", min: 16, max: 64 },
// ];

// // Image size inside every card, in % of the current default image box (100 = as it is today).
// const IMAGE_SIZE = { suffix: "image_size", label: "Image size (%)", min: 50, max: 200 };
// const DEFAULT_IMAGE_BOX = 160; // px, same as the live page

// const PAGE_FIELDS = { heading: "", heading_tag: "h3", content: "" };

// const buildEmptyForm = () => {
//     const form = { ...PAGE_FIELDS };
//     HOME_TYPES.forEach(({ key }) => {
//         form[`${key}_heading`] = "";
//         form[`${key}_heading_tag`] = "h5";
//         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = ""));
//         form[`${key}_${IMAGE_SIZE.suffix}`] = "";
//         form[`${key}_image`] = null;
//         form[`${key}_image_alt`] = "";
//     });
//     return form;
// };

// const sizeToString = (v) => (v ? String(v) : "");

// const fromResponse = (data = {}) => {
//     const form = {
//         heading: data.heading || "Choose Your HOME",
//         heading_tag: HEADING_TAGS.includes(data.heading_tag) ? data.heading_tag : "h3",
//         content: data.content || "",
//     };
//     HOME_TYPES.forEach(({ key }) => {
//         form[`${key}_heading`] = data[`${key}_heading`] || "";
//         form[`${key}_heading_tag`] = HEADING_TAGS.includes(data[`${key}_heading_tag`])
//             ? data[`${key}_heading_tag`]
//             : "h5";
//         SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = sizeToString(data[`${key}_${s.suffix}`])));
//         form[`${key}_${IMAGE_SIZE.suffix}`] = sizeToString(data[`${key}_${IMAGE_SIZE.suffix}`]);
//         form[`${key}_image`] = data[`${key}_image`] || null;
//         form[`${key}_image_alt`] = data[`${key}_image_alt`] || "";
//     });
//     return form;
// };

// const num = (v) => (Number(v) > 0 ? Number(v) : null);

// const CmsEstimatorHomePage = () => {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [formData, setFormData] = useState(buildEmptyForm());
//     const [imageFiles, setImageFiles] = useState({}); // { apartment: File, ... }
//     const [previews, setPreviews] = useState({}); // { apartment: blobUrl, ... }
//     const [resetFlags, setResetFlags] = useState({}); // { apartment: true, ... }

//     useEffect(() => {
//         const fetchSettings = async () => {
//             try {
//                 const res = await api.get("/estimator-home-page");
//                 setFormData(fromResponse(res.data));
//             } catch (err) {
//                 toast.error("Failed to load estimator page settings.");
//                 setFormData(fromResponse({}));
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchSettings();
//     }, []);

//     const setField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

//     const handleImagePick = (key, file, inputEl) => {
//         if (!file) return;

//         if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
//             toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
//             inputEl.value = "";
//             return;
//         }
//         if (file.size > MAX_IMAGE_BYTES) {
//             toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
//             inputEl.value = "";
//             return;
//         }

//         if (previews[key]) URL.revokeObjectURL(previews[key]);

//         setImageFiles((prev) => ({ ...prev, [key]: file }));
//         setResetFlags((prev) => ({ ...prev, [key]: false }));
//         setPreviews((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
//     };

//     const resetCardSizes = (key) => {
//         setFormData((prev) => {
//             const next = { ...prev };
//             SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = ""));
//             next[`${key}_${IMAGE_SIZE.suffix}`] = "";
//             return next;
//         });
//     };

//     // Copy this card's three sizes to the other two cards
//     const applySizesToAll = (fromKey) => {
//         setFormData((prev) => {
//             const next = { ...prev };
//             HOME_TYPES.forEach(({ key }) => {
//                 SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = prev[`${fromKey}_${s.suffix}`]));
//                 next[`${key}_${IMAGE_SIZE.suffix}`] = prev[`${fromKey}_${IMAGE_SIZE.suffix}`];
//             });
//             return next;
//         });
//         toast.info("Sizes copied to all cards. Click Save to keep them.");
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!formData.heading.trim()) {
//             toast.error("Heading is required.");
//             return;
//         }

//         // Size fields: empty is allowed (= default), otherwise must be inside min..max
//         for (const item of HOME_TYPES) {
//             for (const s of [...SIZE_FIELDS, IMAGE_SIZE]) {
//                 const raw = String(formData[`${item.key}_${s.suffix}`] ?? "").trim();
//                 if (raw === "") continue;
//                 const n = Number(raw);
//                 if (!Number.isFinite(n) || n < s.min || n > s.max) {
//                     toast.error(
//                         `${item.label} card: "${s.label}" must be between ${s.min} and ${s.max} px (or leave empty for default).`
//                     );
//                     return;
//                 }
//             }
//         }

//         setSaving(true);

//         const data = new FormData();
//         data.append("heading", formData.heading.trim());
//         data.append("heading_tag", formData.heading_tag);
//         data.append("content", formData.content || "");

//         HOME_TYPES.forEach(({ key }) => {
//             data.append(`${key}_heading`, (formData[`${key}_heading`] || "").trim());
//             data.append(`${key}_heading_tag`, formData[`${key}_heading_tag`]);
//             SIZE_FIELDS.forEach((s) => data.append(`${key}_${s.suffix}`, String(formData[`${key}_${s.suffix}`] ?? "").trim()));
//             data.append(`${key}_${IMAGE_SIZE.suffix}`, String(formData[`${key}_${IMAGE_SIZE.suffix}`] ?? "").trim());
//             data.append(`${key}_image_alt`, formData[`${key}_image_alt`] || "");
//             if (imageFiles[key]) data.append(`${key}_image`, imageFiles[key]);
//             if (resetFlags[key]) data.append(`reset_${key}_image`, "true");
//         });

//         try {
//             const res = await api.patch("/estimator-home-page", data, {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`,
//                     "Content-Type": "multipart/form-data",
//                 },
//             });
//             toast.success("Estimator page updated. The live page refreshes within a minute.");
//             setFormData(fromResponse(res.data));
//             setImageFiles({});
//             setPreviews({});
//             setResetFlags({});
//         } catch (err) {
//             toast.error(err?.response?.data?.message || "Error saving updates.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const currentImage = ({ key, fallback }) => {
//         if (previews[key]) return previews[key];
//         if (resetFlags[key]) return fallback;
//         return formData[`${key}_image`] || fallback;
//     };

//     const sectionLabel = (text, hint) => (
//         <div className="mb-2">
//             <div className="small fw-bold text-uppercase text-muted" style={{ letterSpacing: 0.5 }}>
//                 {text}
//             </div>
//             {hint && <div className="text-muted" style={{ fontSize: 12 }}>{hint}</div>}
//         </div>
//     );

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="card shadow-sm border-0 rounded-4">
//                     <div className="card-header bg-white py-4 border-bottom">
//                         <h2 className="h4 mb-0 fw-bold">Manage Estimator Page (Choose Your Home)</h2>
//                         <small className="text-muted">Page: /estimator-for-home</small>
//                     </div>

//                     {loading ? (
//                         <p className="text-center p-5">Loading...</p>
//                     ) : (
//                         <div className="card-body p-4 p-md-5">
//                             <form onSubmit={handleSubmit} className="row g-4">
//                                 {/* ---------------- 1. Page heading ---------------- */}
//                                 <div className="col-12">
//                                     <h5 className="text-primary fw-bold">1. Heading</h5>
//                                 </div>

//                                 <div className="col-md-9">
//                                     <label className="form-label fw-bold">Heading text</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value={formData.heading}
//                                         maxLength={255}
//                                         onChange={(e) => setField("heading", e.target.value)}
//                                         required
//                                     />
//                                     <small className="text-muted">
//                                         One normal heading. Type capital letters yourself where needed, e.g. Choose Your HOME.
//                                     </small>
//                                 </div>

//                                 <div className="col-md-3">
//                                     <label className="form-label fw-bold">Heading tag</label>
//                                     <select
//                                         className="form-select"
//                                         value={formData.heading_tag}
//                                         onChange={(e) => setField("heading_tag", e.target.value)}
//                                     >
//                                         {HEADING_TAGS.map((tag) => (
//                                             <option key={tag} value={tag}>
//                                                 {tag.toUpperCase()}
//                                             </option>
//                                         ))}
//                                     </select>
//                                     <small className="text-muted">Currently H3 on the live page.</small>
//                                 </div>

//                                 {/* ---------------- 2. Content ---------------- */}
//                                 <div className="col-12 mt-4">
//                                     <h5 className="text-primary fw-bold">2. Content (shown below the heading)</h5>
//                                 </div>

//                                 <div className="col-12">
//                                     <GrapesEditorComponent
//                                         pageData={formData.content}
//                                         setPageData={(val) => setFormData((prev) => ({ ...prev, content: val }))}
//                                     />
//                                     <small className="text-muted">Leave empty to show nothing under the heading.</small>
//                                 </div>

//                                 {/* ---------------- 3. Cards (everything for one card in one place) ---------------- */}
//                                 <div className="col-12 mt-5">
//                                     <h5 className="text-primary fw-bold">3. Home type cards</h5>
//                                     <small className="text-muted">
//                                         Each card has its own heading, image and sizes. Empty fields keep the current look. These
//                                         only change how the cards look, not how the calculator works.
//                                     </small>
//                                 </div>

//                                 {HOME_TYPES.map((item) => {
//                                     const k = item.key;
//                                     const f = (suffix) => `${k}_${suffix}`;
//                                     const pvLabel = num(formData[f("bhk_label_size")]) || 16;
//                                     const pvRadio = num(formData[f("bhk_radio_size")]) || 16;
//                                     const pvImageBox = Math.round((DEFAULT_IMAGE_BOX * (num(formData[f(IMAGE_SIZE.suffix)]) || 100)) / 100);
//                                     const PreviewTag = HEADING_TAGS.includes(formData[f("heading_tag")])
//                                         ? formData[f("heading_tag")]
//                                         : "h5";

//                                     return (
//                                         <div className="col-lg-4" key={k}>
//                                             <div className="card h-100 border rounded-4 shadow-sm">
//                                                 <div className="card-header fw-bold bg-light rounded-top-4">
//                                                     {item.label} card
//                                                 </div>

//                                                 <div className="card-body">
//                                                     {/* Heading + tag */}
//                                                     {sectionLabel("Heading")}
//                                                     <div className="row g-2 mb-4">
//                                                         <div className="col-8">
//                                                             <input
//                                                                 type="text"
//                                                                 className="form-control"
//                                                                 value={formData[f("heading")]}
//                                                                 maxLength={255}
//                                                                 placeholder={item.label}
//                                                                 onChange={(e) => setField(f("heading"), e.target.value)}
//                                                             />
//                                                         </div>
//                                                         <div className="col-4">
//                                                             <select
//                                                                 className="form-select"
//                                                                 value={formData[f("heading_tag")]}
//                                                                 onChange={(e) => setField(f("heading_tag"), e.target.value)}
//                                                                 aria-label={`${item.label} heading tag`}
//                                                             >
//                                                                 {HEADING_TAGS.map((tag) => (
//                                                                     <option key={tag} value={tag}>
//                                                                         {tag.toUpperCase()}
//                                                                     </option>
//                                                                 ))}
//                                                             </select>
//                                                         </div>
//                                                         <div className="col-12 text-muted" style={{ fontSize: 12 }}>
//                                                             Empty heading = default text. Live page uses H5 today.
//                                                         </div>
//                                                     </div>

//                                                     {/* Image */}
//                                                     {sectionLabel("Image", "JPG, PNG or WebP, max 1 MB")}
//                                                     <div
//                                                         className="mb-2 d-flex align-items-center justify-content-center bg-light rounded"
//                                                         style={{ height: pvImageBox }}
//                                                     >
//                                                         {/* eslint-disable-next-line @next/next/no-img-element */}
//                                                         <img
//                                                             src={currentImage(item)}
//                                                             alt={formData[f("image_alt")] || item.defaultAlt}
//                                                             style={{ maxHeight: pvImageBox, maxWidth: "100%", objectFit: "contain" }}
//                                                         />
//                                                     </div>
//                                                     <input
//                                                         type="file"
//                                                         className="form-control"
//                                                         accept="image/jpeg,image/png,image/webp,image/avif"
//                                                         onChange={(e) => handleImagePick(k, e.target.files[0], e.target)}
//                                                     />
//                                                     <input
//                                                         type="text"
//                                                         className="form-control mt-2"
//                                                         value={formData[f("image_alt")]}
//                                                         onChange={(e) => setField(f("image_alt"), e.target.value)}
//                                                         placeholder={`Image alt text, e.g. ${item.defaultAlt} interior design`}
//                                                         maxLength={125}
//                                                     />

//                                                     <div className="row g-2 mt-1 align-items-center">
//                                                         <div className="col-6">
//                                                             <label className="form-label mb-0" style={{ fontSize: 12, fontWeight: 600 }}>
//                                                                 {IMAGE_SIZE.label}
//                                                             </label>
//                                                         </div>
//                                                         <div className="col-6">
//                                                             <input
//                                                                 type="number"
//                                                                 className="form-control"
//                                                                 min={IMAGE_SIZE.min}
//                                                                 max={IMAGE_SIZE.max}
//                                                                 step={1}
//                                                                 value={formData[f(IMAGE_SIZE.suffix)]}
//                                                                 placeholder="100 (default)"
//                                                                 onChange={(e) => setField(f(IMAGE_SIZE.suffix), e.target.value)}
//                                                             />
//                                                         </div>
//                                                         <div className="col-12 text-muted" style={{ fontSize: 11 }}>
//                                                             {IMAGE_SIZE.min}–{IMAGE_SIZE.max}% of the current image size. 100 = as it is now.
//                                                         </div>
//                                                     </div>

//                                                     {(formData[f("image")] || imageFiles[k]) && (
//                                                         <div className="form-check mt-2">
//                                                             <input
//                                                                 className="form-check-input"
//                                                                 type="checkbox"
//                                                                 id={`reset-${k}`}
//                                                                 checked={!!resetFlags[k]}
//                                                                 onChange={(e) => {
//                                                                     const checked = e.target.checked;
//                                                                     setResetFlags((prev) => ({ ...prev, [k]: checked }));
//                                                                     if (checked) {
//                                                                         setImageFiles((prev) => {
//                                                                             const next = { ...prev };
//                                                                             delete next[k];
//                                                                             return next;
//                                                                         });
//                                                                         setPreviews((prev) => {
//                                                                             const next = { ...prev };
//                                                                             delete next[k];
//                                                                             return next;
//                                                                         });
//                                                                     }
//                                                                 }}
//                                                             />
//                                                             <label className="form-check-label" htmlFor={`reset-${k}`}>
//                                                                 Go back to the default image
//                                                             </label>
//                                                         </div>
//                                                     )}

//                                                     {/* Sizes */}
//                                                     <hr className="my-4" />
//                                                     {sectionLabel("Sizes (px)", "Leave empty for default size")}
//                                                     <div className="row g-2">
//                                                         {SIZE_FIELDS.map((s) => (
//                                                             <div className="col-4" key={s.suffix}>
//                                                                 <label className="form-label mb-1" style={{ fontSize: 12, fontWeight: 600 }}>
//                                                                     {s.label}
//                                                                 </label>
//                                                                 <input
//                                                                     type="number"
//                                                                     className="form-control"
//                                                                     min={s.min}
//                                                                     max={s.max}
//                                                                     step={1}
//                                                                     value={formData[f(s.suffix)]}
//                                                                     placeholder="Default"
//                                                                     onChange={(e) => setField(f(s.suffix), e.target.value)}
//                                                                 />
//                                                                 <div className="text-muted" style={{ fontSize: 11 }}>
//                                                                     {s.min}–{s.max}
//                                                                 </div>
//                                                             </div>
//                                                         ))}
//                                                     </div>

//                                                     <div className="d-flex flex-wrap gap-2 mt-3">
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-outline-secondary btn-sm"
//                                                             onClick={() => resetCardSizes(k)}
//                                                         >
//                                                             Reset sizes
//                                                         </button>
//                                                         <button
//                                                             type="button"
//                                                             className="btn btn-outline-primary btn-sm"
//                                                             onClick={() => applySizesToAll(k)}
//                                                         >
//                                                             Use these sizes for all cards
//                                                         </button>
//                                                     </div>

//                                                     {/* Mini preview */}
//                                                     <div className="border rounded-3 p-3 bg-light mt-3">
//                                                         <div className="text-muted mb-1" style={{ fontSize: 11 }}>
//                                                             Preview (approximate)
//                                                         </div>
//                                                         <PreviewTag className="text-center mb-2">
//                                                             {formData[f("heading")] || item.label}
//                                                         </PreviewTag>
//                                                         <div className="d-flex flex-wrap justify-content-center" style={{ gap: "8px 14px" }}>
//                                                             {["1BHK", "2BHK", "3BHK", "4BHK"].map((bhk) => (
//                                                                 <span key={bhk} className="d-inline-flex align-items-center" style={{ gap: 6 }}>
//                                                                     <input
//                                                                         type="radio"
//                                                                         readOnly
//                                                                         style={{ width: pvRadio, height: pvRadio, margin: 0 }}
//                                                                     />
//                                                                     <span style={{ fontSize: pvLabel }}>{bhk}</span>
//                                                                 </span>
//                                                             ))}
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     );
//                                 })}

//                                 <div className="col-12 mt-5 text-end border-top pt-4">
//                                     <button
//                                         type="submit"
//                                         className="btn btn-primary px-5 py-3 fw-bold rounded-pill"
//                                         disabled={saving}
//                                     >
//                                         {saving ? "SAVING..." : "SAVE ESTIMATOR PAGE"}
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

// export default CmsEstimatorHomePage;




"use client";
import React, { useState, useEffect } from "react";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import { useSelector } from "react-redux";
import dynamic from "next/dynamic";
import { toast } from "react-toastify";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";

const GrapesEditorComponent = dynamic(
    () => import("../../components/GrapesEditorComponent"),
    { ssr: false, loading: () => <div className="text-muted">Loading editor...</div> }
);

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB - the server converts to WebP and compresses under 200 KB
const ALLOWED_IMAGE_TYPES = ["image/webp", "image/jpeg", "image/png", "image/avif"];

// Same images the live page uses today, shown when no custom image is set.
const HOME_TYPES = [
    { key: "apartment", label: "Apartments", fallback: "/images/apartmen.jpeg", defaultAlt: "Apartment" },
    { key: "villa", label: "Villa", fallback: "/images/vill.jpeg", defaultAlt: "Villa" },
    { key: "flat", label: "Flat", fallback: "/images/vill.jpeg", defaultAlt: "flat" },
];

// Size controls shown inside every card. Empty = keep the website's current default size.
// min / max must match SIZE_FIELDS in estimator-home-page.service.ts
const SIZE_FIELDS = [
    { suffix: "bhk_label_size", label: "1BHK–4BHK text", min: 10, max: 40 },
    { suffix: "bhk_radio_size", label: "1BHK–4BHK checkbox", min: 12, max: 48 },
    { suffix: "check_size", label: "Top-left circle", min: 16, max: 64 },
];

// Image size inside every card, in % of the current default image box (100 = as it is today).
const IMAGE_SIZE = { suffix: "image_size", label: "Image size (%)", min: 50, max: 200 };
const DEFAULT_IMAGE_BOX = 160; // px, same as the live page

const PAGE_FIELDS = { heading: "", heading_tag: "h3", content: "" };

const buildEmptyForm = () => {
    const form = { ...PAGE_FIELDS };
    HOME_TYPES.forEach(({ key }) => {
        form[`${key}_heading`] = "";
        form[`${key}_heading_tag`] = "h5";
        SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = ""));
        form[`${key}_${IMAGE_SIZE.suffix}`] = "";
        form[`${key}_image`] = null;
        form[`${key}_image_alt`] = "";
    });
    return form;
};

const sizeToString = (v) => (v ? String(v) : "");

const fromResponse = (data = {}) => {
    const form = {
        heading: data.heading || "Choose Your HOME",
        heading_tag: HEADING_TAGS.includes(data.heading_tag) ? data.heading_tag : "h3",
        content: data.content || "",
    };
    HOME_TYPES.forEach(({ key }) => {
        form[`${key}_heading`] = data[`${key}_heading`] || "";
        form[`${key}_heading_tag`] = HEADING_TAGS.includes(data[`${key}_heading_tag`])
            ? data[`${key}_heading_tag`]
            : "h5";
        SIZE_FIELDS.forEach((s) => (form[`${key}_${s.suffix}`] = sizeToString(data[`${key}_${s.suffix}`])));
        form[`${key}_${IMAGE_SIZE.suffix}`] = sizeToString(data[`${key}_${IMAGE_SIZE.suffix}`]);
        form[`${key}_image`] = data[`${key}_image`] || null;
        form[`${key}_image_alt`] = data[`${key}_image_alt`] || "";
    });
    return form;
};

const num = (v) => (Number(v) > 0 ? Number(v) : null);

const CmsEstimatorHomePage = () => {
    const authToken = useSelector((state) => state.auth.authToken);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState(buildEmptyForm());
    const [imageFiles, setImageFiles] = useState({}); // { apartment: File, ... }
    const [previews, setPreviews] = useState({}); // { apartment: blobUrl, ... }
    const [resetFlags, setResetFlags] = useState({}); // { apartment: true, ... }

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await api.get("/estimator-home-page");
                setFormData(fromResponse(res.data));
            } catch (err) {
                toast.error("Failed to load estimator page settings.");
                setFormData(fromResponse({}));
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const setField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

    const handleImagePick = (key, file, inputEl) => {
        if (!file) return;

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            toast.error("Only JPG, PNG, WebP or AVIF images are allowed.");
            inputEl.value = "";
            return;
        }
        if (file.size > MAX_IMAGE_BYTES) {
            toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`);
            inputEl.value = "";
            return;
        }

        if (previews[key]) URL.revokeObjectURL(previews[key]);

        setImageFiles((prev) => ({ ...prev, [key]: file }));
        setResetFlags((prev) => ({ ...prev, [key]: false }));
        setPreviews((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
    };

    const resetCardSizes = (key) => {
        setFormData((prev) => {
            const next = { ...prev };
            SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = ""));
            next[`${key}_${IMAGE_SIZE.suffix}`] = "";
            return next;
        });
    };

    // Copy this card's three sizes to the other two cards
    const applySizesToAll = (fromKey) => {
        setFormData((prev) => {
            const next = { ...prev };
            HOME_TYPES.forEach(({ key }) => {
                SIZE_FIELDS.forEach((s) => (next[`${key}_${s.suffix}`] = prev[`${fromKey}_${s.suffix}`]));
                next[`${key}_${IMAGE_SIZE.suffix}`] = prev[`${fromKey}_${IMAGE_SIZE.suffix}`];
            });
            return next;
        });
        toast.info("Sizes copied to all cards. Click Save to keep them.");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.heading.trim()) {
            toast.error("Heading is required.");
            return;
        }

        // Size fields: empty is allowed (= default), otherwise must be inside min..max
        for (const item of HOME_TYPES) {
            for (const s of [...SIZE_FIELDS, IMAGE_SIZE]) {
                const raw = String(formData[`${item.key}_${s.suffix}`] ?? "").trim();
                if (raw === "") continue;
                const n = Number(raw);
                if (!Number.isFinite(n) || n < s.min || n > s.max) {
                    toast.error(
                        `${item.label} card: "${s.label}" must be between ${s.min} and ${s.max} px (or leave empty for default).`
                    );
                    return;
                }
            }
        }

        setSaving(true);

        const data = new FormData();
        data.append("heading", formData.heading.trim());
        data.append("heading_tag", formData.heading_tag);
        data.append("content", formData.content || "");

        HOME_TYPES.forEach(({ key }) => {
            data.append(`${key}_heading`, (formData[`${key}_heading`] || "").trim());
            data.append(`${key}_heading_tag`, formData[`${key}_heading_tag`]);
            SIZE_FIELDS.forEach((s) => data.append(`${key}_${s.suffix}`, String(formData[`${key}_${s.suffix}`] ?? "").trim()));
            data.append(`${key}_${IMAGE_SIZE.suffix}`, String(formData[`${key}_${IMAGE_SIZE.suffix}`] ?? "").trim());
            data.append(`${key}_image_alt`, formData[`${key}_image_alt`] || "");
            if (imageFiles[key]) data.append(`${key}_image`, imageFiles[key]);
            if (resetFlags[key]) data.append(`reset_${key}_image`, "true");
        });

        try {
            const res = await api.patch("/estimator-home-page", data, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                    "Content-Type": "multipart/form-data",
                },
            });
            toast.success("Estimator page updated. The live page refreshes within a minute.");
            setFormData(fromResponse(res.data));
            setImageFiles({});
            setPreviews({});
            setResetFlags({});
        } catch (err) {
            toast.error(err?.response?.data?.message || "Error saving updates.");
        } finally {
            setSaving(false);
        }
    };

    const currentImage = ({ key, fallback }) => {
        if (previews[key]) return previews[key];
        if (resetFlags[key]) return fallback;
        return formData[`${key}_image`] || fallback;
    };

    const sectionLabel = (text, hint) => (
        <div className="mb-2">
            <div className="small fw-bold text-uppercase text-muted" style={{ letterSpacing: 0.5 }}>
                {text}
            </div>
            {hint && <div className="text-muted" style={{ fontSize: 12 }}>{hint}</div>}
        </div>
    );

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-4 border-bottom">
                        <h2 className="h4 mb-0 fw-bold">Manage Estimator Page (Choose Your Home)</h2>
                        <small className="text-muted">Page: /estimator-for-home</small>
                        <div className="mt-2"><ManageSeoButton route="/estimator-for-home" /></div>
                    </div>

                    {loading ? (
                        <p className="text-center p-5">Loading...</p>
                    ) : (
                        <div className="card-body p-4 p-md-5">
                            <form onSubmit={handleSubmit} className="row g-4">
                                {/* ---------------- 1. Page heading ---------------- */}
                                <div className="col-12">
                                    <h5 className="text-primary fw-bold">1. Heading</h5>
                                </div>

                                <div className="col-md-9">
                                    <label className="form-label fw-bold">Heading text</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.heading}
                                        maxLength={255}
                                        onChange={(e) => setField("heading", e.target.value)}
                                        required
                                    />
                                    <small className="text-muted">
                                        One normal heading. Type capital letters yourself where needed, e.g. Choose Your HOME.
                                    </small>
                                </div>

                                <div className="col-md-3">
                                    <label className="form-label fw-bold">Heading tag</label>
                                    <select
                                        className="form-select"
                                        value={formData.heading_tag}
                                        onChange={(e) => setField("heading_tag", e.target.value)}
                                    >
                                        {HEADING_TAGS.map((tag) => (
                                            <option key={tag} value={tag}>
                                                {tag.toUpperCase()}
                                            </option>
                                        ))}
                                    </select>
                                    <small className="text-muted">Currently H3 on the live page.</small>
                                </div>

                                {/* ---------------- 2. Content ---------------- */}
                                <div className="col-12 mt-4">
                                    <h5 className="text-primary fw-bold">2. Content (shown below the heading)</h5>
                                </div>

                                <div className="col-12">
                                    <GrapesEditorComponent
                                        pageData={formData.content}
                                        setPageData={(val) => setFormData((prev) => ({ ...prev, content: val }))}
                                    />
                                    <small className="text-muted">Leave empty to show nothing under the heading.</small>
                                </div>

                                {/* ---------------- 3. Cards (everything for one card in one place) ---------------- */}
                                <div className="col-12 mt-5">
                                    <h5 className="text-primary fw-bold">3. Home type cards</h5>
                                    <small className="text-muted">
                                        Each card has its own heading, image and sizes. Empty fields keep the current look. These
                                        only change how the cards look, not how the calculator works.
                                    </small>
                                </div>

                                {HOME_TYPES.map((item) => {
                                    const k = item.key;
                                    const f = (suffix) => `${k}_${suffix}`;
                                    const pvLabel = num(formData[f("bhk_label_size")]) || 16;
                                    const pvRadio = num(formData[f("bhk_radio_size")]) || 16;
                                    const pvImageBox = Math.round((DEFAULT_IMAGE_BOX * (num(formData[f(IMAGE_SIZE.suffix)]) || 100)) / 100);
                                    const PreviewTag = HEADING_TAGS.includes(formData[f("heading_tag")])
                                        ? formData[f("heading_tag")]
                                        : "h5";

                                    return (
                                        <div className="col-lg-4" key={k}>
                                            <div className="card h-100 border rounded-4 shadow-sm">
                                                <div className="card-header fw-bold bg-light rounded-top-4">
                                                    {item.label} card
                                                </div>

                                                <div className="card-body">
                                                    {/* Heading + tag */}
                                                    {sectionLabel("Heading")}
                                                    <div className="row g-2 mb-4">
                                                        <div className="col-8">
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                value={formData[f("heading")]}
                                                                maxLength={255}
                                                                placeholder={item.label}
                                                                onChange={(e) => setField(f("heading"), e.target.value)}
                                                            />
                                                        </div>
                                                        <div className="col-4">
                                                            <select
                                                                className="form-select"
                                                                value={formData[f("heading_tag")]}
                                                                onChange={(e) => setField(f("heading_tag"), e.target.value)}
                                                                aria-label={`${item.label} heading tag`}
                                                            >
                                                                {HEADING_TAGS.map((tag) => (
                                                                    <option key={tag} value={tag}>
                                                                        {tag.toUpperCase()}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div className="col-12 text-muted" style={{ fontSize: 12 }}>
                                                            Empty heading = default text. Live page uses H5 today.
                                                        </div>
                                                    </div>

                                                    {/* Image */}
                                                    {sectionLabel("Image", "JPG, PNG or WebP, max 1 MB")}
                                                    <div
                                                        className="mb-2 d-flex align-items-center justify-content-center bg-light rounded"
                                                        style={{ height: pvImageBox }}
                                                    >
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={currentImage(item)}
                                                            alt={formData[f("image_alt")] || item.defaultAlt}
                                                            style={{ maxHeight: pvImageBox, maxWidth: "100%", objectFit: "contain" }}
                                                        />
                                                    </div>
                                                    <input
                                                        type="file"
                                                        className="form-control"
                                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                                        onChange={(e) => handleImagePick(k, e.target.files[0], e.target)}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="form-control mt-2"
                                                        value={formData[f("image_alt")]}
                                                        onChange={(e) => setField(f("image_alt"), e.target.value)}
                                                        placeholder={`Image alt text, e.g. ${item.defaultAlt} interior design`}
                                                        maxLength={125}
                                                    />

                                                    <div className="row g-2 mt-1 align-items-center">
                                                        <div className="col-6">
                                                            <label className="form-label mb-0" style={{ fontSize: 12, fontWeight: 600 }}>
                                                                {IMAGE_SIZE.label}
                                                            </label>
                                                        </div>
                                                        <div className="col-6">
                                                            <input
                                                                type="number"
                                                                className="form-control"
                                                                min={IMAGE_SIZE.min}
                                                                max={IMAGE_SIZE.max}
                                                                step={1}
                                                                value={formData[f(IMAGE_SIZE.suffix)]}
                                                                placeholder="100 (default)"
                                                                onChange={(e) => setField(f(IMAGE_SIZE.suffix), e.target.value)}
                                                            />
                                                        </div>
                                                        <div className="col-12 text-muted" style={{ fontSize: 11 }}>
                                                            {IMAGE_SIZE.min}–{IMAGE_SIZE.max}% of the current image size. 100 = as it is now.
                                                        </div>
                                                    </div>

                                                    {(formData[f("image")] || imageFiles[k]) && (
                                                        <div className="form-check mt-2">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id={`reset-${k}`}
                                                                checked={!!resetFlags[k]}
                                                                onChange={(e) => {
                                                                    const checked = e.target.checked;
                                                                    setResetFlags((prev) => ({ ...prev, [k]: checked }));
                                                                    if (checked) {
                                                                        setImageFiles((prev) => {
                                                                            const next = { ...prev };
                                                                            delete next[k];
                                                                            return next;
                                                                        });
                                                                        setPreviews((prev) => {
                                                                            const next = { ...prev };
                                                                            delete next[k];
                                                                            return next;
                                                                        });
                                                                    }
                                                                }}
                                                            />
                                                            <label className="form-check-label" htmlFor={`reset-${k}`}>
                                                                Go back to the default image
                                                            </label>
                                                        </div>
                                                    )}

                                                    {/* Sizes */}
                                                    <hr className="my-4" />
                                                    {sectionLabel("Sizes (px)", "Leave empty for default size")}
                                                    <div className="row g-2">
                                                        {SIZE_FIELDS.map((s) => (
                                                            <div className="col-4" key={s.suffix}>
                                                                <label className="form-label mb-1" style={{ fontSize: 12, fontWeight: 600 }}>
                                                                    {s.label}
                                                                </label>
                                                                <input
                                                                    type="number"
                                                                    className="form-control"
                                                                    min={s.min}
                                                                    max={s.max}
                                                                    step={1}
                                                                    value={formData[f(s.suffix)]}
                                                                    placeholder="Default"
                                                                    onChange={(e) => setField(f(s.suffix), e.target.value)}
                                                                />
                                                                <div className="text-muted" style={{ fontSize: 11 }}>
                                                                    {s.min}–{s.max}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="d-flex flex-wrap gap-2 mt-3">
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-secondary btn-sm"
                                                            onClick={() => resetCardSizes(k)}
                                                        >
                                                            Reset sizes
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-primary btn-sm"
                                                            onClick={() => applySizesToAll(k)}
                                                        >
                                                            Use these sizes for all cards
                                                        </button>
                                                    </div>

                                                    {/* Mini preview */}
                                                    <div className="border rounded-3 p-3 bg-light mt-3">
                                                        <div className="text-muted mb-1" style={{ fontSize: 11 }}>
                                                            Preview (approximate)
                                                        </div>
                                                        <PreviewTag className="text-center mb-2">
                                                            {formData[f("heading")] || item.label}
                                                        </PreviewTag>
                                                        <div className="d-flex flex-wrap justify-content-center" style={{ gap: "8px 14px" }}>
                                                            {["1BHK", "2BHK", "3BHK", "4BHK"].map((bhk) => (
                                                                <span key={bhk} className="d-inline-flex align-items-center" style={{ gap: 6 }}>
                                                                    <input
                                                                        type="radio"
                                                                        readOnly
                                                                        style={{ width: pvRadio, height: pvRadio, margin: 0 }}
                                                                    />
                                                                    <span style={{ fontSize: pvLabel }}>{bhk}</span>
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                                <div className="col-12 mt-5 text-end border-top pt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-primary px-5 py-3 fw-bold rounded-pill"
                                        disabled={saving}
                                    >
                                        {saving ? "SAVING..." : "SAVE ESTIMATOR PAGE"}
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

export default CmsEstimatorHomePage;