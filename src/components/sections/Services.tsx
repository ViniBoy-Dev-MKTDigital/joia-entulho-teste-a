import { Check, Store } from "lucide-react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { services, servicesIntro } from "@/content/entulho";

export function Services() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <SectionTitle title={servicesIntro.title} subtitle={servicesIntro.subtitle} />
        <div className="grid-2">
          {services.map((service) => (
            <article className="card service-card" key={service.title}>
              <service.icon className="card-icon" size={28} aria-hidden />
              <h3>{service.title}</h3>
              <p className="muted">{service.text}</p>
              <ul className="check-list">
                {service.items.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <WhatsAppButton location="servicos" message={service.whatsappMessage}>
                Pedir orçamento
              </WhatsAppButton>
            </article>
          ))}
        </div>
        <p className="note">
          <Store size={20} aria-hidden /> {servicesIntro.note}
        </p>
      </div>
    </section>
  );
}
