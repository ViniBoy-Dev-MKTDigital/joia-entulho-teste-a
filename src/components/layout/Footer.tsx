import { MapPin, MessageCircle } from "lucide-react";

import { Brand } from "@/components/ui/Brand";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Brand />
        <p className="footer-item">
          <MapPin size={18} aria-hidden />
          <span>
            {site.address.line1}
            <br />
            {site.address.line2}
          </span>
        </p>
        <WhatsAppButton location="rodape" variant="link" className="footer-item">
          <MessageCircle size={18} aria-hidden />
          {site.whatsappDisplay}
        </WhatsAppButton>
      </div>
      <p className="container footer-copy">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
