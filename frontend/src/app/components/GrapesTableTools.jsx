// "use client";

// import { useEffect, useState } from "react";

// // Table toolbar + drag-to-resize for GrapesEditorComponent.
// // Row/column actions reuse the editor's existing "hc-*" commands and cell settings.

// const EDGE = 6; // px from a border where dragging starts

// const tagOf = (c) => String(c?.get?.("tagName") || "").toLowerCase();

// const cellOf = (component) => {
//     let node = component;
//     while (node && !["td", "th"].includes(tagOf(node))) node = node.parent?.();
//     return node || null;
// };

// // Set a cell property again even if the typed value did not change.
// const applySize = (cell, name, value) => {
//     cell.set(name, "", { silent: true });
//     cell.set(name, value);
// };

// const bindResize = (editor, doc) => {
//     const win = doc.defaultView;
//     let drag = null;

//     const hit = (event) => {
//         const el = event.target?.closest?.("td, th");
//         if (!el) return null;
//         const box = el.getBoundingClientRect();
//         if (box.right - event.clientX <= EDGE) return { el, axis: "x", box };
//         if (box.bottom - event.clientY <= EDGE) return { el, axis: "y", box };
//         return null;
//     };

//     const down = (event) => {
//         const found = event.button === 0 && hit(event);
//         if (!found) return;
//         event.preventDefault();
//         event.stopPropagation();

//         const { el, axis, box } = found;
//         const table = el.closest("table");
//         const targets =
//             axis === "x"
//                 ? Array.from(table.rows).map((tr) => tr.cells[el.cellIndex]).filter(Boolean)
//                 : [el.parentElement];

//         drag = {
//             el,
//             axis,
//             table,
//             targets,
//             saved: targets.map((t) => t.style.cssText),
//             start: axis === "x" ? event.clientX : event.clientY,
//             size: axis === "x" ? box.width : box.height,
//             value: null,
//         };
//     };

//     const move = (event) => {
//         if (!drag) {
//             const found = hit(event);
//             doc.body.style.cursor = found ? (found.axis === "x" ? "col-resize" : "row-resize") : "";
//             return;
//         }
//         event.preventDefault();
//         const position = drag.axis === "x" ? event.clientX : event.clientY;
//         const px = Math.max(30, drag.size + position - drag.start);

//         if (drag.axis === "x") {
//             // Percent keeps the table responsive on tablet / mobile.
//             const percent = Math.min(95, (px / drag.table.getBoundingClientRect().width) * 100);
//             drag.value = `${percent.toFixed(1)}%`;
//         } else {
//             drag.value = `${Math.round(px)}px`;
//         }

//         drag.targets.forEach((t) => {
//             t.style[drag.axis === "x" ? "width" : "height"] = drag.value;
//         });
//     };

//     const up = () => {
//         if (!drag) return;
//         const { el, axis, targets, saved, value } = drag;
//         drag = null;
//         doc.body.style.cursor = "";
//         targets.forEach((t, i) => {
//             t.style.cssText = saved[i];
//         });
//         if (!value) return;

//         const cell = editor.getWrapper().find("td, th").find((c) => c.getEl() === el);
//         if (!cell) return;
//         editor.select(cell);
//         applySize(cell, axis === "x" ? "hcColWidth" : "hcRowHeight", value);
//     };

//     doc.addEventListener("pointerdown", down, true);
//     doc.addEventListener("pointermove", move, true);
//     doc.addEventListener("pointerup", up, true);
//     win.addEventListener("blur", up);

//     // Stop GrapesJS from selecting / dragging while a border is being pulled.
//     const block = (event) => {
//         if (drag || hit(event)) {
//             event.preventDefault();
//             event.stopPropagation();
//         }
//     };
//     doc.addEventListener("mousedown", block, true);
//     doc.addEventListener("dragstart", block, true);

//     return () => {
//         doc.removeEventListener("pointerdown", down, true);
//         doc.removeEventListener("pointermove", move, true);
//         doc.removeEventListener("pointerup", up, true);
//         doc.removeEventListener("mousedown", block, true);
//         doc.removeEventListener("dragstart", block, true);
//         win?.removeEventListener("blur", up);
//     };
// };

// export default function GrapesTableTools({ editor }) {
//     const [cell, setCell] = useState(null);
//     const [width, setWidth] = useState("");
//     const [height, setHeight] = useState("");

//     useEffect(() => {
//         if (!editor) return undefined;

//         const unbinders = new Map();
//         const bind = () => {
//             try {
//                 const doc = editor.Canvas.getDocument();
//                 if (doc?.body && !unbinders.has(doc)) unbinders.set(doc, bindResize(editor, doc));
//             } catch {
//                 /* canvas not ready */
//             }
//         };
//         const sync = () => {
//             const next = cellOf(editor.getSelected());
//             setCell(next);
//             setWidth(next?.getStyle?.().width || "");
//             setHeight(next?.parent?.()?.getStyle?.().height || "");
//         };

//         const events = "component:selected component:deselected";
//         editor.on(events, sync);
//         editor.on("load canvas:frame:load", bind);
//         bind();

