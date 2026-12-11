import { content } from "../../lib/content.ts";
import { instagramHandle, instagramUrl } from "../../lib/links";
import { Currents } from "../brand/Currents";
import { Wave } from "../brand/Wave";

export function FinalCta({ ctaHref }: { ctaHref: string }) {
  const { final } = content;
  return (
    <section id="participar" className="final" aria-labelledby="final-title">
      <Wave className="wave" />
      <Currents variant="band" className="final__currents" />
      <div className="wrap final__inner">
        <h2 id="final-title">{final.title}</h2>
        <p>{final.text}</p>
        <div className="final__actions">
          <a className="btn btn--dark" href={ctaHref} target="_blank" rel="noopener noreferrer">
            {content.cta}
          </a>
          <a className="final__link" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Ou siga {instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
