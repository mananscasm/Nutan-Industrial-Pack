import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function WhatsAppButton({ settings }: { settings: SiteSettings }) {
  const message = encodeURIComponent(
    `Hello ${settings.company_name}, I need a packaging machine quote.`,
  );

  return (
    <a
      href={`https://wa.me/${settings.whatsapp_phone}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:bg-green-600"
    >
      <MessageCircle size={26} />
    </a>
  );
}
