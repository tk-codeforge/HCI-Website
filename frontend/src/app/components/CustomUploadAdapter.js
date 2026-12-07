// import imageCompression from 'browser-image-compression';
// import api from '@/utils/api';

// const API_BASE_URL = (
//     process.env.NODE_ENV === 'development'
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL
// ) || 'https://apidev.hcinterior.in';

// const createAbortError = () => {
//     const error = new Error('Image upload was aborted.');
//     error.name = 'AbortError';
//     return error;
// };

// const throwIfAborted = (signal) => {
//     if (signal?.aborted) {
//         throw signal.reason || createAbortError();
//     }
// };

// const normalizeMediaUrl = (url = '') => {
//     if (typeof url !== 'string' || !url.trim()) {
//         return '';
//     }

//     const clean = url.trim().replace(/\\/g, '/');

//     if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
//         return clean;
//     }

//     if (clean.startsWith('http://')) {
//         return clean.replace(/^http:\/\//i, 'https://');
//     }

//     if (/^https?:\/\//i.test(clean)) {
//         return clean;
//     }

//     return `${API_BASE_URL.replace(/\/+$/, '')}/${clean.replace(/^\/+/, '')}`;
// };

// const getUploadFilename = (file) => {
//     const originalName = String(file?.name || 'upload');
//     const mimeType = String(file?.type || '').toLowerCase();

//     if (mimeType === 'image/webp') {
//         const withoutExtension = originalName.replace(/\.[^.]+$/, '');
//         return `${withoutExtension || 'upload'}.webp`;
//     }

//     return originalName.includes('.') ? originalName : `${originalName}.jpg`;
// };

// // One prompt at a time, with cancellation support so a removed CKEditor
// // placeholder cannot leave an orphaned prompt blocking future uploads.
// const promptQueue = [];
// let activePrompt = null;

// const removePromptTask = (task) => {
//     const queuedIndex = promptQueue.indexOf(task);

//     if (queuedIndex >= 0) {
//         promptQueue.splice(queuedIndex, 1);
//     }

//     if (activePrompt === task) {
//         activePrompt = null;
//         task.overlay?.remove();
//     }

//     task.signal?.removeEventListener('abort', task.abortHandler);
// };

// const finishPromptTask = (task, result, isError = false) => {
//     removePromptTask(task);

//     if (isError) {
//         task.reject(result);
//     } else {
//         task.resolve(result);
//     }

//     processPromptQueue();
// };

// const processPromptQueue = () => {
//     if (activePrompt) {
//         return;
//     }

//     while (promptQueue.length > 0) {
//         const task = promptQueue.shift();

//         if (task.signal?.aborted) {
//             task.reject(task.signal.reason || createAbortError());
//             task.signal?.removeEventListener('abort', task.abortHandler);
//             continue;
//         }

//         activePrompt = task;

//         const overlay = document.createElement('div');
//         task.overlay = overlay;
//         Object.assign(overlay.style, {
//             position: 'fixed',
//             top: '0',
//             left: '0',
//             width: '100%',
//             height: '100%',
//             backgroundColor: 'rgba(0,0,0,0.7)',
//             zIndex: '999999',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             backdropFilter: 'blur(4px)',
//             fontFamily: 'var(--font-outfit), var(--font-poppins), sans-serif',
//         });

//         const box = document.createElement('div');
//         Object.assign(box.style, {
//             backgroundColor: '#ffffff',
//             padding: '32px',
//             borderRadius: '16px',
//             width: '450px',
//             maxWidth: '90%',
//             boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
//             transition: 'transform 0.2s ease-out',
//         });

//         const title = document.createElement('h3');
//         title.textContent = '🖼️ SEO Alt Text Required';
//         Object.assign(title.style, {
//             margin: '0 0 12px 0',
//             fontSize: '1.4rem',
//             color: '#111',
//             fontWeight: '700',
//         });

//         const desc = document.createElement('p');
//         desc.textContent = 'To improve SEO and accessibility, please provide a short, descriptive text for this image.';
//         Object.assign(desc.style, {
//             margin: '0 0 20px 0',
//             fontSize: '0.95rem',
//             color: '#555',
//             lineHeight: '1.5',
//         });

//         const input = document.createElement('input');
//         input.type = 'text';
//         input.placeholder = 'e.g., A minimalist white living room setup';
//         Object.assign(input.style, {
//             width: '100%',
//             padding: '14px 16px',
//             borderRadius: '8px',
//             border: '2px solid #e2e8f0',
//             marginBottom: '24px',
//             fontSize: '1rem',
//             outline: 'none',
//             transition: 'border-color 0.2s',
//             boxSizing: 'border-box',
//         });
//         input.onfocus = () => { input.style.borderColor = '#ff914d'; };
//         input.onblur = () => { input.style.borderColor = '#e2e8f0'; };

