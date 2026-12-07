// "use client";

// import { useLayoutEffect, useMemo, useRef, useState } from "react";
// import { CKEditor } from "@ckeditor/ckeditor5-react";
// import DOMPurify from "isomorphic-dompurify";
// import {
//     Autoformat,
//     BlockQuote,
//     Bold,
//     ButtonView,
//     ClassicEditor,
//     Essentials,
//     FontColor,
//     FontSize,
//     GeneralHtmlSupport,
//     Heading,
//     HtmlEmbed,
//     Image,
//     ImageCaption,
//     ImageInsert,
//     ImageResize,
//     ImageStyle,
//     ImageToolbar,
//     ImageUpload,
//     Indent,
//     IndentBlock,
//     Italic,
//     Link,
//     List,
//     ListProperties,
//     MediaEmbed,
//     Paragraph,
//     PasteFromOffice,
//     Plugin,
//     SourceEditing,
//     Table,
//     TableCaption,
//     TableCellProperties,
//     TableColumnResize,
//     TableProperties,
//     TableToolbar,
//     Undo,
// } from "ckeditor5";

// import CustomUploadAdapterPlugin, {
//     requireAltTextPrompt,
// } from "./CustomUploadAdapter";

// import "ckeditor5/ckeditor5.css";

// const ARROW_SVG_MARKUP = `
// <svg viewBox="0 0 448 512" width="16" height="16">
//     <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/>
// </svg>`;
// const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

// const TICK_SVG_MARKUP = `
// <svg viewBox="0 0 24 24" width="24" height="24">
//     <circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/>
//     <path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
// </svg>`;
// const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

// function insertInlineIcon(editor, dataUri, altText) {
//     const position = editor.model.document.selection.getFirstPosition();

//     if (!position) {
//         return;
//     }

//     editor.model.change((writer) => {
//         const imageElement = writer.createElement("imageInline", {
//             src: dataUri,
//             alt: altText,
//         });

//         editor.model.insertContent(imageElement, position);
//     });
// }

// class InsertArrowIcon extends Plugin {
//     init() {
//         const editor = this.editor;
//         const selection = editor.model.document.selection;

//         editor.ui.componentFactory.add("insertArrowIcon", (locale) => {
//             const button = new ButtonView(locale);

//             button.set({
//                 label: "Insert Arrow Icon",
//                 withText: false,
//                 tooltip: true,
//                 icon: `
//                     <svg viewBox="0 0 448 512">
//                         <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/>
//                     </svg>
//                 `,
//             });

//             button.bind("isEnabled").to(selection, "isCollapsed");
//             button.on("execute", () => {
//                 insertInlineIcon(editor, ARROW_DATA_URI, "Arrow icon");
//             });

//             return button;
//         });
//     }
// }

// class InsertTickIcon extends Plugin {
//     init() {
//         const editor = this.editor;
//         const selection = editor.model.document.selection;

//         editor.ui.componentFactory.add("insertTickIcon", (locale) => {
//             const button = new ButtonView(locale);

//             button.set({
//                 label: "Insert Tick Icon",
//                 withText: false,
//                 tooltip: true,
//                 icon: `
//                     <svg viewBox="0 0 24 24">
//                         <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/>
//                         <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
//                     </svg>
//                 `,
//             });

//             button.bind("isEnabled").to(selection, "isCollapsed");
//             button.on("execute", () => {
//                 insertInlineIcon(editor, TICK_DATA_URI, "Tick icon");
//             });

//             return button;
//         });
//     }
// }

// /**
//  * Prompts for alt text when an image is inserted by paste/URL without alt text.
//  * File uploads are handled by the upload adapter and are skipped here while
//  * CKEditor has uploadId/uploadStatus on the temporary image model element.
//  */
// class MandatoryAltTextPlugin extends Plugin {
//     init() {
//         const editor = this.editor;
//         const pendingImages = new WeakSet();

//         editor.model.document.on("change:data", () => {
//             const changes = editor.model.document.differ.getChanges();

