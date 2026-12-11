/** Shared, side-effect-free helpers for the independently controlled CMS list filters. */
const readPath = (record, path) => String(path).split(".").reduce((value, key) => value == null ? undefined : value[key], record);

const flattenFilterValue = (value) => {
    if (value == null || value === "") return [];
    if (Array.isArray(value)) return value.flatMap(flattenFilterValue);
    if (typeof value === "object") {
        const displayValue = value.name || value.title || value.label || value.value || value.slug || value.filename;
        return displayValue ? [String(displayValue)] : Object.values(value).flatMap(flattenFilterValue);
    }
    return [String(value).trim()].filter(Boolean);
};

export const getFieldValues = (record, fields = []) => fields
    .flatMap((field) => flattenFilterValue(readPath(record, field)))
    .map((value) => String(value).trim())
    .filter(Boolean);

export const getDistinctValues = (records = [], fields = []) => {
    const values = new Map();
    records.forEach((record) => getFieldValues(record, fields).forEach((value) => {
        const key = value.toLocaleLowerCase();
        if (!values.has(key)) values.set(key, value);
    }));
    return Array.from(values.values()).sort((a, b) => a.localeCompare(b));
};

export const matchesFieldFilter = (record, fields, selectedValue) => {
    if (!selectedValue) return true;
    const selected = String(selectedValue).toLocaleLowerCase();
    return getFieldValues(record, fields).some((value) => value.toLocaleLowerCase() === selected);
};

export const getRecordSearchText = (record, fields = []) => getFieldValues(record, fields).join(" ").toLocaleLowerCase();

export const isTrashRecord = (record = {}) => Boolean(
    record.is_deleted || record.is_trashed || record.deleted === true || record.deleted_at || record.trashed_at ||
    [record.status, record.visibility].some((value) => ["trash", "trashed", "deleted"].includes(String(value || "").toLocaleLowerCase()))
);

export const matchesCmsStatus = (record, selectedStatus) => {
    if (!selectedStatus) return true;
    const selected = String(selectedStatus).toLocaleLowerCase();
    if (selected === "trash") return isTrashRecord(record);
    if (isTrashRecord(record)) return false;
    const status = String(record.status || "draft").trim().toLocaleLowerCase();
    if (selected === "published") return status === "published";
    if (selected === "draft") return status === "draft" || !status;
    return status === selected;
};

export const matchesDateRange = (record, dateFrom, dateTo, fields = ["created_at", "published_on", "uploaded_at", "updated_at", "submitted_at", "date"]) => {
    if (!dateFrom && !dateTo) return true;
    const date = fields
        .map((field) => readPath(record, field))
        .filter(Boolean)
        .map((value) => new Date(value))
        .find((candidate) => !Number.isNaN(candidate.getTime()));
    if (!date) return false;
    if (dateFrom) {
        const start = new Date(`${dateFrom}T00:00:00`);
        if (date < start) return false;
    }
    if (dateTo) {
        const end = new Date(`${dateTo}T23:59:59.999`);
        if (date > end) return false;
    }
    return true;
};

export const inferMediaType = (file = {}) => {
    const mime = String(file.mime_type || file.mimetype || file.content_type || file.type || "").toLocaleLowerCase();
    const filename = String(file.filename || file.name || file.url || "").toLocaleLowerCase();
    if (mime.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|avif|bmp)(\?|$)/i.test(filename)) return "Image";
    if (mime.startsWith("video/") || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(filename)) return "Video";
    if (mime.startsWith("audio/") || /\.(mp3|wav|ogg|m4a)(\?|$)/i.test(filename)) return "Audio";
    return "File";
};
