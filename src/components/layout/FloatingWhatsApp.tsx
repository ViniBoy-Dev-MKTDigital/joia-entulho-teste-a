import { MessageCircle } from "lucide-react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FloatingWhatsApp() {
  return (
    <WhatsAppButton
      location="flutuante"
      variant="link"
      className="floating-whatsapp"
      ariaLabel="Falar pelo WhatsApp"
    >
      <MessageCircle size={28} aria-hidden />
    </WhatsAppButton>
  );
}
