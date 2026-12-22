// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { useSelector } from "react-redux";
// // import { useRouter } from "next/navigation";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess } from "@/utils/cmsAccess";
// // import {
// //     DEFAULT_CITIES,
// //     FORM_REGISTRY,
// //     cleanCities,
// //     isSafeRedirect,
// //     normalizeFormSettings,
// //     resetFormSettingsCache,
// // } from "@/utils/formSettings";

// // const FormSettingsPage = () => {
// //     const router = useRouter();
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { isAdmin } = getCmsAccess(user);

// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);
// //     const [cities, setCities] = useState(DEFAULT_CITIES);
// //     const [newCity, setNewCity] = useState("");
// //     const [redirects, setRedirects] = useState({});

// //     useEffect(() => {
// //         if (user && !isAdmin) {
// //             toast.error("Unauthorized Access. Only admins can manage form settings.");
// //             router.push("/dashboard");
// //         }
// //     }, [isAdmin, router, user]);

// //     useEffect(() => {
// //         const load = async () => {
// //             try {
// //                 const response = await api.get("/site-settings");
// //                 const saved = normalizeFormSettings(response.data?.form_settings);
// //                 setCities(saved.cities);
// //                 setRedirects(saved.redirects);
// //             } catch (err) {
// //                 toast.error("Failed to load form settings.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };
// //         load();
// //     }, []);

// //     const addCity = () => {
// //         const value = newCity.trim().replace(/\s+/g, " ");
// //         if (!value) return;
// //         if (!/^\p{L}+(?:[ .'’-]\p{L}+)*$/u.test(value)) {
// //             toast.error("City name can only contain letters and spaces.");
// //             return;
// //         }
// //         if (cities.some((c) => c.toLowerCase() === value.toLowerCase())) {
// //             toast.info("That city is already in the list.");
// //             return;
// //         }
// //         setCities((prev) => [...prev, value]);
// //         setNewCity("");
// //     };

// //     const removeCity = (index) => setCities((prev) => prev.filter((_, i) => i !== index));

// //     const moveCity = (index, direction) => {
// //         setCities((prev) => {
// //             const next = [...prev];
// //             const target = index + direction;
// //             if (target < 0 || target >= next.length) return prev;
// //             [next[index], next[target]] = [next[target], next[index]];
// //             return next;
// //         });
// //     };

// //     const setRedirect = (key, value) => setRedirects((prev) => ({ ...prev, [key]: value }));

// //     const invalidKeys = FORM_REGISTRY.filter(
// //         (f) => String(redirects[f.key] || "").trim() && !isSafeRedirect(redirects[f.key])
// //     ).map((f) => f.key);

// //     const handleSave = async () => {
// //         if (cleanCities(cities).length === 0) {
// //             toast.error("Add at least one city.");
// //             return;
// //         }
// //         if (invalidKeys.length > 0) {
// //             toast.error("Fix the highlighted Redirect URLs. Use a path like /thank-you or a full https:// link.");
// //             return;
// //         }

// //         const cleanRedirects = {};
// //         FORM_REGISTRY.forEach((f) => {
// //             const value = String(redirects[f.key] || "").trim();
// //             if (value) cleanRedirects[f.key] = value;
// //         });

// //         setSaving(true);
// //         try {
// //             const token = authToken || localStorage.getItem("token");
// //             await api.patch(
// //                 "/site-settings",
// //                 { form_settings: { cities: cleanCities(cities), redirects: cleanRedirects } },
// //                 { headers: { Authorization: `Bearer ${token}` } }
// //             );
// //             resetFormSettingsCache();
// //             toast.success("Form settings saved.");
// //         } catch (error) {
// //             toast.error("Failed to save form settings.");
// //         } finally {
// //             setSaving(false);
// //         }
// //     };

// //     if (user && !isAdmin) return null;

// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
// //                     <div>
// //                         <h3 className="mb-1">Form Settings</h3>
// //                         <p className="text-muted mb-0 small">
// //                             Serving cities for the Location dropdown and the Redirect URL after submit, for every enquiry and popup form.
// //                         </p>
// //                     </div>
// //                     <button type="button" className="btn btn-dark px-4" onClick={handleSave} disabled={saving || loading}>
// //                         {saving ? "Saving..." : "Save Changes"}
// //                     </button>
// //                 </div>

