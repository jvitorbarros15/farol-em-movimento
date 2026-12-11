import Image from "next/image";
import { Currents } from "../brand/Currents";
import { content } from "../../lib/content.ts";

export function Hero({ ctaHref }: { ctaHref: string }) {
  const { hero } = content;
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <Image
            className="hero__logo"
            src="/logo.webp"
            alt="Farol em Movimento"
            width={1400}
            height={390}
            priority
            sizes="(max-width: 600px) 70vw, 340px"
          />
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            Cuidar do corpo também é cuidar da <em>alma.</em>
          </h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <a className="btn" href={ctaHref} target="_blank" rel="noopener noreferrer">
              {content.cta}
            </a>
            <a className="btn btn--ghost" href="#desafios">
              {hero.secondary}
            </a>
          </div>
        </div>
        <div className="hero__currents" aria-hidden="true">
          <Currents variant="band" className="hero__ribbons" />
        </div>
      </div>
    </section>
  );
}
