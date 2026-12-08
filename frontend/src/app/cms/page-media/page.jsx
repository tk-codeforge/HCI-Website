// "use client";
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import DeviceVisibilityControls from "../../components/DeviceVisibilityControls";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess } from "@/utils/cmsAccess";
// import { SITE_PAGES } from "@/utils/sitePages";
// import { BANNER_PAGES, IMAGE_SPECS, specText, checkImageSpec, normalizePagePath } from "@/utils/pageMedia";

// const HOME = { title: "Home", url: "/", editHref: "/cms/homepage-banner" };
// const EMPTY = { featured_image: "", featured_image_alt: "", banner_desktop: "", banner_mobile: "", banner_alt: "", banner_visible_on: null };
// const ALL_DEVICES = ["desktop", "tablet", "mobile"];

// function ImageField({ spec, label, value, uploading, onPick, onRemove }) {
//     return (
//         <div className="mb-3">
//             <label className="form-label fw-bold">{label}</label>
//             {/* data-no-size-hint: this screen shows its own recommended size */}
//             <input type="file" className="form-control" accept={spec.types.join(",")} data-no-size-hint="1" disabled={uploading} onChange={onPick} />
//             <small className="d-block text-primary mt-1">{specText(spec)}</small>
//             {uploading && <small className="d-block text-muted mt-1">Uploading...</small>}
//             {value ? (
//                 <div className="d-flex align-items-center gap-3 mt-2">
//                     <img src={value} alt={label} style={{ maxHeight: 90, maxWidth: 200, objectFit: "cover", borderRadius: 6, border: "1px solid #dee2e6" }} />
//                     <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRemove}>Remove</button>
//                 </div>
//             ) : null}
//         </div>
//     );
// }

// const CmsPageMedia = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken) || user?.token;
//     const { canDelete } = getCmsAccess(user);

//     const [records, setRecords] = useState([]);
//     const [seoPaths, setSeoPaths] = useState(new Set());
//     const [loading, setLoading] = useState(true);
//     const [search, setSearch] = useState("");
//     const [selectedUrl, setSelectedUrl] = useState("/");
//     const [customPath, setCustomPath] = useState("");
//     const [extraPages, setExtraPages] = useState([]);
//     const [form, setForm] = useState(EMPTY);
//     const [saving, setSaving] = useState(false);
//     const [uploading, setUploading] = useState("");

//     const authConfig = useCallback(() => {
//         const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
//         return { headers: { Authorization: `Bearer ${token}` } };
//     }, [authToken]);

//     const load = useCallback(async () => {
//         setLoading(true);
//         try {
//             const [mediaRes, seoRes] = await Promise.all([
//                 api.get("/page-media", authConfig()),
//                 api.get("/seo-tag").catch(() => ({ data: [] })),
//             ]);
//             setRecords(mediaRes.data || []);
//             setSeoPaths(new Set((seoRes.data || []).filter((r) => r.status === "active").map((r) => normalizePagePath(r.page_name))));
//         } catch {
//             toast.error("Could not load page images.");
//         } finally {
//             setLoading(false);
//         }
//     }, [authConfig]);

//     useEffect(() => {
//         if (user) load();
//     }, [user, load]);

//     const recordByPath = useMemo(() => new Map(records.map((r) => [r.page_path, r])), [records]);

//     const pages = useMemo(() => {
//         const base = [HOME, ...SITE_PAGES];
//         const known = new Set(base.map((p) => p.url));
//         const custom = [
//             ...records.filter((r) => !known.has(r.page_path)).map((r) => r.page_path),
//             ...extraPages,
//         ];
//         const customPages = [...new Set(custom)].filter((u) => !known.has(u)).map((u) => ({ title: u, url: u, custom: true }));
//         return [...base, ...customPages];
//     }, [records, extraPages]);

//     const selected = pages.find((p) => p.url === selectedUrl) || pages[0];
//     const supportsBanner = selected?.custom || BANNER_PAGES.includes(selected?.url);
//     const record = selected ? recordByPath.get(selected.url) : null;

