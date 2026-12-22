# Depósito Joia — Página de Coleta de Entulho

Landing page de campanha (Google Ads e Meta Ads) para o serviço de coleta de entulho.
Leva o visitante ao WhatsApp, direto ou por um formulário.

- WhatsApp: (31) 3395-4832
- Endereço: Av. José Faria da Rocha, 5614 - Eldorado, Contagem - MG, 32310-210
- Feita com React + Vite. Publicada na Vercel.

## Onde mexer

| Quero mudar...                              | Arquivo                                  |
| ------------------------------------------- | ---------------------------------------- |
| Textos, serviços, perguntas, depoimentos    | `src/content/entulho.ts`                 |
| Telefone, endereço, mensagem do WhatsApp    | `src/config/site.ts`                     |
| IDs do GTM, Meta Pixel e Google Ads         | `src/config/tracking.ts`                 |
| Título do Google, descrição, imagem de link | `index.html`                             |
| Ordem das seções (tirar ou trocar de lugar) | `src/App.tsx`                            |
| Visual de uma seção                         | `src/components/sections/<Seção>.tsx`    |
| Cores, fonte, cantos arredondados           | `src/styles/tokens.css`                  |
| Fotos e logo do cabeçalho                   | `public/images/` (`marca.png`)           |
| Fotos da galeria de entulho                 | `public/images/servicos/` + lista em `src/content/entulho.ts` |
| Ícone da aba do navegador                   | `public/favicon.png`                     |

## Estrutura

```
index.html                  SEO e ícone da aba
scripts/prerender.mjs       último passo do build: põe o HTML da página em dist/index.html
public/
  favicon.png               ícone da aba
  images/                   fotos e mascote
src/
  main.tsx                  ponto de entrada no navegador (rastreamento, fonte e página)
  entry-server.tsx          usado só no build para gerar o HTML pronto
  App.tsx                   ordem das seções
  config/                   dados da empresa e IDs de rastreamento
  content/                  todos os textos da página
  lib/                      lógica: WhatsApp e rastreamento de anúncios
  components/
    layout/                 cabeçalho, rodapé, WhatsApp flutuante, moldura da página
    sections/               uma seção da página por arquivo
    ui/                     peças reutilizáveis (botão de WhatsApp, marca, título)
  styles/
    tokens.css              cores e medidas
    base.css                reset, botões, cartões (ui)
    layout.css              cabeçalho, rodapé, grades (layout)
    sections.css            estilo de cada seção (sections)
```

## Fotos

- **Galeria:** fotos em `public/images/servicos/`, em WebP e em duas larguras:
  `<nome>-400.webp` (celular) e `<nome>-720.webp` (computador), em pé, proporção 3×4.
  Para incluir uma foto, gere os dois arquivos e acrescente o nome na lista `gallery` em
  `src/content/entulho.ts`.
- **Topo e chamada final:** mascote Joia com fundo transparente em WebP (`joia-topo.webp` e
  `joia-final.webp`, 640×640). Elas ficam "em pé" na borda de baixo da seção.
- Prefira imagens leves: o visitante do anúncio quase sempre está no celular.

## Rastreamento (Google Ads e Meta Ads)

Preencha os IDs em `src/config/tracking.ts`. Eventos enviados ao `dataLayer`:

| Evento           | Quando                                          | Meta      |
| ---------------- | ----------------------------------------------- | --------- |
| `click_whatsapp` | clique em qualquer botão de WhatsApp            | `Contact` |
| `generate_lead`  | formulário enviado para o WhatsApp              | `Lead`    |
| `scroll_50`      | rolou metade da página                          | —         |
| `scroll_100`     | rolou até o fim                                 | —         |

Todo evento leva `cta_location` (onde foi o clique) e os parâmetros da campanha
(`utm_*`, `gclid`, `fbclid`), guardados quando o visitante chega pelo anúncio.

## Velocidade no celular

- O build gera o HTML da página já pronto (`scripts/prerender.mjs`): o conteúdo aparece antes
  do JavaScript terminar de baixar, e o Google e o Meta leem a página completa.
- A fonte Inter fica hospedada no próprio site (`@fontsource-variable/inter`), sem Google Fonts.
- Imagens em WebP, com versão menor para celular; as que ficam abaixo do topo carregam só
  quando o visitante chega perto delas.

## Rodar no computador

Precisa do Node.js 20 ou mais novo.

```sh
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # confere os tipos e gera a pasta dist/
npm test
```

## Publicar na Vercel

1. Em vercel.com, **Add New → Project** e importe este repositório do GitHub.
2. A Vercel reconhece o Vite sozinha (build `npm run build`, saída `dist`).
3. Cada push na branch `main` publica uma versão nova.
