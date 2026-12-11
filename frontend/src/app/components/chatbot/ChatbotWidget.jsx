// "use client";
// // Website chatbot: floating launcher under the WhatsApp icon ("May I assist you?"), answers common
// // questions, collects name / phone / location, saves the lead (with the page it came from) and hands
// // over to WhatsApp or the sales team.   Put at: src/app/components/chatbot/ChatbotWidget.jsx
// //
// // No backend change: the lead is saved with the SAME endpoint as every other website form
// // (POST /user-queries) with lead_form_type = "chatbot", lead_form_name = "Website Chatbot" and
// // source_url = the page the visitor was on. Validation = the shared rules in @/utils/leadValidation.
// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { usePathname } from "next/navigation";
// import Link from "next/link";
// import { FaCommentDots, FaRobot } from "react-icons/fa";
// import api from "@/utils/api";
// import { buildLeadMetadata } from "@/utils/leadForms";
// import { normalizePhone, validateLeadField } from "@/utils/leadValidation";
// import styles from "./ChatbotWidget.module.css";
// import {
//     BOT_NAME, FALLBACK, GREETING, SALES_PHONE, TOOLTIP_TEXT, TOPICS, WHATSAPP_NUMBER, findTopic, wantsHuman,
// } from "./chatbotContent";

// const TIP_KEY = "hcbot_tip_seen";
// const LEAD_KEY = "hcbot_lead_sent";
// const read = (key) => { try { return window.sessionStorage.getItem(key); } catch { return null; } };
// const write = (key, value) => { try { window.sessionStorage.setItem(key, value); } catch { /* storage blocked: ignore */ } };

// const TALK = "Talk to our team";
// const menuChips = () => [...TOPICS.map((t) => ({ label: t.label, topic: t.id })), { label: TALK, action: "talk" }];

// // mobile step: digits only, at most 10 (a pasted +91 / 91 / 0 prefix is dropped)
// const digitsOnly = (value) => {
//     let d = String(value || "").replace(/\D/g, "");
//     if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
//     else if (d.length > 10 && d.startsWith("0")) d = d.slice(1);
//     return d.slice(0, 10);
// };

// const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
// const pageUrl = () => (typeof window === "undefined" ? "" : `${window.location.origin}${window.location.pathname}`);

// export default function ChatbotWidget() {
//     const pathname = usePathname() || "/";
//     const [open, setOpen] = useState(false);
//     const [tip, setTip] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [step, setStep] = useState("menu"); // menu | name | phone | place | followup | consent | done
//     const [draft, setDraft] = useState("");
//     const [error, setError] = useState("");
//     const [lead, setLead] = useState({ name: "", phone: "", place: "", follow: "" });
//     const [agree, setAgree] = useState(false);
//     const [sending, setSending] = useState(false);
//     const [asked, setAsked] = useState([]);
//     const logRef = useRef(null);
//     const inputRef = useRef(null);

//     /* "May I assist you?" bubble: shown once per visit, a moment after the page loads */
//     useEffect(() => {
//         if (read(TIP_KEY)) return undefined;
//         const show = setTimeout(() => setTip(true), 2500);
//         const hide = setTimeout(() => { setTip(false); write(TIP_KEY, "1"); }, 14000);
//         return () => { clearTimeout(show); clearTimeout(hide); };
//     }, []);

//     const say = useCallback((from, text, extra = {}) => setMessages((prev) => [...prev, { from, text, ...extra }]), []);

//     const openChat = () => {
//         setOpen(true);
//         setTip(false);
//         write(TIP_KEY, "1");
//         setMessages((prev) => (prev.length ? prev : [{ from: "bot", text: GREETING, chips: menuChips() }]));
//     };

//     useEffect(() => {
//         if (!open) return undefined;
//         const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
//         window.addEventListener("keydown", onKey);
//         return () => window.removeEventListener("keydown", onKey);
//     }, [open]);

//     useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [messages, step, open]);
//     useEffect(() => { if (open && ["menu", "name", "phone", "place"].includes(step)) inputRef.current?.focus(); }, [open, step, messages.length]);

//     /* ----- conversation ----- */
//     const startLead = () => {
//         if (read(LEAD_KEY)) {
//             say("bot", "We already have your details - our team will contact you shortly. You can also reach us right now:", { handover: true, name: lead.name, place: lead.place });
//             setStep("done");
//             return;
//         }
//         say("bot", "Happy to help! May I have your name?");
//         setStep("name");
//     };