//     useEffect(() => {
//         const r = selected ? recordByPath.get(selected.url) : null;
//         setForm(
//             r
//                 ? {
//                       featured_image: r.featured_image || "",
//                       featured_image_alt: r.featured_image_alt || "",
//                       banner_desktop: r.banner_desktop || "",
//                       banner_mobile: r.banner_mobile || "",
//                       banner_alt: r.banner_alt || "",
//                       banner_visible_on: Array.isArray(r.banner_visible_on) ? r.banner_visible_on : null,
//                   }
//                 : EMPTY
//         );
//     }, [selected?.url, recordByPath]); // eslint-disable-line react-hooks/exhaustive-deps

//     const filtered = useMemo(() => {
//         const q = search.trim().toLowerCase();
//         return q ? pages.filter((p) => `${p.title} ${p.url}`.toLowerCase().includes(q)) : pages;
//     }, [pages, search]);

//     const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));

//     const pick = (field, spec, busyKey) => async (e) => {
//         const file = e.target.files?.[0];
//         e.target.value = "";
//         if (!file) return;
//         const check = await checkImageSpec(file, spec);
//         if (check.error) return toast.error(check.error);
//         if (check.warning) toast.warn(check.warning);
//         setUploading(busyKey);
//         try {
//             const body = new FormData();
//             body.append("banner_image", file); // same upload endpoint the page banners already use
//             const res = await api.post("/cms-pages/upload-banner-image", body, authConfig());
//             if (res.data?.url) {
//                 set({ [field]: res.data.url });
//                 toast.success(`${spec.label} uploaded. Click Save to apply it.`);
//             }
//         } catch (error) {
//             toast.error(error?.response?.data?.message || `Failed to upload ${spec.label.toLowerCase()}.`);
//         } finally {
//             setUploading("");
//         }
//     };

