"use client";

import { useEffect, useRef, useState } from "react";
import { about } from "../content";
import { Arrow, Star } from "./Shape";
import { Media } from "./bits";
import { useReveal } from "./useReveal";

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

export default function About() {
  const ref = useReveal<HTMLElement>();
  // Photo strip is duplicated so it can loop seamlessly
  const strip = [...about.photos, ...about.photos];
  return (
    <section className="sec papier sheet" id="about" ref={ref} aria-labelledby="t-about">
      <div className="wrap">
        <h2 className="h2" id="t-about" data-reveal>
          {about.title} <span className="nw"><span className="fancy">{about.titleAccent}</span><Star /></span>
        </h2>
        <div className="sensee">
          <div className="sensee__txt" data-reveal>
            <p className="sensee__lead">{about.lead}</p>
            <p className="sensee__p">{about.body}</p>
            <a className="lnk sensee__btn" href={about.link.href}>
              {about.link.label}
              <Arrow />
            </a>
          </div>
          <dl className="stats" data-reveal style={{ ["--d" as string]: ".1s" }}>
            {about.stats.map((s) => (
              <div className="stat" key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="stat__n">
                    {s.plus ? <span className="stat__plus" aria-hidden="true">+</span> : null}
                    <Count to={s.n} />
                  </span>
                  <span className="stat__l label" aria-hidden="true">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="strip" aria-label="Photos">
        <ul className="strip__track">
          {strip.map((p, i) => (
            <li key={i} className="strip__ph" style={{ aspectRatio: p.ratio }} aria-hidden={i >= about.photos.length}>
              <Media src={p.image} label={p.label} tone="light" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