//     const answerTopic = (topic) => {
//         setAsked((prev) => (prev.includes(topic.label) ? prev : [...prev, topic.label]));
//         say("bot", topic.answer, { links: topic.links, chips: [{ label: TALK, action: "talk" }, { label: "Ask something else", action: "menu" }] });
//     };

//     const onChip = (chip) => {
//         if (chip.href) return;
//         say("user", chip.label);
//         setError("");
//         if (chip.topic) return answerTopic(TOPICS.find((t) => t.id === chip.topic));
//         if (chip.action === "menu") return say("bot", "Sure - what would you like to know?", { chips: menuChips() });
//         if (chip.action === "talk") return startLead();
//         if (chip.action === "follow") {
//             setLead((prev) => ({ ...prev, follow: chip.value }));
//             setStep("consent");
//             return say("bot", "Last step - please confirm and I'll pass your details to our team.");
//         }
//         return undefined;
//     };

//     const onSubmitText = (event) => {
//         event.preventDefault();
//         const text = draft.trim();
//         if (!text) return;

//         if (step === "menu") {
//             setDraft("");
//             say("user", text);
//             if (wantsHuman(text)) return startLead();
//             const topic = findTopic(text);
//             if (topic) return answerTopic(topic);
//             return say("bot", FALLBACK, { chips: menuChips() });
//         }
//         if (step === "name") {
//             const message = validateLeadField("fullName", text);
//             if (message) return setError(message);
//             setError(""); setDraft(""); say("user", text);
//             setLead((prev) => ({ ...prev, name: text }));
//             setStep("phone");
//             return say("bot", `Nice to meet you, ${text.split(" ")[0]}! What's your mobile number?`);
//         }
//         if (step === "phone") {
//             const phone = normalizePhone(text);
//             const message = validateLeadField("contact", text);
//             if (message) return setError(message);
//             setError(""); setDraft(""); say("user", text);
//             setLead((prev) => ({ ...prev, phone }));
//             setStep("place");
//             return say("bot", "Which city is your property in?");
//         }
//         if (step === "place") {
//             const message = !text ? "Enter your city" : validateLeadField("place", text);
//             if (message) return setError(message);
//             setError(""); setDraft(""); say("user", text);
//             setLead((prev) => ({ ...prev, place: text }));
//             setStep("followup");
//             return say("bot", "How would you like us to follow up?", {
//                 chips: [{ label: "WhatsApp me", action: "follow", value: "whatsapp", wa: true }, { label: "Call me (sales team)", action: "follow", value: "call" }],
//             });
//         }
//         return undefined;
//     };

//     const submitLead = async () => {
//         const consentMessage = validateLeadField("termsAccepted", agree);
//         if (consentMessage) return setError(consentMessage);
//         if (sending) return undefined;
//         setError("");
//         setSending(true);
//         const followLabel = lead.follow === "whatsapp" ? "WhatsApp" : "Call from sales team";
//         try {
//             const response = await api.post("/user-queries", {
//                 name: lead.name,
//                 mobile: lead.phone,
//                 email: "",
//                 place: lead.place,
//                 query: `Website chatbot lead. Preferred follow-up: ${followLabel}.${asked.length ? ` Asked about: ${asked.join(", ")}.` : ""}`,
//                 ...buildLeadMetadata({
//                     pathname,
//                     leadFormType: "chatbot",
//                     leadFormName: "Website Chatbot",
//                     triggerType: lead.follow === "whatsapp" ? "chat_whatsapp" : "chat_callback",
//                     ctaText: "Chatbot",
//                 }),
//             });
//             if (response.status !== 201 && response.status !== 200) throw new Error("not saved");
//             write(LEAD_KEY, String(Date.now()));
//             setStep("done");
//             say("bot", lead.follow === "whatsapp"
//                 ? `Thank you, ${lead.name.split(" ")[0]}! Your request is saved. Tap below to continue on WhatsApp.`
//                 : `Thank you, ${lead.name.split(" ")[0]}! Your request is saved and our sales team will call you soon.`,
//             { handover: true, name: lead.name, place: lead.place, preferWa: lead.follow === "whatsapp" });
//         } catch {
//             setError("We couldn't save your details. Please try again or use WhatsApp / call below.");
//         } finally {
//             setSending(false);
//         }
//         return undefined;
//     };

//     const restart = () => {
//         setMessages([{ from: "bot", text: GREETING, chips: menuChips() }]);
//         setStep("menu"); setLead({ name: "", phone: "", place: "", follow: "" }); setAgree(false); setError(""); setDraft("");
//     };

