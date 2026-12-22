// Dados da empresa. Mudou telefone ou endereço? Altere só aqui.
// Números de WhatsApp: 55 + DDD + número, só dígitos.

export type Consultant = { name: string; whatsappNumber: string; whatsappDisplay: string };

export const consultants: Consultant[] = [
  { name: "Rosa", whatsappNumber: "553133954832", whatsappDisplay: "(31) 3395-4832" },
  { name: "Denise", whatsappNumber: "553191236463", whatsappDisplay: "(31) 9123-6463" },
];

export const site = {
  name: "Depósito Joia",
  // Número principal: usado pelos botões gerais da página
  whatsappNumber: "553133954832",
  whatsappDisplay: "(31) 3395-4832",
  defaultWhatsappMessage: "Olá! Vim pelo site e quero agendar uma coleta de entulho.",
  locationLabel: "Eldorado, Contagem – MG",
  address: {
    line1: "Av. José Faria da Rocha, 5614 - Eldorado",
    line2: "Contagem - MG, 32310-210",
  },
};
