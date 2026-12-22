// Todos os textos da página de coleta de entulho. Para mudar o que aparece no site, edite aqui.
// Os componentes em src/components/sections só cuidam do layout.
import {
  Building2,
  CalendarCheck,
  ClipboardList,
  Clock3,
  HardHat,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  Store,
  Truck,
  type LucideIcon,
} from "lucide-react";

type IconItem = { icon: LucideIcon; title: string; text: string };

export const hero = {
  tag: "Coleta de entulho em sacos",
  title: "Entulho da obra? A gente coleta pra você",
  text: "Coleta de entulho em sacos para reformas e pequenas obras, em até 5 km da nossa loja no Eldorado, em Contagem. Mande uma mensagem e receba o orçamento.",
  primaryCta: "Agendar coleta no WhatsApp",
  secondaryCta: "Preencher formulário",
  checks: ["Orçamento sem compromisso", "Pix, dinheiro ou cartão"],
  // Imagem do topo (fundo transparente, fica "em pé" sobre a faixa de benefícios).
  // Se o arquivo não existir em public/images/, o topo aparece só com o texto.
  image: "/images/joia-topo.webp",
  imageAlt: "Joia, mascote do Depósito Joia, fazendo sinal de positivo",
};

export const galleryIntro = { title: "Reformou? A gente leva o entulho" };

// Fotos em public/images/servicos/, cada uma em duas larguras: <nome>-400.webp e <nome>-720.webp
// (proporção 3×4, em pé). Para incluir uma foto, gere os dois arquivos e acrescente o nome aqui.
export const gallery: { name: string; alt: string }[] = [
  { name: "entulho-02", alt: "Sala em reforma com pedaços de parede e tijolos no chão" },
  { name: "entulho-05", alt: "Monte de entulho no quintal de uma casa em obra" },
  { name: "entulho-03", alt: "Apartamento com paredes derrubadas e entulho espalhado" },
  { name: "entulho-06", alt: "Carrinho de mão cheio de tijolos quebrados" },
  { name: "entulho-04", alt: "Cômodo com parede quebrada e entulho acumulado" },
  { name: "entulho-01", alt: "Parede descascada e entulho ao lado de uma escada" },
];

