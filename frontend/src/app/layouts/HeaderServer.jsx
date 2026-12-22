// // // import Header from "./Header";
// // // import { getHeaderMenu } from "./getHeaderMenu";

// // // export default async function HeaderServer() {
// // //   const initialMenu = await getHeaderMenu(); // null → Header falls back to DEFAULT_MENU
// // //   return <Header initialMenu={initialMenu} />;
// // // }



// // import Header from "./Header";
// // import { getHeaderMenu, getHeaderCta } from "./getHeaderMenu";

// // export default async function HeaderServer() {
// //   const [initialMenu, initialCta] = await Promise.all([getHeaderMenu(), getHeaderCta()]); // null → Header falls back to defaults
// //   return <Header initialMenu={initialMenu} initialCta={initialCta} />;
// // }



// import Header from "./Header";
// import { getHeaderMenu, getHeaderCta, getHeaderNavSize } from "./getHeaderMenu";

// export default async function HeaderServer() {
//   // null → Header falls back to defaults
//   const [initialMenu, initialCta, initialNavSize] = await Promise.all([
//     getHeaderMenu(),
//     getHeaderCta(),
//     getHeaderNavSize(),
//   ]);
//   return <Header initialMenu={initialMenu} initialCta={initialCta} initialNavSize={initialNavSize} />;
// }




import Header from "./Header";
import { getHeaderMenu, getHeaderCta, getHeaderScale } from "./getHeaderMenu";

export default async function HeaderServer() {
  const [initialMenu, initialCta, initialScale] = await Promise.all([
    getHeaderMenu(),
    getHeaderCta(),
    getHeaderScale(),
  ]);
  return <Header initialMenu={initialMenu} initialCta={initialCta} initialScale={initialScale} />;
}
