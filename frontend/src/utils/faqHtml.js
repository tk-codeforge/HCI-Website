// // FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
// const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

// export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

// export const faqText = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
//         .replace(/<[^>]+>/g, "")
//         .replace(/&nbsp;/g, " ")
//         .replace(/&lt;/g, "<")
//         .replace(/&gt;/g, ">")
//         .replace(/&quot;/g, '"')
//         .replace(/&#39;/g, "'")
//         .replace(/&amp;/g, "&")
//         .replace(/\s+/g, " ")
//         .trim();

// export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// // Old plain text -> HTML for the editor, keeping line breaks
// export const toEditorHtml = (value) => {
//     const text = String(value || "");
//     if (!text || isFaqHtml(text)) return text;
//     const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
//     return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
// };

// // The question sits inside a <button>, so only inline formatting is allowed there
// export const toInlineHtml = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
//         .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
//         .trim();



// FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

export const faqText = (value) =>
    String(value || "")
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();

export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// Old plain text -> HTML for the editor, keeping line breaks
export const toEditorHtml = (value) => {
    const text = String(value || "");
    if (!text || isFaqHtml(text)) return text;
    const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
};

// The question sits inside a <button>, so only inline formatting is allowed there
export const toInlineHtml = (value) =>
    String(value || "")
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
        .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
        .trim();
