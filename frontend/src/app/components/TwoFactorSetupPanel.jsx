"use client";

import React, { useEffect, useState } from "react";

/**
 * Google Authenticator enrolment, shared by the login page (when 2FA is mandatory)
 * and the Profile > Security card.
 *
 * props:
 *   startSetup() -> Promise<{ secret, otpauthUrl, qrDataUrl }>
 *   confirm(code) -> Promise<{ recoveryCodes: string[], ...extra }>
 *   onDone(result)      called after the user has saved their recovery codes
 *   onCancel()          optional
 */
export default function TwoFactorSetupPanel({ startSetup, confirm, onDone, onCancel }) {
    const [setup, setSetup] = useState(null);
    const [code, setCode] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        let alive = true;
        startSetup()
            .then((d) => alive && setSetup(d))
            .catch((e) => alive && setError(e?.response?.data?.message || "Could not start setup. Please try again."));
        return () => { alive = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
            setResult(await confirm(code.replace(/\s+/g, "")));
        } catch (err) {
            const m = err?.response?.data?.message;
            setError(Array.isArray(m) ? m.join(" ") : m || "That code is not correct.");
        } finally {
            setBusy(false);
        }
    };

    if (result) {
        const text = (result.recoveryCodes || []).join("\n");
        return (
            <div>
                <div className="alert alert-success py-2" style={{ fontSize: 14 }}>
                    Two-step verification is on.
                </div>
                <p style={{ fontSize: 14 }}>
                    <strong>Save these recovery codes now.</strong> Each works once if you lose your phone. They are
                    shown only this one time.
                </p>
                <pre style={{ background: "#f6f6f6", padding: 12, borderRadius: 8, fontSize: 15, letterSpacing: 1 }}>{text}</pre>
                <div className="d-flex gap-2 mb-3">
                    <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => navigator.clipboard?.writeText(text)}>
                        Copy
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => {
                            const a = document.createElement("a");
                            a.href = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain" }));
                            a.download = "cms-recovery-codes.txt";
                            a.click();
                        }}
                    >
                        Download
                    </button>
                </div>
                <label style={{ fontSize: 14 }} className="d-flex align-items-center gap-2 mb-3">
                    <input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} /> I have saved my recovery codes
                </label>
                <button type="button" className="btn btn-warning" disabled={!saved} onClick={() => onDone?.(result)}>
                    Continue
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit}>
            <ol style={{ fontSize: 14, paddingLeft: 18 }}>
                <li>Install <strong>Google Authenticator</strong> on your phone.</li>
                <li>Tap <strong>+</strong> &rarr; <strong>Scan a QR code</strong> and scan the code below.</li>
                <li>Type the 6-digit code the app shows.</li>
            </ol>

            {!setup && !error && <p style={{ fontSize: 14 }}>Preparing...</p>}

            {setup && (
                <div className="mb-3 text-center">
                    {setup.qrDataUrl ? (
                        <img src={setup.qrDataUrl} alt="Scan with Google Authenticator" width={200} height={200} />
                    ) : (
                        <p style={{ fontSize: 13 }} className="text-muted">
                            (QR image unavailable on this server - use the key below: Authenticator &rarr; + &rarr; Enter a setup key)
                        </p>
                    )}
                    <div style={{ fontSize: 13, marginTop: 8 }}>
                        Can&apos;t scan? Enter this key manually:
                        <div style={{ fontFamily: "monospace", fontSize: 15, letterSpacing: 2, wordBreak: "break-all", userSelect: "all" }}>
                            {setup.secret}
                        </div>
                    </div>
                </div>
            )}

            <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={7}
                className="form-control mb-3"
                placeholder="6-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={!setup}
                required
            />
            {error && <p className="login-error" style={{ color: "#c0392b", fontSize: 14 }}>{error}</p>}
            <div className="d-flex gap-2">
                <button type="submit" className="btn btn-warning" disabled={busy || !setup}>
                    {busy ? "Checking..." : "Turn on"}
                </button>
                {onCancel && (
                    <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}
