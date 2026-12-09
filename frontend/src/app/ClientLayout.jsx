// // "use client";

// // import { ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import ClientProvider from "../store/ClientProvider";

// // export default function ClientLayout({ children }) {
// //   return (
// //     <ClientProvider>
// //       {children}
// //       <ToastContainer />
// //     </ClientProvider>
// //   );
// // }



// "use client";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import ClientProvider from "../store/ClientProvider";
// import PageMediaApplier from "./components/PageMediaApplier";

// export default function ClientLayout({ children }) {
//   return (
//     <ClientProvider>
//       {children}
//       <ToastContainer />
//       <PageMediaApplier />
//     </ClientProvider>
//   );
// }




// "use client";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import ClientProvider from "../store/ClientProvider";

// export default function ClientLayout({ children }) {
//   return (
//     <ClientProvider>
//       {children}
//       <ToastContainer />
//     </ClientProvider>
//   );
// }



"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ClientProvider from "../store/ClientProvider";
import PageMediaApplier from "./components/PageMediaApplier";
import PinterestSaveOverlay from "./components/PinterestSaveOverlay";

export default function ClientLayout({ children }) {
  return (
    <ClientProvider>
      {children}
      <ToastContainer />
      <PageMediaApplier />
      <PinterestSaveOverlay />
    </ClientProvider>
  );
}