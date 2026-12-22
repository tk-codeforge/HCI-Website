"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { toast } from "react-toastify";
import api from "@/utils/api";
import { hasContent, RichHtml } from "./richHtml";

const GrapesEditorComponent = dynamic(() => import("./GrapesEditorComponent"), { ssr: false });

/** Public parent gallery page: content below the banner. Renders nothing until something is saved. */
export function GalleryPageContent({ pageKey }) {
  const [html, setHtml] = useState("");
  useEffect(() => {
    api
      .get(`/cms-gallery-design/manage-banner?key=${pageKey}`)
      .then((res) => setHtml(res.data?.page_content || ""))
      .catch((err) => console.error("Gallery content fetch failed:", err));
  }, [pageKey]);
  return hasContent(html) ? <RichHtml html={html} className="container my-4" /> : null;
}

function EditorBox({ title, hint, initial, onSave }) {
  const [html, setHtml] = useState(initial);
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try {
      await onSave(hasContent(html) ? html : "");
      toast.success("Content saved.");
    } catch (error) {
      toast.error(error.response?.data?.message ?? "Error saving. Please try again.");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="border rounded p-3 mb-3">
      <h2 className="fs-6 mb-1">{title}</h2>
      <p className="form-text mt-0">{hint}</p>
      <GrapesEditorComponent pageData={initial} setPageData={setHtml} />
      <div className="d-flex justify-content-end mt-3">
        <button type="button" className="btn btn-sm btn-outline-success" onClick={save} disabled={saving}>
          {saving ? "Saving..." : "Save Content"}
        </button>
      </div>
    </div>
  );
}

/** CMS parent page editor */
export function GalleryPageEditor({ pageKey, authToken }) {
  const [initial, setInitial] = useState(null);
  const url = `/cms-gallery-design/manage-banner?key=${pageKey}`;
  useEffect(() => {
    setInitial(null);
    api
      .get(url)
      .then((res) => setInitial(res.data?.page_content || ""))
      .catch(() => toast.error("Could not load the page content. Refresh before editing."));
  }, [url]);
  if (initial === null) return null;
  return (
    <EditorBox
      key={pageKey}
      title="Page Content"
      hint="Shown on the public gallery page, below the banner."
      initial={initial}
      onSave={async (html) => {
        await api.patch(url, { page_content: html }, { headers: { Authorization: `Bearer ${authToken}` } });
        setInitial(html);
      }}
    />
  );
}

/** CMS "Manage Child" editor */
export function ChildContentEditor({ recordId, initial, endpoint, authToken, onSaved }) {
  return (
    <EditorBox
      key={recordId}
      title="Child Page Content"
      hint="Leave empty to show the card title and description on the child page."
      initial={initial || ""}
      onSave={async (html) => {
        const fd = new FormData();
        fd.append("child_html", html);
        await api.patch(`${endpoint}/${recordId}`, fd, {
          headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${authToken}` },
        });
        onSaved();
      }}
    />
  );
}
