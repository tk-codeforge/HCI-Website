"use client";
// CMS > Pinterest (Task 22): connect HCI's Pinterest account, manage the connection, switch the public
// "Save" button on website images on/off, and review Pins created from the CMS.
// Put at: src/app/cms/pinterest/page.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";

const unwrap = (response) => response?.data?.data ?? response?.data ?? {};
const fmt = (value) => (value ? new Date(value).toLocaleString() : "-");

const CmsPinterest = () => {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { isAdmin } = getCmsAccess(user);

    const [status, setStatus] = useState(null);
    const [pins, setPins] = useState([]);
    const [boards, setBoards] = useState([]);
    const [saveEnabled, setSaveEnabled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState("");

    const headers = useCallback(
        () => ({ Authorization: `Bearer ${authToken || (typeof window !== "undefined" ? localStorage.getItem("token") : "")}` }),
        [authToken]
    );

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [st, hist, site] = await Promise.all([
                api.get("/pinterest/status", { headers: headers() }),
                api.get("/pinterest/pins", { headers: headers() }),
                api.get("/site-settings"),
            ]);
            const connection = unwrap(st);
            setStatus(connection);
            setPins(unwrap(hist).items || []);
            setSaveEnabled(!!unwrap(site).pinterest_save_enabled);
            if (connection.connected && !connection.reconnectRequired) {
                try {
                    setBoards(unwrap(await api.get("/pinterest/boards", { headers: headers() })).items || []);
                } catch (error) {
                    setBoards([]);
                    toast.error(error.response?.data?.message || "Connected, but boards could not be loaded.");
                }
            } else {
                setBoards([]);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not load Pinterest settings.");
        } finally {
            setLoading(false);
        }
    }, [headers]);

    useEffect(() => {
        load();
    }, [load]);

    // result of the OAuth round trip (?pinterest=connected|denied|error)
    useEffect(() => {
        if (typeof window === "undefined") return;
        const params = new URLSearchParams(window.location.search);
        const result = params.get("pinterest");
        if (!result) return;
        if (result === "connected") toast.success("Pinterest account connected.");
        else if (result === "denied") toast.warn("Pinterest access was not granted.");
        else toast.error("Pinterest connection failed. Check the backend Pinterest settings and try again.");
        params.delete("pinterest");
        const qs = params.toString();
        window.history.replaceState({}, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
    }, []);

    const connect = async () => {
        setBusy("connect");
        try {
            const res = await api.get("/pinterest/connect", { headers: headers(), params: { returnTo: "/cms/pinterest" } });
            const url = unwrap(res).authorizationUrl;
            if (!url) throw new Error("Pinterest did not return an authorization URL.");
            window.location.assign(url);
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Unable to start Pinterest authorization.");
            setBusy("");
        }
    };

    const disconnect = async () => {
        if (!window.confirm("Disconnect the HCI Pinterest account? Editors will not be able to pin until an Admin reconnects it. Existing Pins on Pinterest are not affected.")) return;
        setBusy("disconnect");
        try {
            await api.post("/pinterest/disconnect", {}, { headers: headers() });
            toast.success("Pinterest account disconnected.");
            await load();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not disconnect.");
        } finally {
            setBusy("");
        }
    };

    const toggleSave = async (value) => {
        setBusy("save");
        try {
            await api.patch("/site-settings", { pinterest_save_enabled: value }, { headers: headers() });
            setSaveEnabled(value);
            toast.success(value ? "Save button turned on for website images." : "Save button turned off.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not update the setting.");
        } finally {
            setBusy("");
        }
    };

    return (
        <AuthMainLayout>
            <div className="container-fluid my-5 px-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="mb-4">
                            <h1 className="h3 mb-1 text-gray-800">Pinterest</h1>
                            <p className="text-muted small mb-0">
                                Connect HCI&apos;s Pinterest account once, then pin gallery and blog images from their CMS pages (Pin to Pinterest button).
                            </p>
                        </div>

                        {loading ? (
                            <p className="text-muted">Loading…</p>
                        ) : (
                            <>
                                {/* 1. connection */}
                                <div className="border rounded p-3 mb-4">
                                    <h2 className="h6 fw-bold mb-3">1. Account connection</h2>
                                    {status?.connected ? (
                                        <>
                                            <p className="mb-1">
                                                <span className={`badge ${status.reconnectRequired ? "bg-warning text-dark" : "bg-success"} me-2`}>
                                                    {status.reconnectRequired ? "Reconnect required" : "Connected"}
                                                </span>
                                                {status.accountName ? <strong>{status.accountName}</strong> : null}
                                            </p>
                                            <p className="small text-muted mb-2">
                                                Connected {fmt(status.connectedAt)}{status.connectedBy ? ` by ${status.connectedBy}` : ""}.
                                                {" "}Boards available: {boards.length}
                                            </p>
                                            {boards.length > 0 && (
                                                <p className="small mb-3">{boards.map((b) => b.name).join(" · ")}</p>
                                            )}
                                        </>
                                    ) : (
                                        <p className="mb-3 text-muted">No Pinterest account is connected yet.</p>
                                    )}
                                    {isAdmin ? (
                                        <div className="d-flex gap-2">
                                            <button type="button" className="btn btn-danger" onClick={connect} disabled={!!busy}>
                                                {busy === "connect" ? "Redirecting…" : status?.connected ? "Reconnect account" : "Connect Pinterest account"}
                                            </button>
                                            {status?.connected && (
                                                <button type="button" className="btn btn-outline-secondary" onClick={disconnect} disabled={!!busy}>
                                                    Disconnect
                                                </button>
                                            )}
                                            <button type="button" className="btn btn-light" onClick={load} disabled={!!busy}>Refresh</button>
                                        </div>
                                    ) : (
                                        <div className="alert alert-info mb-0 py-2">Only an Admin can connect or disconnect the Pinterest account.</div>
                                    )}
                                </div>

                                {/* 2. public Save button */}
                                <div className="border rounded p-3 mb-4">
                                    <h2 className="h6 fw-bold mb-2">2. Visitor &quot;Save&quot; button (optional)</h2>
                                    <p className="small text-muted">
                                        Shows a Pinterest &quot;Save&quot; button when a visitor hovers over a gallery or blog image, so they can pin it to their own board.
                                        It does not need the account connection above.
                                    </p>
                                    <div className="form-check form-switch">
                                        <input
                                            id="pinSaveToggle"
                                            className="form-check-input"
                                            type="checkbox"
                                            checked={saveEnabled}
                                            disabled={!isAdmin || busy === "save"}
                                            onChange={(e) => toggleSave(e.target.checked)}
                                        />
                                        <label className="form-check-label" htmlFor="pinSaveToggle">
                                            {saveEnabled ? "On" : "Off"} {!isAdmin && "(Admin only)"}
                                        </label>
                                    </div>
                                </div>

                                {/* 3. history */}
                                <div className="border rounded p-3">
                                    <h2 className="h6 fw-bold mb-3">3. Recent Pins from the CMS</h2>
                                    {pins.length === 0 ? (
                                        <p className="text-muted mb-0">No Pins created yet.</p>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-sm align-middle">
                                                <thead>
                                                    <tr>
                                                        <th>Image</th><th>Title</th><th>Board</th><th>Page link</th><th>By</th><th>When</th><th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {pins.map((pin) => (
                                                        <tr key={pin.id}>
                                                            <td><img src={pin.image_url} alt="" height="48" style={{ objectFit: "cover" }} loading="lazy" /></td>
                                                            <td>{pin.title}</td>
                                                            <td>{pin.board_name || pin.board_id}</td>
                                                            <td><a href={pin.link} target="_blank" rel="noopener noreferrer">Open</a></td>
                                                            <td>{pin.pinned_by || "-"}</td>
                                                            <td className="small">{fmt(pin.created_at)}</td>
                                                            <td>
                                                                {pin.pin_url && (
                                                                    <a className="btn btn-sm btn-outline-danger" href={pin.pin_url} target="_blank" rel="noopener noreferrer">View Pin</a>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </AuthMainLayout>
    );
};

export default CmsPinterest;
