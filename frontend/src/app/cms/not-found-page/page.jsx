"use client";

import AuthMainLayout from "@/app/layouts/auth/AuthMainLayout";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import api from "@/utils/api";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    DEFAULT_NOT_FOUND_HTML,
    NOT_FOUND_CONTENT_TYPE,
    NOT_FOUND_ROUTE,
    NOT_FOUND_SEO_DEFAULTS,
} from "@/utils/notFoundPage";

const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

const CmsNotFoundPage = () => {
    const [loading, setLoading] = useState(true);
    const [loadFailed, setLoadFailed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [recordId, setRecordId] = useState(null); // null = nothing saved yet
    const [pageData, setPageData] = useState("");

    const fetchContent = useCallback(async () => {
        setLoading(true);
        setLoadFailed(false);
        try {
            const { data } = await api.get(`/cms-content/${NOT_FOUND_CONTENT_TYPE}`);
            const record = Array.isArray(data) ? data[0] : data;
            const html = record?.json_content?.html;
            setRecordId(record?.id ?? null);
            setPageData(typeof html === "string" && html ? html : DEFAULT_NOT_FOUND_HTML);
        } catch (err) {
            // Do not open the editor: saving the default over unloaded content would lose it.
            setLoadFailed(true);
            toast.error(err.response?.data?.message || "Failed to load the 404 page. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchContent();
    }, [fetchContent]);

    const handleSave = async () => {
        setSaving(true);
        try {
            if (recordId) {
                await api.patch(`/cms-content/${recordId}`, { json_content: { html: pageData } });
            } else {
                const { data } = await api.post(`/cms-content/${NOT_FOUND_CONTENT_TYPE}`, { html: pageData });
                setRecordId(data?.id ?? null);
            }
            toast.success("404 page saved.");
        } catch (error) {
            const msg = error.response?.data?.message;
            toast.error(Array.isArray(msg) ? msg.join(", ") : msg || "Error saving the 404 page.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-2 text-center">CMS - 404 Page</h1>
                <p className="text-center text-muted">
                    The &quot;Page not found&quot; screen visitors see on a broken or old link. It is always set to noindex.
                </p>
                <div className="d-flex justify-content-end gap-2 mb-3">
                    <a className="btn btn-outline-secondary" href={NOT_FOUND_ROUTE} target="_blank" rel="noopener noreferrer">
                        View Page
                    </a>
                    <ManageSeoButton route={NOT_FOUND_ROUTE} defaults={NOT_FOUND_SEO_DEFAULTS} />
                </div>

                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : loadFailed ? (
                    <div className="text-center">
                        <button type="button" className="btn btn-primary" onClick={fetchContent}>
                            Try Again
                        </button>
                    </div>
                ) : (
                    <>
                        <GrapesEditorComponent pageData={pageData} setPageData={setPageData} />
                        <div className="m-auto mt-2 col-12 d-flex justify-content-center">
                            <button type="button" className="px-5 read_morebtn" onClick={handleSave} disabled={saving}>
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </AuthMainLayout>
    );
};

export default CmsNotFoundPage;
