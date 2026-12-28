import { content } from "../../lib/content.ts";

export function Challenges({ ctaHref }: { ctaHref: string }) {
  const { challenges } = content;
  return (
    <section id="desafios" className="section challenges" aria-labelledby="challenges-title">
      <div className="wrap challenges__grid">
        <div className="challenges__intro reveal">
          <p className="eyebrow">Desafios</p>
          <h2 id="challenges-title">{challenges.title}</h2>
          <p className="challenges__lead">{challenges.lead}</p>
          <ul className="traits">
            {challenges.traits.map((t) => (
              <li key={t.title}>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="challenges__side reveal">
          <article className="featured" aria-labelledby="featured-title">
            <p className="featured__label">{challenges.next.label}</p>
            <h3 id="featured-title">{challenges.next.title}</h3>
            <p className="featured__tagline">{challenges.next.tagline}</p>
            <p>{challenges.next.text}</p>
            <p className="featured__dates">{challenges.next.dates}</p>
            <p className="featured__call">{challenges.next.call}</p>
            <a className="btn btn--gold" href={ctaHref} target="_blank" rel="noopener noreferrer">
              {challenges.next.cta}
            </a>
          </article>
          <article className="past" aria-labelledby="past-title">
            <p className="past__label">{challenges.past.label}</p>
            <h3 id="past-title">{challenges.past.title}</h3>
            <p>{challenges.past.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
