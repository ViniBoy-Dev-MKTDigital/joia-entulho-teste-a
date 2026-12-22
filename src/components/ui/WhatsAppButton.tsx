import { MessageCircle } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";

import { site, type Consultant } from "@/config/site";
import { trackWhatsappClick, type CtaLocation } from "@/lib/tracking";
import { whatsappUrl, withOrigin } from "@/lib/whatsapp";

type Props = {
  /** Onde o botão está na página. Vai junto no evento de conversão. */
  location: CtaLocation;
  message?: string;
  /** Consultor que recebe a conversa. Sem isso, vai para o número principal. */
  consultant?: Consultant;
  /** "button" = botão azul; "link" = link simples (cabeçalho, rodapé...) */
  variant?: "button" | "link";
  className?: string;
  ariaLabel?: string;
  children?: ReactNode;
};

/** Todo link de WhatsApp da página passa por aqui, para nenhum clique ficar sem rastreio. */
export function WhatsAppButton({
  location,
  message = site.defaultWhatsappMessage,
  consultant,
  variant = "button",
  className = "",
  ariaLabel,
  children = "Chamar no WhatsApp",
}: Props) {
  const number = consultant?.whatsappNumber ?? site.whatsappNumber;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = whatsappUrl(withOrigin(message), number);
    trackWhatsappClick(location, consultant ? { consultor: consultant.name } : {});
  };

  return (
    <a
      className={`${variant === "button" ? "btn btn-primary" : ""} ${className}`.trim()}
      href={whatsappUrl(message, number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {variant === "button" && <MessageCircle size={20} aria-hidden />}
      {children}
    </a>
  );
}
