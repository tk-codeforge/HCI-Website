"use client";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { toast } from "react-toastify";
import { getCmsAccess } from "@/utils/cmsAccess";
import {
    DEFAULT_CITIES,
    FORM_REGISTRY,
    cleanCities,
    isSafeRedirect,
    normalizeFormSettings,
    resetFormSettingsCache,
} from "@/utils/formSettings";

const FormSettingsPage = () => {
    const router = useRouter();
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { isAdmin } = getCmsAccess(user);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [cities, setCities] = useState(DEFAULT_CITIES);
    const [newCity, setNewCity] = useState("");
    const [redirects, setRedirects] = useState({});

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
            } catch (err) {
                toast.error("Failed to load form settings.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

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

    const setRedirect = (key, value) => setRedirects((prev) => ({ ...prev, [key]: value }));

    const invalidKeys = FORM_REGISTRY.filter(
        (f) => String(redirects[f.key] || "").trim() && !isSafeRedirect(redirects[f.key])
    ).map((f) => f.key);

    const handleSave = async () => {
        if (cleanCities(cities).length === 0) {
            toast.error("Add at least one city.");
            return;
        }
        if (invalidKeys.length > 0) {
            toast.error("Fix the highlighted Redirect URLs. Use a path like /thank-you or a full https:// link.");
            return;
        }

        const cleanRedirects = {};
        FORM_REGISTRY.forEach((f) => {
            const value = String(redirects[f.key] || "").trim();
            if (value) cleanRedirects[f.key] = value;
        });

        setSaving(true);
        try {
            const token = authToken || localStorage.getItem("token");
            await api.patch(
                "/site-settings",
                { form_settings: { cities: cleanCities(cities), redirects: cleanRedirects } },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            resetFormSettingsCache();
            toast.success("Form settings saved.");
        } catch (error) {
            toast.error("Failed to save form settings.");
        } finally {
            setSaving(false);
        }
    };

    if (user && !isAdmin) return null;

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h3 className="mb-1">Form Settings</h3>
                        <p className="text-muted mb-0 small">
                            Serving cities for the Location dropdown and the Redirect URL after submit, for every enquiry and popup form.
                        </p>
                    </div>
                    <button type="button" className="btn btn-dark px-4" onClick={handleSave} disabled={saving || loading}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>

                {loading ? (
                    <div className="text-center py-5">Loading...</div>
                ) : (
                    <>
                        {/* ---------------- Serving cities ---------------- */}
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-dark text-white py-3">
                                <h5 className="mb-0">Location Dropdown - Serving Cities</h5>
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
                                    {cities.length === 0 && (
                                        <li className="list-group-item text-muted">No cities yet. Add at least one.</li>
                                    )}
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

                        {/* ---------------- Redirect URLs ---------------- */}
                        <div className="card shadow-sm border-0">
                            <div className="card-header bg-dark text-white py-3">
                                <h5 className="mb-0">Redirect URL After Submission</h5>
                            </div>
                            <div className="card-body">
                                <p className="small text-muted">
                                    Where the visitor goes after a successful submit. Use a site path such as <code>/thank-you</code> or a full link such as <code>https://example.com/thanks</code>.
                                    Leave a field empty to keep that form{"'"}s current behaviour (shown in the placeholder).
                                </p>

                                <div className="table-responsive">
                                    <table className="table align-middle">
                                        <thead>
                                            <tr>
                                                <th style={{ minWidth: 240 }}>Form</th>
                                                <th style={{ minWidth: 340 }}>Redirect URL</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FORM_REGISTRY.map((form) => {
                                                const invalid = invalidKeys.includes(form.key);
                                                return (
                                                    <tr key={form.key}>
                                                        <td>
                                                            <div className="fw-semibold">{form.label}</div>
                                                            <div className="small text-muted">{form.where}</div>
                                                            {form.note && <div className="small text-muted fst-italic">{form.note}</div>}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                className={`form-control ${invalid ? "is-invalid" : ""}`}
                                                                placeholder={form.fallback ? `Default: ${form.fallback}` : "Default: stays on the page"}
                                                                value={redirects[form.key] || ""}
                                                                onChange={(e) => setRedirect(form.key, e.target.value)}
                                                                maxLength={500}
                                                            />
                                                            {invalid && (
                                                                <div className="invalid-feedback">Use a path starting with / or a full http(s) link.</div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default FormSettingsPage;
