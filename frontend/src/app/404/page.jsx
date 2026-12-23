// // import MainLayout from "../layouts/MainLayout";
// // export const metadata = {
// //   title: "404 Page	",
// //   description:
// //     "404 Page	",
// // };
// // const FourZeroFour = () => {
// //   return (
// //     <div>
// //         <head>
// //         <title>
// //         404 Page
// //         </title>
// //         <meta
// //           name="description"
// //           content="404 Page"
// //         />
// //         <link rel="canonical" href="https://hcinterior.in/404" />	
// //       </head>
// //       <MainLayout>
// //         <main>
// //          <section>
// //        <a href="/" aria-label="Home">
// //        <img src="/images/four.png" className="w-100 object-fit-cover" height={500} alt="404" decoding="async"  loading="lazy" />
// //        </a>
// //          </section>
// //           <hr className="mt-5" />
// //         </main>
// //       </MainLayout>
// //     </div>
// //   );
// // };

// // export default FourZeroFour;




// import { SeoImg } from "@/app/components/SeoImg";
// import MainLayout from "../layouts/MainLayout";
// export const metadata = {
//   title: "404 Page	",
//   description:
//     "404 Page	",
// };
// const FourZeroFour = () => {
//   return (
//     <div>
//         <head>
//         <title>
//         404 Page
//         </title>
//         <meta
//           name="description"
//           content="404 Page"
//         />
//         <link rel="canonical" href="https://hcinterior.in/404" />	
//       </head>
//       <MainLayout>
//         <main>
//          <section>
//        <a href="/" aria-label="Home">
//        <SeoImg src="/images/four.png" className="w-100 object-fit-cover" height={500} alt="404" decoding="async"  loading="lazy" />
//        </a>
//          </section>
//           <hr className="mt-5" />
//         </main>
//       </MainLayout>
//     </div>
//   );
// };

// export default FourZeroFour;




// Task 45: /404 shows the same CMS-managed screen as any missing URL, with a real 404 status.
import { notFound } from "next/navigation";

export default function FourZeroFour() {
  notFound();
}
