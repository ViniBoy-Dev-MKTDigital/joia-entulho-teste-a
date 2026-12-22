import { MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { consultants } from "@/config/site";
import { quoteIntro, serviceOptions } from "@/content/entulho";
import { trackLead } from "@/lib/tracking";
import { quoteMessage, whatsappUrl, withOrigin } from "@/lib/whatsapp";

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits.replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{4,5})(\d{4})$/, "$1-$2");
}

/** Formulário que monta a mensagem e abre o WhatsApp. Não envia nada para servidor. */
export function QuoteForm() {
  const [phone, setPhone] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const servico = field("servico");
    const message = quoteMessage({
      nome: field("nome"),
      telefone: phone,
      servico,
      sacos: field("sacos"),
      bairro: field("bairro"),
      detalhes: field("detalhes"),
    });

    trackLead({ service: servico });
    const url = whatsappUrl(withOrigin(message));
    // Abre em nova aba; se o navegador bloquear, abre na mesma
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  };

  return (
    <section className="section section--dark" id="orcamento">
      <div className="container quote">
        <div>
          <h2>{quoteIntro.title}</h2>
          <p className="lead">{quoteIntro.text}</p>
          <p className="consultants-label">{quoteIntro.consultantsLabel}</p>
          <ul className="consultants">
            {consultants.map((consultant) => (
              <li key={consultant.name}>
                <WhatsAppButton
                  location="consultor"
                  consultant={consultant}
                  variant="link"
                  className="consultant"
                >
                  <MessageCircle size={22} aria-hidden />
                  <span>
                    <strong>{consultant.name}</strong>
                    {consultant.whatsappDisplay}
                  </span>
                </WhatsAppButton>
              </li>
            ))}
          </ul>
        </div>

        <form className="card form" onSubmit={onSubmit}>
          <div className="form-row">
            <label>
              Nome
              <input name="nome" required autoComplete="name" placeholder="Seu nome" />
            </label>
            <label>
              Telefone
              <input
                type="tel"
                required
                minLength={14}
                autoComplete="tel"
                placeholder="(31) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Serviço
              <select name="servico" defaultValue={serviceOptions[0]}>
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              Bairro / cidade <span className="muted">(opcional)</span>
              <input name="bairro" placeholder="Ex.: Eldorado, Contagem" />
            </label>
          </div>
          <div className="form-row">
            <label>
              {quoteIntro.amountLabel} <span className="muted">(opcional)</span>
              <input
                name="sacos"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder={quoteIntro.amountPlaceholder}
              />
            </label>
            <label>
              {quoteIntro.detailsLabel} <span className="muted">(opcional)</span>
              <input name="detalhes" placeholder={quoteIntro.detailsPlaceholder} />
            </label>
          </div>
          <button className="btn btn-primary btn-block" type="submit">
            <MessageCircle size={20} aria-hidden /> {quoteIntro.button}
          </button>
          <p className="form-disclaimer muted">{quoteIntro.disclaimer}</p>
        </form>
      </div>
    </section>
  );
}
