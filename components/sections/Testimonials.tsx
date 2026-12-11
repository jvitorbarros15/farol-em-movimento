"use client";

import { useRef } from "react";
import { content } from "../../lib/content.ts";
import { Wave } from "../brand/Wave";

export function Testimonials() {
  const { testimonials } = content;
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  const pauseOthers = (current: HTMLVideoElement) => {
    for (const v of refs.current) if (v && v !== current) v.pause();
  };

  return (
    <section id="depoimentos" className="testimonials" aria-labelledby="testimonials-title">
      <Wave className="wave" />
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Depoimentos</p>
          <h2 id="testimonials-title">{testimonials.title}</h2>
          <p className="section-head__lead">{testimonials.lead}</p>
        </div>
        <ul className="videos">
          {testimonials.videos.map((v, i) => (
            <li key={v.src} className="video reveal">
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                controls
                preload="none"
                playsInline
                poster={v.poster}
                aria-label={v.label}
                onPlay={(e) => pauseOthers(e.currentTarget)}
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <p className="video__caption">
                <strong>{v.label}</strong>
                <span>{v.duration}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
