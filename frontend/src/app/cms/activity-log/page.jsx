"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";

const PAGE_SIZE = 25;

const ACTIONS = [
    { value: "created", label: "Created", badge: "bg-success" },
    { value: "edited", label: "Edited", badge: "bg-primary" },
    { value: "published", label: "Published", badge: "bg-info text-dark" },
    { value: "deleted", label: "Deleted (to Trash)", badge: "bg-danger" },
    { value: "restored", label: "Restored", badge: "bg-warning text-dark" },
    { value: "permanently_deleted", label: "Deleted permanently", badge: "bg-dark" },
];
const ACTION_MAP = Object.fromEntries(ACTIONS.map((a) => [a.value, a]));

const EMPTY_FILTERS = { user: "", entity_type: "", action: "", search: "", from: "", to: "" };

const formatDateTime = (value) => {
    if (!value) return "-";
    const d = new Date(value);
    return Number.isNaN(d.getTime())
        ? "-"
        : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
};

const describeDetails = (details) => {
    if (!details || typeof details !== "object") return "";
    const parts = [];
    if (details.note) parts.push(details.note);
    if (details.status_from && details.status_to) parts.push(`Status: ${details.status_from} → ${details.status_to}`);
    else if (details.status) parts.push(`Status: ${details.status}`);
    if (details.file) parts.push(`File: ${details.file}`);
    if (Array.isArray(details.changed_fields) && details.changed_fields.length) {
        parts.push(`Fields: ${details.changed_fields.join(", ")}`);
    }
    return parts.join(" · ");
};

