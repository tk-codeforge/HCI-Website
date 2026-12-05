// Fixed public pages of hcinterior.in that exist as real routes in src/app but are not
// stored as CMS "custom" / "basic" pages. They are listed on /cms/all-urls (type "Site page")
// so they can be searched, viewed, edited and moved to a new URL like any other page.
//
// Keep this in sync with the folders in src/app. editHref is the CMS screen that edits the page.
export const SITE_PAGES = [
    { title: "About Us", url: "/about-us", editHref: "/cms/about-us" },
    { title: "Awards", url: "/awards", editHref: "/cms/award-gallery" },
    { title: "Blog (listing)", url: "/blog", editHref: "/cms/blog" },
    { title: "Career", url: "/career", editHref: "/cms/career" },
    { title: "Career Form", url: "/career/career-form", editHref: "/cms/career-form" },
    { title: "Cancellation Policy", url: "/cancelletion-policy", editHref: "/cms/cancellation-policy" },
    { title: "Contact Us", url: "/contact", editHref: "/cms/contact-us" },
    { title: "Creating The Home Of Your Dreams", url: "/creating-the-home-of-your-dreams", editHref: "/cms/creating-the-home-of-your-dreams" },
    { title: "Design Your Dream Space", url: "/design-your-dream-space", editHref: "/cms/design-your-dream-space" },
    { title: "Estimator For Home", url: "/estimator-for-home", editHref: "/cms/estimator-home-page" },
    { title: "Exclusive Design", url: "/exclusive-design", editHref: "/cms/manage-heading-and-description" },
    { title: "FAQ", url: "/faq", editHref: "/cms/faqs" },
    { title: "How It Works", url: "/how-its-works", editHref: "/cms/how-its-works" },
    { title: "Interior Designs From The Future", url: "/interior-designs-from-the-future", editHref: "/cms/3d-gallery" },
    { title: "Portfolio", url: "/portfolio", editHref: "/cms/portfolio-project/residential_projects" },
    { title: "Privacy Policy", url: "/privacy-policy", editHref: "/cms/privacy-policy" },
    { title: "Refer & Earn", url: "/refer-and-earn", editHref: "/cms/refer-and-earn" },
    { title: "Services", url: "/services", editHref: "/cms/manage-services" },
    { title: "Sustainable Furniture", url: "/sustainable-furniture", editHref: "/cms/sustainable-furniture" },
    { title: "Team", url: "/team", editHref: "/cms/team" },
    { title: "Terms & Conditions", url: "/term-and-condition", editHref: "/cms/term-and-condition" },
    { title: "Thank You", url: "/thank-you", editHref: "/cms/thank-you" },
    { title: "Videos", url: "/videos", editHref: "/cms/experience-center-video" },
    { title: "Warranty Policy", url: "/warranty-assurance", editHref: "/cms/warranty" },
    { title: "What We Offer", url: "/what-we-offer", editHref: "/cms/what-we-offer" },
];
