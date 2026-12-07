// Shared device-visibility rules for CMS sections and media items.
export const DEVICE_IDS = Object.freeze(["desktop", "tablet", "mobile"]);
export const DEFAULT_VISIBLE_ON = Object.freeze([...DEVICE_IDS]);

// Missing/legacy values mean visible everywhere; an explicitly empty array means hidden everywhere.
export const normalizeVisibleOn = (value) => {
    if (!Array.isArray(value)) return [...DEFAULT_VISIBLE_ON];
    const selected = new Set(value.map((item) => String(item).toLowerCase()));
    return DEVICE_IDS.filter((device) => selected.has(device));
};

export const visibilityDataAttributes = (value) => {
    const visibleOn = normalizeVisibleOn(value);
    return {
        "data-visible-desktop": visibleOn.includes("desktop") ? "true" : "false",
        "data-visible-tablet": visibleOn.includes("tablet") ? "true" : "false",
        "data-visible-mobile": visibleOn.includes("mobile") ? "true" : "false",
    };
};
