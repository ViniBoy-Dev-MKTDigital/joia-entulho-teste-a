import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BadgeDollarSign,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock3,
  HardHat,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";

import hero1024 from "@/assets/deposito-joia-hero-1024.webp.asset.json";
import hero1600 from "@/assets/deposito-joia-hero-1600.webp.asset.json";
import hero640 from "@/assets/deposito-joia-hero-640.webp.asset.json";
import { Analytics } from "@/components/landing/analytics";
import { Brand } from "@/components/landing/brand";
import { QuoteForm } from "@/components/landing/quote-form";
import { WhatsAppLink } from "@/components/landing/whatsapp-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BUSINESS, calculateCollectionTotal, formatCurrency, PRICING } from "@/lib/business";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coleta de Entulho de Obra | Depósito Joia" },
      {
        name: "description",
        content:
          "Serviço de coleta de entulho rápido e com preço justo. Sacos a partir de R$ 5,00. Atendemos sua região. Peça seu orçamento pelo WhatsApp.",
      },
      { property: "og:title", content: "Entulho da Obra? A Gente Coleta Pra Você!" },
      {
        property: "og:description",
        content:
          "Coleta de entulho em sacos com valores transparentes. Atendimento em até 5 km da base do Depósito Joia.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://entulho.depositojoia.com.br/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Coleta de Entulho | Depósito Joia" },
      {
        name: "twitter:description",
        content: "Sem dor de cabeça, sem multa. Solicite sua coleta de entulho.",
      },
    ],
    links: [{ rel: "canonical", href: "https://entulho.depositojoia.com.br/" }],
  }),
  component: Index,
});

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Fale conosco",
    text: "Mande uma mensagem pelo WhatsApp informando o tipo e a quantidade de entulho.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Receba o orçamento",
    text: "Respondemos na hora com o valor exato da sua coleta, sem taxa escondida.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Agendamos a coleta",
    text: "Escolha o melhor dia e horário. A gente vai até você.",
  },
];

const benefits = [
  { icon: BadgeDollarSign, text: "Preço justo e transparente" },
  { icon: Clock3, text: "Coleta rápida — agendamento no mesmo dia*" },
  { icon: Leaf, text: "Descarte responsável e legal" },
  { icon: MessageCircle, text: "Atendimento por WhatsApp — rápido e direto" },
  { icon: CheckCircle2, text: "Sem taxa escondida" },
];

const useCases = [
  {
    icon: Home,
    title: "Reforma em casa",
    text: "Restos de piso, parede, concreto e acabamento que ficaram depois da reforma.",
  },
  {
    icon: Building2,
    title: "Pequenas obras",
    text: "Uma rotina mais simples para pequenas construtoras cuidarem do descarte.",
  },
  {
    icon: Sparkles,
    title: "Limpeza pós-reforma",
    text: "Deixe o espaço livre para os próximos passos, sem entulho ocupando lugar.",
  },
];

