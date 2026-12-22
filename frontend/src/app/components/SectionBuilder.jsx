// // // "use client";
// // // // CMS Section Builder (Task 8): add / remove / duplicate / hide / reorder sections on a page or blog,
// // // // edit each one, and save the whole layout as a reusable template (e.g. a "City page" template).
// // // // Put at: src/app/components/SectionBuilder.jsx
// // // //
// // // // It sits on top of your existing section order: the built-in sections stay as they are and every custom
// // // // section joins the SAME desktop / mobile order lists (drag and drop is SectionOrderManager).
// // // //
// // // // Props
// // // //   customSections  array   state.customSections            (from pageSettingsToState / blogSettingsToState)
// // // //   sectionOrder    object  state.sectionOrder  { desktop, mobile }
// // // //   onChange        fn      ({ customSections, sectionOrder }) => void
// // // //   baseSections    array   PAGE_SECTIONS or BLOG_SECTIONS  (the built-in sections of that layout)
// // // //   scope           string  "page" | "blog"  - which templates are listed / saved
// // // //   allowBottom     bool    false for blogs (they have no full-width bottom strip)
// // // //   authToken       string  optional, falls back to localStorage "token"
// // // import React, { useCallback, useEffect, useMemo, useState } from "react";
// // // import { createPortal } from "react-dom";
// // // import dynamic from "next/dynamic";
// // // import { toast } from "react-toastify";
// // // import api from "@/utils/api";
// // // import SectionOrderManager from "@/app/components/SectionOrderManager";
// // // import {
// // //     HEADING_TAGS,
// // //     PLACEMENTS,
// // //     SECTION_TYPES,
// // //     TYPE_LABELS,
// // //     MAX_CUSTOM_SECTIONS,
// // //     buildSectionTools,
// // //     customOrderEntries,
// // //     duplicateSection,
// // //     insertKeyAfter,
// // //     insertKeyAfterColumn,
// // //     isCustomKey,
// // //     layoutToTemplate,
// // //     newSection,
// // //     removeKey,
// // //     sectionKey,
// // //     templateToLayout,
// // // } from "@/utils/sectionBuilder";

// // // const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// // // const MAX_IMAGE_BYTES = 200 * 1024; // same rule as every other CMS image upload: .webp, max 200 KB

// // // /* ---------- small form helpers ---------- */

// // // const Field = ({ label, children, className = "col-md-6", hint }) => (
// // //     <div className={`${className} mb-3`}>
// // //         <label className="form-label fw-semibold small mb-1">{label}</label>
// // //         {children}
// // //         {hint && <div className="form-text">{hint}</div>}
// // //     </div>
// // // );

// // // const TagSelect = ({ value, onChange }) => (
// // //     <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
// // //         {HEADING_TAGS.map((tag) => <option key={tag} value={tag}>{tag.toUpperCase()}</option>)}
// // //     </select>
// // // );

// // // const HeadingFields = ({ data, set }) => (
// // //     <>
// // //         <Field label="Heading" className="col-md-9">
// // //             <input className="form-control" maxLength={200} value={data.heading} onChange={(e) => set({ heading: e.target.value })} />
// // //         </Field>
// // //         <Field label="Heading tag" className="col-md-3"><TagSelect value={data.headingTag} onChange={(headingTag) => set({ headingTag })} /></Field>
// // //     </>
// // // );

// // // const moveItem = (list, from, to) => {
// // //     if (to < 0 || to >= list.length) return list;
// // //     const next = [...list];
// // //     const [item] = next.splice(from, 1);
// // //     next.splice(to, 0, item);
// // //     return next;
// // // };

// // // // A list with add / remove / up / down. `render(item, update)` draws the fields of one row.
// // // function ListEditor({ items, onChange, render, blank, addLabel, max, title }) {
// // //     return (
// // //         <div className="col-12 mb-2">
// // //             {items.map((item, index) => (
// // //                 <div className="border rounded p-3 mb-3 bg-white" key={index}>
// // //                     <div className="d-flex align-items-center gap-2 mb-2">
// // //                         <strong className="small flex-grow-1">{title} {index + 1}</strong>
// // //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === 0} onClick={() => onChange(moveItem(items, index, index - 1))} aria-label="Move up">↑</button>
// // //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))} aria-label="Move down">↓</button>
// // //                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
// // //                     </div>
// // //                     <div className="row">{render(item, (patch) => onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row))), index)}</div>
// // //                 </div>
// // //             ))}
// // //             <button type="button" className="btn btn-sm btn-outline-primary" disabled={items.length >= max} onClick={() => onChange([...items, { ...blank }])}>
// // //                 + {addLabel} ({items.length}/{max})
// // //             </button>
// // //         </div>
// // //     );
// // // }

// // // // Image URL + upload button + alt text. Defined OUTSIDE the builder so typing never loses focus.
// // // function ImageInput({ value, alt, onValue, onAlt, upload, label = "Image" }) {
// // //     const [uploading, setUploading] = useState(false);
// // //     const pick = async (e) => {
// // //         const file = e.target.files?.[0];
// // //         e.target.value = "";
// // //         setUploading(true);
// // //         const url = await upload(file);
// // //         setUploading(false);
// // //         if (url) onValue(url);
// // //     };
// // //     return (
// // //         <>
// // //             <Field label={`${label} (.webp, max 200 KB)`} className="col-md-7">
// // //                 <div className="input-group">
// // //                     <input className="form-control" placeholder="Image URL" value={value} onChange={(e) => onValue(e.target.value)} />
// // //                     <label className={`btn btn-outline-secondary mb-0 ${uploading ? "disabled" : ""}`}>
// // //                         {uploading ? "Uploading…" : "Upload"}
// // //                         <input type="file" accept="image/webp" hidden onChange={pick} />
// // //                     </label>
// // //                 </div>
// // //                 {value && <img src={value} alt="" style={{ height: 56, marginTop: 8, borderRadius: 6 }} />}
// // //             </Field>
// // //             <Field label="Alt text" className="col-md-5" hint={value && !alt ? "Add alt text for SEO." : undefined}>
// // //                 <input className={`form-control ${value && !alt ? "border-warning" : ""}`} maxLength={255} value={alt} onChange={(e) => onAlt(e.target.value)} />
// // //             </Field>
// // //         </>
// // //     );
// // // }

// // // /* ---------- main component ---------- */

// // // export default function SectionBuilder({
// // //     customSections = [],
// // //     sectionOrder,
// // //     onChange,
// // //     baseSections,
// // //     scope = "page",
// // //     allowBottom = true,
// // //     authToken,
// // // }) {
// // //     // already cleaned when the page / blog was loaded; NOT re-trimmed here, otherwise typing a space would be swallowed
// // //     const sections = useMemo(() => (Array.isArray(customSections) ? customSections : []), [customSections]);
// // //     const entries = useMemo(() => [...baseSections, ...customOrderEntries(sections)], [baseSections, sections]);
// // //     const tools = useMemo(() => buildSectionTools(baseSections, sections), [baseSections, sections]);
// // //     const order = useMemo(() => ({ desktop: tools.normalizeOrder(sectionOrder?.desktop), mobile: tools.normalizeOrder(sectionOrder?.mobile) }), [tools, sectionOrder]);

// // //     const [selectedId, setSelectedId] = useState(null);
// // //     const [textDraft, setTextDraft] = useState(null); // { id, html } while the GrapesJS popup is open
// // //     const [templates, setTemplates] = useState([]);
// // //     const [templateId, setTemplateId] = useState("");
// // //     const [templateName, setTemplateName] = useState("");
// // //     const [busy, setBusy] = useState("");
// // //     const [mounted, setMounted] = useState(false);
// // //     useEffect(() => { setMounted(true); }, []);

// // //     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);
// // //     const commit = (nextSections, nextOrder) => onChange({ customSections: nextSections, sectionOrder: nextOrder });
// // //     const selected = sections.find((s) => s.id === selectedId) || null;

// // //     /* ----- templates (backend: /layout-templates) ----- */
// // //     const loadTemplates = useCallback(async () => {
// // //         try {
// // //             const res = await api.get("/layout-templates", { params: { scope }, headers: headers() });
// // //             setTemplates(Array.isArray(res.data) ? res.data : []);
// // //         } catch {
// // //             setTemplates([]);
// // //         }
// // //     }, [scope, headers]);
// // //     useEffect(() => { loadTemplates(); }, [loadTemplates]);

// // //     const saveTemplate = async () => {
// // //         const name = templateName.trim();
// // //         if (!name) return toast.error("Give the template a name first.");
// // //         if (!sections.length) return toast.error("Add at least one section before saving a template.");
// // //         setBusy("save");
// // //         try {
// // //             await api.post("/layout-templates", { name, scope, layout: layoutToTemplate(sections, order) }, { headers: headers() });
// // //             toast.success(`Template "${name}" saved.`);
// // //             setTemplateName("");
// // //             loadTemplates();
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message || "Could not save the template.");
// // //         } finally {
// // //             setBusy("");
// // //         }
// // //     };

// // //     const applyTemplate = () => {
// // //         const template = templates.find((t) => String(t.id) === String(templateId));
// // //         if (!template) return toast.error("Choose a template first.");
// // //         if (sections.length && !window.confirm("Applying a template replaces the custom sections on this page (built-in sections stay). Continue?")) return;
// // //         const layout = templateToLayout(template.layout, { allowBottom });
// // //         const nextTools = buildSectionTools(baseSections, layout.customSections);
// // //         commit(layout.customSections, {
// // //             desktop: nextTools.normalizeOrder(layout.sectionOrder.desktop),
// // //             mobile: nextTools.normalizeOrder(layout.sectionOrder.mobile),
// // //         });
// // //         setSelectedId(null);
// // //         toast.success(`Template "${template.name}" applied. Remember to save the ${scope}.`);
// // //     };

// // //     const deleteTemplate = async () => {
// // //         const template = templates.find((t) => String(t.id) === String(templateId));
// // //         if (!template) return;
// // //         if (!window.confirm(`Delete the template "${template.name}"?`)) return;
// // //         try {
// // //             await api.delete(`/layout-templates/${template.id}`, { headers: headers() });
// // //             toast.success("Template deleted.");
// // //             setTemplateId("");
// // //             loadTemplates();
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message || "Only an admin can delete templates.");
// // //         }
// // //     };

// // //     /* ----- section actions ----- */
// // //     const addSection = (type) => {
// // //         if (sections.length >= MAX_CUSTOM_SECTIONS) return toast.error(`A page can have up to ${MAX_CUSTOM_SECTIONS} custom sections.`);
// // //         const section = newSection(type);
// // //         if (!allowBottom && section.placement === "bottom") section.placement = "main";
// // //         const key = sectionKey(section);
// // //         const nextEntries = [...baseSections, ...customOrderEntries([...sections, section])];
// // //         commit([...sections, section], {
// // //             desktop: insertKeyAfterColumn(order.desktop, key, section.placement, nextEntries),
// // //             mobile: insertKeyAfterColumn(order.mobile, key, section.placement, nextEntries),
// // //         });
// // //         setSelectedId(section.id);
// // //     };

// // //     const copySection = (id) => {
// // //         const index = sections.findIndex((s) => s.id === id);
// // //         if (index < 0) return;
// // //         const copy = duplicateSection(sections[index]);
// // //         const next = [...sections];
// // //         next.splice(index + 1, 0, copy);
// // //         commit(next, {
// // //             desktop: insertKeyAfter(order.desktop, sectionKey(copy), sectionKey(sections[index])),
// // //             mobile: insertKeyAfter(order.mobile, sectionKey(copy), sectionKey(sections[index])),
// // //         });
// // //         setSelectedId(copy.id);
// // //     };

// // //     const deleteSection = (id) => {
// // //         const target = sections.find((s) => s.id === id);
// // //         if (!target || !window.confirm("Remove this section from the page?")) return;
// // //         const key = sectionKey(target);
// // //         commit(sections.filter((s) => s.id !== id), { desktop: removeKey(order.desktop, key), mobile: removeKey(order.mobile, key) });
// // //         if (selectedId === id) setSelectedId(null);
// // //     };

// // //     const patchSection = (id, patch) => commit(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)), order);
// // //     const patchData = (id, dataPatch) => commit(sections.map((s) => (s.id === id ? { ...s, data: { ...s.data, ...dataPatch } } : s)), order);

// // //     /* ----- image upload (same endpoint as the page banner; .webp only, max 200 KB) ----- */
// // //     const uploadImage = async (file) => {
// // //         if (!file) return "";
// // //         if (file.type !== "image/webp") { toast.error("Only .webp images are allowed."); return ""; }
// // //         if (file.size > MAX_IMAGE_BYTES) { toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`); return ""; }
// // //         const form = new FormData();
// // //         form.append("banner_image", file);
// // //         try {
// // //             const res = await api.post("/cms-pages/upload-banner-image", form, { headers: headers() });
// // //             return res.data?.url || "";
// // //         } catch (error) {
// // //             toast.error(error.response?.data?.message || "Image upload failed.");
// // //             return "";
// // //         }
// // //     };

