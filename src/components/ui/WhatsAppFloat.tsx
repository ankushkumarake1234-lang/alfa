import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/config/company";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${COMPANY.name} on WhatsApp (opens in new tab)`}
      className="group fixed right-4 bottom-4 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-pure-white shadow-[0_8px_24px_rgba(16,38,61,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-[0_12px_28px_rgba(16,38,61,0.34)] sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-7 w-7 fill-pure-white/15" strokeWidth={2.1} aria-hidden="true" />
      <span className="visually-hidden">Chat on WhatsApp</span>
    </a>
  );
}