//         const btnWrapper = document.createElement('div');
//         Object.assign(btnWrapper.style, {
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//         });

//         const errorMsg = document.createElement('span');
//         errorMsg.textContent = '* Alt text is required';
//         Object.assign(errorMsg.style, {
//             color: '#e74c3c',
//             fontSize: '0.85rem',
//             opacity: '0',
//             transition: 'opacity 0.2s',
//             fontWeight: '600',
//         });

//         const saveBtn = document.createElement('button');
//         saveBtn.type = 'button';
//         saveBtn.textContent = 'Save & Continue';
//         Object.assign(saveBtn.style, {
//             backgroundColor: '#ff914d',
//             color: '#fff',
//             border: 'none',
//             padding: '12px 28px',
//             borderRadius: '50px',
//             cursor: 'pointer',
//             fontWeight: '700',
//             fontSize: '0.95rem',
//             transition: 'all 0.2s ease',
//             boxShadow: '0 4px 12px rgba(255, 145, 77, 0.3)',
//         });

//         btnWrapper.append(errorMsg, saveBtn);
//         box.append(title, desc, input, btnWrapper);
//         overlay.appendChild(box);
//         document.body.appendChild(overlay);

//         const handleSave = () => {
//             const value = input.value.trim();

//             if (!value) {
//                 errorMsg.style.opacity = '1';
//                 input.style.borderColor = '#e74c3c';
//                 return;
//             }

//             finishPromptTask(task, value);
//         };

//         saveBtn.onclick = handleSave;
//         input.onkeydown = (event) => {
//             if (event.key === 'Enter') {
//                 handleSave();
//             }
//         };

//         setTimeout(() => {
//             if (overlay.isConnected) {
//                 input.focus();
//             }
//         }, 50);

//         return;
//     }
// };

// export const requireAltTextPrompt = ({ signal } = {}) => new Promise((resolve, reject) => {
//     if (signal?.aborted) {
//         reject(signal.reason || createAbortError());
//         return;
//     }

//     const task = {
//         resolve,
//         reject,
//         signal,
//         overlay: null,
//         abortHandler: null,
//     };

//     task.abortHandler = () => {
//         removePromptTask(task);
//         reject(signal.reason || createAbortError());
//         processPromptQueue();
//     };

//     signal?.addEventListener('abort', task.abortHandler, { once: true });
//     promptQueue.push(task);
//     processPromptQueue();
// });

// class MyUploadAdapter {
//     constructor(loader) {
//         this.loader = loader;
//         this.abortController = new AbortController();
//     }

//     async upload() {
//         const { signal } = this.abortController;

//         try {
//             const file = await this.loader.file;
//             throwIfAborted(signal);

//             if (!file) {
//                 throw new Error('The selected image file is unavailable.');
//             }

//             const altText = (await requireAltTextPrompt({ signal })).trim();
//             throwIfAborted(signal);

//             let uploadFile = file;

//             try {
//                 uploadFile = await imageCompression(file, {
//                     maxSizeMB: 1,
//                     maxWidthOrHeight: 1024,
//                     useWebWorker: false,
//                     fileType: 'image/webp',
//                     signal,
//                 });
//             } catch (compressionError) {
//                 // Do not fall back to uploading the original file when CKEditor
//                 // has cancelled this upload.
//                 throwIfAborted(signal);
//                 console.warn('[CKEditor Upload] WebP compression failed; using original image.', compressionError);
//             }

//             throwIfAborted(signal);

//             const formData = new FormData();
//             formData.append('image', uploadFile, getUploadFilename(uploadFile));
//             formData.append('alt_text', altText);

//             const response = await api.post(
//                 '/cms-parent-child/upload-image',
//                 formData,
//                 { signal }
//             );

//             throwIfAborted(signal);

//             const responseData = response?.data || {};
//             const finalUrl = responseData.url || responseData.data?.url || '';

//             if (!finalUrl) {
//                 throw new Error('Image URL is missing from the upload response.');
//             }

//             const imageUrl = normalizeMediaUrl(finalUrl);

//             if (!imageUrl) {
//                 throw new Error('The upload response contains an invalid image URL.');
//             }

//             // CKEditor consumes `default` as the image source. The additional
//             // `alt` property is applied by UploadedImageAltTextPlugin.
//             return {
//                 default: imageUrl,
//                 alt: altText,
//             };
//         } catch (error) {
//             if (signal.aborted || error?.name === 'AbortError' || error === 'aborted') {
//                 return Promise.reject('aborted');
//             }

