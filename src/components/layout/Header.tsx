import { MapPin, MessageCircle } from "lucide-react";

import { Brand } from "@/components/ui/Brand";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Brand />
        <span className="header-location">
          <MapPin size={16} aria-hidden /> {site.locationLabel}
        </span>
        <WhatsAppButton location="cabecalho" variant="link" className="header-contact">
          <MessageCircle size={18} aria-hidden />
          {site.whatsappDisplay}
        </WhatsAppButton>
      </div>
    </header>
  );
}
