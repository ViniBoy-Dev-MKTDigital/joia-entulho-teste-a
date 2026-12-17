import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { buildWhatsAppUrl, BUSINESS, isWhatsAppConfigured } from "@/lib/business";
import { trackEvent, type TrackingEvent } from "@/lib/tracking";
import { cn } from "@/lib/utils";

type WhatsAppLinkProps = {
  children?: ReactNode;
  event: Extract<
    TrackingEvent,
    "click_whatsapp_hero" | "click_whatsapp_flutuante" | "click_whatsapp_final"
  >;
  className?: string;
  floating?: boolean;
  message?: string;
};

export function WhatsAppLink({
  children,
  event,
  className,
  floating = false,
  message = BUSINESS.whatsappMessage,
}: WhatsAppLinkProps) {
  const configured = isWhatsAppConfigured();
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target={configured ? "_blank" : undefined}
      rel={configured ? "noreferrer" : undefined}
      aria-label={floating ? "Agendar coleta pelo WhatsApp" : undefined}
      onClick={() => {
        if (configured) trackEvent(event);
      }}
      className={cn(
        "group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 text-center text-base font-extrabold text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        !floating && "w-full sm:w-auto",
        floating &&
          "fixed bottom-5 right-5 z-50 size-16 min-h-16 rounded-full p-0 shadow-xl shadow-foreground/25 sm:bottom-7 sm:right-7 sm:size-auto sm:min-h-14 sm:rounded-2xl sm:px-5",
        className,
      )}
    >
      <MessageCircle
        className={cn("size-6 shrink-0", floating && "size-7")}
        strokeWidth={2.3}
        aria-hidden="true"
      />
      {floating ? <span className="hidden sm:inline">WhatsApp</span> : children}
      {!floating && <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />}
    </a>
  );
}
