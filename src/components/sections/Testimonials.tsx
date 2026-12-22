import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/content/entulho";

/** Só aparece quando houver depoimentos reais em src/content/entulho.ts */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="section section--muted">
      <div className="container">
        <SectionTitle title="O que dizem nossos clientes" />
        <div className="grid-3">
          {testimonials.map(({ name, service, text }) => (
            <figure className="card" key={name}>
              <blockquote>“{text}”</blockquote>
              <figcaption>
                <strong>{name}</strong>
                <span className="muted"> · {service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
