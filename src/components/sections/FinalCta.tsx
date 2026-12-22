import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { finalCta } from "@/content/entulho";

export function FinalCta() {
  return (
    <section className="section section--muted final-cta">
      <div className="container final-cta-inner">
        <div className="final-cta-text">
          <h2>{finalCta.title}</h2>
          <p className="lead">{finalCta.text}</p>
          <WhatsAppButton location="final">{finalCta.button}</WhatsAppButton>
        </div>
        <img
          className="final-cta-figure"
          src={finalCta.image}
          alt={finalCta.imageAlt}
          width={640}
          height={640}
          loading="lazy"
        />
      </div>
    </section>
  );
}