//             for (const entry of changes) {
//                 if (
//                     entry.type !== "insert" ||
//                     (entry.name !== "imageBlock" && entry.name !== "imageInline")
//                 ) {
//                     continue;
//                 }

//                 const imageElement = entry.position?.nodeAfter;

//                 if (!imageElement || pendingImages.has(imageElement)) {
//                     continue;
//                 }

//                 const existingAlt = String(imageElement.getAttribute("alt") || "").trim();
//                 if (existingAlt) {
//                     continue;
//                 }

//                 if (
//                     imageElement.hasAttribute("uploadId") ||
//                     imageElement.hasAttribute("uploadStatus")
//                 ) {
//                     continue;
//                 }

//                 pendingImages.add(imageElement);

//                 Promise.resolve()
//                     .then(() => requireAltTextPrompt())
//                     .then((value) => {
//                         const altText = String(value || "").trim();
//                         if (!altText) {
//                             return;
//                         }

//                         // CKEditor 5.44 deprecates string batch types such as
//                         // "transparent". Use BatchTypeOptions instead.
//                         editor.model.enqueueChange({ isUndoable: false }, (writer) => {
//                             const root = imageElement.root;

//                             if (!root || root.rootName === "$graveyard") {
//                                 return;
//                             }

//                             if (!String(imageElement.getAttribute("alt") || "").trim()) {
//                                 writer.setAttribute("alt", altText, imageElement);
//                             }
//                         });
//                     })
//                     .catch((error) => {
//                         if (error?.name !== "AbortError") {
//                             console.warn("Could not set image alternative text:", error);
//                         }
//                     })
//                     .finally(() => {
//                         pendingImages.delete(imageElement);
//                     });
//             }
//         });
//     }
// }

// /**
//  * Applies the alt text returned by the upload adapter through CKEditor’s
//  * documented uploadComplete event. The core ImageUploadEditing plugin remains
//  * responsible for applying the image src.
//  */
// class UploadedImageAltTextPlugin extends Plugin {
//     static get requires() {
//         return [ImageUpload];
//     }

//     init() {
//         const editor = this.editor;
//         const imageUploadEditing = editor.plugins.get("ImageUploadEditing");

//         imageUploadEditing.on(
//             "uploadComplete",
//             (event, { data, imageElement }) => {
//                 const altText = String(data?.alt || "").trim();
//                 const root = imageElement?.root;

//                 if (!altText || !root || root.rootName === "$graveyard") {
//                     return;
//                 }

//                 editor.model.change((writer) => {
//                     const currentRoot = imageElement.root;

//                     if (currentRoot && currentRoot.rootName !== "$graveyard") {
//                         writer.setAttribute("alt", altText, imageElement);
//                     }
//                 });
//             },
//             { priority: "high" }
//         );
//     }
// }

// const sanitizeEmbeddedHtml = (inputHtml) => {
//     const originalHtml = typeof inputHtml === "string" ? inputHtml : "";

//     const sanitizedHtml = DOMPurify.sanitize(originalHtml, {
//         ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form"],
//         ADD_ATTR: [
//             "allow",
//             "allowfullscreen",
//             "aria-label",
//             "aria-labelledby",
//             "class",
//             "frameborder",
//             "id",
//             "loading",
//             "name",
//             "rel",
//             "role",
//             "scrolling",
//             "style",
//             "target",
//             "title",
//         ],
//         FORBID_TAGS: ["script"],
//         FORBID_ATTR: ["srcdoc"],
//     });

//     return {
//         html: sanitizedHtml,
//         hasChanged: sanitizedHtml !== originalHtml,
//     };
// };

// const editorConfig = {
//     licenseKey: "GPL",

//     plugins: [
//         Autoformat,
//         BlockQuote,
//         Bold,
//         Essentials,
//         FontColor,
//         FontSize,
//         GeneralHtmlSupport,
//         Heading,
//         HtmlEmbed,
//         Image,
//         ImageCaption,
//         ImageInsert,
//         ImageResize,
//         ImageStyle,
//         ImageToolbar,
//         ImageUpload,
//         Indent,
//         IndentBlock,
//         Italic,
//         Link,
//         List,
//         ListProperties,
//         MediaEmbed,
//         Paragraph,
//         PasteFromOffice,
//         SourceEditing,
//         Table,
//         TableCaption,
//         TableCellProperties,
//         TableColumnResize,
//         TableProperties,
//         TableToolbar,
//         Undo,
//     ],