// //                 {loading ? (
// //                     <div className="text-center py-5">Loading...</div>
// //                 ) : (
// //                     <>
// //                         {/* ---------------- Serving cities ---------------- */}
// //                         <div className="card shadow-sm border-0 mb-4">
// //                             <div className="card-header bg-dark text-white py-3">
// //                                 <h5 className="mb-0">Location Dropdown - Serving Cities</h5>
// //                             </div>
// //                             <div className="card-body">
// //                                 <p className="small text-muted">
// //                                     These cities appear in the Location dropdown on all forms. The order here is the order visitors see.
// //                                 </p>

// //                                 <ul className="list-group mb-3">
// //                                     {cities.map((city, index) => (
// //                                         <li key={`${city}-${index}`} className="list-group-item d-flex align-items-center justify-content-between">
// //                                             <span className="fw-semibold">{city}</span>
// //                                             <span className="btn-group btn-group-sm">
// //                                                 <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, -1)} disabled={index === 0} aria-label={`Move ${city} up`}>&uarr;</button>
// //                                                 <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, 1)} disabled={index === cities.length - 1} aria-label={`Move ${city} down`}>&darr;</button>
// //                                                 <button type="button" className="btn btn-outline-danger" onClick={() => removeCity(index)} aria-label={`Remove ${city}`}>Remove</button>
// //                                             </span>
// //                                         </li>
// //                                     ))}
// //                                     {cities.length === 0 && (
// //                                         <li className="list-group-item text-muted">No cities yet. Add at least one.</li>
// //                                     )}
// //                                 </ul>

// //                                 <div className="input-group" style={{ maxWidth: 460 }}>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         placeholder="Add a city, e.g. Greater Noida"
// //                                         value={newCity}
// //                                         maxLength={50}
// //                                         onChange={(e) => setNewCity(e.target.value)}
// //                                         onKeyDown={(e) => {
// //                                             if (e.key === "Enter") {
// //                                                 e.preventDefault();
// //                                                 addCity();
// //                                             }
// //                                         }}
// //                                     />
// //                                     <button type="button" className="btn btn-outline-dark" onClick={addCity}>Add City</button>
// //                                 </div>
// //                                 <button type="button" className="btn btn-link btn-sm px-0 mt-2" onClick={() => setCities(DEFAULT_CITIES)}>
// //                                     Reset to default cities
// //                                 </button>
// //                             </div>
// //                         </div>

// //                         {/* ---------------- Redirect URLs ---------------- */}
// //                         <div className="card shadow-sm border-0">
// //                             <div className="card-header bg-dark text-white py-3">
// //                                 <h5 className="mb-0">Redirect URL After Submission</h5>
// //                             </div>
// //                             <div className="card-body">
// //                                 <p className="small text-muted">
// //                                     Where the visitor goes after a successful submit. Use a site path such as <code>/thank-you</code> or a full link such as <code>https://example.com/thanks</code>.
// //                                     Leave a field empty to keep that form{"'"}s current behaviour (shown in the placeholder).
// //                                 </p>

// //                                 <div className="table-responsive">
// //                                     <table className="table align-middle">
// //                                         <thead>
// //                                             <tr>
// //                                                 <th style={{ minWidth: 240 }}>Form</th>
// //                                                 <th style={{ minWidth: 340 }}>Redirect URL</th>
// //                                             </tr>
// //                                         </thead>
// //                                         <tbody>
// //                                             {FORM_REGISTRY.map((form) => {
// //                                                 const invalid = invalidKeys.includes(form.key);
// //                                                 return (
// //                                                     <tr key={form.key}>
// //                                                         <td>
// //                                                             <div className="fw-semibold">{form.label}</div>
// //                                                             <div className="small text-muted">{form.where}</div>
// //                                                             {form.note && <div className="small text-muted fst-italic">{form.note}</div>}
// //                                                         </td>
// //                                                         <td>
// //                                                             <input
// //                                                                 type="text"
// //                                                                 className={`form-control ${invalid ? "is-invalid" : ""}`}
// //                                                                 placeholder={form.fallback ? `Default: ${form.fallback}` : "Default: stays on the page"}
// //                                                                 value={redirects[form.key] || ""}
// //                                                                 onChange={(e) => setRedirect(form.key, e.target.value)}
// //                                                                 maxLength={500}
// //                                                             />
// //                                                             {invalid && (
// //                                                                 <div className="invalid-feedback">Use a path starting with / or a full http(s) link.</div>
// //                                                             )}
// //                                                         </td>
// //                                                     </tr>
// //                                                 );
// //                                             })}
// //                                         </tbody>
// //                                     </table>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </>
// //                 )}
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default FormSettingsPage;




