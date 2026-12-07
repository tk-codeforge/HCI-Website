"use client";

import React from "react";
import { DEVICE_IDS, normalizeVisibleOn } from "@/utils/deviceVisibility";

const LABELS = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" };

export default function DeviceVisibilityControls({ value, onChange, label = "Show on devices", className = "" }) {
    const selected = normalizeVisibleOn(value);
    const uniqueId = React.useId().replace(/:/g, "");
    const toggle = (device, checked) => {
        const next = checked ? [...selected, device] : selected.filter((item) => item !== device);
        onChange(DEVICE_IDS.filter((item) => next.includes(item)));
    };

    return (
        <fieldset className={`border rounded p-2 ${className}`.trim()}>
            <legend className="float-none w-auto px-1 mb-1 small fw-semibold">{label}</legend>
            <div className="d-flex flex-wrap gap-3">
                {DEVICE_IDS.map((device) => (
                    <div className="form-check" key={device}>
                        <input
                            className="form-check-input"
                            type="checkbox"
                            id={`device-${uniqueId}-${device}`}
                            checked={selected.includes(device)}
                            onChange={(event) => toggle(device, event.target.checked)}
                        />
                        <label className="form-check-label small" htmlFor={`device-${uniqueId}-${device}`}>
                            {LABELS[device]}
                        </label>
                    </div>
                ))}
            </div>
        </fieldset>
    );
}