// // //     /* ----- one editor per section type ----- */
// // //     const renderEditor = (section) => {
// // //         const { data } = section;
// // //         const set = (patch) => patchData(section.id, patch);
// // //         switch (section.type) {
// // //             case "banner":
// // //                 return (
// // //                     <>
// // //                         <ImageInput upload={uploadImage} value={data.image} alt={data.alt} onValue={(image) => set({ image })} onAlt={(alt) => set({ alt })} label="Banner image" />
// // //                         <HeadingFields data={data} set={set} />
// // //                         <Field label="Sub heading" className="col-12"><input className="form-control" maxLength={400} value={data.subheading} onChange={(e) => set({ subheading: e.target.value })} /></Field>
// // //                         <Field label="Button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// // //                         <Field label="Button link" hint="/contact or https://…"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// // //                         <Field label="Height" className="col-md-4">
// // //                             <select className="form-select" value={data.height} onChange={(e) => set({ height: e.target.value })}><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select>
// // //                         </Field>
// // //                         <Field label="Text alignment" className="col-md-4">
// // //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="left">Left</option><option value="center">Centre</option></select>
// // //                         </Field>
// // //                         <Field label={`Dark overlay: ${data.overlay}%`} className="col-md-4">
// // //                             <input type="range" className="form-range" min={0} max={80} value={data.overlay} onChange={(e) => set({ overlay: Number(e.target.value) })} />
// // //                         </Field>
// // //                     </>
// // //                 );
// // //             case "text":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <div className="col-12 mb-3">
// // //                             <label className="form-label fw-semibold small mb-1">Text</label>
// // //                             <div className="border rounded p-3 bg-white mb-2" style={{ maxHeight: 140, overflow: "hidden" }}>
// // //                                 {data.html ? <div className="small text-muted" dangerouslySetInnerHTML={{ __html: data.html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "") }} /> : <span className="text-muted small">No text yet.</span>}
// // //                             </div>
// // //                             <button type="button" className="btn btn-sm btn-primary" onClick={() => setTextDraft({ id: section.id, html: data.html })}>Edit text in the editor</button>
// // //                             <div className="form-text">Use {"{city}"} anywhere in the text to insert the page name (handy for city templates).</div>
// // //                         </div>
// // //                     </>
// // //                 );
// // //             case "gallery":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <Field label="Images per row" className="col-md-3">
// // //                             <select className="form-select" value={data.columns} onChange={(e) => set({ columns: Number(e.target.value) })}><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option></select>
// // //                         </Field>
// // //                         <ListEditor
// // //                             title="Image" addLabel="Add image" max={24} blank={{ url: "", alt: "", caption: "" }}
// // //                             items={data.images.length ? data.images : []}
// // //                             onChange={(images) => set({ images })}
// // //                             render={(item, update) => (
// // //                                 <>
// // //                                     <ImageInput upload={uploadImage} value={item.url} alt={item.alt} onValue={(url) => update({ url })} onAlt={(alt) => update({ alt })} />
// // //                                     <Field label="Caption (optional)" className="col-12"><input className="form-control" maxLength={200} value={item.caption} onChange={(e) => update({ caption: e.target.value })} /></Field>
// // //                                 </>
// // //                             )}
// // //                         />
// // //                     </>
// // //                 );
// // //             case "faq":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <Field label="Intro (optional)" className="col-12"><input className="form-control" maxLength={600} value={data.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
// // //                         <ListEditor
// // //                             title="Question" addLabel="Add question" max={30} blank={{ question: "", answer: "" }}
// // //                             items={data.items} onChange={(items) => set({ items })}
// // //                             render={(item, update) => (
// // //                                 <>
// // //                                     <Field label="Question" className="col-12"><input className="form-control" maxLength={300} value={item.question} onChange={(e) => update({ question: e.target.value })} /></Field>
// // //                                     <Field label="Answer" className="col-12"><textarea className="form-control" rows={3} maxLength={3000} value={item.answer} onChange={(e) => update({ answer: e.target.value })} /></Field>
// // //                                 </>
// // //                             )}
// // //                         />
// // //                         <div className="col-12 form-text mb-2">These questions are also added to the page&apos;s FAQ structured data (SEO).</div>
// // //                     </>
// // //                 );
// // //             case "testimonials":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <ListEditor
// // //                             title="Testimonial" addLabel="Add testimonial" max={12} blank={{ name: "", designation: "", review: "", image: "", imageAlt: "" }}
// // //                             items={data.items} onChange={(items) => set({ items })}
// // //                             render={(item, update) => (
// // //                                 <>
// // //                                     <Field label="Client name"><input className="form-control" maxLength={120} value={item.name} onChange={(e) => update({ name: e.target.value })} /></Field>
// // //                                     <Field label="Designation / city"><input className="form-control" maxLength={120} value={item.designation} onChange={(e) => update({ designation: e.target.value })} /></Field>
// // //                                     <Field label="Review" className="col-12"><textarea className="form-control" rows={3} maxLength={1200} value={item.review} onChange={(e) => update({ review: e.target.value })} /></Field>
// // //                                     <ImageInput upload={uploadImage} label="Photo (optional)" value={item.image} alt={item.imageAlt} onValue={(image) => update({ image })} onAlt={(imageAlt) => update({ imageAlt })} />
// // //                                 </>
// // //                             )}
// // //                         />
// // //                     </>
// // //                 );
// // //             case "cta":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <Field label="Text" className="col-12"><input className="form-control" maxLength={600} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// // //                         <Field label="Main button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// // //                         <Field label="Main button link"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// // //                         <Field label="Second button text (optional)"><input className="form-control" maxLength={60} value={data.secondaryText} onChange={(e) => set({ secondaryText: e.target.value })} /></Field>
// // //                         <Field label="Second button link"><input className="form-control" value={data.secondaryUrl} onChange={(e) => set({ secondaryUrl: e.target.value })} /></Field>
// // //                         <Field label="Style" className="col-md-4">
// // //                             <select className="form-select" value={data.style} onChange={(e) => set({ style: e.target.value })}><option value="orange">HCI orange</option><option value="dark">Dark</option><option value="light">Light</option></select>
// // //                         </Field>
// // //                         <Field label="Alignment" className="col-md-4">
// // //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="center">Centre</option><option value="left">Left</option></select>
// // //                         </Field>
// // //                     </>
// // //                 );
// // //             case "form":
// // //                 return (
// // //                     <>
// // //                         <HeadingFields data={data} set={set} />
// // //                         <Field label="Text above the form (optional)" className="col-12"><input className="form-control" maxLength={400} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// // //                         <div className="col-12 form-text mb-2">Uses the same enquiry form (and lead validation) as the sidebar form - leads arrive in the usual place.</div>
// // //                     </>
// // //                 );
// // //             default:
// // //                 return null;
// // //         }
// // //     };

// // //     /* ----- row buttons shown inside SectionOrderManager ----- */
// // //     const renderActions = (key) => {
// // //         if (!isCustomKey(key)) return <span className="badge bg-light text-muted border">built-in</span>;
// // //         const section = sections.find((s) => sectionKey(s) === key);
// // //         if (!section) return null;
// // //         return (
// // //             <div className="d-flex gap-1">
// // //                 <button type="button" className={`btn btn-sm ${selectedId === section.id ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setSelectedId(selectedId === section.id ? null : section.id)}>Edit</button>
// // //                 <button type="button" className="btn btn-sm btn-outline-secondary" title="Duplicate" onClick={() => copySection(section.id)}>⧉</button>
// // //                 <button type="button" className="btn btn-sm btn-outline-secondary" title={section.hidden ? "Show on the page" : "Hide from the page"} onClick={() => patchSection(section.id, { hidden: !section.hidden })}>{section.hidden ? "🚫" : "👁"}</button>
// // //                 <button type="button" className="btn btn-sm btn-outline-danger" title="Remove" onClick={() => deleteSection(section.id)}>✕</button>
// // //             </div>
// // //         );
// // //     };

// // //     return (
// // //         <div>
// // //             {/* 1. add */}
// // //             <div className="card mb-3">
// // //                 <div className="card-header bg-light"><strong>Add a section</strong> <span className="text-muted small">({sections.length}/{MAX_CUSTOM_SECTIONS} custom sections)</span></div>
// // //                 <div className="card-body d-flex flex-wrap gap-2">
// // //                     {SECTION_TYPES.map((t) => (
// // //                         <button key={t.type} type="button" className="btn btn-outline-dark btn-sm text-start" title={t.hint} onClick={() => addSection(t.type)}>
// // //                             <span className="me-1">{t.icon}</span>{t.label}
// // //                         </button>
// // //                     ))}
// // //                 </div>
// // //             </div>

// // //             {/* 2. templates */}
// // //             <div className="card mb-3">
// // //                 <div className="card-header bg-light"><strong>Layout templates</strong> <span className="text-muted small">- reuse a layout (for example a city page) on other {scope === "blog" ? "blogs" : "pages"}</span></div>
// // //                 <div className="card-body">
// // //                     <div className="row g-2 align-items-end">
// // //                         <div className="col-md-5">
// // //                             <label className="form-label small fw-semibold mb-1">Apply a saved template</label>
// // //                             <select className="form-select" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
// // //                                 <option value="">{templates.length ? "Choose a template…" : "No templates saved yet"}</option>
// // //                                 {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({(t.layout?.sections || []).length} sections)</option>)}
// // //                             </select>
// // //                         </div>
// // //                         <div className="col-md-3 d-flex gap-2">
// // //                             <button type="button" className="btn btn-outline-primary" disabled={!templateId} onClick={applyTemplate}>Apply</button>
// // //                             <button type="button" className="btn btn-outline-danger" disabled={!templateId} onClick={deleteTemplate}>Delete</button>
// // //                         </div>
// // //                         <div className="col-md-4" />
// // //                         <div className="col-md-5">
// // //                             <label className="form-label small fw-semibold mb-1">Save this layout as a template</label>
// // //                             <input className="form-control" maxLength={120} placeholder="e.g. City page template" value={templateName} onChange={(e) => setTemplateName(e.target.value)} />
// // //                         </div>
// // //                         <div className="col-md-3">
// // //                             <button type="button" className="btn btn-primary" disabled={busy === "save"} onClick={saveTemplate}>{busy === "save" ? "Saving…" : "Save template"}</button>
// // //                         </div>
// // //                     </div>
// // //                     <div className="form-text mt-2">A template keeps the custom sections (with their text) and the section order. The built-in sections&apos; own content (process steps, stats …) is not copied.</div>
// // //                 </div>
// // //             </div>

// // //             {/* 3. order (drag and drop) with the section buttons */}
// // //             <SectionOrderManager
// // //                 value={order}
// // //                 onChange={(next) => commit(sections, { desktop: tools.normalizeOrder(next.desktop), mobile: tools.normalizeOrder(next.mobile) })}
// // //                 sections={entries}
// // //                 renderActions={renderActions}
// // //             />

// // //             {/* 4. editor of the chosen section */}
// // //             {selected && (
// // //                 <div className="card mt-4 border-primary">
// // //                     <div className="card-header d-flex flex-wrap align-items-center gap-2 bg-light">
// // //                         <strong>Editing: {TYPE_LABELS[selected.type]}</strong>
// // //                         <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={() => setSelectedId(null)}>Close</button>
// // //                     </div>
// // //                     <div className="card-body">
// // //                         <div className="row">
// // //                             <Field label="Name (only shown here)" className="col-md-6"><input className="form-control" maxLength={80} placeholder="e.g. Noida offer banner" value={selected.name} onChange={(e) => patchSection(selected.id, { name: e.target.value })} /></Field>
// // //                             <Field label="Where it shows" className="col-md-4">
// // //                                 <select className="form-select" value={selected.placement} onChange={(e) => patchSection(selected.id, { placement: e.target.value })}>
// // //                                     {PLACEMENTS.filter((p) => allowBottom || p.value !== "bottom").map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
// // //                                 </select>
// // //                             </Field>
// // //                             <Field label="Visible" className="col-md-2">
// // //                                 <div className="form-check form-switch mt-2"><input className="form-check-input" type="checkbox" checked={!selected.hidden} onChange={(e) => patchSection(selected.id, { hidden: !e.target.checked })} /></div>
// // //                             </Field>
// // //                             {renderEditor(selected)}
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             )}

// // //             {/* GrapesJS popup for Text sections (own overlay - the page editor is already inside a Bootstrap modal) */}
// // //             {mounted && textDraft && createPortal(
// // //                 <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
// // //                     <div className="bg-white rounded-3 d-flex flex-column" style={{ width: "min(1200px, 100%)", height: "min(90vh, 900px)" }}>
// // //                         <div className="d-flex align-items-center gap-2 p-3 border-bottom">
// // //                             <strong className="flex-grow-1">Edit text section</strong>
// // //                             <button type="button" className="btn btn-outline-secondary" onClick={() => setTextDraft(null)}>Cancel</button>
// // //                             <button type="button" className="btn btn-primary" onClick={() => { patchData(textDraft.id, { html: textDraft.html }); setTextDraft(null); }}>Done</button>
// // //                         </div>
// // //                         <div className="flex-grow-1" style={{ overflow: "auto" }}>
// // //                             <GrapesEditorComponent pageData={textDraft.html} setPageData={(html) => setTextDraft((prev) => (prev ? { ...prev, html } : prev))} />
// // //                         </div>
// // //                     </div>
// // //                 </div>,
// // //                 document.body
// // //             )}
// // //         </div>
// // //     );
// // // }



// // "use client";
// // // CMS Section Builder (Task 8): add / remove / duplicate / hide / reorder sections on a page or blog,
// // // edit each one, and save the whole layout as a reusable template (e.g. a "City page" template).
// // // Put at: src/app/components/SectionBuilder.jsx
// // //
// // // It sits on top of your existing section order: the built-in sections stay as they are and every custom
// // // section joins the SAME desktop / mobile order lists (drag and drop is SectionOrderManager).
// // //
// // // Props
// // //   customSections  array   state.customSections            (from pageSettingsToState / blogSettingsToState)
// // //   sectionOrder    object  state.sectionOrder  { desktop, mobile }
// // //   onChange        fn      ({ customSections, sectionOrder }) => void
// // //   baseSections    array   PAGE_SECTIONS or BLOG_SECTIONS  (the built-in sections of that layout)
// // //   scope           string  "page" | "blog"  - which templates are listed / saved
// // //   allowBottom     bool    false for blogs (they have no full-width bottom strip)
// // //   authToken       string  optional, falls back to localStorage "token"
// // import React, { useCallback, useEffect, useMemo, useState } from "react";
// // import { createPortal } from "react-dom";
// // import dynamic from "next/dynamic";
// // import { toast } from "react-toastify";
// // import api from "@/utils/api";
// // import SectionOrderManager from "@/app/components/SectionOrderManager";
// // import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
// // import {
// //     HEADING_TAGS,
// //     PLACEMENTS,
// //     SECTION_TYPES,
// //     TYPE_LABELS,
// //     MAX_CUSTOM_SECTIONS,
// //     buildSectionTools,
// //     customOrderEntries,
// //     duplicateSection,
// //     insertKeyAfter,
// //     insertKeyAfterColumn,
// //     isCustomKey,
// //     layoutToTemplate,
// //     newSection,
// //     removeKey,
// //     sectionKey,
// //     templateToLayout,
// // } from "@/utils/sectionBuilder";

// // const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// // const MAX_IMAGE_BYTES = 200 * 1024; // same rule as every other CMS image upload: .webp, max 200 KB

// // /* ---------- small form helpers ---------- */

// // const Field = ({ label, children, className = "col-md-6", hint }) => (
// //     <div className={`${className} mb-3`}>
// //         <label className="form-label fw-semibold small mb-1">{label}</label>
// //         {children}
// //         {hint && <div className="form-text">{hint}</div>}
// //     </div>
// // );

// // const TagSelect = ({ value, onChange }) => (
// //     <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
// //         {HEADING_TAGS.map((tag) => <option key={tag} value={tag}>{tag.toUpperCase()}</option>)}
// //     </select>
// // );

// // const HeadingFields = ({ data, set }) => (
// //     <>
// //         <Field label="Heading" className="col-md-9">
// //             <input className="form-control" maxLength={200} value={data.heading} onChange={(e) => set({ heading: e.target.value })} />
// //         </Field>
// //         <Field label="Heading tag" className="col-md-3"><TagSelect value={data.headingTag} onChange={(headingTag) => set({ headingTag })} /></Field>
// //     </>
// // );

// // const moveItem = (list, from, to) => {
// //     if (to < 0 || to >= list.length) return list;
// //     const next = [...list];
// //     const [item] = next.splice(from, 1);
// //     next.splice(to, 0, item);
// //     return next;
// // };

// // // A list with add / remove / up / down. `render(item, update)` draws the fields of one row.
// // function ListEditor({ items, onChange, render, blank, addLabel, max, title }) {
// //     return (
// //         <div className="col-12 mb-2">
// //             {items.map((item, index) => (
// //                 <div className="border rounded p-3 mb-3 bg-white" key={index}>
// //                     <div className="d-flex align-items-center gap-2 mb-2">
// //                         <strong className="small flex-grow-1">{title} {index + 1}</strong>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === 0} onClick={() => onChange(moveItem(items, index, index - 1))} aria-label="Move up">↑</button>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))} aria-label="Move down">↓</button>
// //                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
// //                     </div>
// //                     <div className="row">{render(item, (patch) => onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row))), index)}</div>
// //                 </div>
// //             ))}
// //             <button type="button" className="btn btn-sm btn-outline-primary" disabled={items.length >= max} onClick={() => onChange([...items, { ...blank }])}>
// //                 + {addLabel} ({items.length}/{max})
// //             </button>
// //         </div>
// //     );
// // }

// // // Image URL + upload button + alt text. Defined OUTSIDE the builder so typing never loses focus.
// // function ImageInput({ value, alt, onValue, onAlt, upload, label = "Image", recommendedSize, visibleOn, onVisibleOn }) {
// //     const [uploading, setUploading] = useState(false);
// //     const pick = async (e) => {
// //         const file = e.target.files?.[0];
// //         e.target.value = "";
// //         setUploading(true);
// //         const url = await upload(file);
// //         setUploading(false);
// //         if (url) onValue(url);
// //     };
// //     return (
// //         <>
// //             <Field label={`${label} (.webp, max 200 KB)`} className="col-md-7" hint={recommendedSize}>
// //                 <div className="input-group">
// //                     <input className="form-control" placeholder="Image URL" value={value} onChange={(e) => onValue(e.target.value)} />
// //                     <label className={`btn btn-outline-secondary mb-0 ${uploading ? "disabled" : ""}`}>
// //                         {uploading ? "Uploading…" : "Upload"}
// //                         <input type="file" accept="image/webp" hidden onChange={pick} />
// //                     </label>
// //                 </div>
// //                 {value && <img src={value} alt="" style={{ height: 56, marginTop: 8, borderRadius: 6 }} />}
// //             </Field>
// //             <Field label="Alt text" className="col-md-5" hint={value && !alt ? "Add alt text for SEO." : undefined}>
// //                 <input className={`form-control ${value && !alt ? "border-warning" : ""}`} maxLength={255} value={alt} onChange={(e) => onAlt(e.target.value)} />
// //             </Field>
// //             {onVisibleOn && (
// //                 <div className="col-12 mb-3">
// //                     <DeviceVisibilityControls value={visibleOn} onChange={onVisibleOn} label={`${label} visibility`} />
// //                 </div>
// //             )}
// //         </>
// //     );
// // }

