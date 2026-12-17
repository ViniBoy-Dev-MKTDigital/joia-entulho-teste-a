import { describe, expect, it } from "vitest";

import { formatPhone, quoteSchema } from "@/lib/quote";

describe("Formulário de orçamento", () => {
  it("aceita os dados necessários para o Kommo", () => {
    const result = quoteSchema.safeParse({
      nome: "Maria Silva",
      telefone: "(11) 98765-4321",
      tipo_servico: "ensacar",
      quantidade_sacos: 10,
    });

    expect(result.success).toBe(true);
  });

  it("recusa telefone incompleto e quantidade menor que um saco", () => {
    const result = quoteSchema.safeParse({
      nome: "Maria Silva",
      telefone: "(11) 9876",
      tipo_servico: "passeio",
      quantidade_sacos: 0,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.telefone).toBeDefined();
      expect(result.error.flatten().fieldErrors.quantidade_sacos).toBeDefined();
    }
  });

  it("aplica a máscara brasileira ao telefone", () => {
    expect(formatPhone("11987654321")).toBe("(11) 98765-4321");
    expect(formatPhone("1132124321")).toBe("(11) 3212-4321");
  });
});
