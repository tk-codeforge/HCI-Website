// // // "Show on devices" checkboxes (Desktop / Tablet / Mobile) for every element and image in the page editor.
// // //
// // // How it works:
// // //  - Unticking a device writes data-visible-<device>="false" on that element (the same attribute the
// // //    existing Section Builder / blog / city pages use). Ticked = no attribute, so old content is untouched.
// // //  - The website hides those elements with the global CSS rules in globals.css.
// // //  - Everything is wrapped in try/catch: if anything here fails the editor keeps working normally.

// // const DEVICES = [
// //     { id: "desktop", label: "Desktop" },
// //     { id: "tablet", label: "Tablet" },
// //     { id: "mobile", label: "Mobile" },
// // ];
// // const TRAIT_NAME = "hci-visible-on";
// // const attrName = (device) => `data-visible-${device}`;

// // const CANVAS_CSS = `
// // [data-visible-desktop="false"], [data-visible-tablet="false"], [data-visible-mobile="false"] {
// //   outline: 2px dashed #dc3545 !important; outline-offset: -2px; opacity: .55;
// // }`;

// // export function registerDeviceVisibility(editor) {
// //     try {
// //         editor.TraitManager.addType(TRAIT_NAME, {
// //             createInput() {
// //                 const el = document.createElement("div");
// //                 el.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;padding:4px 0;";
// //                 DEVICES.forEach((device) => {
// //                     const label = document.createElement("label");
// //                     label.style.cssText = "display:flex;align-items:center;gap:4px;cursor:pointer;margin:0;";
// //                     const input = document.createElement("input");
// //                     input.type = "checkbox";
// //                     input.checked = true;
// //                     input.setAttribute("data-device", device.id);
// //                     label.appendChild(input);
// //                     label.appendChild(document.createTextNode(device.label));
// //                     el.appendChild(label);
// //                 });
// //                 return el;
// //             },
// //             onEvent({ elInput, component }) {
// //                 const attributes = { ...(component.getAttributes() || {}) };
// //                 DEVICES.forEach((device) => {
// //                     const box = elInput.querySelector(`[data-device="${device.id}"]`);
// //                     if (box?.checked) delete attributes[attrName(device.id)];
// //                     else attributes[attrName(device.id)] = "false";
// //                 });
// //                 component.setAttributes(attributes);
// //             },
// //             onUpdate({ elInput, component }) {
// //                 const attributes = component.getAttributes() || {};
// //                 DEVICES.forEach((device) => {
// //                     const box = elInput.querySelector(`[data-device="${device.id}"]`);
// //                     if (box) box.checked = attributes[attrName(device.id)] !== "false";
// //                 });
// //             },
// //         });

// //         editor.on("component:selected", (component) => {
// //             try {
// //                 if (!component || component.get("type") === "wrapper" || component.get("type") === "textnode") return;
// //                 const traits = component.get("traits");
// //                 const has = traits?.some?.((trait) => trait.get("name") === TRAIT_NAME);
// //                 if (has) return;
// //                 component.addTrait({ type: TRAIT_NAME, name: TRAIT_NAME, label: "Show on devices", changeProp: false });
// //                 editor.trigger("component:toggled"); // refresh the Settings panel
// //             } catch {
// //                 /* never block selecting */
// //             }
// //         });

// //         editor.on("load", () => {
// //             try {
// //                 const doc = editor.Canvas.getFrameEl()?.contentDocument;
// //                 if (!doc || doc.getElementById("hci-visibility-canvas-css")) return;
// //                 const style = doc.createElement("style");
// //                 style.id = "hci-visibility-canvas-css"; // preview only, never saved with the content
// //                 style.textContent = CANVAS_CSS;
// //                 doc.head.appendChild(style);
// //             } catch {
// //                 /* preview only */
// //             }
// //         });
// //     } catch {
// //         /* editor still works without the visibility control */
// //     }
// // }




