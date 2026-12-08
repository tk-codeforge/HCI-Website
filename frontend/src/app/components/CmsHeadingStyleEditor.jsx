"use client";
// Heading (H1-H6) controls for CMS > Pages (sub-city pages) - NEW FILE
// Put at: src/app/components/CmsHeadingStyleEditor.jsx
//
// Used in cms/pages/page.jsx as:  <CmsHeadingStyleEditor value={pageLayout} onChange={setPageLayout} />
// It only reads / writes value.headingStyles (inside the page layout state), so nothing else is touched.
// It controls the headings OUTSIDE the GrapesJS content (hero title, section titles, FAQ, sidebar, nearby cities,
// Section Builder blocks). Headings inside the GrapesJS editor keep being styled in the editor itself.
import React, { useEffect, useMemo, useState } from "react";
import {
    HEADING_TAGS,
    HEADING_UNITS,
    HEADING_WEIGHTS,
    HEADING_ALIGNS,
    cleanLength,
    cleanColor,
    splitLength,
    normalizeHeadingStyles,
} from "@/utils/headingStyles";

const SAMPLE_TEXT = {
    h1: "Interior Designers in Your City",
    h2: "Our Proven Design Process",
    h3: "What Makes Us the Best Choice",
    h4: "Book a Site Visit",
    h5: "Step 1: Free Consultation",
    h6: "Service Areas",
};

// browser default look of each heading, only used to draw the preview when nothing is set yet
const PREVIEW_DEFAULT_SIZE = { h1: "2.2rem", h2: "1.8rem", h3: "1.5rem", h4: "1.25rem", h5: "1.1rem", h6: "1rem" };

