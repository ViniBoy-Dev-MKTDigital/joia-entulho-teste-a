import { site } from "@/config/site";
import { trackingConfig } from "@/config/tracking";
import { campaignOrigin } from "@/lib/tracking";

export function whatsappUrl(
  message: string = site.defaultWhatsappMessage,
  number: string = site.whatsappNumber,
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Anexa a origem da campanha à mensagem, se ligado em src/config/tracking.ts. */
export function withOrigin(message: string, origin: string = campaignOrigin()) {
  if (!trackingConfig.APPEND_ORIGIN_TO_WHATSAPP || !origin) return message;
  return `${message}\n\n(Origem: ${origin})`;
}

export type QuoteRequest = {
  nome: string;
  telefone: string;
  servico: string;
  sacos?: string;
  bairro?: string;
  detalhes?: string;
};

export function quoteMessage(data: QuoteRequest) {
  const lines = [
    site.defaultWhatsappMessage,
    `Nome: ${data.nome}`,
    `Telefone: ${data.telefone}`,
    `Serviço: ${data.servico}`,
  ];
  if (data.sacos) lines.push(`Quantidade de sacos: ${data.sacos}`);
  if (data.bairro) lines.push(`Bairro/cidade: ${data.bairro}`);
  if (data.detalhes) lines.push(`O que precisa: ${data.detalhes}`);
  return lines.join("\n");
}
