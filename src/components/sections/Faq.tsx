import { SectionTitle } from "@/components/ui/SectionTitle";
import { faqIntro, faqs } from "@/content/entulho";

/** Perguntas usando <details>: abre e fecha sem JavaScript. */
export function Faq() {
  return (
    <section className="section">
      <div className="container container--narrow">
        <SectionTitle title={faqIntro.title} />
        <div className="faq">
          {faqs.map(({ question, answer }, i) => (
            <details key={question} open={i === 0}>
              <summary>{question}</summary>
              <p className="muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