// "use client";
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { useRouter } from "next/navigation";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess } from "@/utils/cmsAccess";
// import {
//     CONFIGURABLE_FORMS,
//     DEFAULT_CITIES,
//     FIELD_KEYS,
//     FORM_REGISTRY,
//     HEADING_TAGS,
//     cleanCities,
//     isSafeRedirect,
//     normalizeFormSettings,
//     resolveFormUi,
//     resetFormSettingsCache,
// } from "@/utils/formSettings";

// const FIELD_TITLES = {
//     fullName: "Name",
//     contactNo: "Phone",
//     email: "Email",
//     place: "Location (dropdown)",
//     query: "Query / Message",
// };

// const authHeaders = (authToken) => ({
//     headers: { Authorization: `Bearer ${authToken || localStorage.getItem("token")}` },
// });

// const FormSettingsPage = () => {
//     const router = useRouter();
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { isAdmin } = getCmsAccess(user);

//     const [loading, setLoading] = useState(true);
//     const [cities, setCities] = useState(DEFAULT_CITIES);
//     const [newCity, setNewCity] = useState("");
//     const [redirects, setRedirects] = useState({});
//     // { [formKey]: { fieldKey: { label, placeholder, required, enabled } } }
//     const [formFields, setFormFields] = useState({});
//     // { [formKey]: { heading, headingTag, buttonText } }
//     const [formUi, setFormUi] = useState({});
//     // which card is currently saving: "cities" | formKey | ""
//     const [savingKey, setSavingKey] = useState("");

//     useEffect(() => {
//         if (user && !isAdmin) {
//             toast.error("Unauthorized Access. Only admins can manage form settings.");
//             router.push("/dashboard");
//         }
//     }, [isAdmin, router, user]);

//     useEffect(() => {
//         const load = async () => {
//             try {
//                 const response = await api.get("/site-settings");
//                 const saved = normalizeFormSettings(response.data?.form_settings);
//                 setCities(saved.cities);
//                 setRedirects(saved.redirects);
//                 const fields = {};
//                 const ui = {};
//                 CONFIGURABLE_FORMS.forEach((f) => {
//                     const resolved = resolveFormUi(saved.forms, f.key);
//                     fields[f.key] = resolved.fields;
//                     ui[f.key] = { heading: resolved.heading, headingTag: resolved.headingTag, buttonText: resolved.buttonText };
//                 });
//                 setFormFields(fields);
//                 setFormUi(ui);
//             } catch (err) {
//                 toast.error("Failed to load form settings.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         load();
//     }, []);

//     /* ---------------- cities ---------------- */
//     const addCity = () => {
//         const value = newCity.trim().replace(/\s+/g, " ");
//         if (!value) return;
//         if (!/^\p{L}+(?:[ .'’-]\p{L}+)*$/u.test(value)) {
//             toast.error("City name can only contain letters and spaces.");
//             return;
//         }
//         if (cities.some((c) => c.toLowerCase() === value.toLowerCase())) {
//             toast.info("That city is already in the list.");
//             return;
//         }
//         setCities((prev) => [...prev, value]);
//         setNewCity("");
//     };

//     const removeCity = (index) => setCities((prev) => prev.filter((_, i) => i !== index));

//     const moveCity = (index, direction) => {
//         setCities((prev) => {
//             const next = [...prev];
//             const target = index + direction;
//             if (target < 0 || target >= next.length) return prev;
//             [next[index], next[target]] = [next[target], next[index]];
//             return next;
//         });
//     };

//     const saveCities = async () => {
//         if (cleanCities(cities).length === 0) {
//             toast.error("Add at least one city.");
//             return;
//         }
//         setSavingKey("cities");
//         try {
//             await api.patch("/site-settings/form-settings/cities", { cities: cleanCities(cities) }, authHeaders(authToken));
//             resetFormSettingsCache();
//             toast.success("Location dropdown saved.");
//         } catch (error) {
//             toast.error("Failed to save the location list.");
//         } finally {
//             setSavingKey("");
//         }
//     };

//     /* ---------------- per-form ---------------- */
//     const setField = (formKey, fieldKey, patch) =>
//         setFormFields((prev) => ({
//             ...prev,
//             [formKey]: { ...prev[formKey], [fieldKey]: { ...prev[formKey][fieldKey], ...patch } },
//         }));

//     const setUi = (formKey, patch) =>
//         setFormUi((prev) => ({ ...prev, [formKey]: { ...prev[formKey], ...patch } }));

//     const setRedirect = (key, value) => setRedirects((prev) => ({ ...prev, [key]: value }));