// // /* ---------- main component ---------- */

// // export default function SectionBuilder({
// //     customSections = [],
// //     sectionOrder,
// //     onChange,
// //     baseSections,
// //     scope = "page",
// //     allowBottom = true,
// //     authToken,
// // }) {
// //     // already cleaned when the page / blog was loaded; NOT re-trimmed here, otherwise typing a space would be swallowed
// //     const sections = useMemo(() => (Array.isArray(customSections) ? customSections : []), [customSections]);
// //     const entries = useMemo(() => [...baseSections, ...customOrderEntries(sections)], [baseSections, sections]);
// //     const tools = useMemo(() => buildSectionTools(baseSections, sections), [baseSections, sections]);
// //     const order = useMemo(() => ({ desktop: tools.normalizeOrder(sectionOrder?.desktop), mobile: tools.normalizeOrder(sectionOrder?.mobile) }), [tools, sectionOrder]);

// //     const [selectedId, setSelectedId] = useState(null);
// //     const [textDraft, setTextDraft] = useState(null); // { id, html } while the GrapesJS popup is open
// //     const [templates, setTemplates] = useState([]);
// //     const [templateId, setTemplateId] = useState("");
// //     const [templateName, setTemplateName] = useState("");
// //     const [busy, setBusy] = useState("");
// //     const [mounted, setMounted] = useState(false);
// //     useEffect(() => { setMounted(true); }, []);

// //     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);
// //     const commit = (nextSections, nextOrder) => onChange({ customSections: nextSections, sectionOrder: nextOrder });
// //     const selected = sections.find((s) => s.id === selectedId) || null;

// //     /* ----- templates (backend: /layout-templates) ----- */
// //     const loadTemplates = useCallback(async () => {
// //         try {
// //             const res = await api.get("/layout-templates", { params: { scope }, headers: headers() });
// //             setTemplates(Array.isArray(res.data) ? res.data : []);
// //         } catch {
// //             setTemplates([]);
// //         }
// //     }, [scope, headers]);
// //     useEffect(() => { loadTemplates(); }, [loadTemplates]);

// //     const saveTemplate = async () => {
// //         const name = templateName.trim();
// //         if (!name) return toast.error("Give the template a name first.");
// //         if (!sections.length) return toast.error("Add at least one section before saving a template.");
// //         setBusy("save");
// //         try {
// //             await api.post("/layout-templates", { name, scope, layout: layoutToTemplate(sections, order) }, { headers: headers() });
// //             toast.success(`Template "${name}" saved.`);
// //             setTemplateName("");
// //             loadTemplates();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not save the template.");
// //         } finally {
// //             setBusy("");
// //         }
// //     };

// //     const applyTemplate = () => {
// //         const template = templates.find((t) => String(t.id) === String(templateId));
// //         if (!template) return toast.error("Choose a template first.");
// //         if (sections.length && !window.confirm("Applying a template replaces the custom sections on this page (built-in sections stay). Continue?")) return;
// //         const layout = templateToLayout(template.layout, { allowBottom });
// //         const nextTools = buildSectionTools(baseSections, layout.customSections);
// //         commit(layout.customSections, {
// //             desktop: nextTools.normalizeOrder(layout.sectionOrder.desktop),
// //             mobile: nextTools.normalizeOrder(layout.sectionOrder.mobile),
// //         });
// //         setSelectedId(null);
// //         toast.success(`Template "${template.name}" applied. Remember to save the ${scope}.`);
// //     };

// //     const deleteTemplate = async () => {
// //         const template = templates.find((t) => String(t.id) === String(templateId));
// //         if (!template) return;
// //         if (!window.confirm(`Delete the template "${template.name}"?`)) return;
// //         try {
// //             await api.delete(`/layout-templates/${template.id}`, { headers: headers() });
// //             toast.success("Template deleted.");
// //             setTemplateId("");
// //             loadTemplates();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Only an admin can delete templates.");
// //         }
// //     };

// //     /* ----- section actions ----- */
// //     const addSection = (type) => {
// //         if (sections.length >= MAX_CUSTOM_SECTIONS) return toast.error(`A page can have up to ${MAX_CUSTOM_SECTIONS} custom sections.`);
// //         const section = newSection(type);
// //         if (!allowBottom && section.placement === "bottom") section.placement = "main";
// //         const key = sectionKey(section);
// //         const nextEntries = [...baseSections, ...customOrderEntries([...sections, section])];
// //         commit([...sections, section], {
// //             desktop: insertKeyAfterColumn(order.desktop, key, section.placement, nextEntries),
// //             mobile: insertKeyAfterColumn(order.mobile, key, section.placement, nextEntries),
// //         });
// //         setSelectedId(section.id);
// //     };

// //     const copySection = (id) => {
// //         const index = sections.findIndex((s) => s.id === id);
// //         if (index < 0) return;
// //         const copy = duplicateSection(sections[index]);
// //         const next = [...sections];
// //         next.splice(index + 1, 0, copy);
// //         commit(next, {
// //             desktop: insertKeyAfter(order.desktop, sectionKey(copy), sectionKey(sections[index])),
// //             mobile: insertKeyAfter(order.mobile, sectionKey(copy), sectionKey(sections[index])),
// //         });
// //         setSelectedId(copy.id);
// //     };

// //     const deleteSection = (id) => {
// //         const target = sections.find((s) => s.id === id);
// //         if (!target || !window.confirm("Remove this section from the page?")) return;
// //         const key = sectionKey(target);
// //         commit(sections.filter((s) => s.id !== id), { desktop: removeKey(order.desktop, key), mobile: removeKey(order.mobile, key) });
// //         if (selectedId === id) setSelectedId(null);
// //     };

// //     const patchSection = (id, patch) => commit(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)), order);
// //     const patchData = (id, dataPatch) => commit(sections.map((s) => (s.id === id ? { ...s, data: { ...s.data, ...dataPatch } } : s)), order);

// //     /* ----- image upload (same endpoint as the page banner; .webp only, max 200 KB) ----- */
// //     const uploadImage = async (file) => {
// //         if (!file) return "";
// //         if (file.type !== "image/webp") { toast.error("Only .webp images are allowed."); return ""; }
// //         if (file.size > MAX_IMAGE_BYTES) { toast.error(`Image must be 200 KB or smaller (selected: ${Math.round(file.size / 1024)} KB).`); return ""; }
// //         const form = new FormData();
// //         form.append("banner_image", file);
// //         try {
// //             const res = await api.post("/cms-pages/upload-banner-image", form, { headers: headers() });
// //             return res.data?.url || "";
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Image upload failed.");
// //             return "";
// //         }
// //     };

// //     /* ----- one editor per section type ----- */
// //     const renderEditor = (section) => {
// //         const { data } = section;
// //         const set = (patch) => patchData(section.id, patch);
// //         switch (section.type) {
// //             case "banner":
// //                 return (
// //                     <>
// //                         <ImageInput upload={uploadImage} value={data.image} alt={data.alt} onValue={(image) => set({ image })} onAlt={(alt) => set({ alt })} label="Desktop banner" recommendedSize="Recommended: 1600 × 700 px (wide 16:7)." />
// //                         <ImageInput upload={uploadImage} value={data.mobileImage || ""} alt={data.alt} onValue={(mobileImage) => set({ mobileImage })} onAlt={(alt) => set({ alt })} label="Mobile banner (optional)" recommendedSize="Recommended: 750 × 1000 px (portrait 3:4). Leave empty to use the desktop image on phones." />
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Sub heading" className="col-12"><input className="form-control" maxLength={400} value={data.subheading} onChange={(e) => set({ subheading: e.target.value })} /></Field>
// //                         <Field label="Button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// //                         <Field label="Button link" hint="/contact or https://…"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// //                         <Field label="Height" className="col-md-4">
// //                             <select className="form-select" value={data.height} onChange={(e) => set({ height: e.target.value })}><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select>
// //                         </Field>
// //                         <Field label="Text alignment" className="col-md-4">
// //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="left">Left</option><option value="center">Centre</option></select>
// //                         </Field>
// //                         <Field label={`Dark overlay: ${data.overlay}%`} className="col-md-4">
// //                             <input type="range" className="form-range" min={0} max={80} value={data.overlay} onChange={(e) => set({ overlay: Number(e.target.value) })} />
// //                         </Field>
// //                     </>
// //                 );
// //             case "text":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <div className="col-12 mb-3">
// //                             <label className="form-label fw-semibold small mb-1">Text</label>
// //                             <div className="border rounded p-3 bg-white mb-2" style={{ maxHeight: 140, overflow: "hidden" }}>
// //                                 {data.html ? <div className="small text-muted" dangerouslySetInnerHTML={{ __html: data.html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "") }} /> : <span className="text-muted small">No text yet.</span>}
// //                             </div>
// //                             <button type="button" className="btn btn-sm btn-primary" onClick={() => setTextDraft({ id: section.id, html: data.html })}>Edit text in the editor</button>
// //                             <div className="form-text">Use {"{city}"} anywhere in the text to insert the page name (handy for city templates).</div>
// //                         </div>
// //                     </>
// //                 );
// //             case "gallery":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Images per row" className="col-md-3">
// //                             <select className="form-select" value={data.columns} onChange={(e) => set({ columns: Number(e.target.value) })}><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option></select>
// //                         </Field>
// //                         <ListEditor
// //                             title="Image" addLabel="Add image" max={24} blank={{ url: "", alt: "", caption: "", visibleOn: ["desktop", "tablet", "mobile"] }}
// //                             items={data.images.length ? data.images : []}
// //                             onChange={(images) => set({ images })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <ImageInput upload={uploadImage} value={item.url} alt={item.alt} onValue={(url) => update({ url })} onAlt={(alt) => update({ alt })} visibleOn={item.visibleOn} onVisibleOn={(visibleOn) => update({ visibleOn })} />
// //                                     <Field label="Caption (optional)" className="col-12"><input className="form-control" maxLength={200} value={item.caption} onChange={(e) => update({ caption: e.target.value })} /></Field>
// //                                 </>
// //                             )}
// //                         />
// //                     </>
// //                 );
// //             case "faq":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Intro (optional)" className="col-12"><input className="form-control" maxLength={600} value={data.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
// //                         <ListEditor
// //                             title="Question" addLabel="Add question" max={30} blank={{ question: "", answer: "" }}
// //                             items={data.items} onChange={(items) => set({ items })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <Field label="Question" className="col-12"><input className="form-control" maxLength={300} value={item.question} onChange={(e) => update({ question: e.target.value })} /></Field>
// //                                     <Field label="Answer" className="col-12"><textarea className="form-control" rows={3} maxLength={3000} value={item.answer} onChange={(e) => update({ answer: e.target.value })} /></Field>
// //                                 </>
// //                             )}
// //                         />
// //                         <div className="col-12 form-text mb-2">These questions are also added to the page&apos;s FAQ structured data (SEO).</div>
// //                     </>
// //                 );
// //             case "testimonials":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <ListEditor
// //                             title="Testimonial" addLabel="Add testimonial" max={12} blank={{ name: "", designation: "", review: "", image: "", imageAlt: "", imageVisibleOn: ["desktop", "tablet", "mobile"] }}
// //                             items={data.items} onChange={(items) => set({ items })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <Field label="Client name"><input className="form-control" maxLength={120} value={item.name} onChange={(e) => update({ name: e.target.value })} /></Field>
// //                                     <Field label="Designation / city"><input className="form-control" maxLength={120} value={item.designation} onChange={(e) => update({ designation: e.target.value })} /></Field>
// //                                     <Field label="Review" className="col-12"><textarea className="form-control" rows={3} maxLength={1200} value={item.review} onChange={(e) => update({ review: e.target.value })} /></Field>
// //                                     <ImageInput upload={uploadImage} label="Client photo (optional)" value={item.image} alt={item.imageAlt} onValue={(image) => update({ image })} onAlt={(imageAlt) => update({ imageAlt })} visibleOn={item.imageVisibleOn} onVisibleOn={(imageVisibleOn) => update({ imageVisibleOn })} />
// //                                 </>
// //                             )}
// //                         />
// //                     </>
// //                 );
// //             case "cta":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Text" className="col-12"><input className="form-control" maxLength={600} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// //                         <Field label="Main button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// //                         <Field label="Main button link"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// //                         <Field label="Second button text (optional)"><input className="form-control" maxLength={60} value={data.secondaryText} onChange={(e) => set({ secondaryText: e.target.value })} /></Field>
// //                         <Field label="Second button link"><input className="form-control" value={data.secondaryUrl} onChange={(e) => set({ secondaryUrl: e.target.value })} /></Field>
// //                         <Field label="Style" className="col-md-4">
// //                             <select className="form-select" value={data.style} onChange={(e) => set({ style: e.target.value })}><option value="orange">HCI orange</option><option value="dark">Dark</option><option value="light">Light</option></select>
// //                         </Field>
// //                         <Field label="Alignment" className="col-md-4">
// //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="center">Centre</option><option value="left">Left</option></select>
// //                         </Field>
// //                     </>
// //                 );
// //             case "form":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Text above the form (optional)" className="col-12"><input className="form-control" maxLength={400} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// //                         <div className="col-12 form-text mb-2">Uses the same enquiry form (and lead validation) as the sidebar form - leads arrive in the usual place.</div>
// //                     </>
// //                 );
// //             default:
// //                 return null;
// //         }
// //     };

// //     /* ----- row buttons shown inside SectionOrderManager ----- */
// //     const renderActions = (key) => {
// //         if (!isCustomKey(key)) return <span className="badge bg-light text-muted border">built-in</span>;
// //         const section = sections.find((s) => sectionKey(s) === key);
// //         if (!section) return null;
// //         return (
// //             <div className="d-flex gap-1">
// //                 <button type="button" className={`btn btn-sm ${selectedId === section.id ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setSelectedId(selectedId === section.id ? null : section.id)}>Edit</button>
// //                 <button type="button" className="btn btn-sm btn-outline-secondary" title="Duplicate" onClick={() => copySection(section.id)}>⧉</button>
// //                 <button type="button" className="btn btn-sm btn-outline-secondary" title={section.hidden ? "Show on the page" : "Hide from the page"} onClick={() => patchSection(section.id, { hidden: !section.hidden })}>{section.hidden ? "🚫" : "👁"}</button>
// //                 <button type="button" className="btn btn-sm btn-outline-danger" title="Remove" onClick={() => deleteSection(section.id)}>✕</button>
// //             </div>
// //         );
// //     };

// //     return (
// //         <div>
// //             {/* 1. add */}
// //             <div className="card mb-3">
// //                 <div className="card-header bg-light"><strong>Add a section</strong> <span className="text-muted small">({sections.length}/{MAX_CUSTOM_SECTIONS} custom sections)</span></div>
// //                 <div className="card-body d-flex flex-wrap gap-2">
// //                     {SECTION_TYPES.map((t) => (
// //                         <button key={t.type} type="button" className="btn btn-outline-dark btn-sm text-start" title={t.hint} onClick={() => addSection(t.type)}>
// //                             <span className="me-1">{t.icon}</span>{t.label}
// //                         </button>
// //                     ))}
// //                 </div>
// //             </div>

