import { content } from "../../lib/content.ts";

const tones = ["lavender", "mustard", "sage", "coral", "lavender"] as const;

export function Pillars() {
  const { pillars } = content;
  return (
    <section id="pilares" className="section pillars" aria-labelledby="pillars-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Pilares</p>
          <h2 id="pillars-title">{pillars.title}</h2>
        </div>
        <ul className="pillars__list">
          {pillars.items.map((p, i) => (
            <li key={p.name} className="pillar reveal" style={{ "--tone": `var(--${tones[i]})` } as React.CSSProperties}>
              <svg className="pillar__wave" viewBox="0 0 64 20" aria-hidden="true" focusable="false">
                <path d="M2 12 C12 2 20 2 30 10 S50 18 62 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
              <h3 className="pillar__name">{p.name}</h3>
              <p className="pillar__text">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
