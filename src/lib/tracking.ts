import { trackingConfig } from "@/config/tracking";

/**
 * Eventos enviados ao dataLayer (use como acionadores no Google Tag Manager):
 * - click_whatsapp  clique em qualquer botão de WhatsApp (parâmetros cta_location e consultor)
 * - generate_lead   formulário enviado para o WhatsApp
 * - scroll_50 / scroll_100  rolagem da página
 * Todos levam junto os parâmetros da campanha (utm_*, gclid, fbclid...).
 */
export const EVENTS = {
  whatsappClick: "click_whatsapp",
  lead: "generate_lead",
  scroll50: "scroll_50",
  scroll100: "scroll_100",
} as const;

export type CtaLocation =
  | "cabecalho"
  | "topo"
  | "servicos"
  | "diferenciais"
  | "final"
  | "rodape"
  | "flutuante"
  | "consultor";

const CAMPAIGN_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

type Campaign = Partial<Record<(typeof CAMPAIGN_PARAMS)[number], string>>;
const STORAGE_KEY = "joia_campanha";

type TrackingWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};
const w = () => window as TrackingWindow;

/** Guarda os parâmetros do anúncio que trouxe o visitante (o último anúncio vence). */
export function saveCampaignFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const found: Campaign = {};
  for (const key of CAMPAIGN_PARAMS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  if (Object.keys(found).length === 0) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // navegação anônima ou armazenamento bloqueado
  }
}

export function getCampaign(): Campaign {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Campaign;
  } catch {
    return {};
  }
}

/** Texto curto com a origem do visitante, ex.: "google / entulho-contagem". */
export function campaignOrigin() {
  const c = getCampaign();
  const campaign = c.utm_campaign ? ` / ${c.utm_campaign}` : "";
  if (c.gclid || c.gbraid || c.wbraid) return `google${campaign}`;
  if (c.fbclid) return `meta${campaign}`;
  return [c.utm_source, c.utm_medium, c.utm_campaign].filter(Boolean).join(" / ");
}

/** Envia um evento ao dataLayer e devolve o event_id (usado para deduplicar no Meta). */
export function track(event: string, params: Record<string, unknown> = {}) {
  const eventId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  (w().dataLayer ??= []).push({ event, event_id: eventId, ...getCampaign(), ...params });
  return eventId;
}

function sendGoogleAdsConversion(label: string) {
  const { GOOGLE_ADS_ID } = trackingConfig;
  if (GOOGLE_ADS_ID && label) w().gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
}

function sendMetaEvent(name: string, eventId: string) {
  if (trackingConfig.META_PIXEL_ID) w().fbq?.("track", name, {}, { eventID: eventId });
}

export function trackWhatsappClick(location: CtaLocation, params: Record<string, unknown> = {}) {
  const eventId = track(EVENTS.whatsappClick, { cta_location: location, ...params });
  sendMetaEvent("Contact", eventId);
  sendGoogleAdsConversion(trackingConfig.GOOGLE_ADS_LABELS.whatsapp);
}

export function trackLead(params: Record<string, unknown>) {
  const eventId = track(EVENTS.lead, params);
  sendMetaEvent("Lead", eventId);
  sendGoogleAdsConversion(trackingConfig.GOOGLE_ADS_LABELS.lead);
}