const faqItems = [
  {
    question: "O que é o saco de entulho? Onde compro?",
    answer:
      "Cada saco comporta aproximadamente 1,5 lata de entulho. Você pode adquirir os sacos diretamente no Depósito Joia antes da coleta. É o formato mais prático para coletar e transportar.",
  },
  {
    question: "O saco está incluso no valor da coleta?",
    answer:
      "Não. O saco de entulho é adquirido separadamente na nossa loja. O valor da coleta cobre o serviço de retirada e descarte.",
  },
  {
    question: "Qual a área de atendimento?",
    answer: "Atendemos em um raio de até 5 km do nosso estabelecimento.",
  },
  {
    question: "Vocês ensacam o entulho?",
    answer:
      "Sim! No formato ‘Ensacar Entulho’, nossa equipe ensaca, desce e transporta até o veículo de coleta. Apenas pedimos que envie um vídeo do percurso para orçamento preciso.",
  },
  {
    question: "Posso agendar para o mesmo dia?",
    answer: "Dependendo da disponibilidade, sim! Fale conosco pelo WhatsApp para verificar.",
  },
  {
    question: "Como é feito o descarte?",
    answer:
      "Todo entulho é descartado de forma legal e responsável, seguindo as normas ambientais.",
  },
  {
    question: "Aceitam pagamento por Pix?",
    answer: "Sim! Aceitamos Pix, dinheiro e cartão.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={cn(
          "mb-3 text-xs font-extrabold tracking-[0.2em]",
          inverse ? "text-accent" : "text-primary",
        )}
      >
        {eyebrow.toUpperCase()}
      </p>
      <h2
        className={cn(
          "text-balance font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl",
          inverse ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-7 sm:text-lg",
            inverse ? "text-ink-foreground/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function PriceCard({ type, dark = false }: { type: "passeio" | "ensacar"; dark?: boolean }) {
  const sidewalk = type === "passeio";
  const total = calculateCollectionTotal(type, 10);
  const rows = sidewalk
    ? [
        { label: "Serviço de coleta", value: formatCurrency(PRICING.collection) },
        {
          label: "Coleta por saco",
          detail: "Aproximadamente 1,5 lata",
          value: formatCurrency(PRICING.sidewalkPerBag),
        },
      ]
    : [
        { label: "Serviço de coleta", value: formatCurrency(PRICING.collection) },
        {
          label: "Ensacamento + coleta por saco",
          detail: "Aproximadamente 1,5 lata",
          value: formatCurrency(PRICING.baggingPerBag),
        },
        {
          label: "Deslocamento até o passeio",
          value: formatCurrency(PRICING.displacement),
        },
      ];

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-3xl border p-6 shadow-xl sm:p-8",
        dark
          ? "border-ink bg-ink text-ink-foreground shadow-ink/15"
          : "border-border bg-card text-card-foreground shadow-foreground/5",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-[0.14em]",
              dark ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground",
            )}
          >
            {sidewalk ? "VOCÊ JÁ ENSACOU" : "A GENTE ENSACA"}
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {sidewalk ? "Entulho no Passeio" : "Ensacar Entulho"}
          </h3>
          <p
            className={cn(
              "mt-2 leading-6",
              dark ? "text-ink-foreground/65" : "text-muted-foreground",
            )}
          >
            {sidewalk
              ? "Para quando o entulho já está ensacado na calçada."
              : "Para quando nossa equipe precisa ensacar para você."}
          </p>
        </div>
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-2xl",
            dark ? "bg-ink-foreground/10 text-accent" : "bg-accent/20 text-foreground",
          )}
        >
          {sidewalk ? <Package className="size-6" /> : <HardHat className="size-6" />}
        </span>
      </div>

      <div className={cn("mt-7 divide-y", dark ? "divide-ink-foreground/15" : "divide-border")}>
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-4">
            <div className="min-w-0">
              <p className="font-semibold leading-6">{row.label}</p>
              {row.detail && (
                <p
                  className={cn(
                    "mt-1 text-sm",
                    dark ? "text-ink-foreground/55" : "text-muted-foreground",
                  )}
                >
                  {row.detail}
                </p>
              )}
            </div>
            <p className="shrink-0 font-display text-xl font-extrabold">{row.value}</p>
          </div>
        ))}
      </div>

      <div
        className={cn(
          "mt-5 flex items-start gap-3 rounded-xl p-4 text-sm leading-6",
          dark
            ? "bg-ink-foreground/8 text-ink-foreground/80"
            : "bg-secondary text-secondary-foreground",
        )}
      >
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
        <p>
          <strong>Importante:</strong> os sacos não estão inclusos. Compre os sacos de entulho
          previamente no Depósito Joia.
        </p>
      </div>

      {!sidewalk && (
        <p className="mt-4 text-sm leading-6 text-ink-foreground/60">
          Inclui descida por elevador e transporte com carrinho em nível, sem rampas e escadas.
          Envie um vídeo do percurso até o passeio para orçamento exato.
        </p>
      )}

      <div className={cn("mt-auto pt-7", dark ? "text-ink-foreground" : "text-foreground")}>
        <div className={cn("rounded-2xl p-5", dark ? "bg-ink-foreground/8" : "bg-accent/20")}>
          <p className="text-xs font-extrabold tracking-[0.14em]">EXEMPLO COM 10 SACOS</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6">
            <span>{formatCurrency(PRICING.collection)} de coleta</span>
            <span aria-hidden="true">+</span>
            <span>
              {formatCurrency(10 * (sidewalk ? PRICING.sidewalkPerBag : PRICING.baggingPerBag))}{" "}
              pelos sacos
            </span>
            {!sidewalk && (
              <>
                <span aria-hidden="true">+</span>
                <span>{formatCurrency(PRICING.displacement)} de deslocamento</span>
              </>
            )}
          </div>
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-current/15 pt-4">
            <span className="text-sm font-semibold">Total estimado</span>
              <strong
                className={cn(
                  "font-display text-3xl font-extrabold tracking-tight",
                  dark ? "text-accent" : "text-foreground",
                )}
              >
                {formatCurrency(total)}
              </strong>
          </div>
          <p
            className={cn(
              "mt-2 text-xs leading-5",
              dark ? "text-ink-foreground/55" : "text-muted-foreground",
            )}
          >
            Sacos não inclusos. Adquira na loja.
          </p>
        </div>
      </div>
    </article>
  );
}