// //             {/* 2. templates */}
// //             <div className="card mb-3">
// //                 <div className="card-header bg-light"><strong>Layout templates</strong> <span className="text-muted small">- reuse a layout (for example a city page) on other {scope === "blog" ? "blogs" : "pages"}</span></div>
// //                 <div className="card-body">
// //                     <div className="row g-2 align-items-end">
// //                         <div className="col-md-5">
// //                             <label className="form-label small fw-semibold mb-1">Apply a saved template</label>
// //                             <select className="form-select" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
// //                                 <option value="">{templates.length ? "Choose a template…" : "No templates saved yet"}</option>
// //                                 {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({(t.layout?.sections || []).length} sections)</option>)}
// //                             </select>
// //                         </div>
// //                         <div className="col-md-3 d-flex gap-2">
// //                             <button type="button" className="btn btn-outline-primary" disabled={!templateId} onClick={applyTemplate}>Apply</button>
// //                             <button type="button" className="btn btn-outline-danger" disabled={!templateId} onClick={deleteTemplate}>Delete</button>
// //                         </div>
// //                         <div className="col-md-4" />
// //                         <div className="col-md-5">
// //                             <label className="form-label small fw-semibold mb-1">Save this layout as a template</label>
// //                             <input className="form-control" maxLength={120} placeholder="e.g. City page template" value={templateName} onChange={(e) => setTemplateName(e.target.value)} />
// //                         </div>
// //                         <div className="col-md-3">
// //                             <button type="button" className="btn btn-primary" disabled={busy === "save"} onClick={saveTemplate}>{busy === "save" ? "Saving…" : "Save template"}</button>
// //                         </div>
// //                     </div>
// //                     <div className="form-text mt-2">A template keeps the custom sections (with their text) and the section order. The built-in sections&apos; own content (process steps, stats …) is not copied.</div>
// //                 </div>
// //             </div>

// //             {/* 3. order (drag and drop) with the section buttons */}
// //             <SectionOrderManager
// //                 value={order}
// //                 onChange={(next) => commit(sections, { desktop: tools.normalizeOrder(next.desktop), mobile: tools.normalizeOrder(next.mobile) })}
// //                 sections={entries}
// //                 renderActions={renderActions}
// //             />

// //             {/* 4. editor of the chosen section */}
// //             {selected && (
// //                 <div className="card mt-4 border-primary">
// //                     <div className="card-header d-flex flex-wrap align-items-center gap-2 bg-light">
// //                         <strong>Editing: {TYPE_LABELS[selected.type]}</strong>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={() => setSelectedId(null)}>Close</button>
// //                     </div>
// //                     <div className="card-body">
// //                         <div className="row">
// //                             <Field label="Name (only shown here)" className="col-md-6"><input className="form-control" maxLength={80} placeholder="e.g. Noida offer banner" value={selected.name} onChange={(e) => patchSection(selected.id, { name: e.target.value })} /></Field>
// //                             <Field label="Where it shows" className="col-md-4">
// //                                 <select className="form-select" value={selected.placement} onChange={(e) => patchSection(selected.id, { placement: e.target.value })}>
// //                                     {PLACEMENTS.filter((p) => allowBottom || p.value !== "bottom").map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
// //                                 </select>
// //                             </Field>
// //                             <Field label="Visible" className="col-md-2">
// //                                 <div className="form-check form-switch mt-2"><input className="form-check-input" type="checkbox" checked={!selected.hidden} onChange={(e) => patchSection(selected.id, { hidden: !e.target.checked })} /></div>
// //                             </Field>
// //                             <div className="col-12 mb-3">
// //                                 <DeviceVisibilityControls value={selected.visibleOn} onChange={(visibleOn) => patchSection(selected.id, { visibleOn })} label="Show this section on devices" />
// //                             </div>
// //                             {renderEditor(selected)}
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}

// //             {/* GrapesJS popup for Text sections (own overlay - the page editor is already inside a Bootstrap modal) */}
// //             {mounted && textDraft && createPortal(
// //                 <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
// //                     <div className="bg-white rounded-3 d-flex flex-column" style={{ width: "min(1200px, 100%)", height: "min(90vh, 900px)" }}>
// //                         <div className="d-flex align-items-center gap-2 p-3 border-bottom">
// //                             <strong className="flex-grow-1">Edit text section</strong>
// //                             <button type="button" className="btn btn-outline-secondary" onClick={() => setTextDraft(null)}>Cancel</button>
// //                             <button type="button" className="btn btn-primary" onClick={() => { patchData(textDraft.id, { html: textDraft.html }); setTextDraft(null); }}>Done</button>
// //                         </div>
// //                         <div className="flex-grow-1" style={{ overflow: "auto" }}>
// //                             <GrapesEditorComponent pageData={textDraft.html} setPageData={(html) => setTextDraft((prev) => (prev ? { ...prev, html } : prev))} />
// //                         </div>
// //                     </div>
// //                 </div>,
// //                 document.body
// //             )}
// //         </div>
// //     );
// // }




// // "use client";
// // // CMS Section Builder (Task 8): add / remove / duplicate / hide / reorder sections on a page or blog,
// // // edit each one, and save the whole layout as a reusable template (e.g. a "City page" template).
// // // Put at: src/app/components/SectionBuilder.jsx
// // //
// // // It sits on top of your existing section order: the built-in sections stay as they are and every custom
// // // section joins the SAME desktop / mobile order lists (drag and drop is SectionOrderManager).
// // //
// // // Props
// // //   customSections  array   state.customSections            (from pageSettingsToState / blogSettingsToState)
// // //   sectionOrder    object  state.sectionOrder  { desktop, mobile }
// // //   onChange        fn      ({ customSections, sectionOrder }) => void
// // //   baseSections    array   PAGE_SECTIONS or BLOG_SECTIONS  (the built-in sections of that layout)
// // //   scope           string  "page" | "blog"  - which templates are listed / saved
// // //   allowBottom     bool    false for blogs (they have no full-width bottom strip)
// // //   authToken       string  optional, falls back to localStorage "token"
// // import React, { useCallback, useEffect, useMemo, useState } from "react";
// // import { createPortal } from "react-dom";
// // import dynamic from "next/dynamic";
// // import { toast } from "react-toastify";
// // import api from "@/utils/api";
// // import SectionOrderManager from "@/app/components/SectionOrderManager";
// // import {
// //     HEADING_TAGS,
// //     PLACEMENTS,
// //     SECTION_TYPES,
// //     TYPE_LABELS,
// //     MAX_CUSTOM_SECTIONS,
// //     buildSectionTools,
// //     customOrderEntries,
// //     duplicateSection,
// //     insertKeyAfter,
// //     insertKeyAfterColumn,
// //     isCustomKey,
// //     layoutToTemplate,
// //     newSection,
// //     removeKey,
// //     sectionKey,
// //     templateToLayout,
// // } from "@/utils/sectionBuilder";

// // const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// // const MAX_IMAGE_BYTES = 1024 * 1024; // same rule as every other CMS image upload: max 1 MB, the server converts to WebP under 200 KB

// // /* ---------- small form helpers ---------- */

// // const Field = ({ label, children, className = "col-md-6", hint }) => (
// //     <div className={`${className} mb-3`}>
// //         <label className="form-label fw-semibold small mb-1">{label}</label>
// //         {children}
// //         {hint && <div className="form-text">{hint}</div>}
// //     </div>
// // );

// // const TagSelect = ({ value, onChange }) => (
// //     <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
// //         {HEADING_TAGS.map((tag) => <option key={tag} value={tag}>{tag.toUpperCase()}</option>)}
// //     </select>
// // );

// // const HeadingFields = ({ data, set }) => (
// //     <>
// //         <Field label="Heading" className="col-md-9">
// //             <input className="form-control" maxLength={200} value={data.heading} onChange={(e) => set({ heading: e.target.value })} />
// //         </Field>
// //         <Field label="Heading tag" className="col-md-3"><TagSelect value={data.headingTag} onChange={(headingTag) => set({ headingTag })} /></Field>
// //     </>
// // );

// // const moveItem = (list, from, to) => {
// //     if (to < 0 || to >= list.length) return list;
// //     const next = [...list];
// //     const [item] = next.splice(from, 1);
// //     next.splice(to, 0, item);
// //     return next;
// // };

// // // A list with add / remove / up / down. `render(item, update)` draws the fields of one row.
// // function ListEditor({ items, onChange, render, blank, addLabel, max, title }) {
// //     return (
// //         <div className="col-12 mb-2">
// //             {items.map((item, index) => (
// //                 <div className="border rounded p-3 mb-3 bg-white" key={index}>
// //                     <div className="d-flex align-items-center gap-2 mb-2">
// //                         <strong className="small flex-grow-1">{title} {index + 1}</strong>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === 0} onClick={() => onChange(moveItem(items, index, index - 1))} aria-label="Move up">↑</button>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))} aria-label="Move down">↓</button>
// //                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
// //                     </div>
// //                     <div className="row">{render(item, (patch) => onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row))), index)}</div>
// //                 </div>
// //             ))}
// //             <button type="button" className="btn btn-sm btn-outline-primary" disabled={items.length >= max} onClick={() => onChange([...items, { ...blank }])}>
// //                 + {addLabel} ({items.length}/{max})
// //             </button>
// //         </div>
// //     );
// // }

// // // Image URL + upload button + alt text. Defined OUTSIDE the builder so typing never loses focus.
// // function ImageInput({ value, alt, onValue, onAlt, upload, label = "Image" }) {
// //     const [uploading, setUploading] = useState(false);
// //     const pick = async (e) => {
// //         const file = e.target.files?.[0];
// //         e.target.value = "";
// //         setUploading(true);
// //         const url = await upload(file);
// //         setUploading(false);
// //         if (url) onValue(url);
// //     };
// //     return (
// //         <>
// //             <Field label={`${label} (JPG, PNG or WebP, max 1 MB - auto-converted to WebP)`} className="col-md-7">
// //                 <div className="input-group">
// //                     <input className="form-control" placeholder="Image URL" value={value} onChange={(e) => onValue(e.target.value)} />
// //                     <label className={`btn btn-outline-secondary mb-0 ${uploading ? "disabled" : ""}`}>
// //                         {uploading ? "Uploading…" : "Upload"}
// //                         <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={pick} />
// //                     </label>
// //                 </div>
// //                 {value && <img src={value} alt="" style={{ height: 56, marginTop: 8, borderRadius: 6 }} />}
// //             </Field>
// //             <Field label="Alt text" className="col-md-5" hint={value && !alt ? "Add alt text for SEO." : undefined}>
// //                 <input className={`form-control ${value && !alt ? "border-warning" : ""}`} maxLength={255} value={alt} onChange={(e) => onAlt(e.target.value)} />
// //             </Field>
// //         </>
// //     );
// // }

// // /* ---------- main component ---------- */

// // export default function SectionBuilder({
// //     customSections = [],
// //     sectionOrder,
// //     onChange,
// //     baseSections,
// //     scope = "page",
// //     allowBottom = true,
// //     authToken,
// // }) {
// //     // already cleaned when the page / blog was loaded; NOT re-trimmed here, otherwise typing a space would be swallowed
// //     const sections = useMemo(() => (Array.isArray(customSections) ? customSections : []), [customSections]);
// //     const entries = useMemo(() => [...baseSections, ...customOrderEntries(sections)], [baseSections, sections]);
// //     const tools = useMemo(() => buildSectionTools(baseSections, sections), [baseSections, sections]);
// //     const order = useMemo(() => ({ desktop: tools.normalizeOrder(sectionOrder?.desktop), mobile: tools.normalizeOrder(sectionOrder?.mobile) }), [tools, sectionOrder]);

// //     const [selectedId, setSelectedId] = useState(null);
// //     const [textDraft, setTextDraft] = useState(null); // { id, html } while the GrapesJS popup is open
// //     const [templates, setTemplates] = useState([]);
// //     const [templateId, setTemplateId] = useState("");
// //     const [templateName, setTemplateName] = useState("");
// //     const [busy, setBusy] = useState("");
// //     const [mounted, setMounted] = useState(false);
// //     useEffect(() => { setMounted(true); }, []);

// //     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);
// //     const commit = (nextSections, nextOrder) => onChange({ customSections: nextSections, sectionOrder: nextOrder });
// //     const selected = sections.find((s) => s.id === selectedId) || null;

// //     /* ----- templates (backend: /layout-templates) ----- */
// //     const loadTemplates = useCallback(async () => {
// //         try {
// //             const res = await api.get("/layout-templates", { params: { scope }, headers: headers() });
// //             setTemplates(Array.isArray(res.data) ? res.data : []);
// //         } catch {
// //             setTemplates([]);
// //         }
// //     }, [scope, headers]);
// //     useEffect(() => { loadTemplates(); }, [loadTemplates]);

// //     const saveTemplate = async () => {
// //         const name = templateName.trim();
// //         if (!name) return toast.error("Give the template a name first.");
// //         if (!sections.length) return toast.error("Add at least one section before saving a template.");
// //         setBusy("save");
// //         try {
// //             await api.post("/layout-templates", { name, scope, layout: layoutToTemplate(sections, order) }, { headers: headers() });
// //             toast.success(`Template "${name}" saved.`);
// //             setTemplateName("");
// //             loadTemplates();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not save the template.");
// //         } finally {
// //             setBusy("");
// //         }
// //     };

// //     const applyTemplate = () => {
// //         const template = templates.find((t) => String(t.id) === String(templateId));
// //         if (!template) return toast.error("Choose a template first.");
// //         if (sections.length && !window.confirm("Applying a template replaces the custom sections on this page (built-in sections stay). Continue?")) return;
// //         const layout = templateToLayout(template.layout, { allowBottom });
// //         const nextTools = buildSectionTools(baseSections, layout.customSections);
// //         commit(layout.customSections, {
// //             desktop: nextTools.normalizeOrder(layout.sectionOrder.desktop),
// //             mobile: nextTools.normalizeOrder(layout.sectionOrder.mobile),
// //         });
// //         setSelectedId(null);
// //         toast.success(`Template "${template.name}" applied. Remember to save the ${scope}.`);
// //     };

// //     const deleteTemplate = async () => {
// //         const template = templates.find((t) => String(t.id) === String(templateId));
// //         if (!template) return;
// //         if (!window.confirm(`Delete the template "${template.name}"?`)) return;
// //         try {
// //             await api.delete(`/layout-templates/${template.id}`, { headers: headers() });
// //             toast.success("Template deleted.");
// //             setTemplateId("");
// //             loadTemplates();
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Only an admin can delete templates.");
// //         }
// //     };

// //     /* ----- section actions ----- */
// //     const addSection = (type) => {
// //         if (sections.length >= MAX_CUSTOM_SECTIONS) return toast.error(`A page can have up to ${MAX_CUSTOM_SECTIONS} custom sections.`);
// //         const section = newSection(type);
// //         if (!allowBottom && section.placement === "bottom") section.placement = "main";
// //         const key = sectionKey(section);
// //         const nextEntries = [...baseSections, ...customOrderEntries([...sections, section])];
// //         commit([...sections, section], {
// //             desktop: insertKeyAfterColumn(order.desktop, key, section.placement, nextEntries),
// //             mobile: insertKeyAfterColumn(order.mobile, key, section.placement, nextEntries),
// //         });
// //         setSelectedId(section.id);
// //     };

// //     const copySection = (id) => {
// //         const index = sections.findIndex((s) => s.id === id);
// //         if (index < 0) return;
// //         const copy = duplicateSection(sections[index]);
// //         const next = [...sections];
// //         next.splice(index + 1, 0, copy);
// //         commit(next, {
// //             desktop: insertKeyAfter(order.desktop, sectionKey(copy), sectionKey(sections[index])),
// //             mobile: insertKeyAfter(order.mobile, sectionKey(copy), sectionKey(sections[index])),
// //         });
// //         setSelectedId(copy.id);
// //     };

// //     const deleteSection = (id) => {
// //         const target = sections.find((s) => s.id === id);
// //         if (!target || !window.confirm("Remove this section from the page?")) return;
// //         const key = sectionKey(target);
// //         commit(sections.filter((s) => s.id !== id), { desktop: removeKey(order.desktop, key), mobile: removeKey(order.mobile, key) });
// //         if (selectedId === id) setSelectedId(null);
// //     };

