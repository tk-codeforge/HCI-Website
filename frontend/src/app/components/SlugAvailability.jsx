"use client";
import { useEffect, useState } from "react";
import api from "@/utils/api";

// "/About-Us/" -> "about-us"; blogs also drop a leading "blog/"
export const normalizeSlugInput = (value = "", type = "page") => {
    let s = String(value || "")
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\/(www\.)?hcinterior\.in/, "")
        .split(/[?#]/)[0]
        .replace(/^\/+|\/+$/g, "");
    if (type === "blog") s = s.replace(/^blog\//, "");
    return s;
};

// One-off check used right before saving. Network errors return available:true
// (the backend still refuses a duplicate), so a flaky connection never blocks editors.
export async function checkSlugNow({ type, slug, excludeId, headers }) {
    try {
        const { data } = await api.get("/url-check", {
            headers,
            params: { type, slug: normalizeSlugInput(slug, type), excludeId: excludeId ?? "" },
        });
        return { available: !!data?.available, message: data?.message || "" };
    } catch (error) {
        return { available: true, message: "", failed: true };
    }
}

// Live check while typing (debounced). status: idle | unchanged | checking | available | taken | error
export function useSlugAvailability({ type, slug, originalSlug, excludeId, headers }) {
    const [state, setState] = useState({ status: "idle", message: "" });
    const token = headers?.Authorization || "";

    useEffect(() => {
        const clean = normalizeSlugInput(slug, type);
        if (!clean) return setState({ status: "idle", message: "" });
        if (clean === normalizeSlugInput(originalSlug, type)) {
            return setState({ status: "unchanged", message: "" });
        }
        let cancelled = false;
        setState({ status: "checking", message: "" });
        const timer = setTimeout(async () => {
            try {
                const { data } = await api.get("/url-check", {
                    headers: token ? { Authorization: token } : undefined,
                    params: { type, slug: clean, excludeId: excludeId ?? "" },
                });
                if (cancelled) return;
                setState(
                    data?.available
                        ? { status: "available", message: "This URL is available." }
                        : { status: "taken", message: data?.message || "This URL already exists." }
                );
            } catch (error) {
                if (!cancelled) setState({ status: "error", message: "Could not verify this URL right now." });
            }
        }, 450);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [slug, originalSlug, excludeId, type, token]);

    return state;
}

export function SlugAvailabilityHint({ state }) {
    if (!state || ["idle", "unchanged"].includes(state.status)) return null;
    const map = {
        checking: ["text-muted", "Checking URL..."],
        available: ["text-success", state.message],
        taken: ["text-danger fw-semibold", state.message],
        error: ["text-warning", state.message],
    };
    const [cls, text] = map[state.status] || ["text-muted", ""];
    return (
        <div className={`small mt-1 ${cls}`} role={state.status === "taken" ? "alert" : undefined}>
            {state.status === "taken" ? "⚠ " : state.status === "available" ? "✓ " : ""}
            {text}
        </div>
    );
}

export const slugInputClass = (state) =>
    `form-control ${state?.status === "taken" ? "is-invalid" : state?.status === "available" ? "is-valid" : ""}`;
