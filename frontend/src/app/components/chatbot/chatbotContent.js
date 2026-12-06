// Everything the chatbot says lives here, so the text can be changed without touching the widget.
// Put at: src/app/components/chatbot/chatbotContent.js
// PLEASE REVIEW the answers below before going live - they are short placeholders based on the site's pages.

export const BOT_NAME = "HCI Assistant";
export const WHATSAPP_NUMBER = "919560277787"; // same number as the floating WhatsApp icon
export const SALES_PHONE = "+917070701373"; // same number as the floating call icon
export const TOOLTIP_TEXT = "May I assist you?";

export const GREETING = "Hi! 👋 I'm the High Creation Interior assistant. What would you like to know?";

// Each topic: id, label (quick-reply button), keywords (typed questions), answer, links [{label, href}]
export const TOPICS = [
    {
        id: "services",
        label: "Our services",
        keywords: ["service", "services", "offer", "interior", "design", "furniture", "kitchen", "wardrobe", "products", "product"],
        answer:
            "We design and build home interiors - complete home design, ready-to-go designs, space-saving furniture, sustainable furniture and made-to-order products - all under one roof.",
        links: [{ label: "View all services", href: "/services" }],
    },
    {
        id: "locations",
        label: "Locations",
        keywords: ["location", "locations", "city", "cities", "where", "office", "centre", "center", "visit", "noida", "gurugram", "gurgaon", "faridabad", "delhi", "ghaziabad"],
        answer:
            "You can visit our experience centres to see materials and finishes in person. We have centres in Noida Extension, Gurugram, Faridabad and New Delhi.",
        links: [{ label: "See experience centres", href: "/experience-center" }],
    },
    {
        id: "process",
        label: "Our process",
        keywords: ["process", "how", "step", "steps", "timeline", "work", "procedure", "start"],
        answer:
            "It starts with understanding your needs, then a design and estimate, followed by execution and handover. The full step-by-step process is explained on our How It Works page.",
        links: [{ label: "How it works", href: "/how-its-works" }],
    },
    {
        id: "estimate",
        label: "Get an estimate",
        keywords: ["price", "cost", "estimate", "budget", "quote", "quotation", "rate", "rates", "charges", "how much"],
        answer: "Costs depend on your home size and choices. You can get an instant idea with our online estimator, or share your details here and our team will call you.",
        links: [{ label: "Open the estimator", href: "/estimator-for-home" }],
    },
    {
        id: "warranty",
        label: "Warranty",
        keywords: ["warranty", "guarantee", "assurance", "after sales", "support"],
        answer: "Our warranty and assurance details are listed on our Warranty page.",
        links: [{ label: "Warranty details", href: "/warranty-assurance" }],
    },
];

export const FALLBACK =
    "I'm not sure I got that. You can pick a topic below, or share your details and our team will get in touch.";

export const WORDS_FOR_TALK = ["talk", "call", "sales", "human", "agent", "person", "team", "contact", "callback", "whatsapp"];

export const findTopic = (text) => {
    const input = String(text || "").toLowerCase();
    if (!input.trim()) return null;
    let best = null;
    let bestScore = 0;
    for (const topic of TOPICS) {
        const score = topic.keywords.filter((word) => new RegExp(`\\b${word}\\b`).test(input)).length;
        if (score > bestScore) { best = topic; bestScore = score; }
    }
    return best;
};

export const wantsHuman = (text) => {
    const input = String(text || "").toLowerCase();
    return WORDS_FOR_TALK.some((word) => new RegExp(`\\b${word}\\b`).test(input));
};