//     const saveForm = async (formKey) => {
//         const redirect = String(redirects[formKey] || "").trim();
//         if (redirect && !isSafeRedirect(redirect)) {
//             toast.error("Use a path like /thank-you or a full https:// link for the Redirect URL.");
//             return;
//         }
//         setSavingKey(formKey);
//         try {
//             await api.patch(
//                 `/site-settings/form-settings/forms/${formKey}`,
//                 { fields: formFields[formKey], ...formUi[formKey], redirect },
//                 authHeaders(authToken)
//             );
//             resetFormSettingsCache();
//             toast.success("Form saved.");
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to save this form.");
//         } finally {
//             setSavingKey("");
//         }
//     };

//     if (user && !isAdmin) return null;

//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <div className="mb-4">
//                     <h3 className="mb-1">Form Settings</h3>
//                     <p className="text-muted mb-0 small">
//                         Manage each enquiry form on its own: which fields show, which are required, labels, and the Redirect URL after submit.
//                         Every card has its own Save button, so saving one form never changes another. The pop-up form and the Experience
//                         Center form are not managed here.
//                     </p>
//                 </div>

//                 {loading ? (
//                     <div className="text-center py-5">Loading...</div>
//                 ) : (
//                     <>
//                         {/* ---------------- Serving cities ---------------- */}
//                         <div className="card shadow-sm border-0 mb-4">
//                             <div className="card-header bg-dark text-white py-3 d-flex justify-content-between align-items-center">
//                                 <h5 className="mb-0 text-white">Location Dropdown - Serving Cities</h5>
//                                 <button type="button" className="btn btn-light btn-sm px-3" onClick={saveCities} disabled={savingKey === "cities"}>
//                                     {savingKey === "cities" ? "Saving..." : "Save Locations"}
//                                 </button>
//                             </div>
//                             <div className="card-body">
//                                 <p className="small text-muted">
//                                     These cities appear in the Location dropdown on all forms. The order here is the order visitors see.
//                                 </p>

//                                 <ul className="list-group mb-3">
//                                     {cities.map((city, index) => (
//                                         <li key={`${city}-${index}`} className="list-group-item d-flex align-items-center justify-content-between">
//                                             <span className="fw-semibold">{city}</span>
//                                             <span className="btn-group btn-group-sm">
//                                                 <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, -1)} disabled={index === 0} aria-label={`Move ${city} up`}>&uarr;</button>
//                                                 <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, 1)} disabled={index === cities.length - 1} aria-label={`Move ${city} down`}>&darr;</button>
//                                                 <button type="button" className="btn btn-outline-danger" onClick={() => removeCity(index)} aria-label={`Remove ${city}`}>Remove</button>
//                                             </span>
//                                         </li>
//                                     ))}
//                                     {cities.length === 0 && <li className="list-group-item text-muted">No cities yet. Add at least one.</li>}
//                                 </ul>

//                                 <div className="input-group" style={{ maxWidth: 460 }}>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         placeholder="Add a city, e.g. Greater Noida"
//                                         value={newCity}
//                                         maxLength={50}
//                                         onChange={(e) => setNewCity(e.target.value)}
//                                         onKeyDown={(e) => {
//                                             if (e.key === "Enter") {
//                                                 e.preventDefault();
//                                                 addCity();
//                                             }
//                                         }}
//                                     />
//                                     <button type="button" className="btn btn-outline-dark" onClick={addCity}>Add City</button>
//                                 </div>
//                                 <button type="button" className="btn btn-link btn-sm px-0 mt-2" onClick={() => setCities(DEFAULT_CITIES)}>
//                                     Reset to default cities
//                                 </button>
//                             </div>
//                         </div>