//     const lastIndex = messages.length - 1;
//     const inputStep = ["menu", "name", "phone", "place"].includes(step);
//     const placeholder = { menu: "Type your question…", name: "Your full name", phone: "10-digit mobile number", place: "Your city" }[step];

//     const renderHandover = (m) => {
//         const text = `Hi High Creation Interior, I'm ${m.name || "a visitor"}${m.place ? ` from ${m.place}` : ""}. I was on ${pageUrl()} and would like help with my interior project.`;
//         return (
//             <div className={styles.chips}>
//                 <a className={`${styles.link} ${styles.chipWa}`} href={waLink(text)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
//                 <a className={styles.link} href={`tel:${SALES_PHONE}`}>Call sales team</a>
//                 <button type="button" className={styles.chip} onClick={restart}>Start over</button>
//             </div>
//         );
//     };

//     return (
//         <>
//             {/* launcher: sits below the WhatsApp icon (it is a child of .global-floating-widget in MainLayout) */}
//             {!open && (
//                 <div className={styles.wrap}>
//                     {tip && (
//                         <div className={styles.tip} role="status">
//                             <button type="button" className={styles.tipBtn} onClick={openChat}>{TOOLTIP_TEXT}</button>
//                             <button type="button" className={styles.tipClose} aria-label="Dismiss" onClick={() => { setTip(false); write(TIP_KEY, "1"); }}>×</button>
//                         </div>
//                     )}
//                     <button type="button" className={`widget-btn ${styles.launcher}`} aria-label="Chat with us" onClick={openChat}>
//                         <FaCommentDots size={26} />
//                     </button>
//                 </div>
//             )}

//             {open && (
//                 <section className={styles.panel} role="dialog" aria-label={`${BOT_NAME} chat`}>
//                     <header className={styles.head}>
//                         <span className={styles.avatar}><FaRobot size={18} /></span>
//                         <div className={styles.title}>{BOT_NAME}<div className={styles.sub}>Usually replies instantly</div></div>
//                         <button type="button" className={styles.close} aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
//                     </header>

//                     <div className={styles.log} ref={logRef} aria-live="polite">
//                         {messages.map((m, i) => (
//                             <React.Fragment key={i}>
//                                 <div className={`${styles.msg} ${m.from === "bot" ? styles.bot : styles.user}`}>{m.text}</div>
//                                 {m.links && (
//                                     <div className={styles.chips}>
//                                         {m.links.map((l) => <Link key={l.href} href={l.href} className={styles.link} onClick={() => setOpen(false)}>{l.label}</Link>)}
//                                     </div>
//                                 )}
//                                 {m.handover && renderHandover(m)}
//                                 {m.chips && i === lastIndex && (
//                                     <div className={styles.chips}>
//                                         {m.chips.map((c) => (
//                                             <button key={c.label} type="button" className={`${styles.chip} ${c.wa ? styles.chipWa : ""}`} onClick={() => onChip(c)}>{c.label}</button>
//                                         ))}
//                                         {step === "menu" && i === 0 && (
//                                             <a className={`${styles.link} ${styles.chipWa}`} href={waLink(`Hi High Creation Interior, I was on ${pageUrl()} and have a question.`)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
//                                         )}
//                                     </div>
//                                 )}
//                             </React.Fragment>
//                         ))}

//                         {step === "consent" && (
//                             <>
//                                 <label className={styles.consent}>
//                                     <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(""); }} />
//                                     <span>I agree to the <Link href="/privacy-policy" target="_blank">Privacy Policy</Link> and <Link href="/term-and-condition" target="_blank">Terms &amp; Conditions</Link>.</span>
//                                 </label>
//                                 <div className={styles.chips}>
//                                     <button type="button" className={`${styles.chip}`} disabled={sending} onClick={submitLead}>{sending ? "Sending…" : "Submit"}</button>
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                     {error && <div className={styles.error} role="alert">{error}</div>}

//                     {inputStep && (
//                         <form className={styles.form} onSubmit={onSubmitText} noValidate>
//                             <input
//                                 ref={inputRef}
//                                 className={styles.input}
//                                 value={draft}
//                                 onChange={(e) => { setDraft(step === "phone" ? digitsOnly(e.target.value) : e.target.value); if (error) setError(""); }}
//                                 placeholder={placeholder}
//                                 inputMode={step === "phone" ? "numeric" : "text"}
//                                 maxLength={step === "menu" ? 200 : step === "phone" ? undefined : 60}
//                                 aria-label={placeholder}
//                             />
//                             <button type="submit" className={styles.send} disabled={!draft.trim()}>Send</button>
//                         </form>
//                     )}
//                 </section>
//             )}
//         </>
//     );
// }




