"use client";
import React, { useEffect, useState } from "react";
export default function BulkMediaDetailsModal({ open, selectedCount, busy, onClose, onSubmit }) {
  const EMPTY = { alt_text: "", title: "", description: "" };
  const [form, setForm] = useState(EMPTY);
  useEffect(() => { if (open) setForm(EMPTY); }, [open]);
  if (!open) return null;
  const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));
  const submit = (event) => { event.preventDefault(); const details = Object.fromEntries(Object.entries(form).filter(([, value]) => value.trim() !== "")); if (Object.keys(details).length) onSubmit(details); };
  return <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style={{ background: "rgba(0,0,0,.55)", zIndex: 2050 }} role="dialog" aria-modal="true" aria-labelledby="bulk-media-title">
    <div className="bg-white rounded shadow-lg w-100" style={{ maxWidth: 620 }}><div className="border-bottom p-3 d-flex justify-content-between align-items-center"><div><h2 className="h5 mb-1" id="bulk-media-title">Bulk edit image SEO details</h2><small className="text-muted">Applying to {selectedCount} selected image(s).</small></div><button type="button" className="btn-close" onClick={onClose} disabled={busy} aria-label="Close" /></div>
      <form onSubmit={submit}><div className="p-3"><div className="alert alert-info small">Only filled fields change. Image files, folders and existing URLs are preserved.</div><div className="mb-3"><label className="form-label">Alt text</label><input className="form-control" maxLength={255} value={form.alt_text} onChange={(e) => set("alt_text", e.target.value)} placeholder="Leave unchanged" /></div><div className="mb-3"><label className="form-label">Image title</label><input className="form-control" maxLength={255} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Leave unchanged" /></div><div><label className="form-label">Image description</label><textarea className="form-control" rows={3} maxLength={1000} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Leave unchanged" /></div></div>
      <div className="border-top p-3 d-flex justify-content-end gap-2"><button type="button" className="btn btn-outline-secondary" onClick={onClose} disabled={busy}>Cancel</button><button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Updating..." : `Update ${selectedCount} image(s)`}</button></div></form>
    </div>
  </div>;
}
