/* ---------- video upload rules (task 32): MP4 / WebM only, max 10 MB ---------- */

export const VIDEO_MAX_MB = 10;
export const VIDEO_ACCEPT = ".mp4,.webm,video/mp4,video/webm";
export const VIDEO_RULE_HINT = `MP4 or WebM only, maximum ${VIDEO_MAX_MB} MB.`;

/** returns an error message string, or "" when the file is a valid web video */
export function validateVideoFile(file) {
  if (!file) return "";
  const isWebVideo =
    ["video/mp4", "video/webm"].includes(file.type) ||
    /\.(mp4|webm)$/i.test(file.name || "");
  if (!isWebVideo) return "Only MP4 and WebM videos are allowed.";
  if (file.size > VIDEO_MAX_MB * 1024 * 1024) {
    return `Video must be ${VIDEO_MAX_MB} MB or smaller (selected: ${(file.size / 1024 / 1024).toFixed(1)} MB). Please compress it and try again.`;
  }
  return "";
}
