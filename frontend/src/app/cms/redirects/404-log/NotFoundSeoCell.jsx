"use client";
import React from "react";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import { parseRobotsString } from "@/utils/seoHelpers";

const NOT_FOUND_SEO = {
    meta_title: "Page Not Found - High Creation Interior",
    meta_description: "The page you are looking for does not exist.",
    meta_robots: "noindex, follow",
    include_in_sitemap: false,
};

/** Indexation status + SEO editor for one URL that returns 404. */
export default function NotFoundSeoCell({ path, row, onSaved }) {
    let note = "Nothing saved. If the page goes live again, its normal SEO applies.";
    if (row && row.status !== "active") note = "SEO saved as inactive, so it is not applied.";
    else if (row) {
        note = parseRobotsString(row.meta_robots).index
            ? "If the page goes live again: index."
            : "If the page goes live again: stays noindex until you change it.";
    }

    return (
        <div style={{ minWidth: 170, maxWidth: 220 }}>
            <span className="badge bg-success">Noindex (automatic)</span>
            <div className="small text-muted my-1">{note}</div>
            <ManageSeoButton
                route={path}
                keepQuery
                className="btn btn-sm btn-outline-info"
                defaults={NOT_FOUND_SEO}
                onSaved={onSaved}
                note={path !== path.toLowerCase()
                    ? `SEO matching ignores capital letters, so this also applies to ${path.toLowerCase()}. Check that page before saving noindex.`
                    : ""}
            />
        </div>
    );
}