// //     const patchSection = (id, patch) => commit(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)), order);
// //     const patchData = (id, dataPatch) => commit(sections.map((s) => (s.id === id ? { ...s, data: { ...s.data, ...dataPatch } } : s)), order);

// //     /* ----- image upload (same endpoint as the page banner; JPG/PNG/WebP/AVIF, max 1 MB) ----- */
// //     const uploadImage = async (file) => {
// //         if (!file) return "";
// //         if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) { toast.error("Only JPG, PNG, WebP or AVIF images are allowed."); return ""; }
// //         if (file.size > MAX_IMAGE_BYTES) { toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`); return ""; }
// //         const form = new FormData();
// //         form.append("banner_image", file);
// //         try {
// //             const res = await api.post("/cms-pages/upload-banner-image", form, { headers: headers() });
// //             return res.data?.url || "";
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Image upload failed.");
// //             return "";
// //         }
// //     };

// //     /* ----- one editor per section type ----- */
// //     const renderEditor = (section) => {
// //         const { data } = section;
// //         const set = (patch) => patchData(section.id, patch);
// //         switch (section.type) {
// //             case "banner":
// //                 return (
// //                     <>
// //                         <ImageInput upload={uploadImage} value={data.image} alt={data.alt} onValue={(image) => set({ image })} onAlt={(alt) => set({ alt })} label="Banner image" />
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Sub heading" className="col-12"><input className="form-control" maxLength={400} value={data.subheading} onChange={(e) => set({ subheading: e.target.value })} /></Field>
// //                         <Field label="Button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// //                         <Field label="Button link" hint="/contact or https://…"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// //                         <Field label="Height" className="col-md-4">
// //                             <select className="form-select" value={data.height} onChange={(e) => set({ height: e.target.value })}><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select>
// //                         </Field>
// //                         <Field label="Text alignment" className="col-md-4">
// //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="left">Left</option><option value="center">Centre</option></select>
// //                         </Field>
// //                         <Field label={`Dark overlay: ${data.overlay}%`} className="col-md-4">
// //                             <input type="range" className="form-range" min={0} max={80} value={data.overlay} onChange={(e) => set({ overlay: Number(e.target.value) })} />
// //                         </Field>
// //                     </>
// //                 );
// //             case "text":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <div className="col-12 mb-3">
// //                             <label className="form-label fw-semibold small mb-1">Text</label>
// //                             <div className="border rounded p-3 bg-white mb-2" style={{ maxHeight: 140, overflow: "hidden" }}>
// //                                 {data.html ? <div className="small text-muted" dangerouslySetInnerHTML={{ __html: data.html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "") }} /> : <span className="text-muted small">No text yet.</span>}
// //                             </div>
// //                             <button type="button" className="btn btn-sm btn-primary" onClick={() => setTextDraft({ id: section.id, html: data.html })}>Edit text in the editor</button>
// //                             <div className="form-text">Use {"{city}"} anywhere in the text to insert the page name (handy for city templates).</div>
// //                         </div>
// //                     </>
// //                 );
// //             case "gallery":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Images per row" className="col-md-3">
// //                             <select className="form-select" value={data.columns} onChange={(e) => set({ columns: Number(e.target.value) })}><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option></select>
// //                         </Field>
// //                         <ListEditor
// //                             title="Image" addLabel="Add image" max={24} blank={{ url: "", alt: "", caption: "" }}
// //                             items={data.images.length ? data.images : []}
// //                             onChange={(images) => set({ images })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <ImageInput upload={uploadImage} value={item.url} alt={item.alt} onValue={(url) => update({ url })} onAlt={(alt) => update({ alt })} />
// //                                     <Field label="Caption (optional)" className="col-12"><input className="form-control" maxLength={200} value={item.caption} onChange={(e) => update({ caption: e.target.value })} /></Field>
// //                                 </>
// //                             )}
// //                         />
// //                     </>
// //                 );
// //             case "faq":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Intro (optional)" className="col-12"><input className="form-control" maxLength={600} value={data.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
// //                         <ListEditor
// //                             title="Question" addLabel="Add question" max={30} blank={{ question: "", answer: "" }}
// //                             items={data.items} onChange={(items) => set({ items })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <Field label="Question" className="col-12"><input className="form-control" maxLength={300} value={item.question} onChange={(e) => update({ question: e.target.value })} /></Field>
// //                                     <Field label="Answer" className="col-12"><textarea className="form-control" rows={3} maxLength={3000} value={item.answer} onChange={(e) => update({ answer: e.target.value })} /></Field>
// //                                 </>
// //                             )}
// //                         />
// //                         <div className="col-12 form-text mb-2">These questions are also added to the page&apos;s FAQ structured data (SEO).</div>
// //                     </>
// //                 );
// //             case "testimonials":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <ListEditor
// //                             title="Testimonial" addLabel="Add testimonial" max={12} blank={{ name: "", designation: "", review: "", image: "", imageAlt: "" }}
// //                             items={data.items} onChange={(items) => set({ items })}
// //                             render={(item, update) => (
// //                                 <>
// //                                     <Field label="Client name"><input className="form-control" maxLength={120} value={item.name} onChange={(e) => update({ name: e.target.value })} /></Field>
// //                                     <Field label="Designation / city"><input className="form-control" maxLength={120} value={item.designation} onChange={(e) => update({ designation: e.target.value })} /></Field>
// //                                     <Field label="Review" className="col-12"><textarea className="form-control" rows={3} maxLength={1200} value={item.review} onChange={(e) => update({ review: e.target.value })} /></Field>
// //                                     <ImageInput upload={uploadImage} label="Photo (optional)" value={item.image} alt={item.imageAlt} onValue={(image) => update({ image })} onAlt={(imageAlt) => update({ imageAlt })} />
// //                                 </>
// //                             )}
// //                         />
// //                     </>
// //                 );
// //             case "cta":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Text" className="col-12"><input className="form-control" maxLength={600} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// //                         <Field label="Main button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
// //                         <Field label="Main button link"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
// //                         <Field label="Second button text (optional)"><input className="form-control" maxLength={60} value={data.secondaryText} onChange={(e) => set({ secondaryText: e.target.value })} /></Field>
// //                         <Field label="Second button link"><input className="form-control" value={data.secondaryUrl} onChange={(e) => set({ secondaryUrl: e.target.value })} /></Field>
// //                         <Field label="Style" className="col-md-4">
// //                             <select className="form-select" value={data.style} onChange={(e) => set({ style: e.target.value })}><option value="orange">HCI orange</option><option value="dark">Dark</option><option value="light">Light</option></select>
// //                         </Field>
// //                         <Field label="Alignment" className="col-md-4">
// //                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="center">Centre</option><option value="left">Left</option></select>
// //                         </Field>
// //                     </>
// //                 );
// //             case "form":
// //                 return (
// //                     <>
// //                         <HeadingFields data={data} set={set} />
// //                         <Field label="Text above the form (optional)" className="col-12"><input className="form-control" maxLength={400} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
// //                         <div className="col-12 form-text mb-2">Uses the same enquiry form (and lead validation) as the sidebar form - leads arrive in the usual place.</div>
// //                     </>
// //                 );
// //             default:
// //                 return null;
// //         }
// //     };

// //     /* ----- row buttons shown inside SectionOrderManager ----- */
// //     const renderActions = (key) => {
// //         if (!isCustomKey(key)) return <span className="badge bg-light text-muted border">built-in</span>;
// //         const section = sections.find((s) => sectionKey(s) === key);
// //         if (!section) return null;
// //         return (
// //             <div className="d-flex gap-1">
// //                 <button type="button" className={`btn btn-sm ${selectedId === section.id ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setSelectedId(selectedId === section.id ? null : section.id)}>Edit</button>
// //                 <button type="button" className="btn btn-sm btn-outline-secondary" title="Duplicate" onClick={() => copySection(section.id)}>⧉</button>
// //                 <button type="button" className="btn btn-sm btn-outline-secondary" title={section.hidden ? "Show on the page" : "Hide from the page"} onClick={() => patchSection(section.id, { hidden: !section.hidden })}>{section.hidden ? "🚫" : "👁"}</button>
// //                 <button type="button" className="btn btn-sm btn-outline-danger" title="Remove" onClick={() => deleteSection(section.id)}>✕</button>
// //             </div>
// //         );
// //     };

// //     return (
// //         <div>
// //             {/* 1. add */}
// //             <div className="card mb-3">
// //                 <div className="card-header bg-light"><strong>Add a section</strong> <span className="text-muted small">({sections.length}/{MAX_CUSTOM_SECTIONS} custom sections)</span></div>
// //                 <div className="card-body d-flex flex-wrap gap-2">
// //                     {SECTION_TYPES.map((t) => (
// //                         <button key={t.type} type="button" className="btn btn-outline-dark btn-sm text-start" title={t.hint} onClick={() => addSection(t.type)}>
// //                             <span className="me-1">{t.icon}</span>{t.label}
// //                         </button>
// //                     ))}
// //                 </div>
// //             </div>

// //             {/* 2. templates */}
// //             <div className="card mb-3">
// //                 <div className="card-header bg-light"><strong>Layout templates</strong> <span className="text-muted small">- reuse a layout (for example a city page) on other {scope === "blog" ? "blogs" : "pages"}</span></div>
// //                 <div className="card-body">
// //                     <div className="row g-2 align-items-end">
// //                         <div className="col-md-5">
// //                             <label className="form-label small fw-semibold mb-1">Apply a saved template</label>
// //                             <select className="form-select" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
// //                                 <option value="">{templates.length ? "Choose a template…" : "No templates saved yet"}</option>
// //                                 {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({(t.layout?.sections || []).length} sections)</option>)}
// //                             </select>
// //                         </div>
// //                         <div className="col-md-3 d-flex gap-2">
// //                             <button type="button" className="btn btn-outline-primary" disabled={!templateId} onClick={applyTemplate}>Apply</button>
// //                             <button type="button" className="btn btn-outline-danger" disabled={!templateId} onClick={deleteTemplate}>Delete</button>
// //                         </div>
// //                         <div className="col-md-4" />
// //                         <div className="col-md-5">
// //                             <label className="form-label small fw-semibold mb-1">Save this layout as a template</label>
// //                             <input className="form-control" maxLength={120} placeholder="e.g. City page template" value={templateName} onChange={(e) => setTemplateName(e.target.value)} />
// //                         </div>
// //                         <div className="col-md-3">
// //                             <button type="button" className="btn btn-primary" disabled={busy === "save"} onClick={saveTemplate}>{busy === "save" ? "Saving…" : "Save template"}</button>
// //                         </div>
// //                     </div>
// //                     <div className="form-text mt-2">A template keeps the custom sections (with their text) and the section order. The built-in sections&apos; own content (process steps, stats …) is not copied.</div>
// //                 </div>
// //             </div>

// //             {/* 3. order (drag and drop) with the section buttons */}
// //             <SectionOrderManager
// //                 value={order}
// //                 onChange={(next) => commit(sections, { desktop: tools.normalizeOrder(next.desktop), mobile: tools.normalizeOrder(next.mobile) })}
// //                 sections={entries}
// //                 renderActions={renderActions}
// //             />

// //             {/* 4. editor of the chosen section */}
// //             {selected && (
// //                 <div className="card mt-4 border-primary">
// //                     <div className="card-header d-flex flex-wrap align-items-center gap-2 bg-light">
// //                         <strong>Editing: {TYPE_LABELS[selected.type]}</strong>
// //                         <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={() => setSelectedId(null)}>Close</button>
// //                     </div>
// //                     <div className="card-body">
// //                         <div className="row">
// //                             <Field label="Name (only shown here)" className="col-md-6"><input className="form-control" maxLength={80} placeholder="e.g. Noida offer banner" value={selected.name} onChange={(e) => patchSection(selected.id, { name: e.target.value })} /></Field>
// //                             <Field label="Where it shows" className="col-md-4">
// //                                 <select className="form-select" value={selected.placement} onChange={(e) => patchSection(selected.id, { placement: e.target.value })}>
// //                                     {PLACEMENTS.filter((p) => allowBottom || p.value !== "bottom").map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
// //                                 </select>
// //                             </Field>
// //                             <Field label="Visible" className="col-md-2">
// //                                 <div className="form-check form-switch mt-2"><input className="form-check-input" type="checkbox" checked={!selected.hidden} onChange={(e) => patchSection(selected.id, { hidden: !e.target.checked })} /></div>
// //                             </Field>
// //                             {renderEditor(selected)}
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}

// //             {/* GrapesJS popup for Text sections (own overlay - the page editor is already inside a Bootstrap modal) */}
// //             {mounted && textDraft && createPortal(
// //                 <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
// //                     <div className="bg-white rounded-3 d-flex flex-column" style={{ width: "min(1200px, 100%)", height: "min(90vh, 900px)" }}>
// //                         <div className="d-flex align-items-center gap-2 p-3 border-bottom">
// //                             <strong className="flex-grow-1">Edit text section</strong>
// //                             <button type="button" className="btn btn-outline-secondary" onClick={() => setTextDraft(null)}>Cancel</button>
// //                             <button type="button" className="btn btn-primary" onClick={() => { patchData(textDraft.id, { html: textDraft.html }); setTextDraft(null); }}>Done</button>
// //                         </div>
// //                         <div className="flex-grow-1" style={{ overflow: "auto" }}>
// //                             <GrapesEditorComponent pageData={textDraft.html} setPageData={(html) => setTextDraft((prev) => (prev ? { ...prev, html } : prev))} />
// //                         </div>
// //                     </div>
// //                 </div>,
// //                 document.body
// //             )}
// //         </div>
// //     );
// // }



// "use client";
// // CMS Section Builder (Task 8): add / remove / duplicate / hide / reorder sections on a page or blog,
// // edit each one, and save the whole layout as a reusable template (e.g. a "City page" template).
// // Put at: src/app/components/SectionBuilder.jsx
// //
// // It sits on top of your existing section order: the built-in sections stay as they are and every custom
// // section joins the SAME desktop / mobile order lists (drag and drop is SectionOrderManager).
// //
// // Props
// //   customSections  array   state.customSections            (from pageSettingsToState / blogSettingsToState)
// //   sectionOrder    object  state.sectionOrder  { desktop, mobile }
// //   onChange        fn      ({ customSections, sectionOrder }) => void
// //   baseSections    array   PAGE_SECTIONS or BLOG_SECTIONS  (the built-in sections of that layout)
// //   scope           string  "page" | "blog"  - which templates are listed / saved
// //   allowBottom     bool    false for blogs (they have no full-width bottom strip)
// //   authToken       string  optional, falls back to localStorage "token"
// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import { createPortal } from "react-dom";
// import dynamic from "next/dynamic";
// import { toast } from "react-toastify";
// import api from "@/utils/api";
// import SectionOrderManager from "@/app/components/SectionOrderManager";
// import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
// import {
//     HEADING_TAGS,
//     PLACEMENTS,
//     SECTION_TYPES,
//     TYPE_LABELS,
//     MAX_CUSTOM_SECTIONS,
//     buildSectionTools,
//     customOrderEntries,
//     duplicateSection,
//     insertKeyAfter,
//     insertKeyAfterColumn,
//     isCustomKey,
//     layoutToTemplate,
//     newSection,
//     removeKey,
//     sectionKey,
//     templateToLayout,
// } from "@/utils/sectionBuilder";

// const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// const MAX_IMAGE_BYTES = 1024 * 1024; // same rule as every other CMS image upload: max 1 MB, the server converts to WebP under 200 KB

// /* ---------- small form helpers ---------- */

// const Field = ({ label, children, className = "col-md-6", hint }) => (
//     <div className={`${className} mb-3`}>
//         <label className="form-label fw-semibold small mb-1">{label}</label>
//         {children}
//         {hint && <div className="form-text">{hint}</div>}
//     </div>
// );

