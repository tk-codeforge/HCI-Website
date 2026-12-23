// "use client";
// import React, { useState, useEffect, useCallback, useRef } from "react";
// import Link from "next/link";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getDeletePermissionMessage } from "@/utils/cmsAccess";

// const PAGE_SIZE = 50;

// // "view" decides which rows are listed: a result type (open rows) or the ignored rows.
// const VIEW_TABS = [
//     { value: "broken", label: "Broken (404)" },
//     { value: "redirect", label: "Redirecting" },
//     { value: "error", label: "Unreachable" },
//     { value: "all", label: "All" },
//     { value: "ignored", label: "Ignored" },
// ];

// const SOURCE_LABEL = { page: "Page", basic_page: "Basic Page", blog: "Blog" };

// const formatDate = (value) => {
//     if (!value) return "-";
//     const date = new Date(value);
//     return Number.isNaN(date.getTime())
//         ? "-"
//         : date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// };

// const ResultBadge = ({ item }) => {
//     if (item.result === "broken") return <span className="badge bg-danger">{item.http_status || 404}</span>;
//     if (item.result === "redirect") return <span className="badge bg-warning text-dark">{item.http_status || 301} Redirect</span>;
//     return <span className="badge bg-secondary">Unreachable</span>;
// };

// const resultDetail = (item) => {
//     if (item.result === "redirect") return item.redirect_to ? `Now goes to ${item.redirect_to}` : "";
//     if (item.result === "broken" && item.redirect_to) return `Redirects to ${item.redirect_to}, which is also not found`;
//     if (item.result === "error") return item.error_message || "Could not be checked";
//     return "";
// };

// /**
//  * "Broken Links" tab of the 404 Log screen.
//  * Lists the broken (404), redirecting and unreachable links the Broken Link Checker found
//  * inside published pages and blogs, with the page each one sits on and a link to edit it.
//  */
// export default function BrokenLinksPanel({ authHeaders, canDelete, canAccessPath, onCreateRedirect, refreshKey }) {
//     const [items, setItems] = useState([]);
//     const [total, setTotal] = useState(0);
//     const [summary, setSummary] = useState({ broken: 0, redirect: 0, error: 0, ignored: 0, pages_with_issues: 0 });
//     const [scan, setScan] = useState({ running: false, run: null, last_completed: null, interval_hours: 24, next_auto_scan: null });
//     const [loading, setLoading] = useState(true);
//     const [starting, setStarting] = useState(false);
//     const [view, setView] = useState("broken");
//     const [sourceType, setSourceType] = useState("");
//     const [searchInput, setSearchInput] = useState("");
//     const [search, setSearch] = useState("");
//     const [page, setPage] = useState(1);
//     const wasRunning = useRef(false);

//     const fetchLinks = useCallback(async () => {
//         setLoading(true);
//         try {
//             const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
//             if (view === "ignored") params.set("status", "ignored");
//             else {
//                 params.set("status", "open");
//                 if (view !== "all") params.set("result", view);
//             }
//             if (sourceType) params.set("source_type", sourceType);
//             if (search) params.set("search", search);
//             const response = await api.get(`/not-found-log/broken-links?${params.toString()}`, authHeaders());
//             const data = response.data || {};
//             setItems(data.items || []);
//             setTotal(Number(data.total) || 0);
//             if (data.summary) setSummary(data.summary);
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Error fetching broken links.");
//         } finally {
//             setLoading(false);
//         }
//     }, [view, sourceType, search, page, authHeaders]);

//     const fetchStatus = useCallback(async () => {
//         try {
//             const response = await api.get("/not-found-log/broken-links/status", authHeaders());
//             setScan(response.data || {});
//             return response.data || {};
//         } catch {
//             return null;
//         }
//     }, [authHeaders]);

//     useEffect(() => { fetchLinks(); }, [fetchLinks, refreshKey]);
//     useEffect(() => { fetchStatus(); }, [fetchStatus]);