//                         {/* ---------------- One card per form ---------------- */}
//                         {CONFIGURABLE_FORMS.map((form) => {
//                             const fields = formFields[form.key] || {};
//                             const ui = formUi[form.key] || {};
//                             const redirectValue = redirects[form.key] || "";
//                             const redirectInvalid = redirectValue.trim() && !isSafeRedirect(redirectValue);
//                             const fallback = FORM_REGISTRY.find((r) => r.key === form.key)?.fallback;
//                             return (
//                                 <div className="card shadow-sm border-0 mb-4" key={form.key}>
//                                     <div className="card-header bg-dark text-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
//                                         <div>
//                                             <h5 className="mb-0 text-white">{form.label}</h5>
//                                             <div className="small text-white-50">{form.where}</div>
//                                         </div>
//                                         <button type="button" className="btn btn-light btn-sm px-3" onClick={() => saveForm(form.key)} disabled={savingKey === form.key}>
//                                             {savingKey === form.key ? "Saving..." : "Save This Form"}
//                                         </button>
//                                     </div>
//                                     <div className="card-body">
//                                         <div className="border rounded-3 p-3 mb-3">
//                                             <div className="fw-semibold mb-2">Heading &amp; Button</div>
//                                             <div className="row g-2">
//                                                 <div className="col-md-8">
//                                                     <label className="form-label small mb-1">Heading above the form</label>
//                                                     <input
//                                                         type="text"
//                                                         className="form-control form-control-sm"
//                                                         placeholder="Leave empty for no heading"
//                                                         maxLength={150}
//                                                         value={ui.heading ?? ""}
//                                                         onChange={(e) => setUi(form.key, { heading: e.target.value })}
//                                                     />
//                                                 </div>
//                                                 <div className="col-md-4">
//                                                     <label className="form-label small mb-1">Heading tag</label>
//                                                     <select
//                                                         className="form-select form-select-sm"
//                                                         value={ui.headingTag || "h4"}
//                                                         onChange={(e) => setUi(form.key, { headingTag: e.target.value })}
//                                                     >
//                                                         {HEADING_TAGS.map((tag) => (
//                                                             <option key={tag} value={tag}>{tag.toUpperCase()}</option>
//                                                         ))}
//                                                     </select>
//                                                 </div>
//                                                 <div className="col-md-6">
//                                                     <label className="form-label small mb-1">Submit button text</label>
//                                                     <input
//                                                         type="text"
//                                                         className="form-control form-control-sm"
//                                                         placeholder={form.key === "warranty" ? "Empty = text from the Warranty page CMS" : "Button text"}
//                                                         maxLength={40}
//                                                         value={ui.buttonText ?? ""}
//                                                         onChange={(e) => setUi(form.key, { buttonText: e.target.value })}
//                                                     />
//                                                 </div>
//                                             </div>
//                                             <div className="small text-muted mt-2">
//                                                 The tag only changes the HTML heading level (SEO / structure); the look stays the same. Use H1 only if this
//                                                 form is the main heading of the page.
//                                             </div>
//                                         </div>

//                                         {FIELD_KEYS.filter((k) => fields[k]).map((fieldKey) => {
//                                             const field = fields[fieldKey];
//                                             const locked = fieldKey === "contactNo";
//                                             return (
//                                                 <div key={fieldKey} className="border rounded-3 p-3 mb-3">
//                                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                                         <span className="fw-semibold">{FIELD_TITLES[fieldKey]}</span>
//                                                         <div className="d-flex gap-3">
//                                                             <div className="form-check form-switch mb-0">
//                                                                 <input
//                                                                     className="form-check-input"
//                                                                     type="checkbox"
//                                                                     id={`${form.key}-${fieldKey}-enabled`}
//                                                                     checked={field.enabled}
//                                                                     disabled={locked}
//                                                                     onChange={(e) => setField(form.key, fieldKey, { enabled: e.target.checked })}
//                                                                 />
//                                                                 <label className="form-check-label small" htmlFor={`${form.key}-${fieldKey}-enabled`}>Shown</label>
//                                                             </div>
//                                                             <div className="form-check mb-0">
//                                                                 <input
//                                                                     className="form-check-input"
//                                                                     type="checkbox"
//                                                                     id={`${form.key}-${fieldKey}-required`}
//                                                                     checked={field.required}
//                                                                     disabled={locked || !field.enabled}
//                                                                     onChange={(e) => setField(form.key, fieldKey, { required: e.target.checked })}
//                                                                 />
//                                                                 <label className="form-check-label small" htmlFor={`${form.key}-${fieldKey}-required`}>Required</label>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                     <div className="row g-2">
//                                                         <div className="col-sm-6">
//                                                             <input
//                                                                 type="text"
//                                                                 className="form-control form-control-sm"
//                                                                 placeholder="Label"
//                                                                 maxLength={100}
//                                                                 value={field.label}
//                                                                 onChange={(e) => setField(form.key, fieldKey, { label: e.target.value })}
//                                                             />
//                                                         </div>
//                                                         <div className="col-sm-6">
//                                                             <input
//                                                                 type="text"
//                                                                 className="form-control form-control-sm"
//                                                                 placeholder="Placeholder"
//                                                                 maxLength={100}
//                                                                 value={field.placeholder}
//                                                                 onChange={(e) => setField(form.key, fieldKey, { placeholder: e.target.value })}
//                                                             />
//                                                         </div>
//                                                     </div>
//                                                     {locked && <div className="small text-muted mt-2">Phone is always shown and required so every lead can be called back.</div>}
//                                                 </div>
//                                             );
//                                         })}

