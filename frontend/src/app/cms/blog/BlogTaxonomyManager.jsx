// "use client";
// import React, { useCallback, useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import api from "@/utils/api";
// import { toast } from "react-toastify";

// const blankCategory = { name: "", slug: "", h1: "", intro: "", meta_title: "", meta_description: "", sort_order: 0 };
// const blankAuthor = { name: "", designation: "", bio: "", photo_alt: "" };

// export default function BlogTaxonomyManager() {
//   const authToken = useSelector((state) => state.auth.authToken);
//   const [tab, setTab] = useState("categories");
//   const [categories, setCategories] = useState([]);
//   const [tags, setTags] = useState([]);
//   const [authors, setAuthors] = useState([]);
//   const [categoryForm, setCategoryForm] = useState(blankCategory);
//   const [tagName, setTagName] = useState("");
//   const [authorForm, setAuthorForm] = useState(blankAuthor);
//   const [photo, setPhoto] = useState(null);
//   const [editing, setEditing] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [listingPages, setListingPages] = useState([]);
//   const [allPosts, setAllPosts] = useState([]);
//   const [savingPages, setSavingPages] = useState(false);
//   const headers = { Authorization: `Bearer ${authToken}` };

//   const load = useCallback(async () => {
//     try {
//       setLoading(true);
//       const [c, t, a, lc, ap] = await Promise.all([
//         api.get("/blog-taxonomy/categories"), api.get("/blog-taxonomy/tags"), api.get("/blog-taxonomy/authors"),
//         api.get("/cms-blog/listing-config", { headers }).catch(() => ({ data: [] })), api.get("/cms-blog/all", { headers }).catch(() => ({ data: [] })),
//       ]);
//       setListingPages(Array.isArray(lc.data) ? lc.data.map((p) => ({ page_number: p.page_number, show_all: !!p.show_all, post_ids: p.post_ids || [] })) : []);
//       setAllPosts(Array.isArray(ap.data) ? ap.data.filter((b) => String(b.status).toLowerCase() === "published") : []);
//       setCategories(Array.isArray(c.data) ? c.data : []);
//       setTags(Array.isArray(t.data) ? t.data : []);
//       setAuthors(Array.isArray(a.data) ? a.data : []);
//     } catch (error) { toast.error(error.response?.data?.message || "Unable to load blog taxonomy."); }
//     finally { setLoading(false); }
//   }, [authToken]);
//   useEffect(() => { load(); }, [load]);