//     extraPlugins: [
//         CustomUploadAdapterPlugin,
//         InsertArrowIcon,
//         InsertTickIcon,
//         MandatoryAltTextPlugin,
//         UploadedImageAltTextPlugin,
//     ],

//     toolbar: {
//         items: [
//             "undo",
//             "redo",
//             "|",
//             "heading",
//             "|",
//             "fontSize",
//             "fontColor",
//             "bold",
//             "italic",
//             "blockQuote",
//             "|",
//             "link",
//             "imageUpload",
//             "insertTable",
//             "mediaEmbed",
//             "htmlEmbed",
//             "sourceEditing",
//             "|",
//             "bulletedList",
//             "numberedList",
//             "outdent",
//             "indent",
//             "insertArrowIcon",
//         ],
//         shouldNotGroupWhenFull: true,
//     },

//     ui: {
//         viewportOffset: { top: 70 },
//     },

//     fontSize: {
//         options: [10, 11, 12, 13, 14, 15, "default", 16, 17, 18, 19, 20],
//     },

//     heading: {
//         options: [
//             { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
//             { model: "heading1", view: "h1", title: "Heading 1", class: "ck-heading_heading1" },
//             { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
//             { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
//             { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
//             { model: "heading5", view: "h5", title: "Heading 5", class: "ck-heading_heading5" },
//             { model: "heading6", view: "h6", title: "Heading 6", class: "ck-heading_heading6" },
//         ],
//     },

//     link: {
//         addTargetToExternalLinks: true,
//         defaultProtocol: "https://",
//         decorators: {
//             openInNewTab: {
//                 mode: "manual",
//                 label: "Open in a new tab",
//                 attributes: {
//                     target: "_blank",
//                     rel: "noopener noreferrer",
//                 },
//             },
//         },
//     },

//     list: {
//         properties: {
//             styles: true,
//             startIndex: true,
//             reversed: true,
//         },
//     },

//     image: {
//         resizeUnit: "px",
//         resizeOptions: [
//             { name: "resizeImage:original", value: null, label: "Original" },
//             { name: "resizeImage:25", value: "25", label: "25px" },
//             { name: "resizeImage:30", value: "30", label: "30px" },
//             { name: "resizeImage:40", value: "40", label: "40px" },
//             { name: "resizeImage:50", value: "50", label: "50px" },
//             { name: "resizeImage:60", value: "60", label: "60px" },
//             { name: "resizeImage:70", value: "70", label: "70px" },
//             { name: "resizeImage:80", value: "80", label: "80px" },
//             { name: "resizeImage:90", value: "90", label: "90px" },
//             { name: "resizeImage:100", value: "100", label: "100px" },
//         ],
//         toolbar: [
//             "resizeImage",
//             "imageStyle:inline",
//             "imageStyle:block",
//             "imageStyle:side",
//             "|",
//             "imageTextAlternative",
//         ],
//     },

//     table: {
//         contentToolbar: [
//             "tableColumn",
//             "tableRow",
//             "mergeTableCells",
//             "toggleTableCaption",
//             "tableProperties",
//             "tableCellProperties",
//         ],
//     },

//     htmlSupport: {
//         allow: [
//             {
//                 name: /.*/,
//                 attributes: true,
//                 classes: true,
//                 styles: true,
//             },
//         ],
//         disallow: [
//             { name: "script" },
//             {
//                 name: /[\s\S]+/,
//                 attributes: { key: /^on.*$/i },
//             },
//             {
//                 name: /[\s\S]+/,
//                 attributes: { key: "srcdoc" },
//             },
//         ],
//     },

//     htmlEmbed: {
//         showPreviews: true,
//         sanitizeHtml: sanitizeEmbeddedHtml,
//     },

//     mediaEmbed: {
//         previewsInData: true,
//     },
// };