export const benefits: { icon: LucideIcon; label: string }[] = [
  { icon: Clock3, label: "Coleta rápida" },
  { icon: Leaf, label: "Descarte responsável" },
  { icon: MapPin, label: "Até 5 km da loja" },
  { icon: MessageCircle, label: "Atendimento pelo WhatsApp" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  items: string[];
  whatsappMessage: string;
};

export const servicesIntro = {
  title: "Escolha o tipo de coleta",
  subtitle: "O valor é combinado no orçamento, antes da coleta.",
  note: "Os sacos de entulho são vendidos na nossa loja no Eldorado. Compre antes da coleta.",
};

export const services: Service[] = [
  {
    icon: Package,
    title: "Entulho no passeio",
    text: "Para quando o entulho já está ensacado na calçada.",
    items: [
      "Você deixa os sacos no passeio",
      "A gente recolhe e leva embora",
      "Cada saco leva cerca de 1,5 lata de entulho",
    ],
    whatsappMessage: "Olá! Vim pelo site e quero agendar a coleta de entulho que já está ensacado no passeio.",
  },
  {
    icon: HardHat,
    title: "Ensacar entulho",
    text: "Para quando nossa equipe precisa ensacar o entulho para você.",
    items: [
      "A equipe ensaca o entulho na obra",
      "Desce pelo elevador e leva com carrinho até o veículo",
      "Percurso em nível, sem rampas e escadas",
      "Mande um vídeo do percurso para um orçamento certo",
    ],
    whatsappMessage: "Olá! Vim pelo site e preciso que a equipe ensaque e colete o entulho.",
  },
];

export const processIntro = {
  title: "Como funciona",
  subtitle: "Você resolve tudo pelo WhatsApp.",
};

export const steps: IconItem[] = [
  { icon: MessageCircle, title: "Chame no WhatsApp", text: "Conte o tipo de serviço e quantos sacos, mais ou menos." },
  { icon: ClipboardList, title: "Receba o orçamento", text: "A gente passa o valor da coleta, sem taxa escondida." },
  { icon: CalendarCheck, title: "Agende a coleta", text: "Escolha o dia. Dependendo da agenda, pode ser no mesmo dia." },
  { icon: Truck, title: "Entulho fora da obra", text: "A gente recolhe e faz o descarte do jeito certo." },
];

export const whyIntro = {
  title: "Por que coletar com o Depósito Joia",
  text: "Somos uma loja de material de construção no Eldorado. Você compra os sacos, a gente recolhe o entulho e a sua obra fica livre para continuar.",
  cta: "Conversar sobre a minha coleta",
};

export const reasons: IconItem[] = [
  { icon: Store, title: "Loja no bairro", text: "Sacos à venda na loja e endereço fixo para você nos encontrar." },
  { icon: Home, title: "Reforma em casa", text: "Restos de piso, parede, concreto e acabamento." },
  { icon: Building2, title: "Pequenas obras", text: "Uma rotina mais simples para o descarte da obra." },
  { icon: Leaf, title: "Descarte legal", text: "O entulho vai para o lugar certo, seguindo as normas." },
];

// Depoimentos reais (Google, WhatsApp...). Com a lista vazia, a seção não aparece.
// Exemplo: { name: "Maria S.", service: "Entulho no passeio", text: "..." }
export const testimonials: { name: string; service: string; text: string }[] = [];

export const quoteIntro = {
  title: "Peça seu orçamento",
  text: "Preencha os dados e a mensagem abre pronta no WhatsApp. É só enviar.",
  button: "Enviar pelo WhatsApp",
  disclaimer: "Seus dados vão direto para a conversa no WhatsApp. Não guardamos nada no site.",
  consultantsLabel: "Converse diretamente com um de nossos consultores:",
  // Campos do formulário
  amountLabel: "Quantos sacos, mais ou menos?",
  amountPlaceholder: "Ex.: 10",
  detailsLabel: "Mais alguma informação?",
  detailsPlaceholder: "Ex.: entulho de banheiro, 2º andar com elevador",
};

export const serviceOptions = [
  "Entulho no passeio (já ensacado)",
  "Ensacar entulho (a equipe ensaca)",
  "Ainda não sei",
];

export const faqIntro = { title: "Dúvidas frequentes" };

export const faqs: { question: string; answer: string }[] = [
  {
    question: "O que é o saco de entulho? Onde compro?",
    answer: "Cada saco leva cerca de 1,5 lata de entulho. Você compra os sacos na nossa loja no Eldorado, antes da coleta. É o jeito mais prático de recolher e transportar.",
  },
  {
    question: "O saco está incluso na coleta?",
    answer: "Não. O saco é comprado à parte, na loja. A coleta cobre a retirada e o descarte do entulho.",
  },
  {
    question: "Qual a área de atendimento?",
    answer: "Atendemos em até 5 km da nossa loja, na Av. José Faria da Rocha, no Eldorado, em Contagem.",
  },
  {
    question: "Vocês ensacam o entulho?",
    answer: "Sim. No serviço Ensacar entulho, nossa equipe ensaca, desce e leva até o veículo de coleta. Mande um vídeo do percurso pelo WhatsApp para um orçamento certo.",
  },
  {
    question: "Dá para agendar para o mesmo dia?",
    answer: "Depende da agenda. Chame no WhatsApp para consultar.",
  },
  {
    question: "Como é feito o descarte?",
    answer: "Todo o entulho é descartado de forma legal e responsável, seguindo as normas ambientais.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Pix, dinheiro e cartão.",
  },
];

export const finalCta = {
  title: "Livre-se do entulho da obra",
  text: "Fale com a gente pelo WhatsApp e agende sua coleta.",
  button: "Chamar no WhatsApp",
  image: "/images/joia-final.webp",
  imageAlt: "Joia, mascote do Depósito Joia, fazendo sinal de positivo",
};