const LengthInput = ({ label, value, onChange, allowZero, placeholder }) => {
    const { number, unit } = splitLength(value);
    // the typed text is kept locally so values like "0.5" can be typed; only a valid value is sent up
    const [text, setText] = useState(number);
    const [localUnit, setLocalUnit] = useState(unit);
    const activeUnit = number ? unit : localUnit;
    // follow outside changes (Reset buttons)
    useEffect(() => {
        if (cleanLength(`${text}${activeUnit}`, { allowZero }) !== value) setText(splitLength(value).number);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);
    const commit = (nextText, nextUnit) => {
        setText(nextText);
        if (nextText === "") return onChange("");
        const cleaned = cleanLength(`${nextText}${nextUnit}`, { allowZero });
        if (cleaned || value) onChange(cleaned);
    };
    return (
        <div>
            <label className="form-label small fw-bold mb-1">{label}</label>
            <div className="input-group">
                <input
                    type="number"
                    min="0"
                    step="0.1"
                    className="form-control"
                    placeholder={placeholder || "Default"}
                    value={text}
                    onChange={(e) => commit(e.target.value, activeUnit)}
                />
                <select
                    className="form-select"
                    style={{ maxWidth: 80 }}
                    value={activeUnit}
                    onChange={(e) => { setLocalUnit(e.target.value); if (text) commit(text, e.target.value); }}
                >
                    {HEADING_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
            </div>
        </div>
    );
};

const CmsHeadingStyleEditor = ({ value, onChange }) => {
    const [activeTag, setActiveTag] = useState("h1");
    const [device, setDevice] = useState("desktop");

    const styles = useMemo(() => normalizeHeadingStyles(value?.headingStyles), [value?.headingStyles]);
    const cfg = styles[activeTag] || {};

    const commit = (nextStyles) => onChange((prev) => ({ ...prev, headingStyles: normalizeHeadingStyles(nextStyles) }));

    const setField = (key, val) => {
        const current = styles[activeTag] || {};
        commit({ ...styles, [activeTag]: { ...current, [key]: val } });
    };
    const setDeviceField = (key, val) => {
        const current = styles[activeTag] || {};
        commit({ ...styles, [activeTag]: { ...current, [key]: { ...(current[key] || {}), [device]: val } } });
    };
    const resetTag = () => {
        const next = { ...styles };
        delete next[activeTag];
        commit(next);
    };
    const resetAll = () => commit({});

    const isCustomised = (tag) => Boolean(styles[tag] && Object.keys(styles[tag]).length);

    // preview: desktop values, with the mobile ones on top while "Mobile" is selected
    const pick = (key) => (device === "mobile" ? cfg[key]?.mobile || cfg[key]?.desktop : cfg[key]?.desktop) || "";
    const previewStyle = {
        fontSize: pick("fontSize") || PREVIEW_DEFAULT_SIZE[activeTag],
        color: cfg.color || "#212529",
        fontWeight: cfg.weight || 700,
        textAlign: pick("align") || "left",
        marginTop: pick("marginTop") || 0,
        marginBottom: pick("marginBottom") || "0.5rem",
        lineHeight: 1.25,
    };
    const PreviewTag = activeTag;

    return (
        <div>
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div>
                    <h5 className="fw-bold mb-1">Heading Styles (H1 to H6)</h5>
                    <p className="small text-muted mb-0">
                        Applies to every heading of this page that is <strong>outside</strong> the content editor: banner title, section
                        titles, FAQ, sidebar and nearby-cities titles. Headings written inside the editor (GrapesJS) keep the styles
                        set in the editor. Empty fields keep the current design.
                    </p>
                </div>
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={resetAll} disabled={!Object.keys(styles).length}>
                    Reset all headings
                </button>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
                {HEADING_TAGS.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        className={`btn btn-sm ${activeTag === tag ? "btn-primary" : "btn-outline-secondary"}`}
                        onClick={() => setActiveTag(tag)}
                    >
                        {tag.toUpperCase()}{isCustomised(tag) ? " •" : ""}
                    </button>
                ))}
            </div>

            <div className="border rounded p-3 mb-3 bg-light">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <strong>{activeTag.toUpperCase()} settings</strong>
                    <div className="btn-group btn-group-sm" role="group" aria-label="Device">
                        <button type="button" className={`btn ${device === "desktop" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setDevice("desktop")}>
                            <i className="bi bi-display"></i> Desktop
                        </button>
                        <button type="button" className={`btn ${device === "mobile" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setDevice("mobile")}>
                            <i className="bi bi-phone"></i> Mobile (below 768px)
                        </button>
                    </div>
                </div>

                <div className="row g-3">
                    <div className="col-md-4">
                        <LengthInput
                            key={`fs-${activeTag}-${device}`}
                            label={`Font size (${device})`}
                            value={cfg.fontSize?.[device] || ""}
                            onChange={(v) => setDeviceField("fontSize", v)}
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label small fw-bold mb-1">Text alignment ({device})</label>
                        <select className="form-select" value={cfg.align?.[device] || ""} onChange={(e) => setDeviceField("align", e.target.value)}>
                            <option value="">Default</option>
                            {HEADING_ALIGNS.map((a) => <option key={a} value={a}>{a.charAt(0).toUpperCase() + a.slice(1)}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label small fw-bold mb-1">Font weight (all devices)</label>
                        <select className="form-select" value={cfg.weight || ""} onChange={(e) => setField("weight", e.target.value)}>
                            <option value="">Default</option>
                            {HEADING_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <LengthInput
                            key={`mt-${activeTag}-${device}`}
                            label={`Space above (${device})`}
                            value={cfg.marginTop?.[device] || ""}
                            allowZero
                            onChange={(v) => setDeviceField("marginTop", v)}
                        />
                    </div>
                    <div className="col-md-4">
                        <LengthInput
                            key={`mb-${activeTag}-${device}`}
                            label={`Space below (${device})`}
                            value={cfg.marginBottom?.[device] || ""}
                            allowZero
                            onChange={(v) => setDeviceField("marginBottom", v)}
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label small fw-bold mb-1">Colour (all devices)</label>
                        <div className="d-flex gap-2 align-items-center">
                            <input
                                type="color"
                                className="form-control form-control-color"
                                value={cfg.color || "#212529"}
                                onChange={(e) => setField("color", cleanColor(e.target.value))}
                                title="Pick a colour"
                            />
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Default"
                                maxLength={9}
                                value={cfg.color || ""}
                                onChange={(e) => {
                                    const text = e.target.value.trim();
                                    // only a complete hex colour is saved; clearing the box goes back to the default colour
                                    if (text === "") setField("color", "");
                                    else if (cleanColor(text)) setField("color", text);
                                }}
                            />
                            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setField("color", "")} disabled={!cfg.color}>Clear</button>
                        </div>
                    </div>
                </div>

                <div className="mt-3 text-end">
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={resetTag} disabled={!isCustomised(activeTag)}>
                        Reset {activeTag.toUpperCase()}
                    </button>
                </div>
            </div>

            <div className="small fw-bold mb-1">Preview ({device})</div>
            <div className="border rounded bg-white p-3 mx-auto" style={{ maxWidth: device === "mobile" ? 375 : "100%", overflow: "hidden" }}>
                <PreviewTag style={previewStyle}>{SAMPLE_TEXT[activeTag]}</PreviewTag>
                <p className="small text-muted mb-0">Paragraph text below the heading.</p>
            </div>
            <p className="small text-muted mt-2 mb-0">
                Save the page to publish these styles. Use H1 only once per page for good SEO; changing the style here never changes the heading tag.
            </p>
        </div>
    );
};

export default CmsHeadingStyleEditor;