// const forceHttpsHtml = (html) => {
//     if (typeof html !== "string") {
//         return "";
//     }

//     return html.replace(
//         /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
//         "https://$1"
//     );
// };

// const CKEditorComponent = ({
//     pageData = "",
//     setPageData,
//     withTickIcon = false,
//     onEditorError,
// }) => {
//     const mountRef = useRef(null);
//     const [shouldMountEditor, setShouldMountEditor] = useState(false);

//     // Bootstrap keeps modal contents mounted when a modal is hidden. That was
//     // creating two CKEditor instances for Add/Edit forms that shared state.
//     // The hidden instance received parent data updates and could replace its
//     // document while an upload was pending. Mount the editor only when its
//     // containing Bootstrap modal is actually open. Editors outside modals keep
//     // the normal always-mounted behavior.
//     useLayoutEffect(() => {
//         const host = mountRef.current;

//         if (!host) {
//             return undefined;
//         }

//         const modal = host.closest(".modal");

//         if (!modal) {
//             setShouldMountEditor(true);
//             return undefined;
//         }

//         const syncModalVisibility = () => {
//             const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
//             setShouldMountEditor(isVisible);
//         };

//         syncModalVisibility();

//         const observer = new MutationObserver(syncModalVisibility);
//         observer.observe(modal, {
//             attributes: true,
//             attributeFilter: ["class", "style", "aria-hidden"],
//         });

//         return () => observer.disconnect();
//     }, []);

//     const config = useMemo(() => {
//         if (!withTickIcon) {
//             return editorConfig;
//         }

//         return {
//             ...editorConfig,
//             toolbar: {
//                 ...editorConfig.toolbar,
//                 items: [...editorConfig.toolbar.items, "insertTickIcon"],
//             },
//         };
//     }, [withTickIcon]);

//     return (
//         <div ref={mountRef} className="ckeditor-component-host">
//             {shouldMountEditor && (
//                 <CKEditor
//                     editor={ClassicEditor}
//                     data={typeof pageData === "string" ? pageData : ""}
//                     config={config}
//                     onChange={(event, editor) => {
//                         if (typeof setPageData !== "function" || !editor) {
//                             return;
//                         }

//                         setPageData(forceHttpsHtml(editor.getData()));
//                     }}
//                     onError={(error, details) => {
//                         console.error("CKEditor error:", error, details);

//                         if (typeof onEditorError === "function") {
//                             onEditorError(error, details);
//                         }
//                     }}
//                 />
//             )}
//         </div>
//     );
// };

// export default CKEditorComponent;



"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import DOMPurify from "isomorphic-dompurify";
import {
    Autoformat,
    BlockQuote,
    Bold,
    ButtonView,
    ClassicEditor,
    Essentials,
    FontColor,
    FontSize,
    GeneralHtmlSupport,
    Heading,
    HtmlEmbed,
    Image,
    ImageCaption,
    ImageInsert,
    ImageResize,
    ImageStyle,
    ImageToolbar,
    ImageUpload,
    Indent,
    IndentBlock,
    Italic,
    Link,
    List,
    ListProperties,
    MediaEmbed,
    Paragraph,
    PasteFromOffice,
    Plugin,
    SourceEditing,
    Table,
    TableCaption,
    TableCellProperties,
    TableColumnResize,
    TableProperties,
    TableToolbar,
    Undo,
} from "ckeditor5";

import CustomUploadAdapterPlugin from "./CustomUploadAdapter";
import { toast } from "react-toastify";

import "ckeditor5/ckeditor5.css";

const ARROW_SVG_MARKUP = `
<svg viewBox="0 0 448 512" width="16" height="16">
    <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#333333"/>
</svg>`;
const ARROW_DATA_URI = `data:image/svg+xml,${encodeURIComponent(ARROW_SVG_MARKUP)}`;

