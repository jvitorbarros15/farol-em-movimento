import { content } from "../../lib/content.ts";

export function About() {
  const { about } = content;
  return (
    <section id="o-que-e" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="reveal">
          <p className="eyebrow">O que é</p>
          <h2 id="about-title">{about.title}</h2>
        </div>
        <div className="about__body reveal">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "about__first" : undefined}>
              {p}
            </p>
          ))}
          <p className="about__aside">{about.aside}</p>
        </div>
      </div>
    </section>
  );
}
