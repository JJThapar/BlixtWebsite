"use client";

import { useEffect, useRef } from "react";
import { work } from "../content";
import { Arrow, Shape, Star } from "./Shape";
import { Media } from "./bits";
import type { ShapeKind } from "../content";

const tones = ["orange", "lime", "teal", "lavender", "dark"] as const;

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let dist = 0;
    let raf = 0;
    const desktop = window.matchMedia("(min-width: 901px)");

    const measure = () => {
      const s = section.current!;
      if (!desktop.matches) {
        s.style.height = "";
        rail.current!.style.transform = "";
        intro.current!.style.opacity = "";
        return;
      }
      dist = Math.max(0, rail.current!.scrollWidth - window.innerWidth);
      s.style.height = `${window.innerHeight + dist}px`;
      update();
    };
    const update = () => {
      raf = 0;
      if (!desktop.matches) return;
      const top = section.current!.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, dist)));
      rail.current!.style.transform = `translate3d(${-p * dist}px,0,0)`;
      intro.current!.style.opacity = String(Math.max(0, 1 - p * 3.2));
      bar.current!.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="sec piste" id="work" ref={section} aria-labelledby="t-work">
      <div className="piste__scene">
        <div className="piste__move" ref={rail}>
          <div className="piste__intro" ref={intro}>
            <h2 className="h2 piste__t" id="t-work">
              {work.title[0]}
              <br />
              {work.title[1]}
              <br />
              <span className="nw">
                <span className="fancy">{work.titleAccent}</span>
                <Star />
              </span>
            </h2>
            <div className="piste__bas">
              <p className="piste__i">{work.intro}</p>
              <a className="lnk" href="#work">
                {work.allLink}
                <Arrow />
              </a>
            </div>
          </div>
          <div className="piste__rail">
          {work.projects.map((p, i) => (
            <article className="qr" key={i}>
              <a className="qr__media" href="#work" tabIndex={-1} aria-hidden="true">
                <Media src={p.image} label="Project cover" tone={tones[i % tones.length]} />
              </a>
              <p className="qr__tags">
                {p.tags.map(([t, kind], k) => (
                  <span className={`tag ${k === 0 ? "tag--strong" : ""}`} key={k}>
                    {kind === "dot" ? <span className="tag__dot" /> : kind ? <Shape kind={kind as ShapeKind} tone={(["lavender", "salmon", "green", "lime"] as const)[i % 4]} /> : null}
                    {t}
                  </span>
                ))}
              </p>
              <h3 className="qr__q">
                <a href="#work">{p.client}</a>
              </h3>
              <p className="qr__r">{p.desc}</p>
              <a className="lnk qr__go" href="#work">
                See the project
                <Arrow />
              </a>
            </article>
          ))}
          <a className="piste__fin" href="#work">
            <span className="piste__fin-t">
              {work.endTitle}
              <br />
              <span className="fancy">{work.endText}</span>
            </span>
            <span className="piste__fin-go" aria-hidden="true">
              <Arrow />
            </span>
          </a>
          </div>
        </div>
        <span className="piste__barre" aria-hidden="true">
          <span ref={bar} />
        </span>
      </div>
    </section>
  );
}