// // "Show on devices" checkboxes (Desktop / Tablet / Mobile) for every element and image in the page editor.
// //
// // How it works:
// //  - Unticking a device writes data-visible-<device>="false" on that element (the same attribute the
// //    existing Section Builder / blog / city pages use). Ticked = no attribute, so old content is untouched.
// //  - The website hides those elements with the global CSS rules in globals.css.
// //  - Everything is wrapped in try/catch: if anything here fails the editor keeps working normally.

// const DEVICES = [
//     { id: "desktop", label: "Desktop" },
//     { id: "tablet", label: "Tablet" },
//     { id: "mobile", label: "Mobile" },
// ];
// const TRAIT_NAME = "hci-visible-on";
// const attrName = (device) => `data-visible-${device}`;

// // Hidden on SOME device: red dashed outline. Hidden on the device that is selected at the top of the
// // editor right now: also faded, so you can see what that screen will not show.
// const CANVAS_CSS = `
// [data-visible-desktop="false"], [data-visible-tablet="false"], [data-visible-mobile="false"] {
//   outline: 2px dashed #dc3545 !important; outline-offset: -2px;
// }
// html[data-hci-device="desktop"] [data-visible-desktop="false"],
// html[data-hci-device="tablet"] [data-visible-tablet="false"],
// html[data-hci-device="mobile"] [data-visible-mobile="false"] {
//   opacity: .25;
// }`;

// export function registerDeviceVisibility(editor) {
//     try {
//         editor.TraitManager.addType(TRAIT_NAME, {
//             createInput() {
//                 const el = document.createElement("div");
//                 el.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;padding:4px 0;";
//                 DEVICES.forEach((device) => {
//                     const label = document.createElement("label");
//                     label.style.cssText = "display:flex;align-items:center;gap:6px;cursor:pointer;margin:0;";
//                     const input = document.createElement("input");
//                     input.type = "checkbox";
//                     input.checked = true;
//                     // The dark Settings panel hides plain checkboxes, so draw them explicitly.
//                     input.style.cssText =
//                         "-webkit-appearance:checkbox;appearance:auto;width:16px;height:16px;min-height:0;margin:0;opacity:1;position:static;background:#fff;accent-color:#ff914d;cursor:pointer;";
//                     input.setAttribute("data-device", device.id);
//                     label.appendChild(input);
//                     label.appendChild(document.createTextNode(device.label));
//                     el.appendChild(label);
//                 });
//                 const hint = document.createElement("div");
//                 hint.style.cssText = "flex-basis:100%;font-size:11px;opacity:.75;line-height:1.4;";
//                 hint.textContent =
//                     "Ticked = shown on that screen. For a different image per screen: add one image for each screen and tick only the screens it is for.";
//                 el.appendChild(hint);
//                 return el;
//             },
//             onEvent({ elInput, component }) {
//                 const attributes = { ...(component.getAttributes() || {}) };
//                 DEVICES.forEach((device) => {
//                     const box = elInput.querySelector(`[data-device="${device.id}"]`);
//                     if (box?.checked) delete attributes[attrName(device.id)];
//                     else attributes[attrName(device.id)] = "false";
//                 });
//                 component.setAttributes(attributes);
//             },
//             onUpdate({ elInput, component }) {
//                 const attributes = component.getAttributes() || {};
//                 DEVICES.forEach((device) => {
//                     const box = elInput.querySelector(`[data-device="${device.id}"]`);
//                     if (box) box.checked = attributes[attrName(device.id)] !== "false";
//                 });
//             },
//         });

//         editor.on("component:selected", (component) => {
//             try {
//                 if (!component || component.get("type") === "wrapper" || component.get("type") === "textnode") return;
//                 const traits = component.get("traits");
//                 const has = traits?.some?.((trait) => trait.get("name") === TRAIT_NAME);
//                 if (has) return;
//                 component.addTrait({ type: TRAIT_NAME, name: TRAIT_NAME, label: "Show on devices (tick where it is shown)", changeProp: false });
//                 editor.trigger("component:toggled"); // refresh the Settings panel
//             } catch {
//                 /* never block selecting */
//             }
//         });

