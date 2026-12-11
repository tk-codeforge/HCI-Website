"use client";
import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Shared list toolbar for CMS screens. It filters the currently rendered list
 * without changing the data model or requiring backend API changes.
 */
export default function CmsListTools() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [visible, setVisible] = useState(false);

  const isCms = pathname?.startsWith("/cms/");
  useEffect(() => {
    if (!isCms) return;
    const root = document.querySelector(".admin-main-content");
    if (!root) return;
    const candidates = [
      ...root.querySelectorAll("tbody tr, [data-cms-list-item], .media-card, .media-item, .list-group-item, .card.h-100")
    ].filter((el) => !el.closest("form") && !el.closest(".modal"));
    setVisible(candidates.length > 0);
  }, [pathname]);

  useEffect(() => {
    if (!isCms || !visible) return;
    const root = document.querySelector(".admin-main-content");
    if (!root) return;
    const selectors = "tbody tr, [data-cms-list-item], .media-card, .media-item, .list-group-item, .card.h-100";
    const apply = () => {
      const rows = [...root.querySelectorAll(selectors)].filter((el) => !el.closest("form") && !el.closest(".modal"));
      rows.forEach((row) => {
        const text = (row.innerText || row.textContent || "").toLowerCase();
        const attrs = [...row.attributes].map((a) => a.value).join(" ").toLowerCase();
        const haystack = `${text} ${attrs}`;
        const rowDate = row.getAttribute("data-date") || "";
        const date = rowDate ? new Date(rowDate) : (() => {
          const match = text.match(/\b\d{4}-\d{2}-\d{2}\b/);
          return match ? new Date(match[0]) : null;
        })();
        const dateOk = (!from || (date && !Number.isNaN(date.getTime()) && date >= new Date(`${from}T00:00:00`))) &&
          (!to || (date && !Number.isNaN(date.getTime()) && date <= new Date(`${to}T23:59:59`)));
        const ok = (!query || haystack.includes(query.toLowerCase())) &&
          (!type || haystack.includes(type.toLowerCase())) &&
          (!status || haystack.includes(status.toLowerCase())) &&
          (!author || haystack.includes(author.toLowerCase())) &&
          (!category || haystack.includes(category.toLowerCase())) && dateOk;
        row.style.display = ok ? "" : "none";
      });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [isCms, visible, query, type, status, from, to, author, category, pathname]);

  if (!isCms || !visible) return null;
  const clear = () => { setQuery(""); setType(""); setStatus(""); setFrom(""); setTo(""); setAuthor(""); setCategory(""); };
  return (
    <section className="cms-list-tools card border-0 shadow-sm mb-3" aria-label="Search and filter this CMS list">
      <div className="card-body py-3">
        <div className="row g-2 align-items-end">
          <div className="col-12 col-lg-4">
            <label className="form-label small fw-semibold">Search this list</label>
            <input className="form-control" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, URL, keyword, image or file name…" />
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">Type</label>
            <input className="form-control" value={type} onChange={(e) => setType(e.target.value)} placeholder="Any type" />
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">Status</label>
            <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option><option value="published">Published</option>
              <option value="draft">Draft</option><option value="trash">Trash</option>
            </select>
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">Author</label>
            <input className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Any author" />
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">Category</label>
            <input className="form-control" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Any category" />
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">From</label>
            <input type="date" className="form-control" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="col-6 col-lg-2">
            <label className="form-label small fw-semibold">To</label>
            <input type="date" className="form-control" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="col-12 col-lg-auto ms-lg-auto">
            <button type="button" className="btn btn-outline-secondary" onClick={clear}>Clear filters</button>
          </div>
        </div>
        <small className="text-muted d-block mt-2">Filters apply to the records currently loaded on this screen.</small>
      </div>
    </section>
  );
}