const TICK_SVG_MARKUP = `
<svg viewBox="0 0 24 24" width="24" height="24">
    <circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/>
    <path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const TICK_DATA_URI = `data:image/svg+xml,${encodeURIComponent(TICK_SVG_MARKUP)}`;

function insertInlineIcon(editor, dataUri, altText) {
    const position = editor.model.document.selection.getFirstPosition();

    if (!position) {
        return;
    }

    editor.model.change((writer) => {
        const imageElement = writer.createElement("imageInline", {
            src: dataUri,
            alt: altText,
        });

        editor.model.insertContent(imageElement, position);
    });
}

class InsertArrowIcon extends Plugin {
    init() {
        const editor = this.editor;
        const selection = editor.model.document.selection;

        editor.ui.componentFactory.add("insertArrowIcon", (locale) => {
            const button = new ButtonView(locale);

            button.set({
                label: "Insert Arrow Icon",
                withText: false,
                tooltip: true,
                icon: `
                    <svg viewBox="0 0 448 512">
                        <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/>
                    </svg>
                `,
            });

            button.bind("isEnabled").to(selection, "isCollapsed");
            button.on("execute", () => {
                insertInlineIcon(editor, ARROW_DATA_URI, "Arrow icon");
            });

            return button;
        });
    }
}

class InsertTickIcon extends Plugin {
    init() {
        const editor = this.editor;
        const selection = editor.model.document.selection;

        editor.ui.componentFactory.add("insertTickIcon", (locale) => {
            const button = new ButtonView(locale);

            button.set({
                label: "Insert Tick Icon",
                withText: false,
                tooltip: true,
                icon: `
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/>
                        <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                `,
            });

            button.bind("isEnabled").to(selection, "isCollapsed");
            button.on("execute", () => {
                insertInlineIcon(editor, TICK_DATA_URI, "Tick icon");
            });

            return button;
        });
    }
}

/**
 * Alt text is REQUIRED for every image, but there is no popup any more: the editor marks images without
 * alt text with a red outline and shows a hint to use the image toolbar's "Change image alternative text"
 * button. Saving is blocked while any image has no alt text (utils/imageAltGuard.js).
 * File uploads are handled by the upload adapter and are skipped here while
 * CKEditor has uploadId/uploadStatus on the temporary image model element.
 */
const ensureMissingAltStyle = () => {
    if (typeof document === "undefined" || document.getElementById("hc-ck-missing-alt-style")) return;
    const style = document.createElement("style");
    style.id = "hc-ck-missing-alt-style";
    style.textContent =
        '.ck-editor__editable img:not([alt]), .ck-editor__editable img[alt=""] { outline: 3px solid #dc3545; outline-offset: 2px; }';
    document.head.appendChild(style);
};

const notifyAltRequired = () => {
    toast.warn(
        'Alt text is required for every image: click the image and use "Change image alternative text" in the image toolbar.',
        { toastId: "ck-alt-required" }
    );
};

class MandatoryAltTextPlugin extends Plugin {
    init() {
        const editor = this.editor;
        ensureMissingAltStyle();
        const pendingImages = new WeakSet();

        editor.model.document.on("change:data", () => {
            const changes = editor.model.document.differ.getChanges();

            for (const entry of changes) {
                if (
                    entry.type !== "insert" ||
                    (entry.name !== "imageBlock" && entry.name !== "imageInline")
                ) {
                    continue;
                }

                const imageElement = entry.position?.nodeAfter;

                if (!imageElement || pendingImages.has(imageElement)) {
                    continue;
                }

                const existingAlt = String(imageElement.getAttribute("alt") || "").trim();
                if (existingAlt) {
                    continue;
                }

                if (
                    imageElement.hasAttribute("uploadId") ||
                    imageElement.hasAttribute("uploadStatus")
                ) {
                    continue;
                }

                // no popup: just remind the editor once; the image is outlined in red until it has alt text
                pendingImages.add(imageElement);
                notifyAltRequired();
            }
        });
    }
}

/**
 * Applies the alt text returned by the upload adapter through CKEditor’s
 * documented uploadComplete event. The core ImageUploadEditing plugin remains
 * responsible for applying the image src.
 */
class UploadedImageAltTextPlugin extends Plugin {
    static get requires() {
        return [ImageUpload];
    }

    init() {
        const editor = this.editor;
        const imageUploadEditing = editor.plugins.get("ImageUploadEditing");

        imageUploadEditing.on(
            "uploadComplete",
            (event, { data, imageElement }) => {
                const altText = String(data?.alt || "").trim();
                if (!altText) notifyAltRequired(); // uploaded without alt text: it is entered in the image toolbar
                const root = imageElement?.root;

                if (!altText || !root || root.rootName === "$graveyard") {
                    return;
                }

                editor.model.change((writer) => {
                    const currentRoot = imageElement.root;

                    if (currentRoot && currentRoot.rootName !== "$graveyard") {
                        writer.setAttribute("alt", altText, imageElement);
                    }
                });
            },
            { priority: "high" }
        );
    }
}

const sanitizeEmbeddedHtml = (inputHtml) => {
    const originalHtml = typeof inputHtml === "string" ? inputHtml : "";

    const sanitizedHtml = DOMPurify.sanitize(originalHtml, {
        ADD_TAGS: ["iframe", "section", "article", "main", "aside", "form"],
        ADD_ATTR: [
            "allow",
            "allowfullscreen",
            "aria-label",
            "aria-labelledby",
            "class",
            "frameborder",
            "id",
            "loading",
            "name",
            "rel",
            "role",
            "scrolling",
            "style",
            "target",
            "title",
        ],
        FORBID_TAGS: ["script"],
        FORBID_ATTR: ["srcdoc"],
    });

    return {
        html: sanitizedHtml,
        hasChanged: sanitizedHtml !== originalHtml,
    };
};

const editorConfig = {
    licenseKey: "GPL",

    plugins: [
        Autoformat,
        BlockQuote,
        Bold,
        Essentials,
        FontColor,
        FontSize,
        GeneralHtmlSupport,
        Heading,
        HtmlEmbed,
        Image,
        ImageCaption,
        ImageInsert,
        ImageResize,
        ImageStyle,
        ImageToolbar,
        ImageUpload,
        Indent,
        IndentBlock,
        Italic,
        Link,
        List,
        ListProperties,
        MediaEmbed,
        Paragraph,
        PasteFromOffice,
        SourceEditing,
        Table,
        TableCaption,
        TableCellProperties,
        TableColumnResize,
        TableProperties,
        TableToolbar,
        Undo,
    ],

    extraPlugins: [
        CustomUploadAdapterPlugin,
        InsertArrowIcon,
        InsertTickIcon,
        MandatoryAltTextPlugin,
        UploadedImageAltTextPlugin,
    ],

    toolbar: {
        items: [
            "undo",
            "redo",
            "|",
            "heading",
            "|",
            "fontSize",
            "fontColor",
            "bold",
            "italic",
            "blockQuote",
            "|",
            "link",
            "imageUpload",
            "insertTable",
            "mediaEmbed",
            "htmlEmbed",
            "sourceEditing",
            "|",
            "bulletedList",
            "numberedList",
            "outdent",
            "indent",
            "insertArrowIcon",
        ],
        shouldNotGroupWhenFull: true,
    },

    ui: {
        viewportOffset: { top: 70 },
    },

    fontSize: {
        options: [10, 11, 12, 13, 14, 15, "default", 16, 17, 18, 19, 20],
    },

    heading: {
        options: [
            { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
            { model: "heading1", view: "h1", title: "Heading 1", class: "ck-heading_heading1" },
            { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
            { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
            { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
            { model: "heading5", view: "h5", title: "Heading 5", class: "ck-heading_heading5" },
            { model: "heading6", view: "h6", title: "Heading 6", class: "ck-heading_heading6" },
        ],
    },

    link: {
        addTargetToExternalLinks: true,
        defaultProtocol: "https://",
        decorators: {
            openInNewTab: {
                mode: "manual",
                label: "Open in a new tab",
                attributes: {
                    target: "_blank",
                    rel: "noopener noreferrer",
                },
            },
        },
    },

    list: {
        properties: {
            styles: true,
            startIndex: true,
            reversed: true,
        },
    },

    image: {
        resizeUnit: "px",
        resizeOptions: [
            { name: "resizeImage:original", value: null, label: "Original" },
            { name: "resizeImage:25", value: "25", label: "25px" },
            { name: "resizeImage:30", value: "30", label: "30px" },
            { name: "resizeImage:40", value: "40", label: "40px" },
            { name: "resizeImage:50", value: "50", label: "50px" },
            { name: "resizeImage:60", value: "60", label: "60px" },
            { name: "resizeImage:70", value: "70", label: "70px" },
            { name: "resizeImage:80", value: "80", label: "80px" },
            { name: "resizeImage:90", value: "90", label: "90px" },
            { name: "resizeImage:100", value: "100", label: "100px" },
        ],
        toolbar: [
            "resizeImage",
            "imageStyle:inline",
            "imageStyle:block",
            "imageStyle:side",
            "|",
            "imageTextAlternative",
        ],
    },

    table: {
        contentToolbar: [
            "tableColumn",
            "tableRow",
            "mergeTableCells",
            "toggleTableCaption",
            "tableProperties",
            "tableCellProperties",
        ],
    },

    htmlSupport: {
        allow: [
            {
                name: /.*/,
                attributes: true,
                classes: true,
                styles: true,
            },
        ],
        disallow: [
            { name: "script" },
            {
                name: /[\s\S]+/,
                attributes: { key: /^on.*$/i },
            },
            {
                name: /[\s\S]+/,
                attributes: { key: "srcdoc" },
            },
        ],
    },

    htmlEmbed: {
        showPreviews: true,
        sanitizeHtml: sanitizeEmbeddedHtml,
    },

    mediaEmbed: {
        previewsInData: true,
    },
};

const forceHttpsHtml = (html) => {
    if (typeof html !== "string") {
        return "";
    }

    return html.replace(
        /http:\/\/(apidev\.hcinterior\.in|www\.hcinterior\.in|hcinterior\.in)/gi,
        "https://$1"
    );
};

const CKEditorComponent = ({
    pageData = "",
    setPageData,
    withTickIcon = false,
    onEditorError,
}) => {
    const mountRef = useRef(null);
    const [shouldMountEditor, setShouldMountEditor] = useState(false);

    // Bootstrap keeps modal contents mounted when a modal is hidden. That was
    // creating two CKEditor instances for Add/Edit forms that shared state.
    // The hidden instance received parent data updates and could replace its
    // document while an upload was pending. Mount the editor only when its
    // containing Bootstrap modal is actually open. Editors outside modals keep
    // the normal always-mounted behavior.
    useLayoutEffect(() => {
        const host = mountRef.current;

        if (!host) {
            return undefined;
        }

        const modal = host.closest(".modal");

        if (!modal) {
            setShouldMountEditor(true);
            return undefined;
        }

        const syncModalVisibility = () => {
            const isVisible = modal.classList.contains("show") && modal.getClientRects().length > 0;
            setShouldMountEditor(isVisible);
        };

        syncModalVisibility();

        const observer = new MutationObserver(syncModalVisibility);
        observer.observe(modal, {
            attributes: true,
            attributeFilter: ["class", "style", "aria-hidden"],
        });

        return () => observer.disconnect();
    }, []);

    const config = useMemo(() => {
        if (!withTickIcon) {
            return editorConfig;
        }

        return {
            ...editorConfig,
            toolbar: {
                ...editorConfig.toolbar,
                items: [...editorConfig.toolbar.items, "insertTickIcon"],
            },
        };
    }, [withTickIcon]);

    return (
        <div ref={mountRef} className="ckeditor-component-host">
            {shouldMountEditor && (
                <CKEditor
                    editor={ClassicEditor}
                    data={typeof pageData === "string" ? pageData : ""}
                    config={config}
                    onChange={(event, editor) => {
                        if (typeof setPageData !== "function" || !editor) {
                            return;
                        }

                        setPageData(forceHttpsHtml(editor.getData()));
                    }}
                    onError={(error, details) => {
                        console.error("CKEditor error:", error, details);

                        if (typeof onEditorError === "function") {
                            onEditorError(error, details);
                        }
                    }}
                />
            )}
        </div>
    );
};

export default CKEditorComponent;