const CmsActivityLog = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken) || user?.token;
    const { isAdmin } = getCmsAccess(user);

    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [applied, setApplied] = useState(EMPTY_FILTERS);
    const [page, setPage] = useState(1);
    const [data, setData] = useState({ items: [], total: 0, pages: 1 });
    const [options, setOptions] = useState({ users: [], entity_types: [] });
    const [loading, setLoading] = useState(true);

    const authConfig = useCallback(() => {
        const token = authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
        return { headers: { Authorization: `Bearer ${token}` } };
    }, [authToken]);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const params = { page, limit: PAGE_SIZE };
            Object.entries(applied).forEach(([k, v]) => {
                if (v) params[k] = v;
            });
            const response = await api.get("/activity-log", { ...authConfig(), params });
            setData({
                items: response.data?.items || [],
                total: response.data?.total || 0,
                pages: response.data?.pages || 1,
            });
        } catch (error) {
            toast.error(error?.response?.status === 403 ? "Only admins can view the Activity Log." : "Could not load the Activity Log.");
        } finally {
            setLoading(false);
        }
    }, [applied, page, authConfig]);

    const fetchOptions = useCallback(async () => {
        try {
            const response = await api.get("/activity-log/filters", authConfig());
            setOptions({
                users: response.data?.users || [],
                entity_types: response.data?.entity_types || [],
            });
        } catch {
            /* filters still work by typing in the search box */
        }
    }, [authConfig]);

    useEffect(() => {
        if (user && isAdmin) fetchOptions();
    }, [user, isAdmin, fetchOptions]);

    useEffect(() => {
        if (user && isAdmin) fetchLogs();
    }, [user, isAdmin, fetchLogs]);

    const setField = (name) => (e) => setFilters((prev) => ({ ...prev, [name]: e.target.value }));

    const applyFilters = (e) => {
        e?.preventDefault();
        if (filters.from && filters.to && filters.from > filters.to) {
            toast.error("'From' date must be before 'To' date.");
            return;
        }
        setPage(1);
        setApplied(filters);
    };

    const resetFilters = () => {
        setFilters(EMPTY_FILTERS);
        setApplied(EMPTY_FILTERS);
        setPage(1);
    };

    if (user && !isAdmin) {
        return (
            <AuthMainLayout>
                <div className="container my-5">
                    <div className="alert alert-warning">Only administrators can view the Activity Log.</div>
                </div>
            </AuthMainLayout>
        );
    }

    const from = data.total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
    const to = Math.min(page * PAGE_SIZE, data.total);

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div>
                                <h1 className="h3 mb-1 text-gray-800">Activity Log</h1>
                                <p className="text-muted mb-0" style={{ fontSize: 14 }}>
                                    Who changed what, and when. Every create, edit, publish and delete made in the CMS is recorded here.
                                </p>
                            </div>
                            <button type="button" className="btn btn-outline-secondary" onClick={fetchLogs} disabled={loading}>
                                Refresh
                            </button>
                        </div>

                        <form className="row g-2 mb-3 p-3 bg-light border rounded" onSubmit={applyFilters}>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">User</label>
                                <select className="form-select" value={filters.user} onChange={setField("user")}>
                                    <option value="">All users</option>
                                    {options.users.map((u) => (
                                        <option key={u} value={u}>{u}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">What changed</label>
                                <select className="form-select" value={filters.entity_type} onChange={setField("entity_type")}>
                                    <option value="">Everything</option>
                                    {options.entity_types.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">Action</label>
                                <select className="form-select" value={filters.action} onChange={setField("action")}>
                                    <option value="">All actions</option>
                                    {ACTIONS.map((a) => (
                                        <option key={a.value} value={a.value}>{a.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">Page / item name</label>
                                <input type="search" className="form-control" placeholder="e.g. About Us" value={filters.search} onChange={setField("search")} />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">From date</label>
                                <input type="date" className="form-control" value={filters.from} onChange={setField("from")} />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-semibold mb-1">To date</label>
                                <input type="date" className="form-control" value={filters.to} onChange={setField("to")} />
                            </div>
                            <div className="col-md-6 d-flex align-items-end gap-2">
                                <button type="submit" className="btn btn-primary px-4">Apply filters</button>
                                <button type="button" className="btn btn-outline-secondary" onClick={resetFilters}>Reset</button>
                            </div>
                        </form>

                        {loading ? (
                            <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
                        ) : data.items.length === 0 ? (
                            <div className="text-center text-muted py-5 border rounded bg-light">No activity found for these filters.</div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle border" style={{ width: "100%" }}>
                                    <thead className="table-light">
                                        <tr>
                                            <th style={{ whiteSpace: "nowrap" }}>Date &amp; time</th>
                                            <th>User</th>
                                            <th>Action</th>
                                            <th>What changed</th>
                                            <th>Item</th>
                                            <th>Details</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.items.map((log) => {
                                            const meta = ACTION_MAP[log.action] || { label: log.action, badge: "bg-secondary" };
                                            const detailText = describeDetails(log.details);
                                            return (
                                                <tr key={log.id}>
                                                    <td style={{ whiteSpace: "nowrap" }}>{formatDateTime(log.created_at)}</td>
                                                    <td>
                                                        <div className="fw-semibold">{log.user_name || "-"}</div>
                                                        {log.user_role && <small className="text-muted">{log.user_role}</small>}
                                                    </td>
                                                    <td><span className={`badge ${meta.badge}`}>{meta.label}</span></td>
                                                    <td><span className="badge bg-light text-dark border">{log.entity_type}</span></td>
                                                    <td>
                                                        <div className="fw-semibold text-dark">{log.entity_name || <span className="text-muted">-</span>}</div>
                                                        {log.entity_id && <small className="text-muted">ID {log.entity_id}</small>}
                                                    </td>
                                                    <td style={{ maxWidth: 360, fontSize: 13, wordBreak: "break-word" }} className="text-muted">
                                                        {detailText || "-"}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {!loading && data.total > 0 && (
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
                                <small className="text-muted">Showing {from}-{to} of {data.total}</small>
                                <div className="btn-group">
                                    <button type="button" className="btn btn-sm btn-outline-secondary" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                                        Previous
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" disabled>
                                        Page {page} of {data.pages}
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" disabled={page >= data.pages} onClick={() => setPage((p) => p + 1)}>
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsActivityLog;
