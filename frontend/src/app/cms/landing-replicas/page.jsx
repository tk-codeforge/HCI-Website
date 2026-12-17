// // // // // "use client";

// // // // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // // import api from "@/utils/api";
// // // // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // // const CARDS = [
// // // // //   { key: "apartment", label: "Apartments card" },
// // // // //   { key: "villa", label: "Villa card" },
// // // // //   { key: "flat", label: "Flat card" },
// // // // // ];

// // // // // const errText = (error, fallback) => {
// // // // //   const msg = error?.response?.data?.message;
// // // // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // // // };

// // // // // const CSS = `
// // // // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // // // .lr-row b{display:block}
// // // // // .lr-row small{color:#667085}
// // // // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // // // `;

// // // // // export default function LandingReplicasCmsPage() {
// // // // //   const [replicas, setReplicas] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // // // //   const [busy, setBusy] = useState(false);
// // // // //   const [status, setStatus] = useState(null);

// // // // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // // // //   const load = useCallback(async () => {
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const res = await api.get("/landing-replica");
// // // // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // // // //     } catch (error) {
// // // // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     load();
// // // // //   }, [load]);

// // // // //   const openEditor = (replica) => {
// // // // //     setStatus(null);
// // // // //     setEditing({
// // // // //       ...replica,
// // // // //       meta_title: replica.meta_title || "",
// // // // //       meta_description: replica.meta_description || "",
// // // // //       head_code: replica.head_code || "",
// // // // //       body_code: replica.body_code || "",
// // // // //       whatsapp: replica.whatsapp || replica.phone || "",
// // // // //       noindex: !!replica.noindex,
// // // // //       is_active: !!replica.is_active,
// // // // //       content: replica.content || {},
// // // // //     });
// // // // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // // // //   };

// // // // //   const create = async (source_page) => {
// // // // //     setBusy(true);
// // // // //     setStatus(null);
// // // // //     try {
// // // // //       const res = await api.post("/landing-replica", { source_page });
// // // // //       await load();
// // // // //       openEditor(res.data);
// // // // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // // // //     } catch (error) {
// // // // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // // // //     } finally {
// // // // //       setBusy(false);
// // // // //     }
// // // // //   };

// // // // //   const remove = async (replica) => {
// // // // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // // // //     try {
// // // // //       await api.delete(`/landing-replica/${replica.id}`);
// // // // //       if (editing?.id === replica.id) setEditing(null);
// // // // //       await load();
// // // // //     } catch (error) {
// // // // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // // // //     }
// // // // //   };

// // // // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // // // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // // // //   const uploadImage = async (key, file) => {
// // // // //     if (!file) return;
// // // // //     const data = new FormData();
// // // // //     data.append("image", file);
// // // // //     try {
// // // // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // // // //       setContent(`${key}_image`, res.data.url);
// // // // //     } catch (error) {
// // // // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // // // //     }
// // // // //   };

// // // // //   const save = async () => {
// // // // //     setBusy(true);
// // // // //     setStatus(null);
// // // // //     try {
// // // // //       const body = {
// // // // //         name: editing.name,
// // // // //         slug: editing.slug,
// // // // //         phone: editing.phone,
// // // // //         whatsapp: editing.whatsapp,
// // // // //         meta_title: editing.meta_title,
// // // // //         meta_description: editing.meta_description,
// // // // //         noindex: editing.noindex,
// // // // //         is_active: editing.is_active,
// // // // //         head_code: editing.head_code,
// // // // //         body_code: editing.body_code,
// // // // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // // // //       };
// // // // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // // // //       await load();
// // // // //       openEditor(res.data);
// // // // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // // // //     } catch (error) {
// // // // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // // // //     } finally {
// // // // //       setBusy(false);
// // // // //     }
// // // // //   };

// // // // //   const bySource = useMemo(() => {
// // // // //     const map = {};
// // // // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // // // //     return map;
// // // // //   }, [replicas]);

// // // // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // // // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // // // //   return (
// // // // //     <AuthMainLayout>
// // // // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // // // //       <div className="lr-shell">
// // // // //         <h1>Landing Page Replicas</h1>
// // // // //         <p className="lr-sub">
// // // // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // // // //           The original pages are never changed by anything on this screen.
// // // // //         </p>

// // // // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // // // //         <div className="lr-grid">
// // // // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // // // //             <div className="lr-card" key={key}>
// // // // //               <h3>{info.label}</h3>
// // // // //               <p>
// // // // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // // // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // // // //               </p>
// // // // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>

// // // // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // // // //           <div className="lr-row" key={r.id}>
// // // // //             <div>
// // // // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // // // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // // // //             </div>
// // // // //             <div className="lr-actions">
// // // // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // // // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // // // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}

// // // // //         {editing && (
// // // // //           <div className="lr-editor" id="lr-editor">
// // // // //             <h2>Edit replica: {editing.name}</h2>

// // // // //             <div className="lr-f">
// // // // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // // // //               <div>
// // // // //                 <label>Slug (public URL)</label>
// // // // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // // // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // // // //               </div>
// // // // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // // // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // // // //             </div>
// // // // //             <div className="lr-hint">Public URL</div>
// // // // //             <div className="lr-url">{slugPreview}</div>
// // // // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // // // //             <h4>Page content</h4>
// // // // //             {!isEstimator ? (
// // // // //               <>
// // // // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // // // //                   (it saves to this replica only, never to the original).
// // // // //                 </p>
// // // // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // // // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // // // //                   Open content editor
// // // // //                 </a>
// // // // //               </>
// // // // //             ) : (
// // // // //               <>
// // // // //                 <div className="lr-f">
// // // // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // // // //                   <div>
// // // // //                     <label>Heading tag</label>
// // // // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // // // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // // //                     </select>
// // // // //                   </div>
// // // // //                 </div>
// // // // //                 {CARDS.map((card) => (
// // // // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // // // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // // // //                     <div className="lr-f">
// // // // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // // // //                       <div>
// // // // //                         <label>Heading tag</label>
// // // // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // // // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // // //                         </select>
// // // // //                       </div>
// // // // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // // // //                     </div>
// // // // //                     <div className="lr-img">
// // // // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // // // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 ))}
// // // // //                 <div style={{ marginTop: 14 }}>
// // // // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // // // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // // // //                 </div>
// // // // //               </>
// // // // //             )}

// // // // //             <h4>SEO</h4>
// // // // //             <div className="lr-f">
// // // // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // // // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // // // //             </div>
// // // // //             <label style={{ display: "block", marginTop: 10 }}>
// // // // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // // // //               (recommended if the content is still the same as the original)
// // // // //             </label>

// // // // //             <h4>Header / body codes (this replica only)</h4>
// // // // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // // // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // // // //             </p>
// // // // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // // // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // // // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // // // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // // // //             <label style={{ display: "block", marginTop: 14 }}>
// // // // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // // // //             </label>

// // // // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // // // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // // // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // // // //             </div>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </AuthMainLayout>
// // // // //   );
// // // // // }




// // // // "use client";

// // // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const CARDS = [
// // // //   { key: "apartment", label: "Apartments card" },
// // // //   { key: "villa", label: "Villa card" },
// // // //   { key: "flat", label: "Flat card" },
// // // // ];

// // // // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // // // const errText = (error, fallback) => {
// // // //   const msg = error?.response?.data?.message;
// // // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // // };

// // // // const CSS = `
// // // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // // .lr-row b{display:block}
// // // // .lr-row small{color:#667085}
// // // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // // `;

// // // // export default function LandingReplicasCmsPage() {
// // // //   const [replicas, setReplicas] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // // //   const [busy, setBusy] = useState(false);
// // // //   const [status, setStatus] = useState(null);

// // // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // // //   const load = useCallback(async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await api.get("/landing-replica");
// // // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     load();
// // // //   }, [load]);

// // // //   const openEditor = (replica) => {
// // // //     setStatus(null);
// // // //     setEditing({
// // // //       ...replica,
// // // //       meta_title: replica.meta_title || "",
// // // //       meta_description: replica.meta_description || "",
// // // //       head_code: replica.head_code || "",
// // // //       body_code: replica.body_code || "",
// // // //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// // // //       google_analytics_code: replica.google_analytics_code || "",
// // // //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// // // //       meta_pixel_code: replica.meta_pixel_code || "",
// // // //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// // // //       conversion_api_code: replica.conversion_api_code || "",
// // // //       whatsapp: replica.whatsapp || replica.phone || "",
// // // //       noindex: asBoolean(replica.noindex),
// // // //       is_active: asBoolean(replica.is_active),
// // // //       content: replica.content || {},
// // // //     });
// // // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // // //   };

