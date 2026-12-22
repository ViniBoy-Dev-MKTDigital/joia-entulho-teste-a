# Instruções para agentes

Landing page de campanha (Google Ads / Meta Ads) do serviço de coleta de entulho do Depósito Joia.
React 19 + Vite + TypeScript, CSS puro. Hospedagem: Vercel (site estático, `dist/`).

## Regras

- Uma página só, sem rotas. A ordem das seções fica em `src/App.tsx`.
- Camadas: textos em `src/content/`, dados da empresa e IDs em `src/config/`, lógica em
  `src/lib/`, componentes em `src/components/{layout,sections,ui}`, estilos em `src/styles/`.
  Um ajuste deve tocar só a camada necessária.
- Textos nunca ficam escritos dentro dos componentes: vão para `src/content/entulho.ts`.
- Todo link de WhatsApp usa `WhatsAppButton` (`src/components/ui/`), para registrar a conversão.
- Sem preços, calculadora de coleta, depoimentos inventados ou imagens geradas por IA. Fotos ficam em
  `public/images/` e vêm do cliente.
- O formulário só monta a mensagem e abre o WhatsApp. Não há backend nem CRM.
- O build pré-renderiza a página (`src/entry-server.tsx` + `scripts/prerender.mjs`) e o navegador
  faz hydrate. Componentes devem renderizar igual no servidor e no navegador: nada de `window`,
  `localStorage` ou valores aleatórios durante o render (use `useEffect` ou handlers).
- Imagens em WebP; fotos da galeria em duas larguras (400 e 720, proporção 3×4).
- Não rodar `npm run dev` automaticamente: o computador do usuário trava. Peça que ele rode.
