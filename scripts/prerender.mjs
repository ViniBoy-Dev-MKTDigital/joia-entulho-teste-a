// Passo final do build: coloca o HTML da página dentro de dist/index.html.
// Assim o conteúdo aparece na hora no celular, e o Google e o Meta leem a página completa.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const ssrDir = resolve(root, "dist-ssr");
const indexPath = resolve(root, "dist", "index.html");

const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const template = await readFile(indexPath, "utf8");

if (!template.includes("<!--app-->")) {
  throw new Error('dist/index.html não tem o marcador <!--app--> dentro de <div id="root">');
}

await writeFile(indexPath, template.replace("<!--app-->", render()));
await rm(ssrDir, { recursive: true, force: true });
console.log("prerender: dist/index.html gerado com o conteúdo da página");
