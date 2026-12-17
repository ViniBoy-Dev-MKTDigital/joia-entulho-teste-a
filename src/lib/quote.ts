import { z } from "zod";

export const quoteSchema = z.object({
  nome: z.string().trim().min(2, "Digite seu nome.").max(100, "Use no máximo 100 caracteres."),
  telefone: z.string().regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Digite um telefone com DDD."),
  tipo_servico: z.enum(["passeio", "ensacar"], {
    error: "Escolha o tipo de serviço.",
  }),
  quantidade_sacos: z
    .number({ error: "Informe a quantidade estimada." })
    .int("Use um número inteiro de sacos.")
    .min(1, "Informe pelo menos 1 saco.")
    .max(10000, "Para grandes volumes, fale diretamente com nossa equipe."),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
