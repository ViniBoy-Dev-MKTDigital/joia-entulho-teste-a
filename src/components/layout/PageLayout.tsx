import { useEffect, type ReactNode } from "react";

import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EVENTS, saveCampaignFromUrl, track } from "@/lib/tracking";

/** Estrutura fixa da página: cabeçalho, conteúdo, rodapé e botão flutuante. */
export function PageLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    saveCampaignFromUrl();

    // Rolagem: dispara scroll_50 e scroll_100 uma vez cada
    const marks: [number, string][] = [
      [0.5, EVENTS.scroll50],
      [0.99, EVENTS.scroll100],
    ];
    const sent = new Set<string>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      for (const [threshold, name] of marks) {
        if (progress >= threshold && !sent.has(name)) {
          sent.add(name);
          track(name);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header />
      <main id="topo">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