//     // While a scan runs: poll its progress, and reload the list once it finishes.
//     useEffect(() => {
//         if (!scan.running) {
//             if (wasRunning.current) {
//                 wasRunning.current = false;
//                 fetchLinks();
//             }
//             return undefined;
//         }
//         wasRunning.current = true;
//         const timer = setInterval(fetchStatus, 3000);
//         return () => clearInterval(timer);
//     }, [scan.running, fetchStatus, fetchLinks]);

//     // Search waits until typing stops.
//     useEffect(() => {
//         const timer = setTimeout(() => {
//             setPage(1);
//             setSearch(searchInput.trim());
//         }, 400);
//         return () => clearTimeout(timer);
//     }, [searchInput]);

//     const startScan = async () => {
//         setStarting(true);
//         try {
//             const response = await api.post("/not-found-log/broken-links/scan", {}, authHeaders());
//             if (response.data?.started === false) toast.info("A scan is already running.");
//             else toast.success("Scan started. This can take a few minutes.");
//             await fetchStatus();
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Could not start the scan.");
//         } finally {
//             setStarting(false);
//         }
//     };

//     const updateStatus = async (item, nextStatus) => {
//         try {
//             await api.patch(`/not-found-log/broken-links/${item.id}/status`, { status: nextStatus }, authHeaders());
//             toast.success(nextStatus === "ignored" ? "Link ignored." : "Link restored.");
//             fetchLinks();
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Could not update this link.");
//         }
//     };

//     const deleteHandler = async (item) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this entry"));
//             return;
//         }
//         if (!window.confirm(`Remove ${item.link_url} from the broken link list? It comes back if the next scan still finds it.`)) return;
//         try {
//             await api.delete(`/not-found-log/broken-links/${item.id}`, authHeaders());
//             toast.success("Entry removed.");
//             fetchLinks();
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Failed to delete.");
//         }
//     };

//     const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
//     const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
//     const run = scan.run;
//     const lastDone = scan.last_completed;
//     const counts = { broken: summary.broken, redirect: summary.redirect, error: summary.error, ignored: summary.ignored };

//     return (
//         <>
//             <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
//                 <div>
//                     <h1 className="h3 mb-1 text-gray-800">Broken Links</h1>
//                     <p className="text-muted small mb-1">
//                         Every link inside published pages and blogs is checked automatically (about every {scan.interval_hours || 24} hours).
//                         Fix a link on the page it appears on, or add a redirect for a broken internal link.
//                     </p>
//                     <p className="small mb-0">
//                         {scan.running && run ? (
//                             <span className="text-primary">
//                                 <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                                 Scanning… {run.pages_scanned || 0} pages and {run.links_checked || 0} links checked so far.
//                             </span>
//                         ) : lastDone ? (
//                             <span className="text-muted">
//                                 Last scan: {formatDate(lastDone.finished_at)} - {lastDone.pages_scanned} pages, {lastDone.links_checked} links checked.
//                                 {scan.next_auto_scan ? ` Next automatic scan after ${formatDate(scan.next_auto_scan)}.` : ""}
//                             </span>
//                         ) : (
//                             <span className="text-muted">No scan has finished yet. Click &quot;Scan Now&quot; to check all links.</span>
//                         )}
//                         {!scan.running && run?.status === "failed" && (
//                             <span className="text-danger ms-2">The last scan failed{run.error ? `: ${run.error}` : "."}</span>
//                         )}
//                     </p>
//                 </div>
//                 <div className="d-flex gap-2">
//                     <button type="button" className="btn btn-primary shadow-sm px-3" onClick={startScan} disabled={starting || scan.running}>
//                         {scan.running ? "Scanning..." : "Scan Now"}
//                     </button>
//                     <button type="button" className="btn btn-outline-secondary shadow-sm px-3" onClick={() => { fetchLinks(); fetchStatus(); }} disabled={loading}>
//                         Refresh
//                     </button>
//                 </div>
//             </div>

