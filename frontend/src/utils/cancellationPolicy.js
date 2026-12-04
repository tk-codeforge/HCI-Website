// Cancellation policy: table + example cards + closing note live in ONE GrapesJS document
// (cms-content record  section: "policy_content",  field: content_html).
// Older records (section "table" / "card" / "footer_note" / "table_row") are never deleted;
// until the new record is saved, they are merged into one document so nothing is lost.

export const POLICY_SECTION = "policy_content";

const escapeHtml = (s) =>
  String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const getCardBodyHtml = (jsonContent) => {
  if (typeof jsonContent?.bodyHtml === "string") return jsonContent.bodyHtml;

  if (Array.isArray(jsonContent?.blocks) && jsonContent.blocks.length > 0) {
    let html = "";
    let bulletBuffer = [];
    const flush = () => {
      if (bulletBuffer.length > 0) {
        html += `<ul>${bulletBuffer.map((t) => `<li>${t}</li>`).join("")}</ul>`;
        bulletBuffer = [];
      }
    };
    jsonContent.blocks.forEach((b) => {
      if (b.type === "bullet") {
        bulletBuffer.push(b.text || "");
      } else {
        flush();
        if (b.text) html += `<p>${b.text}</p>`;
      }
    });
    flush();
    return html;
  }

  let html = "";
  if (jsonContent?.body) html += `<p>${jsonContent.body}</p>`;
  if (Array.isArray(jsonContent?.bullets) && jsonContent.bullets.length > 0) {
    html += `<ul>${jsonContent.bullets.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  }
  return html;
};

const legacyNoteToHtml = (c) => {
  const l1 = (c?.line1 || "").trim();
  const l2 = (c?.line2 || "").trim();
  return (
    (l1 ? `<p>${escapeHtml(l1)}</p>` : "") +
    (l2 ? `<p><strong><span style="color:#dc3545;">${escapeHtml(l2)}</span></strong></p>` : "")
  );
};

const buildTableHtmlFromLegacyRows = (list) => {
  const rows = list
    .filter((i) => i.json_content?.section === "table_row")
    .sort((a, b) => (a.json_content?.order ?? 0) - (b.json_content?.order ?? 0));
  if (rows.length === 0) return "";

  const body = rows
    .map(({ json_content: r }) =>
      r.row_type === "section_header"
        ? `<tr><td colspan="3" style="text-align:center;font-weight:bold;background-color:#e9ecef;">${r.scenario || ""}</td></tr>`
        : `<tr><td><strong>${r.scenario || ""}</strong></td><td>${r.condition || ""}</td><td>${r.charges || ""}</td></tr>`
    )
    .join("");

  return `<figure class="table"><table><thead><tr><th>Scenario</th><th>Condition</th><th>Applicable charges</th></tr></thead><tbody>${body}</tbody></table></figure>`;
};

// What the website shows when nothing has been saved yet.
const DEFAULT_TABLE_HTML = `<figure class="table"><table><thead><tr><th>Scenario</th><th>Condition</th><th>Applicable charges</th></tr></thead><tbody>
<tr><td><strong>Case 1: Cancellation requested within seven (7) days of booking amount receipt.</strong></td><td>Cancellation request is received within 7 days of booking (Only Applicable if designer and operation team is not aligned for Project)</td><td>A full (100%) refund of the amount paid will be refund.</td></tr>
<tr><td><strong>Case 2: Cancellation Requested after 7 Days or Site Handover (whichever is earlier)</strong></td><td>Project has been handed over to Design/Ops team or 7 days has been completed</td><td>10% of the total project value is non-refundable</td></tr>
<tr><td><strong>Case 3: Design Phase in Progress</strong></td><td>Design work is in progress</td><td>Twenty percent (20%) of the total project value shall be non-refundable as design consultancy charges.</td></tr>
<tr><td><strong>Case 4: Cancellation during the execution phase</strong></td><td>Site execution has commenced and client requests cancellation</td><td>No refund shall be applicable.</td></tr>
<tr><td colspan="3" style="text-align:center;font-weight:bold;background-color:#e9ecef;">Partial cancellation - After Starting of design phase</td></tr>
<tr><td><strong>Removal of items from the initially finalized BOQ by the client</strong></td><td>Applicable only where the final BOQ remains equal to or greater than the initially finalized BOQ</td><td>No charges shall be applicable</td></tr>
<tr><td><strong>Removal of items from the initially finalized BOQ by the client.</strong></td><td>Applicable where the final BOQ value is less than the initially finalized BOQ.</td><td>A service charge of twenty percent (20%) of the value of the removed line items shall be applicable</td></tr>
<tr><td><strong>Removal of existing or additional items from the BOQ during the design discussion phase</strong></td><td>Applicable only upon commencement of either 2D drawings or 3D design work.</td><td>A design consultancy fee of twenty percent (20%) on the value of removed items shall apply</td></tr>
</tbody></table></figure>`;

const DEFAULT_CARDS = [
  `<h6 style="color:#0a58ca;"><strong>Ex case 1:-</strong></h6><p>The Client books an order worth ₹15 lakh. Prior to commencement of any 2D/3D design work, the Client:</p><ul><li>Removes work or line items worth ₹5 lakh, and</li><li>Adds new work of ₹25 lakh or more.</li></ul><p><strong><span style="color:#b02a37;">Result: No service charge shall be applicable.</span></strong></p><p style="font-size:0.875em;color:#6c757d;">Note: This shall apply only if 2D drawings or 3D designs have not been initiated.</p>`,
  `<h6 style="color:#0a58ca;"><strong>Ex case 2:</strong></h6><p>The Client books an order worth ₹15 lakh. Upon commencement of the design phase (2D/3D), the Client:</p><p>Removes work worth ₹5 lakh.</p><p><strong><span style="color:#b02a37;">Result: A service charge of ₹1 lakh (20% of ₹5 lakh) shall be charged separately.</span></strong></p>`,
  `<h6 style="color:#0a58ca;"><strong>Ex Case 3:-</strong></h6><p>The initial order value is ₹15 lakh. During the design phase (upon completion of 2D/3D), the BOQ increases to ₹20 lakh. If the Client removes any item thereafter:</p><p><strong><span style="color:#b02a37;">Service Charge: A service charge of twenty percent (20%) of the value of the removed items shall be charged separately.</span></strong></p><p style="font-size:0.875em;color:#6c757d;">Note: In such cases, Example 1 and Example 2 shall not apply.</p>`,
];

const DEFAULT_NOTE_HTML =
  `<p>All charges are applicable due to resource allocation, design efforts, and operational planning already undertaken by the company.</p>` +
  `<p><strong><span style="color:#dc3545;">Discount is not applicable in any type of either partial or full cancellation</span></strong></p>`;

const CARD_STYLE =
  "flex:1 1 260px;min-width:0;padding:16px;border:1px solid #dee2e6;border-radius:6px;background-color:#f8f9fa;";
const NOTE_STYLE =
  "margin:0 0 16px;padding:16px;border:1px solid #ffda6a;border-radius:6px;background-color:#fff3cd;color:#664d03;";

const DEFAULT_DESCRIPTION =
  "All charges are applicable due to resource allocation, design efforts, and operational planning already undertaken by the company to ensure the highest quality for your project.";

// ---- Layout: identical to the website's original design (Bootstrap values written inline,
// so the editor canvas and the website look the same) ----
// description (narrow, centred, muted) -> divider -> bordered box [title, table, "Examples:",
// 3 cards, closing note]
const DESC_STYLE = "text-align:center;margin:0;";
const DESC_INNER_STYLE =
  "max-width:min(100%,880px);margin:0 auto;color:#6c757d;font-size:16px;font-weight:300;line-height:1.5;";
const DIVIDER_HTML = `<hr data-hc="divider" style="border:0;border-top:1px solid rgba(33,37,41,0.25);margin:48px 0;opacity:1;height:0;">`;
const BOX_STYLE =
  "background-color:#fff;padding:clamp(24px,6vw,48px);border:1px solid #dee2e6;border-radius:6px;box-shadow:0 2px 4px rgba(0,0,0,0.075);";
const POLICY_TITLE_HTML = `<h4 style="font-weight:bold;color:#212529;margin:0 0 24px;padding-bottom:16px;border-bottom:1px solid #dee2e6;">Official Policy Details &amp; Conditions</h4>`;

const descriptionHtmlBody = (description) => {
  const text = String(description || "").trim();
  if (!text) return `<p>${DEFAULT_DESCRIPTION}</p>`;
  return /<[a-z][\s\S]*>/i.test(text) ? text : `<p>${escapeHtml(text)}</p>`;
};

// data-hc-v marks documents already in this layout.
const buildLayout = (descBody, boxInner, withTitle = true) =>
  `<div data-hc="desc" data-hc-v="4" style="${DESC_STYLE}"><div style="${DESC_INNER_STYLE}">${descBody}</div></div>${DIVIDER_HTML}` +
  `<div data-hc="box" style="${BOX_STYLE}">${withTitle ? POLICY_TITLE_HTML : ""}${boxInner}</div>`;

// Documents saved by earlier versions (flat, or with a different divider / box) are rebuilt in
// the layout above. Matching is tolerant, because the editor re-writes style attributes on save.
const V3_RE =
  /^\s*<div[^>]*data-hc="desc"[^>]*>([\s\S]*)<\/div>\s*<hr[^>]*data-hc="divider"[^>]*>\s*<div[^>]*data-hc="box"[^>]*>([\s\S]*)<\/div>\s*$/;
const V1_RE = /^\s*<div[^>]*data-hc="desc"[^>]*>([\s\S]*?)<\/div>\s*(<h4[\s\S]*)$/;
const upgradeLayout = (html) => {
  if (html.includes('data-hc-v="4"')) return html;
  let m = html.match(V3_RE);
  if (m) return buildLayout(m[1], m[2], false);
  m = html.match(V1_RE);
  if (m) return buildLayout(m[1], m[2], false);
  return html;
};

export const composePolicyHtml = ({ description, tableHtml, cards, noteHtml }) => {
  const cardsHtml = (cards || [])
    .map((c) => `<div data-hc="col" style="${CARD_STYLE}">${c}</div>`)
    .join("");

  const inner =
    (tableHtml ? `<div style="margin-bottom:48px;">${tableHtml}</div>` : "") +
    (cardsHtml
      ? `<h5 style="font-weight:bold;margin:0 0 24px;">Examples:</h5>` +
        `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:24px;margin-bottom:24px;">${cardsHtml}</div>`
      : "") +
    (noteHtml ? `<div data-hc="note" style="${NOTE_STYLE}">${noteHtml}</div>` : "");

  return buildLayout(descriptionHtmlBody(description), inner);
};

