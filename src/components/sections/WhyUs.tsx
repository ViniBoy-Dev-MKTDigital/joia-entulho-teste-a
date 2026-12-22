import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { reasons, whyIntro } from "@/content/entulho";

export function WhyUs() {
  return (
    <section className="section">
      <div className="container why">
        <div>
          <h2>{whyIntro.title}</h2>
          <p className="lead">{whyIntro.text}</p>
          <WhatsAppButton location="diferenciais">{whyIntro.cta}</WhatsAppButton>
        </div>
        <ul className="why-grid">
          {reasons.map((item) => (
            <li key={item.title}>
              <item.icon className="card-icon" size={24} aria-hidden />
              <h3>{item.title}</h3>
              <p className="muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