// // // //   const create = async (source_page) => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const res = await api.post("/landing-replica", { source_page });
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const remove = async (replica) => {
// // // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // // //     try {
// // // //       await api.delete(`/landing-replica/${replica.id}`);
// // // //       if (editing?.id === replica.id) setEditing(null);
// // // //       await load();
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // // //     }
// // // //   };

// // // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // // //   const uploadImage = async (key, file) => {
// // // //     if (!file) return;
// // // //     const data = new FormData();
// // // //     data.append("image", file);
// // // //     try {
// // // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // // //       setContent(`${key}_image`, res.data.url);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // // //     }
// // // //   };

// // // //   const save = async () => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const body = {
// // // //         name: editing.name,
// // // //         slug: editing.slug,
// // // //         phone: editing.phone,
// // // //         whatsapp: editing.whatsapp,
// // // //         meta_title: editing.meta_title,
// // // //         meta_description: editing.meta_description,
// // // //         noindex: editing.noindex,
// // // //         is_active: editing.is_active,
// // // //         head_code: editing.head_code,
// // // //         body_code: editing.body_code,
// // // //         google_analytics_enabled: editing.google_analytics_enabled,
// // // //         google_analytics_code: editing.google_analytics_code,
// // // //         meta_pixel_enabled: editing.meta_pixel_enabled,
// // // //         meta_pixel_code: editing.meta_pixel_code,
// // // //         conversion_api_enabled: editing.conversion_api_enabled,
// // // //         conversion_api_code: editing.conversion_api_code,
// // // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // // //       };
// // // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const bySource = useMemo(() => {
// // // //     const map = {};
// // // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // // //     return map;
// // // //   }, [replicas]);

// // // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // // //   return (
// // // //     <AuthMainLayout>
// // // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // // //       <div className="lr-shell">
// // // //         <h1>Landing Page Replicas</h1>
// // // //         <p className="lr-sub">
// // // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // // //           The original pages are never changed by anything on this screen.
// // // //         </p>

// // // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // // //         <div className="lr-grid">
// // // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // // //             <div className="lr-card" key={key}>
// // // //               <h3>{info.label}</h3>
// // // //               <p>
// // // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // // //               </p>
// // // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // // //           <div className="lr-row" key={r.id}>
// // // //             <div>
// // // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // // //             </div>
// // // //             <div className="lr-actions">
// // // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // // //             </div>
// // // //           </div>
// // // //         ))}

// // // //         {editing && (
// // // //           <div className="lr-editor" id="lr-editor">
// // // //             <h2>Edit replica: {editing.name}</h2>

// // // //             <div className="lr-f">
// // // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // // //               <div>
// // // //                 <label>Slug (public URL)</label>
// // // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // // //               </div>
// // // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // // //             </div>
// // // //             <div className="lr-hint">Public URL</div>
// // // //             <div className="lr-url">{slugPreview}</div>
// // // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // // //             <h4>Page content</h4>
// // // //             {!isEstimator ? (
// // // //               <>
// // // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // // //                   (it saves to this replica only, never to the original).
// // // //                 </p>
// // // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // // //                   Open content editor
// // // //                 </a>
// // // //               </>
// // // //             ) : (
// // // //               <>
// // // //                 <div className="lr-f">
// // // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // // //                   <div>
// // // //                     <label>Heading tag</label>
// // // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                     </select>
// // // //                   </div>
// // // //                 </div>
// // // //                 {CARDS.map((card) => (
// // // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // // //                     <div className="lr-f">
// // // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // // //                       <div>
// // // //                         <label>Heading tag</label>
// // // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                         </select>
// // // //                       </div>
// // // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // // //                     </div>
// // // //                     <div className="lr-img">
// // // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // // //                     </div>
// // // //                   </div>
// // // //                 ))}
// // // //                 <div style={{ marginTop: 14 }}>
// // // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // // //                 </div>
// // // //               </>
// // // //             )}

// // // //             <h4>SEO</h4>
// // // //             <div className="lr-f">
// // // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // // //             </div>
// // // //             <label style={{ display: "block", marginTop: 10 }}>
// // // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // // //               (recommended if the content is still the same as the original)
// // // //             </label>

// // // //             <h4>Tracking integrations (this replica only)</h4>
// // // //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// // // //               All three integrations are OFF by default. Enable only the services needed for this replica, then paste that service's
// // // //               own script snippet. These settings do not change tracking on the original pages or other replicas.
// // // //             </p>

// // // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // // //               <label style={{ display: "block", fontWeight: 700 }}>
// // // //                 <input type="checkbox" checked={editing.google_analytics_enabled} onChange={(e) => set("google_analytics_enabled", e.target.checked)} /> Enable Google Analytics / Google Tag Manager
// // // //               </label>
// // // //               <div className="lr-hint">Paste the complete GA4 / GTM header snippet below. It is injected into this replica's document head only while enabled.</div>
// // // //               <textarea disabled={!editing.google_analytics_enabled} value={editing.google_analytics_code} onChange={(e) => set("google_analytics_code", e.target.value)} placeholder={'<script>/* Google Analytics / GTM code */</script>'} />
// // // //             </div>

// // // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // // //               <label style={{ display: "block", fontWeight: 700 }}>
// // // //                 <input type="checkbox" checked={editing.meta_pixel_enabled} onChange={(e) => set("meta_pixel_enabled", e.target.checked)} /> Enable Meta Pixel
// // // //               </label>
// // // //               <div className="lr-hint">Paste the Meta Pixel JavaScript snippet below. It is injected into this replica's document head only while enabled.</div>
// // // //               <textarea disabled={!editing.meta_pixel_enabled} value={editing.meta_pixel_code} onChange={(e) => set("meta_pixel_code", e.target.value)} placeholder={'<script>/* Meta Pixel code */</script>'} />
// // // //             </div>

// // // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // // //               <label style={{ display: "block", fontWeight: 700 }}>
// // // //                 <input type="checkbox" checked={editing.conversion_api_enabled} onChange={(e) => set("conversion_api_enabled", e.target.checked)} /> Enable Conversion API / external conversion integration
// // // //               </label>
// // // //               <div className="lr-hint">Paste only a browser-safe provider snippet. Never paste API access tokens, passwords or private secrets here. A true server-to-server Meta Conversions API integration must be implemented in the backend.</div>
// // // //               <textarea disabled={!editing.conversion_api_enabled} value={editing.conversion_api_code} onChange={(e) => set("conversion_api_code", e.target.value)} placeholder={'<script>/* Browser-safe conversion integration code */</script>'} />
// // // //             </div>

// // // //             <h4>Additional header / body codes (this replica only)</h4>
// // // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// // // //               so each integration can be switched off independently.
// // // //             </p>
// // // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// // // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// // // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // // //             <label style={{ display: "block", marginTop: 14 }}>
// // // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // // //             </label>

// // // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </AuthMainLayout>
// // // //   );
// // // // }




// // // // "use client";

// // // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const CARDS = [
// // // //   { key: "apartment", label: "Apartments card" },
// // // //   { key: "villa", label: "Villa card" },
// // // //   { key: "flat", label: "Flat card" },
// // // // ];

// // // // const errText = (error, fallback) => {
// // // //   const msg = error?.response?.data?.message;
// // // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // // };

// // // // const CSS = `
// // // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // // .lr-row b{display:block}
// // // // .lr-row small{color:#667085}
// // // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // // `;

// // // // export default function LandingReplicasCmsPage() {
// // // //   const [replicas, setReplicas] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // // //   const [busy, setBusy] = useState(false);
// // // //   const [status, setStatus] = useState(null);

// // // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // // //   const load = useCallback(async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await api.get("/landing-replica");
// // // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     load();
// // // //   }, [load]);

// // // //   const openEditor = (replica) => {
// // // //     setStatus(null);
// // // //     setEditing({
// // // //       ...replica,
// // // //       meta_title: replica.meta_title || "",
// // // //       meta_description: replica.meta_description || "",
// // // //       head_code: replica.head_code || "",
// // // //       body_code: replica.body_code || "",
// // // //       whatsapp: replica.whatsapp || replica.phone || "",
// // // //       noindex: !!replica.noindex,
// // // //       is_active: !!replica.is_active,
// // // //       content: replica.content || {},
// // // //     });
// // // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // // //   };

// // // //   const create = async (source_page) => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const res = await api.post("/landing-replica", { source_page });
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const remove = async (replica) => {
// // // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // // //     try {
// // // //       await api.delete(`/landing-replica/${replica.id}`);
// // // //       if (editing?.id === replica.id) setEditing(null);
// // // //       await load();
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // // //     }
// // // //   };

// // // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // // //   const uploadImage = async (key, file) => {
// // // //     if (!file) return;
// // // //     const data = new FormData();
// // // //     data.append("image", file);
// // // //     try {
// // // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // // //       setContent(`${key}_image`, res.data.url);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // // //     }
// // // //   };

// // // //   const save = async () => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const body = {
// // // //         name: editing.name,
// // // //         slug: editing.slug,
// // // //         phone: editing.phone,
// // // //         whatsapp: editing.whatsapp,
// // // //         meta_title: editing.meta_title,
// // // //         meta_description: editing.meta_description,
// // // //         noindex: editing.noindex,
// // // //         is_active: editing.is_active,
// // // //         head_code: editing.head_code,
// // // //         body_code: editing.body_code,
// // // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // // //       };
// // // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const bySource = useMemo(() => {
// // // //     const map = {};
// // // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // // //     return map;
// // // //   }, [replicas]);

// // // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // // //   return (
// // // //     <AuthMainLayout>
// // // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // // //       <div className="lr-shell">
// // // //         <h1>Landing Page Replicas</h1>
// // // //         <p className="lr-sub">
// // // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // // //           The original pages are never changed by anything on this screen.
// // // //         </p>

// // // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // // //         <div className="lr-grid">
// // // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // // //             <div className="lr-card" key={key}>
// // // //               <h3>{info.label}</h3>
// // // //               <p>
// // // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // // //               </p>
// // // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // // //           <div className="lr-row" key={r.id}>
// // // //             <div>
// // // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // // //             </div>
// // // //             <div className="lr-actions">
// // // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // // //             </div>
// // // //           </div>
// // // //         ))}

// // // //         {editing && (
// // // //           <div className="lr-editor" id="lr-editor">
// // // //             <h2>Edit replica: {editing.name}</h2>

// // // //             <div className="lr-f">
// // // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // // //               <div>
// // // //                 <label>Slug (public URL)</label>
// // // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // // //               </div>
// // // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // // //             </div>
// // // //             <div className="lr-hint">Public URL</div>
// // // //             <div className="lr-url">{slugPreview}</div>
// // // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // // //             <h4>Page content</h4>
// // // //             {!isEstimator ? (
// // // //               <>
// // // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // // //                   (it saves to this replica only, never to the original).
// // // //                 </p>
// // // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // // //                   Open content editor
// // // //                 </a>
// // // //               </>
// // // //             ) : (
// // // //               <>
// // // //                 <div className="lr-f">
// // // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // // //                   <div>
// // // //                     <label>Heading tag</label>
// // // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                     </select>
// // // //                   </div>
// // // //                 </div>
// // // //                 {CARDS.map((card) => (
// // // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // // //                     <div className="lr-f">
// // // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // // //                       <div>
// // // //                         <label>Heading tag</label>
// // // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                         </select>
// // // //                       </div>
// // // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // // //                     </div>
// // // //                     <div className="lr-img">
// // // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // // //                     </div>
// // // //                   </div>
// // // //                 ))}
// // // //                 <div style={{ marginTop: 14 }}>
// // // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // // //                 </div>
// // // //               </>
// // // //             )}

// // // //             <h4>SEO</h4>
// // // //             <div className="lr-f">
// // // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // // //             </div>
// // // //             <label style={{ display: "block", marginTop: 10 }}>
// // // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // // //               (recommended if the content is still the same as the original)
// // // //             </label>

// // // //             <h4>Header / body codes (this replica only)</h4>
// // // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // // //             </p>
// // // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // // //             <label style={{ display: "block", marginTop: 14 }}>
// // // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // // //             </label>

// // // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </AuthMainLayout>
// // // //   );
// // // // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";
// // // import {
// // //   SITE_ADS_ID, SITE_GA_ID, SITE_GTM_ID, SITE_META_PIXEL_ID, TRACKING_DEFAULTS, resolveTracking,
// // // } from "@/utils/trackingDefaults";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // .lr-track{border:1px solid #e4e7ec;border-radius:8px;padding:12px;margin-bottom:12px}
// // // .lr-track-title{display:block;font-weight:700}
// // // .lr-ids{font-size:12px;color:#667085;margin:2px 0 0 22px}
// // // .lr-state{font-size:12px;margin:10px 0;padding:7px 10px;border-radius:6px;line-height:1.45}
// // // .lr-state.off{background:#f2f4f7;color:#475467}
// // // .lr-state.default{background:#eff8ff;color:#175cd3}
// // // .lr-state.custom{background:#dcfae6;color:#067647}
// // // .lr-state.none{background:#fffaeb;color:#b54708}
// // // .lr-btn.sm{padding:5px 11px;font-size:12px}
// // // .lr-track details{margin-top:10px;font-size:12px}
// // // .lr-track summary{cursor:pointer;color:#344054;font-weight:600}
// // // .lr-pre{background:#101828;color:#e4e7ec;padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px;max-height:260px;margin:8px 0 0;white-space:pre;font-family:monospace}
// // // `;

// // // const TRACKING_FIELDS = [
// // //   {
// // //     kind: "google",
// // //     enabledKey: "google_analytics_enabled",
// // //     codeKey: "google_analytics_code",
// // //     title: "Google Analytics / Google Tag Manager",
// // //     ids: `GTM ${SITE_GTM_ID} · GA4 ${SITE_GA_ID} · Google Ads ${SITE_ADS_ID}`,
// // //     hint: "Loaded in this replica's <head> only while ON. Also lets the lead form send its lead_form_submit event to GTM.",
// // //     placeholder: "<script>/* Google Analytics / GTM code */</script>",
// // //     hasDefault: true,
// // //   },
// // //   {
// // //     kind: "metaPixel",
// // //     enabledKey: "meta_pixel_enabled",
// // //     codeKey: "meta_pixel_code",
// // //     title: "Meta Pixel",
// // //     ids: `Pixel ID ${SITE_META_PIXEL_ID}`,
// // //     hint: "Loaded in this replica's <head> only while ON.",
// // //     placeholder: "<script>/* Meta Pixel code */</script>",
// // //     hasDefault: true,
// // //   },
// // //   {
// // //     kind: "conversionApi",
// // //     enabledKey: "conversion_api_enabled",
// // //     codeKey: "conversion_api_code",
// // //     title: "Conversion API / external conversion integration",
// // //     ids: "No default: the website has no server-side Conversions API to copy",
// // //     hint: "Paste only a browser-safe provider snippet (added at the end of <body>). Never paste access tokens or secrets here. A true server-to-server Meta Conversions API must be built in the backend.",
// // //     placeholder: "<script>/* Browser-safe conversion integration code */</script>",
// // //     hasDefault: false,
// // //   },
// // // ];

// // // const STATE_TEXT = {
// // //   off: () => "OFF: nothing from this integration loads on this replica.",
// // //   default: () => "ON with an empty box: the website's default (same IDs as the main site) is used.",
// // //   custom: () => "ON with your own code: your code is used instead of the default.",
// // //   none: () => "ON but the box is empty and there is no default for this integration, so nothing loads.",
// // // };

// // // function copyText(text) {
// // //   if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
// // //   return new Promise((resolve, reject) => {
// // //     const ta = document.createElement("textarea");
// // //     ta.value = text;
// // //     ta.style.position = "fixed";
// // //     ta.style.opacity = "0";
// // //     document.body.appendChild(ta);
// // //     ta.select();
// // //     try {
// // //       document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
// // //     } catch (e) {
// // //       reject(e);
// // //     } finally {
// // //       document.body.removeChild(ta);
// // //     }
// // //   });
// // // }

// // // function TrackingBox({ field, enabled, code, onToggle, onCode }) {
// // //   const [copied, setCopied] = useState(false);
// // //   const state = resolveTracking(field.kind, enabled, code);
// // //   const defaultCode = TRACKING_DEFAULTS[field.kind] || "";
// // //   const hasCustom = (code || "").trim() !== "";

// // //   const copyDefault = async () => {
// // //     try {
// // //       await copyText(defaultCode);
// // //       setCopied(true);
// // //       setTimeout(() => setCopied(false), 1500);
// // //     } catch {
// // //       window.alert("Could not copy automatically. Open \"View default snippet\" and copy it by hand.");
// // //     }
// // //   };

// // //   return (
// // //     <div className="lr-track">
// // //       <label className="lr-track-title">
// // //         <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
// // //       </label>
// // //       <div className="lr-ids">{field.ids}</div>
// // //       <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
// // //       <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
// // //       <textarea
// // //         disabled={!enabled}
// // //         value={code}
// // //         onChange={(e) => onCode(e.target.value)}
// // //         placeholder={field.hasDefault ? "Leave empty to use the website's default, or paste your own snippet to override it." : field.placeholder}
// // //       />
// // //       {field.hasDefault && (
// // //         <>
// // //           <div className="lr-actions" style={{ marginTop: 8 }}>
// // //             <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode(defaultCode)}>Insert default into box</button>
// // //             <button type="button" className="lr-btn ghost sm" onClick={copyDefault}>{copied ? "Copied" : "Copy default snippet"}</button>
// // //             {hasCustom && <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode("")}>Clear box (use default)</button>}
// // //           </div>
// // //           <details>
// // //             <summary>View default snippet</summary>
// // //             <pre className="lr-pre">{defaultCode}</pre>
// // //           </details>
// // //         </>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// // //       google_analytics_code: replica.google_analytics_code || "",
// // //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// // //       meta_pixel_code: replica.meta_pixel_code || "",
// // //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// // //       conversion_api_code: replica.conversion_api_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: asBoolean(replica.noindex),
// // //       is_active: asBoolean(replica.is_active),
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         google_analytics_enabled: editing.google_analytics_enabled,
// // //         google_analytics_code: editing.google_analytics_code,
// // //         meta_pixel_enabled: editing.meta_pixel_enabled,
// // //         meta_pixel_code: editing.meta_pixel_code,
// // //         conversion_api_enabled: editing.conversion_api_enabled,
// // //         conversion_api_code: editing.conversion_api_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Tracking integrations (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// // //               All three are OFF by default, so a new replica loads no analytics, pixel or conversion code. Switch one ON and leave its box
// // //               empty to use the website's own default (same IDs as the main site), or paste your own snippet to override it. These settings
// // //               never change tracking on the original pages or on other replicas.
// // //             </p>
// // //             {TRACKING_FIELDS.map((field) => (
// // //               <TrackingBox
// // //                 key={field.kind}
// // //                 field={field}
// // //                 enabled={editing[field.enabledKey]}
// // //                 code={editing[field.codeKey]}
// // //                 onToggle={(value) => set(field.enabledKey, value)}
// // //                 onCode={(value) => set(field.codeKey, value)}
// // //               />
// // //             ))}
// // //             <h4>Additional header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// // //               so each integration can be switched off independently.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // // // "use client";

// // // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const CARDS = [
// // // //   { key: "apartment", label: "Apartments card" },
// // // //   { key: "villa", label: "Villa card" },
// // // //   { key: "flat", label: "Flat card" },
// // // // ];

// // // // const errText = (error, fallback) => {
// // // //   const msg = error?.response?.data?.message;
// // // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // // };

// // // // const CSS = `
// // // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // // .lr-row b{display:block}
// // // // .lr-row small{color:#667085}
// // // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // // `;

// // // // export default function LandingReplicasCmsPage() {
// // // //   const [replicas, setReplicas] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // // //   const [busy, setBusy] = useState(false);
// // // //   const [status, setStatus] = useState(null);

// // // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // // //   const load = useCallback(async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await api.get("/landing-replica");
// // // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     load();
// // // //   }, [load]);

// // // //   const openEditor = (replica) => {
// // // //     setStatus(null);
// // // //     setEditing({
// // // //       ...replica,
// // // //       meta_title: replica.meta_title || "",
// // // //       meta_description: replica.meta_description || "",
// // // //       head_code: replica.head_code || "",
// // // //       body_code: replica.body_code || "",
// // // //       whatsapp: replica.whatsapp || replica.phone || "",
// // // //       noindex: !!replica.noindex,
// // // //       is_active: !!replica.is_active,
// // // //       content: replica.content || {},
// // // //     });
// // // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // // //   };

// // // //   const create = async (source_page) => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const res = await api.post("/landing-replica", { source_page });
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const remove = async (replica) => {
// // // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // // //     try {
// // // //       await api.delete(`/landing-replica/${replica.id}`);
// // // //       if (editing?.id === replica.id) setEditing(null);
// // // //       await load();
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // // //     }
// // // //   };

// // // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // // //   const uploadImage = async (key, file) => {
// // // //     if (!file) return;
// // // //     const data = new FormData();
// // // //     data.append("image", file);
// // // //     try {
// // // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // // //       setContent(`${key}_image`, res.data.url);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // // //     }
// // // //   };

// // // //   const save = async () => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const body = {
// // // //         name: editing.name,
// // // //         slug: editing.slug,
// // // //         phone: editing.phone,
// // // //         whatsapp: editing.whatsapp,
// // // //         meta_title: editing.meta_title,
// // // //         meta_description: editing.meta_description,
// // // //         noindex: editing.noindex,
// // // //         is_active: editing.is_active,
// // // //         head_code: editing.head_code,
// // // //         body_code: editing.body_code,
// // // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // // //       };
// // // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const bySource = useMemo(() => {
// // // //     const map = {};
// // // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // // //     return map;
// // // //   }, [replicas]);

// // // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // // //   return (
// // // //     <AuthMainLayout>
// // // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // // //       <div className="lr-shell">
// // // //         <h1>Landing Page Replicas</h1>
// // // //         <p className="lr-sub">
// // // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // // //           The original pages are never changed by anything on this screen.
// // // //         </p>

// // // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // // //         <div className="lr-grid">
// // // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // // //             <div className="lr-card" key={key}>
// // // //               <h3>{info.label}</h3>
// // // //               <p>
// // // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // // //               </p>
// // // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // // //           <div className="lr-row" key={r.id}>
// // // //             <div>
// // // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // // //             </div>
// // // //             <div className="lr-actions">
// // // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // // //             </div>
// // // //           </div>
// // // //         ))}

// // // //         {editing && (
// // // //           <div className="lr-editor" id="lr-editor">
// // // //             <h2>Edit replica: {editing.name}</h2>

// // // //             <div className="lr-f">
// // // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // // //               <div>
// // // //                 <label>Slug (public URL)</label>
// // // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // // //               </div>
// // // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // // //             </div>
// // // //             <div className="lr-hint">Public URL</div>
// // // //             <div className="lr-url">{slugPreview}</div>
// // // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // // //             <h4>Page content</h4>
// // // //             {!isEstimator ? (
// // // //               <>
// // // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // // //                   (it saves to this replica only, never to the original).
// // // //                 </p>
// // // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // // //                   Open content editor
// // // //                 </a>
// // // //               </>
// // // //             ) : (
// // // //               <>
// // // //                 <div className="lr-f">
// // // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // // //                   <div>
// // // //                     <label>Heading tag</label>
// // // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                     </select>
// // // //                   </div>
// // // //                 </div>
// // // //                 {CARDS.map((card) => (
// // // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // // //                     <div className="lr-f">
// // // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // // //                       <div>
// // // //                         <label>Heading tag</label>
// // // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                         </select>
// // // //                       </div>
// // // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // // //                     </div>
// // // //                     <div className="lr-img">
// // // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // // //                     </div>
// // // //                   </div>
// // // //                 ))}
// // // //                 <div style={{ marginTop: 14 }}>
// // // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // // //                 </div>
// // // //               </>
// // // //             )}

// // // //             <h4>SEO</h4>
// // // //             <div className="lr-f">
// // // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // // //             </div>
// // // //             <label style={{ display: "block", marginTop: 10 }}>
// // // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // // //               (recommended if the content is still the same as the original)
// // // //             </label>

// // // //             <h4>Header / body codes (this replica only)</h4>
// // // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // // //             </p>
// // // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // // //             <label style={{ display: "block", marginTop: 14 }}>
// // // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // // //             </label>

// // // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </AuthMainLayout>
// // // //   );
// // // // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // `;

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// // //       google_analytics_code: replica.google_analytics_code || "",
// // //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// // //       meta_pixel_code: replica.meta_pixel_code || "",
// // //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// // //       conversion_api_code: replica.conversion_api_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: asBoolean(replica.noindex),
// // //       is_active: asBoolean(replica.is_active),
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         google_analytics_enabled: editing.google_analytics_enabled,
// // //         google_analytics_code: editing.google_analytics_code,
// // //         meta_pixel_enabled: editing.meta_pixel_enabled,
// // //         meta_pixel_code: editing.meta_pixel_code,
// // //         conversion_api_enabled: editing.conversion_api_enabled,
// // //         conversion_api_code: editing.conversion_api_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Tracking integrations (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// // //               All three integrations are OFF by default. Enable only the services needed for this replica, then paste that service's
// // //               own script snippet. These settings do not change tracking on the original pages or other replicas.
// // //             </p>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.google_analytics_enabled} onChange={(e) => set("google_analytics_enabled", e.target.checked)} /> Enable Google Analytics / Google Tag Manager
// // //               </label>
// // //               <div className="lr-hint">Paste the complete GA4 / GTM header snippet below. It is injected into this replica's document head only while enabled.</div>
// // //               <textarea disabled={!editing.google_analytics_enabled} value={editing.google_analytics_code} onChange={(e) => set("google_analytics_code", e.target.value)} placeholder={'<script>/* Google Analytics / GTM code */</script>'} />
// // //             </div>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.meta_pixel_enabled} onChange={(e) => set("meta_pixel_enabled", e.target.checked)} /> Enable Meta Pixel
// // //               </label>
// // //               <div className="lr-hint">Paste the Meta Pixel JavaScript snippet below. It is injected into this replica's document head only while enabled.</div>
// // //               <textarea disabled={!editing.meta_pixel_enabled} value={editing.meta_pixel_code} onChange={(e) => set("meta_pixel_code", e.target.value)} placeholder={'<script>/* Meta Pixel code */</script>'} />
// // //             </div>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.conversion_api_enabled} onChange={(e) => set("conversion_api_enabled", e.target.checked)} /> Enable Conversion API / external conversion integration
// // //               </label>
// // //               <div className="lr-hint">Paste only a browser-safe provider snippet. Never paste API access tokens, passwords or private secrets here. A true server-to-server Meta Conversions API integration must be implemented in the backend.</div>
// // //               <textarea disabled={!editing.conversion_api_enabled} value={editing.conversion_api_code} onChange={(e) => set("conversion_api_code", e.target.value)} placeholder={'<script>/* Browser-safe conversion integration code */</script>'} />
// // //             </div>

// // //             <h4>Additional header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// // //               so each integration can be switched off independently.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // `;

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: !!replica.noindex,
// // //       is_active: !!replica.is_active,
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // "use client";

// // import { useCallback, useEffect, useMemo, useState } from "react";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";
// // import {
// //   SITE_ADS_ID, SITE_GA_ID, SITE_GTM_ID, SITE_META_PIXEL_ID, TRACKING_DEFAULTS, resolveTracking,
// // } from "@/utils/trackingDefaults";

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const CARDS = [
// //   { key: "apartment", label: "Apartments card" },
// //   { key: "villa", label: "Villa card" },
// //   { key: "flat", label: "Flat card" },
// // ];

// // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // const errText = (error, fallback) => {
// //   const msg = error?.response?.data?.message;
// //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // };

// // const CSS = `
// // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // .lr-card h3{font-size:17px;margin:0 0 6px}
// // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // .lr-row b{display:block}
// // .lr-row small{color:#667085}
// // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // .lr-badge.off{background:#f2f4f7;color:#667085}
// // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // .lr-editor textarea{font-family:monospace;min-height:120px}
// // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // .lr-track{border:1px solid #e4e7ec;border-radius:8px;padding:12px;margin-bottom:12px}
// // .lr-track-title{display:block;font-weight:700}
// // .lr-ids{font-size:12px;color:#667085;margin:2px 0 0 22px}
// // .lr-state{font-size:12px;margin:10px 0;padding:7px 10px;border-radius:6px;line-height:1.45}
// // .lr-state.off{background:#f2f4f7;color:#475467}
// // .lr-state.default{background:#eff8ff;color:#175cd3}
// // .lr-state.custom{background:#dcfae6;color:#067647}
// // .lr-state.none{background:#fffaeb;color:#b54708}
// // .lr-btn.sm{padding:5px 11px;font-size:12px}
// // .lr-track details{margin-top:10px;font-size:12px}
// // .lr-track summary{cursor:pointer;color:#344054;font-weight:600}
// // .lr-pre{background:#101828;color:#e4e7ec;padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px;max-height:260px;margin:8px 0 0;white-space:pre;font-family:monospace}
// // `;

// // const TRACKING_FIELDS = [
// //   {
// //     kind: "google",
// //     enabledKey: "google_analytics_enabled",
// //     codeKey: "google_analytics_code",
// //     title: "Google Analytics / Google Tag Manager",
// //     ids: `GTM ${SITE_GTM_ID} · GA4 ${SITE_GA_ID} · Google Ads ${SITE_ADS_ID}`,
// //     hint: "Loaded in this replica's <head> only while ON. Also lets the lead form send its lead_form_submit event to GTM.",
// //     placeholder: "<script>/* Google Analytics / GTM code */</script>",
// //     hasDefault: true,
// //   },
// //   {
// //     kind: "metaPixel",
// //     enabledKey: "meta_pixel_enabled",
// //     codeKey: "meta_pixel_code",
// //     title: "Meta Pixel",
// //     ids: `Pixel ID ${SITE_META_PIXEL_ID}`,
// //     hint: "Loaded in this replica's <head> only while ON.",
// //     placeholder: "<script>/* Meta Pixel code */</script>",
// //     hasDefault: true,
// //   },
// //   {
// //     kind: "conversionApi",
// //     enabledKey: "conversion_api_enabled",
// //     codeKey: "conversion_api_code",
// //     title: "Conversion API / external conversion integration",
// //     ids: "No default: the website has no server-side Conversions API to copy",
// //     hint: "Paste only a browser-safe provider snippet (added at the end of <body>). Never paste access tokens or secrets here. A true server-to-server Meta Conversions API must be built in the backend.",
// //     placeholder: "<script>/* Browser-safe conversion integration code */</script>",
// //     hasDefault: false,
// //   },
// // ];

// // const STATE_TEXT = {
// //   off: () => "OFF: nothing from this integration loads on this replica.",
// //   default: () => "ON with an empty box: the website's default (same IDs as the main site) is used.",
// //   custom: () => "ON with your own code: your code is used instead of the default.",
// //   none: () => "ON but the box is empty and there is no default for this integration, so nothing loads.",
// // };

// // function copyText(text) {
// //   if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
// //   return new Promise((resolve, reject) => {
// //     const ta = document.createElement("textarea");
// //     ta.value = text;
// //     ta.style.position = "fixed";
// //     ta.style.opacity = "0";
// //     document.body.appendChild(ta);
// //     ta.select();
// //     try {
// //       document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
// //     } catch (e) {
// //       reject(e);
// //     } finally {
// //       document.body.removeChild(ta);
// //     }
// //   });
// // }

// // function TrackingBox({ field, enabled, code, onToggle, onCode }) {
// //   const [copied, setCopied] = useState(false);
// //   const state = resolveTracking(field.kind, enabled, code);
// //   const defaultCode = TRACKING_DEFAULTS[field.kind] || "";
// //   const hasCustom = (code || "").trim() !== "";

// //   const copyDefault = async () => {
// //     try {
// //       await copyText(defaultCode);
// //       setCopied(true);
// //       setTimeout(() => setCopied(false), 1500);
// //     } catch {
// //       window.alert("Could not copy automatically. Open \"View default snippet\" and copy it by hand.");
// //     }
// //   };

// //   return (
// //     <div className="lr-track">
// //       <label className="lr-track-title">
// //         <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
// //       </label>
// //       <div className="lr-ids">{field.ids}</div>
// //       <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
// //       <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
// //       <textarea
// //         disabled={!enabled}
// //         value={code}
// //         onChange={(e) => onCode(e.target.value)}
// //         placeholder={field.hasDefault ? "Leave empty to use the website's default, or paste your own snippet to override it." : field.placeholder}
// //       />
// //       {field.hasDefault && (
// //         <>
// //           <div className="lr-actions" style={{ marginTop: 8 }}>
// //             <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode(defaultCode)}>Insert default into box</button>
// //             <button type="button" className="lr-btn ghost sm" onClick={copyDefault}>{copied ? "Copied" : "Copy default snippet"}</button>
// //             {hasCustom && <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode("")}>Clear box (use default)</button>}
// //           </div>
// //           <details>
// //             <summary>View default snippet</summary>
// //             <pre className="lr-pre">{defaultCode}</pre>
// //           </details>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default function LandingReplicasCmsPage() {
// //   const [replicas, setReplicas] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// //   const [busy, setBusy] = useState(false);
// //   const [status, setStatus] = useState(null);

// //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// //   const load = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/landing-replica");
// //       setReplicas(Array.isArray(res.data) ? res.data : []);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   const openEditor = (replica) => {
// //     setStatus(null);
// //     setEditing({
// //       ...replica,
// //       meta_title: replica.meta_title || "",
// //       meta_description: replica.meta_description || "",
// //       head_code: replica.head_code || "",
// //       body_code: replica.body_code || "",
// //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// //       google_analytics_code: replica.google_analytics_code || "",
// //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// //       meta_pixel_code: replica.meta_pixel_code || "",
// //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// //       conversion_api_code: replica.conversion_api_code || "",
// //       whatsapp: replica.whatsapp || replica.phone || "",
// //       noindex: asBoolean(replica.noindex),
// //       is_active: asBoolean(replica.is_active),
// //       content: replica.content || {},
// //     });
// //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// //   };

// //   const create = async (source_page) => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const res = await api.post("/landing-replica", { source_page });
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const remove = async (replica) => {
// //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// //     try {
// //       await api.delete(`/landing-replica/${replica.id}`);
// //       if (editing?.id === replica.id) setEditing(null);
// //       await load();
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// //     }
// //   };

// //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// //   const uploadImage = async (key, file) => {
// //     if (!file) return;
// //     const data = new FormData();
// //     data.append("image", file);
// //     try {
// //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// //       setContent(`${key}_image`, res.data.url);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// //     }
// //   };

// //   const save = async () => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const body = {
// //         name: editing.name,
// //         slug: editing.slug,
// //         phone: editing.phone,
// //         whatsapp: editing.whatsapp,
// //         meta_title: editing.meta_title,
// //         meta_description: editing.meta_description,
// //         noindex: editing.noindex,
// //         is_active: editing.is_active,
// //         head_code: editing.head_code,
// //         body_code: editing.body_code,
// //         google_analytics_enabled: editing.google_analytics_enabled,
// //         google_analytics_code: editing.google_analytics_code,
// //         meta_pixel_enabled: editing.meta_pixel_enabled,
// //         meta_pixel_code: editing.meta_pixel_code,
// //         conversion_api_enabled: editing.conversion_api_enabled,
// //         conversion_api_code: editing.conversion_api_code,
// //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// //       };
// //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const bySource = useMemo(() => {
// //     const map = {};
// //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// //     return map;
// //   }, [replicas]);

// //   const isEstimator = editing?.source_page === "estimator-for-home";
// //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// //   return (
// //     <AuthMainLayout>
// //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// //       <div className="lr-shell">
// //         <h1>Landing Page Replicas</h1>
// //         <p className="lr-sub">
// //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// //           The original pages are never changed by anything on this screen.
// //         </p>

// //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// //         <div className="lr-grid">
// //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// //             <div className="lr-card" key={key}>
// //               <h3>{info.label}</h3>
// //               <p>
// //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// //               </p>
// //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// //             </div>
// //           ))}
// //         </div>

// //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// //           <div className="lr-row" key={r.id}>
// //             <div>
// //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// //             </div>
// //             <div className="lr-actions">
// //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// //             </div>
// //           </div>
// //         ))}

// //         {editing && (
// //           <div className="lr-editor" id="lr-editor">
// //             <h2>Edit replica: {editing.name}</h2>

// //             <div className="lr-f">
// //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// //               <div>
// //                 <label>Slug (public URL)</label>
// //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// //               </div>
// //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// //             </div>
// //             <div className="lr-hint">Public URL</div>
// //             <div className="lr-url">{slugPreview}</div>
// //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// //             <h4>Page content</h4>
// //             {!isEstimator ? (
// //               <>
// //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// //                   (it saves to this replica only, never to the original).
// //                 </p>
// //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// //                   Open content editor
// //                 </a>
// //               </>
// //             ) : (
// //               <>
// //                 <div className="lr-f">
// //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// //                   <div>
// //                     <label>Heading tag</label>
// //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 {CARDS.map((card) => (
// //                   <div key={card.key} style={{ marginTop: 14 }}>
// //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// //                     <div className="lr-f">
// //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// //                       <div>
// //                         <label>Heading tag</label>
// //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                         </select>
// //                       </div>
// //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// //                     </div>
// //                     <div className="lr-img">
// //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// //                       <input type="file" accept="image/webp,image/png,image/jpeg" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// //                     </div>
// //                   </div>
// //                 ))}
// //                 <div style={{ marginTop: 14 }}>
// //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// //                 </div>
// //               </>
// //             )}

// //             <h4>SEO</h4>
// //             <div className="lr-f">
// //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// //             </div>
// //             <label style={{ display: "block", marginTop: 10 }}>
// //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// //               (recommended if the content is still the same as the original)
// //             </label>

// //             <h4>Tracking integrations (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// //               All three are OFF by default, so a new replica loads no analytics, pixel or conversion code. Switch one ON and leave its box
// //               empty to use the website&apos;s own default (same IDs as the main site), or paste your own snippet to override it. These settings
// //               never change tracking on the original pages or on other replicas.
// //             </p>
// //             {TRACKING_FIELDS.map((field) => (
// //               <TrackingBox
// //                 key={field.kind}
// //                 field={field}
// //                 enabled={editing[field.enabledKey]}
// //                 code={editing[field.codeKey]}
// //                 onToggle={(value) => set(field.enabledKey, value)}
// //                 onCode={(value) => set(field.codeKey, value)}
// //               />
// //             ))}
// //             <h4>Additional header / body codes (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// //               so each integration can be switched off independently.
// //             </p>
// //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// //             <label style={{ display: "block", marginTop: 14 }}>
// //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// //             </label>

// //             <div className="lr-actions" style={{ marginTop: 18 }}>
// //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </AuthMainLayout>
// //   );
// // }




// // // // "use client";

// // // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // // import api from "@/utils/api";
// // // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const CARDS = [
// // // //   { key: "apartment", label: "Apartments card" },
// // // //   { key: "villa", label: "Villa card" },
// // // //   { key: "flat", label: "Flat card" },
// // // // ];

// // // // const errText = (error, fallback) => {
// // // //   const msg = error?.response?.data?.message;
// // // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // // };

// // // // const CSS = `
// // // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // // .lr-row b{display:block}
// // // // .lr-row small{color:#667085}
// // // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // // `;

// // // // export default function LandingReplicasCmsPage() {
// // // //   const [replicas, setReplicas] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // // //   const [busy, setBusy] = useState(false);
// // // //   const [status, setStatus] = useState(null);

// // // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // // //   const load = useCallback(async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await api.get("/landing-replica");
// // // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     load();
// // // //   }, [load]);

// // // //   const openEditor = (replica) => {
// // // //     setStatus(null);
// // // //     setEditing({
// // // //       ...replica,
// // // //       meta_title: replica.meta_title || "",
// // // //       meta_description: replica.meta_description || "",
// // // //       head_code: replica.head_code || "",
// // // //       body_code: replica.body_code || "",
// // // //       whatsapp: replica.whatsapp || replica.phone || "",
// // // //       noindex: !!replica.noindex,
// // // //       is_active: !!replica.is_active,
// // // //       content: replica.content || {},
// // // //     });
// // // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // // //   };

// // // //   const create = async (source_page) => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const res = await api.post("/landing-replica", { source_page });
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const remove = async (replica) => {
// // // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // // //     try {
// // // //       await api.delete(`/landing-replica/${replica.id}`);
// // // //       if (editing?.id === replica.id) setEditing(null);
// // // //       await load();
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // // //     }
// // // //   };

// // // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // // //   const uploadImage = async (key, file) => {
// // // //     if (!file) return;
// // // //     const data = new FormData();
// // // //     data.append("image", file);
// // // //     try {
// // // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // // //       setContent(`${key}_image`, res.data.url);
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // // //     }
// // // //   };

// // // //   const save = async () => {
// // // //     setBusy(true);
// // // //     setStatus(null);
// // // //     try {
// // // //       const body = {
// // // //         name: editing.name,
// // // //         slug: editing.slug,
// // // //         phone: editing.phone,
// // // //         whatsapp: editing.whatsapp,
// // // //         meta_title: editing.meta_title,
// // // //         meta_description: editing.meta_description,
// // // //         noindex: editing.noindex,
// // // //         is_active: editing.is_active,
// // // //         head_code: editing.head_code,
// // // //         body_code: editing.body_code,
// // // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // // //       };
// // // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // // //       await load();
// // // //       openEditor(res.data);
// // // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // // //     } catch (error) {
// // // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // // //     } finally {
// // // //       setBusy(false);
// // // //     }
// // // //   };

// // // //   const bySource = useMemo(() => {
// // // //     const map = {};
// // // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // // //     return map;
// // // //   }, [replicas]);

// // // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // // //   return (
// // // //     <AuthMainLayout>
// // // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // // //       <div className="lr-shell">
// // // //         <h1>Landing Page Replicas</h1>
// // // //         <p className="lr-sub">
// // // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // // //           The original pages are never changed by anything on this screen.
// // // //         </p>

// // // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // // //         <div className="lr-grid">
// // // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // // //             <div className="lr-card" key={key}>
// // // //               <h3>{info.label}</h3>
// // // //               <p>
// // // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // // //               </p>
// // // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // // //           <div className="lr-row" key={r.id}>
// // // //             <div>
// // // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // // //             </div>
// // // //             <div className="lr-actions">
// // // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // // //             </div>
// // // //           </div>
// // // //         ))}

// // // //         {editing && (
// // // //           <div className="lr-editor" id="lr-editor">
// // // //             <h2>Edit replica: {editing.name}</h2>

// // // //             <div className="lr-f">
// // // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // // //               <div>
// // // //                 <label>Slug (public URL)</label>
// // // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // // //               </div>
// // // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // // //             </div>
// // // //             <div className="lr-hint">Public URL</div>
// // // //             <div className="lr-url">{slugPreview}</div>
// // // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // // //             <h4>Page content</h4>
// // // //             {!isEstimator ? (
// // // //               <>
// // // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // // //                   (it saves to this replica only, never to the original).
// // // //                 </p>
// // // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // // //                   Open content editor
// // // //                 </a>
// // // //               </>
// // // //             ) : (
// // // //               <>
// // // //                 <div className="lr-f">
// // // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // // //                   <div>
// // // //                     <label>Heading tag</label>
// // // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                     </select>
// // // //                   </div>
// // // //                 </div>
// // // //                 {CARDS.map((card) => (
// // // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // // //                     <div className="lr-f">
// // // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // // //                       <div>
// // // //                         <label>Heading tag</label>
// // // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // // //                         </select>
// // // //                       </div>
// // // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // // //                     </div>
// // // //                     <div className="lr-img">
// // // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // // //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // // //                     </div>
// // // //                   </div>
// // // //                 ))}
// // // //                 <div style={{ marginTop: 14 }}>
// // // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // // //                 </div>
// // // //               </>
// // // //             )}

// // // //             <h4>SEO</h4>
// // // //             <div className="lr-f">
// // // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // // //             </div>
// // // //             <label style={{ display: "block", marginTop: 10 }}>
// // // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // // //               (recommended if the content is still the same as the original)
// // // //             </label>

// // // //             <h4>Header / body codes (this replica only)</h4>
// // // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // // //             </p>
// // // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // // //             <label style={{ display: "block", marginTop: 14 }}>
// // // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // // //             </label>

// // // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </AuthMainLayout>
// // // //   );
// // // // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // `;

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// // //       google_analytics_code: replica.google_analytics_code || "",
// // //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// // //       meta_pixel_code: replica.meta_pixel_code || "",
// // //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// // //       conversion_api_code: replica.conversion_api_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: asBoolean(replica.noindex),
// // //       is_active: asBoolean(replica.is_active),
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         google_analytics_enabled: editing.google_analytics_enabled,
// // //         google_analytics_code: editing.google_analytics_code,
// // //         meta_pixel_enabled: editing.meta_pixel_enabled,
// // //         meta_pixel_code: editing.meta_pixel_code,
// // //         conversion_api_enabled: editing.conversion_api_enabled,
// // //         conversion_api_code: editing.conversion_api_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Tracking integrations (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// // //               All three integrations are OFF by default. Enable only the services needed for this replica, then paste that service's
// // //               own script snippet. These settings do not change tracking on the original pages or other replicas.
// // //             </p>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.google_analytics_enabled} onChange={(e) => set("google_analytics_enabled", e.target.checked)} /> Enable Google Analytics / Google Tag Manager
// // //               </label>
// // //               <div className="lr-hint">Paste the complete GA4 / GTM header snippet below. It is injected into this replica's document head only while enabled.</div>
// // //               <textarea disabled={!editing.google_analytics_enabled} value={editing.google_analytics_code} onChange={(e) => set("google_analytics_code", e.target.value)} placeholder={'<script>/* Google Analytics / GTM code */</script>'} />
// // //             </div>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.meta_pixel_enabled} onChange={(e) => set("meta_pixel_enabled", e.target.checked)} /> Enable Meta Pixel
// // //               </label>
// // //               <div className="lr-hint">Paste the Meta Pixel JavaScript snippet below. It is injected into this replica's document head only while enabled.</div>
// // //               <textarea disabled={!editing.meta_pixel_enabled} value={editing.meta_pixel_code} onChange={(e) => set("meta_pixel_code", e.target.value)} placeholder={'<script>/* Meta Pixel code */</script>'} />
// // //             </div>

// // //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// // //               <label style={{ display: "block", fontWeight: 700 }}>
// // //                 <input type="checkbox" checked={editing.conversion_api_enabled} onChange={(e) => set("conversion_api_enabled", e.target.checked)} /> Enable Conversion API / external conversion integration
// // //               </label>
// // //               <div className="lr-hint">Paste only a browser-safe provider snippet. Never paste API access tokens, passwords or private secrets here. A true server-to-server Meta Conversions API integration must be implemented in the backend.</div>
// // //               <textarea disabled={!editing.conversion_api_enabled} value={editing.conversion_api_code} onChange={(e) => set("conversion_api_code", e.target.value)} placeholder={'<script>/* Browser-safe conversion integration code */</script>'} />
// // //             </div>

// // //             <h4>Additional header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// // //               so each integration can be switched off independently.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // `;

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: !!replica.noindex,
// // //       is_active: !!replica.is_active,
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // "use client";

// // import { useCallback, useEffect, useMemo, useState } from "react";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";
// // import {
// //   SITE_ADS_ID, SITE_GA_ID, SITE_GTM_ID, SITE_META_PIXEL_ID, TRACKING_DEFAULTS, resolveTracking,
// // } from "@/utils/trackingDefaults";

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const CARDS = [
// //   { key: "apartment", label: "Apartments card" },
// //   { key: "villa", label: "Villa card" },
// //   { key: "flat", label: "Flat card" },
// // ];

// // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // const errText = (error, fallback) => {
// //   const msg = error?.response?.data?.message;
// //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // };

// // const CSS = `
// // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // .lr-card h3{font-size:17px;margin:0 0 6px}
// // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // .lr-row b{display:block}
// // .lr-row small{color:#667085}
// // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // .lr-badge.off{background:#f2f4f7;color:#667085}
// // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // .lr-editor textarea{font-family:monospace;min-height:120px}
// // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // .lr-track{border:1px solid #e4e7ec;border-radius:8px;padding:12px;margin-bottom:12px}
// // .lr-track-title{display:block;font-weight:700}
// // .lr-ids{font-size:12px;color:#667085;margin:2px 0 0 22px}
// // .lr-state{font-size:12px;margin:10px 0;padding:7px 10px;border-radius:6px;line-height:1.45}
// // .lr-state.off{background:#f2f4f7;color:#475467}
// // .lr-state.default{background:#eff8ff;color:#175cd3}
// // .lr-state.custom{background:#dcfae6;color:#067647}
// // .lr-state.none{background:#fffaeb;color:#b54708}
// // .lr-btn.sm{padding:5px 11px;font-size:12px}
// // .lr-track details{margin-top:10px;font-size:12px}
// // .lr-track summary{cursor:pointer;color:#344054;font-weight:600}
// // .lr-pre{background:#101828;color:#e4e7ec;padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px;max-height:260px;margin:8px 0 0;white-space:pre;font-family:monospace}
// // `;

// // const TRACKING_FIELDS = [
// //   {
// //     kind: "google",
// //     enabledKey: "google_analytics_enabled",
// //     codeKey: "google_analytics_code",
// //     title: "Google Analytics / Google Tag Manager",
// //     ids: `GTM ${SITE_GTM_ID} · GA4 ${SITE_GA_ID} · Google Ads ${SITE_ADS_ID}`,
// //     hint: "Loaded in this replica's <head> only while ON. Also lets the lead form send its lead_form_submit event to GTM.",
// //     placeholder: "<script>/* Google Analytics / GTM code */</script>",
// //     hasDefault: true,
// //   },
// //   {
// //     kind: "metaPixel",
// //     enabledKey: "meta_pixel_enabled",
// //     codeKey: "meta_pixel_code",
// //     title: "Meta Pixel",
// //     ids: `Pixel ID ${SITE_META_PIXEL_ID}`,
// //     hint: "Loaded in this replica's <head> only while ON.",
// //     placeholder: "<script>/* Meta Pixel code */</script>",
// //     hasDefault: true,
// //   },
// //   {
// //     kind: "conversionApi",
// //     enabledKey: "conversion_api_enabled",
// //     codeKey: "conversion_api_code",
// //     title: "Conversion API / external conversion integration",
// //     ids: "No default: the website has no server-side Conversions API to copy",
// //     hint: "Paste only a browser-safe provider snippet (added at the end of <body>). Never paste access tokens or secrets here. A true server-to-server Meta Conversions API must be built in the backend.",
// //     placeholder: "<script>/* Browser-safe conversion integration code */</script>",
// //     hasDefault: false,
// //   },
// // ];

// // const STATE_TEXT = {
// //   off: () => "OFF: nothing from this integration loads on this replica.",
// //   default: () => "ON with an empty box: the website's default (same IDs as the main site) is used.",
// //   custom: () => "ON with your own code: your code is used instead of the default.",
// //   none: () => "ON but the box is empty and there is no default for this integration, so nothing loads.",
// // };

// // function copyText(text) {
// //   if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
// //   return new Promise((resolve, reject) => {
// //     const ta = document.createElement("textarea");
// //     ta.value = text;
// //     ta.style.position = "fixed";
// //     ta.style.opacity = "0";
// //     document.body.appendChild(ta);
// //     ta.select();
// //     try {
// //       document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
// //     } catch (e) {
// //       reject(e);
// //     } finally {
// //       document.body.removeChild(ta);
// //     }
// //   });
// // }

// // function TrackingBox({ field, enabled, code, onToggle, onCode }) {
// //   const [copied, setCopied] = useState(false);
// //   const state = resolveTracking(field.kind, enabled, code);
// //   const defaultCode = TRACKING_DEFAULTS[field.kind] || "";
// //   const hasCustom = (code || "").trim() !== "";

// //   const copyDefault = async () => {
// //     try {
// //       await copyText(defaultCode);
// //       setCopied(true);
// //       setTimeout(() => setCopied(false), 1500);
// //     } catch {
// //       window.alert("Could not copy automatically. Open \"View default snippet\" and copy it by hand.");
// //     }
// //   };

// //   return (
// //     <div className="lr-track">
// //       <label className="lr-track-title">
// //         <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
// //       </label>
// //       <div className="lr-ids">{field.ids}</div>
// //       <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
// //       <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
// //       <textarea
// //         disabled={!enabled}
// //         value={code}
// //         onChange={(e) => onCode(e.target.value)}
// //         placeholder={field.hasDefault ? "Leave empty to use the website's default, or paste your own snippet to override it." : field.placeholder}
// //       />
// //       {field.hasDefault && (
// //         <>
// //           <div className="lr-actions" style={{ marginTop: 8 }}>
// //             <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode(defaultCode)}>Insert default into box</button>
// //             <button type="button" className="lr-btn ghost sm" onClick={copyDefault}>{copied ? "Copied" : "Copy default snippet"}</button>
// //             {hasCustom && <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode("")}>Clear box (use default)</button>}
// //           </div>
// //           <details>
// //             <summary>View default snippet</summary>
// //             <pre className="lr-pre">{defaultCode}</pre>
// //           </details>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default function LandingReplicasCmsPage() {
// //   const [replicas, setReplicas] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// //   const [busy, setBusy] = useState(false);
// //   const [status, setStatus] = useState(null);

// //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// //   const load = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/landing-replica");
// //       setReplicas(Array.isArray(res.data) ? res.data : []);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   const openEditor = (replica) => {
// //     setStatus(null);
// //     setEditing({
// //       ...replica,
// //       meta_title: replica.meta_title || "",
// //       meta_description: replica.meta_description || "",
// //       head_code: replica.head_code || "",
// //       body_code: replica.body_code || "",
// //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// //       google_analytics_code: replica.google_analytics_code || "",
// //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// //       meta_pixel_code: replica.meta_pixel_code || "",
// //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// //       conversion_api_code: replica.conversion_api_code || "",
// //       whatsapp: replica.whatsapp || replica.phone || "",
// //       noindex: asBoolean(replica.noindex),
// //       is_active: asBoolean(replica.is_active),
// //       content: replica.content || {},
// //     });
// //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// //   };

// //   const create = async (source_page) => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const res = await api.post("/landing-replica", { source_page });
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const remove = async (replica) => {
// //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// //     try {
// //       await api.delete(`/landing-replica/${replica.id}`);
// //       if (editing?.id === replica.id) setEditing(null);
// //       await load();
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// //     }
// //   };

// //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// //   const uploadImage = async (key, file) => {
// //     if (!file) return;
// //     const data = new FormData();
// //     data.append("image", file);
// //     try {
// //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// //       setContent(`${key}_image`, res.data.url);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// //     }
// //   };

// //   const save = async () => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const body = {
// //         name: editing.name,
// //         slug: editing.slug,
// //         phone: editing.phone,
// //         whatsapp: editing.whatsapp,
// //         meta_title: editing.meta_title,
// //         meta_description: editing.meta_description,
// //         noindex: editing.noindex,
// //         is_active: editing.is_active,
// //         head_code: editing.head_code,
// //         body_code: editing.body_code,
// //         google_analytics_enabled: editing.google_analytics_enabled,
// //         google_analytics_code: editing.google_analytics_code,
// //         meta_pixel_enabled: editing.meta_pixel_enabled,
// //         meta_pixel_code: editing.meta_pixel_code,
// //         conversion_api_enabled: editing.conversion_api_enabled,
// //         conversion_api_code: editing.conversion_api_code,
// //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// //       };
// //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const bySource = useMemo(() => {
// //     const map = {};
// //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// //     return map;
// //   }, [replicas]);

// //   const isEstimator = editing?.source_page === "estimator-for-home";
// //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// //   return (
// //     <AuthMainLayout>
// //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// //       <div className="lr-shell">
// //         <h1>Landing Page Replicas</h1>
// //         <p className="lr-sub">
// //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// //           The original pages are never changed by anything on this screen.
// //         </p>

// //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// //         <div className="lr-grid">
// //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// //             <div className="lr-card" key={key}>
// //               <h3>{info.label}</h3>
// //               <p>
// //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// //               </p>
// //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// //             </div>
// //           ))}
// //         </div>

// //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// //           <div className="lr-row" key={r.id}>
// //             <div>
// //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// //             </div>
// //             <div className="lr-actions">
// //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// //             </div>
// //           </div>
// //         ))}

// //         {editing && (
// //           <div className="lr-editor" id="lr-editor">
// //             <h2>Edit replica: {editing.name}</h2>

// //             <div className="lr-f">
// //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// //               <div>
// //                 <label>Slug (public URL)</label>
// //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// //               </div>
// //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// //             </div>
// //             <div className="lr-hint">Public URL</div>
// //             <div className="lr-url">{slugPreview}</div>
// //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// //             <h4>Page content</h4>
// //             {!isEstimator ? (
// //               <>
// //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// //                   (it saves to this replica only, never to the original).
// //                 </p>
// //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// //                   Open content editor
// //                 </a>
// //               </>
// //             ) : (
// //               <>
// //                 <div className="lr-f">
// //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// //                   <div>
// //                     <label>Heading tag</label>
// //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 {CARDS.map((card) => (
// //                   <div key={card.key} style={{ marginTop: 14 }}>
// //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// //                     <div className="lr-f">
// //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// //                       <div>
// //                         <label>Heading tag</label>
// //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                         </select>
// //                       </div>
// //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// //                     </div>
// //                     <div className="lr-img">
// //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// //                     </div>
// //                   </div>
// //                 ))}
// //                 <div style={{ marginTop: 14 }}>
// //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// //                 </div>
// //               </>
// //             )}

// //             <h4>SEO</h4>
// //             <div className="lr-f">
// //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// //             </div>
// //             <label style={{ display: "block", marginTop: 10 }}>
// //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// //               (recommended if the content is still the same as the original)
// //             </label>

// //             <h4>Tracking integrations (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// //               All three are OFF by default, so a new replica loads no analytics, pixel or conversion code. Switch one ON and leave its box
// //               empty to use the website's own default (same IDs as the main site), or paste your own snippet to override it. These settings
// //               never change tracking on the original pages or on other replicas.
// //             </p>
// //             {TRACKING_FIELDS.map((field) => (
// //               <TrackingBox
// //                 key={field.kind}
// //                 field={field}
// //                 enabled={editing[field.enabledKey]}
// //                 code={editing[field.codeKey]}
// //                 onToggle={(value) => set(field.enabledKey, value)}
// //                 onCode={(value) => set(field.codeKey, value)}
// //               />
// //             ))}
// //             <h4>Additional header / body codes (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// //               so each integration can be switched off independently.
// //             </p>
// //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// //             <label style={{ display: "block", marginTop: 14 }}>
// //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// //             </label>

// //             <div className="lr-actions" style={{ marginTop: 18 }}>
// //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </AuthMainLayout>
// //   );
// // }




// // // "use client";

// // // import { useCallback, useEffect, useMemo, useState } from "react";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const CARDS = [
// // //   { key: "apartment", label: "Apartments card" },
// // //   { key: "villa", label: "Villa card" },
// // //   { key: "flat", label: "Flat card" },
// // // ];

// // // const errText = (error, fallback) => {
// // //   const msg = error?.response?.data?.message;
// // //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // // };

// // // const CSS = `
// // // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // // .lr-card h3{font-size:17px;margin:0 0 6px}
// // // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // // .lr-row b{display:block}
// // // .lr-row small{color:#667085}
// // // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // // .lr-badge.off{background:#f2f4f7;color:#667085}
// // // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // // .lr-editor textarea{font-family:monospace;min-height:120px}
// // // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // // `;

// // // export default function LandingReplicasCmsPage() {
// // //   const [replicas, setReplicas] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// // //   const [busy, setBusy] = useState(false);
// // //   const [status, setStatus] = useState(null);

// // //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// // //   const load = useCallback(async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get("/landing-replica");
// // //       setReplicas(Array.isArray(res.data) ? res.data : []);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     load();
// // //   }, [load]);

// // //   const openEditor = (replica) => {
// // //     setStatus(null);
// // //     setEditing({
// // //       ...replica,
// // //       meta_title: replica.meta_title || "",
// // //       meta_description: replica.meta_description || "",
// // //       head_code: replica.head_code || "",
// // //       body_code: replica.body_code || "",
// // //       whatsapp: replica.whatsapp || replica.phone || "",
// // //       noindex: !!replica.noindex,
// // //       is_active: !!replica.is_active,
// // //       content: replica.content || {},
// // //     });
// // //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// // //   };

// // //   const create = async (source_page) => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const res = await api.post("/landing-replica", { source_page });
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const remove = async (replica) => {
// // //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// // //     try {
// // //       await api.delete(`/landing-replica/${replica.id}`);
// // //       if (editing?.id === replica.id) setEditing(null);
// // //       await load();
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// // //     }
// // //   };

// // //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// // //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// // //   const uploadImage = async (key, file) => {
// // //     if (!file) return;
// // //     const data = new FormData();
// // //     data.append("image", file);
// // //     try {
// // //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// // //       setContent(`${key}_image`, res.data.url);
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// // //     }
// // //   };

// // //   const save = async () => {
// // //     setBusy(true);
// // //     setStatus(null);
// // //     try {
// // //       const body = {
// // //         name: editing.name,
// // //         slug: editing.slug,
// // //         phone: editing.phone,
// // //         whatsapp: editing.whatsapp,
// // //         meta_title: editing.meta_title,
// // //         meta_description: editing.meta_description,
// // //         noindex: editing.noindex,
// // //         is_active: editing.is_active,
// // //         head_code: editing.head_code,
// // //         body_code: editing.body_code,
// // //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// // //       };
// // //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// // //       await load();
// // //       openEditor(res.data);
// // //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// // //     } catch (error) {
// // //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const bySource = useMemo(() => {
// // //     const map = {};
// // //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// // //     return map;
// // //   }, [replicas]);

// // //   const isEstimator = editing?.source_page === "estimator-for-home";
// // //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// // //   return (
// // //     <AuthMainLayout>
// // //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// // //       <div className="lr-shell">
// // //         <h1>Landing Page Replicas</h1>
// // //         <p className="lr-sub">
// // //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// // //           The original pages are never changed by anything on this screen.
// // //         </p>

// // //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// // //         <div className="lr-grid">
// // //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// // //             <div className="lr-card" key={key}>
// // //               <h3>{info.label}</h3>
// // //               <p>
// // //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// // //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// // //               </p>
// // //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// // //           <div className="lr-row" key={r.id}>
// // //             <div>
// // //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// // //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// // //             </div>
// // //             <div className="lr-actions">
// // //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// // //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// // //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// // //             </div>
// // //           </div>
// // //         ))}

// // //         {editing && (
// // //           <div className="lr-editor" id="lr-editor">
// // //             <h2>Edit replica: {editing.name}</h2>

// // //             <div className="lr-f">
// // //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// // //               <div>
// // //                 <label>Slug (public URL)</label>
// // //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// // //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// // //               </div>
// // //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// // //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// // //             </div>
// // //             <div className="lr-hint">Public URL</div>
// // //             <div className="lr-url">{slugPreview}</div>
// // //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// // //             <h4>Page content</h4>
// // //             {!isEstimator ? (
// // //               <>
// // //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// // //                   (it saves to this replica only, never to the original).
// // //                 </p>
// // //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// // //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// // //                   Open content editor
// // //                 </a>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <div className="lr-f">
// // //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// // //                   <div>
// // //                     <label>Heading tag</label>
// // //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// // //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                     </select>
// // //                   </div>
// // //                 </div>
// // //                 {CARDS.map((card) => (
// // //                   <div key={card.key} style={{ marginTop: 14 }}>
// // //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// // //                     <div className="lr-f">
// // //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// // //                       <div>
// // //                         <label>Heading tag</label>
// // //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// // //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// // //                         </select>
// // //                       </div>
// // //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// // //                     </div>
// // //                     <div className="lr-img">
// // //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// // //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //                 <div style={{ marginTop: 14 }}>
// // //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// // //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <h4>SEO</h4>
// // //             <div className="lr-f">
// // //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// // //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// // //             </div>
// // //             <label style={{ display: "block", marginTop: 10 }}>
// // //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// // //               (recommended if the content is still the same as the original)
// // //             </label>

// // //             <h4>Header / body codes (this replica only)</h4>
// // //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// // //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// // //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// // //             </p>
// // //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// // //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// // //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// // //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// // //             <label style={{ display: "block", marginTop: 14 }}>
// // //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// // //             </label>

// // //             <div className="lr-actions" style={{ marginTop: 18 }}>
// // //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// // //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </AuthMainLayout>
// // //   );
// // // }




// // "use client";

// // import { useCallback, useEffect, useMemo, useState } from "react";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const CARDS = [
// //   { key: "apartment", label: "Apartments card" },
// //   { key: "villa", label: "Villa card" },
// //   { key: "flat", label: "Flat card" },
// // ];

// // const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// // const errText = (error, fallback) => {
// //   const msg = error?.response?.data?.message;
// //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // };

// // const CSS = `
// // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // .lr-card h3{font-size:17px;margin:0 0 6px}
// // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // .lr-row b{display:block}
// // .lr-row small{color:#667085}
// // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // .lr-badge.off{background:#f2f4f7;color:#667085}
// // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // .lr-editor textarea{font-family:monospace;min-height:120px}
// // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // `;

// // export default function LandingReplicasCmsPage() {
// //   const [replicas, setReplicas] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// //   const [busy, setBusy] = useState(false);
// //   const [status, setStatus] = useState(null);

// //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// //   const load = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/landing-replica");
// //       setReplicas(Array.isArray(res.data) ? res.data : []);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   const openEditor = (replica) => {
// //     setStatus(null);
// //     setEditing({
// //       ...replica,
// //       meta_title: replica.meta_title || "",
// //       meta_description: replica.meta_description || "",
// //       head_code: replica.head_code || "",
// //       body_code: replica.body_code || "",
// //       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
// //       google_analytics_code: replica.google_analytics_code || "",
// //       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
// //       meta_pixel_code: replica.meta_pixel_code || "",
// //       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
// //       conversion_api_code: replica.conversion_api_code || "",
// //       whatsapp: replica.whatsapp || replica.phone || "",
// //       noindex: asBoolean(replica.noindex),
// //       is_active: asBoolean(replica.is_active),
// //       content: replica.content || {},
// //     });
// //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// //   };

// //   const create = async (source_page) => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const res = await api.post("/landing-replica", { source_page });
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const remove = async (replica) => {
// //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// //     try {
// //       await api.delete(`/landing-replica/${replica.id}`);
// //       if (editing?.id === replica.id) setEditing(null);
// //       await load();
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// //     }
// //   };

// //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// //   const uploadImage = async (key, file) => {
// //     if (!file) return;
// //     const data = new FormData();
// //     data.append("image", file);
// //     try {
// //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// //       setContent(`${key}_image`, res.data.url);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// //     }
// //   };

// //   const save = async () => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const body = {
// //         name: editing.name,
// //         slug: editing.slug,
// //         phone: editing.phone,
// //         whatsapp: editing.whatsapp,
// //         meta_title: editing.meta_title,
// //         meta_description: editing.meta_description,
// //         noindex: editing.noindex,
// //         is_active: editing.is_active,
// //         head_code: editing.head_code,
// //         body_code: editing.body_code,
// //         google_analytics_enabled: editing.google_analytics_enabled,
// //         google_analytics_code: editing.google_analytics_code,
// //         meta_pixel_enabled: editing.meta_pixel_enabled,
// //         meta_pixel_code: editing.meta_pixel_code,
// //         conversion_api_enabled: editing.conversion_api_enabled,
// //         conversion_api_code: editing.conversion_api_code,
// //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// //       };
// //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const bySource = useMemo(() => {
// //     const map = {};
// //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// //     return map;
// //   }, [replicas]);

// //   const isEstimator = editing?.source_page === "estimator-for-home";
// //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// //   return (
// //     <AuthMainLayout>
// //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// //       <div className="lr-shell">
// //         <h1>Landing Page Replicas</h1>
// //         <p className="lr-sub">
// //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// //           The original pages are never changed by anything on this screen.
// //         </p>

// //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// //         <div className="lr-grid">
// //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// //             <div className="lr-card" key={key}>
// //               <h3>{info.label}</h3>
// //               <p>
// //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// //               </p>
// //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// //             </div>
// //           ))}
// //         </div>

// //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// //           <div className="lr-row" key={r.id}>
// //             <div>
// //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// //             </div>
// //             <div className="lr-actions">
// //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// //             </div>
// //           </div>
// //         ))}

// //         {editing && (
// //           <div className="lr-editor" id="lr-editor">
// //             <h2>Edit replica: {editing.name}</h2>

// //             <div className="lr-f">
// //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// //               <div>
// //                 <label>Slug (public URL)</label>
// //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// //               </div>
// //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// //             </div>
// //             <div className="lr-hint">Public URL</div>
// //             <div className="lr-url">{slugPreview}</div>
// //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// //             <h4>Page content</h4>
// //             {!isEstimator ? (
// //               <>
// //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// //                   (it saves to this replica only, never to the original).
// //                 </p>
// //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// //                   Open content editor
// //                 </a>
// //               </>
// //             ) : (
// //               <>
// //                 <div className="lr-f">
// //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// //                   <div>
// //                     <label>Heading tag</label>
// //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 {CARDS.map((card) => (
// //                   <div key={card.key} style={{ marginTop: 14 }}>
// //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// //                     <div className="lr-f">
// //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// //                       <div>
// //                         <label>Heading tag</label>
// //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                         </select>
// //                       </div>
// //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// //                     </div>
// //                     <div className="lr-img">
// //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// //                     </div>
// //                   </div>
// //                 ))}
// //                 <div style={{ marginTop: 14 }}>
// //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// //                 </div>
// //               </>
// //             )}

// //             <h4>SEO</h4>
// //             <div className="lr-f">
// //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// //             </div>
// //             <label style={{ display: "block", marginTop: 10 }}>
// //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// //               (recommended if the content is still the same as the original)
// //             </label>

// //             <h4>Tracking integrations (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
// //               All three integrations are OFF by default. Enable only the services needed for this replica, then paste that service's
// //               own script snippet. These settings do not change tracking on the original pages or other replicas.
// //             </p>

// //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// //               <label style={{ display: "block", fontWeight: 700 }}>
// //                 <input type="checkbox" checked={editing.google_analytics_enabled} onChange={(e) => set("google_analytics_enabled", e.target.checked)} /> Enable Google Analytics / Google Tag Manager
// //               </label>
// //               <div className="lr-hint">Paste the complete GA4 / GTM header snippet below. It is injected into this replica's document head only while enabled.</div>
// //               <textarea disabled={!editing.google_analytics_enabled} value={editing.google_analytics_code} onChange={(e) => set("google_analytics_code", e.target.value)} placeholder={'<script>/* Google Analytics / GTM code */</script>'} />
// //             </div>

// //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// //               <label style={{ display: "block", fontWeight: 700 }}>
// //                 <input type="checkbox" checked={editing.meta_pixel_enabled} onChange={(e) => set("meta_pixel_enabled", e.target.checked)} /> Enable Meta Pixel
// //               </label>
// //               <div className="lr-hint">Paste the Meta Pixel JavaScript snippet below. It is injected into this replica's document head only while enabled.</div>
// //               <textarea disabled={!editing.meta_pixel_enabled} value={editing.meta_pixel_code} onChange={(e) => set("meta_pixel_code", e.target.value)} placeholder={'<script>/* Meta Pixel code */</script>'} />
// //             </div>

// //             <div style={{ border: "1px solid #e4e7ec", borderRadius: 8, padding: 12, marginBottom: 12 }}>
// //               <label style={{ display: "block", fontWeight: 700 }}>
// //                 <input type="checkbox" checked={editing.conversion_api_enabled} onChange={(e) => set("conversion_api_enabled", e.target.checked)} /> Enable Conversion API / external conversion integration
// //               </label>
// //               <div className="lr-hint">Paste only a browser-safe provider snippet. Never paste API access tokens, passwords or private secrets here. A true server-to-server Meta Conversions API integration must be implemented in the backend.</div>
// //               <textarea disabled={!editing.conversion_api_enabled} value={editing.conversion_api_code} onChange={(e) => set("conversion_api_code", e.target.value)} placeholder={'<script>/* Browser-safe conversion integration code */</script>'} />
// //             </div>

// //             <h4>Additional header / body codes (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
// //               so each integration can be switched off independently.
// //             </p>
// //             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
// //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
// //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// //             <label style={{ display: "block", marginTop: 14 }}>
// //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// //             </label>

// //             <div className="lr-actions" style={{ marginTop: 18 }}>
// //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </AuthMainLayout>
// //   );
// // }




// // "use client";

// // import { useCallback, useEffect, useMemo, useState } from "react";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";

// // const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const CARDS = [
// //   { key: "apartment", label: "Apartments card" },
// //   { key: "villa", label: "Villa card" },
// //   { key: "flat", label: "Flat card" },
// // ];

// // const errText = (error, fallback) => {
// //   const msg = error?.response?.data?.message;
// //   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// // };

// // const CSS = `
// // .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// // .lr-shell h1{font-size:26px;margin:0 0 4px}
// // .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// // .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// // .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// // .lr-card h3{font-size:17px;margin:0 0 6px}
// // .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// // .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// // .lr-btn.ghost{background:#f2f4f7;color:#101828}
// // .lr-btn.danger{background:#fee4e2;color:#b42318}
// // .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// // .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// // .lr-row b{display:block}
// // .lr-row small{color:#667085}
// // .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// // .lr-badge.off{background:#f2f4f7;color:#667085}
// // .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// // .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// // .lr-editor h2{font-size:20px;margin:0 0 14px}
// // .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// // .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// // .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// // .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// // .lr-editor textarea{font-family:monospace;min-height:120px}
// // .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// // .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// // .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// // .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// // .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// // `;

// // export default function LandingReplicasCmsPage() {
// //   const [replicas, setReplicas] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editing, setEditing] = useState(null); // form state of the replica being edited
// //   const [busy, setBusy] = useState(false);
// //   const [status, setStatus] = useState(null);

// //   const origin = typeof window !== "undefined" ? window.location.origin : "";

// //   const load = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/landing-replica");
// //       setReplicas(Array.isArray(res.data) ? res.data : []);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   const openEditor = (replica) => {
// //     setStatus(null);
// //     setEditing({
// //       ...replica,
// //       meta_title: replica.meta_title || "",
// //       meta_description: replica.meta_description || "",
// //       head_code: replica.head_code || "",
// //       body_code: replica.body_code || "",
// //       whatsapp: replica.whatsapp || replica.phone || "",
// //       noindex: !!replica.noindex,
// //       is_active: !!replica.is_active,
// //       content: replica.content || {},
// //     });
// //     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
// //   };

// //   const create = async (source_page) => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const res = await api.post("/landing-replica", { source_page });
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const remove = async (replica) => {
// //     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
// //     try {
// //       await api.delete(`/landing-replica/${replica.id}`);
// //       if (editing?.id === replica.id) setEditing(null);
// //       await load();
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
// //     }
// //   };

// //   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
// //   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

// //   const uploadImage = async (key, file) => {
// //     if (!file) return;
// //     const data = new FormData();
// //     data.append("image", file);
// //     try {
// //       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
// //       setContent(`${key}_image`, res.data.url);
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
// //     }
// //   };

// //   const save = async () => {
// //     setBusy(true);
// //     setStatus(null);
// //     try {
// //       const body = {
// //         name: editing.name,
// //         slug: editing.slug,
// //         phone: editing.phone,
// //         whatsapp: editing.whatsapp,
// //         meta_title: editing.meta_title,
// //         meta_description: editing.meta_description,
// //         noindex: editing.noindex,
// //         is_active: editing.is_active,
// //         head_code: editing.head_code,
// //         body_code: editing.body_code,
// //         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
// //       };
// //       const res = await api.patch(`/landing-replica/${editing.id}`, body);
// //       await load();
// //       openEditor(res.data);
// //       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
// //     } catch (error) {
// //       setStatus({ type: "err", text: errText(error, "Save failed.") });
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const bySource = useMemo(() => {
// //     const map = {};
// //     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
// //     return map;
// //   }, [replicas]);

// //   const isEstimator = editing?.source_page === "estimator-for-home";
// //   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

// //   return (
// //     <AuthMainLayout>
// //       <style dangerouslySetInnerHTML={{ __html: CSS }} />
// //       <div className="lr-shell">
// //         <h1>Landing Page Replicas</h1>
// //         <p className="lr-sub">
// //           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
// //           The original pages are never changed by anything on this screen.
// //         </p>

// //         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

// //         <div className="lr-grid">
// //           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
// //             <div className="lr-card" key={key}>
// //               <h3>{info.label}</h3>
// //               <p>
// //                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
// //                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
// //               </p>
// //               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
// //             </div>
// //           ))}
// //         </div>

// //         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
// //           <div className="lr-row" key={r.id}>
// //             <div>
// //               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
// //               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
// //             </div>
// //             <div className="lr-actions">
// //               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
// //               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
// //               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
// //             </div>
// //           </div>
// //         ))}

// //         {editing && (
// //           <div className="lr-editor" id="lr-editor">
// //             <h2>Edit replica: {editing.name}</h2>

// //             <div className="lr-f">
// //               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
// //               <div>
// //                 <label>Slug (public URL)</label>
// //                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
// //                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
// //               </div>
// //               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
// //               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
// //             </div>
// //             <div className="lr-hint">Public URL</div>
// //             <div className="lr-url">{slugPreview}</div>
// //             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

// //             <h4>Page content</h4>
// //             {!isEstimator ? (
// //               <>
// //                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
// //                   (it saves to this replica only, never to the original).
// //                 </p>
// //                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
// //                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
// //                   Open content editor
// //                 </a>
// //               </>
// //             ) : (
// //               <>
// //                 <div className="lr-f">
// //                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
// //                   <div>
// //                     <label>Heading tag</label>
// //                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
// //                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 {CARDS.map((card) => (
// //                   <div key={card.key} style={{ marginTop: 14 }}>
// //                     <label style={{ fontWeight: 700 }}>{card.label}</label>
// //                     <div className="lr-f">
// //                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
// //                       <div>
// //                         <label>Heading tag</label>
// //                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
// //                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
// //                         </select>
// //                       </div>
// //                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
// //                     </div>
// //                     <div className="lr-img">
// //                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
// //                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
// //                     </div>
// //                   </div>
// //                 ))}
// //                 <div style={{ marginTop: 14 }}>
// //                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
// //                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
// //                 </div>
// //               </>
// //             )}

// //             <h4>SEO</h4>
// //             <div className="lr-f">
// //               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
// //               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
// //             </div>
// //             <label style={{ display: "block", marginTop: 10 }}>
// //               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
// //               (recommended if the content is still the same as the original)
// //             </label>

// //             <h4>Header / body codes (this replica only)</h4>
// //             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
// //               Empty = no Meta Pixel, no Google Analytics / Tag Manager / Ads tags and no conversion tracking on this replica.
// //               Paste a fresh pixel, GTM or analytics snippet here whenever you have one; it runs on this replica only.
// //             </p>
// //             <label className="lr-hint" style={{ fontWeight: 700 }}>Header code (added to &lt;head&gt;)</label>
// //             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
// //             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Body code (added at the end of &lt;body&gt;)</label>
// //             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

// //             <label style={{ display: "block", marginTop: 14 }}>
// //               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
// //             </label>

// //             <div className="lr-actions" style={{ marginTop: 18 }}>
// //               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
// //               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </AuthMainLayout>
// //   );
// // }




// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";
// import {
//   SITE_ADS_ID, SITE_GA_ID, SITE_GTM_ID, SITE_META_PIXEL_ID, TRACKING_DEFAULTS, resolveTracking,
// } from "@/utils/trackingDefaults";

// const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// const CARDS = [
//   { key: "apartment", label: "Apartments card" },
//   { key: "villa", label: "Villa card" },
//   { key: "flat", label: "Flat card" },
// ];

// const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

// const errText = (error, fallback) => {
//   const msg = error?.response?.data?.message;
//   return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
// };

// const CSS = `
// .lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
// .lr-shell h1{font-size:26px;margin:0 0 4px}
// .lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
// .lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
// .lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
// .lr-card h3{font-size:17px;margin:0 0 6px}
// .lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
// .lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
// .lr-btn.ghost{background:#f2f4f7;color:#101828}
// .lr-btn.danger{background:#fee4e2;color:#b42318}
// .lr-btn:disabled{opacity:.55;cursor:not-allowed}
// .lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
// .lr-row b{display:block}
// .lr-row small{color:#667085}
// .lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
// .lr-badge.off{background:#f2f4f7;color:#667085}
// .lr-actions{display:flex;gap:8px;flex-wrap:wrap}
// .lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
// .lr-editor h2{font-size:20px;margin:0 0 14px}
// .lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
// .lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
// .lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
// .lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
// .lr-editor textarea{font-family:monospace;min-height:120px}
// .lr-hint{font-size:12px;color:#667085;margin-top:4px}
// .lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
// .lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
// .lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
// .lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
// .lr-track{border:1px solid #e4e7ec;border-radius:8px;padding:12px;margin-bottom:12px}
// .lr-track-title{display:block;font-weight:700}
// .lr-ids{font-size:12px;color:#667085;margin:2px 0 0 22px}
// .lr-state{font-size:12px;margin:10px 0;padding:7px 10px;border-radius:6px;line-height:1.45}
// .lr-state.off{background:#f2f4f7;color:#475467}
// .lr-state.default{background:#eff8ff;color:#175cd3}
// .lr-state.custom{background:#dcfae6;color:#067647}
// .lr-state.none{background:#fffaeb;color:#b54708}
// .lr-btn.sm{padding:5px 11px;font-size:12px}
// .lr-track details{margin-top:10px;font-size:12px}
// .lr-track summary{cursor:pointer;color:#344054;font-weight:600}
// .lr-pre{background:#101828;color:#e4e7ec;padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px;max-height:260px;margin:8px 0 0;white-space:pre;font-family:monospace}
// `;

// const TRACKING_FIELDS = [
//   {
//     kind: "google",
//     enabledKey: "google_analytics_enabled",
//     codeKey: "google_analytics_code",
//     title: "Google Analytics / Google Tag Manager",
//     ids: `GTM ${SITE_GTM_ID} · GA4 ${SITE_GA_ID} · Google Ads ${SITE_ADS_ID}`,
//     hint: "Loaded in this replica's <head> only while ON. Also lets the lead form send its lead_form_submit event to GTM.",
//     placeholder: "<script>/* Google Analytics / GTM code */</script>",
//     hasDefault: true,
//   },
//   {
//     kind: "metaPixel",
//     enabledKey: "meta_pixel_enabled",
//     codeKey: "meta_pixel_code",
//     title: "Meta Pixel",
//     ids: `Pixel ID ${SITE_META_PIXEL_ID}`,
//     hint: "Loaded in this replica's <head> only while ON.",
//     placeholder: "<script>/* Meta Pixel code */</script>",
//     hasDefault: true,
//   },
//   {
//     kind: "conversionApi",
//     enabledKey: "conversion_api_enabled",
//     codeKey: "conversion_api_code",
//     title: "Conversion API / external conversion integration",
//     ids: "No default: the website has no server-side Conversions API to copy",
//     hint: "Paste only a browser-safe provider snippet (added at the end of <body>). Never paste access tokens or secrets here. A true server-to-server Meta Conversions API must be built in the backend.",
//     placeholder: "<script>/* Browser-safe conversion integration code */</script>",
//     hasDefault: false,
//   },
// ];

// const STATE_TEXT = {
//   off: () => "OFF: nothing from this integration loads on this replica.",
//   default: () => "ON with an empty box: the website's default (same IDs as the main site) is used.",
//   custom: () => "ON with your own code: your code is used instead of the default.",
//   none: () => "ON but the box is empty and there is no default for this integration, so nothing loads.",
// };

// function copyText(text) {
//   if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
//   return new Promise((resolve, reject) => {
//     const ta = document.createElement("textarea");
//     ta.value = text;
//     ta.style.position = "fixed";
//     ta.style.opacity = "0";
//     document.body.appendChild(ta);
//     ta.select();
//     try {
//       document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
//     } catch (e) {
//       reject(e);
//     } finally {
//       document.body.removeChild(ta);
//     }
//   });
// }

// function getCurrentIds(kind, code) {
//   const text = String(code || "").replace(/<!--[\s\S]*?-->/g, "");
//   const find = (regex) => [...new Set(Array.from(text.matchAll(regex), (m) => m[1]))].join(", ") || "not found";

//   if (kind === "metaPixel") {
//     return `Pixel ID ${find(/fbq\(\s*['"]init['"]\s*,\s*['"](\d+)['"]/g)}`;
//   }
//   return `GTM ${find(/\b(GTM-[A-Z0-9]+)/g)} · GA4 ${find(/\b(G-[A-Z0-9]{6,})/g)} · Google Ads ${find(/\b(AW-\d+)/g)}`;
// }

// function TrackingBox({ field, enabled, code, onToggle, onCode }) {
//   const [copied, setCopied] = useState(false);
//   const state = resolveTracking(field.kind, enabled, code);
//   const defaultCode = TRACKING_DEFAULTS[field.kind] || "";
//   const hasCustom = (code || "").trim() !== "";

//   const copyDefault = async () => {
//     try {
//       await copyText(defaultCode);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1500);
//     } catch {
//       window.alert("Could not copy automatically. Open \"View default snippet\" and copy it by hand.");
//     }
//   };

//   return (
//     <div className="lr-track">
//       <label className="lr-track-title">
//         <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
//       </label>
//       {/* <div className="lr-ids">{field.ids}</div> */}

//       {field.kind === "conversionApi" ? (
//   <div className="lr-ids">{field.ids}</div>
// ) : (
//   <>
//     <div className="lr-ids">Default: {field.ids}</div>
//     <div className="lr-ids" style={{ fontWeight: 700 }}>
//       Current: {state.source === "off" ? "Off (nothing loads)" : getCurrentIds(field.kind, state.code)}
//     </div>
//   </>
// )}
//       <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
//       <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
//       <textarea
//         disabled={!enabled}
//         value={code}
//         onChange={(e) => onCode(e.target.value)}
//         placeholder={field.hasDefault ? "Leave empty to use the website's default, or paste your own snippet to override it." : field.placeholder}
//       />
//       {field.hasDefault && (
//         <>
//           <div className="lr-actions" style={{ marginTop: 8 }}>
//             <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode(defaultCode)}>Insert default into box</button>
//             <button type="button" className="lr-btn ghost sm" onClick={copyDefault}>{copied ? "Copied" : "Copy default snippet"}</button>
//             {hasCustom && <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode("")}>Clear box (use default)</button>}
//           </div>
//           <details>
//             <summary>View default snippet</summary>
//             <pre className="lr-pre">{defaultCode}</pre>
//           </details>
//         </>
//       )}
//     </div>
//   );
// }

// export default function LandingReplicasCmsPage() {
//   const [replicas, setReplicas] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(null); // form state of the replica being edited
//   const [busy, setBusy] = useState(false);
//   const [status, setStatus] = useState(null);

//   const origin = typeof window !== "undefined" ? window.location.origin : "";

//   const load = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/landing-replica");
//       setReplicas(Array.isArray(res.data) ? res.data : []);
//     } catch (error) {
//       setStatus({ type: "err", text: errText(error, "Could not load replicas.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const openEditor = (replica) => {
//     setStatus(null);
//     setEditing({
//       ...replica,
//       meta_title: replica.meta_title || "",
//       meta_description: replica.meta_description || "",
//       head_code: replica.head_code || "",
//       body_code: replica.body_code || "",
//       google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
//       google_analytics_code: replica.google_analytics_code || "",
//       meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
//       meta_pixel_code: replica.meta_pixel_code || "",
//       conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
//       conversion_api_code: replica.conversion_api_code || "",
//       whatsapp: replica.whatsapp || replica.phone || "",
//       noindex: asBoolean(replica.noindex),
//       is_active: asBoolean(replica.is_active),
//       content: replica.content || {},
//     });
//     setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
//   };

//   const create = async (source_page) => {
//     setBusy(true);
//     setStatus(null);
//     try {
//       const res = await api.post("/landing-replica", { source_page });
//       await load();
//       openEditor(res.data);
//       setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
//     } catch (error) {
//       setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const remove = async (replica) => {
//     if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
//     try {
//       await api.delete(`/landing-replica/${replica.id}`);
//       if (editing?.id === replica.id) setEditing(null);
//       await load();
//     } catch (error) {
//       setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
//     }
//   };

//   const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
//   const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

//   const uploadImage = async (key, file) => {
//     if (!file) return;
//     if (file.size > 1024 * 1024) {
//       setStatus({ type: "err", text: `Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).` });
//       return;
//     }
//     const data = new FormData();
//     data.append("image", file);
//     try {
//       const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
//       setContent(`${key}_image`, res.data.url);
//     } catch (error) {
//       setStatus({ type: "err", text: errText(error, "Image upload failed.") });
//     }
//   };

//   const save = async () => {
//     setBusy(true);
//     setStatus(null);
//     try {
//       const body = {
//         name: editing.name,
//         slug: editing.slug,
//         phone: editing.phone,
//         whatsapp: editing.whatsapp,
//         meta_title: editing.meta_title,
//         meta_description: editing.meta_description,
//         noindex: editing.noindex,
//         is_active: editing.is_active,
//         head_code: editing.head_code,
//         body_code: editing.body_code,
//         google_analytics_enabled: editing.google_analytics_enabled,
//         google_analytics_code: editing.google_analytics_code,
//         meta_pixel_enabled: editing.meta_pixel_enabled,
//         meta_pixel_code: editing.meta_pixel_code,
//         conversion_api_enabled: editing.conversion_api_enabled,
//         conversion_api_code: editing.conversion_api_code,
//         ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
//       };
//       const res = await api.patch(`/landing-replica/${editing.id}`, body);
//       await load();
//       openEditor(res.data);
//       setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
//     } catch (error) {
//       setStatus({ type: "err", text: errText(error, "Save failed.") });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const bySource = useMemo(() => {
//     const map = {};
//     replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
//     return map;
//   }, [replicas]);

//   const isEstimator = editing?.source_page === "estimator-for-home";
//   const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

//   return (
//     <AuthMainLayout>
//       <style dangerouslySetInnerHTML={{ __html: CSS }} />
//       <div className="lr-shell">
//         <h1>Landing Page Replicas</h1>
//         <p className="lr-sub">
//           Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
//           The original pages are never changed by anything on this screen.
//         </p>

//         {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

//         <div className="lr-grid">
//           {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
//             <div className="lr-card" key={key}>
//               <h3>{info.label}</h3>
//               <p>
//                 Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
//                 A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
//               </p>
//               <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
//             </div>
//           ))}
//         </div>

//         {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
//           <div className="lr-row" key={r.id}>
//             <div>
//               <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
//               <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
//             </div>
//             <div className="lr-actions">
//               <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
//               <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
//               <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
//             </div>
//           </div>
//         ))}

//         {editing && (
//           <div className="lr-editor" id="lr-editor">
//             <h2>Edit replica: {editing.name}</h2>

//             <div className="lr-f">
//               <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
//               <div>
//                 <label>Slug (public URL)</label>
//                 <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
//                 <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
//               </div>
//               <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
//               <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
//             </div>
//             <div className="lr-hint">Public URL</div>
//             <div className="lr-url">{slugPreview}</div>
//             <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

//             <h4>Page content</h4>
//             {!isEstimator ? (
//               <>
//                 <p className="lr-hint" style={{ margin: "0 0 8px" }}>
//                   This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
//                   (it saves to this replica only, never to the original).
//                 </p>
//                 <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
//                   href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
//                   Open content editor
//                 </a>
//               </>
//             ) : (
//               <>
//                 <div className="lr-f">
//                   <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
//                   <div>
//                     <label>Heading tag</label>
//                     <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
//                       {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
//                     </select>
//                   </div>
//                 </div>
//                 {CARDS.map((card) => (
//                   <div key={card.key} style={{ marginTop: 14 }}>
//                     <label style={{ fontWeight: 700 }}>{card.label}</label>
//                     <div className="lr-f">
//                       <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
//                       <div>
//                         <label>Heading tag</label>
//                         <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
//                           {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
//                         </select>
//                       </div>
//                       <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
//                     </div>
//                     <div className="lr-img">
//                       {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
//                       <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
//                     </div>
//                   </div>
//                 ))}
//                 <div style={{ marginTop: 14 }}>
//                   <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
//                   <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
//                 </div>
//               </>
//             )}

//             <h4>SEO</h4>
//             <div className="lr-f">
//               <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
//               <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
//             </div>
//             <label style={{ display: "block", marginTop: 10 }}>
//               <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
//               (recommended if the content is still the same as the original)
//             </label>

//             <h4>Tracking integrations (this replica only)</h4>
//             <p className="lr-hint" style={{ margin: "0 0 12px" }}>
//               All three are OFF by default, so a new replica loads no analytics, pixel or conversion code. Switch one ON and leave its box
//               empty to use the website&apos;s own default (same IDs as the main site), or paste your own snippet to override it. These settings
//               never change tracking on the original pages or on other replicas.
//             </p>
//             {TRACKING_FIELDS.map((field) => (
//               <TrackingBox
//                 key={field.kind}
//                 field={field}
//                 enabled={editing[field.enabledKey]}
//                 code={editing[field.codeKey]}
//                 onToggle={(value) => set(field.enabledKey, value)}
//                 onCode={(value) => set(field.codeKey, value)}
//               />
//             ))}
//             <h4>Additional header / body codes (this replica only)</h4>
//             <p className="lr-hint" style={{ margin: "0 0 8px" }}>
//               Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
//               so each integration can be switched off independently.
//             </p>
//             <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
//             <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
//             <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
//             <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

//             <label style={{ display: "block", marginTop: 14 }}>
//               <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
//             </label>

//             <div className="lr-actions" style={{ marginTop: 18 }}>
//               <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
//               <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
//             </div>
//           </div>
//         )}
//       </div>
//     </AuthMainLayout>
//   );
// }




"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { DEFAULT_REPLICA_PHONE, DEFAULT_SLUG_SUFFIX, REPLICA_SOURCES } from "@/utils/landingReplica";
// import {
//   SITE_ADS_ID, SITE_GA_ID, SITE_GTM_ID, SITE_META_PIXEL_ID, TRACKING_DEFAULTS, resolveTracking,
// } from "@/utils/trackingDefaults";
import {
  resolveTracking,
} from "@/utils/trackingDefaults";

const GrapesEditorComponent = dynamic(() => import("../../components/GrapesEditorComponent"), { ssr: false });

const DEFAULT_THANK_YOU_CONTENT = {
  content: "<h1 style=\"text-align:center\">THANK YOU</h1><p style=\"text-align:center\">Thank you for contacting High Creation Interior, our team will connect with you soon.</p>",
  buttonText: "Back To Home",
  buttonBgColor: "#ff914d",
  buttonTextColor: "#ffffff",
  buttonFontSize: 16,
  buttonUrl: "/",
  buttonNewTab: false,
};

const parseThankYouContent = (value) => {
  let data = value;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch { data = {}; }
  }
  return { ...DEFAULT_THANK_YOU_CONTENT, ...(data && typeof data === "object" && !Array.isArray(data) ? data : {}) };
};

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const CARDS = [
  { key: "apartment", label: "Apartments card" },
  { key: "villa", label: "Villa card" },
  { key: "flat", label: "Flat card" },
];

const asBoolean = (value) => value === true || value === 1 || value === "1" || value === "true";

const errText = (error, fallback) => {
  const msg = error?.response?.data?.message;
  return (Array.isArray(msg) ? msg.join(", ") : msg) || fallback;
};

const CSS = `
.lr-shell{max-width:1100px;margin:0 auto;padding:24px 16px 60px;font-family:inherit}
.lr-shell h1{font-size:26px;margin:0 0 4px}
.lr-sub{color:#667085;margin:0 0 20px;font-size:14px}
.lr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px}
.lr-card{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:18px}
.lr-card h3{font-size:17px;margin:0 0 6px}
.lr-card p{margin:0 0 12px;color:#667085;font-size:13px}
.lr-btn{border:0;border-radius:8px;padding:9px 16px;font-weight:600;cursor:pointer;background:#ff783e;color:#fff}
.lr-btn.ghost{background:#f2f4f7;color:#101828}
.lr-btn.danger{background:#fee4e2;color:#b42318}
.lr-btn:disabled{opacity:.55;cursor:not-allowed}
.lr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px;background:#fff;margin-bottom:10px;flex-wrap:wrap}
.lr-row b{display:block}
.lr-row small{color:#667085}
.lr-badge{font-size:11px;padding:2px 8px;border-radius:99px;background:#dcfae6;color:#067647;margin-left:8px}
.lr-badge.off{background:#f2f4f7;color:#667085}
.lr-actions{display:flex;gap:8px;flex-wrap:wrap}
.lr-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:20px}
.lr-editor h2{font-size:20px;margin:0 0 14px}
.lr-editor h4{font-size:15px;margin:22px 0 8px;padding-top:14px;border-top:1px solid #eaecf0}
.lr-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.lr-f label{display:block;font-size:12px;font-weight:600;color:#344054;margin-bottom:4px}
.lr-f input,.lr-f select,.lr-f textarea,.lr-editor textarea{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 10px;font-size:14px;background:#fff}
.lr-editor textarea{font-family:monospace;min-height:120px}
.lr-hint{font-size:12px;color:#667085;margin-top:4px}
.lr-url{background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 10px;font-size:13px;word-break:break-all}
.lr-msg{padding:10px 12px;border-radius:8px;margin-bottom:14px;font-size:14px}
.lr-msg.ok{background:#dcfae6;color:#067647}.lr-msg.err{background:#fee4e2;color:#b42318}
.lr-img{display:flex;gap:10px;align-items:center;margin-top:6px}.lr-img img{height:56px;border:1px solid #e4e7ec;border-radius:6px;background:#fff;object-fit:contain}
.lr-track{border:1px solid #e4e7ec;border-radius:8px;padding:12px;margin-bottom:12px}
.lr-track-title{display:block;font-weight:700}
.lr-editor .lr-thank-you-redirect{margin-top:10px;padding:16px}
.lr-editor .lr-thank-you-redirect select{display:block;width:100%;box-sizing:border-box;border:1px solid #d0d5dd;border-radius:8px;padding:10px 12px;font-size:14px;background:#fff;color:#344054}
.lr-editor .lr-thank-you-redirect textarea{display:block;width:100%;min-height:115px;box-sizing:border-box;border:1px solid #d0d5dd;border-radius:8px;padding:10px 12px;font-family:inherit;font-size:14px;line-height:1.45;background:#fff;color:#344054;resize:vertical}
.lr-ids{font-size:12px;color:#667085;margin:2px 0 0 22px}
.lr-state{font-size:12px;margin:10px 0;padding:7px 10px;border-radius:6px;line-height:1.45}
.lr-state.off{background:#f2f4f7;color:#475467}
.lr-state.default{background:#eff8ff;color:#175cd3}
.lr-state.custom{background:#dcfae6;color:#067647}
.lr-state.none{background:#fffaeb;color:#b54708}
.lr-btn.sm{padding:5px 11px;font-size:12px}
.lr-track details{margin-top:10px;font-size:12px}
.lr-track summary{cursor:pointer;color:#344054;font-weight:600}
.lr-pre{background:#101828;color:#e4e7ec;padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px;max-height:260px;margin:8px 0 0;white-space:pre;font-family:monospace}
.lr-section{margin-top:30px;padding-top:22px;border-top:2px solid #eaecf0}
.lr-section h2{font-size:22px;margin:0 0 6px}
.lr-ty-editor{background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:20px;margin-top:18px}
.lr-ty-editor h3{font-size:19px;margin:0 0 14px}
/* Match the full-size tracking snippet fields used by both landing replica editors. */
.lr-ty-editor .lr-track textarea{display:block;width:100%;min-height:135px;box-sizing:border-box;border:1px solid #d0d5dd;border-radius:8px;padding:10px 12px;font-family:inherit;font-size:14px;line-height:1.45;background:#fff;color:#344054;resize:vertical}
.lr-ty-editor .lr-track textarea:disabled{background:#f9fafb;color:#667085;cursor:not-allowed}
.lr-ty-preview{border:1px solid #e4e7ec;border-radius:8px;padding:14px;background:#fafafa}
`;

const TRACKING_FIELDS = [
  {
    kind: "google",
    enabledKey: "google_analytics_enabled",
    codeKey: "google_analytics_code",
    title: "Google Analytics / Google Tag Manager",
    // ids: `GTM ${SITE_GTM_ID} · GA4 ${SITE_GA_ID} · Google Ads ${SITE_ADS_ID}`,
    hint: "Loaded in this replica's <head> only while ON. Also lets the lead form send its lead_form_submit event to GTM.",
    placeholder: "<script>/* Google Analytics / GTM code */</script>",
    // hasDefault: true,
  },
  {
    kind: "metaPixel",
    enabledKey: "meta_pixel_enabled",
    codeKey: "meta_pixel_code",
    title: "Meta Pixel",
    // ids: `Pixel ID ${SITE_META_PIXEL_ID}`,
    hint: "Loaded in this replica's <head> only while ON.",
    placeholder: "<script>/* Meta Pixel code */</script>",
    // hasDefault: true,
  },
  {
    kind: "conversionApi",
    enabledKey: "conversion_api_enabled",
    codeKey: "conversion_api_code",
    title: "Conversion API / external conversion integration",
    // ids: "No default: the website has no server-side Conversions API to copy",
    hint: "Paste only a browser-safe provider snippet (added at the end of <body>). Never paste access tokens or secrets here. A true server-to-server Meta Conversions API must be built in the backend.",
    placeholder: "<script>/* Browser-safe conversion integration code */</script>",
    // hasDefault: false,
  },
];

const STATE_TEXT = {
  off: () => "OFF: nothing from this integration loads on this replica.",
  // default: () => "ON with an empty box: the website's default (same IDs as the main site) is used.",

  none: () => "ON but the box is empty, so nothing loads. Paste your code to start tracking.",
  custom: () => "ON with your own code: your code is used instead of the default.",
  none: () => "ON but the box is empty and there is no default for this integration, so nothing loads.",
};

// function copyText(text) {
//   if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
//   return new Promise((resolve, reject) => {
//     const ta = document.createElement("textarea");
//     ta.value = text;
//     ta.style.position = "fixed";
//     ta.style.opacity = "0";
//     document.body.appendChild(ta);
//     ta.select();
//     try {
//       document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
//     } catch (e) {
//       reject(e);
//     } finally {
//       document.body.removeChild(ta);
//     }
//   });
// }

function getCurrentIds(kind, code) {
  const text = String(code || "").replace(/<!--[\s\S]*?-->/g, "");
  const find = (regex) => [...new Set(Array.from(text.matchAll(regex), (m) => m[1]))].join(", ") || "not found";

  if (kind === "metaPixel") {
    return `Pixel ID ${find(/fbq\(\s*['"]init['"]\s*,\s*['"](\d+)['"]/g)}`;
  }
  return `GTM ${find(/\b(GTM-[A-Z0-9]+)/g)} · GA4 ${find(/\b(G-[A-Z0-9]{6,})/g)} · Google Ads ${find(/\b(AW-\d+)/g)}`;
}

// function TrackingBox({ field, enabled, code, onToggle, onCode }) {
//   const [copied, setCopied] = useState(false);
//   const state = resolveTracking(field.kind, enabled, code);
//   const defaultCode = TRACKING_DEFAULTS[field.kind] || "";
//   const hasCustom = (code || "").trim() !== "";

//   const copyDefault = async () => {
//     try {
//       await copyText(defaultCode);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1500);
//     } catch {
//       window.alert("Could not copy automatically. Open \"View default snippet\" and copy it by hand.");
//     }
//   };

//   return (
//     <div className="lr-track">
//       <label className="lr-track-title">
//         <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
//       </label>
//       {/* <div className="lr-ids">{field.ids}</div> */}

//       {field.kind === "conversionApi" ? (
//   <div className="lr-ids">{field.ids}</div>
// ) : (
//   <>
//     <div className="lr-ids">Default: {field.ids}</div>
//     <div className="lr-ids" style={{ fontWeight: 700 }}>
//       Current: {state.source === "off" ? "Off (nothing loads)" : getCurrentIds(field.kind, state.code)}
//     </div>
//   </>
// )}
//       <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
//       <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
//       <textarea
//         disabled={!enabled}
//         value={code}
//         onChange={(e) => onCode(e.target.value)}
//         placeholder={field.hasDefault ? "Leave empty to use the website's default, or paste your own snippet to override it." : field.placeholder}
//       />
//       {field.hasDefault && (
//         <>
//           <div className="lr-actions" style={{ marginTop: 8 }}>
//             <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode(defaultCode)}>Insert default into box</button>
//             <button type="button" className="lr-btn ghost sm" onClick={copyDefault}>{copied ? "Copied" : "Copy default snippet"}</button>
//             {hasCustom && <button type="button" className="lr-btn ghost sm" disabled={!enabled} onClick={() => onCode("")}>Clear box (use default)</button>}
//           </div>
//           <details>
//             <summary>View default snippet</summary>
//             <pre className="lr-pre">{defaultCode}</pre>
//           </details>
//         </>
//       )}
//     </div>
//   );
// }

function TrackingBox({ field, enabled, code, onToggle, onCode }) {
  const state = resolveTracking(field.kind, enabled, code);

  return (
    <div className="lr-track">
      <label className="lr-track-title">
        <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} /> Enable {field.title}
      </label>
      {field.kind !== "conversionApi" && (
        <div className="lr-ids" style={{ fontWeight: 700 }}>
          Current: {state.source === "custom" ? getCurrentIds(field.kind, state.code) : "none"}
        </div>
      )}
      <div className={`lr-state ${state.source}`}>{STATE_TEXT[state.source]()}</div>
      <div className="lr-hint" style={{ margin: "0 0 6px" }}>{field.hint}</div>
      <textarea
        disabled={!enabled}
        value={code}
        onChange={(e) => onCode(e.target.value)}
        placeholder={field.placeholder}
      />
    </div>
  );
}

export default function LandingReplicasCmsPage() {
  const [replicas, setReplicas] = useState([]);
  const [thankYouReplicas, setThankYouReplicas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // landing replica being edited
  const [editingThankYou, setEditingThankYou] = useState(null); // thank-you replica being edited
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/landing-replica");
      setReplicas(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Could not load landing page replicas.") });
    }

    // Keep the landing-replica editor usable even if the separate thank-you endpoint is unavailable.
    try {
      const thankYouRes = await api.get("/thank-you-replica");
      setThankYouReplicas(Array.isArray(thankYouRes.data) ? thankYouRes.data : []);
    } catch (error) {
      setThankYouReplicas([]);
      setStatus((current) => current || { type: "err", text: errText(error, "Could not load thank-you page replicas.") });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEditor = (replica) => {
    setStatus(null);
    setEditingThankYou(null);
    setEditing({
      ...replica,
      thank_you_redirect_url: replica.thank_you_redirect_url || "",
      meta_title: replica.meta_title || "",
      meta_description: replica.meta_description || "",
      head_code: replica.head_code || "",
      body_code: replica.body_code || "",
      google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
      google_analytics_code: replica.google_analytics_code || "",
      meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
      meta_pixel_code: replica.meta_pixel_code || "",
      conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
      conversion_api_code: replica.conversion_api_code || "",
      whatsapp: replica.whatsapp || replica.phone || "",
      noindex: asBoolean(replica.noindex),
      is_active: asBoolean(replica.is_active),
      content: replica.content || {},
    });
    setTimeout(() => document.getElementById("lr-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const openThankYouEditor = (replica) => {
    setStatus(null);
    setEditing(null);
    setEditingThankYou({
      ...replica,
      meta_title: replica.meta_title || "",
      meta_description: replica.meta_description || "",
      head_code: replica.head_code || "",
      body_code: replica.body_code || "",
      google_analytics_enabled: asBoolean(replica.google_analytics_enabled),
      google_analytics_code: replica.google_analytics_code || "",
      meta_pixel_enabled: asBoolean(replica.meta_pixel_enabled),
      meta_pixel_code: replica.meta_pixel_code || "",
      conversion_api_enabled: asBoolean(replica.conversion_api_enabled),
      conversion_api_code: replica.conversion_api_code || "",
      whatsapp: replica.whatsapp || replica.phone || "",
      noindex: asBoolean(replica.noindex),
      is_active: asBoolean(replica.is_active),
      content: parseThankYouContent(replica.content),
    });
    setTimeout(() => document.getElementById("lr-thank-you-editor")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const create = async (source_page) => {
    setBusy(true);
    setStatus(null);
    try {
      const res = await api.post("/landing-replica", { source_page });
      await load();
      openEditor(res.data);
      setStatus({ type: "ok", text: `Replica created at /${res.data.slug}. Review the phone number and slug below, then press Save.` });
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Could not create the replica.") });
    } finally {
      setBusy(false);
    }
  };

  const createThankYouReplica = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const res = await api.post("/thank-you-replica", {});
      await load();
      openThankYouEditor(res.data);
      setStatus({ type: "ok", text: `Thank-you replica created at /${res.data.slug}. Review its URL, phone number and tracking settings, then save.` });
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Could not create the thank-you replica.") });
    } finally {
      setBusy(false);
    }
  };

  const removeThankYouReplica = async (replica) => {
    if (!window.confirm(`Delete the thank-you replica "${replica.name}" (/${replica.slug})? Landing replicas using this URL will have their redirect cleared.`)) return;
    setBusy(true);
    try {
      await api.delete(`/thank-you-replica/${replica.id}`);
      if (editingThankYou?.id === replica.id) setEditingThankYou(null);
      await load();
      setStatus({ type: "ok", text: "Thank-you replica deleted." });
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Could not delete the thank-you replica.") });
    } finally {
      setBusy(false);
    }
  };

  const setThankYou = (name, value) => setEditingThankYou((cur) => ({ ...cur, [name]: value }));
  const setThankYouContent = (name, value) => setEditingThankYou((cur) => ({
    ...cur,
    content: { ...parseThankYouContent(cur?.content), [name]: value },
  }));

  const saveThankYouReplica = async () => {
    if (!editingThankYou?.content?.buttonText?.trim()) {
      setStatus({ type: "err", text: "Thank-you button text is required." });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const body = {
        name: editingThankYou.name,
        slug: editingThankYou.slug,
        phone: editingThankYou.phone,
        whatsapp: editingThankYou.whatsapp,
        meta_title: editingThankYou.meta_title,
        meta_description: editingThankYou.meta_description,
        noindex: editingThankYou.noindex,
        is_active: editingThankYou.is_active,
        head_code: editingThankYou.head_code,
        body_code: editingThankYou.body_code,
        google_analytics_enabled: editingThankYou.google_analytics_enabled,
        google_analytics_code: editingThankYou.google_analytics_code,
        meta_pixel_enabled: editingThankYou.meta_pixel_enabled,
        meta_pixel_code: editingThankYou.meta_pixel_code,
        conversion_api_enabled: editingThankYou.conversion_api_enabled,
        conversion_api_code: editingThankYou.conversion_api_code,
        content: parseThankYouContent(editingThankYou.content),
      };
      const res = await api.patch(`/thank-you-replica/${editingThankYou.id}`, body);
      await load();
      openThankYouEditor(res.data);
      setStatus({ type: "ok", text: "Thank-you replica saved." });
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Thank-you replica save failed.") });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (replica) => {
    if (!window.confirm(`Delete the replica "${replica.name}" (/${replica.slug})? The original page is not affected.`)) return;
    try {
      await api.delete(`/landing-replica/${replica.id}`);
      if (editing?.id === replica.id) setEditing(null);
      await load();
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Could not delete the replica.") });
    }
  };

  const set = (name, value) => setEditing((cur) => ({ ...cur, [name]: value }));
  const setContent = (name, value) => setEditing((cur) => ({ ...cur, content: { ...cur.content, [name]: value } }));

  const uploadImage = async (key, file) => {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setStatus({ type: "err", text: `Image must be 1 MB or smaller (selected: ${Math.round(file.size / 1024)} KB).` });
      return;
    }
    const data = new FormData();
    data.append("image", file);
    try {
      const res = await api.post("/landing-replica/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
      setContent(`${key}_image`, res.data.url);
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Image upload failed.") });
    }
  };

  const save = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const body = {
        name: editing.name,
        slug: editing.slug,
        phone: editing.phone,
        whatsapp: editing.whatsapp,
        meta_title: editing.meta_title,
        meta_description: editing.meta_description,
        noindex: editing.noindex,
        is_active: editing.is_active,
        head_code: editing.head_code,
        body_code: editing.body_code,
        google_analytics_enabled: editing.google_analytics_enabled,
        google_analytics_code: editing.google_analytics_code,
        meta_pixel_enabled: editing.meta_pixel_enabled,
        meta_pixel_code: editing.meta_pixel_code,
        conversion_api_enabled: editing.conversion_api_enabled,
        conversion_api_code: editing.conversion_api_code,
        thank_you_redirect_url: editing.thank_you_redirect_url || "",
        ...(editing.source_page === "estimator-for-home" ? { content: editing.content } : {}),
      };
      const res = await api.patch(`/landing-replica/${editing.id}`, body);
      await load();
      openEditor(res.data);
      setStatus({ type: "ok", text: "Saved. The live replica updates within about 30 seconds." });
    } catch (error) {
      setStatus({ type: "err", text: errText(error, "Save failed.") });
    } finally {
      setBusy(false);
    }
  };

  const bySource = useMemo(() => {
    const map = {};
    replicas.forEach((r) => (map[r.source_page] = (map[r.source_page] || 0) + 1));
    return map;
  }, [replicas]);

  const isEstimator = editing?.source_page === "estimator-for-home";
  const slugPreview = `${origin}/${(editing?.slug || "").trim()}`;

  return (
    <AuthMainLayout>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="lr-shell">
        <h1>Landing Page Replicas</h1>
        <p className="lr-sub">
          Make an independent copy of one of the two landing pages with its own phone number, content, slug and tracking codes.
          The original pages are never changed by anything on this screen.
        </p>

        {status && <div className={`lr-msg ${status.type}`}>{status.text}</div>}

        <div className="lr-grid">
          {Object.entries(REPLICA_SOURCES).map(([key, info]) => (
            <div className="lr-card" key={key}>
              <h3>{info.label}</h3>
              <p>
                Original: <a href={`/${key}`} target="_blank" rel="noopener noreferrer">/{key}</a> · {bySource[key] || 0} replica(s).
                A new replica starts at <code>/{key}-{DEFAULT_SLUG_SUFFIX}</code> with {DEFAULT_REPLICA_PHONE} and no tracking codes.
              </p>
              <button className="lr-btn" disabled={busy} onClick={() => create(key)}>+ Create replica</button>
            </div>
          ))}
        </div>

        {loading ? <p>Loading…</p> : replicas.length === 0 ? <p className="lr-sub">No replicas yet.</p> : replicas.map((r) => (
          <div className="lr-row" key={r.id}>
            <div>
              <b>{r.name}<span className={`lr-badge ${r.is_active ? "" : "off"}`}>{r.is_active ? "Live" : "Hidden"}</span></b>
              <small>{REPLICA_SOURCES[r.source_page]?.label} · /{r.slug} · {r.phone}</small>
            </div>
            <div className="lr-actions">
              <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
              <button className="lr-btn ghost" onClick={() => openEditor(r)}>Edit</button>
              <button className="lr-btn danger" onClick={() => remove(r)}>Delete</button>
            </div>
          </div>
        ))}

        {editing && (
          <div className="lr-editor" id="lr-editor">
            <h2>Edit replica: {editing.name}</h2>

            <div className="lr-f">
              <div><label>Name (admin only)</label><input value={editing.name} onChange={(e) => set("name", e.target.value)} /></div>
              <div>
                <label>Slug (public URL)</label>
                <input value={editing.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
                <div className="lr-hint">Letters, numbers and hyphens only. Changing it never affects the original page.</div>
              </div>
              <div><label>Phone number (10 digits)</label><input value={editing.phone} onChange={(e) => set("phone", e.target.value)} inputMode="numeric" /></div>
              <div><label>WhatsApp number (10 digits)</label><input value={editing.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" /></div>
            </div>
            <div className="lr-hint">Public URL</div>
            <div className="lr-url">{slugPreview}</div>
            <div className="lr-hint">The phone number replaces every call / WhatsApp / location number on this replica only.</div>

            <h4>Thank-you page after form submission</h4>
            <div className="lr-track lr-thank-you-redirect">
              <label className="lr-track-title" htmlFor="lr-thank-you-redirect-url">
                Thank-you page URL
              </label>
              <div className="lr-hint" style={{ margin: "4px 0 10px" }}>
                Choose an existing page below or enter any internal path or full https:// URL in the large URL box.
              </div>
              <label htmlFor="lr-thank-you-redirect-preset">Choose an existing thank-you page</label>
              <select
                id="lr-thank-you-redirect-preset"
                value=""
                onChange={(e) => {
                  if (e.target.value) set("thank_you_redirect_url", e.target.value);
                }}
              >
                <option value="">Select a saved thank-you page…</option>
                <option value="/thank-you">Original Thank You page</option>
                {thankYouReplicas.filter((item) => asBoolean(item.is_active)).map((item) => (
                  <option key={item.id} value={`/${item.slug}`}>{item.name} (/{item.slug})</option>
                ))}
              </select>
              <label htmlFor="lr-thank-you-redirect-url" style={{ marginTop: 12 }}>
                Redirect URL
              </label>
              <textarea
                id="lr-thank-you-redirect-url"
                rows={3}
                value={editing.thank_you_redirect_url || ""}
                onChange={(e) => set("thank_you_redirect_url", e.target.value)}
                placeholder="Example: /thank-you or https://example.com/thank-you"
                spellCheck={false}
              />
              <div className="lr-hint" style={{ marginTop: 8 }}>
                After a successful form submission, visitors are redirected to this URL. Blank keeps the current success message on the landing page.
              </div>
            </div>

            <h4>Page content</h4>
            {!isEstimator ? (
              <>
                <p className="lr-hint" style={{ margin: "0 0 8px" }}>
                  This replica has its own copy of all headings, text, images and sections. Edit it in the full page editor
                  (it saves to this replica only, never to the original).
                </p>
                <a className="lr-btn" style={{ textDecoration: "none", display: "inline-block" }} target="_blank" rel="noopener noreferrer"
                  href={`/cms/design-your-dream-space?key=${encodeURIComponent(editing.content_key || "")}&slug=${encodeURIComponent(editing.slug)}`}>
                  Open content editor
                </a>
              </>
            ) : (
              <>
                <div className="lr-f">
                  <div><label>Page heading</label><input value={editing.content.heading || ""} onChange={(e) => setContent("heading", e.target.value)} /></div>
                  <div>
                    <label>Heading tag</label>
                    <select value={editing.content.heading_tag || "h3"} onChange={(e) => setContent("heading_tag", e.target.value)}>
                      {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                {CARDS.map((card) => (
                  <div key={card.key} style={{ marginTop: 14 }}>
                    <label style={{ fontWeight: 700 }}>{card.label}</label>
                    <div className="lr-f">
                      <div><label>Heading</label><input value={editing.content[`${card.key}_heading`] || ""} onChange={(e) => setContent(`${card.key}_heading`, e.target.value)} /></div>
                      <div>
                        <label>Heading tag</label>
                        <select value={editing.content[`${card.key}_heading_tag`] || "h5"} onChange={(e) => setContent(`${card.key}_heading_tag`, e.target.value)}>
                          {HEADING_TAGS.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div><label>Image alt text</label><input value={editing.content[`${card.key}_image_alt`] || ""} onChange={(e) => setContent(`${card.key}_image_alt`, e.target.value)} /></div>
                    </div>
                    <div className="lr-img">
                      {editing.content[`${card.key}_image`] ? <img src={editing.content[`${card.key}_image`]} alt="" /> : null}
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => uploadImage(card.key, e.target.files?.[0])} />
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 14 }}>
                  <label style={{ fontWeight: 700, fontSize: 12 }}>Extra content (HTML shown with the heading)</label>
                  <textarea value={editing.content.content || ""} onChange={(e) => setContent("content", e.target.value)} />
                </div>
              </>
            )}

            <h4>SEO</h4>
            <div className="lr-f">
              <div><label>Meta title</label><input value={editing.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></div>
              <div><label>Meta description</label><input value={editing.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></div>
            </div>
            <label style={{ display: "block", marginTop: 10 }}>
              <input type="checkbox" checked={editing.noindex} onChange={(e) => set("noindex", e.target.checked)} /> Ask search engines not to index this replica
              (recommended if the content is still the same as the original)
            </label>

            <h4>Tracking integrations (this replica only)</h4>
            <p className="lr-hint" style={{ margin: "0 0 12px" }}>
              All three are OFF by default, so a new replica loads no analytics, pixel or conversion code. Switch one ON and paste its code to start tracking. An empty box loads nothing. These settings
              never change tracking on the original pages or on other replicas.
            </p>
            {TRACKING_FIELDS.map((field) => (
              <TrackingBox
                key={field.kind}
                field={field}
                enabled={editing[field.enabledKey]}
                code={editing[field.codeKey]}
                onToggle={(value) => set(field.enabledKey, value)}
                onCode={(value) => set(field.codeKey, value)}
              />
            ))}
            <h4>Additional header / body codes (this replica only)</h4>
            <p className="lr-hint" style={{ margin: "0 0 8px" }}>
              Optional non-tracking custom code. Use the separate controls above for Google Analytics, Meta Pixel and Conversion API
              so each integration can be switched off independently.
            </p>
            <label className="lr-hint" style={{ fontWeight: 700 }}>Additional header code (added to &lt;head&gt;)</label>
            <textarea value={editing.head_code} onChange={(e) => set("head_code", e.target.value)} placeholder="<script>…</script>" />
            <label className="lr-hint" style={{ fontWeight: 700, marginTop: 10, display: "block" }}>Additional body code (added at the end of &lt;body&gt;)</label>
            <textarea value={editing.body_code} onChange={(e) => set("body_code", e.target.value)} placeholder="<noscript>…</noscript>" />

            <label style={{ display: "block", marginTop: 14 }}>
              <input type="checkbox" checked={editing.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Replica is live (untick to hide it; the URL then shows “page not found”)
            </label>

            <div className="lr-actions" style={{ marginTop: 18 }}>
              <button className="lr-btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save replica"}</button>
              <button className="lr-btn ghost" onClick={() => setEditing(null)}>Close</button>
            </div>
          </div>
        )}

        <section className="lr-section">
          <div className="d-flex justify-content-between align-items-start flex-wrap" style={{ gap: 12 }}>
            <div>
              <h2>Thank You Page Replicas</h2>
              <p className="lr-sub" style={{ marginBottom: 12 }}>
                Create independent thank-you pages here without opening a separate CMS page. Each replica has its own URL, phone number, content and tracking integrations.
              </p>
            </div>
            <button type="button" className="lr-btn" disabled={busy} onClick={createThankYouReplica}>+ Create Thank You Replica</button>
          </div>

          {thankYouReplicas.length === 0 ? (
            <p className="lr-sub">No thank-you replicas yet.</p>
          ) : thankYouReplicas.map((r) => (
            <div className="lr-row" key={r.id}>
              <div>
                <b>{r.name}<span className={`lr-badge ${asBoolean(r.is_active) ? "" : "off"}`}>{asBoolean(r.is_active) ? "Live" : "Hidden"}</span></b>
                <small>/{r.slug} · {r.phone}</small>
              </div>
              <div className="lr-actions">
                <a className="lr-btn ghost" style={{ textDecoration: "none" }} href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>
                <button type="button" className="lr-btn ghost" onClick={() => openThankYouEditor(r)}>Edit</button>
                <button type="button" className="lr-btn danger" disabled={busy} onClick={() => removeThankYouReplica(r)}>Delete</button>
              </div>
            </div>
          ))}

          {editingThankYou && (
            <div className="lr-ty-editor" id="lr-thank-you-editor">
              <h3>Edit thank-you replica: {editingThankYou.name}</h3>
              <div className="lr-f">
                <div><label>Name (admin only)</label><input value={editingThankYou.name || ""} onChange={(e) => setThankYou("name", e.target.value)} /></div>
                <div>
                  <label>Slug (public URL)</label>
                  <input value={editingThankYou.slug || ""} onChange={(e) => setThankYou("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} />
                  <div className="lr-hint">Public URL: {origin}/{editingThankYou.slug || ""}</div>
                </div>
                <div><label>Phone number (10 digits)</label><input value={editingThankYou.phone || ""} onChange={(e) => setThankYou("phone", e.target.value)} inputMode="numeric" /></div>
                <div><label>WhatsApp number (10 digits)</label><input value={editingThankYou.whatsapp || ""} onChange={(e) => setThankYou("whatsapp", e.target.value)} inputMode="numeric" /></div>
              </div>

              <h4>Page content</h4>
              <div className="lr-hint" style={{ marginBottom: 8 }}>Edit the thank-you message and optional image. This content is stored only on this replica, not on the original Thank You page.</div>
              <GrapesEditorComponent
                pageData={parseThankYouContent(editingThankYou.content).content}
                setPageData={(value) => setThankYouContent("content", value)}
              />
              <div className="lr-f" style={{ marginTop: 14 }}>
                <div><label>Button text</label><input value={editingThankYou.content?.buttonText || ""} onChange={(e) => setThankYouContent("buttonText", e.target.value)} /></div>
                <div><label>Button URL</label><input value={editingThankYou.content?.buttonUrl || "/"} onChange={(e) => setThankYouContent("buttonUrl", e.target.value)} placeholder="/ or https://example.com" /></div>
                <div><label>Button background color</label><input type="color" value={editingThankYou.content?.buttonBgColor || "#ff914d"} onChange={(e) => setThankYouContent("buttonBgColor", e.target.value)} /></div>
                <div><label>Button text color</label><input type="color" value={editingThankYou.content?.buttonTextColor || "#ffffff"} onChange={(e) => setThankYouContent("buttonTextColor", e.target.value)} /></div>
                <div><label>Button font size (px)</label><input type="number" min="10" max="48" value={editingThankYou.content?.buttonFontSize || 16} onChange={(e) => setThankYouContent("buttonFontSize", e.target.value)} /></div>
                <div style={{ display: "flex", alignItems: "end", paddingBottom: 8 }}>
                  <label style={{ margin: 0 }}><input type="checkbox" checked={asBoolean(editingThankYou.content?.buttonNewTab)} onChange={(e) => setThankYouContent("buttonNewTab", e.target.checked)} /> Open button URL in a new tab</label>
                </div>
              </div>

              <h4>SEO</h4>
              <div className="lr-f">
                <div><label>Meta title</label><input value={editingThankYou.meta_title} onChange={(e) => setThankYou("meta_title", e.target.value)} /></div>
                <div><label>Meta description</label><input value={editingThankYou.meta_description} onChange={(e) => setThankYou("meta_description", e.target.value)} /></div>
              </div>
              <label style={{ display: "block", marginTop: 10 }}><input type="checkbox" checked={editingThankYou.noindex} onChange={(e) => setThankYou("noindex", e.target.checked)} /> Prevent search engines from indexing this thank-you replica (recommended)</label>

              <h4>Tracking integrations (this replica only)</h4>
              <p className="lr-hint" style={{ margin: "0 0 12px" }}>All tracking integrations are OFF by default. Enable one and paste its code to start tracking. An empty box loads nothing. Conversion API must use browser-safe code only; never paste server-side secrets or access tokens.</p>
              {TRACKING_FIELDS.map((field) => (
                <TrackingBox
                  key={`thank-you-${field.kind}`}
                  field={field}
                  enabled={editingThankYou[field.enabledKey]}
                  code={editingThankYou[field.codeKey]}
                  onToggle={(value) => setThankYou(field.enabledKey, value)}
                  onCode={(value) => setThankYou(field.codeKey, value)}
                />
              ))}
              <h4>Additional header / body codes (this replica only)</h4>
              <p className="lr-hint" style={{ margin: "0 0 12px" }}>
                Optional custom code for this thank-you replica only. Header code is added inside the page&apos;s &lt;head&gt;; body code is added at the end of &lt;body&gt;.
              </p>
              <div className="lr-track">
                <label className="lr-track-title">Additional header code (added to &lt;head&gt;)</label>
                <div className="lr-hint" style={{ margin: "4px 0 8px" }}>
                  Add custom styles, verification tags, or other scripts that should load in this replica&apos;s head.
                </div>
                <textarea
                  value={editingThankYou.head_code || ""}
                  onChange={(e) => setThankYou("head_code", e.target.value)}
                  placeholder="<script>…</script>"
                />
              </div>
              <div className="lr-track">
                <label className="lr-track-title">Additional body code (added at the end of &lt;body&gt;)</label>
                <div className="lr-hint" style={{ margin: "4px 0 8px" }}>
                  Add custom scripts or noscript tags that should load at the end of this replica&apos;s body.
                </div>
                <textarea
                  value={editingThankYou.body_code || ""}
                  onChange={(e) => setThankYou("body_code", e.target.value)}
                  placeholder="<noscript>…</noscript>"
                />
              </div>

              <label style={{ display: "block", marginTop: 14 }}><input type="checkbox" checked={editingThankYou.is_active} onChange={(e) => setThankYou("is_active", e.target.checked)} /> Thank-you replica is live</label>
              <div className="lr-actions" style={{ marginTop: 18 }}>
                <button type="button" className="lr-btn" disabled={busy} onClick={saveThankYouReplica}>{busy ? "Saving…" : "Save thank-you replica"}</button>
                <button type="button" className="lr-btn ghost" onClick={() => setEditingThankYou(null)}>Close</button>
              </div>
            </div>
          )}
        </section>
      </div>
    </AuthMainLayout>
  );
}
