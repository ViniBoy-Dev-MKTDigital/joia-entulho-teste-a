import "@fontsource-variable/inter";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import { App } from "@/App";
import { loadTracking } from "@/lib/load-tracking";
import "@/styles/index.css";

loadTracking();

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No site publicado o HTML já vem pronto (prerender) e o React só "acorda" a página.
// Em desenvolvimento (npm run dev) a página é montada do zero.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
