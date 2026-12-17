import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, ChevronDown, LoaderCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";

import { submitQuote } from "@/lib/quote.functions";
import { formatPhone, quoteSchema, type QuoteInput } from "@/lib/quote";
import { trackEvent } from "@/lib/tracking";

const fieldClass =
  "min-h-14 w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground shadow-xs outline-hidden transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/15";

export function QuoteForm() {
  const sendQuote = useServerFn(submitQuote);
  const mutation = useMutation({ mutationFn: sendQuote });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      nome: "",
      telefone: "",
      tipo_servico: "passeio",
      quantidade_sacos: 10,
    },
  });

  const onSubmit = handleSubmit((values) => {
    mutation.mutate(
      { data: values },
      {
        onSuccess: (result) => {
          if (!result.ok) return;
          trackEvent("submit_formulario", { tipo_servico: values.tipo_servico });
          reset();
        },
      },
    );
  });

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center rounded-3xl border border-primary/20 bg-card p-8 text-center shadow-xl shadow-foreground/5">
        <span className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold">Orçamento solicitado!</h3>
        <p className="mt-3 max-w-sm text-base leading-7 text-muted-foreground">
          Seus dados foram enviados para nossa equipe. Vamos usar as informações para calcular sua
          coleta.
        </p>
        <button
          type="button"
          onClick={() => mutation.reset()}
          className="mt-7 min-h-12 rounded-xl border border-border px-5 text-base font-bold text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Fazer outro pedido
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-border bg-card p-5 shadow-xl shadow-foreground/5 sm:p-8"
      noValidate
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="nome" className="mb-2 block text-base font-bold">
            Seu nome
          </label>
          <input
            id="nome"
            type="text"
            autoComplete="name"
            placeholder="Como podemos chamar você?"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? "nome-erro" : undefined}
            className={fieldClass}
            {...register("nome")}
          />
          {errors.nome && (
            <p id="nome-erro" className="mt-2 text-sm font-medium text-destructive">
              {errors.nome.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="telefone" className="mb-2 block text-base font-bold">
            Telefone com DDD
          </label>
          <input
            id="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(00) 00000-0000"
            maxLength={15}
            aria-invalid={Boolean(errors.telefone)}
            aria-describedby={errors.telefone ? "telefone-erro" : undefined}
            className={fieldClass}
            {...register("telefone", {
              onChange: (event) => {
                event.target.value = formatPhone(event.target.value);
              },
            })}
          />
          {errors.telefone && (
            <p id="telefone-erro" className="mt-2 text-sm font-medium text-destructive">
              {errors.telefone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="tipo_servico" className="mb-2 block text-base font-bold">
            Como podemos ajudar?
          </label>
          <div className="relative">
            <select
              id="tipo_servico"
              className={`${fieldClass} appearance-none pr-12`}
              {...register("tipo_servico")}
            >
              <option value="passeio">Entulho no Passeio — já está ensacado</option>
              <option value="ensacar">Ensacar Entulho — nossa equipe ensaca</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label htmlFor="quantidade_sacos" className="mb-2 block text-base font-bold">
            Quantidade estimada de sacos
          </label>
          <input
            id="quantidade_sacos"
            type="number"
            inputMode="numeric"
            min={1}
            max={10000}
            step={1}
            aria-invalid={Boolean(errors.quantidade_sacos)}
            aria-describedby={errors.quantidade_sacos ? "sacos-erro" : "sacos-ajuda"}
            className={fieldClass}
            {...register("quantidade_sacos", { valueAsNumber: true })}
          />
          {errors.quantidade_sacos ? (
            <p id="sacos-erro" className="mt-2 text-sm font-medium text-destructive">
              {errors.quantidade_sacos.message}
            </p>
          ) : (
            <p id="sacos-ajuda" className="mt-2 text-sm text-muted-foreground">
              Não sabe ao certo? Informe uma estimativa.
            </p>
          )}
        </div>
      </div>

      {mutation.isError || (mutation.isSuccess && !mutation.data.ok) ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl bg-destructive/10 p-4 text-sm leading-6 text-destructive"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>Não foi possível enviar agora. Tente novamente em instantes.</p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 text-base font-extrabold text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-wait disabled:opacity-70"
      >
        {mutation.isPending ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-5" aria-hidden="true" />
        )}
        {mutation.isPending ? "Enviando..." : "Solicitar Orçamento"}
      </button>
      <p className="mt-3 text-center text-sm leading-6 text-muted-foreground">
        Seus dados serão usados apenas para atender este pedido.
      </p>
    </form>
  );
}
