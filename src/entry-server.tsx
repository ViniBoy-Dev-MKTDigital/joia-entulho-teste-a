// Usado só no build: gera o HTML da página pronto, para o celular mostrar o conteúdo
// antes de terminar de baixar o JavaScript. Ver scripts/prerender.mjs.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";

import { App } from "@/App";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