//     const save = async () => {
//         if (!selected) return;
//         if (form.featured_image && !form.featured_image_alt.trim()) {
//             return toast.error("Please add alt text for the featured image.");
//         }
//         if ((form.banner_desktop || form.banner_mobile) && !form.banner_alt.trim()) {
//             return toast.error("Please add alt text for the banner.");
//         }
//         setSaving(true);
//         try {
//             const payload = { page_path: selected.url, ...form };
//             if (!supportsBanner) {
//                 delete payload.banner_desktop;
//                 delete payload.banner_mobile;
//                 delete payload.banner_alt;
//                 delete payload.banner_visible_on;
//             }
//             const res = await api.put("/page-media", payload, authConfig());
//             setRecords((prev) => [...prev.filter((r) => r.page_path !== res.data.page_path), res.data]);
//             toast.success("Saved.");
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to save.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const reset = async () => {
//         if (!record || !canDelete) return;
//         if (!window.confirm(`Remove all images and device settings saved for ${selected.url}?\n\nThe page goes back to its own banner.`)) return;
//         try {
//             await api.delete(`/page-media/${record.id}`, authConfig());
//             setRecords((prev) => prev.filter((r) => r.id !== record.id));
//             toast.success("Removed.");
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Failed to remove.");
//         }
//     };

//     const addCustom = () => {
//         const path = normalizePagePath(customPath);
//         if (!customPath.trim() || path === "/") return toast.error("Type a page path such as /blog/my-post or /p/my-page.");
//         setExtraPages((prev) => (prev.includes(path) ? prev : [...prev, path]));
//         setSelectedUrl(path);
//         setCustomPath("");
//     };

//     const hasSeo = selected && seoPaths.has(normalizePagePath(selected.url));

//     return (
//         <AuthMainLayout>
//             <div className="container-fluid my-5">
//                 <div className="card shadow-sm border-0">
//                     <div className="card-body p-4">
//                         <h1 className="h3 mb-1 text-gray-800">Page Images &amp; Devices</h1>
//                         <p className="text-muted" style={{ fontSize: 14 }}>
//                             For every page of the website: a <strong>Featured Image</strong> (share picture), a separate <strong>Desktop</strong> and <strong>Mobile banner</strong>,
//                             and which devices show the banner. Leave a field empty to keep the page exactly as it is today.
//                         </p>

//                         {loading ? (
//                             <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
//                         ) : (
//                             <div className="row g-4">
//                                 <div className="col-lg-4">
//                                     <input type="search" className="form-control mb-2" placeholder="Search pages" value={search} onChange={(e) => setSearch(e.target.value)} />
//                                     <div className="list-group" style={{ maxHeight: 520, overflowY: "auto" }}>
//                                         {filtered.map((p) => {
//                                             const r = recordByPath.get(p.url);
//                                             return (
//                                                 <button
//                                                     key={p.url}
//                                                     type="button"
//                                                     className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${selected?.url === p.url ? "active" : ""}`}
//                                                     onClick={() => setSelectedUrl(p.url)}
//                                                 >
//                                                     <span>
//                                                         <span className="d-block fw-semibold">{p.title}</span>
//                                                         <small className={selected?.url === p.url ? "text-white-50" : "text-muted"}>{p.url}</small>
//                                                     </span>
//                                                     <span className="d-flex gap-1">
//                                                         {r?.featured_image && <span className="badge bg-success" title="Featured image set">F</span>}
//                                                         {(r?.banner_desktop || r?.banner_mobile) && <span className="badge bg-info text-dark" title="Banner set">B</span>}
//                                                     </span>
//                                                 </button>
//                                             );
//                                         })}
//                                     </div>
//                                     <div className="input-group mt-3">
//                                         <input type="text" className="form-control" placeholder="Other page, e.g. /blog/my-post" value={customPath} onChange={(e) => setCustomPath(e.target.value)} />
//                                         <button type="button" className="btn btn-outline-primary" onClick={addCustom}>Add</button>
//                                     </div>
//                                 </div>

//                                 <div className="col-lg-8">
//                                     {selected && (
//                                         <>
//                                             <div className="d-flex justify-content-between align-items-start mb-3">
//                                                 <div>
//                                                     <h2 className="h5 mb-0">{selected.title}</h2>
//                                                     <small className="text-muted">{selected.url}</small>
//                                                 </div>
//                                                 {selected.editHref && <a className="btn btn-sm btn-outline-secondary" href={selected.editHref}>Edit page content</a>}
//                                             </div>

//                                             <div className="border rounded p-3 mb-3">
//                                                 <h3 className="h6 text-uppercase text-muted">Featured image</h3>
//                                                 <ImageField
//                                                     spec={IMAGE_SPECS.featured}
//                                                     label="Featured image"
//                                                     value={form.featured_image}
//                                                     uploading={uploading === "featured"}
//                                                     onPick={pick("featured_image", IMAGE_SPECS.featured, "featured")}
//                                                     onRemove={() => set({ featured_image: "", featured_image_alt: "" })}
//                                                 />
//                                                 <input type="text" className="form-control" placeholder="Featured image alt text (describe the image)" value={form.featured_image_alt} onChange={(e) => set({ featured_image_alt: e.target.value })} />
//                                                 <small className="text-muted d-block mt-2">
//                                                     Used as the thumbnail in listings and as the picture shown when the link is shared. A share image typed in the SEO Tag screen wins over this one.
//                                                 </small>
//                                                 {form.featured_image && !hasSeo && (
//                                                     <div className="alert alert-warning py-2 mt-2 mb-0" style={{ fontSize: 13 }}>
//                                                         This page has no active SEO record, so link sharing will not use the featured image yet. Add one in <a href="/cms/seo_tag">SEO Tag</a> for {selected.url}.
//                                                     </div>
//                                                 )}
//                                             </div>

//                                             <div className="border rounded p-3 mb-3">
//                                                 <h3 className="h6 text-uppercase text-muted">Banner</h3>
//                                                 {!supportsBanner ? (
//                                                     <p className="text-muted mb-0" style={{ fontSize: 14 }}>
//                                                         This page&apos;s top banner is managed on its own screen{selected.editHref ? " (use Edit page content)" : ""}.
//                                                     </p>
//                                                 ) : (
//                                                     <>
//                                                         <ImageField
//                                                             spec={IMAGE_SPECS.bannerDesktop}
//                                                             label="Desktop banner (optional)"
//                                                             value={form.banner_desktop}
//                                                             uploading={uploading === "desktop"}
//                                                             onPick={pick("banner_desktop", IMAGE_SPECS.bannerDesktop, "desktop")}
//                                                             onRemove={() => set({ banner_desktop: "" })}
//                                                         />
//                                                         <ImageField
//                                                             spec={IMAGE_SPECS.bannerMobile}
//                                                             label="Mobile banner (optional)"
//                                                             value={form.banner_mobile}
//                                                             uploading={uploading === "mobile"}
//                                                             onPick={pick("banner_mobile", IMAGE_SPECS.bannerMobile, "mobile")}
//                                                             onRemove={() => set({ banner_mobile: "" })}
//                                                         />
//                                                         <input type="text" className="form-control mb-3" placeholder="Banner alt text (describe the image)" value={form.banner_alt} onChange={(e) => set({ banner_alt: e.target.value })} />
//                                                         <DeviceVisibilityControls
//                                                             label="Show banner on"
//                                                             value={form.banner_visible_on || ALL_DEVICES}
//                                                             onChange={(list) => set({ banner_visible_on: list.length === ALL_DEVICES.length ? null : list })}
//                                                         />
//                                                         <small className="text-muted d-block mt-2">
//                                                             The website picks the Desktop or Mobile banner by screen size. If a banner is left empty, the page keeps its current one. Un-ticking a device hides the banner there.
//                                                         </small>
//                                                     </>
//                                                 )}
//                                             </div>

//                                             <div className="d-flex gap-2">
//                                                 <button type="button" className="btn btn-primary px-4" onClick={save} disabled={saving || !!uploading}>
//                                                     {saving ? "Saving..." : "Save"}
//                                                 </button>
//                                                 {record && canDelete && (
//                                                     <button type="button" className="btn btn-outline-danger" onClick={reset}>Remove all for this page</button>
//                                                 )}
//                                             </div>
//                                         </>
//                                     )}
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsPageMedia;




"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import DeviceVisibilityControls from "../../components/DeviceVisibilityControls";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";
import { SITE_PAGES } from "@/utils/sitePages";
import { BANNER_MANAGED_ELSEWHERE, EXTRA_BANNER_PAGES, IMAGE_SPECS, specText, checkImageSpec, normalizePagePath, clearPageMediaCache } from "@/utils/pageMedia";

const HOME = { title: "Home", url: "/", editHref: "/cms/homepage-banner" };
const EMPTY = { featured_image: "", featured_image_alt: "", banner_desktop: "", banner_mobile: "", banner_alt: "", banner_visible_on: null };
const ALL_DEVICES = ["desktop", "tablet", "mobile"];

function ImageField({ spec, label, value, uploading, onPick, onRemove }) {
    return (
        <div className="mb-3">
            <label className="form-label fw-bold">{label}</label>
            {/* data-no-size-hint: this screen shows its own recommended size */}
            <input type="file" className="form-control" accept={spec.types.join(",")} data-no-size-hint="1" disabled={uploading} onChange={onPick} />
            <small className="d-block text-primary mt-1">{specText(spec)}</small>
            {uploading && <small className="d-block text-muted mt-1">Uploading...</small>}
            {value ? (
                <div className="d-flex align-items-center gap-3 mt-2">
                    <img src={value} alt={label} style={{ maxHeight: 90, maxWidth: 200, objectFit: "cover", borderRadius: 6, border: "1px solid #dee2e6" }} />
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRemove}>Remove</button>
                </div>
            ) : null}
        </div>
    );
}

