import { content } from "../../lib/content.ts";

export function Steps() {
  const { steps } = content;
  return (
    <section id="como-funciona" className="section steps" aria-labelledby="steps-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Passo a passo</p>
          <h2 id="steps-title">{steps.title}</h2>
        </div>
        <ol className="steps__list">
          {steps.items.map((s) => (
            <li key={s.title} className="step reveal">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