//         return () => {
//             try {
//                 editor.off(events, sync);
//                 editor.off("load canvas:frame:load", bind);
//             } catch {
//                 /* editor destroyed */
//             }
//             unbinders.forEach((unbind) => unbind());
//             setCell(null);
//         };
//     }, [editor]);

//     // The bar changes the editor's position, so let GrapesJS re-measure.
//     const open = Boolean(cell);
//     useEffect(() => {
//         const frame = requestAnimationFrame(() => {
//             try {
//                 editor?.refresh();
//             } catch {
//                 /* ignore */
//             }
//         });
//         return () => cancelAnimationFrame(frame);
//     }, [open, editor]);

//     if (!cell) return null;

//     const run = (command) => {
//         editor.select(cell);
//         editor.runCommand(command);
//     };

//     const button = (label, command, danger) => (
//         <button
//             type="button"
//             className={`btn btn-sm ${danger ? "btn-outline-danger" : "btn-outline-secondary"}`}
//             onClick={() => run(command)}
//         >
//             {label}
//         </button>
//     );

//     const sizeInput = (label, value, setValue, name) => (
//         <label className="d-flex align-items-center gap-1 m-0">
//             {label}
//             <input
//                 type="text"
//                 className="form-control form-control-sm"
//                 style={{ width: 90 }}
//                 placeholder={name === "hcColWidth" ? "30%" : "80px"}
//                 value={value}
//                 onChange={(e) => setValue(e.target.value)}
//                 onBlur={() => value && applySize(cell, name, value)}
//                 onKeyDown={(e) => {
//                     // Enter must not submit the blog form.
//                     if (e.key === "Enter") {
//                         e.preventDefault();
//                         applySize(cell, name, value);
//                     }
//                 }}
//             />
//         </label>
//     );

//     return (
//         <div className="d-flex flex-wrap align-items-center gap-2 mb-2 p-2 border rounded" style={{ fontSize: 13 }}>
//             <b>Table:</b>
//             {button("+ Row above", "hc-row-above")}
//             {button("+ Row below", "hc-row-below")}
//             {button("+ Column left", "hc-col-left")}
//             {button("+ Column right", "hc-col-right")}
//             {button("Delete row", "hc-row-delete", true)}
//             {button("Delete column", "hc-col-delete", true)}
//             {sizeInput("Column width", width, setWidth, "hcColWidth")}
//             {sizeInput("Row height", height, setHeight, "hcRowHeight")}
//             <span className="text-muted">Or drag a cell’s right / bottom border.</span>
//         </div>
//     );
// }




"use client";

import { useEffect, useState } from "react";

// Table toolbar + drag-to-resize for GrapesEditorComponent.
// Row/column actions reuse the editor's existing "hc-*" commands and cell settings.

const EDGE = 4; // px from a border where dragging starts

const tagOf = (c) => String(c?.get?.("tagName") || "").toLowerCase();

const cellOf = (component) => {
    let node = component;
    while (node && !["td", "th"].includes(tagOf(node))) node = node.parent?.();
    return node || null;
};

// Set a cell property again even if the typed value did not change.
const applySize = (cell, name, value) => {
    cell.set(name, "", { silent: true });
    cell.set(name, value);
};

