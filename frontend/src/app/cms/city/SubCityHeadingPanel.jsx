"use client";

// "Heading Styles" tab of CMS > City Management (Task 21). Shown ONLY when the record being edited is a sub-city page.
// Controls H1-H6: font size (desktop + mobile), colour, weight, alignment and spacing for that sub-city page.
// Saved with the normal "Save" button of the city form, inside city_settings.headingStyles.
// All buttons are type="button" so nothing here submits the surrounding form.

import React, { useState } from "react";
import {
  HEADING_KEYS,
  HEADING_LABELS,
  FONT_WEIGHTS,
  TEXT_ALIGNS,
  FONT_SIZE_LIMITS,
  SPACING_LIMITS,
  LINE_HEIGHT_LIMITS,
  CURRENT_SITE_DEFAULTS,
  EMPTY_HEADING_STYLE,
} from "@/utils/subcityHeadingStyles";

const toInputValue = (v) => (v === null || v === undefined ? "" : String(v));

export default function SubCityHeadingPanel({ value, onChange, pageName = "this sub-city page" }) {
  const [previewDevice, setPreviewDevice] = useState("desktop");

  const setField = (key, field, fieldValue) =>
    onChange({ ...value, headings: { ...value.headings, [key]: { ...value.headings[key], [field]: fieldValue } } });

  const resetHeading = (key) =>
    onChange({ ...value, headings: { ...value.headings, [key]: { ...EMPTY_HEADING_STYLE } } });

  return (
    <div>
      <div className="alert alert-info py-2 small">
        Style H1 to H6 on <strong>{pageName}</strong> only. City pages and every other page are not affected.
        Leave a field empty to keep the current look. Click <strong>Save</strong> at the bottom to apply.
      </div>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <div className="form-check form-switch mb-0">
          <input
            className="form-check-input"
            type="checkbox"
            id="subcity-heading-enabled"
            checked={value.enabled}
            onChange={(e) => onChange({ ...value, enabled: e.target.checked })}
          />
          <label className="form-check-label fw-bold" htmlFor="subcity-heading-enabled">
            Use these heading styles on this page
          </label>
        </div>
        <div className="btn-group btn-group-sm" role="group" aria-label="Preview device">
          {["desktop", "mobile"].map((d) => (
            <button
              key={d}
              type="button"
              className={`btn ${previewDevice === d ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => setPreviewDevice(d)}
            >
              {d === "desktop" ? "Desktop preview" : "Mobile preview"}
            </button>
          ))}
        </div>
      </div>

      {HEADING_KEYS.map((key) => {
        const style = value.headings[key];
        const def = CURRENT_SITE_DEFAULTS[key];
        const previewSize = previewDevice === "desktop" ? style.fontSizeDesktop : style.fontSizeMobile;
        const fallbackSize = previewDevice === "desktop" ? def.fontSizeDesktop : def.fontSizeMobile;
        const id = (suffix) => `subcity-${key}-${suffix}`;

        return (
          <div key={key} className="card shadow-sm border-0 mb-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0">{HEADING_LABELS[key]}</h6>
                <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetHeading(key)}>
                  Reset to current look
                </button>
              </div>

              <div className="row g-3">
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("fsd")}>Font size - Desktop (px)</label>
                  <input id={id("fsd")} type="number" className="form-control" step="0.5"
                    min={FONT_SIZE_LIMITS.min} max={FONT_SIZE_LIMITS.max} placeholder={String(def.fontSizeDesktop)}
                    value={toInputValue(style.fontSizeDesktop)}
                    onChange={(e) => setField(key, "fontSizeDesktop", e.target.value)} />
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("fsm")}>Font size - Mobile (px)</label>
                  <input id={id("fsm")} type="number" className="form-control" step="0.5"
                    min={FONT_SIZE_LIMITS.min} max={FONT_SIZE_LIMITS.max} placeholder={String(def.fontSizeMobile)}
                    value={toInputValue(style.fontSizeMobile)}
                    onChange={(e) => setField(key, "fontSizeMobile", e.target.value)} />
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold">Colour</label>
                  <div className="d-flex gap-2">
                    <input type="color" className="form-control form-control-color" title="Pick a colour"
                      value={/^#[0-9a-fA-F]{6}$/.test(style.color) ? style.color : "#171717"}
                      onChange={(e) => setField(key, "color", e.target.value)} />
                    <input type="text" className="form-control" placeholder="#171717" maxLength={9}
                      value={style.color} onChange={(e) => setField(key, "color", e.target.value)} />
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("fw")}>Weight</label>
                  <select id={id("fw")} className="form-select" value={style.fontWeight}
                    onChange={(e) => setField(key, "fontWeight", e.target.value)}>
                    <option value="">Current ({def.fontWeight})</option>
                    {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>

                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("ta")}>Alignment</label>
                  <select id={id("ta")} className="form-select" value={style.textAlign}
                    onChange={(e) => setField(key, "textAlign", e.target.value)}>
                    <option value="">Current</option>
                    {TEXT_ALIGNS.map((a) => <option key={a} value={a}>{a.charAt(0).toUpperCase() + a.slice(1)}</option>)}
                  </select>
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("mt")}>Space above (px)</label>
                  <input id={id("mt")} type="number" className="form-control" placeholder="Current"
                    min={SPACING_LIMITS.min} max={SPACING_LIMITS.max} value={toInputValue(style.marginTop)}
                    onChange={(e) => setField(key, "marginTop", e.target.value)} />
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("mb")}>Space below (px)</label>
                  <input id={id("mb")} type="number" className="form-control" placeholder="Current"
                    min={SPACING_LIMITS.min} max={SPACING_LIMITS.max} value={toInputValue(style.marginBottom)}
                    onChange={(e) => setField(key, "marginBottom", e.target.value)} />
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label fw-bold" htmlFor={id("lh")}>Line height</label>
                  <input id={id("lh")} type="number" className="form-control" step="0.05" placeholder={String(def.lineHeight)}
                    min={LINE_HEIGHT_LIMITS.min} max={LINE_HEIGHT_LIMITS.max} value={toInputValue(style.lineHeight)}
                    onChange={(e) => setField(key, "lineHeight", e.target.value)} />
                </div>
              </div>

              <div className="mt-3 p-3 bg-light rounded" style={{ maxWidth: previewDevice === "mobile" ? 360 : "100%" }}>
                <small className="text-muted d-block mb-2">Preview ({previewDevice})</small>
                {/* A plain div on purpose: globals.css forces h1-h6 size/colour with !important, which would hide the live preview. */}
                <div
                  style={{
                    fontSize: `${previewSize ?? fallbackSize}px`,
                    color: style.color || "#171717",
                    fontWeight: style.fontWeight || def.fontWeight,
                    textAlign: style.textAlign || "left",
                    marginTop: style.marginTop === null ? 0 : `${style.marginTop}px`,
                    marginBottom: style.marginBottom === null ? 0 : `${style.marginBottom}px`,
                    lineHeight: style.lineHeight === null ? def.lineHeight : style.lineHeight,
                  }}
                >
                  Interior Designers in {pageName}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
