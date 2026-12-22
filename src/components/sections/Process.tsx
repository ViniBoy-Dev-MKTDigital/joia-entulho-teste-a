import { SectionTitle } from "@/components/ui/SectionTitle";
import { processIntro, steps } from "@/content/entulho";

export function Process() {
  return (
    <section className="section section--muted">
      <div className="container">
        <SectionTitle title={processIntro.title} subtitle={processIntro.subtitle} />
        <ol className="steps">
          {steps.map((step, i) => (
            <li className="step" key={step.title}>
              <span className="step-number">{i + 1}</span>
              <step.icon className="card-icon" size={26} aria-hidden />
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
