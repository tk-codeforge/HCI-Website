"use client";

// Task 39 - Tracking Codes in One Place.
// One CMS screen for the Google Tag Manager container ID plus optional header / footer code, so every
// other tag (GA4, Google Ads, Meta Pixel, ...) is added inside GTM and not again in the site code.
// Saved through PATCH /site-settings/tracking-codes (admin only) - it never touches the other Global Site Settings.
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import api from "@/utils/api";
import { getCmsAccess } from "@/utils/cmsAccess";
import { SITE_GA_ID, SITE_ADS_ID, SITE_META_PIXEL_ID } from "@/utils/trackingDefaults";
import {
  DEFAULT_TRACKING_CODES,
  TRACKING_CODE_MAX,
  mergeTrackingCodes,
  findTrackingCodeError,
  findTrackingCodeWarnings,
} from "@/utils/trackingCodes";

const codeBoxStyle = {
  fontFamily: "Consolas, Menlo, monospace",
  fontSize: 13,
  minHeight: 180,
  whiteSpace: "pre",
  overflowX: "auto",
};

export default function TrackingCodesPage() {
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);
  const authToken = useSelector((state) => state.auth.authToken);
  const { isAdmin } = getCmsAccess(user);

  const [form, setForm] = useState(DEFAULT_TRACKING_CODES);
  const [saved, setSaved] = useState(DEFAULT_TRACKING_CODES);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmOff, setConfirmOff] = useState(false);

  useEffect(() => {
    if (user && !isAdmin) {
      toast.error("Unauthorized Access. Only admins can manage tracking codes.");
      router.push("/dashboard");
    }
  }, [isAdmin, router, user]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/site-settings");
        const values = mergeTrackingCodes(response.data?.tracking_codes);
        setForm(values);
        setSaved(values);
      } catch (error) {
        console.error("Failed to load tracking codes", error);
        setLoadFailed(true); // never allow saving defaults over codes we could not read
        toast.error("Could not load the saved tracking codes. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const setField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const error = findTrackingCodeError(form);
  const warnings = findTrackingCodeWarnings(form);
  // Turning the direct tags off is the one change that can silently stop tracking, so it needs a tick.
  const turningTagsOff = saved.legacy_direct_tags && !form.legacy_direct_tags;
  const canSave = dirty && !error && !saving && !loadFailed && (!turningTagsOff || confirmOff);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!canSave) return;
    setSaving(true);
    try {
      const token = authToken || localStorage.getItem("token");
      const response = await api.patch("/site-settings/tracking-codes", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const values = mergeTrackingCodes(response.data);
      setForm(values);
      setSaved(values);
      setConfirmOff(false);

      // Refresh the website cache so the change shows on every page right away
      let refreshed = false;
      try {
        const res = await fetch("/api/revalidate-typography", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        refreshed = res.ok;
      } catch (err) { /* handled below */ }
      if (refreshed) toast.success("Tracking codes saved.");
      else toast.warn("Tracking codes saved. The website may take up to an hour to show the change.");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save tracking codes.");
    } finally {
      setSaving(false);
    }
  };

  if (user && !isAdmin) return null;

  return (
    <AuthMainLayout>
      <div className="container my-5">
        <div className="card shadow-sm border-0">
          <div className="card-header bg-dark text-white py-3">
            <h4 className="mb-0">Tracking Codes</h4>
            <small>One place for the Google Tag Manager ID and any header or footer code. Add all other tags inside GTM.</small>
          </div>
          <div className="card-body p-4">
            {loading ? (
              <div className="text-center py-5">Loading...</div>
            ) : (
              <form onSubmit={handleSave} className="row g-4">
                <div className="col-12">
                  <div className="alert alert-info mb-0">
                    <strong>How this works:</strong> the website loads your Google Tag Manager container once, on every page except
                    landing-page replicas. Add GA4, Google Ads, Meta Pixel and every other tag inside GTM, and do not paste them again
                    below. Saving here changes nothing else in Global Site Settings.
                  </div>
                </div>

                {loadFailed && (
                  <div className="col-12">
                    <div className="alert alert-danger mb-0">
                      The saved codes could not be loaded, so saving is switched off to protect them. Refresh the page and try again.
                    </div>
                  </div>
                )}

                {/* GTM ID */}
                <div className="col-12 col-lg-6">
                  <label className="form-label fw-bold" htmlFor="gtm_id">Google Tag Manager ID</label>
                  <input
                    id="gtm_id"
                    type="text"
                    className={`form-control ${error && /GTM ID/.test(error) ? "is-invalid" : ""}`}
                    placeholder="GTM-XXXXXXX"
                    value={form.gtm_id}
                    onChange={setField("gtm_id")}
                    maxLength={20}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <div className="form-text">
                    Currently {DEFAULT_TRACKING_CODES.gtm_id} (the container the website has always used). Leave empty to stop loading GTM.
                  </div>
                </div>

                {/* Direct tags switch */}
                <div className="col-12">
                  <div className="border rounded p-3">
                    <div className="form-check form-switch">
                      <input
                        id="legacy_direct_tags"
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        checked={form.legacy_direct_tags}
                        onChange={(e) => setForm((prev) => ({ ...prev, legacy_direct_tags: e.target.checked }))}
                      />
                      <label className="form-check-label fw-bold" htmlFor="legacy_direct_tags">
                        Also load GA4, Google Ads and Meta Pixel directly from the website code
                      </label>
                    </div>
                    <div className="form-text mt-2">
                      ON keeps today{"'"}s behaviour: GA4 ({SITE_GA_ID}), Google Ads ({SITE_ADS_ID}) and Meta Pixel ({SITE_META_PIXEL_ID}) load
                      from the website code next to GTM. Switch it OFF only after those tags are published inside your GTM container, so
                      each one is counted once. The Thank You page keeps its own Meta Pixel snippet until it is moved into GTM as well.
                    </div>
                    {turningTagsOff && (
                      <div className="alert alert-warning mt-3 mb-0">
                        <div className="form-check">
                          <input
                            id="confirm_off"
                            className="form-check-input"
                            type="checkbox"
                            checked={confirmOff}
                            onChange={(e) => setConfirmOff(e.target.checked)}
                          />
                          <label className="form-check-label" htmlFor="confirm_off">
                            I have checked that GA4, Google Ads and Meta Pixel are live inside GTM container {form.gtm_id || "(none)"}. Otherwise tracking stops.
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Header code */}
                <div className="col-12">
                  <label className="form-label fw-bold" htmlFor="header_code">Header code</label>
                  <textarea
                    id="header_code"
                    className="form-control"
                    style={codeBoxStyle}
                    placeholder="Optional. Added to the head of every page (not on landing-page replicas)."
                    value={form.header_code}
                    onChange={setField("header_code")}
                    spellCheck={false}
                  />
                  <div className="form-text d-flex justify-content-between">
                    <span>Loads after the page has finished loading, so it does not slow the page down.</span>
                    <span>{form.header_code.length} / {TRACKING_CODE_MAX}</span>
                  </div>
                </div>

                {/* Footer code */}
                <div className="col-12">
                  <label className="form-label fw-bold" htmlFor="footer_code">Footer code</label>
                  <textarea
                    id="footer_code"
                    className="form-control"
                    style={codeBoxStyle}
                    placeholder="Optional. Added at the end of the body on every page (not on landing-page replicas)."
                    value={form.footer_code}
                    onChange={setField("footer_code")}
                    spellCheck={false}
                  />
                  <div className="form-text d-flex justify-content-between">
                    <span>Same rules as the header code.</span>
                    <span>{form.footer_code.length} / {TRACKING_CODE_MAX}</span>
                  </div>
                </div>

                {error && (
                  <div className="col-12">
                    <div className="alert alert-danger mb-0">{error}</div>
                  </div>
                )}
                {warnings.map((w) => (
                  <div className="col-12" key={w}>
                    <div className="alert alert-warning mb-0">{w}</div>
                  </div>
                ))}

                <div className="col-12 d-flex gap-2">
                  <button type="submit" className="btn btn-primary px-4" disabled={!canSave}>
                    {saving ? "Saving..." : "Save Tracking Codes"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    disabled={!dirty || saving}
                    onClick={() => { setForm(saved); setConfirmOff(false); }}
                  >
                    Discard changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </AuthMainLayout>
  );
}
