// "use client";

// import { useState } from "react";
// import api from "@/utils/api";
// import { toast } from "react-toastify";

// const toApiError = (error, fallback) =>
//   error?.response?.data?.message || error?.message || fallback;

// const unwrap = (response) => response?.data?.data ?? response?.data ?? {};

// const cleanText = (value = "") =>
//   String(value)
//     .replace(/<[^>]*>/g, " ")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/\s+/g, " ")
//     .trim();

// /**
//  * Reusable CMS-only Pinterest Pin action.
//  * Backend contract:
//  *   GET  /pinterest/status
//  *   GET  /pinterest/connect?returnTo=/cms/...
//  *   GET  /pinterest/boards
//  *   POST /pinterest/pins
//  */
// export default function PinterestPinButton({
//   imageUrl,
//   title = "High Creation Interior",
//   description = "",
//   link,
//   altText = "",
//   authToken,
//   disabled = false,
//   disabledReason = "Publish this content and add its image before pinning.",
//   className = "btn btn-sm btn-outline-danger",
//   label = "Pin to Pinterest",
// }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [status, setStatus] = useState(null);
//   const [boards, setBoards] = useState([]);
//   const [selectedBoard, setSelectedBoard] = useState("");
//   const [pinTitle, setPinTitle] = useState("");
//   const [pinDescription, setPinDescription] = useState("");
//   const [pinLink, setPinLink] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [connecting, setConnecting] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const requestConfig = authToken
//     ? { headers: { Authorization: `Bearer ${authToken}` } }
//     : {};

//   const openDialog = async () => {
//     if (disabled || !imageUrl) return;

//     setPinTitle(cleanText(title));
//     setPinDescription(cleanText(description || altText || title));
//     setPinLink(link || "");
//     setSelectedBoard("");
//     setStatus(null);
//     setBoards([]);
//     setErrorMessage("");
//     setIsOpen(true);
//     setLoading(true);

//     try {
//       const statusResponse = await api.get("/pinterest/status", requestConfig);
//       const connection = unwrap(statusResponse);
//       setStatus(connection);

//       if (connection?.connected) {
//         const boardsResponse = await api.get("/pinterest/boards", requestConfig);
//         const boardData = unwrap(boardsResponse);
//         const list = Array.isArray(boardData)
//           ? boardData
//           : Array.isArray(boardData?.items)
//             ? boardData.items
//             : Array.isArray(boardData?.boards)
//               ? boardData.boards
//               : [];

