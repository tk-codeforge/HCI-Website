"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import api from "@/utils/api";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 1024 * 1024;

const BANNERS = [
    { key: "bannerDesktop", label: "Desktop Banner (optional)", size: "1920 × 1080 px (16:9)", fallback: "Leave empty to keep showing the featured image on desktop and tablet." },
    { key: "bannerMobile", label: "Mobile Banner (optional)", size: "750 × 1000 px (3:4)", fallback: "Leave empty to use the desktop banner (or featured image) on phones." },
];

// Separate desktop / mobile banners of a blog. They are stored with the blog settings;
// the featured image has its own field and is not touched here.
export default function BlogBannerFields({ value, onChange, authToken }) {
    const [uploading, setUploading] = useState("");

    // functional update: an upload that finishes late must not undo other edits
    const set = (patch) => onChange((prev) => ({ ...prev, ...patch }));

    const upload = (key, label) => async (e) => {
        const input = e.target;
        const file = input.files?.[0];
        input.value = "";
        if (!file) return;
        if (!TYPES.includes(file.type)) return toast.error("Use a .jpg, .png, .webp or .avif image.");
        if (file.size > MAX_BYTES) return toast.error(`${label} must be 1 MB or smaller.`);

        const body = new FormData();
        body.append("banner_image", file);
        setUploading(key);
        try {
            const token = authToken || localStorage.getItem("token");
            const { data } = await api.post("/cms-pages/upload-banner-image", body, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!data?.url) throw new Error("No image URL returned");
            set({ [key]: data.url });
            toast.success("Banner uploaded.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to upload banner.");
        } finally {
            setUploading("");
        }
    };

    return (
        <>
            {BANNERS.map(({ key, label, size, fallback }) => (
                <div className="mb-3 col-md-12" key={key}>
                    <label className="form-label">{label}</label>
                    <input type="file" className="form-control" accept={TYPES.join(",")} data-no-size-hint="1" disabled={!!uploading} onChange={upload(key, label)} />
                    <small className="text-muted d-block mt-1">
                        {uploading === key ? "Uploading..." : `Recommended ${size}, max 1 MB. ${fallback}`}
                    </small>
                    {value[key] ? (
                        <div className="mt-2 d-flex align-items-end gap-3">
                            <img src={value[key]} alt={value.bannerAlt || label} height="90" style={{ maxWidth: "180px", objectFit: "cover" }} />
                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => set({ [key]: "" })}>Remove</button>
                        </div>
                    ) : null}
                </div>
            ))}
            <div className="mb-3 col-md-12">
                <label className="form-label">Banner Alt Text</label>
                <input type="text" className="form-control" maxLength={125} placeholder="Describe the banner image" value={value.bannerAlt || ""} onChange={(e) => set({ bannerAlt: e.target.value })} />
            </div>
        </>
    );
}