//                                         <label className="form-label fw-semibold mt-2">Redirect URL after submission</label>
//                                         <input
//                                             type="text"
//                                             className={`form-control ${redirectInvalid ? "is-invalid" : ""}`}
//                                             style={{ maxWidth: 520 }}
//                                             placeholder={fallback ? `Default: ${fallback}` : "Default: stays on the page"}
//                                             value={redirectValue}
//                                             maxLength={500}
//                                             onChange={(e) => setRedirect(form.key, e.target.value)}
//                                         />
//                                         {redirectInvalid && <div className="invalid-feedback d-block">Use a path starting with / or a full http(s) link.</div>}
//                                         <div className="small text-muted mt-1">Leave empty to keep this form{"'"}s current behaviour.</div>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </>
//                 )}
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default FormSettingsPage;




"use client";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";
import {
    CONFIGURABLE_FORMS,
    DEFAULT_CITIES,
    FIELD_KEYS,
    FORM_REGISTRY,
    HEADING_TAGS,
    cleanCities,
    isSafeRedirect,
    normalizeFormSettings,
    resolveFormUi,
    resetFormSettingsCache,
} from "@/utils/formSettings";

const FIELD_TITLES = {
    fullName: "Name",
    contactNo: "Phone",
    email: "Email",
    place: "Location (dropdown)",
    query: "Query / Message",
};

const authHeaders = (authToken) => ({
    headers: { Authorization: `Bearer ${authToken || localStorage.getItem("token")}` },
});