//   const saveCategory = async (event) => {
//     event.preventDefault();
//     try {
//       if (editing?.type === "category") await api.patch(`/blog-taxonomy/categories/${editing.id}`, categoryForm, { headers });
//       else await api.post("/blog-taxonomy/categories", categoryForm, { headers });
//       toast.success("Category saved."); setCategoryForm(blankCategory); setEditing(null); load();
//     } catch (error) { toast.error(error.response?.data?.message || "Unable to save category."); }
//   };
//   const saveTag = async (event) => {
//     event.preventDefault();
//     try {
//       const body = { name: tagName };
//       if (editing?.type === "tag") await api.patch(`/blog-taxonomy/tags/${editing.id}`, body, { headers });
//       else await api.post("/blog-taxonomy/tags", body, { headers });
//       toast.success("Tag saved."); setTagName(""); setEditing(null); load();
//     } catch (error) { toast.error(error.response?.data?.message || "Unable to save tag."); }
//   };
//   const saveAuthor = async (event) => {
//     event.preventDefault();
//     try {
//       const body = new FormData();
//       Object.entries(authorForm).forEach(([key, value]) => body.append(key, value || ""));
//       if (photo) body.append("photo", photo);
//       if (editing?.type === "author") await api.patch(`/blog-taxonomy/authors/${editing.id}`, body, { headers: { ...headers, "Content-Type": "multipart/form-data" } });
//       else await api.post("/blog-taxonomy/authors", body, { headers: { ...headers, "Content-Type": "multipart/form-data" } });
//       toast.success("Author profile saved."); setAuthorForm(blankAuthor); setPhoto(null); setEditing(null); load();
//     } catch (error) { toast.error(error.response?.data?.message || "Unable to save author."); }
//   };
//   const remove = async (type, item) => {
//     if (!window.confirm(`Delete ${type} "${item.name}"?`)) return;
//     try { await api.delete(`/blog-taxonomy/${type === "category" ? "categories" : `${type}s`}/${item.id}`, { headers }); toast.success(`${type} deleted.`); load(); }
//     catch (error) { toast.error(error.response?.data?.message || `Unable to delete ${type}.`); }
//   };
//   const addListingPage = () => {
//     const used = new Set(listingPages.map((p) => Number(p.page_number)));
//     let next = 1; while (used.has(next)) next += 1;
//     setListingPages([...listingPages, { page_number: next, show_all: false, post_ids: [] }]);
//   };
//   const updateListingPage = (index, patch) => setListingPages(listingPages.map((p, i) => (i === index ? { ...p, ...patch } : p)));
//   const removeListingPage = (index) => setListingPages(listingPages.filter((_, i) => i !== index));
//   const togglePagePost = (index, id) => {
//     const current = listingPages[index].post_ids || [];
//     updateListingPage(index, { post_ids: current.includes(id) ? current.filter((x) => x !== id) : [...current, id] });
//   };
//   const saveListingPages = async () => {
//     try {
//       setSavingPages(true);
//       const pages = listingPages.map((p) => ({ page_number: Number(p.page_number), show_all: !!p.show_all, post_ids: p.show_all ? [] : p.post_ids }));
//       const res = await api.post("/cms-blog/listing-config", { pages }, { headers });
//       setListingPages(Array.isArray(res.data) ? res.data : pages);
//       toast.success("Blog pages saved.");
//     } catch (error) { toast.error(error.response?.data?.message || "Unable to save blog pages."); }
//     finally { setSavingPages(false); }
//   };
//   const editCategory = (item) => { setEditing({ type: "category", id: item.id }); setCategoryForm({ ...blankCategory, ...item }); setTab("categories"); };
//   const editTag = (item) => { setEditing({ type: "tag", id: item.id }); setTagName(item.name); setTab("tags"); };
//   const editAuthor = (item) => { setEditing({ type: "author", id: item.id }); setAuthorForm({ name: item.name || "", designation: item.designation || "", bio: item.bio || "", photo_alt: item.photo_alt || "" }); setPhoto(null); setTab("authors"); };

