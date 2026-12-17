import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl, calculateCollectionTotal } from "@/lib/business";

describe("Regras comerciais da coleta", () => {
  it("calcula 10 sacos já ensacados no passeio por R$ 100", () => {
    expect(calculateCollectionTotal("passeio", 10)).toBe(100);
  });

  it("calcula 10 sacos com ensacamento e deslocamento por R$ 250", () => {
    expect(calculateCollectionTotal("ensacar", 10)).toBe(250);
  });

  it("codifica a mensagem e usa somente um número de WhatsApp válido", () => {
    expect(buildWhatsAppUrl("Olá! Quero orçamento.", "5511999999999")).toBe(
      "https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20or%C3%A7amento.",
    );
    expect(buildWhatsAppUrl("Olá!", "55XXXXXXXXXXX")).toBe("#orcamento");
  });
});