//             <div className="row g-3 mb-4">
//                 <div className="col-md-3 col-6">
//                     <div className="border rounded p-3 h-100">
//                         <div className="small text-muted">Broken (404)</div>
//                         <div className="h4 mb-0 text-danger">{summary.broken || 0} links</div>
//                     </div>
//                 </div>
//                 <div className="col-md-3 col-6">
//                     <div className="border rounded p-3 h-100">
//                         <div className="small text-muted">Redirecting</div>
//                         <div className="h4 mb-0 text-warning">{summary.redirect || 0} links</div>
//                     </div>
//                 </div>
//                 <div className="col-md-3 col-6">
//                     <div className="border rounded p-3 h-100">
//                         <div className="small text-muted">Unreachable</div>
//                         <div className="h4 mb-0 text-secondary">{summary.error || 0} links</div>
//                     </div>
//                 </div>
//                 <div className="col-md-3 col-6">
//                     <div className="border rounded p-3 h-100">
//                         <div className="small text-muted">Pages &amp; blogs to fix</div>
//                         <div className="h4 mb-0">{summary.pages_with_issues || 0}</div>
//                     </div>
//                 </div>
//             </div>

//             <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
//                 <div className="btn-group" role="group" aria-label="Filter broken links">
//                     {VIEW_TABS.map((tab) => (
//                         <button
//                             key={tab.value}
//                             type="button"
//                             className={`btn btn-sm ${view === tab.value ? "btn-primary" : "btn-outline-primary"}`}
//                             onClick={() => { setView(tab.value); setPage(1); }}
//                         >
//                             {tab.label}
//                             {counts[tab.value] !== undefined ? ` (${counts[tab.value] || 0})` : ""}
//                         </button>
//                     ))}
//                 </div>
//                 <div className="d-flex gap-2">
//                     <input
//                         type="search"
//                         className="form-control form-control-sm"
//                         style={{ minWidth: 240 }}
//                         placeholder="Search link or page..."
//                         value={searchInput}
//                         onChange={(e) => setSearchInput(e.target.value)}
//                     />
//                     <select
//                         className="form-select form-select-sm"
//                         style={{ width: "auto" }}
//                         value={sourceType}
//                         onChange={(e) => { setSourceType(e.target.value); setPage(1); }}
//                     >
//                         <option value="">Pages &amp; Blogs</option>
//                         <option value="page">Pages</option>
//                         <option value="basic_page">Basic Pages</option>
//                         <option value="blog">Blogs</option>
//                     </select>
//                 </div>
//             </div>