// const TagSelect = ({ value, onChange }) => (
//     <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
//         {HEADING_TAGS.map((tag) => <option key={tag} value={tag}>{tag.toUpperCase()}</option>)}
//     </select>
// );

// const HeadingFields = ({ data, set }) => (
//     <>
//         <Field label="Heading" className="col-md-9">
//             <input className="form-control" maxLength={200} value={data.heading} onChange={(e) => set({ heading: e.target.value })} />
//         </Field>
//         <Field label="Heading tag" className="col-md-3"><TagSelect value={data.headingTag} onChange={(headingTag) => set({ headingTag })} /></Field>
//     </>
// );

// const moveItem = (list, from, to) => {
//     if (to < 0 || to >= list.length) return list;
//     const next = [...list];
//     const [item] = next.splice(from, 1);
//     next.splice(to, 0, item);
//     return next;
// };

// // A list with add / remove / up / down. `render(item, update)` draws the fields of one row.
// function ListEditor({ items, onChange, render, blank, addLabel, max, title }) {
//     return (
//         <div className="col-12 mb-2">
//             {items.map((item, index) => (
//                 <div className="border rounded p-3 mb-3 bg-white" key={index}>
//                     <div className="d-flex align-items-center gap-2 mb-2">
//                         <strong className="small flex-grow-1">{title} {index + 1}</strong>
//                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === 0} onClick={() => onChange(moveItem(items, index, index - 1))} aria-label="Move up">↑</button>
//                         <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))} aria-label="Move down">↓</button>
//                         <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
//                     </div>
//                     <div className="row">{render(item, (patch) => onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row))), index)}</div>
//                 </div>
//             ))}
//             <button type="button" className="btn btn-sm btn-outline-primary" disabled={items.length >= max} onClick={() => onChange([...items, { ...blank }])}>
//                 + {addLabel} ({items.length}/{max})
//             </button>
//         </div>
//     );
// }

// // Image URL + upload button + alt text. Defined OUTSIDE the builder so typing never loses focus.
// function ImageInput({ value, alt, onValue, onAlt, upload, label = "Image", recommendedSize, visibleOn, onVisibleOn }) {
//     const [uploading, setUploading] = useState(false);
//     const pick = async (e) => {
//         const file = e.target.files?.[0];
//         e.target.value = "";
//         setUploading(true);
//         const url = await upload(file);
//         setUploading(false);
//         if (url) onValue(url);
//     };
//     return (
//         <>
//             <Field label={`${label} (JPG, PNG or WebP, max 1 MB - auto-converted to WebP)`} className="col-md-7" hint={recommendedSize}>
//                 <div className="input-group">
//                     <input className="form-control" placeholder="Image URL" value={value} onChange={(e) => onValue(e.target.value)} />
//                     <label className={`btn btn-outline-secondary mb-0 ${uploading ? "disabled" : ""}`}>
//                         {uploading ? "Uploading…" : "Upload"}
//                         <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={pick} />
//                     </label>
//                 </div>
//                 {value && <img src={value} alt="" style={{ height: 56, marginTop: 8, borderRadius: 6 }} />}
//             </Field>
//             <Field label="Alt text" className="col-md-5" hint={value && !alt ? "Add alt text for SEO." : undefined}>
//                 <input className={`form-control ${value && !alt ? "border-warning" : ""}`} maxLength={255} value={alt} onChange={(e) => onAlt(e.target.value)} />
//             </Field>
//             {onVisibleOn && (
//                 <div className="col-12 mb-3">
//                     <DeviceVisibilityControls value={visibleOn} onChange={onVisibleOn} label={`${label} visibility`} />
//                 </div>
//             )}
//         </>
//     );
// }

// /* ---------- main component ---------- */

// export default function SectionBuilder({
//     customSections = [],
//     sectionOrder,
//     onChange,
//     baseSections,
//     scope = "page",
//     allowBottom = true,
//     authToken,
// }) {
//     // already cleaned when the page / blog was loaded; NOT re-trimmed here, otherwise typing a space would be swallowed
//     const sections = useMemo(() => (Array.isArray(customSections) ? customSections : []), [customSections]);
//     const entries = useMemo(() => [...baseSections, ...customOrderEntries(sections)], [baseSections, sections]);
//     const tools = useMemo(() => buildSectionTools(baseSections, sections), [baseSections, sections]);
//     const order = useMemo(() => ({ desktop: tools.normalizeOrder(sectionOrder?.desktop), mobile: tools.normalizeOrder(sectionOrder?.mobile) }), [tools, sectionOrder]);

//     const [selectedId, setSelectedId] = useState(null);
//     const [textDraft, setTextDraft] = useState(null); // { id, html } while the GrapesJS popup is open
//     const [templates, setTemplates] = useState([]);
//     const [templateId, setTemplateId] = useState("");
//     const [templateName, setTemplateName] = useState("");
//     const [busy, setBusy] = useState("");
//     const [mounted, setMounted] = useState(false);
//     useEffect(() => { setMounted(true); }, []);

//     const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);
//     const commit = (nextSections, nextOrder) => onChange({ customSections: nextSections, sectionOrder: nextOrder });
//     const selected = sections.find((s) => s.id === selectedId) || null;

//     /* ----- templates (backend: /layout-templates) ----- */
//     const loadTemplates = useCallback(async () => {
//         try {
//             const res = await api.get("/layout-templates", { params: { scope }, headers: headers() });
//             setTemplates(Array.isArray(res.data) ? res.data : []);
//         } catch {
//             setTemplates([]);
//         }
//     }, [scope, headers]);
//     useEffect(() => { loadTemplates(); }, [loadTemplates]);

//     const saveTemplate = async () => {
//         const name = templateName.trim();
//         if (!name) return toast.error("Give the template a name first.");
//         if (!sections.length) return toast.error("Add at least one section before saving a template.");
//         setBusy("save");
//         try {
//             await api.post("/layout-templates", { name, scope, layout: layoutToTemplate(sections, order) }, { headers: headers() });
//             toast.success(`Template "${name}" saved.`);
//             setTemplateName("");
//             loadTemplates();
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not save the template.");
//         } finally {
//             setBusy("");
//         }
//     };

//     const applyTemplate = () => {
//         const template = templates.find((t) => String(t.id) === String(templateId));
//         if (!template) return toast.error("Choose a template first.");
//         if (sections.length && !window.confirm("Applying a template replaces the custom sections on this page (built-in sections stay). Continue?")) return;
//         const layout = templateToLayout(template.layout, { allowBottom });
//         const nextTools = buildSectionTools(baseSections, layout.customSections);
//         commit(layout.customSections, {
//             desktop: nextTools.normalizeOrder(layout.sectionOrder.desktop),
//             mobile: nextTools.normalizeOrder(layout.sectionOrder.mobile),
//         });
//         setSelectedId(null);
//         toast.success(`Template "${template.name}" applied. Remember to save the ${scope}.`);
//     };

//     const deleteTemplate = async () => {
//         const template = templates.find((t) => String(t.id) === String(templateId));
//         if (!template) return;
//         if (!window.confirm(`Delete the template "${template.name}"?`)) return;
//         try {
//             await api.delete(`/layout-templates/${template.id}`, { headers: headers() });
//             toast.success("Template deleted.");
//             setTemplateId("");
//             loadTemplates();
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Only an admin can delete templates.");
//         }
//     };

//     /* ----- section actions ----- */
//     const addSection = (type) => {
//         if (sections.length >= MAX_CUSTOM_SECTIONS) return toast.error(`A page can have up to ${MAX_CUSTOM_SECTIONS} custom sections.`);
//         const section = newSection(type);
//         if (!allowBottom && section.placement === "bottom") section.placement = "main";
//         const key = sectionKey(section);
//         const nextEntries = [...baseSections, ...customOrderEntries([...sections, section])];
//         commit([...sections, section], {
//             desktop: insertKeyAfterColumn(order.desktop, key, section.placement, nextEntries),
//             mobile: insertKeyAfterColumn(order.mobile, key, section.placement, nextEntries),
//         });
//         setSelectedId(section.id);
//     };

//     const copySection = (id) => {
//         const index = sections.findIndex((s) => s.id === id);
//         if (index < 0) return;
//         const copy = duplicateSection(sections[index]);
//         const next = [...sections];
//         next.splice(index + 1, 0, copy);
//         commit(next, {
//             desktop: insertKeyAfter(order.desktop, sectionKey(copy), sectionKey(sections[index])),
//             mobile: insertKeyAfter(order.mobile, sectionKey(copy), sectionKey(sections[index])),
//         });
//         setSelectedId(copy.id);
//     };

//     const deleteSection = (id) => {
//         const target = sections.find((s) => s.id === id);
//         if (!target || !window.confirm("Remove this section from the page?")) return;
//         const key = sectionKey(target);
//         commit(sections.filter((s) => s.id !== id), { desktop: removeKey(order.desktop, key), mobile: removeKey(order.mobile, key) });
//         if (selectedId === id) setSelectedId(null);
//     };

//     const patchSection = (id, patch) => commit(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)), order);
//     const patchData = (id, dataPatch) => commit(sections.map((s) => (s.id === id ? { ...s, data: { ...s.data, ...dataPatch } } : s)), order);

//     /* ----- image upload (same endpoint as the page banner; JPG/PNG/WebP/AVIF, max 1 MB) ----- */
//     const uploadImage = async (file) => {
//         if (!file) return "";
//         if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) { toast.error("Only JPG, PNG, WebP or AVIF images are allowed."); return ""; }
//         if (file.size > MAX_IMAGE_BYTES) { toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`); return ""; }
//         const form = new FormData();
//         form.append("banner_image", file);
//         try {
//             const res = await api.post("/cms-pages/upload-banner-image", form, { headers: headers() });
//             return res.data?.url || "";
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Image upload failed.");
//             return "";
//         }
//     };

//     /* ----- one editor per section type ----- */
//     const renderEditor = (section) => {
//         const { data } = section;
//         const set = (patch) => patchData(section.id, patch);
//         switch (section.type) {
//             case "banner":
//                 return (
//                     <>
//                         <ImageInput upload={uploadImage} value={data.image} alt={data.alt} onValue={(image) => set({ image })} onAlt={(alt) => set({ alt })} label="Desktop banner" recommendedSize="Recommended: 1600 × 700 px (wide 16:7)." />
//                         <ImageInput upload={uploadImage} value={data.mobileImage || ""} alt={data.alt} onValue={(mobileImage) => set({ mobileImage })} onAlt={(alt) => set({ alt })} label="Mobile banner (optional)" recommendedSize="Recommended: 750 × 1000 px (portrait 3:4). Leave empty to use the desktop image on phones." />
//                         <HeadingFields data={data} set={set} />
//                         <Field label="Sub heading" className="col-12"><input className="form-control" maxLength={400} value={data.subheading} onChange={(e) => set({ subheading: e.target.value })} /></Field>
//                         <Field label="Button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
//                         <Field label="Button link" hint="/contact or https://…"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
//                         <Field label="Height" className="col-md-4">
//                             <select className="form-select" value={data.height} onChange={(e) => set({ height: e.target.value })}><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select>
//                         </Field>
//                         <Field label="Text alignment" className="col-md-4">
//                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="left">Left</option><option value="center">Centre</option></select>
//                         </Field>
//                         <Field label={`Dark overlay: ${data.overlay}%`} className="col-md-4">
//                             <input type="range" className="form-range" min={0} max={80} value={data.overlay} onChange={(e) => set({ overlay: Number(e.target.value) })} />
//                         </Field>
//                     </>
//                 );
//             case "text":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <div className="col-12 mb-3">
//                             <label className="form-label fw-semibold small mb-1">Text</label>
//                             <div className="border rounded p-3 bg-white mb-2" style={{ maxHeight: 140, overflow: "hidden" }}>
//                                 {data.html ? <div className="small text-muted" dangerouslySetInnerHTML={{ __html: data.html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "") }} /> : <span className="text-muted small">No text yet.</span>}
//                             </div>
//                             <button type="button" className="btn btn-sm btn-primary" onClick={() => setTextDraft({ id: section.id, html: data.html })}>Edit text in the editor</button>
//                             <div className="form-text">Use {"{city}"} anywhere in the text to insert the page name (handy for city templates).</div>
//                         </div>
//                     </>
//                 );
//             case "gallery":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <Field label="Images per row" className="col-md-3">
//                             <select className="form-select" value={data.columns} onChange={(e) => set({ columns: Number(e.target.value) })}><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option></select>
//                         </Field>
//                         <ListEditor
//                             title="Image" addLabel="Add image" max={24} blank={{ url: "", alt: "", caption: "", visibleOn: ["desktop", "tablet", "mobile"] }}
//                             items={data.images.length ? data.images : []}
//                             onChange={(images) => set({ images })}
//                             render={(item, update) => (
//                                 <>
//                                     <ImageInput upload={uploadImage} value={item.url} alt={item.alt} onValue={(url) => update({ url })} onAlt={(alt) => update({ alt })} visibleOn={item.visibleOn} onVisibleOn={(visibleOn) => update({ visibleOn })} />
//                                     <Field label="Caption (optional)" className="col-12"><input className="form-control" maxLength={200} value={item.caption} onChange={(e) => update({ caption: e.target.value })} /></Field>
//                                 </>
//                             )}
//                         />
//                     </>
//                 );
//             case "faq":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <Field label="Intro (optional)" className="col-12"><input className="form-control" maxLength={600} value={data.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
//                         <ListEditor
//                             title="Question" addLabel="Add question" max={30} blank={{ question: "", answer: "" }}
//                             items={data.items} onChange={(items) => set({ items })}
//                             render={(item, update) => (
//                                 <>
//                                     <Field label="Question" className="col-12"><input className="form-control" maxLength={300} value={item.question} onChange={(e) => update({ question: e.target.value })} /></Field>
//                                     <Field label="Answer" className="col-12"><textarea className="form-control" rows={3} maxLength={3000} value={item.answer} onChange={(e) => update({ answer: e.target.value })} /></Field>
//                                 </>
//                             )}
//                         />
//                         <div className="col-12 form-text mb-2">These questions are also added to the page&apos;s FAQ structured data (SEO).</div>
//                     </>
//                 );
//             case "testimonials":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <ListEditor
//                             title="Testimonial" addLabel="Add testimonial" max={12} blank={{ name: "", designation: "", review: "", image: "", imageAlt: "", imageVisibleOn: ["desktop", "tablet", "mobile"] }}
//                             items={data.items} onChange={(items) => set({ items })}
//                             render={(item, update) => (
//                                 <>
//                                     <Field label="Client name"><input className="form-control" maxLength={120} value={item.name} onChange={(e) => update({ name: e.target.value })} /></Field>
//                                     <Field label="Designation / city"><input className="form-control" maxLength={120} value={item.designation} onChange={(e) => update({ designation: e.target.value })} /></Field>
//                                     <Field label="Review" className="col-12"><textarea className="form-control" rows={3} maxLength={1200} value={item.review} onChange={(e) => update({ review: e.target.value })} /></Field>
//                                     <ImageInput upload={uploadImage} label="Client photo (optional)" value={item.image} alt={item.imageAlt} onValue={(image) => update({ image })} onAlt={(imageAlt) => update({ imageAlt })} visibleOn={item.imageVisibleOn} onVisibleOn={(imageVisibleOn) => update({ imageVisibleOn })} />
//                                 </>
//                             )}
//                         />
//                     </>
//                 );
//             case "cta":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <Field label="Text" className="col-12"><input className="form-control" maxLength={600} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
//                         <Field label="Main button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
//                         <Field label="Main button link"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
//                         <Field label="Second button text (optional)"><input className="form-control" maxLength={60} value={data.secondaryText} onChange={(e) => set({ secondaryText: e.target.value })} /></Field>
//                         <Field label="Second button link"><input className="form-control" value={data.secondaryUrl} onChange={(e) => set({ secondaryUrl: e.target.value })} /></Field>
//                         <Field label="Style" className="col-md-4">
//                             <select className="form-select" value={data.style} onChange={(e) => set({ style: e.target.value })}><option value="orange">HCI orange</option><option value="dark">Dark</option><option value="light">Light</option></select>
//                         </Field>
//                         <Field label="Alignment" className="col-md-4">
//                             <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="center">Centre</option><option value="left">Left</option></select>
//                         </Field>
//                     </>
//                 );
//             case "form":
//                 return (
//                     <>
//                         <HeadingFields data={data} set={set} />
//                         <Field label="Text above the form (optional)" className="col-12"><input className="form-control" maxLength={400} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
//                         <div className="col-12 form-text mb-2">Uses the same enquiry form (and lead validation) as the sidebar form - leads arrive in the usual place.</div>
//                     </>
//                 );
//             default:
//                 return null;
//         }
//     };

