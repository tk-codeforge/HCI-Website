// "Show on devices" checkboxes (Desktop / Tablet / Mobile) for every element and image in the page editor.
//
// How it works:
//  - Unticking a device writes data-visible-<device>="false" on that element (the same attribute the
//    existing Section Builder / blog / city pages use). Ticked = no attribute, so old content is untouched.
//  - The website hides those elements with the global CSS rules in globals.css.
//  - Everything is wrapped in try/catch: if anything here fails the editor keeps working normally.

const DEVICES = [
    { id: "desktop", label: "Desktop" },
    { id: "tablet", label: "Tablet" },
    { id: "mobile", label: "Mobile" },
];
const TRAIT_NAME = "hci-visible-on";
const attrName = (device) => `data-visible-${device}`;

const CANVAS_CSS = `
[data-visible-desktop="false"], [data-visible-tablet="false"], [data-visible-mobile="false"] {
  outline: 2px dashed #dc3545 !important; outline-offset: -2px; opacity: .55;
}`;

export function registerDeviceVisibility(editor) {
    try {
        editor.TraitManager.addType(TRAIT_NAME, {
            createInput() {
                const el = document.createElement("div");
                el.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;padding:4px 0;";
                DEVICES.forEach((device) => {
                    const label = document.createElement("label");
                    label.style.cssText = "display:flex;align-items:center;gap:4px;cursor:pointer;margin:0;";
                    const input = document.createElement("input");
                    input.type = "checkbox";
                    input.checked = true;
                    input.setAttribute("data-device", device.id);
                    label.appendChild(input);
                    label.appendChild(document.createTextNode(device.label));
                    el.appendChild(label);
                });
                return el;
            },
            onEvent({ elInput, component }) {
                const attributes = { ...(component.getAttributes() || {}) };
                DEVICES.forEach((device) => {
                    const box = elInput.querySelector(`[data-device="${device.id}"]`);
                    if (box?.checked) delete attributes[attrName(device.id)];
                    else attributes[attrName(device.id)] = "false";
                });
                component.setAttributes(attributes);
            },
            onUpdate({ elInput, component }) {
                const attributes = component.getAttributes() || {};
                DEVICES.forEach((device) => {
                    const box = elInput.querySelector(`[data-device="${device.id}"]`);
                    if (box) box.checked = attributes[attrName(device.id)] !== "false";
                });
            },
        });

        editor.on("component:selected", (component) => {
            try {
                if (!component || component.get("type") === "wrapper" || component.get("type") === "textnode") return;
                const traits = component.get("traits");
                const has = traits?.some?.((trait) => trait.get("name") === TRAIT_NAME);
                if (has) return;
                component.addTrait({ type: TRAIT_NAME, name: TRAIT_NAME, label: "Show on devices", changeProp: false });
                editor.trigger("component:toggled"); // refresh the Settings panel
            } catch {
                /* never block selecting */
            }
        });

        editor.on("load", () => {
            try {
                const doc = editor.Canvas.getFrameEl()?.contentDocument;
                if (!doc || doc.getElementById("hci-visibility-canvas-css")) return;
                const style = doc.createElement("style");
                style.id = "hci-visibility-canvas-css"; // preview only, never saved with the content
                style.textContent = CANVAS_CSS;
                doc.head.appendChild(style);
            } catch {
                /* preview only */
            }
        });
    } catch {
        /* editor still works without the visibility control */
    }
}