//             {loading && !items.length ? (
//                 <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
//             ) : (
//                 <div className="table-responsive">
//                     <table className="table table-hover align-middle border">
//                         <thead className="table-light">
//                             <tr>
//                                 <th>SN</th>
//                                 <th>Link</th>
//                                 <th>Result</th>
//                                 <th>Found On</th>
//                                 <th className="text-center" title="Visitors who already opened this broken link (from the 404 log)">Visitor Hits</th>
//                                 <th>Last Checked</th>
//                                 <th className="text-end">Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {items.length > 0 ? items.map((item, index) => {
//                                 const href = item.link_kind === "internal" ? `${siteOrigin}${item.target}` : item.target;
//                                 const pageHref = item.source_path ? `${siteOrigin}${item.source_path}` : "";
//                                 const detail = resultDetail(item);
//                                 return (
//                                     <tr key={item.id}>
//                                         <td className="fw-bold text-muted">{(page - 1) * PAGE_SIZE + index + 1}</td>
//                                         <td style={{ maxWidth: 340, wordBreak: "break-all" }}>
//                                             <a href={href} target="_blank" rel="noopener noreferrer" className="fw-semibold text-decoration-none" title="Open this link">
//                                                 {item.link_url}
//                                             </a>
//                                             <span className={`badge ms-2 ${item.link_kind === "internal" ? "bg-info text-dark" : "bg-light text-dark border"}`}>
//                                                 {item.link_kind === "internal" ? "Internal" : "External"}
//                                             </span>
//                                             {item.link_text && <div className="small text-muted">Link text: &ldquo;{item.link_text}&rdquo;</div>}
//                                         </td>
//                                         <td style={{ maxWidth: 260 }}>
//                                             <ResultBadge item={item} />
//                                             {detail && <div className="small text-muted mt-1" style={{ wordBreak: "break-all" }}>{detail}</div>}
//                                         </td>
//                                         <td style={{ maxWidth: 280, wordBreak: "break-all" }}>
//                                             <div className="fw-semibold">{item.source_title || `#${item.source_id}`}</div>
//                                             <span className="badge bg-light text-dark border me-2">{SOURCE_LABEL[item.source_type] || item.source_type}</span>
//                                             {pageHref ? (
//                                                 <a href={pageHref} target="_blank" rel="noopener noreferrer" className="small text-decoration-none">{item.source_path}</a>
//                                             ) : (
//                                                 <span className="small text-muted">No URL slug</span>
//                                             )}
//                                         </td>
//                                         <td className="text-center">
//                                             {item.not_found_hits > 0 ? <span className="badge bg-dark fs-6">{item.not_found_hits}</span> : <span className="text-muted">-</span>}
//                                         </td>
//                                         <td className="small text-nowrap">{formatDate(item.last_checked_at)}</td>
//                                         <td className="text-end text-nowrap">
//                                             {(!canAccessPath || canAccessPath(item.edit_path)) && (
//                                                 <Link href={item.edit_path} className="btn btn-sm btn-primary me-2" title={`Open ${SOURCE_LABEL[item.source_type] || "page"} editor and find "${item.source_title}"`}>
//                                                     Edit
//                                                 </Link>
//                                             )}
//                                             {item.status === "open" && item.result === "broken" && item.link_kind === "internal" && (
//                                                 <button
//                                                     type="button"
//                                                     className="btn btn-sm btn-outline-primary me-2"
//                                                     data-bs-toggle="modal"
//                                                     data-bs-target="#notFoundRedirectModal"
//                                                     onClick={() => onCreateRedirect(item.target)}
//                                                 >
//                                                     Create Redirect
//                                                 </button>
//                                             )}
//                                             {item.status === "open" && (
//                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "ignored")}>
//                                                     Ignore
//                                                 </button>
//                                             )}
//                                             {item.status === "ignored" && (
//                                                 <button type="button" className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateStatus(item, "open")}>
//                                                     Restore
//                                                 </button>
//                                             )}
//                                             {canDelete && (
//                                                 <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item)}>
//                                                     Delete
//                                                 </button>
//                                             )}
//                                         </td>
//                                     </tr>
//                                 );
//                             }) : (
//                                 <tr>
//                                     <td colSpan="7" className="text-center py-4 text-muted">
//                                         {lastDone || scan.running ? "No links found in this view." : "No scan has run yet. Click \"Scan Now\" to check all links."}
//                                     </td>
//                                 </tr>
//                             )}
//                         </tbody>
//                     </table>
//                 </div>
//             )}

//             {total > PAGE_SIZE && (
//                 <div className="d-flex justify-content-between align-items-center mt-3">
//                     <span className="small text-muted">
//                         Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, total)} of {total}
//                     </span>
//                     <div className="btn-group">
//                         <button type="button" className="btn btn-sm btn-outline-primary" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
//                             Previous
//                         </button>
//                         <button type="button" className="btn btn-sm btn-outline-primary" disabled={page >= totalPages || loading} onClick={() => setPage((p) => p + 1)}>
//                             Next
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }




"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getDeletePermissionMessage } from "@/utils/cmsAccess";

const PAGE_SIZE = 50;

// "view" decides which rows are listed: a result type (open rows) or the ignored rows.
const VIEW_TABS = [
    { value: "broken", label: "Broken (404)" },
    { value: "redirect", label: "Redirecting" },
    { value: "error", label: "Unreachable" },
    { value: "all", label: "All" },
    { value: "ignored", label: "Ignored" },
];

const SOURCE_LABEL = { page: "Page", basic_page: "Basic Page", blog: "Blog" };