//     /* ----- row buttons shown inside SectionOrderManager ----- */
//     const renderActions = (key) => {
//         if (!isCustomKey(key)) return <span className="badge bg-light text-muted border">built-in</span>;
//         const section = sections.find((s) => sectionKey(s) === key);
//         if (!section) return null;
//         return (
//             <div className="d-flex gap-1">
//                 <button type="button" className={`btn btn-sm ${selectedId === section.id ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setSelectedId(selectedId === section.id ? null : section.id)}>Edit</button>
//                 <button type="button" className="btn btn-sm btn-outline-secondary" title="Duplicate" onClick={() => copySection(section.id)}>⧉</button>
//                 <button type="button" className="btn btn-sm btn-outline-secondary" title={section.hidden ? "Show on the page" : "Hide from the page"} onClick={() => patchSection(section.id, { hidden: !section.hidden })}>{section.hidden ? "🚫" : "👁"}</button>
//                 <button type="button" className="btn btn-sm btn-outline-danger" title="Remove" onClick={() => deleteSection(section.id)}>✕</button>
//             </div>
//         );
//     };

//     return (
//         <div>
//             {/* 1. add */}
//             <div className="card mb-3">
//                 <div className="card-header bg-light"><strong>Add a section</strong> <span className="text-muted small">({sections.length}/{MAX_CUSTOM_SECTIONS} custom sections)</span></div>
//                 <div className="card-body d-flex flex-wrap gap-2">
//                     {SECTION_TYPES.map((t) => (
//                         <button key={t.type} type="button" className="btn btn-outline-dark btn-sm text-start" title={t.hint} onClick={() => addSection(t.type)}>
//                             <span className="me-1">{t.icon}</span>{t.label}
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             {/* 2. templates */}
//             <div className="card mb-3">
//                 <div className="card-header bg-light"><strong>Layout templates</strong> <span className="text-muted small">- reuse a layout (for example a city page) on other {scope === "blog" ? "blogs" : "pages"}</span></div>
//                 <div className="card-body">
//                     <div className="row g-2 align-items-end">
//                         <div className="col-md-5">
//                             <label className="form-label small fw-semibold mb-1">Apply a saved template</label>
//                             <select className="form-select" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
//                                 <option value="">{templates.length ? "Choose a template…" : "No templates saved yet"}</option>
//                                 {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({(t.layout?.sections || []).length} sections)</option>)}
//                             </select>
//                         </div>
//                         <div className="col-md-3 d-flex gap-2">
//                             <button type="button" className="btn btn-outline-primary" disabled={!templateId} onClick={applyTemplate}>Apply</button>
//                             <button type="button" className="btn btn-outline-danger" disabled={!templateId} onClick={deleteTemplate}>Delete</button>
//                         </div>
//                         <div className="col-md-4" />
//                         <div className="col-md-5">
//                             <label className="form-label small fw-semibold mb-1">Save this layout as a template</label>
//                             <input className="form-control" maxLength={120} placeholder="e.g. City page template" value={templateName} onChange={(e) => setTemplateName(e.target.value)} />
//                         </div>
//                         <div className="col-md-3">
//                             <button type="button" className="btn btn-primary" disabled={busy === "save"} onClick={saveTemplate}>{busy === "save" ? "Saving…" : "Save template"}</button>
//                         </div>
//                     </div>
//                     <div className="form-text mt-2">A template keeps the custom sections (with their text) and the section order. The built-in sections&apos; own content (process steps, stats …) is not copied.</div>
//                 </div>
//             </div>

//             {/* 3. order (drag and drop) with the section buttons */}
//             <SectionOrderManager
//                 value={order}
//                 onChange={(next) => commit(sections, { desktop: tools.normalizeOrder(next.desktop), mobile: tools.normalizeOrder(next.mobile) })}
//                 sections={entries}
//                 renderActions={renderActions}
//             />

//             {/* 4. editor of the chosen section */}
//             {selected && (
//                 <div className="card mt-4 border-primary">
//                     <div className="card-header d-flex flex-wrap align-items-center gap-2 bg-light">
//                         <strong>Editing: {TYPE_LABELS[selected.type]}</strong>
//                         <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={() => setSelectedId(null)}>Close</button>
//                     </div>
//                     <div className="card-body">
//                         <div className="row">
//                             <Field label="Name (only shown here)" className="col-md-6"><input className="form-control" maxLength={80} placeholder="e.g. Noida offer banner" value={selected.name} onChange={(e) => patchSection(selected.id, { name: e.target.value })} /></Field>
//                             <Field label="Where it shows" className="col-md-4">
//                                 <select className="form-select" value={selected.placement} onChange={(e) => patchSection(selected.id, { placement: e.target.value })}>
//                                     {PLACEMENTS.filter((p) => allowBottom || p.value !== "bottom").map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
//                                 </select>
//                             </Field>
//                             <Field label="Visible" className="col-md-2">
//                                 <div className="form-check form-switch mt-2"><input className="form-check-input" type="checkbox" checked={!selected.hidden} onChange={(e) => patchSection(selected.id, { hidden: !e.target.checked })} /></div>
//                             </Field>
//                             <div className="col-12 mb-3">
//                                 <DeviceVisibilityControls value={selected.visibleOn} onChange={(visibleOn) => patchSection(selected.id, { visibleOn })} label="Show this section on devices" />
//                             </div>
//                             {renderEditor(selected)}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* GrapesJS popup for Text sections (own overlay - the page editor is already inside a Bootstrap modal) */}
//             {mounted && textDraft && createPortal(
//                 <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
//                     <div className="bg-white rounded-3 d-flex flex-column" style={{ width: "min(1200px, 100%)", height: "min(90vh, 900px)" }}>
//                         <div className="d-flex align-items-center gap-2 p-3 border-bottom">
//                             <strong className="flex-grow-1">Edit text section</strong>
//                             <button type="button" className="btn btn-outline-secondary" onClick={() => setTextDraft(null)}>Cancel</button>
//                             <button type="button" className="btn btn-primary" onClick={() => { patchData(textDraft.id, { html: textDraft.html }); setTextDraft(null); }}>Done</button>
//                         </div>
//                         <div className="flex-grow-1" style={{ overflow: "auto" }}>
//                             <GrapesEditorComponent pageData={textDraft.html} setPageData={(html) => setTextDraft((prev) => (prev ? { ...prev, html } : prev))} />
//                         </div>
//                     </div>
//                 </div>,
//                 document.body
//             )}
//         </div>
//     );
// }




"use client";
// CMS Section Builder (Task 8): add / remove / duplicate / hide / reorder sections on a page or blog,
// edit each one, and save the whole layout as a reusable template (e.g. a "City page" template).
// Put at: src/app/components/SectionBuilder.jsx
//
// It sits on top of your existing section order: the built-in sections stay as they are and every custom
// section joins the SAME desktop / mobile order lists (drag and drop is SectionOrderManager).
//
// Props
//   customSections  array   state.customSections            (from pageSettingsToState / blogSettingsToState)
//   sectionOrder    object  state.sectionOrder  { desktop, mobile }
//   onChange        fn      ({ customSections, sectionOrder }) => void
//   baseSections    array   PAGE_SECTIONS or BLOG_SECTIONS  (the built-in sections of that layout)
//   scope           string  "page" | "blog"  - which templates are listed / saved
//   allowBottom     bool    false for blogs (they have no full-width bottom strip)
//   authToken       string  optional, falls back to localStorage "token"
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { toast } from "react-toastify";
import api from "@/utils/api";
import SectionOrderManager from "@/app/components/SectionOrderManager";
import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
import {
    HEADING_TAGS,
    PLACEMENTS,
    SECTION_TYPES,
    TYPE_LABELS,
    MAX_CUSTOM_SECTIONS,
    buildSectionTools,
    customOrderEntries,
    duplicateSection,
    insertKeyAfter,
    insertKeyAfterColumn,
    isCustomKey,
    layoutToTemplate,
    newSection,
    removeKey,
    sectionKey,
    templateToLayout,
} from "@/utils/sectionBuilder";

const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

const MAX_IMAGE_BYTES = 1024 * 1024; // same rule as every other CMS image upload: max 1 MB, the server converts to WebP under 200 KB

/* ---------- small form helpers ---------- */

const Field = ({ label, children, className = "col-md-6", hint }) => (
    <div className={`${className} mb-3`}>
        <label className="form-label fw-semibold small mb-1">{label}</label>
        {children}
        {hint && <div className="form-text">{hint}</div>}
    </div>
);

const TagSelect = ({ value, onChange }) => (
    <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {HEADING_TAGS.map((tag) => <option key={tag} value={tag}>{tag.toUpperCase()}</option>)}
    </select>
);

const HeadingFields = ({ data, set }) => (
    <>
        <Field label="Heading" className="col-md-9">
            <input className="form-control" maxLength={200} value={data.heading} onChange={(e) => set({ heading: e.target.value })} />
        </Field>
        <Field label="Heading tag" className="col-md-3"><TagSelect value={data.headingTag} onChange={(headingTag) => set({ headingTag })} /></Field>
    </>
);

const moveItem = (list, from, to) => {
    if (to < 0 || to >= list.length) return list;
    const next = [...list];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    return next;
};

// A list with add / remove / up / down. `render(item, update)` draws the fields of one row.
function ListEditor({ items, onChange, render, blank, addLabel, max, title }) {
    return (
        <div className="col-12 mb-2">
            {items.map((item, index) => (
                <div className="border rounded p-3 mb-3 bg-white" key={index}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <strong className="small flex-grow-1">{title} {index + 1}</strong>
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === 0} onClick={() => onChange(moveItem(items, index, index - 1))} aria-label="Move up">↑</button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))} aria-label="Move down">↓</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
                    </div>
                    <div className="row">{render(item, (patch) => onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row))), index)}</div>
                </div>
            ))}
            <button type="button" className="btn btn-sm btn-outline-primary" disabled={items.length >= max} onClick={() => onChange([...items, { ...blank }])}>
                + {addLabel} ({items.length}/{max})
            </button>
        </div>
    );
}

// Image URL + upload button + alt text. Defined OUTSIDE the builder so typing never loses focus.
function ImageInput({ value, alt, onValue, onAlt, upload, label = "Image", recommendedSize, visibleOn, onVisibleOn }) {
    const [uploading, setUploading] = useState(false);
    const pick = async (e) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        setUploading(true);
        const url = await upload(file);
        setUploading(false);
        if (url) onValue(url);
    };
    return (
        <>
            <Field label={`${label} (JPG, PNG or WebP, max 1 MB - auto-converted to WebP)`} className="col-md-7" hint={recommendedSize}>
                <div className="input-group">
                    <input className="form-control" placeholder="Image URL" value={value} onChange={(e) => onValue(e.target.value)} />
                    <label className={`btn btn-outline-secondary mb-0 ${uploading ? "disabled" : ""}`}>
                        {uploading ? "Uploading…" : "Upload"}
                        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={pick} />
                    </label>
                </div>
                {value && <img src={value} alt="" style={{ height: 56, marginTop: 8, borderRadius: 6 }} />}
            </Field>
            <Field label="Alt text" className="col-md-5" hint={value && !alt ? "Add alt text for SEO." : undefined}>
                <input className={`form-control ${value && !alt ? "border-warning" : ""}`} maxLength={255} value={alt} onChange={(e) => onAlt(e.target.value)} />
            </Field>
            {onVisibleOn && (
                <div className="col-12 mb-3">
                    <DeviceVisibilityControls value={visibleOn} onChange={onVisibleOn} label={`${label} visibility`} />
                </div>
            )}
        </>
    );
}

/* ---------- main component ---------- */