//         // Tell the canvas which device is selected, so hidden elements fade on that device only.
//         const syncDeviceAttr = () => {
//             try {
//                 const doc = editor.Canvas.getFrameEl()?.contentDocument;
//                 const id = String(editor.getDevice() || "desktop").toLowerCase();
//                 doc?.documentElement?.setAttribute("data-hci-device", id);
//             } catch {
//                 /* preview only */
//             }
//         };
//         editor.on("change:device", () => requestAnimationFrame(syncDeviceAttr));

//         editor.on("load", () => {
//             syncDeviceAttr();
//             try {
//                 const doc = editor.Canvas.getFrameEl()?.contentDocument;
//                 if (!doc || doc.getElementById("hci-visibility-canvas-css")) return;
//                 const style = doc.createElement("style");
//                 style.id = "hci-visibility-canvas-css"; // preview only, never saved with the content
//                 style.textContent = CANVAS_CSS;
//                 doc.head.appendChild(style);
//             } catch {
//                 /* preview only */
//             }
//         });
//     } catch {
//         /* editor still works without the visibility control */
//     }
// }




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

// Hidden on SOME device: red dashed outline. Hidden on the device that is selected at the top of the
// editor right now: also faded, so you can see what that screen will not show.
const CANVAS_CSS = `
[data-visible-desktop="false"], [data-visible-tablet="false"], [data-visible-mobile="false"] {
  outline: 2px dashed #dc3545 !important; outline-offset: -2px;
}
html[data-hci-device="desktop"] [data-visible-desktop="false"],
html[data-hci-device="tablet"] [data-visible-tablet="false"],
html[data-hci-device="mobile"] [data-visible-mobile="false"] {
  opacity: .25;
}`;

export function registerDeviceVisibility(editor) {
    try {
        editor.TraitManager.addType(TRAIT_NAME, {
            createInput() {
                const el = document.createElement("div");
                el.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;padding:4px 0;";
                DEVICES.forEach((device) => {
                    const label = document.createElement("label");
                    label.style.cssText = "display:flex;align-items:center;gap:6px;cursor:pointer;margin:0;";
                    const input = document.createElement("input");
                    input.type = "checkbox";
                    input.checked = true;
                    // The dark Settings panel hides plain checkboxes, so draw them explicitly.
                    input.style.cssText =
                        "-webkit-appearance:checkbox;appearance:auto;width:16px;height:16px;min-height:0;margin:0;opacity:1;position:static;background:#fff;accent-color:#ff914d;cursor:pointer;";
                    input.setAttribute("data-device", device.id);
                    label.appendChild(input);
                    label.appendChild(document.createTextNode(device.label));
                    el.appendChild(label);
                });
                const hint = document.createElement("div");
                hint.style.cssText = "flex-basis:100%;font-size:11px;opacity:.75;line-height:1.4;";
                hint.textContent =
                    "Ticked = shown on that screen. For a different image per screen: add one image for each screen and tick only the screens it is for.";
                el.appendChild(hint);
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
                component.addTrait({ type: TRAIT_NAME, name: TRAIT_NAME, label: "Show on devices (tick where it is shown)", changeProp: false });
                editor.trigger("component:toggled"); // refresh the Settings panel
            } catch {
                /* never block selecting */
            }
        });

        // Tell the canvas which device is selected, so hidden elements fade on that device only.
        const syncDeviceAttr = () => {
            try {
                const doc = editor.Canvas.getFrameEl()?.contentDocument;
                const id = String(editor.getDevice() || "desktop").toLowerCase();
                doc?.documentElement?.setAttribute("data-hci-device", id);
            } catch {
                /* preview only */
            }
        };
        editor.on("change:device", () => requestAnimationFrame(syncDeviceAttr));

        editor.on("load", () => {
            syncDeviceAttr();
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
