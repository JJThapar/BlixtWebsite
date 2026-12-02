"use client";

import { useState } from "react";
import { testimonials as T } from "../content";
import { Arrow, Shape, Star } from "./Shape";
import { Media } from "./bits";
import { useReveal } from "./useReveal";

const tones = ["light", "teal", "lavender", "orange", "lime", "dark"] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Testimonials() {
  const [cur, setCur] = useState(0);
  const ref = useReveal<HTMLElement>();
  const n = T.items.length;
  const go = (d: number) => setCur((c) => (c + d + n) % n);
  const t = T.items[cur];

  return (
    <section className="sec papier sheet" id="clients" ref={ref} aria-labelledby="t-clients">
      <div className="wrap">
        <h2 className="h2" id="t-clients" data-reveal>
          {T.title}
          <br />
          {T.titleRest} <span className="nw"><span className="fancy">{T.titleAccent}</span><Star /></span>
        </h2>

        <div className="carte" data-reveal>
          <div className="carte__item" key={cur}>
            <div className="carte__media">
              <Media src={t.image} label={cur === 0 ? "" : "Photo"} tone={tones[cur % tones.length]} />
              {cur === 0 ? (
                <>
                  <span className="carte__play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="carte__lire label">{t.kind}</span>
                </>
              ) : null}
            </div>
            <div className="carte__body">
              <blockquote className="carte__q">
                <span className="carte__gm">«</span>
                {t.quoteBefore} <strong className="fancy">{t.quoteAccent}</strong>
                {t.quoteAfter}
                <span className="carte__gm carte__gm--end">»</span>
              </blockquote>
              <div className="carte__sig">
                <span className="carte__logo">
                  <Shape kind="seal" />
                  <span>Logo</span>
                </span>
                <span className="carte__id">
                  <span className="carte__who">{t.name}</span>
                  <span className="carte__role">
                    {t.role}
                    <br />
                    {t.org}
                  </span>
                </span>
                <a className="lnk" href="#work">
                  See the project
                  <Arrow />
                </a>
              </div>
            </div>
          </div>

          <div className="carte__foot">
            <div className="carte__index">
              {T.items.map((x, i) => (
                <button
                  key={i}
                  type="button"
                  className={`carte__vis ${i === cur ? "is-on" : ""}`}
                  aria-label={`Testimonial ${i + 1}: ${x.name}`}
                  aria-pressed={i === cur}
                  onClick={() => setCur(i)}
                >
                  <Media src={x.image} label="" tone={tones[i % tones.length]} />
                </button>
              ))}
            </div>
            <div className="carte__nav">
              <button type="button" className="rbtn" aria-label="Previous" onClick={() => go(-1)}>
                <Arrow dir="left" />
              </button>
              <button type="button" className="rbtn" aria-label="Next" onClick={() => go(1)}>
                <Arrow />
              </button>
              <span className="label carte__n">
                {pad(cur + 1)} <span>/ {pad(n)}</span>
              </span>
            </div>
          </div>
        </div>

        <ul className="logos" data-reveal>
          {T.logos.map((l, i) => (
            <li key={l}>
              <span className="logos__ph">
                <Shape kind={(["seal", "flower", "star8", "clover"] as const)[i % 4]} />
                {l}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
