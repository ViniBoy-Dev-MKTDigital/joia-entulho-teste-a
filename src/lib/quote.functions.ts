import { createServerFn } from "@tanstack/react-start";

import { SERVICE_LABELS } from "./business";
import { quoteSchema } from "./quote";

export type QuoteResult =
  { ok: true } | { ok: false; reason: "not_configured" | "delivery_failed" };

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((data) => quoteSchema.parse(data))
  .handler(async ({ data }): Promise<QuoteResult> => {
    const webhookUrl = process.env["KOMMO_WEBHOOK_URL"];
    if (!webhookUrl) return { ok: false, reason: "not_configured" };

    try {
      const parsedUrl = new URL(webhookUrl);
      if (parsedUrl.protocol !== "https:") {
        return { ok: false, reason: "not_configured" };
      }

      const response = await fetch(parsedUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: data.nome,
          telefone: data.telefone.replace(/\D/g, ""),
          tipo_servico: SERVICE_LABELS[data.tipo_servico],
          quantidade_sacos: data.quantidade_sacos,
          origem: "landing_page_entulho_v_a",
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) return { ok: false, reason: "delivery_failed" };
      return { ok: true };
    } catch {
      return { ok: false, reason: "delivery_failed" };
    }
  });