//         setBoards(list);
//         setSelectedBoard(list[0]?.id ? String(list[0].id) : "");
//       }
//     } catch (error) {
//       setErrorMessage(
//         toApiError(
//           error,
//           "Could not load Pinterest connection. Check that the Pinterest backend endpoints are deployed."
//         )
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async () => {
//     setConnecting(true);
//     setErrorMessage("");

//     try {
//       const response = await api.get("/pinterest/connect", {
//         ...requestConfig,
//         params: {
//           returnTo:
//             typeof window !== "undefined" ? window.location.pathname : "/cms/blog",
//         },
//       });

//       const data = unwrap(response);
//       if (!data?.authorizationUrl) {
//         throw new Error("Pinterest connect endpoint did not return authorizationUrl.");
//       }

//       window.location.assign(data.authorizationUrl);
//     } catch (error) {
//       setErrorMessage(toApiError(error, "Unable to start Pinterest authorization."));
//       setConnecting(false);
//     }
//   };

//   const handlePin = async (event) => {
//     event.preventDefault();

//     if (!selectedBoard) {
//       setErrorMessage("Select a Pinterest board.");
//       return;
//     }

//     if (!pinTitle.trim() || !pinDescription.trim() || !pinLink.trim()) {
//       setErrorMessage("Title, description and destination link are required.");
//       return;
//     }

//     try {
//       const image = new URL(imageUrl);
//       const destination = new URL(pinLink);
//       if (!['https:', 'http:'].includes(image.protocol)) {
//         throw new Error("The image URL must be an absolute HTTP or HTTPS URL.");
//       }
//       if (!['https:', 'http:'].includes(destination.protocol)) {
//         throw new Error("The destination link must be an absolute HTTP or HTTPS URL.");
//       }
//     } catch (error) {
//       setErrorMessage(error.message || "Enter valid image and destination URLs.");
//       return;
//     }

//     setSaving(true);
//     setErrorMessage("");

//     try {
//       await api.post(
//         "/pinterest/pins",
//         {
//           boardId: selectedBoard,
//           imageUrl,
//           link: pinLink.trim(),
//           title: pinTitle.trim(),
//           description: pinDescription.trim(),
//           altText: cleanText(altText || pinTitle),
//         },
//         requestConfig
//       );

//       toast.success("Image pinned to Pinterest successfully.");
//       setIsOpen(false);
//     } catch (error) {
//       setErrorMessage(toApiError(error, "Pinterest could not create this Pin."));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <>
//       <button
//         type="button"
//         className={className}
//         onClick={openDialog}
//         disabled={disabled || !imageUrl}
//         title={disabled ? disabledReason : label}
//       >
//         {label}
//       </button>

//       {isOpen && (
//         <div
//           role="presentation"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setIsOpen(false);
//           }}
//           style={{
//             position: "fixed",
//             inset: 0,
//             zIndex: 12000,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             padding: 16,
//             background: "rgba(15, 23, 42, 0.58)",
//           }}
//         >
//           <section
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="pinterest-pin-dialog-title"
//             style={{
//               width: "min(560px, 100%)",
//               maxHeight: "min(90vh, 760px)",
//               overflowY: "auto",
//               borderRadius: 12,
//               background: "#fff",
//               boxShadow: "0 18px 60px rgba(0,0,0,.25)",
//               padding: 22,
//             }}
//           >
//             <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
//               <div>
//                 <h2 id="pinterest-pin-dialog-title" className="h5 mb-1">
//                   Pin image to Pinterest
//                 </h2>
//                 <p className="small text-muted mb-0">
//                   Choose a board and review the Pin details before publishing.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 className="btn-close"
//                 aria-label="Close"
//                 onClick={() => setIsOpen(false)}
//               />
//             </div>

//             {errorMessage && (
//               <div className="alert alert-danger py-2" role="alert">
//                 {errorMessage}
//               </div>
//             )}

//             {loading ? (
//               <div className="py-4 text-center text-muted">Checking Pinterest connection…</div>
//             ) : status?.connected ? (
//               <form onSubmit={handlePin}>
//                 <div className="d-flex gap-3 align-items-center mb-3">
//                   <img
//                     src={imageUrl}
//                     alt={altText || pinTitle}
//                     style={{
//                       width: 104,
//                       height: 104,
//                       objectFit: "cover",
//                       borderRadius: 8,
//                       background: "#f3f4f6",
//                     }}
//                   />
//                   <div className="small">
//                     <div className="fw-semibold">Pinterest account connected</div>
//                     {status.accountName || status.username ? (
//                       <div className="text-muted">{status.accountName || status.username}</div>
//                     ) : null}
//                     <div className="text-muted mt-1">Image URL must be publicly accessible to Pinterest.</div>
//                   </div>
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold" htmlFor="pinterest-board">
//                     Pinterest board
//                   </label>
//                   <select
//                     id="pinterest-board"
//                     className="form-select"
//                     value={selectedBoard}
//                     onChange={(event) => setSelectedBoard(event.target.value)}
//                     required
//                   >
//                     <option value="">Select a board</option>
//                     {boards.map((board) => (
//                       <option key={board.id} value={String(board.id)}>
//                         {board.name}
//                       </option>
//                     ))}
//                   </select>
//                   {boards.length === 0 && (
//                     <small className="text-muted d-block mt-1">
//                       No boards were returned. Check the Pinterest account and boards:read permission.
//                     </small>
//                   )}
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold" htmlFor="pinterest-title">
//                     Pin title
//                   </label>
//                   <input
//                     id="pinterest-title"
//                     className="form-control"
//                     value={pinTitle}
//                     onChange={(event) => setPinTitle(event.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold" htmlFor="pinterest-description">
//                     Pin description
//                   </label>
//                   <textarea
//                     id="pinterest-description"
//                     className="form-control"
//                     rows={4}
//                     value={pinDescription}
//                     onChange={(event) => setPinDescription(event.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold" htmlFor="pinterest-link">
//                     Link back to HCI page
//                   </label>
//                   <input
//                     id="pinterest-link"
//                     type="url"
//                     className="form-control"
//                     value={pinLink}
//                     onChange={(event) => setPinLink(event.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="d-flex justify-content-end gap-2 mt-4">
//                   <button
//                     type="button"
//                     className="btn btn-light"
//                     onClick={() => setIsOpen(false)}
//                     disabled={saving}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="btn btn-danger"
//                     disabled={saving || boards.length === 0 || !selectedBoard}
//                   >
//                     {saving ? "Pinning…" : "Create Pin"}
//                   </button>
//                 </div>
//               </form>
//             ) : status?.connected === false ? (
//               <div className="py-2">
//                 <p className="mb-3">
//                   Connect HCI&apos;s Pinterest business account once. Authorized CMS users can then select a board and publish Pins.
//                 </p>
//                 <button
//                   type="button"
//                   className="btn btn-danger"
//                   onClick={handleConnect}
//                   disabled={connecting}
//                 >
//                   {connecting ? "Redirecting to Pinterest…" : "Connect Pinterest account"}
//                 </button>
//               </div>
//             ) : (
//               <div className="py-2 text-muted">
//                 Pinterest connection status is unavailable. Verify the backend integration and try again.
//               </div>
//             )}
//           </section>
//         </div>
//       )}
//     </>
//   );
// }




"use client";
import { SeoImg } from "@/app/components/SeoImg";

import { useState } from "react";
import api from "@/utils/api";
import { toast } from "react-toastify";

const toApiError = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

const unwrap = (response) => response?.data?.data ?? response?.data ?? {};

const cleanText = (value = "") =>
  String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Reusable CMS-only Pinterest Pin action.
 * Backend contract:
 *   GET  /pinterest/status
 *   GET  /pinterest/connect?returnTo=/cms/...
 *   GET  /pinterest/boards
 *   POST /pinterest/pins
 */
export default function PinterestPinButton({
  imageUrl,
  title = "High Creation Interior",
  description = "",
  link,
  altText = "",
  authToken,
  disabled = false,
  disabledReason = "Publish this content and add its image before pinning.",
  className = "btn btn-sm btn-outline-danger",
  label = "Pin to Pinterest",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState(null);
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState("");
  const [pinTitle, setPinTitle] = useState("");
  const [pinDescription, setPinDescription] = useState("");
  const [pinLink, setPinLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const requestConfig = authToken
    ? { headers: { Authorization: `Bearer ${authToken}` } }
    : {};

  const openDialog = async () => {
    if (disabled || !imageUrl) return;

    setPinTitle(cleanText(title));
    setPinDescription(cleanText(description || altText || title));
    setPinLink(link || "");
    setSelectedBoard("");
    setStatus(null);
    setBoards([]);
    setErrorMessage("");
    setIsOpen(true);
    setLoading(true);

    try {
      const statusResponse = await api.get("/pinterest/status", requestConfig);
      const connection = unwrap(statusResponse);
      setStatus(connection);

      if (connection?.connected) {
        const boardsResponse = await api.get("/pinterest/boards", requestConfig);
        const boardData = unwrap(boardsResponse);
        const list = Array.isArray(boardData)
          ? boardData
          : Array.isArray(boardData?.items)
            ? boardData.items
            : Array.isArray(boardData?.boards)
              ? boardData.boards
              : [];

        setBoards(list);
        setSelectedBoard(list[0]?.id ? String(list[0].id) : "");
      }
    } catch (error) {
      setErrorMessage(
        toApiError(
          error,
          "Could not load Pinterest connection. Check that the Pinterest backend endpoints are deployed."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async () => {
    setConnecting(true);
    setErrorMessage("");

    try {
      const response = await api.get("/pinterest/connect", {
        ...requestConfig,
        params: {
          returnTo:
            typeof window !== "undefined" ? window.location.pathname : "/cms/blog",
        },
      });

      const data = unwrap(response);
      if (!data?.authorizationUrl) {
        throw new Error("Pinterest connect endpoint did not return authorizationUrl.");
      }

      window.location.assign(data.authorizationUrl);
    } catch (error) {
      setErrorMessage(toApiError(error, "Unable to start Pinterest authorization."));
      setConnecting(false);
    }
  };

  const handlePin = async (event) => {
    event.preventDefault();

    if (!selectedBoard) {
      setErrorMessage("Select a Pinterest board.");
      return;
    }

    if (!pinTitle.trim() || !pinDescription.trim() || !pinLink.trim()) {
      setErrorMessage("Title, description and destination link are required.");
      return;
    }

    try {
      const image = new URL(imageUrl);
      const destination = new URL(pinLink);
      if (!['https:', 'http:'].includes(image.protocol)) {
        throw new Error("The image URL must be an absolute HTTP or HTTPS URL.");
      }
      if (!['https:', 'http:'].includes(destination.protocol)) {
        throw new Error("The destination link must be an absolute HTTP or HTTPS URL.");
      }
    } catch (error) {
      setErrorMessage(error.message || "Enter valid image and destination URLs.");
      return;
    }

    setSaving(true);
    setErrorMessage("");

    try {
      await api.post(
        "/pinterest/pins",
        {
          boardId: selectedBoard,
          imageUrl,
          link: pinLink.trim(),
          title: pinTitle.trim(),
          description: pinDescription.trim(),
          altText: cleanText(altText || pinTitle),
        },
        requestConfig
      );

      toast.success("Image pinned to Pinterest successfully.");
      setIsOpen(false);
    } catch (error) {
      setErrorMessage(toApiError(error, "Pinterest could not create this Pin."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={openDialog}
        disabled={disabled || !imageUrl}
        title={disabled ? disabledReason : label}
      >
        {label}
      </button>

      {isOpen && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 12000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            background: "rgba(15, 23, 42, 0.58)",
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pinterest-pin-dialog-title"
            style={{
              width: "min(560px, 100%)",
              maxHeight: "min(90vh, 760px)",
              overflowY: "auto",
              borderRadius: 12,
              background: "#fff",
              boxShadow: "0 18px 60px rgba(0,0,0,.25)",
              padding: 22,
            }}
          >
            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
              <div>
                <h2 id="pinterest-pin-dialog-title" className="h5 mb-1">
                  Pin image to Pinterest
                </h2>
                <p className="small text-muted mb-0">
                  Choose a board and review the Pin details before publishing.
                </p>
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setIsOpen(false)}
              />
            </div>

            {errorMessage && (
              <div className="alert alert-danger py-2" role="alert">
                {errorMessage}
              </div>
            )}

            {loading ? (
              <div className="py-4 text-center text-muted">Checking Pinterest connection…</div>
            ) : status?.connected ? (
              <form onSubmit={handlePin}>
                <div className="d-flex gap-3 align-items-center mb-3">
                  <SeoImg
                    src={imageUrl}
                    alt={altText || pinTitle}
                    style={{
                      width: 104,
                      height: 104,
                      objectFit: "cover",
                      borderRadius: 8,
                      background: "#f3f4f6",
                    }}
                  />
                  <div className="small">
                    <div className="fw-semibold">Pinterest account connected</div>
                    {status.accountName || status.username ? (
                      <div className="text-muted">{status.accountName || status.username}</div>
                    ) : null}
                    <div className="text-muted mt-1">Image URL must be publicly accessible to Pinterest.</div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="pinterest-board">
                    Pinterest board
                  </label>
                  <select
                    id="pinterest-board"
                    className="form-select"
                    value={selectedBoard}
                    onChange={(event) => setSelectedBoard(event.target.value)}
                    required
                  >
                    <option value="">Select a board</option>
                    {boards.map((board) => (
                      <option key={board.id} value={String(board.id)}>
                        {board.name}
                      </option>
                    ))}
                  </select>
                  {boards.length === 0 && (
                    <small className="text-muted d-block mt-1">
                      No boards were returned. Check the Pinterest account and boards:read permission.
                    </small>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="pinterest-title">
                    Pin title
                  </label>
                  <input
                    id="pinterest-title"
                    className="form-control"
                    value={pinTitle}
                    onChange={(event) => setPinTitle(event.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="pinterest-description">
                    Pin description
                  </label>
                  <textarea
                    id="pinterest-description"
                    className="form-control"
                    rows={4}
                    value={pinDescription}
                    onChange={(event) => setPinDescription(event.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="pinterest-link">
                    Link back to HCI page
                  </label>
                  <input
                    id="pinterest-link"
                    type="url"
                    className="form-control"
                    value={pinLink}
                    onChange={(event) => setPinLink(event.target.value)}
                    required
                  />
                </div>

                <div className="d-flex justify-content-end gap-2 mt-4">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => setIsOpen(false)}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    disabled={saving || boards.length === 0 || !selectedBoard}
                  >
                    {saving ? "Pinning…" : "Create Pin"}
                  </button>
                </div>
              </form>
            ) : status?.connected === false ? (
              <div className="py-2">
                <p className="mb-3">
                  Connect HCI&apos;s Pinterest business account once. Authorized CMS users can then select a board and publish Pins.
                </p>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleConnect}
                  disabled={connecting}
                >
                  {connecting ? "Redirecting to Pinterest…" : "Connect Pinterest account"}
                </button>
              </div>
            ) : (
              <div className="py-2 text-muted">
                Pinterest connection status is unavailable. Verify the backend integration and try again.
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
