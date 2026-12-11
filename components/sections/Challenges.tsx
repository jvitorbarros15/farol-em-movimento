import { content } from "../../lib/content.ts";

export function Challenges() {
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
            <p className="featured__label">{challenges.exampleLabel}</p>
            <h3 id="featured-title">{challenges.exampleTitle}</h3>
            <p>{challenges.exampleText}</p>
          </article>
          <p className="challenges__note">{challenges.note}</p>
        </div>
      </div>
    </section>
  );
}
