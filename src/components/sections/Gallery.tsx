import { SectionTitle } from "@/components/ui/SectionTitle";
import { gallery, galleryIntro } from "@/content/entulho";

const DIR = "/images/servicos";

/** "Nossos serviços": só as fotos. Cada foto tem duas versões (400 e 720 px de largura, em pé);
 *  o navegador baixa a menor no celular e a maior no computador. */
export function Gallery() {
  return (
    <section className="section" id="nossos-servicos">
      <div className="container">
        <SectionTitle title={galleryIntro.title} />
        <ul className="gallery">
          {gallery.map((photo) => (
            <li key={photo.name}>
              <img
                src={`${DIR}/${photo.name}-720.webp`}
                srcSet={`${DIR}/${photo.name}-400.webp 400w, ${DIR}/${photo.name}-720.webp 720w`}
                sizes="(max-width: 900px) 50vw, 370px"
                alt={photo.alt}
                width={720}
                height={960}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