function Index() {
  return (
    <div className="overflow-x-clip bg-background pb-0 text-foreground">
      <Analytics />
      <main>
        <section className="relative isolate min-h-[760px] overflow-hidden bg-ink sm:min-h-[720px] lg:min-h-[760px]">
          <img
            src={hero1600.url}
            srcSet={`${hero640.url} 640w, ${hero1024.url} 1024w, ${hero1600.url} 1600w`}
            sizes="100vw"
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            alt="Profissional do Depósito Joia carregando sacos de entulho em caminhão amarelo"
            className="absolute inset-0 -z-30 size-full object-cover object-[68%_center] lg:object-center"
          />
          <div className="absolute inset-0 -z-20 bg-linear-to-r from-ink via-ink/90 to-ink/30" />
          <div className="absolute inset-0 -z-20 bg-linear-to-t from-ink via-transparent to-ink/70 lg:hidden" />
          <div className="hero-grid absolute inset-0 -z-10 opacity-40" />

          <div className="mx-auto flex min-h-[760px] w-full max-w-6xl flex-col px-5 pb-14 pt-6 sm:min-h-[720px] sm:px-8 lg:min-h-[760px] lg:pb-20">
            <header className="flex items-center justify-between gap-4">
              <Brand inverse />
              <div className="hidden items-center gap-2 rounded-full border border-ink-foreground/20 bg-ink/30 px-4 py-2 text-sm font-semibold text-ink-foreground backdrop-blur-sm sm:flex">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                Atendimento em até 5 km
              </div>
            </header>

            <div className="my-auto max-w-3xl py-14 sm:py-16">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-accent-foreground">
                <Truck className="size-4" aria-hidden="true" />
                COLETA DE ENTULHO EM SACOS
              </div>
              <h1 className="text-balance font-display text-[2.65rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink-foreground sm:text-6xl lg:text-7xl">
                Entulho da Obra?
                <span className="mt-2 block text-accent">A Gente Coleta Pra Você!</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink-foreground/80 sm:text-xl sm:leading-8">
                Coleta rápida de entulho em sacos. Sem dor de cabeça, sem multa. Atendemos em até 5
                km da nossa base.
              </p>
              <div className="mt-8">
                <WhatsAppLink event="click_whatsapp_hero" className="sm:min-w-[360px]">
                  Agendar Coleta pelo WhatsApp
                </WhatsAppLink>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-ink-foreground/75">
                <span className="inline-flex items-center gap-2">
                  <Check className="size-4 text-accent" /> Orçamento sem compromisso
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="size-4 text-accent" /> Pix, dinheiro ou cartão
                </span>
              </div>
            </div>

            <a
              href="#valores"
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-xl text-sm font-bold text-ink-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Ver valores <ArrowDown className="size-4 text-accent" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="valores" className="scroll-mt-4 px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Preços claros desde o começo"
                title="Valores Transparentes, Sem Surpresa"
                description="Escolha o formato que combina com a sua situação. O orçamento final é confirmado antes da coleta."
              />
              <div className="inline-flex w-fit items-center gap-3 rounded-2xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">
                <ShoppingBag className="size-5 shrink-0 text-primary" aria-hidden="true" />
                Sacos à venda na loja
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
              <PriceCard type="passeio" />
              <PriceCard type="ensacar" dark />
            </div>

            <div className="mt-8 flex flex-col items-center rounded-3xl bg-secondary p-6 text-center sm:p-8">
              <p className="max-w-xl font-display text-xl font-bold sm:text-2xl">
                Quer saber o valor da sua coleta?
              </p>
              <p className="mt-2 text-muted-foreground">
                Conte a quantidade de sacos e a gente calcula com você.
              </p>
              <WhatsAppLink
                event="click_whatsapp_hero"
                message="Olá! Quero calcular o valor de uma coleta de entulho."
                className="mt-6"
              >
                Calcule rápido: fale com a gente no WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="bg-card px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Do primeiro contato à retirada"
              title="Simples Assim"
              description="Você resolve tudo em três passos, direto pelo WhatsApp."
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="relative rounded-3xl border border-border bg-background p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                      <step.icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-border">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-extrabold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink px-5 py-14 text-ink-foreground sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Por que o Depósito Joia?"
                title="Cuidamos do entulho. Você cuida da obra."
                description="Um serviço direto, com preço combinado e descarte correto do começo ao fim."
                inverse
              />
              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit.text} className="flex items-start gap-4">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                      <benefit.icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="pt-1 text-base font-semibold leading-6">{benefit.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink-foreground/50">
                * Sujeito à disponibilidade de agenda.
              </p>
            </div>

            <div className="radius-map relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 p-8">
              <div className="absolute size-72 rounded-full border border-accent/25" />
              <div className="absolute size-52 rounded-full border border-accent/40" />
              <div className="relative text-center">
                <MapPin
                  className="mx-auto size-10 text-accent"
                  fill="currentColor"
                  aria-hidden="true"
                />
                <p className="mt-4 font-display text-7xl font-extrabold tracking-tight text-accent">
                  5 km
                </p>
                <p className="mx-auto mt-2 max-w-48 leading-6 text-ink-foreground/70">
                  de raio a partir da nossa base
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Para pessoas físicas e pequenas construtoras"
              title="Feito para a sua reforma"
              description="Se o entulho couber nos sacos e estiver dentro da nossa área, fale com a gente."
            />
            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {useCases.map((item) => (
                <article key={item.title} className="rounded-3xl bg-secondary p-6 sm:p-8">
                  <item.icon className="size-8 text-primary" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="mt-5 font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="orcamento" className="scroll-mt-4 bg-card px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="lg:sticky lg:top-8">
              <SectionHeading
                eyebrow="Peça seu orçamento"
                title="Conte o que você precisa"
                description="Preencha os campos e envie seu pedido para nossa equipe. Quanto melhor a estimativa, mais preciso será o orçamento."
              />
              <div className="mt-7 rounded-2xl bg-secondary p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-sm leading-6 text-secondary-foreground">
                    <strong>Sem compromisso.</strong> O valor é confirmado antes de você agendar a
                    coleta.
                  </p>
                </div>
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="Ficou com dúvida?"
              title="Perguntas Frequentes"
              description="O essencial para você preparar o entulho e pedir sua coleta."
            />
            <Accordion
              type="single"
              collapsible
              className="mt-8 rounded-3xl border border-border bg-card px-5 sm:px-7"
            >
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="border-border"
                >
                  <AccordionTrigger className="min-h-16 py-5 text-left font-display text-base font-bold leading-6 hover:no-underline sm:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-5 text-base leading-7 text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="px-5 pb-14 pt-2 sm:px-8 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-accent px-6 py-12 text-accent-foreground sm:px-12 sm:py-16">
            <Truck
              className="absolute -bottom-10 -right-6 size-56 -rotate-6 text-accent-foreground/8 sm:size-72"
              strokeWidth={1.2}
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.18em]">SUA OBRA LIVRE DO ENTULHO</p>
              <h2 className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Livre-se do entulho hoje mesmo
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-accent-foreground/75 sm:text-lg">
                Coleta a partir de {formatCurrency(PRICING.collection)} +{" "}
                {formatCurrency(PRICING.sidewalkPerBag)} por saco. Sacos à venda na loja.
              </p>
              <WhatsAppLink event="click_whatsapp_final" className="mt-7 sm:min-w-72">
                Chamar no WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-28 pt-10 text-ink-foreground sm:px-8 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 border-b border-ink-foreground/15 pb-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Brand inverse />
              <p className="mt-4 max-w-xs text-sm leading-6 text-ink-foreground/60">
                Coleta de entulho de obra com preço claro e descarte responsável.
              </p>
            </div>
            <div className="flex items-start gap-3 text-sm leading-6 text-ink-foreground/70">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-bold text-ink-foreground">Onde atendemos</p>
                <p className="mt-1">Em até 5 km do estabelecimento.</p>
                <p className="mt-1">{BUSINESS.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm leading-6 text-ink-foreground/70">
              <MessageCircle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-bold text-ink-foreground">Orçamentos</p>
                <a
                  href="#orcamento"
                  className="mt-1 inline-flex min-h-12 items-center gap-2 underline decoration-accent/60 underline-offset-4"
                >
                  Solicitar pelo formulário <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
          <p className="pt-7 text-sm text-ink-foreground/50">
            © 2026 Depósito Joia — Todos os direitos reservados
          </p>
        </div>
      </footer>

      <WhatsAppLink event="click_whatsapp_flutuante" floating />
    </div>
  );
}
