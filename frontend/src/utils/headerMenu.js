// Shared by the desktop header (layouts/Header.jsx), the mobile menu (components/Toggle.jsx)
// and CMS > Manage Header, so they always show the same links and sizes.
export const DEFAULT_MENU = [
  {
    label: "Design Ideas",
    dropdown: [
      { label: "Design Gallery", href: "/design-idea/" },
      { label: "Product", href: "/product/" },
    ],
  },
  {
    label: "Portfolio",
    dropdown: [
      { label: "Residential Projects", href: "/residential-projects/" },
      { label: "Luxury Projects", href: "/luxury-projects/" },
    ],
  },
  {
    label: "Experience Center",
    dropdown: [
      { label: "Experience Center New Delhi", href: "/experience-center-new-delhi/" },
      { label: "Experience Center Noida", href: "/experience-center/" },
      { label: "Experience Center Noida Extension", href: "/experience-center-noida-extension/" },
      { label: "Experience Center Gurgaon", href: "/experience-center-gurugram/" },
      { label: "Experience Center Faridabad", href: "/experience-center-faridabad/" },
    ],
  },
  {
    label: "Exclusive Design",
    dropdown: [
      { label: "Ready To Go Design", href: "/ready-togo-design/" },
      { label: "Wallpapers", href: "/wallpaper/" },
      { label: "Space-Saving Furniture", href: "/spacesaving-furniture/" },
      { label: "Sustainable Furniture", href: "/sustainable-furniture/" },
      { label: "Furniture", href: "/furniture/" },
    ],
  },
  {
    label: "Serving Areas",
    dropdown: [
      { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi", group: "Delhi" },
      { label: "Interior Designers in Dwarka", href: "/interior-designers-in-dwarka", group: "Delhi" },
      { label: "Interior Designers In Noida", href: "/interior-designers-in-noida", group: "Noida & Greater Noida" },
      { label: "Interior Designers in Greater Noida", href: "/interior-designers-in-greater-noida", group: "Noida & Greater Noida" },
      { label: "Interior Designer in Noida Extension", href: "/interior-designer-in-noida-extension", group: "Noida & Greater Noida" },
      { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad", group: "Ghaziabad" },
      { label: "Interior Designers in Gurugram", href: "/interior-designers-in-gurgaon", group: "Gurugram" },
      { label: "Interior Designers In Manesar", href: "/interior-designers-in-manesar", group: "Gurugram" },
      { label: "Interior Designers in Sohna", href: "/interior-designer-in-sohna-gurgaon", group: "Gurugram" },
      { label: "Interior Designers in Faridabad", href: "/interior-designers-in-faridabad", group: "Faridabad" },
    ],
  },
  {
    label: "More",
    dropdown: [
      { label: "About Us", href: "/about-us/" },
      { label: "How It Works", href: "/how-its-works/" },
      { label: "Serving Areas", href: "/services/" },
      { label: "Team", href: "/team/" },
      { label: "Contact Us", href: "/contact/" },
      { label: "Blogs", href: "/blog/" },
      { label: "Awards Gallery", href: "/awards/" },
    ],
  },
];

export const SCALE_MIN = 70;
export const SCALE_MAX = 150;
export const SCALE_DEFAULT = 100;

/** Menu text size in percent of the default size. Anything missing or invalid = 100. */
export const resolveScale = (value) => {
  const n = Math.round(Number(value));
  if (!n) return SCALE_DEFAULT;
  return Math.min(SCALE_MAX, Math.max(SCALE_MIN, n));
};