//   return <div className="container-fluid py-4">
//       <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
//         <div><h1 className="h3 mb-1">Blog Categories, Tags &amp; Authors</h1><p className="text-muted mb-0">Manage the taxonomy and author profiles used by blog posts.</p></div>
//       </div>
//       <div className="btn-group mb-4" role="group" aria-label="Taxonomy sections">
//         {["categories", "tags", "authors", "pages"].map((item) => <button key={item} type="button" className={`btn ${tab === item ? "btn-dark" : "btn-outline-dark"}`} onClick={() => { setTab(item); setEditing(null); }}>{item === "pages" ? "Blog Pages" : item[0].toUpperCase() + item.slice(1)}</button>)}
//       </div>
//       {tab === "categories" && <div className="row g-4">
//         <div className="col-xl-5"><form className="card card-body" onSubmit={saveCategory}>
//           <h2 className="h5">{editing?.type === "category" ? "Rename / Edit Category" : "Create Category"}</h2>
//           <label className="form-label">Category name *</label><input className="form-control mb-3" required value={categoryForm.name} onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })} />
//           <label className="form-label">URL slug</label><input className="form-control mb-3" value={categoryForm.slug} onChange={e => setCategoryForm({ ...categoryForm, slug: e.target.value })} placeholder="Generated from name when blank" />
//           <label className="form-label">Category H1</label><input className="form-control mb-3" value={categoryForm.h1 || ""} onChange={e => setCategoryForm({ ...categoryForm, h1: e.target.value })} />
//           <label className="form-label">Short intro</label><textarea className="form-control mb-3" rows="3" value={categoryForm.intro || ""} onChange={e => setCategoryForm({ ...categoryForm, intro: e.target.value })} />
//           <label className="form-label">Meta title</label><input className="form-control mb-3" value={categoryForm.meta_title || ""} onChange={e => setCategoryForm({ ...categoryForm, meta_title: e.target.value })} />
//           <label className="form-label">Meta description</label><textarea className="form-control mb-3" rows="2" value={categoryForm.meta_description || ""} onChange={e => setCategoryForm({ ...categoryForm, meta_description: e.target.value })} />
//           <label className="form-label">Sort order</label><input type="number" className="form-control mb-3" value={categoryForm.sort_order ?? 0} onChange={e => setCategoryForm({ ...categoryForm, sort_order: e.target.value })} />
//           <div className="d-flex gap-2"><button className="btn btn-primary" type="submit">Save Category</button><button className="btn btn-outline-secondary" type="button" onClick={() => { setCategoryForm(blankCategory); setEditing(null); }}>Clear</button></div>
//         </form></div>
//         <div className="col-xl-7"><div className="card card-body"><h2 className="h5">Existing Categories</h2>{loading ? "Loading..." : categories.length ? <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Name</th><th>Slug</th><th>Actions</th></tr></thead><tbody>{categories.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.slug}</td><td><button className="btn btn-sm btn-outline-primary me-2" onClick={() => editCategory(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove("category", item)}>Delete</button></td></tr>)}</tbody></table></div> : <p className="text-muted">No categories created yet.</p>}</div></div>
//       </div>}
//       {tab === "tags" && <div className="row g-4"><div className="col-xl-5"><form className="card card-body" onSubmit={saveTag}><h2 className="h5">{editing?.type === "tag" ? "Rename Tag" : "Create Tag"}</h2><label className="form-label">Tag name *</label><input className="form-control mb-3" required value={tagName} onChange={e => setTagName(e.target.value)} /><div className="d-flex gap-2"><button className="btn btn-primary">Save Tag</button><button type="button" className="btn btn-outline-secondary" onClick={() => { setTagName(""); setEditing(null); }}>Clear</button></div></form></div><div className="col-xl-7"><div className="card card-body"><h2 className="h5">Existing Tags</h2><div className="d-flex flex-wrap gap-2">{tags.map(item => <span key={item.id} className="badge bg-light text-dark border p-2">{item.name} <button className="btn btn-sm p-0 ms-2" onClick={() => editTag(item)}>Edit</button> <button className="btn btn-sm p-0 text-danger" onClick={() => remove("tag", item)}>×</button></span>)}</div>{!tags.length && <p className="text-muted">No tags created yet.</p>}</div></div></div>}
//       {tab === "authors" && <div className="row g-4"><div className="col-xl-5"><form className="card card-body" onSubmit={saveAuthor}><h2 className="h5">{editing?.type === "author" ? "Edit Author Profile" : "Create Author Profile"}</h2><label className="form-label">Name *</label><input required className="form-control mb-3" value={authorForm.name} onChange={e => setAuthorForm({ ...authorForm, name: e.target.value })} /><label className="form-label">Designation</label><input required={!editing} className="form-control mb-3" value={authorForm.designation} onChange={e => setAuthorForm({ ...authorForm, designation: e.target.value })} /><label className="form-label">Short bio</label><textarea required={!editing} rows="4" className="form-control mb-3" value={authorForm.bio} onChange={e => setAuthorForm({ ...authorForm, bio: e.target.value })} /><label className="form-label">Photo</label><input type="file" accept="image/*" required={!editing} className="form-control mb-3" onChange={e => setPhoto(e.target.files?.[0] || null)} /><label className="form-label">Photo alt text</label><input required={!!photo} className="form-control mb-3" value={authorForm.photo_alt} onChange={e => setAuthorForm({ ...authorForm, photo_alt: e.target.value })} /><div className="d-flex gap-2"><button className="btn btn-primary">Save Author</button><button type="button" className="btn btn-outline-secondary" onClick={() => { setAuthorForm(blankAuthor); setPhoto(null); setEditing(null); }}>Clear</button></div></form></div><div className="col-xl-7"><div className="card card-body"><h2 className="h5">Author Profiles</h2>{authors.map(item => <div key={item.id} className="d-flex align-items-center gap-3 border-bottom py-3">{item.photo && <img src={/^https?:\/\//i.test(item.photo) ? item.photo : `${process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in"}/uploads/blog/${item.photo}`} alt={item.photo_alt || item.name} width="64" height="64" style={{ borderRadius: "50%", objectFit: "cover" }} />}<div className="flex-grow-1"><strong>{item.name}</strong><div className="small text-muted">{item.designation}</div><div className="small">{item.bio}</div></div><button className="btn btn-sm btn-outline-primary" onClick={() => editAuthor(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove("author", item)}>Delete</button></div>)}{!authors.length && <p className="text-muted">No author profiles created yet.</p>}</div></div></div>}
//       {tab === "pages" && <div className="card card-body">
//         <h2 className="h5">Blog listing pages (/blog?page=1, 2, ...)</h2>
//         <p className="text-muted">Only the pages added here exist on the website. Any other page number (for example page=99 or page=100) shows a 404 page. If no page is added, /blog shows all blogs on page 1.</p>
//         {listingPages.length === 0 && <p className="text-muted">No pages added yet.</p>}
//         {listingPages.map((pg, index) => <div key={index} className="border rounded p-3 mb-3">
//           <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
//             <label className="mb-0 fw-semibold">Page number</label>
//             <input type="number" min="1" max="9999" className="form-control" style={{ width: 110 }} value={pg.page_number} onChange={(e) => updateListingPage(index, { page_number: e.target.value })} />
//             <div className="form-check mb-0"><input id={`all-${index}`} type="checkbox" className="form-check-input" checked={pg.show_all} onChange={(e) => updateListingPage(index, { show_all: e.target.checked })} /><label htmlFor={`all-${index}`} className="form-check-label">Show all blogs on this page</label></div>
//             <span className="small text-muted ms-auto">{pg.show_all ? "All published blogs" : `${pg.post_ids.length} selected`}</span>
//             <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeListingPage(index)}>Remove page</button>
//           </div>
//           {!pg.show_all && <div style={{ maxHeight: 260, overflowY: "auto" }} className="border rounded p-2">
//             {allPosts.filter((post) => !listingPages.some((other, otherIndex) => otherIndex !== index && !other.show_all && (other.post_ids || []).includes(post.id))).map((post) => <div key={post.id} className="form-check"><input id={`p${index}-${post.id}`} type="checkbox" className="form-check-input" checked={pg.post_ids.includes(post.id)} onChange={() => togglePagePost(index, post.id)} /><label htmlFor={`p${index}-${post.id}`} className="form-check-label">{post.title}{post.category_name ? ` (${post.category_name})` : ""}</label></div>)}
//             {!allPosts.length && <p className="text-muted mb-0">No published blogs available.</p>}
//             <p className="small text-muted mt-2 mb-0">Blogs already selected on another page are hidden here.</p>
//           </div>}
//         </div>)}
//         <div className="d-flex gap-2"><button type="button" className="btn btn-outline-dark" onClick={addListingPage}>Add page</button><button type="button" className="btn btn-primary" disabled={savingPages} onClick={saveListingPages}>{savingPages ? "Saving..." : "Save blog pages"}</button></div>
//       </div>}
//   </div>;
// }




