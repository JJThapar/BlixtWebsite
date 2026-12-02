"use client";

import { Fragment, useEffect, useRef } from "react";
import { hero, locations } from "../content";
import { Star } from "./Shape";
import { Media, Time } from "./bits";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Flatten manifesto phrases into words, keeping the accent flag
const words = hero.manifesto.flatMap((p) => p.t.split(" ").map((w) => ({ w, accent: !!p.accent })));

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const platesEl = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const clocks = useRef<HTMLDivElement>(null);
  const manif = useRef<HTMLDivElement>(null);
  const wordEls = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start = { x: 0, y: 0, w: 0, h: 0 };
    let raf = 0;

    const measure = () => {
      const s = scene.current!.getBoundingClientRect();
      const slots = [...scene.current!.querySelectorAll<HTMLElement>("[data-slot]")];
      const el = slots.find((x) => x.offsetWidth > 0) ?? slots[0];
      const r = el.getBoundingClientRect();
      start = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      const pl = platesEl.current!.style;
      pl.transform = `translate(${start.x}px, ${start.y}px) rotate(-4deg)`;
      pl.width = `${start.w}px`;
      pl.height = `${start.h}px`;
      update();
    };

    const update = () => {
      raf = 0;
      const sec = section.current!;
      const vh = window.innerHeight;
      const vw = scene.current!.clientWidth;
      const y = -sec.getBoundingClientRect().top;
      const mobile = vw < 760;

      // Phase 1: card grows to fill the screen
      const p1 = reduce ? 0 : easeIO(clamp(y / (vh * (mobile ? 0.6 : 0.7))));
      // Phase 2: circular reveal of the manifesto
      const p2 = reduce ? 1 : ease(clamp((y - vh * 0.85) / (vh * 0.45)));
      // Phase 3: words light up one by one
      const p3 = reduce ? 1 : clamp((y - vh * 1.0) / (vh * 0.7));

      const c = card.current!;
      const x = start.x * (1 - p1);
      const yy = start.y * (1 - p1);
      const w = start.w + (vw - start.w) * p1;
      const h = start.h + (vh - start.h) * p1;
      c.style.transform = `translate(${x}px, ${yy}px) rotate(${(1 - p1) * -4}deg)`;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      c.style.borderRadius = `${24 + p1 * 12}px`;
      scene.current!.style.setProperty("--p1", String(p1));

      title.current!.style.opacity = String(clamp(1 - (p1 - 0.45) * 2.6));
      title.current!.style.transform = `scale(${1 + p1 * 0.08})`;
      platesEl.current!.style.opacity = String(clamp(1 - p1 * 2.5));
      clocks.current!.style.opacity = String(clamp(1 - p1 * 3));

      manif.current!.style.clipPath = `circle(${p2 * 75}% at 50% 55%)`;
      manif.current!.style.visibility = p2 > 0 ? "visible" : "hidden";
      const n = words.length;
      wordEls.current.forEach((el, i) => {
        if (el) el.style.opacity = String(0.18 + 0.82 * clamp(p3 * (n + 3) - i));
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    // Fonts change the slot position once they load
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  const plates = ["lavande", "vert", "saumon", "citron", "papaye"];

  return (
    <section className="hh" ref={section} aria-labelledby="hh-t">
      <div className="hh__scene" ref={scene}>
        <div className="hh__title" ref={title}>
          <h1 id="hh-t" className="hh__h1">
            <span className="hh__lead">{hero.lead}</span>
            <span className="hh__l1">
              <span>{hero.line1Left}</span>
              <span className="hh__hole" aria-hidden="true">
                <span className="hh__slot" data-slot />
              </span>
              <span>{hero.line1Right}</span>
            </span>
            <span className="hh__l2">
              {hero.line2}
              <Star />
            </span>
          </h1>
          {/* Where the card starts on phones (on desktop: the gap in line 1) */}
          <span className="hh__slot hh__slot--m" data-slot aria-hidden="true" />
        </div>

        <div className="hh__plates" ref={platesEl} aria-hidden="true">
          {plates.map((p, i) => (
            <span key={p} className={`hh__plate hh__plate--${p}`} style={{ ["--k" as string]: plates.length - i }} />
          ))}
        </div>

        <div className="hh__card" ref={card}>
          {hero.video ? (
            <video className="hh__video" src={hero.video} muted loop autoPlay playsInline />
          ) : (
            <Media tone="orange" label="Showreel video" className="hh__media" />
          )}
        </div>

        <div className="hh__clocks clocks" ref={clocks}>
          {locations.map((c) => (
            <a className="clock" href="#offices" key={c.code}>
              <span className="clock__city">{c.name}</span>
              <Time tz={c.tz} className="clock__time" />
            </a>
          ))}
        </div>

        <div className="hh__manif" ref={manif}>
          <p>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span ref={(el) => void (wordEls.current[i] = el)} className={w.accent ? "fancy" : undefined}>
                  {w.w}
                </span>{" "}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
