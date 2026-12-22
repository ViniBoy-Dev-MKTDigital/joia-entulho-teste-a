// IDs de rastreamento do Google Ads e do Meta Ads. Campo vazio = desligado.
//
// Recomendado: preencher só o GTM_ID e criar as tags do Google Ads, GA4 e Meta
// dentro do Google Tag Manager, usando os eventos listados em src/lib/tracking.ts.
//
// Sem GTM: preencha META_PIXEL_ID e/ou GOOGLE_ADS_ID e a página carrega os scripts.
// Não ative a mesma plataforma nos dois lugares (GTM e aqui), senão conta em dobro.
type TrackingConfig = {
  GTM_ID: string; // ex.: "GTM-XXXXXXX"
  META_PIXEL_ID: string; // ex.: "123456789012345"
  GOOGLE_ADS_ID: string; // ex.: "AW-123456789"
  GOOGLE_ADS_LABELS: {
    whatsapp: string; // rótulo da conversão de clique no WhatsApp
    lead: string; // rótulo da conversão de formulário enviado
  };
  APPEND_ORIGIN_TO_WHATSAPP: boolean; // anexa "(Origem: google / campanha)" na mensagem
};

export const trackingConfig: TrackingConfig = {
  GTM_ID: "",
  META_PIXEL_ID: "",
  GOOGLE_ADS_ID: "",
  GOOGLE_ADS_LABELS: {
    whatsapp: "",
    lead: "",
  },
  APPEND_ORIGIN_TO_WHATSAPP: false,
};