//             console.error('[CKEditor Upload] Upload failed:', error);
//             return Promise.reject(error?.message || 'Failed to upload image.');
//         }
//     }

//     abort() {
//         if (!this.abortController.signal.aborted) {
//             this.abortController.abort(createAbortError());
//         }
//     }
// }

// export default function CustomUploadAdapterPlugin(editor) {
//     editor.plugins.get('FileRepository').createUploadAdapter = (loader) => (
//         new MyUploadAdapter(loader)
//     );
// }



import imageCompression from 'browser-image-compression';
import api from '@/utils/api';

const API_BASE_URL = (
    process.env.NODE_ENV === 'development'
        ? process.env.NEXT_PUBLIC_API_DEV_URL
        : process.env.NEXT_PUBLIC_API_BASE_URL
) || 'https://apidev.hcinterior.in';

const createAbortError = () => {
    const error = new Error('Image upload was aborted.');
    error.name = 'AbortError';
    return error;
};

const throwIfAborted = (signal) => {
    if (signal?.aborted) {
        throw signal.reason || createAbortError();
    }
};

const normalizeMediaUrl = (url = '') => {
    if (typeof url !== 'string' || !url.trim()) {
        return '';
    }

    const clean = url.trim().replace(/\\/g, '/');

    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(clean)) {
        return clean;
    }

    if (clean.startsWith('http://')) {
        return clean.replace(/^http:\/\//i, 'https://');
    }

    if (/^https?:\/\//i.test(clean)) {
        return clean;
    }

    return `${API_BASE_URL.replace(/\/+$/, '')}/${clean.replace(/^\/+/, '')}`;
};

const getUploadFilename = (file) => {
    const originalName = String(file?.name || 'upload');
    const mimeType = String(file?.type || '').toLowerCase();

    if (mimeType === 'image/webp') {
        const withoutExtension = originalName.replace(/\.[^.]+$/, '');
        return `${withoutExtension || 'upload'}.webp`;
    }

    return originalName.includes('.') ? originalName : `${originalName}.jpg`;
};

// One prompt at a time, with cancellation support so a removed CKEditor
// placeholder cannot leave an orphaned prompt blocking future uploads.
const promptQueue = [];
let activePrompt = null;

const removePromptTask = (task) => {
    const queuedIndex = promptQueue.indexOf(task);

    if (queuedIndex >= 0) {
        promptQueue.splice(queuedIndex, 1);
    }

    if (activePrompt === task) {
        activePrompt = null;
        task.overlay?.remove();
    }

    task.signal?.removeEventListener('abort', task.abortHandler);
};

const finishPromptTask = (task, result, isError = false) => {
    removePromptTask(task);

    if (isError) {
        task.reject(result);
    } else {
        task.resolve(result);
    }

    processPromptQueue();
};

const processPromptQueue = () => {
    if (activePrompt) {
        return;
    }

    while (promptQueue.length > 0) {
        const task = promptQueue.shift();

        if (task.signal?.aborted) {
            task.reject(task.signal.reason || createAbortError());
            task.signal?.removeEventListener('abort', task.abortHandler);
            continue;
        }

        activePrompt = task;

        const overlay = document.createElement('div');
        task.overlay = overlay;
        Object.assign(overlay.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: '999999',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)',
            fontFamily: 'var(--font-outfit), var(--font-poppins), sans-serif',
        });

        const box = document.createElement('div');
        Object.assign(box.style, {
            backgroundColor: '#ffffff',
            padding: '32px',
            borderRadius: '16px',
            width: '450px',
            maxWidth: '90%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s ease-out',
        });

        const title = document.createElement('h3');
        title.textContent = '🖼️ SEO Alt Text Required';
        Object.assign(title.style, {
            margin: '0 0 12px 0',
            fontSize: '1.4rem',
            color: '#111',
            fontWeight: '700',
        });

        const desc = document.createElement('p');
        desc.textContent = 'To improve SEO and accessibility, please provide a short, descriptive text for this image.';
        Object.assign(desc.style, {
            margin: '0 0 20px 0',
            fontSize: '0.95rem',
            color: '#555',
            lineHeight: '1.5',
        });

        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'e.g., A minimalist white living room setup';
        Object.assign(input.style, {
            width: '100%',
            padding: '14px 16px',
            borderRadius: '8px',
            border: '2px solid #e2e8f0',
            marginBottom: '24px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.2s',
            boxSizing: 'border-box',
        });
        input.onfocus = () => { input.style.borderColor = '#ff914d'; };
        input.onblur = () => { input.style.borderColor = '#e2e8f0'; };

        const btnWrapper = document.createElement('div');
        Object.assign(btnWrapper.style, {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        });

        const errorMsg = document.createElement('span');
        errorMsg.textContent = '* Alt text is required';
        Object.assign(errorMsg.style, {
            color: '#e74c3c',
            fontSize: '0.85rem',
            opacity: '0',
            transition: 'opacity 0.2s',
            fontWeight: '600',
        });

        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.textContent = 'Save & Continue';
        Object.assign(saveBtn.style, {
            backgroundColor: '#ff914d',
            color: '#fff',
            border: 'none',
            padding: '12px 28px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '0.95rem',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px rgba(255, 145, 77, 0.3)',
        });

        btnWrapper.append(errorMsg, saveBtn);
        box.append(title, desc, input, btnWrapper);
        overlay.appendChild(box);
        document.body.appendChild(overlay);

        const handleSave = () => {
            const value = input.value.trim();

            if (!value) {
                errorMsg.style.opacity = '1';
                input.style.borderColor = '#e74c3c';
                return;
            }

            finishPromptTask(task, value);
        };

        saveBtn.onclick = handleSave;
        input.onkeydown = (event) => {
            if (event.key === 'Enter') {
                handleSave();
            }
        };

        setTimeout(() => {
            if (overlay.isConnected) {
                input.focus();
            }
        }, 50);

        return;
    }
};