const CmsPageMedia = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken) || user?.token;
    const { canDelete } = getCmsAccess(user);

    const [records, setRecords] = useState([]);
    const [seoPaths, setSeoPaths] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedUrl, setSelectedUrl] = useState("/");
    const [customPath, setCustomPath] = useState("");
    const [extraPages, setExtraPages] = useState([]);
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState("");

    const authConfig = useCallback(() => {
        const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
        return { headers: { Authorization: `Bearer ${token}` } };
    }, [authToken]);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [mediaRes, seoRes] = await Promise.all([
                api.get("/page-media", authConfig()),
                api.get("/seo-tag").catch(() => ({ data: [] })),
            ]);
            setRecords(mediaRes.data || []);
            setSeoPaths(new Set((seoRes.data || []).filter((r) => r.status === "active").map((r) => normalizePagePath(r.page_name))));
        } catch {
            toast.error("Could not load page images.");
        } finally {
            setLoading(false);
        }
    }, [authConfig]);

    useEffect(() => {
        if (user) load();
    }, [user, load]);

    const recordByPath = useMemo(() => new Map(records.map((r) => [r.page_path, r])), [records]);

    const pages = useMemo(() => {
        const base = [HOME, ...SITE_PAGES, ...EXTRA_BANNER_PAGES];
        const known = new Set(base.map((p) => p.url));
        const custom = [
            ...records.filter((r) => !known.has(r.page_path)).map((r) => r.page_path),
            ...extraPages,
        ];
        const customPages = [...new Set(custom)].filter((u) => !known.has(u)).map((u) => ({ title: u, url: u, custom: true }));
        return [...base, ...customPages];
    }, [records, extraPages]);

    const selected = pages.find((p) => p.url === selectedUrl) || pages[0];
    const bannerElsewhere = selected ? BANNER_MANAGED_ELSEWHERE[selected.url] : null;
    const supportsBanner = !bannerElsewhere;
    const record = selected ? recordByPath.get(selected.url) : null;

    useEffect(() => {
        const r = selected ? recordByPath.get(selected.url) : null;
        setForm(
            r
                ? {
                      featured_image: r.featured_image || "",
                      featured_image_alt: r.featured_image_alt || "",
                      banner_desktop: r.banner_desktop || "",
                      banner_mobile: r.banner_mobile || "",
                      banner_alt: r.banner_alt || "",
                      banner_visible_on: Array.isArray(r.banner_visible_on) ? r.banner_visible_on : null,
                  }
                : EMPTY
        );
    }, [selected?.url, recordByPath]); // eslint-disable-line react-hooks/exhaustive-deps

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return q ? pages.filter((p) => `${p.title} ${p.url}`.toLowerCase().includes(q)) : pages;
    }, [pages, search]);

    const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));

    const pick = (field, spec, busyKey) => async (e) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        const check = await checkImageSpec(file, spec);
        if (check.error) return toast.error(check.error);
        if (check.warning) toast.warn(check.warning);
        setUploading(busyKey);
        try {
            const body = new FormData();
            body.append("banner_image", file); // same upload endpoint the page banners already use
            const res = await api.post("/cms-pages/upload-banner-image", body, authConfig());
            if (res.data?.url) {
                set({ [field]: res.data.url });
                toast.success(`${spec.label} uploaded. Click Save to apply it.`);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || `Failed to upload ${spec.label.toLowerCase()}.`);
        } finally {
            setUploading("");
        }
    };

    const save = async () => {
        if (!selected) return;
        if (form.featured_image && !form.featured_image_alt.trim()) {
            return toast.error("Please add alt text for the featured image.");
        }
        if ((form.banner_desktop || form.banner_mobile) && !form.banner_alt.trim()) {
            return toast.error("Please add alt text for the banner.");
        }
        setSaving(true);
        try {
            const payload = { page_path: selected.url, ...form };
            if (!supportsBanner) {
                delete payload.banner_desktop;
                delete payload.banner_mobile;
                delete payload.banner_alt;
                delete payload.banner_visible_on;
            }
            const res = await api.put("/page-media", payload, authConfig());
            setRecords((prev) => [...prev.filter((r) => r.page_path !== res.data.page_path), res.data]);
            clearPageMediaCache(); // the site must not keep an older answer for this page
            toast.success("Saved.");
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to save.");
        } finally {
            setSaving(false);
        }
    };

    const reset = async () => {
        if (!record || !canDelete) return;
        if (!window.confirm(`Remove all images and device settings saved for ${selected.url}?\n\nThe page goes back to its own banner.`)) return;
        try {
            await api.delete(`/page-media/${record.id}`, authConfig());
            setRecords((prev) => prev.filter((r) => r.id !== record.id));
            clearPageMediaCache();
            toast.success("Removed.");
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to remove.");
        }
    };

    const addCustom = () => {
        const path = normalizePagePath(customPath);
        if (!customPath.trim() || path === "/") return toast.error("Type a page path such as /blog/my-post or /p/my-page.");
        setExtraPages((prev) => (prev.includes(path) ? prev : [...prev, path]));
        setSelectedUrl(path);
        setCustomPath("");
    };

    const hasSeo = selected && seoPaths.has(normalizePagePath(selected.url));

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <h1 className="h3 mb-1 text-gray-800">Featured Image</h1>
                        <p className="text-muted" style={{ fontSize: 14 }}>
                            For every page of the website: a <strong>Featured Image</strong> (the share picture and thumbnail), plus a separate <strong>Desktop</strong> and{" "}
                            <strong>Mobile banner</strong> and the devices that show it. Leave a field empty to keep the page exactly as it is today.
                        </p>

                        {loading ? (
                            <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
                        ) : (
                            <div className="row g-4">
                                <div className="col-lg-4">
                                    <input type="search" className="form-control mb-2" placeholder="Search pages" value={search} onChange={(e) => setSearch(e.target.value)} />
                                    <div className="list-group" style={{ maxHeight: 520, overflowY: "auto" }}>
                                        {filtered.map((p) => {
                                            const r = recordByPath.get(p.url);
                                            return (
                                                <button
                                                    key={p.url}
                                                    type="button"
                                                    className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${selected?.url === p.url ? "active" : ""}`}
                                                    onClick={() => setSelectedUrl(p.url)}
                                                >
                                                    <span>
                                                        <span className="d-block fw-semibold">{p.title}</span>
                                                        <small className={selected?.url === p.url ? "text-white-50" : "text-muted"}>{p.url}</small>
                                                    </span>
                                                    <span className="d-flex gap-1">
                                                        {r?.featured_image && <span className="badge bg-success" title="Featured image set">F</span>}
                                                        {(r?.banner_desktop || r?.banner_mobile) && <span className="badge bg-info text-dark" title="Banner set">B</span>}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="input-group mt-3">
                                        <input type="text" className="form-control" placeholder="Other page, e.g. /blog/my-post" value={customPath} onChange={(e) => setCustomPath(e.target.value)} />
                                        <button type="button" className="btn btn-outline-primary" onClick={addCustom}>Add</button>
                                    </div>
                                </div>

                                <div className="col-lg-8">
                                    {selected && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div>
                                                    <h2 className="h5 mb-0">{selected.title}</h2>
                                                    <small className="text-muted">{selected.url}</small>
                                                </div>
                                                <div className="d-flex gap-2">
                                                    <a className="btn btn-sm btn-outline-primary" href={selected.url} target="_blank" rel="noopener noreferrer">View live page</a>
                                                    {selected.editHref && <a className="btn btn-sm btn-outline-secondary" href={selected.editHref}>Edit page content</a>}
                                                </div>
                                            </div>

                                            <div className="border rounded p-3 mb-3">
                                                <h3 className="h6 text-uppercase text-muted">Featured image</h3>
                                                <ImageField
                                                    spec={IMAGE_SPECS.featured}
                                                    label="Featured image"
                                                    value={form.featured_image}
                                                    uploading={uploading === "featured"}
                                                    onPick={pick("featured_image", IMAGE_SPECS.featured, "featured")}
                                                    onRemove={() => set({ featured_image: "", featured_image_alt: "" })}
                                                />
                                                <input type="text" className="form-control" placeholder="Featured image alt text (describe the image)" value={form.featured_image_alt} onChange={(e) => set({ featured_image_alt: e.target.value })} />
                                                <small className="text-muted d-block mt-2">
                                                    Used as the thumbnail in listings and as the picture shown when the link is shared. A share image typed in the SEO Tag screen wins over this one.
                                                </small>
                                                {form.featured_image && !hasSeo && (
                                                    <div className="alert alert-warning py-2 mt-2 mb-0" style={{ fontSize: 13 }}>
                                                        This page has no active SEO record, so link sharing will not use the featured image yet. Add one in <a href="/cms/seo_tag">SEO Tag</a> for {selected.url}.
                                                    </div>
                                                )}
                                            </div>

                                            <div className="border rounded p-3 mb-3">
                                                <h3 className="h6 text-uppercase text-muted">Banner</h3>
                                                {!supportsBanner ? (
                                                    <p className="text-muted mb-0" style={{ fontSize: 14 }}>
                                                        The home page has a slider of banners, and each slide already has its own Desktop and Mobile upload in{" "}
                                                        <a href={bannerElsewhere.href}>{bannerElsewhere.label}</a>.
                                                    </p>
                                                ) : (
                                                    <>
                                                        <ImageField
                                                            spec={IMAGE_SPECS.bannerDesktop}
                                                            label="Desktop banner (optional)"
                                                            value={form.banner_desktop}
                                                            uploading={uploading === "desktop"}
                                                            onPick={pick("banner_desktop", IMAGE_SPECS.bannerDesktop, "desktop")}
                                                            onRemove={() => set({ banner_desktop: "" })}
                                                        />
                                                        <ImageField
                                                            spec={IMAGE_SPECS.bannerMobile}
                                                            label="Mobile banner (optional)"
                                                            value={form.banner_mobile}
                                                            uploading={uploading === "mobile"}
                                                            onPick={pick("banner_mobile", IMAGE_SPECS.bannerMobile, "mobile")}
                                                            onRemove={() => set({ banner_mobile: "" })}
                                                        />
                                                        <input type="text" className="form-control mb-3" placeholder="Banner alt text (describe the image)" value={form.banner_alt} onChange={(e) => set({ banner_alt: e.target.value })} />
                                                        <DeviceVisibilityControls
                                                            label="Show banner on"
                                                            value={form.banner_visible_on || ALL_DEVICES}
                                                            onChange={(list) => set({ banner_visible_on: list.length === ALL_DEVICES.length ? null : list })}
                                                        />
                                                        <small className="text-muted d-block mt-2">
                                                            The website picks the Desktop or Mobile banner by screen size (phones up to 767 px use the Mobile banner). If one is left empty, the page keeps its current banner for that size. If the page has no banner at all, the uploaded one is added at the top. Un-ticking a device hides the banner there.
                                                        </small>
                                                        <small className="text-muted d-block mt-2">
                                                            A banner uploaded here replaces the banner set for this page in Manage Banner or Manage Heading, Description and Banner. Use Remove all for this page to go back to that banner. Open View live page and refresh once to check the result.
                                                        </small>
                                                    </>
                                                )}
                                            </div>

                                            <div className="d-flex gap-2">
                                                <button type="button" className="btn btn-primary px-4" onClick={save} disabled={saving || !!uploading}>
                                                    {saving ? "Saving..." : "Save"}
                                                </button>
                                                {record && canDelete && (
                                                    <button type="button" className="btn btn-outline-danger" onClick={reset}>Remove all for this page</button>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsPageMedia;