export default function SectionBuilder({
    customSections = [],
    sectionOrder,
    onChange,
    baseSections,
    scope = "page",
    allowBottom = true,
    authToken,
}) {
    // already cleaned when the page / blog was loaded; NOT re-trimmed here, otherwise typing a space would be swallowed
    const sections = useMemo(() => (Array.isArray(customSections) ? customSections : []), [customSections]);
    const entries = useMemo(() => [...baseSections, ...customOrderEntries(sections)], [baseSections, sections]);
    const tools = useMemo(() => buildSectionTools(baseSections, sections), [baseSections, sections]);
    const order = useMemo(() => ({ desktop: tools.normalizeOrder(sectionOrder?.desktop), mobile: tools.normalizeOrder(sectionOrder?.mobile) }), [tools, sectionOrder]);

    const [selectedId, setSelectedId] = useState(null);
    const [textDraft, setTextDraft] = useState(null); // { id, html } while the GrapesJS popup is open
    const [templates, setTemplates] = useState([]);
    const [templateId, setTemplateId] = useState("");
    const [templateName, setTemplateName] = useState("");
    const [busy, setBusy] = useState("");
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    const headers = useCallback(() => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }), [authToken]);
    const commit = (nextSections, nextOrder) => onChange({ customSections: nextSections, sectionOrder: nextOrder });
    const selected = sections.find((s) => s.id === selectedId) || null;

    /* ----- templates (backend: /layout-templates) ----- */
    const loadTemplates = useCallback(async () => {
        try {
            const res = await api.get("/layout-templates", { params: { scope }, headers: headers() });
            setTemplates(Array.isArray(res.data) ? res.data : []);
        } catch {
            setTemplates([]);
        }
    }, [scope, headers]);
    useEffect(() => { loadTemplates(); }, [loadTemplates]);

    const saveTemplate = async () => {
        const name = templateName.trim();
        if (!name) return toast.error("Give the template a name first.");
        if (!sections.length) return toast.error("Add at least one section before saving a template.");
        setBusy("save");
        try {
            await api.post("/layout-templates", { name, scope, layout: layoutToTemplate(sections, order) }, { headers: headers() });
            toast.success(`Template "${name}" saved.`);
            setTemplateName("");
            loadTemplates();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not save the template.");
        } finally {
            setBusy("");
        }
    };

    const applyTemplate = () => {
        const template = templates.find((t) => String(t.id) === String(templateId));
        if (!template) return toast.error("Choose a template first.");
        if (sections.length && !window.confirm("Applying a template replaces the custom sections on this page (built-in sections stay). Continue?")) return;
        const layout = templateToLayout(template.layout, { allowBottom });
        const nextTools = buildSectionTools(baseSections, layout.customSections);
        commit(layout.customSections, {
            desktop: nextTools.normalizeOrder(layout.sectionOrder.desktop),
            mobile: nextTools.normalizeOrder(layout.sectionOrder.mobile),
        });
        setSelectedId(null);
        toast.success(`Template "${template.name}" applied. Remember to save the ${scope}.`);
    };

    const deleteTemplate = async () => {
        const template = templates.find((t) => String(t.id) === String(templateId));
        if (!template) return;
        if (!window.confirm(`Delete the template "${template.name}"?`)) return;
        try {
            await api.delete(`/layout-templates/${template.id}`, { headers: headers() });
            toast.success("Template deleted.");
            setTemplateId("");
            loadTemplates();
        } catch (error) {
            toast.error(error.response?.data?.message || "Only an admin can delete templates.");
        }
    };

    /* ----- section actions ----- */
    const addSection = (type) => {
        if (sections.length >= MAX_CUSTOM_SECTIONS) return toast.error(`A page can have up to ${MAX_CUSTOM_SECTIONS} custom sections.`);
        const section = newSection(type);
        if (!allowBottom && section.placement === "bottom") section.placement = "main";
        const key = sectionKey(section);
        const nextEntries = [...baseSections, ...customOrderEntries([...sections, section])];
        commit([...sections, section], {
            desktop: insertKeyAfterColumn(order.desktop, key, section.placement, nextEntries),
            mobile: insertKeyAfterColumn(order.mobile, key, section.placement, nextEntries),
        });
        setSelectedId(section.id);
    };

    const copySection = (id) => {
        const index = sections.findIndex((s) => s.id === id);
        if (index < 0) return;
        const copy = duplicateSection(sections[index]);
        const next = [...sections];
        next.splice(index + 1, 0, copy);
        commit(next, {
            desktop: insertKeyAfter(order.desktop, sectionKey(copy), sectionKey(sections[index])),
            mobile: insertKeyAfter(order.mobile, sectionKey(copy), sectionKey(sections[index])),
        });
        setSelectedId(copy.id);
    };

    const deleteSection = (id) => {
        const target = sections.find((s) => s.id === id);
        if (!target || !window.confirm("Remove this section from the page?")) return;
        const key = sectionKey(target);
        commit(sections.filter((s) => s.id !== id), { desktop: removeKey(order.desktop, key), mobile: removeKey(order.mobile, key) });
        if (selectedId === id) setSelectedId(null);
    };

    const patchSection = (id, patch) => commit(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)), order);
    const patchData = (id, dataPatch) => commit(sections.map((s) => (s.id === id ? { ...s, data: { ...s.data, ...dataPatch } } : s)), order);

    /* ----- image upload (same endpoint as the page banner; JPG/PNG/WebP/AVIF, max 1 MB) ----- */
    const uploadImage = async (file) => {
        if (!file) return "";
        if (!/^image\/(jpeg|png|webp|avif)$/i.test(file.type || "")) { toast.error("Only JPG, PNG, WebP or AVIF images are allowed."); return ""; }
        if (file.size > MAX_IMAGE_BYTES) { toast.error(`Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).`); return ""; }
        const form = new FormData();
        form.append("banner_image", file);
        try {
            const res = await api.post("/cms-pages/upload-banner-image", form, { headers: headers() });
            return res.data?.url || "";
        } catch (error) {
            toast.error(error.response?.data?.message || "Image upload failed.");
            return "";
        }
    };

    /* ----- one editor per section type ----- */
    const renderEditor = (section) => {
        const { data } = section;
        const set = (patch) => patchData(section.id, patch);
        switch (section.type) {
            case "banner":
                return (
                    <>
                        <ImageInput upload={uploadImage} value={data.image} alt={data.alt} onValue={(image) => set({ image })} onAlt={(alt) => set({ alt })} label="Desktop banner" recommendedSize="Recommended: 1600 × 700 px (wide 16:7)." />
                        <ImageInput upload={uploadImage} value={data.mobileImage || ""} alt={data.alt} onValue={(mobileImage) => set({ mobileImage })} onAlt={(alt) => set({ alt })} label="Mobile banner (optional)" recommendedSize="Recommended: 750 × 1000 px (portrait 3:4). Leave empty to use the desktop image on phones." />
                        <HeadingFields data={data} set={set} />
                        <Field label="Sub heading" className="col-12"><input className="form-control" maxLength={400} value={data.subheading} onChange={(e) => set({ subheading: e.target.value })} /></Field>
                        <Field label="Button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
                        <Field label="Button link" hint="/contact or https://…"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
                        <Field label="Height" className="col-md-4">
                            <select className="form-select" value={data.height} onChange={(e) => set({ height: e.target.value })}><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select>
                        </Field>
                        <Field label="Text alignment" className="col-md-4">
                            <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="left">Left</option><option value="center">Centre</option></select>
                        </Field>
                        <Field label={`Dark overlay: ${data.overlay}%`} className="col-md-4">
                            <input type="range" className="form-range" min={0} max={80} value={data.overlay} onChange={(e) => set({ overlay: Number(e.target.value) })} />
                        </Field>
                    </>
                );
            case "text":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <div className="col-12 mb-3">
                            <label className="form-label fw-semibold small mb-1">Text</label>
                            <div className="border rounded p-3 bg-white mb-2" style={{ maxHeight: 140, overflow: "hidden" }}>
                                {data.html ? <div className="small text-muted" dangerouslySetInnerHTML={{ __html: data.html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "") }} /> : <span className="text-muted small">No text yet.</span>}
                            </div>
                            <button type="button" className="btn btn-sm btn-primary" onClick={() => setTextDraft({ id: section.id, html: data.html })}>Edit text in the editor</button>
                            <div className="form-text">Use {"{city}"} anywhere in the text to insert the page name (handy for city templates).</div>
                        </div>
                    </>
                );
            case "gallery":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <Field label="Images per row" className="col-md-3">
                            <select className="form-select" value={data.columns} onChange={(e) => set({ columns: Number(e.target.value) })}><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option></select>
                        </Field>
                        <ListEditor
                            title="Image" addLabel="Add image" max={24} blank={{ url: "", alt: "", caption: "", visibleOn: ["desktop", "tablet", "mobile"] }}
                            items={data.images.length ? data.images : []}
                            onChange={(images) => set({ images })}
                            render={(item, update) => (
                                <>
                                    <ImageInput upload={uploadImage} value={item.url} alt={item.alt} onValue={(url) => update({ url })} onAlt={(alt) => update({ alt })} visibleOn={item.visibleOn} onVisibleOn={(visibleOn) => update({ visibleOn })} />
                                    <Field label="Caption (optional)" className="col-12"><input className="form-control" maxLength={200} value={item.caption} onChange={(e) => update({ caption: e.target.value })} /></Field>
                                </>
                            )}
                        />
                    </>
                );
            case "faq":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <Field label="Intro (optional)" className="col-12"><input className="form-control" maxLength={600} value={data.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
                        <Field label="Question heading tag" className="col-md-3"><TagSelect value={data.questionTag || "h3"} onChange={(questionTag) => set({ questionTag })} /></Field>
                        <ListEditor
                            title="Question" addLabel="Add question" max={30} blank={{ question: "", answer: "" }}
                            items={data.items} onChange={(items) => set({ items })}
                            render={(item, update) => (
                                <>
                                    <Field label="Question" className="col-12"><input className="form-control" maxLength={300} value={item.question} onChange={(e) => update({ question: e.target.value })} /></Field>
                                    <Field label="Answer" className="col-12"><textarea className="form-control" rows={3} maxLength={3000} value={item.answer} onChange={(e) => update({ answer: e.target.value })} /></Field>
                                    <Field label="Link text (optional)"><input className="form-control" maxLength={120} value={item.linkText || ""} onChange={(e) => update({ linkText: e.target.value })} /></Field>
                                    <Field label="Link URL" hint="/contact or https://…"><input className="form-control" value={item.linkUrl || ""} onChange={(e) => update({ linkUrl: e.target.value })} /></Field>
                                </>
                            )}
                        />
                        <div className="col-12 form-text mb-2">These questions are also added to the page&apos;s FAQ structured data (SEO).</div>
                    </>
                );
            case "testimonials":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <ListEditor
                            title="Testimonial" addLabel="Add testimonial" max={12} blank={{ name: "", designation: "", review: "", image: "", imageAlt: "", imageVisibleOn: ["desktop", "tablet", "mobile"] }}
                            items={data.items} onChange={(items) => set({ items })}
                            render={(item, update) => (
                                <>
                                    <Field label="Client name"><input className="form-control" maxLength={120} value={item.name} onChange={(e) => update({ name: e.target.value })} /></Field>
                                    <Field label="Designation / city"><input className="form-control" maxLength={120} value={item.designation} onChange={(e) => update({ designation: e.target.value })} /></Field>
                                    <Field label="Review" className="col-12"><textarea className="form-control" rows={3} maxLength={1200} value={item.review} onChange={(e) => update({ review: e.target.value })} /></Field>
                                    <ImageInput upload={uploadImage} label="Client photo (optional)" value={item.image} alt={item.imageAlt} onValue={(image) => update({ image })} onAlt={(imageAlt) => update({ imageAlt })} visibleOn={item.imageVisibleOn} onVisibleOn={(imageVisibleOn) => update({ imageVisibleOn })} />
                                </>
                            )}
                        />
                    </>
                );
            case "cta":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <Field label="Text" className="col-12"><input className="form-control" maxLength={600} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
                        <Field label="Main button text"><input className="form-control" maxLength={60} value={data.buttonText} onChange={(e) => set({ buttonText: e.target.value })} /></Field>
                        <Field label="Main button link"><input className="form-control" value={data.buttonUrl} onChange={(e) => set({ buttonUrl: e.target.value })} /></Field>
                        <Field label="Second button text (optional)"><input className="form-control" maxLength={60} value={data.secondaryText} onChange={(e) => set({ secondaryText: e.target.value })} /></Field>
                        <Field label="Second button link"><input className="form-control" value={data.secondaryUrl} onChange={(e) => set({ secondaryUrl: e.target.value })} /></Field>
                        <Field label="Style" className="col-md-4">
                            <select className="form-select" value={data.style} onChange={(e) => set({ style: e.target.value })}><option value="orange">HCI orange</option><option value="dark">Dark</option><option value="light">Light</option></select>
                        </Field>
                        <Field label="Alignment" className="col-md-4">
                            <select className="form-select" value={data.align} onChange={(e) => set({ align: e.target.value })}><option value="center">Centre</option><option value="left">Left</option></select>
                        </Field>
                    </>
                );
            case "form":
                return (
                    <>
                        <HeadingFields data={data} set={set} />
                        <Field label="Text above the form (optional)" className="col-12"><input className="form-control" maxLength={400} value={data.text} onChange={(e) => set({ text: e.target.value })} /></Field>
                        <div className="col-12 form-text mb-2">Uses the same enquiry form (and lead validation) as the sidebar form - leads arrive in the usual place.</div>
                    </>
                );
            default:
                return null;
        }
    };

    /* ----- row buttons shown inside SectionOrderManager ----- */
    const renderActions = (key) => {
        if (!isCustomKey(key)) return <span className="badge bg-light text-muted border">built-in</span>;
        const section = sections.find((s) => sectionKey(s) === key);
        if (!section) return null;
        return (
            <div className="d-flex gap-1">
                <button type="button" className={`btn btn-sm ${selectedId === section.id ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setSelectedId(selectedId === section.id ? null : section.id)}>Edit</button>
                <button type="button" className="btn btn-sm btn-outline-secondary" title="Duplicate" onClick={() => copySection(section.id)}>⧉</button>
                <button type="button" className="btn btn-sm btn-outline-secondary" title={section.hidden ? "Show on the page" : "Hide from the page"} onClick={() => patchSection(section.id, { hidden: !section.hidden })}>{section.hidden ? "🚫" : "👁"}</button>
                <button type="button" className="btn btn-sm btn-outline-danger" title="Remove" onClick={() => deleteSection(section.id)}>✕</button>
            </div>
        );
    };

    return (
        <div>
            {/* 1. add */}
            <div className="card mb-3">
                <div className="card-header bg-light"><strong>Add a section</strong> <span className="text-muted small">({sections.length}/{MAX_CUSTOM_SECTIONS} custom sections)</span></div>
                <div className="card-body d-flex flex-wrap gap-2">
                    {SECTION_TYPES.map((t) => (
                        <button key={t.type} type="button" className="btn btn-outline-dark btn-sm text-start" title={t.hint} onClick={() => addSection(t.type)}>
                            <span className="me-1">{t.icon}</span>{t.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* 2. templates */}
            <div className="card mb-3">
                <div className="card-header bg-light"><strong>Layout templates</strong> <span className="text-muted small">- reuse a layout (for example a city page) on other {scope === "blog" ? "blogs" : "pages"}</span></div>
                <div className="card-body">
                    <div className="row g-2 align-items-end">
                        <div className="col-md-5">
                            <label className="form-label small fw-semibold mb-1">Apply a saved template</label>
                            <select className="form-select" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
                                <option value="">{templates.length ? "Choose a template…" : "No templates saved yet"}</option>
                                {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({(t.layout?.sections || []).length} sections)</option>)}
                            </select>
                        </div>
                        <div className="col-md-3 d-flex gap-2">
                            <button type="button" className="btn btn-outline-primary" disabled={!templateId} onClick={applyTemplate}>Apply</button>
                            <button type="button" className="btn btn-outline-danger" disabled={!templateId} onClick={deleteTemplate}>Delete</button>
                        </div>
                        <div className="col-md-4" />
                        <div className="col-md-5">
                            <label className="form-label small fw-semibold mb-1">Save this layout as a template</label>
                            <input className="form-control" maxLength={120} placeholder="e.g. City page template" value={templateName} onChange={(e) => setTemplateName(e.target.value)} />
                        </div>
                        <div className="col-md-3">
                            <button type="button" className="btn btn-primary" disabled={busy === "save"} onClick={saveTemplate}>{busy === "save" ? "Saving…" : "Save template"}</button>
                        </div>
                    </div>
                    <div className="form-text mt-2">A template keeps the custom sections (with their text) and the section order. The built-in sections&apos; own content (process steps, stats …) is not copied.</div>
                </div>
            </div>

            {/* 3. order (drag and drop) with the section buttons */}
            <SectionOrderManager
                value={order}
                onChange={(next) => commit(sections, { desktop: tools.normalizeOrder(next.desktop), mobile: tools.normalizeOrder(next.mobile) })}
                sections={entries}
                renderActions={renderActions}
            />

            {/* 4. editor of the chosen section */}
            {selected && (
                <div className="card mt-4 border-primary">
                    <div className="card-header d-flex flex-wrap align-items-center gap-2 bg-light">
                        <strong>Editing: {TYPE_LABELS[selected.type]}</strong>
                        <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={() => setSelectedId(null)}>Close</button>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <Field label="Name (only shown here)" className="col-md-6"><input className="form-control" maxLength={80} placeholder="e.g. Noida offer banner" value={selected.name} onChange={(e) => patchSection(selected.id, { name: e.target.value })} /></Field>
                            <Field label="Where it shows" className="col-md-4">
                                <select className="form-select" value={selected.placement} onChange={(e) => patchSection(selected.id, { placement: e.target.value })}>
                                    {PLACEMENTS.filter((p) => allowBottom || p.value !== "bottom").map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                                </select>
                            </Field>
                            <Field label="Visible" className="col-md-2">
                                <div className="form-check form-switch mt-2"><input className="form-check-input" type="checkbox" checked={!selected.hidden} onChange={(e) => patchSection(selected.id, { hidden: !e.target.checked })} /></div>
                            </Field>
                            <div className="col-12 mb-3">
                                <DeviceVisibilityControls value={selected.visibleOn} onChange={(visibleOn) => patchSection(selected.id, { visibleOn })} label="Show this section on devices" />
                            </div>
                            {renderEditor(selected)}
                        </div>
                    </div>
                </div>
            )}

            {/* GrapesJS popup for Text sections (own overlay - the page editor is already inside a Bootstrap modal) */}
            {mounted && textDraft && createPortal(
                <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                    <div className="bg-white rounded-3 d-flex flex-column" style={{ width: "min(1200px, 100%)", height: "min(90vh, 900px)" }}>
                        <div className="d-flex align-items-center gap-2 p-3 border-bottom">
                            <strong className="flex-grow-1">Edit text section</strong>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setTextDraft(null)}>Cancel</button>
                            <button type="button" className="btn btn-primary" onClick={() => { patchData(textDraft.id, { html: textDraft.html }); setTextDraft(null); }}>Done</button>
                        </div>
                        <div className="flex-grow-1" style={{ overflow: "auto" }}>
                            <GrapesEditorComponent pageData={textDraft.html} setPageData={(html) => setTextDraft((prev) => (prev ? { ...prev, html } : prev))} />
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