const formatDate = (value) => {
    if (!value) return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "-"
        : date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

const DateTime = ({ value }) => {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return "-";
    return (
        <>
            <div>{date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
            <div className="text-muted">{date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
        </>
    );
};

const ResultBadge = ({ item }) => {
    if (item.result === "broken") return <span className="badge bg-danger">{item.http_status || 404}</span>;
    if (item.result === "redirect") return <span className="badge bg-warning text-dark">{item.http_status || 301} Redirect</span>;
    return <span className="badge bg-secondary">Unreachable</span>;
};

const resultDetail = (item) => {
    if (item.result === "redirect") return item.redirect_to ? `Now goes to ${item.redirect_to}` : "";
    if (item.result === "broken" && item.redirect_to) return `Redirects to ${item.redirect_to}, which is also not found`;
    if (item.result === "error") return item.error_message || "Could not be checked";
    return "";
};

/**
 * "Broken Links" tab of the 404 Log screen.
 * Lists the broken (404), redirecting and unreachable links the Broken Link Checker found
 * inside published pages and blogs, with the page each one sits on and a link to edit it.
 */
export default function BrokenLinksPanel({ authHeaders, canDelete, canAccessPath, onCreateRedirect, refreshKey, renderSeo }) {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [summary, setSummary] = useState({ broken: 0, redirect: 0, error: 0, ignored: 0, pages_with_issues: 0 });
    const [scan, setScan] = useState({ running: false, run: null, last_completed: null, interval_hours: 24, next_auto_scan: null });
    const [loading, setLoading] = useState(true);
    const [starting, setStarting] = useState(false);
    const [view, setView] = useState("broken");
    const [sourceType, setSourceType] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const wasRunning = useRef(false);

    const fetchLinks = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
            if (view === "ignored") params.set("status", "ignored");
            else {
                params.set("status", "open");
                if (view !== "all") params.set("result", view);
            }
            if (sourceType) params.set("source_type", sourceType);
            if (search) params.set("search", search);
            const response = await api.get(`/not-found-log/broken-links?${params.toString()}`, authHeaders());
            const data = response.data || {};
            setItems(data.items || []);
            setTotal(Number(data.total) || 0);
            if (data.summary) setSummary(data.summary);
        } catch (err) {
            toast.error(err.response?.data?.message || "Error fetching broken links.");
        } finally {
            setLoading(false);
        }
    }, [view, sourceType, search, page, authHeaders]);

    const fetchStatus = useCallback(async () => {
        try {
            const response = await api.get("/not-found-log/broken-links/status", authHeaders());
            setScan(response.data || {});
            return response.data || {};
        } catch {
            return null;
        }
    }, [authHeaders]);

    useEffect(() => { fetchLinks(); }, [fetchLinks, refreshKey]);
    useEffect(() => { fetchStatus(); }, [fetchStatus]);

    // While a scan runs: poll its progress, and reload the list once it finishes.
    useEffect(() => {
        if (!scan.running) {
            if (wasRunning.current) {
                wasRunning.current = false;
                fetchLinks();
            }
            return undefined;
        }
        wasRunning.current = true;
        const timer = setInterval(fetchStatus, 3000);
        return () => clearInterval(timer);
    }, [scan.running, fetchStatus, fetchLinks]);

    // Search waits until typing stops.
    useEffect(() => {
        const timer = setTimeout(() => {
            setPage(1);
            setSearch(searchInput.trim());
        }, 400);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const startScan = async () => {
        setStarting(true);
        try {
            const response = await api.post("/not-found-log/broken-links/scan", {}, authHeaders());
            if (response.data?.started === false) toast.info("A scan is already running.");
            else toast.success("Scan started. This can take a few minutes.");
            await fetchStatus();
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not start the scan.");
        } finally {
            setStarting(false);
        }
    };

    const updateStatus = async (item, nextStatus) => {
        try {
            await api.patch(`/not-found-log/broken-links/${item.id}/status`, { status: nextStatus }, authHeaders());
            toast.success(nextStatus === "ignored" ? "Link ignored." : "Link restored.");
            fetchLinks();
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not update this link.");
        }
    };

    const deleteHandler = async (item) => {
        if (!canDelete) {
            toast.error(getDeletePermissionMessage("this entry"));
            return;
        }
        if (!window.confirm(`Remove ${item.link_url} from the broken link list? It comes back if the next scan still finds it.`)) return;
        try {
            await api.delete(`/not-found-log/broken-links/${item.id}`, authHeaders());
            toast.success("Entry removed.");
            fetchLinks();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete.");
        }
    };

    const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const run = scan.run;
    const lastDone = scan.last_completed;
    const counts = { broken: summary.broken, redirect: summary.redirect, error: summary.error, ignored: summary.ignored };

    return (
        <>
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                <div>
                    <h1 className="h3 mb-1 text-gray-800">Broken Links</h1>
                    <p className="text-muted small mb-1">
                        Every link inside published pages and blogs is checked automatically (about every {scan.interval_hours || 24} hours).
                        Fix a link on the page it appears on, or add a redirect for a broken internal link.
                    </p>
                    <p className="small mb-0">
                        {scan.running && run ? (
                            <span className="text-primary">
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Scanning… {run.pages_scanned || 0} pages and {run.links_checked || 0} links checked so far.
                            </span>
                        ) : lastDone ? (
                            <span className="text-muted">
                                Last scan: {formatDate(lastDone.finished_at)} - {lastDone.pages_scanned} pages, {lastDone.links_checked} links checked.
                                {scan.next_auto_scan ? ` Next automatic scan after ${formatDate(scan.next_auto_scan)}.` : ""}
                            </span>
                        ) : (
                            <span className="text-muted">No scan has finished yet. Click &quot;Scan Now&quot; to check all links.</span>
                        )}
                        {!scan.running && run?.status === "failed" && (
                            <span className="text-danger ms-2">The last scan failed{run.error ? `: ${run.error}` : "."}</span>
                        )}
                    </p>
                </div>
                <div className="d-flex gap-2">
                    <button type="button" className="btn btn-primary shadow-sm px-3" onClick={startScan} disabled={starting || scan.running}>
                        {scan.running ? "Scanning..." : "Scan Now"}
                    </button>
                    <button type="button" className="btn btn-outline-secondary shadow-sm px-3" onClick={() => { fetchLinks(); fetchStatus(); }} disabled={loading}>
                        Refresh
                    </button>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-md-3 col-6">
                    <div className="border rounded p-3 h-100">
                        <div className="small text-muted">Broken (404)</div>
                        <div className="h4 mb-0 text-danger">{summary.broken || 0} links</div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border rounded p-3 h-100">
                        <div className="small text-muted">Redirecting</div>
                        <div className="h4 mb-0 text-warning">{summary.redirect || 0} links</div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border rounded p-3 h-100">
                        <div className="small text-muted">Unreachable</div>
                        <div className="h4 mb-0 text-secondary">{summary.error || 0} links</div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border rounded p-3 h-100">
                        <div className="small text-muted">Pages &amp; blogs to fix</div>
                        <div className="h4 mb-0">{summary.pages_with_issues || 0}</div>
                    </div>
                </div>
            </div>

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <div className="btn-group" role="group" aria-label="Filter broken links">
                    {VIEW_TABS.map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            className={`btn btn-sm ${view === tab.value ? "btn-primary" : "btn-outline-primary"}`}
                            onClick={() => { setView(tab.value); setPage(1); }}
                        >
                            {tab.label}
                            {counts[tab.value] !== undefined ? ` (${counts[tab.value] || 0})` : ""}
                        </button>
                    ))}
                </div>
                <div className="d-flex gap-2">
                    <input
                        type="search"
                        className="form-control form-control-sm"
                        style={{ minWidth: 240 }}
                        placeholder="Search link or page..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <select
                        className="form-select form-select-sm"
                        style={{ width: "auto" }}
                        value={sourceType}
                        onChange={(e) => { setSourceType(e.target.value); setPage(1); }}
                    >
                        <option value="">Pages &amp; Blogs</option>
                        <option value="page">Pages</option>
                        <option value="basic_page">Basic Pages</option>
                        <option value="blog">Blogs</option>
                    </select>
                </div>
            </div>

            {loading && !items.length ? (
                <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover align-middle border">
                        <thead className="table-light">
                            <tr>
                                <th>SN</th>
                                <th style={{ minWidth: 300 }}>Link</th>
                                <th>Result</th>
                                <th>Indexation &amp; SEO</th>
                                <th>Found On</th>
                                <th className="text-center" title="Visitors who already opened this broken link (from the 404 log)">Visitor Hits</th>
                                <th>Last Checked</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length > 0 ? items.map((item, index) => {
                                const href = item.link_kind === "internal" ? `${siteOrigin}${item.target}` : item.target;
                                const pageHref = item.source_path ? `${siteOrigin}${item.source_path}` : "";
                                const detail = resultDetail(item);
                                return (
                                    <tr key={item.id}>
                                        <td className="fw-bold text-muted">{(page - 1) * PAGE_SIZE + index + 1}</td>
                                        <td>
<div style={{ minWidth: 280, maxWidth: 420, overflowWrap: "anywhere" }}>
                                            <a href={href} target="_blank" rel="noopener noreferrer" className="fw-semibold text-decoration-none" title="Open this link">
                                                {item.link_url}
                                            </a>
                                            <span className={`badge ms-2 ${item.link_kind === "internal" ? "bg-info text-dark" : "bg-light text-dark border"}`}>
                                                {item.link_kind === "internal" ? "Internal" : "External"}
                                            </span>
                                            {item.link_text && <div className="small text-muted">Link text: &ldquo;{item.link_text}&rdquo;</div>}
                                        </div>
</td>
                                        <td style={{ maxWidth: 260 }}>
                                            <ResultBadge item={item} />
                                            {detail && <div className="small text-muted mt-1" style={{ wordBreak: "break-all" }}>{detail}</div>}
                                        </td>
                                        <td>
                                            {item.result === "broken" && item.link_kind === "internal"
                                                ? renderSeo(item.target)
                                                : <span className="text-muted">-</span>}
                                        </td>
                                        <td style={{ maxWidth: 280, wordBreak: "break-all" }}>
                                            <div className="fw-semibold">{item.source_title || `#${item.source_id}`}</div>
                                            <span className="badge bg-light text-dark border me-2">{SOURCE_LABEL[item.source_type] || item.source_type}</span>
                                            {pageHref ? (
                                                <a href={pageHref} target="_blank" rel="noopener noreferrer" className="small text-decoration-none">{item.source_path}</a>
                                            ) : (
                                                <span className="small text-muted">No URL slug</span>
                                            )}
                                        </td>
                                        <td className="text-center">
                                            {item.not_found_hits > 0 ? <span className="badge bg-dark fs-6">{item.not_found_hits}</span> : <span className="text-muted">-</span>}
                                        </td>
                                        <td className="small text-nowrap"><DateTime value={item.last_checked_at} /></td>
                                        <td style={{ width: 1 }}>
<div className="d-flex flex-column gap-2 text-nowrap">
                                            {(!canAccessPath || canAccessPath(item.edit_path)) && (
                                                <Link href={item.edit_path} className="btn btn-sm btn-primary" title={`Open ${SOURCE_LABEL[item.source_type] || "page"} editor and find "${item.source_title}"`}>
                                                    Edit
                                                </Link>
                                            )}
                                            {item.status === "open" && item.result === "broken" && item.link_kind === "internal" && (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-primary"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#notFoundRedirectModal"
                                                    onClick={() => onCreateRedirect(item.target)}
                                                >
                                                    Create Redirect
                                                </button>
                                            )}
                                            {item.status === "open" && (
                                                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateStatus(item, "ignored")}>
                                                    Ignore
                                                </button>
                                            )}
                                            {item.status === "ignored" && (
                                                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateStatus(item, "open")}>
                                                    Restore
                                                </button>
                                            )}
                                            {canDelete && (
                                                <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(item)}>
                                                    Delete
                                                </button>
                                            )}
                                        </div>
</td>
                                    </tr>
                                );
                            }) : (
                                <tr>
                                    <td colSpan="8" className="text-center py-4 text-muted">
                                        {lastDone || scan.running ? "No links found in this view." : "No scan has run yet. Click \"Scan Now\" to check all links."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {total > PAGE_SIZE && (
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="small text-muted">
                        Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, total)} of {total}
                    </span>
                    <div className="btn-group">
                        <button type="button" className="btn btn-sm btn-outline-primary" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
                            Previous
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-primary" disabled={page >= totalPages || loading} onClick={() => setPage((p) => p + 1)}>
                            Next
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
