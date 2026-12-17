export const BUSINESS = {
  name: "Depósito Joia",
  whatsappNumber: import.meta.env["VITE_WHATSAPP_NUMBER"] ?? "55XXXXXXXXXXX",
  whatsappMessage: "Olá! Quero agendar uma coleta de entulho.",
  serviceRadiusKm: 5,
  address: "Endereço da loja a confirmar",
} as const;

export const PRICING = {
  collection: 50,
  sidewalkPerBag: 5,
  baggingPerBag: 10,
  displacement: 100,
} as const;

export const SERVICE_LABELS = {
  passeio: "Entulho no Passeio",
  ensacar: "Ensacar Entulho",
} as const;

export type ServiceType = keyof typeof SERVICE_LABELS;

export function calculateCollectionTotal(service: ServiceType, bags: number) {
  if (!Number.isInteger(bags) || bags < 0) {
    throw new Error("A quantidade de sacos deve ser um número inteiro positivo.");
  }

  if (service === "passeio") {
    return PRICING.collection + bags * PRICING.sidewalkPerBag;
  }

  return PRICING.collection + bags * PRICING.baggingPerBag + PRICING.displacement;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function isWhatsAppConfigured(number: string = BUSINESS.whatsappNumber) {
  return /^\d{12,13}$/.test(number);
}

export function buildWhatsAppUrl(
  message: string = BUSINESS.whatsappMessage,
  number: string = BUSINESS.whatsappNumber,
) {
  if (!isWhatsAppConfigured(number)) return "#orcamento";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
