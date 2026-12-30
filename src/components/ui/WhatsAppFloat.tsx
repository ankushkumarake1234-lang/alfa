import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/config/company";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${COMPANY.name} on WhatsApp (opens in new tab)`}
      className="fixed right-5 bottom-5 z-40 inline-flex min-h-13 items-center gap-2.5 rounded-[2px] border border-metallic-silver/40 bg-midnight-navy px-4 text-sm font-semibold uppercase tracking-[0.08em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors duration-150 hover:border-industrial-red hover:bg-deep-blue sm:right-6 sm:bottom-6"
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-industrial-red text-white"
        aria-hidden="true"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