"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "@/utils/api";
import { toast } from "react-toastify";

const blankCategory = { name: "", slug: "", h1: "", intro: "", meta_title: "", meta_description: "", sort_order: 0 };
const blankAuthor = { name: "", designation: "", bio: "", photo_alt: "" };

// Same order as the website: publish date, or the date added when there is no publish date.
const blogTime = (blog) => new Date(blog.published_on || blog.created_at).getTime() || 0;
const newestFirst = (a, b) => blogTime(b) - blogTime(a) || b.id - a.id;

export default function BlogTaxonomyManager() {
  const authToken = useSelector((state) => state.auth.authToken);
  const [tab, setTab] = useState("categories");
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categoryForm, setCategoryForm] = useState(blankCategory);
  const [tagName, setTagName] = useState("");
  const [authorForm, setAuthorForm] = useState(blankAuthor);
  const [photo, setPhoto] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listingPages, setListingPages] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [savingPages, setSavingPages] = useState(false);
  const headers = { Authorization: `Bearer ${authToken}` };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [c, t, a, lc, ap] = await Promise.all([
        api.get("/blog-taxonomy/categories"), api.get("/blog-taxonomy/tags"), api.get("/blog-taxonomy/authors"),
        api.get("/cms-blog/listing-config", { headers }).catch(() => ({ data: [] })), api.get("/cms-blog/all", { headers }).catch(() => ({ data: [] })),
      ]);
      setListingPages(Array.isArray(lc.data) ? lc.data.map((p) => ({ page_number: p.page_number, show_all: !!p.show_all, post_ids: p.post_ids || [] })) : []);
      setAllPosts(Array.isArray(ap.data) ? ap.data.filter((b) => String(b.status).toLowerCase() === "published").sort(newestFirst) : []);
      setCategories(Array.isArray(c.data) ? c.data : []);
      setTags(Array.isArray(t.data) ? t.data : []);
      setAuthors(Array.isArray(a.data) ? a.data : []);
    } catch (error) { toast.error(error.response?.data?.message || "Unable to load blog taxonomy."); }
    finally { setLoading(false); }
  }, [authToken]);
  useEffect(() => { load(); }, [load]);

  const saveCategory = async (event) => {
    event.preventDefault();
    try {
      if (editing?.type === "category") await api.patch(`/blog-taxonomy/categories/${editing.id}`, categoryForm, { headers });
      else await api.post("/blog-taxonomy/categories", categoryForm, { headers });
      toast.success("Category saved."); setCategoryForm(blankCategory); setEditing(null); load();
    } catch (error) { toast.error(error.response?.data?.message || "Unable to save category."); }
  };
  const saveTag = async (event) => {
    event.preventDefault();
    try {
      const body = { name: tagName };
      if (editing?.type === "tag") await api.patch(`/blog-taxonomy/tags/${editing.id}`, body, { headers });
      else await api.post("/blog-taxonomy/tags", body, { headers });
      toast.success("Tag saved."); setTagName(""); setEditing(null); load();
    } catch (error) { toast.error(error.response?.data?.message || "Unable to save tag."); }
  };
  const saveAuthor = async (event) => {
    event.preventDefault();
    try {
      const body = new FormData();
      Object.entries(authorForm).forEach(([key, value]) => body.append(key, value || ""));
      if (photo) body.append("photo", photo);
      if (editing?.type === "author") await api.patch(`/blog-taxonomy/authors/${editing.id}`, body, { headers: { ...headers, "Content-Type": "multipart/form-data" } });
      else await api.post("/blog-taxonomy/authors", body, { headers: { ...headers, "Content-Type": "multipart/form-data" } });
      toast.success("Author profile saved."); setAuthorForm(blankAuthor); setPhoto(null); setEditing(null); load();
    } catch (error) { toast.error(error.response?.data?.message || "Unable to save author."); }
  };
  const remove = async (type, item) => {
    if (!window.confirm(`Delete ${type} "${item.name}"?`)) return;
    try { await api.delete(`/blog-taxonomy/${type === "category" ? "categories" : `${type}s`}/${item.id}`, { headers }); toast.success(`${type} deleted.`); load(); }
    catch (error) { toast.error(error.response?.data?.message || `Unable to delete ${type}.`); }
  };
  const addListingPage = () => {
    const used = new Set(listingPages.map((p) => Number(p.page_number)));
    let next = 1; while (used.has(next)) next += 1;
    setListingPages([...listingPages, { page_number: next, show_all: false, post_ids: [] }]);
  };
  const updateListingPage = (index, patch) => setListingPages(listingPages.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  const removeListingPage = (index) => setListingPages(listingPages.filter((_, i) => i !== index));
  const togglePagePost = (index, id) => {
    const current = listingPages[index].post_ids || [];
    updateListingPage(index, { post_ids: current.includes(id) ? current.filter((x) => x !== id) : [...current, id] });
  };
  // Lowest page number is the "first" page: it shows all blogs, any later page shows the rest.
  const firstPageNumber = Math.min(...listingPages.map((p) => Number(p.page_number) || Infinity));
  const allPageIndex = listingPages.findIndex((p) => p.show_all);
  const firstShowsAll = allPageIndex !== -1 && Number(listingPages[allPageIndex].page_number) === firstPageNumber;
  const pagesUsing = (id, index) => listingPages.filter((p, i) => i !== index && !p.show_all && (p.post_ids || []).includes(id));
  const saveListingPages = async () => {
    try {
      setSavingPages(true);
      const pages = listingPages.map((p) => ({ page_number: Number(p.page_number), show_all: !!p.show_all, post_ids: p.show_all ? [] : p.post_ids }));
      const res = await api.post("/cms-blog/listing-config", { pages, known_ids: allPosts.map((post) => post.id) }, { headers });
      setListingPages(Array.isArray(res.data) ? res.data : pages);
      toast.success("Blog pages saved.");
    } catch (error) { toast.error(error.response?.data?.message || "Unable to save blog pages."); }
    finally { setSavingPages(false); }
  };
  const editCategory = (item) => { setEditing({ type: "category", id: item.id }); setCategoryForm({ ...blankCategory, ...item }); setTab("categories"); };
  const editTag = (item) => { setEditing({ type: "tag", id: item.id }); setTagName(item.name); setTab("tags"); };
  const editAuthor = (item) => { setEditing({ type: "author", id: item.id }); setAuthorForm({ name: item.name || "", designation: item.designation || "", bio: item.bio || "", photo_alt: item.photo_alt || "" }); setPhoto(null); setTab("authors"); };

  return <div className="container-fluid py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div><h1 className="h3 mb-1">Blog Categories, Tags &amp; Authors</h1><p className="text-muted mb-0">Manage the taxonomy and author profiles used by blog posts.</p></div>
      </div>
      <div className="btn-group mb-4" role="group" aria-label="Taxonomy sections">
        {["categories", "tags", "authors", "pages"].map((item) => <button key={item} type="button" className={`btn ${tab === item ? "btn-dark" : "btn-outline-dark"}`} onClick={() => { setTab(item); setEditing(null); }}>{item === "pages" ? "Blog Pages" : item[0].toUpperCase() + item.slice(1)}</button>)}
      </div>
      {tab === "categories" && <div className="row g-4">
        <div className="col-xl-5"><form className="card card-body" onSubmit={saveCategory}>
          <h2 className="h5">{editing?.type === "category" ? "Rename / Edit Category" : "Create Category"}</h2>
          <label className="form-label">Category name *</label><input className="form-control mb-3" required value={categoryForm.name} onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })} />
          <label className="form-label">URL slug</label><input className="form-control mb-3" value={categoryForm.slug} onChange={e => setCategoryForm({ ...categoryForm, slug: e.target.value })} placeholder="Generated from name when blank" />
          <label className="form-label">Category H1</label><input className="form-control mb-3" value={categoryForm.h1 || ""} onChange={e => setCategoryForm({ ...categoryForm, h1: e.target.value })} />
          <label className="form-label">Short intro</label><textarea className="form-control mb-3" rows="3" value={categoryForm.intro || ""} onChange={e => setCategoryForm({ ...categoryForm, intro: e.target.value })} />
          <label className="form-label">Meta title</label><input className="form-control mb-3" value={categoryForm.meta_title || ""} onChange={e => setCategoryForm({ ...categoryForm, meta_title: e.target.value })} />
          <label className="form-label">Meta description</label><textarea className="form-control mb-3" rows="2" value={categoryForm.meta_description || ""} onChange={e => setCategoryForm({ ...categoryForm, meta_description: e.target.value })} />
          <label className="form-label">Sort order</label><input type="number" className="form-control mb-3" value={categoryForm.sort_order ?? 0} onChange={e => setCategoryForm({ ...categoryForm, sort_order: e.target.value })} />
          <div className="d-flex gap-2"><button className="btn btn-primary" type="submit">Save Category</button><button className="btn btn-outline-secondary" type="button" onClick={() => { setCategoryForm(blankCategory); setEditing(null); }}>Clear</button></div>
        </form></div>
        <div className="col-xl-7"><div className="card card-body"><h2 className="h5">Existing Categories</h2>{loading ? "Loading..." : categories.length ? <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Name</th><th>Slug</th><th>Actions</th></tr></thead><tbody>{categories.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.slug}</td><td><button className="btn btn-sm btn-outline-primary me-2" onClick={() => editCategory(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove("category", item)}>Delete</button></td></tr>)}</tbody></table></div> : <p className="text-muted">No categories created yet.</p>}</div></div>
      </div>}
      {tab === "tags" && <div className="row g-4"><div className="col-xl-5"><form className="card card-body" onSubmit={saveTag}><h2 className="h5">{editing?.type === "tag" ? "Rename Tag" : "Create Tag"}</h2><label className="form-label">Tag name *</label><input className="form-control mb-3" required value={tagName} onChange={e => setTagName(e.target.value)} /><div className="d-flex gap-2"><button className="btn btn-primary">Save Tag</button><button type="button" className="btn btn-outline-secondary" onClick={() => { setTagName(""); setEditing(null); }}>Clear</button></div></form></div><div className="col-xl-7"><div className="card card-body"><h2 className="h5">Existing Tags</h2><div className="d-flex flex-wrap gap-2">{tags.map(item => <span key={item.id} className="badge bg-light text-dark border p-2">{item.name} <button className="btn btn-sm p-0 ms-2" onClick={() => editTag(item)}>Edit</button> <button className="btn btn-sm p-0 text-danger" onClick={() => remove("tag", item)}>×</button></span>)}</div>{!tags.length && <p className="text-muted">No tags created yet.</p>}</div></div></div>}
      {tab === "authors" && <div className="row g-4"><div className="col-xl-5"><form className="card card-body" onSubmit={saveAuthor}><h2 className="h5">{editing?.type === "author" ? "Edit Author Profile" : "Create Author Profile"}</h2><label className="form-label">Name *</label><input required className="form-control mb-3" value={authorForm.name} onChange={e => setAuthorForm({ ...authorForm, name: e.target.value })} /><label className="form-label">Designation</label><input required={!editing} className="form-control mb-3" value={authorForm.designation} onChange={e => setAuthorForm({ ...authorForm, designation: e.target.value })} /><label className="form-label">Short bio</label><textarea required={!editing} rows="4" className="form-control mb-3" value={authorForm.bio} onChange={e => setAuthorForm({ ...authorForm, bio: e.target.value })} /><label className="form-label">Photo</label><input type="file" accept="image/*" required={!editing} className="form-control mb-3" onChange={e => setPhoto(e.target.files?.[0] || null)} /><label className="form-label">Photo alt text</label><input required={!!photo} className="form-control mb-3" value={authorForm.photo_alt} onChange={e => setAuthorForm({ ...authorForm, photo_alt: e.target.value })} /><div className="d-flex gap-2"><button className="btn btn-primary">Save Author</button><button type="button" className="btn btn-outline-secondary" onClick={() => { setAuthorForm(blankAuthor); setPhoto(null); setEditing(null); }}>Clear</button></div></form></div><div className="col-xl-7"><div className="card card-body"><h2 className="h5">Author Profiles</h2>{authors.map(item => <div key={item.id} className="d-flex align-items-center gap-3 border-bottom py-3">{item.photo && <img src={/^https?:\/\//i.test(item.photo) ? item.photo : `${process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in"}/uploads/blog/${item.photo}`} alt={item.photo_alt || item.name} width="64" height="64" style={{ borderRadius: "50%", objectFit: "cover" }} />}<div className="flex-grow-1"><strong>{item.name}</strong><div className="small text-muted">{item.designation}</div><div className="small">{item.bio}</div></div><button className="btn btn-sm btn-outline-primary" onClick={() => editAuthor(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove("author", item)}>Delete</button></div>)}{!authors.length && <p className="text-muted">No author profiles created yet.</p>}</div></div></div>}
      {tab === "pages" && <div className="card card-body">
        <h2 className="h5">Blog listing pages (/blog?page=1, 2, ...)</h2>
        <p className="text-muted">Only the pages added here exist on the website. Any other page number (for example page=99 or page=100) shows a 404 page. If no page is added, /blog shows all blogs on page 1.</p>
        {listingPages.length === 0 && <p className="text-muted">No pages added yet.</p>}
        {listingPages.map((pg, index) => {
          const isFirst = Number(pg.page_number) === firstPageNumber;
          // This page's own selections stay visible so they can always be unticked.
          const options = allPosts.filter((post) => pg.post_ids.includes(post.id) || !pagesUsing(post.id, index).length);
          const restPosts = isFirst ? allPosts : firstShowsAll ? [] : allPosts.filter((post) => !pagesUsing(post.id, index).length);
          return <div key={index} className="border rounded p-3 mb-3">
          <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
            <label className="mb-0 fw-semibold">Page number</label>
            <input type="number" min="1" max="9999" className="form-control" style={{ width: 110 }} value={pg.page_number} onChange={(e) => updateListingPage(index, { page_number: e.target.value })} />
            <div className="form-check mb-0"><input id={`all-${index}`} type="checkbox" className="form-check-input" checked={pg.show_all} disabled={!pg.show_all && allPageIndex !== -1} onChange={(e) => updateListingPage(index, { show_all: e.target.checked, post_ids: [] })} /><label htmlFor={`all-${index}`} className="form-check-label">{isFirst ? "Show all blogs on this page" : "Show rest blogs on this page"}</label></div>
            <span className="small text-muted ms-auto">{pg.show_all ? (isFirst ? `All ${restPosts.length} published blogs` : `${restPosts.length} remaining blogs`) : `${pg.post_ids.length} selected`}</span>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeListingPage(index)}>Remove page</button>
          </div>
          {!pg.show_all && <div style={{ maxHeight: 260, overflowY: "auto" }} className="border rounded p-2">
            {options.map((post) => <div key={post.id} className="form-check"><input id={`p${index}-${post.id}`} type="checkbox" className="form-check-input" checked={pg.post_ids.includes(post.id)} onChange={() => togglePagePost(index, post.id)} /><label htmlFor={`p${index}-${post.id}`} className="form-check-label">{post.title}{post.category_name ? ` (${post.category_name})` : ""}{pagesUsing(post.id, index).length > 0 && <span className="text-danger"> (also on page {pagesUsing(post.id, index).map((p) => p.page_number).join(", ")})</span>}</label></div>)}
            {!allPosts.length && <p className="text-muted mb-0">No published blogs available.</p>}
            <p className="small text-muted mt-2 mb-0">Newest blogs are listed first. New blogs are ticked on the first page automatically; untick and save to remove one. Blogs selected on another page are hidden here.</p>
          </div>}
          {pg.show_all && !isFirst && <div style={{ maxHeight: 260, overflowY: "auto" }} className="border rounded p-2">
            {restPosts.map((post) => <div key={post.id}>{post.title}{post.category_name ? ` (${post.category_name})` : ""}</div>)}
            {!restPosts.length && <p className="text-muted mb-0">No blogs are left for this page.</p>}
          </div>}
          {pg.show_all && isFirst && listingPages.length > 1 && <p className="small text-danger mb-0">This page already shows all blogs. Untick it or remove the other pages before saving.</p>}
        </div>;
        })}
        <div className="d-flex gap-2"><button type="button" className="btn btn-outline-dark" disabled={firstShowsAll} onClick={addListingPage}>Add page</button><button type="button" className="btn btn-primary" disabled={savingPages} onClick={saveListingPages}>{savingPages ? "Saving..." : "Save blog pages"}</button></div>
      </div>}
  </div>;
}
