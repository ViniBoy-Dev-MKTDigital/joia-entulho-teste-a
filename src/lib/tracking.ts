export type TrackingEvent =
  | "click_whatsapp_hero"
  | "click_whatsapp_flutuante"
  | "click_whatsapp_final"
  | "submit_formulario"
  | "scroll_50"
  | "scroll_100";

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: TrackingEvent, details: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...details });
  window.fbq?.("trackCustom", event, details);
  window.gtag?.("event", event, details);
}