export const requireAltTextPrompt = ({ signal } = {}) => new Promise((resolve, reject) => {
    if (signal?.aborted) {
        reject(signal.reason || createAbortError());
        return;
    }

    const task = {
        resolve,
        reject,
        signal,
        overlay: null,
        abortHandler: null,
    };

    task.abortHandler = () => {
        removePromptTask(task);
        reject(signal.reason || createAbortError());
        processPromptQueue();
    };

    signal?.addEventListener('abort', task.abortHandler, { once: true });
    promptQueue.push(task);
    processPromptQueue();
});

class MyUploadAdapter {
    constructor(loader) {
        this.loader = loader;
        this.abortController = new AbortController();
    }

    async upload() {
        const { signal } = this.abortController;

        try {
            const file = await this.loader.file;
            throwIfAborted(signal);

            if (!file) {
                throw new Error('The selected image file is unavailable.');
            }

            // No alt-text popup any more. The alt text is typed in the image settings and is required
            // there (saving is blocked while it is empty - utils/imageAltGuard.js). The upload API still
            // wants some text for the media library, so it gets a name made from the file name.
            const altText = String(file.name || "image").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";
            throwIfAborted(signal);

            let uploadFile = file;

            try {
                uploadFile = await imageCompression(file, {
                    maxSizeMB: 1,
                    maxWidthOrHeight: 1024,
                    useWebWorker: false,
                    fileType: 'image/webp',
                    signal,
                });
            } catch (compressionError) {
                // Do not fall back to uploading the original file when CKEditor
                // has cancelled this upload.
                throwIfAborted(signal);
                console.warn('[CKEditor Upload] WebP compression failed; using original image.', compressionError);
            }

            throwIfAborted(signal);

            const formData = new FormData();
            formData.append('image', uploadFile, getUploadFilename(uploadFile));
            formData.append('alt_text', altText);

            const response = await api.post(
                '/cms-parent-child/upload-image',
                formData,
                { signal }
            );

            throwIfAborted(signal);

            const responseData = response?.data || {};
            const finalUrl = responseData.url || responseData.data?.url || '';

            if (!finalUrl) {
                throw new Error('Image URL is missing from the upload response.');
            }

            const imageUrl = normalizeMediaUrl(finalUrl);

            if (!imageUrl) {
                throw new Error('The upload response contains an invalid image URL.');
            }

            // CKEditor consumes `default` as the image source. The additional
            // `alt` property is applied by UploadedImageAltTextPlugin.
            return {
                default: imageUrl,
                alt: "", // real alt text is entered in the image settings
            };
        } catch (error) {
            if (signal.aborted || error?.name === 'AbortError' || error === 'aborted') {
                return Promise.reject('aborted');
            }

            console.error('[CKEditor Upload] Upload failed:', error);
            return Promise.reject(error?.message || 'Failed to upload image.');
        }
    }

    abort() {
        if (!this.abortController.signal.aborted) {
            this.abortController.abort(createAbortError());
        }
    }
}

export default function CustomUploadAdapterPlugin(editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => (
        new MyUploadAdapter(loader)
    );
}
