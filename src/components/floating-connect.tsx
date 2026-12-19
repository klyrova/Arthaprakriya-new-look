import { MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGE, whatsappLink } from "@/lib/contact";

// Floating WhatsApp shortcut fixed at the bottom right.
export function FloatingConnect() {
  const href = whatsappLink("", WHATSAPP_MESSAGE);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 font-medium text-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9814a]"
      aria-label="Chat with Arthaprakriya on WhatsApp"
    >
      <MessageCircle size={19} />
      <span>WhatsApp</span>
    </a>
  );
}
