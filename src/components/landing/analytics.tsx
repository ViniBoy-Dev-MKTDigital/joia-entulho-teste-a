import { useEffect } from "react";

import { trackEvent } from "@/lib/tracking";

function addScript(id: string, source?: string, content?: string) {
  if (document.getElementById(id)) return;

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  if (source) script.src = source;
  if (content) script.textContent = content;
  document.head.appendChild(script);
}

export function Analytics() {
  useEffect(() => {
    const gtmId = import.meta.env["VITE_GTM_ID"] as string | undefined;
    const pixelId = import.meta.env["VITE_META_PIXEL_ID"] as string | undefined;
    const adsId = import.meta.env["VITE_GOOGLE_ADS_ID"] as string | undefined;

    window.dataLayer = window.dataLayer ?? [];
    document.documentElement.dataset["analyticsReady"] = "true";

    if (gtmId && /^GTM-[A-Z0-9]+$/.test(gtmId)) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(
        "gtm-script",
        `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`,
      );
    }

    if (pixelId && /^\d+$/.test(pixelId)) {
      addScript(
        "meta-pixel-init",
        undefined,
        `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];}(window,document,'script');fbq('init','${pixelId}');fbq('track','PageView');`,
      );
      addScript("meta-pixel-script", "https://connect.facebook.net/en_US/fbevents.js");
    }

    if (adsId && /^AW-\d+$/.test(adsId)) {
      addScript("google-ads-script", `https://www.googletagmanager.com/gtag/js?id=${adsId}`);
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", adsId);
    }
  }, []);

  useEffect(() => {
    const reached = new Set<string>();
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 1;

      if (progress >= 0.5 && !reached.has("50")) {
        reached.add("50");
        trackEvent("scroll_50");
      }
      if (progress >= 0.999 && !reached.has("100")) {
        reached.add("100");
        trackEvent("scroll_100");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