const bindResize = (editor, doc) => {
    const win = doc.defaultView;
    let drag = null;

    const hit = (event) => {
        // Never grab the border while text is being edited, or on a double-click
        // (double-click = start typing in the cell).
        if (editor.getEditing?.() || event.detail > 1) return null;
        const el = event.target?.closest?.("td, th");
        if (!el) return null;
        const box = el.getBoundingClientRect();
        if (box.right - event.clientX <= EDGE) return { el, axis: "x", box };
        if (box.bottom - event.clientY <= EDGE) return { el, axis: "y", box };
        return null;
    };

    // pointer events always report detail = 0, so detect a double-click by timing.
    let lastDown = 0;
    const down = (event) => {
        const now = Date.now();
        const isSecondClick = now - lastDown < 350;
        lastDown = now;
        if (isSecondClick) return;
        const found = event.button === 0 && hit(event);
        if (!found) return;
        event.preventDefault();
        event.stopPropagation();

        const { el, axis, box } = found;
        try {
            el.setPointerCapture?.(event.pointerId);
        } catch {
            /* ignore */
        }
        const table = el.closest("table");
        const targets =
            axis === "x"
                ? Array.from(table.rows).map((tr) => tr.cells[el.cellIndex]).filter(Boolean)
                : [el.parentElement];

        drag = {
            el,
            axis,
            table,
            targets,
            saved: targets.map((t) => t.style.cssText),
            start: axis === "x" ? event.clientX : event.clientY,
            size: axis === "x" ? box.width : box.height,
            value: null,
        };
    };

    const move = (event) => {
        if (!drag) {
            const found = hit(event);
            doc.body.style.cursor = found ? (found.axis === "x" ? "col-resize" : "row-resize") : "";
            return;
        }
        event.preventDefault();
        const position = drag.axis === "x" ? event.clientX : event.clientY;
        const px = Math.max(30, drag.size + position - drag.start);

        if (drag.axis === "x") {
            // Percent keeps the table responsive on tablet / mobile.
            const percent = Math.min(95, (px / drag.table.getBoundingClientRect().width) * 100);
            drag.value = `${percent.toFixed(1)}%`;
        } else {
            drag.value = `${Math.round(px)}px`;
        }

        drag.targets.forEach((t) => {
            t.style[drag.axis === "x" ? "width" : "height"] = drag.value;
        });
    };

    const up = () => {
        if (!drag) return;
        const { el, axis, targets, saved, value } = drag;
        drag = null;
        doc.body.style.cursor = "";
        targets.forEach((t, i) => {
            t.style.cssText = saved[i];
        });
        if (!value) return;

        const cell = editor.getWrapper().find("td, th").find((c) => c.getEl() === el);
        if (!cell) return;
        editor.select(cell);
        applySize(cell, axis === "x" ? "hcColWidth" : "hcRowHeight", value);
    };

    doc.addEventListener("pointerdown", down, true);
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
    win.addEventListener("blur", up);

    // Stop GrapesJS from selecting / dragging while a border is being pulled.
    const block = (event) => {
        if (drag || hit(event)) {
            event.preventDefault();
            event.stopPropagation();
        }
    };
    doc.addEventListener("mousedown", block, true);
    doc.addEventListener("dragstart", block, true);

    return () => {
        doc.removeEventListener("pointerdown", down, true);
        doc.removeEventListener("pointermove", move, true);
        doc.removeEventListener("pointerup", up, true);
        doc.removeEventListener("pointercancel", up, true);
        doc.removeEventListener("mousedown", block, true);
        doc.removeEventListener("dragstart", block, true);
        win?.removeEventListener("blur", up);
    };
};

export default function GrapesTableTools({ editor }) {
    const [cell, setCell] = useState(null);
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");

    useEffect(() => {
        if (!editor) return undefined;

        const unbinders = new Map();
        const bind = () => {
            try {
                const doc = editor.Canvas.getDocument();
                if (doc?.body && !unbinders.has(doc)) unbinders.set(doc, bindResize(editor, doc));
            } catch {
                /* canvas not ready */
            }
        };
        const sync = () => {
            const next = cellOf(editor.getSelected());
            setCell(next);
            setWidth(next?.getStyle?.().width || "");
            setHeight(next?.parent?.()?.getStyle?.().height || "");
        };

        const events = "component:selected component:deselected";
        editor.on(events, sync);
        editor.on("load canvas:frame:load", bind);
        bind();

        return () => {
            try {
                editor.off(events, sync);
                editor.off("load canvas:frame:load", bind);
            } catch {
                /* editor destroyed */
            }
            unbinders.forEach((unbind) => unbind());
            setCell(null);
        };
    }, [editor]);

    // The bar is ALWAYS rendered (buttons just stay disabled until a cell is selected).
    // Showing / hiding it used to push the editor down on every click, which broke
    // double-click-to-edit and the border drag.
    const off = !cell || !editor;

    const run = (command) => {
        if (off) return;
        editor.select(cell);
        editor.runCommand(command);
    };

    const button = (label, command, danger) => (
        <button
            type="button"
            className={`btn btn-sm ${danger ? "btn-outline-danger" : "btn-outline-secondary"}`}
            disabled={off}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(command)}
        >
            {label}
        </button>
    );

    const sizeInput = (label, value, setValue, name) => (
        <label className="d-flex align-items-center gap-1 m-0">
            {label}
            <input
                type="text"
                className="form-control form-control-sm"
                style={{ width: 90 }}
                placeholder={name === "hcColWidth" ? "30%" : "80px"}
                value={value}
                disabled={off}
                onChange={(e) => setValue(e.target.value)}
                onBlur={() => !off && value && applySize(cell, name, value)}
                onKeyDown={(e) => {
                    // Enter must not submit the blog form.
                    if (e.key === "Enter") {
                        e.preventDefault();
                        if (!off) applySize(cell, name, value);
                    }
                }}
            />
        </label>
    );

    return (
        <div
            className="d-flex flex-wrap align-items-center gap-2 mb-2 p-2 border rounded"
            style={{ fontSize: 13, minHeight: 52, opacity: off ? 0.6 : 1 }}
        >
            <b>Table:</b>
            {button("+ Row above", "hc-row-above")}
            {button("+ Row below", "hc-row-below")}
            {button("+ Column left", "hc-col-left")}
            {button("+ Column right", "hc-col-right")}
            {button("Delete row", "hc-row-delete", true)}
            {button("Delete column", "hc-col-delete", true)}
            {sizeInput("Column width", width, setWidth, "hcColWidth")}
            {sizeInput("Row height", height, setHeight, "hcRowHeight")}
            <span className="text-muted">
                {off ? "Click a table cell to use these tools." : "Or drag a cell’s right / bottom border."}
            </span>
        </div>
    );
}
