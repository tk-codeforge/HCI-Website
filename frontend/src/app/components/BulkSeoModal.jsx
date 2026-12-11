"use client";
import React, { useEffect, useState } from "react";
const EMPTY = { meta_title: "", meta_description: "", keywords: "", meta_robots: "", og_title: "", og_description: "", og_image: "", include_in_sitemap: "", sitemap_change_frequency: "", sitemap_priority: "" };
export default function BulkSeoModal({ open, selectedCount, busy, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  useEffect(() => { if (open) setForm(EMPTY); }, [open]);
  if (!open) return null;
  const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));
  const submit = (event) => {
    event.preventDefault();
    const payload = {};
    Object.entries(form).forEach(([key, value]) => { if (value !== "") payload[key] = key === "include_in_sitemap" ? value === "true" : value; });
    if (Object.keys(payload).length) onSubmit(payload);
  };
  return <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style={{ background: "rgba(0,0,0,.55)", zIndex: 2050 }} role="dialog" aria-modal="true" aria-labelledby="bulk-seo-title">
    <div className="bg-white rounded shadow-lg w-100" style={{ maxWidth: 760, maxHeight: "90vh", overflowY: "auto" }}>
      <div className="d-flex justify-content-between align-items-center border-bottom p-3"><div><h2 className="h5 mb-1" id="bulk-seo-title">Bulk edit SEO fields</h2><small className="text-muted">Applying to {selectedCount} selected item(s).</small></div><button type="button" className="btn-close" onClick={onClose} disabled={busy} aria-label="Close" /></div>
      <form onSubmit={submit}><div className="p-3"><div className="alert alert-info small">Only fields you fill in will change. Each selected item keeps its own URL slug and canonical URL.</div><div className="row g-3">
        <div className="col-md-6"><label className="form-label">Meta title</label><input className="form-control" maxLength={65} value={form.meta_title} onChange={(e) => set("meta_title", e.target.value)} placeholder="Leave unchanged" /></div>
        <div className="col-md-6"><label className="form-label">OG title</label><input className="form-control" maxLength={65} value={form.og_title} onChange={(e) => set("og_title", e.target.value)} placeholder="Leave unchanged" /></div>
        <div className="col-12"><label className="form-label">Meta description</label><textarea className="form-control" rows={2} maxLength={160} value={form.meta_description} onChange={(e) => set("meta_description", e.target.value)} placeholder="Leave unchanged" /></div>
        <div className="col-12"><label className="form-label">OG description</label><textarea className="form-control" rows={2} maxLength={200} value={form.og_description} onChange={(e) => set("og_description", e.target.value)} placeholder="Leave unchanged" /></div>
        <div className="col-md-6"><label className="form-label">Keywords</label><input className="form-control" value={form.keywords} onChange={(e) => set("keywords", e.target.value)} placeholder="Comma-separated; leave unchanged" /></div>
        <div className="col-md-6"><label className="form-label">Meta robots</label><select className="form-select" value={form.meta_robots} onChange={(e) => set("meta_robots", e.target.value)}><option value="">Leave unchanged</option><option value="index, follow">index, follow</option><option value="noindex, follow">noindex, follow</option><option value="index, nofollow">index, nofollow</option><option value="noindex, nofollow">noindex, nofollow</option></select></div>
        <div className="col-md-6"><label className="form-label">OG image URL</label><input className="form-control" value={form.og_image} onChange={(e) => set("og_image", e.target.value)} placeholder="Leave unchanged" /></div>
        <div className="col-md-6"><label className="form-label">Include in sitemap</label><select className="form-select" value={form.include_in_sitemap} onChange={(e) => set("include_in_sitemap", e.target.value)}><option value="">Leave unchanged</option><option value="true">Yes</option><option value="false">No</option></select></div>
        <div className="col-md-6"><label className="form-label">Sitemap frequency</label><select className="form-select" value={form.sitemap_change_frequency} onChange={(e) => set("sitemap_change_frequency", e.target.value)}><option value="">Leave unchanged</option>{["always","hourly","daily","weekly","monthly","yearly","never"].map((v) => <option key={v} value={v}>{v}</option>)}</select></div>
        <div className="col-md-6"><label className="form-label">Sitemap priority</label><input type="number" min="0" max="1" step="0.1" className="form-control" value={form.sitemap_priority} onChange={(e) => set("sitemap_priority", e.target.value)} placeholder="0.0–1.0; leave unchanged" /></div>
      </div></div><div className="border-top p-3 d-flex justify-content-end gap-2"><button type="button" className="btn btn-outline-secondary" onClick={onClose} disabled={busy}>Cancel</button><button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Updating..." : `Update ${selectedCount} item(s)`}</button></div></form>
    </div>
  </div>;
}