const FormSettingsPage = () => {
    const router = useRouter();
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { isAdmin } = getCmsAccess(user);

    const [loading, setLoading] = useState(true);
    const [cities, setCities] = useState(DEFAULT_CITIES);
    const [newCity, setNewCity] = useState("");
    const [redirects, setRedirects] = useState({});
    // { [formKey]: { fieldKey: { label, placeholder, required, enabled } } }
    const [formFields, setFormFields] = useState({});
    // { [formKey]: { heading, headingTag, buttonText } }
    const [formUi, setFormUi] = useState({});
    // which card is currently saving: "cities" | formKey | ""
    const [savingKey, setSavingKey] = useState("");

    useEffect(() => {
        if (user && !isAdmin) {
            toast.error("Unauthorized Access. Only admins can manage form settings.");
            router.push("/dashboard");
        }
    }, [isAdmin, router, user]);

    useEffect(() => {
        const load = async () => {
            try {
                const response = await api.get("/site-settings");
                const saved = normalizeFormSettings(response.data?.form_settings);
                setCities(saved.cities);
                setRedirects(saved.redirects);
                const fields = {};
                const ui = {};
                CONFIGURABLE_FORMS.forEach((f) => {
                    const resolved = resolveFormUi(saved.forms, f.key);
                    fields[f.key] = resolved.fields;
                    ui[f.key] = { heading: resolved.heading, headingTag: resolved.headingTag, buttonText: resolved.buttonText };
                });
                setFormFields(fields);
                setFormUi(ui);
            } catch (err) {
                toast.error("Failed to load form settings.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    /* ---------------- cities ---------------- */
    const addCity = () => {
        const value = newCity.trim().replace(/\s+/g, " ");
        if (!value) return;
        if (!/^\p{L}+(?:[ .'’-]\p{L}+)*$/u.test(value)) {
            toast.error("City name can only contain letters and spaces.");
            return;
        }
        if (cities.some((c) => c.toLowerCase() === value.toLowerCase())) {
            toast.info("That city is already in the list.");
            return;
        }
        setCities((prev) => [...prev, value]);
        setNewCity("");
    };

    const removeCity = (index) => setCities((prev) => prev.filter((_, i) => i !== index));

    const moveCity = (index, direction) => {
        setCities((prev) => {
            const next = [...prev];
            const target = index + direction;
            if (target < 0 || target >= next.length) return prev;
            [next[index], next[target]] = [next[target], next[index]];
            return next;
        });
    };

    const saveCities = async () => {
        if (cleanCities(cities).length === 0) {
            toast.error("Add at least one city.");
            return;
        }
        setSavingKey("cities");
        try {
            await api.patch("/site-settings/form-settings/cities", { cities: cleanCities(cities) }, authHeaders(authToken));
            resetFormSettingsCache();
            toast.success("Location dropdown saved.");
        } catch (error) {
            toast.error("Failed to save the location list.");
        } finally {
            setSavingKey("");
        }
    };

    /* ---------------- per-form ---------------- */
    const setField = (formKey, fieldKey, patch) =>
        setFormFields((prev) => ({
            ...prev,
            [formKey]: { ...prev[formKey], [fieldKey]: { ...prev[formKey][fieldKey], ...patch } },
        }));

    const setUi = (formKey, patch) =>
        setFormUi((prev) => ({ ...prev, [formKey]: { ...prev[formKey], ...patch } }));

    const setRedirect = (key, value) => setRedirects((prev) => ({ ...prev, [key]: value }));

    const saveForm = async (formKey) => {
        const fieldsOnly = CONFIGURABLE_FORMS.find((x) => x.key === formKey)?.fieldsOnly;
        const redirect = String(redirects[formKey] || "").trim();
        if (!fieldsOnly && redirect && !isSafeRedirect(redirect)) {
            toast.error("Use a path like /thank-you or a full https:// link for the Redirect URL.");
            return;
        }
        setSavingKey(formKey);
        try {
            await api.patch(
                `/site-settings/form-settings/forms/${formKey}`,
                fieldsOnly ? { fields: formFields[formKey] } : { fields: formFields[formKey], ...formUi[formKey], redirect },
                authHeaders(authToken)
            );
            resetFormSettingsCache();
            toast.success("Form saved.");
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to save this form.");
        } finally {
            setSavingKey("");
        }
    };

    /* ---------------- one card per form ---------------- */
    const renderFormCard = (form) => {
        const fields = formFields[form.key] || {};
        const ui = formUi[form.key] || {};
        const redirectValue = redirects[form.key] || "";
        const redirectInvalid = redirectValue.trim() && !isSafeRedirect(redirectValue);
        const fallback = FORM_REGISTRY.find((r) => r.key === form.key)?.fallback;
        return (
            <div className="card shadow-sm border-0 mb-4" key={form.key}>
                <div className="card-header bg-dark text-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div>
                        <h5 className="mb-0 text-white">{form.label}</h5>
                        <div className="small text-white-50">{form.where}</div>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                        {form.fieldsOnly && (
                            <Link href="/cms/popup-manager" className="btn btn-outline-light btn-sm px-3">
                                Open Popup Manager
                            </Link>
                        )}
                        <button type="button" className="btn btn-light btn-sm px-3" onClick={() => saveForm(form.key)} disabled={savingKey === form.key}>
                            {savingKey === form.key ? "Saving..." : "Save This Form"}
                        </button>
                    </div>
                </div>
                <div className="card-body">
                    {!form.fieldsOnly && (
                        <div className="border rounded-3 p-3 mb-3">
                            <div className="fw-semibold mb-2">Heading &amp; Button</div>
                            <div className="row g-2">
                                <div className="col-md-8">
                                    <label className="form-label small mb-1">Heading above the form</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm"
                                        placeholder="Leave empty for no heading"
                                        maxLength={150}
                                        value={ui.heading ?? ""}
                                        onChange={(e) => setUi(form.key, { heading: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label small mb-1">Heading tag</label>
                                    <select
                                        className="form-select form-select-sm"
                                        value={ui.headingTag || "h4"}
                                        onChange={(e) => setUi(form.key, { headingTag: e.target.value })}
                                    >
                                        {HEADING_TAGS.map((tag) => (
                                            <option key={tag} value={tag}>{tag.toUpperCase()}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small mb-1">Submit button text</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm"
                                        placeholder={form.key === "warranty" ? "Empty = text from the Warranty page CMS" : "Button text"}
                                        maxLength={40}
                                        value={ui.buttonText ?? ""}
                                        onChange={(e) => setUi(form.key, { buttonText: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="small text-muted mt-2">
                                The tag only changes the HTML heading level (SEO / structure); the look stays the same. Use H1 only if this
                                form is the main heading of the page.
                            </div>
                        </div>
                    )}

                    {FIELD_KEYS.filter((k) => fields[k]).map((fieldKey) => {
                        const field = fields[fieldKey];
                        const locked = fieldKey === "contactNo";
                        return (
                            <div key={fieldKey} className="border rounded-3 p-3 mb-3">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="fw-semibold">{FIELD_TITLES[fieldKey]}</span>
                                    <div className="d-flex gap-3">
                                        <div className="form-check form-switch mb-0">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id={`${form.key}-${fieldKey}-enabled`}
                                                checked={field.enabled}
                                                disabled={locked}
                                                onChange={(e) => setField(form.key, fieldKey, { enabled: e.target.checked })}
                                            />
                                            <label className="form-check-label small" htmlFor={`${form.key}-${fieldKey}-enabled`}>Shown</label>
                                        </div>
                                        <div className="form-check mb-0">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id={`${form.key}-${fieldKey}-required`}
                                                checked={field.required}
                                                disabled={locked || !field.enabled}
                                                onChange={(e) => setField(form.key, fieldKey, { required: e.target.checked })}
                                            />
                                            <label className="form-check-label small" htmlFor={`${form.key}-${fieldKey}-required`}>Required</label>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-2">
                                    <div className="col-sm-6">
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            placeholder="Label"
                                            maxLength={100}
                                            value={field.label}
                                            onChange={(e) => setField(form.key, fieldKey, { label: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            placeholder="Placeholder"
                                            maxLength={100}
                                            value={field.placeholder}
                                            onChange={(e) => setField(form.key, fieldKey, { placeholder: e.target.value })}
                                        />
                                    </div>
                                </div>
                                {locked && <div className="small text-muted mt-2">Phone is always shown and required so every lead can be called back.</div>}
                            </div>
                        );
                    })}

                    {!form.fieldsOnly && (
                        <>
                            <label className="form-label fw-semibold mt-2">Redirect URL after submission</label>
                            <input
                                type="text"
                                className={`form-control ${redirectInvalid ? "is-invalid" : ""}`}
                                style={{ maxWidth: 520 }}
                                placeholder={fallback ? `Default: ${fallback}` : "Default: stays on the page"}
                                value={redirectValue}
                                maxLength={500}
                                onChange={(e) => setRedirect(form.key, e.target.value)}
                            />
                            {redirectInvalid && <div className="invalid-feedback d-block">Use a path starting with / or a full http(s) link.</div>}
                            <div className="small text-muted mt-1">Leave empty to keep this form{"'"}s current behaviour.</div>
                        </>
                    )}
                </div>
            </div>
        );
    };

    if (user && !isAdmin) return null;

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <div className="mb-4">
                    <h3 className="mb-1">Form Settings</h3>
                    <p className="text-muted mb-0 small">
                        Manage each enquiry form on its own: which fields show, which are required, labels, and the Redirect URL after submit.
                        Every card has its own Save button, so saving one form never changes another. For the pop-up form only the fields are set here (its other
                        settings stay in Popup Manager). The Experience Center form is not managed here.
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-5">Loading...</div>
                ) : (
                    <>
                        {/* ---------------- Serving cities ---------------- */}
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-dark text-white py-3 d-flex justify-content-between align-items-center">
                                <h5 className="mb-0 text-white">Location Dropdown - Serving Cities</h5>
                                <button type="button" className="btn btn-light btn-sm px-3" onClick={saveCities} disabled={savingKey === "cities"}>
                                    {savingKey === "cities" ? "Saving..." : "Save Locations"}
                                </button>
                            </div>
                            <div className="card-body">
                                <p className="small text-muted">
                                    These cities appear in the Location dropdown on all forms. The order here is the order visitors see.
                                </p>

                                <ul className="list-group mb-3">
                                    {cities.map((city, index) => (
                                        <li key={`${city}-${index}`} className="list-group-item d-flex align-items-center justify-content-between">
                                            <span className="fw-semibold">{city}</span>
                                            <span className="btn-group btn-group-sm">
                                                <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, -1)} disabled={index === 0} aria-label={`Move ${city} up`}>&uarr;</button>
                                                <button type="button" className="btn btn-outline-secondary" onClick={() => moveCity(index, 1)} disabled={index === cities.length - 1} aria-label={`Move ${city} down`}>&darr;</button>
                                                <button type="button" className="btn btn-outline-danger" onClick={() => removeCity(index)} aria-label={`Remove ${city}`}>Remove</button>
                                            </span>
                                        </li>
                                    ))}
                                    {cities.length === 0 && <li className="list-group-item text-muted">No cities yet. Add at least one.</li>}
                                </ul>

                                <div className="input-group" style={{ maxWidth: 460 }}>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Add a city, e.g. Greater Noida"
                                        value={newCity}
                                        maxLength={50}
                                        onChange={(e) => setNewCity(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addCity();
                                            }
                                        }}
                                    />
                                    <button type="button" className="btn btn-outline-dark" onClick={addCity}>Add City</button>
                                </div>
                                <button type="button" className="btn btn-link btn-sm px-0 mt-2" onClick={() => setCities(DEFAULT_CITIES)}>
                                    Reset to default cities
                                </button>
                            </div>
                        </div>

                        {/* ---------------- Pop-up form (right below the locations) ---------------- */}
                        {CONFIGURABLE_FORMS.filter((form) => form.fieldsOnly).map(renderFormCard)}

                        {/* ---------------- All other forms ---------------- */}
                        {CONFIGURABLE_FORMS.filter((form) => !form.fieldsOnly).map(renderFormCard)}
                    </>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default FormSettingsPage;
