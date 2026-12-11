// Task 33 - floating Call / WhatsApp buttons (+ chatbot launcher) on every MainLayout page.
// Numbers come from CMS > Global Site Settings. A number passed in by the page (landing-page
// replicas) still wins, exactly as before. Same markup and classes as the old block in MainLayout.
import dynamic from "next/dynamic";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { getGlobalContact } from "@/utils/globalContactServer";
import { toTelHref, toWhatsAppHref } from "@/utils/globalContact";

// Website chatbot (loaded after the page, never blocks rendering). Set NEXT_PUBLIC_CHATBOT_ENABLED=false to switch it off.
const ChatbotWidget = dynamic(() => import("../components/chatbot/ChatbotWidget"), {
  ssr: false,
});
const chatbotEnabled = process.env.NEXT_PUBLIC_CHATBOT_ENABLED !== "false";

export default async function FloatingContactWidget({ callNumber = null, whatsappNumber = null }) {
  const gc = await getGlobalContact();

  const callHref = callNumber ? `tel:+${callNumber}` : toTelHref(gc.phone);
  const waHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : toWhatsAppHref(gc.whatsapp_number);

  return (
    <div className="global-floating-widget">
      {callHref && (
        <a href={callHref} className="widget-btn call" aria-label="Call Us">
          <FaPhoneAlt size={24} />
        </a>
      )}
      {waHref && (
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
          <FaWhatsapp size={28} />
        </a>
      )}
      {/* Chatbot launcher: directly below the WhatsApp icon */}
      {chatbotEnabled && (
        <ChatbotWidget salesPhone={gc.phone} whatsappNumber={gc.whatsapp_number} />
      )}
    </div>
  );
}
