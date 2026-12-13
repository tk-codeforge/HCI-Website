// "use client";

// import React, { useCallback, useEffect, useState } from "react";
// import api from "@/utils/api";
// import TwoFactorSetupPanel from "./TwoFactorSetupPanel";

// /** Profile > "Two-step verification (Google Authenticator)" card. Works for every CMS role. */
// export default function TwoFactorSettings() {
//     const [status, setStatus] = useState(null); // { enabled, recoveryCodesLeft }
//     const [mode, setMode] = useState("idle"); // idle | setup | disable
//     const [password, setPassword] = useState("");
//     const [code, setCode] = useState("");
//     const [error, setError] = useState("");
//     const [busy, setBusy] = useState(false);

//     const load = useCallback(async () => {
//         try {
//             setStatus((await api.get("/auth/2fa/status")).data);
//         } catch {
//             setStatus({ enabled: false, recoveryCodesLeft: 0, unavailable: true });
//         }
//     }, []);
//     useEffect(() => { load(); }, [load]);

//     const disable = async (e) => {
//         e.preventDefault();
//         setBusy(true);
//         setError("");
//         try {
//             await api.post("/auth/2fa/disable", { password, code: code.trim() });
//             setMode("idle"); setPassword(""); setCode("");
//             await load();
//         } catch (err) {
//             const m = err?.response?.data?.message;
//             setError(Array.isArray(m) ? m.join(" ") : m || "Could not turn it off.");
//         } finally {
//             setBusy(false);
//         }
//     };

//     return (
//         <div className="profile-section" style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,.05)" }}>
//             <h5 style={{ color: "#fd7e14", fontWeight: 600 }}>Two-step verification (Google Authenticator)</h5>

//             {!status && <p style={{ fontSize: 14 }}>Loading...</p>}

//             {status && mode === "idle" && (
//                 <>
//                     <p style={{ fontSize: 14 }}>
//                         Status:{" "}
//                         <strong style={{ color: status.enabled ? "#198754" : "#6c757d" }}>{status.enabled ? "ON" : "OFF"}</strong>
//                         {status.enabled && <span className="text-muted"> &nbsp;({status.recoveryCodesLeft} recovery codes left)</span>}
//                     </p>
//                     <p style={{ fontSize: 13 }} className="text-muted">
//                         Adds a 6-digit code from your phone to every sign-in, so a leaked password alone cannot open the CMS.
//                     </p>
//                     {!status.enabled ? (
//                         <button type="button" className="btn btn-warning btn-sm" onClick={() => setMode("setup")}>Set up Google Authenticator</button>
//                     ) : (
//                         <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setMode("disable")}>Turn off</button>
//                     )}
//                 </>
//             )}

//             {status && mode === "setup" && (
//                 <TwoFactorSetupPanel
//                     startSetup={async () => (await api.post("/auth/2fa/setup")).data}
//                     confirm={async (c) => (await api.post("/auth/2fa/enable", { code: c })).data}
//                     onDone={() => { setMode("idle"); load(); }}
//                     onCancel={() => setMode("idle")}
//                 />
//             )}

//             {status && mode === "disable" && (
//                 <form onSubmit={disable}>
//                     <p style={{ fontSize: 14 }}>Confirm with your password and a current code (or a recovery code).</p>
//                     <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//                     <input type="text" className="form-control mb-2" placeholder="6-digit or recovery code" value={code} onChange={(e) => setCode(e.target.value)} required />
//                     {error && <p style={{ color: "#c0392b", fontSize: 14 }}>{error}</p>}
//                     <div className="d-flex gap-2">
//                         <button type="submit" className="btn btn-danger btn-sm" disabled={busy}>{busy ? "Working..." : "Turn off"}</button>
//                         <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => { setMode("idle"); setError(""); }}>Cancel</button>
//                     </div>
//                 </form>
//             )}
//         </div>
//     );
// }




"use client";

import React, { useCallback, useEffect, useState } from "react";
import api from "@/utils/api";
import TwoFactorSetupPanel from "./TwoFactorSetupPanel";

/** Profile > "Two-step verification (Google Authenticator)" card. Works for every CMS role. */
export default function TwoFactorSettings() {
    const [status, setStatus] = useState(null); // { enabled, recoveryCodesLeft }
    const [mode, setMode] = useState("idle"); // idle | setup | disable
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const load = useCallback(async () => {
        try {
            setStatus((await api.get("/auth/2fa/status")).data);
        } catch {
            setStatus({ enabled: false, recoveryCodesLeft: 0, unavailable: true });
        }
    }, []);
    useEffect(() => { load(); }, [load]);

    const disable = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
            await api.post("/auth/2fa/disable", { password, code: code.trim() });
            setMode("idle"); setPassword(""); setCode("");
            await load();
        } catch (err) {
            const m = err?.response?.data?.message;
            setError(Array.isArray(m) ? m.join(" ") : m || "Could not turn it off.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="profile-section" style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,.05)" }}>
            <h5 style={{ color: "#fd7e14", fontWeight: 600 }}>Two-step verification (Google Authenticator)</h5>

            {!status && <p style={{ fontSize: 14 }}>Loading...</p>}

            {status && mode === "idle" && (
                <>
                    <p style={{ fontSize: 14 }}>
                        Status:{" "}
                        <strong style={{ color: status.enabled ? "#198754" : "#6c757d" }}>{status.enabled ? "ON" : "OFF"}</strong>
                        {status.enabled && <span className="text-muted"> &nbsp;({status.recoveryCodesLeft} recovery codes left)</span>}
                    </p>
                    <p style={{ fontSize: 13 }} className="text-muted">
                        Adds a 6-digit code from your phone to every sign-in, so a leaked password alone cannot open the CMS.
                    </p>
                    {!status.enabled ? (
                        <button type="button" className="btn btn-warning btn-sm" onClick={() => setMode("setup")}>Set up Google Authenticator</button>
                    ) : (
                        <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setMode("disable")}>Turn off</button>
                    )}
                </>
            )}

            {status && mode === "setup" && (
                <TwoFactorSetupPanel
                    startSetup={async () => (await api.post("/auth/2fa/setup")).data}
                    confirm={async (c) => (await api.post("/auth/2fa/enable", { code: c })).data}
                    onDone={() => { setMode("idle"); load(); }}
                    onCancel={() => setMode("idle")}
                />
            )}

            {status && mode === "disable" && (
                <form onSubmit={disable}>
                    <p style={{ fontSize: 14 }}>Confirm with your password and a current code (or a recovery code).</p>
                    <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <input type="text" className="form-control mb-2" placeholder="6-digit or recovery code" value={code} onChange={(e) => setCode(e.target.value)} required />
                    {error && <p style={{ color: "#c0392b", fontSize: 14 }}>{error}</p>}
                    <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-danger btn-sm" disabled={busy}>{busy ? "Working..." : "Turn off"}</button>
                        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => { setMode("idle"); setError(""); }}>Cancel</button>
                    </div>
                </form>
            )}
        </div>
    );
}
