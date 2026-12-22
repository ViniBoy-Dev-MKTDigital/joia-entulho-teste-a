import { trackingConfig } from "@/config/tracking";

// Carrega GTM, Google Ads e Meta Pixel conforme os IDs preenchidos em src/config/tracking.ts.
function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

type AnyWindow = Window & Record<string, any>;

export function loadTracking() {
  const { GTM_ID, GOOGLE_ADS_ID, META_PIXEL_ID } = trackingConfig;
  const win = window as AnyWindow;
  win.dataLayer = win.dataLayer || [];

  if (GTM_ID) {
    win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }

  if (GOOGLE_ADS_ID) {
    win.gtag = function gtag() {
      // gtag exige o objeto "arguments", não um array
      win.dataLayer.push(arguments);
    };
    win.gtag("js", new Date());
    win.gtag("config", GOOGLE_ADS_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
  }

  if (META_PIXEL_ID) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[];
      push: unknown;
      loaded: boolean;
      version: string;
    };
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    win.fbq = fbq;
    win._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }
}