// Returns { html, id }. id = saved policy_content record (null if not saved yet).
export const getPolicyHtml = (list) => {
  const items = Array.isArray(list) ? list : [];

  const description = items.find((i) => i.json_content?.section === "heading")?.json_content
    ?.description_text;

  const saved = items.find((i) => i.json_content?.section === POLICY_SECTION);
  if (saved && typeof saved.json_content?.content_html === "string") {
    // Saved before the description joined the editor: put the old description in front.
    const html = saved.json_content.merged
      ? upgradeLayout(saved.json_content.content_html)
      : buildLayout(descriptionHtmlBody(description), saved.json_content.content_html);
    return { html, id: saved.id };
  }

  const tableRecord = items.find((i) => i.json_content?.section === "table");
  const tableHtml =
    tableRecord?.json_content?.tableHtml ||
    buildTableHtmlFromLegacyRows(items) ||
    DEFAULT_TABLE_HTML;

  const cardRecords = items
    .filter((i) => i.json_content?.section === "card")
    .sort((a, b) => (a.json_content?.order ?? 0) - (b.json_content?.order ?? 0))
    .map((i) => getCardBodyHtml(i.json_content));
  const cards = cardRecords.length > 0 ? cardRecords : DEFAULT_CARDS;

  // Same rules the website used before: saved note HTML if it has text, otherwise the two
  // old lines, each falling back to its default text.
  const noteRecord = items.find((i) => i.json_content?.section === "footer_note")?.json_content;
  const savedNote = String(noteRecord?.note_html || "").replace(/<[^>]*>|&nbsp;|\s/g, "")
    ? noteRecord.note_html
    : "";
  const noteHtml =
    savedNote ||
    `<p>${escapeHtml(
      noteRecord?.line1 ||
        "All charges are applicable due to resource allocation, design efforts, and operational planning already undertaken by the company."
    )}</p><p><strong><span style="color:#b02a37;">${escapeHtml(
      noteRecord?.line2 || "Discount is not applicable in any type of either partial or full cancellation"
    )}</span></strong></p>`;

  return { html: composePolicyHtml({ description, tableHtml, cards, noteHtml }), id: null };
};