"use client";
// Website chatbot: floating launcher under the WhatsApp icon ("May I assist you?"), answers common
// questions, collects name / phone / location, saves the lead (with the page it came from) and hands
// over to WhatsApp or the sales team.   Put at: src/app/components/chatbot/ChatbotWidget.jsx
//
// No backend change: the lead is saved with the SAME endpoint as every other website form
// (POST /user-queries) with lead_form_type = "chatbot", lead_form_name = "Website Chatbot" and
// source_url = the page the visitor was on. Validation = the shared rules in @/utils/leadValidation.
import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaCommentDots, FaRobot } from "react-icons/fa";
import api from "@/utils/api";
import { buildLeadMetadata } from "@/utils/leadForms";
import { normalizePhone, validateLeadField } from "@/utils/leadValidation";
import styles from "./ChatbotWidget.module.css";
import { toTelHref, toWhatsAppHref } from "@/utils/globalContact";
import {
    BOT_NAME, FALLBACK, GREETING, SALES_PHONE, TOOLTIP_TEXT, TOPICS, WHATSAPP_NUMBER, findTopic, wantsHuman,
} from "./chatbotContent";

const TIP_KEY = "hcbot_tip_seen";
const LEAD_KEY = "hcbot_lead_sent";
const read = (key) => { try { return window.sessionStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { window.sessionStorage.setItem(key, value); } catch { /* storage blocked: ignore */ } };

const TALK = "Talk to our team";
const menuChips = () => [...TOPICS.map((t) => ({ label: t.label, topic: t.id })), { label: TALK, action: "talk" }];

// mobile step: digits only, at most 10 (a pasted +91 / 91 / 0 prefix is dropped)
const digitsOnly = (value) => {
    let d = String(value || "").replace(/\D/g, "");
    if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
    else if (d.length > 10 && d.startsWith("0")) d = d.slice(1);
    return d.slice(0, 10);
};

// Task 33: numbers come from CMS > Global Site Settings (props); the constants stay as the fallback
const makeWaLink = (number) => (text) => toWhatsAppHref(number || WHATSAPP_NUMBER, text);
const pageUrl = () => (typeof window === "undefined" ? "" : `${window.location.origin}${window.location.pathname}`);

export default function ChatbotWidget({ salesPhone = "", whatsappNumber = "" } = {}) {
    const waLink = makeWaLink(whatsappNumber);
    const salesTelHref = toTelHref(salesPhone || SALES_PHONE);
    const pathname = usePathname() || "/";
    const [open, setOpen] = useState(false);
    const [tip, setTip] = useState(false);
    const [messages, setMessages] = useState([]);
    const [step, setStep] = useState("menu"); // menu | name | phone | place | followup | consent | done
    const [draft, setDraft] = useState("");
    const [error, setError] = useState("");
    const [lead, setLead] = useState({ name: "", phone: "", place: "", follow: "" });
    const [agree, setAgree] = useState(false);
    const [sending, setSending] = useState(false);
    const [asked, setAsked] = useState([]);
    const logRef = useRef(null);
    const inputRef = useRef(null);

    /* "May I assist you?" bubble: shown once per visit, a moment after the page loads */
    useEffect(() => {
        if (read(TIP_KEY)) return undefined;
        const show = setTimeout(() => setTip(true), 2500);
        const hide = setTimeout(() => { setTip(false); write(TIP_KEY, "1"); }, 14000);
        return () => { clearTimeout(show); clearTimeout(hide); };
    }, []);

    const say = useCallback((from, text, extra = {}) => setMessages((prev) => [...prev, { from, text, ...extra }]), []);

    const openChat = () => {
        setOpen(true);
        setTip(false);
        write(TIP_KEY, "1");
        setMessages((prev) => (prev.length ? prev : [{ from: "bot", text: GREETING, chips: menuChips() }]));
    };

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [messages, step, open]);
    useEffect(() => { if (open && ["menu", "name", "phone", "place"].includes(step)) inputRef.current?.focus(); }, [open, step, messages.length]);

    /* ----- conversation ----- */
    const startLead = () => {
        if (read(LEAD_KEY)) {
            say("bot", "We already have your details - our team will contact you shortly. You can also reach us right now:", { handover: true, name: lead.name, place: lead.place });
            setStep("done");
            return;
        }
        say("bot", "Happy to help! May I have your name?");
        setStep("name");
    };

    const answerTopic = (topic) => {
        setAsked((prev) => (prev.includes(topic.label) ? prev : [...prev, topic.label]));
        say("bot", topic.answer, { links: topic.links, chips: [{ label: TALK, action: "talk" }, { label: "Ask something else", action: "menu" }] });
    };

    const onChip = (chip) => {
        if (chip.href) return;
        say("user", chip.label);
        setError("");
        if (chip.topic) return answerTopic(TOPICS.find((t) => t.id === chip.topic));
        if (chip.action === "menu") return say("bot", "Sure - what would you like to know?", { chips: menuChips() });
        if (chip.action === "talk") return startLead();
        if (chip.action === "follow") {
            setLead((prev) => ({ ...prev, follow: chip.value }));
            setStep("consent");
            return say("bot", "Last step - please confirm and I'll pass your details to our team.");
        }
        return undefined;
    };

    const onSubmitText = (event) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text) return;

        if (step === "menu") {
            setDraft("");
            say("user", text);
            if (wantsHuman(text)) return startLead();
            const topic = findTopic(text);
            if (topic) return answerTopic(topic);
            return say("bot", FALLBACK, { chips: menuChips() });
        }
        if (step === "name") {
            const message = validateLeadField("fullName", text);
            if (message) return setError(message);
            setError(""); setDraft(""); say("user", text);
            setLead((prev) => ({ ...prev, name: text }));
            setStep("phone");
            return say("bot", `Nice to meet you, ${text.split(" ")[0]}! What's your mobile number?`);
        }
        if (step === "phone") {
            const phone = normalizePhone(text);
            const message = validateLeadField("contact", text);
            if (message) return setError(message);
            setError(""); setDraft(""); say("user", text);
            setLead((prev) => ({ ...prev, phone }));
            setStep("place");
            return say("bot", "Which city is your property in?");
        }
        if (step === "place") {
            const message = !text ? "Enter your city" : validateLeadField("place", text);
            if (message) return setError(message);
            setError(""); setDraft(""); say("user", text);
            setLead((prev) => ({ ...prev, place: text }));
            setStep("followup");
            return say("bot", "How would you like us to follow up?", {
                chips: [{ label: "WhatsApp me", action: "follow", value: "whatsapp", wa: true }, { label: "Call me (sales team)", action: "follow", value: "call" }],
            });
        }
        return undefined;
    };

    const submitLead = async () => {
        const consentMessage = validateLeadField("termsAccepted", agree);
        if (consentMessage) return setError(consentMessage);
        if (sending) return undefined;
        setError("");
        setSending(true);
        const followLabel = lead.follow === "whatsapp" ? "WhatsApp" : "Call from sales team";
        try {
            const response = await api.post("/user-queries", {
                name: lead.name,
                mobile: lead.phone,
                email: "",
                place: lead.place,
                query: `Website chatbot lead. Preferred follow-up: ${followLabel}.${asked.length ? ` Asked about: ${asked.join(", ")}.` : ""}`,
                ...buildLeadMetadata({
                    pathname,
                    leadFormType: "chatbot",
                    leadFormName: "Website Chatbot",
                    triggerType: lead.follow === "whatsapp" ? "chat_whatsapp" : "chat_callback",
                    ctaText: "Chatbot",
                }),
            });
            if (response.status !== 201 && response.status !== 200) throw new Error("not saved");
            write(LEAD_KEY, String(Date.now()));
            setStep("done");
            say("bot", lead.follow === "whatsapp"
                ? `Thank you, ${lead.name.split(" ")[0]}! Your request is saved. Tap below to continue on WhatsApp.`
                : `Thank you, ${lead.name.split(" ")[0]}! Your request is saved and our sales team will call you soon.`,
            { handover: true, name: lead.name, place: lead.place, preferWa: lead.follow === "whatsapp" });
        } catch {
            setError("We couldn't save your details. Please try again or use WhatsApp / call below.");
        } finally {
            setSending(false);
        }
        return undefined;
    };

    const restart = () => {
        setMessages([{ from: "bot", text: GREETING, chips: menuChips() }]);
        setStep("menu"); setLead({ name: "", phone: "", place: "", follow: "" }); setAgree(false); setError(""); setDraft("");
    };

    const lastIndex = messages.length - 1;
    const inputStep = ["menu", "name", "phone", "place"].includes(step);
    const placeholder = { menu: "Type your question…", name: "Your full name", phone: "10-digit mobile number", place: "Your city" }[step];

    const renderHandover = (m) => {
        const text = `Hi High Creation Interior, I'm ${m.name || "a visitor"}${m.place ? ` from ${m.place}` : ""}. I was on ${pageUrl()} and would like help with my interior project.`;
        return (
            <div className={styles.chips}>
                <a className={`${styles.link} ${styles.chipWa}`} href={waLink(text)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
                <a className={styles.link} href={salesTelHref}>Call sales team</a>
                <button type="button" className={styles.chip} onClick={restart}>Start over</button>
            </div>
        );
    };

    return (
        <>
            {/* launcher: sits below the WhatsApp icon (it is a child of .global-floating-widget in MainLayout) */}
            {!open && (
                <div className={styles.wrap}>
                    {tip && (
                        <div className={styles.tip} role="status">
                            <button type="button" className={styles.tipBtn} onClick={openChat}>{TOOLTIP_TEXT}</button>
                            <button type="button" className={styles.tipClose} aria-label="Dismiss" onClick={() => { setTip(false); write(TIP_KEY, "1"); }}>×</button>
                        </div>
                    )}
                    <button type="button" className={`widget-btn ${styles.launcher}`} aria-label="Chat with us" onClick={openChat}>
                        <FaCommentDots size={26} />
                    </button>
                </div>
            )}

            {open && (
                <section className={styles.panel} role="dialog" aria-label={`${BOT_NAME} chat`}>
                    <header className={styles.head}>
                        <span className={styles.avatar}><FaRobot size={18} /></span>
                        <div className={styles.title}>{BOT_NAME}<div className={styles.sub}>Usually replies instantly</div></div>
                        <button type="button" className={styles.close} aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
                    </header>

                    <div className={styles.log} ref={logRef} aria-live="polite">
                        {messages.map((m, i) => (
                            <React.Fragment key={i}>
                                <div className={`${styles.msg} ${m.from === "bot" ? styles.bot : styles.user}`}>{m.text}</div>
                                {m.links && (
                                    <div className={styles.chips}>
                                        {m.links.map((l) => <Link key={l.href} href={l.href} className={styles.link} onClick={() => setOpen(false)}>{l.label}</Link>)}
                                    </div>
                                )}
                                {m.handover && renderHandover(m)}
                                {m.chips && i === lastIndex && (
                                    <div className={styles.chips}>
                                        {m.chips.map((c) => (
                                            <button key={c.label} type="button" className={`${styles.chip} ${c.wa ? styles.chipWa : ""}`} onClick={() => onChip(c)}>{c.label}</button>
                                        ))}
                                        {step === "menu" && i === 0 && (
                                            <a className={`${styles.link} ${styles.chipWa}`} href={waLink(`Hi High Creation Interior, I was on ${pageUrl()} and have a question.`)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                                        )}
                                    </div>
                                )}
                            </React.Fragment>
                        ))}

                        {step === "consent" && (
                            <>
                                <label className={styles.consent}>
                                    <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(""); }} />
                                    <span>I agree to the <Link href="/privacy-policy" target="_blank">Privacy Policy</Link> and <Link href="/term-and-condition" target="_blank">Terms &amp; Conditions</Link>.</span>
                                </label>
                                <div className={styles.chips}>
                                    <button type="button" className={`${styles.chip}`} disabled={sending} onClick={submitLead}>{sending ? "Sending…" : "Submit"}</button>
                                </div>
                            </>
                        )}
                    </div>

                    {error && <div className={styles.error} role="alert">{error}</div>}

                    {inputStep && (
                        <form className={styles.form} onSubmit={onSubmitText} noValidate>
                            <input
                                ref={inputRef}
                                className={styles.input}
                                value={draft}
                                onChange={(e) => { setDraft(step === "phone" ? digitsOnly(e.target.value) : e.target.value); if (error) setError(""); }}
                                placeholder={placeholder}
                                inputMode={step === "phone" ? "numeric" : "text"}
                                maxLength={step === "menu" ? 200 : step === "phone" ? undefined : 60}
                                aria-label={placeholder}
                            />
                            <button type="submit" className={styles.send} disabled={!draft.trim()}>Send</button>
                        </form>
                    )}
                </section>
            )}
        </>
    );
}
