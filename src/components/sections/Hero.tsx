import { Check } from "lucide-react";
import { useState } from "react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { hero } from "@/content/entulho";

export function Hero() {
  // Se a foto não existir em public/images, o topo fica só com o texto
  const [hasImage, setHasImage] = useState(true);

  return (
    <section className={`hero ${hasImage ? "" : "hero--no-image"}`}>
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="tag">{hero.tag}</p>
          <h1>{hero.title}</h1>
          <p className="lead">{hero.text}</p>
          <div className="hero-actions">
            <WhatsAppButton location="topo">{hero.primaryCta}</WhatsAppButton>
            <a className="btn btn-outline" href="#orcamento">
              {hero.secondaryCta}
            </a>
          </div>
          <ul className="checks">
            {hero.checks.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden /> {item}
              </li>
            ))}
          </ul>
        </div>
        {hasImage && (
          <img
            className="hero-figure"
            src={hero.image}
            alt={hero.imageAlt}
            width={640}
            height={640}
            fetchPriority="high"
            onError={() => setHasImage(false)}
          />
        )}
      </div>
    </section>
  );
}
