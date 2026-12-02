"use client";

import { useEffect, useRef, useState } from "react";
import { offices, locations, news, faq, cta, footer, services, brand } from "../content";
import { Arrow, Shape, Star } from "./Shape";
import { Logo, Media, Time, useClock } from "./bits";
import { useReveal } from "./useReveal";

const tones = ["teal", "lavender", "orange", "lime", "dark"] as const;

/* ───────────── Offices ───────────── */
function Office({ o, i }: { o: (typeof locations)[number]; i: number }) {
  const { time, open } = useClock(o.tz);
  return (
    <li className="tv2__b">
      <a className="tv2__lien" href="#offices">
        <Media src={o.image} label="Location photo" tone={tones[i % tones.length]} className="tv2__ph" />
        <span className="tv2__nom">
          {o.name}
          <Arrow />
        </span>
        <span className="tv2__adr">
          {o.address.map((a) => (
            <span key={a}>{a}</span>
          ))}
        </span>
        <span className="tv2__h">{time}</span>
        <span className={`tv2__etat label ${open ? "is-open" : ""}`}>{open ? "Open" : "Closed"}</span>
      </a>
    </li>
  );
}

export function Offices() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="sec sheet terr" id="offices" ref={ref} aria-labelledby="t-offices">
      <div className="wrap">
        <h2 className="h2" id="t-offices" data-reveal>
          {offices.titleBefore} <span className="fancy">{offices.titleAccent}</span>{" "}
          <span className="nw">
            {offices.titleAfter}
            <Star />
          </span>
        </h2>
        <p className="head__i" data-reveal>
          {offices.intro}
        </p>
        <p className="tv2__k label" data-reveal>
          <Shape kind="burst" />
          {offices.label}
        </p>
        <ul className="tv2__liste" data-reveal>
          {locations.map((o, i) => (
            <Office o={o} i={i} key={o.code} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── News carousel ───────────── */
export function News() {
  const ref = useReveal<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const on = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    on();
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const step = (d: number) => {
    const el = track.current!;
    const card = el.querySelector<HTMLElement>(".actu");
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 300) + 28), behavior: "smooth" });
  };

  return (
    <section className="sec papier sheet" id="news" ref={ref} aria-labelledby="t-news">
      <div className="wrap">
        <div className="head head--side">
          <h2 className="h2" id="t-news" data-reveal>
            {news.title} <span className="nw"><span className="fancy">{news.titleAccent}</span><Star /></span>
          </h2>
          <div className="jca__ctl" data-reveal>
            <a className="lnk" href="#news">
              {news.allLink}
              <Arrow />
            </a>
            <div className="jca__fl">
              <button type="button" className="rbtn rbtn--line" aria-label="Previous articles" disabled={edge.start} onClick={() => step(-1)}>
                <Arrow dir="left" />
              </button>
              <button type="button" className="rbtn rbtn--line" aria-label="Next articles" disabled={edge.end} onClick={() => step(1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="jca" ref={track}>
        {news.posts.map((p, i) => (
          <article className="actu" key={i}>
            <a href="#news" className="actu__lien">
              <Media src={p.image} label="Article image" tone={(["lavender", "lime", "teal", "orange"] as const)[i % 4]} className="actu__media">
                <span className="actu__go" aria-hidden="true">
                  <Arrow />
                </span>
              </Media>
              <span className="actu__meta">
                {p.mins} min read <span aria-hidden="true">·</span> {p.date}
              </span>
              <h3 className="actu__t">{p.title}</h3>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────── FAQ ───────────── */
export function Faq() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="sec papier faq-sec" id="faq" ref={ref} aria-labelledby="t-faq">
      <div className="wrap faq-grid">
        <div className="faq__side" data-reveal>
          <h2 className="h2" id="t-faq">
            {faq.title} <span className="nw">{faq.titleAccent}<span className="fancy faq__q">?</span></span>
          </h2>
          <p className="head__i">{faq.intro}</p>
          <a className="lnk" href="#contact">
            {faq.link}
            <Arrow />
          </a>
        </div>
        <div className="faq__list" data-reveal>
          {faq.items.map((x, i) => (
            <div className={`qa ${open === i ? "is-open" : ""}`} key={x.q}>
              <button type="button" className="qa__q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{x.q}</span>
                <span className="qa__ico" aria-hidden="true" />
              </button>
              <div className="qa__a">
                <div>
                  <p>{x.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── CTA ───────────── */
export function Cta() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="cta" id="contact" ref={ref} aria-labelledby="t-cta">
      <div className="wrap cta__in">
        <h2 className="cta__t" id="t-cta" data-reveal>
          {cta.line1}
          <br />
          <span className="fancy">{cta.accent}</span>,
          <br />
          <span className="nw">
            {cta.line3}
            <Star />
          </span>
        </h2>
        <div className="cta__side" data-reveal style={{ ["--d" as string]: ".1s" }}>
          <p className="lead">{cta.side}</p>
          <a className="btn btn--papaye" href="#contact">
            {cta.button}
            <span className="btn__arrow" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Footer ───────────── */
function FallingLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const letters = brand.wordmark.split("");
  // Deterministic "random" landing angles so server and client match
  const rot = [-14, 9, -32, 18, -6, 24, -20, 12, -9, 30, -16, 7];
  return (
    <div className="pied__logo" ref={ref} aria-hidden="true">
      {letters.map((l, i) => (
        <span key={i} className="pied__l" style={{ ["--i" as string]: i, ["--r" as string]: `${rot[i % rot.length]}deg` }}>
          {l}
        </span>
      ))}
      <Shape kind="burst" className="pied__burst" />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="pied">
      <div className="wrap">
        <div className="pied__sep" aria-hidden="true">
          <span className="pied__fil" />
          {services.items.map((s) => (
            <Shape key={s.title} kind={s.shape} tone={s.tone} className="pied__metier" />
          ))}
          <span className="pied__fil" />
        </div>

        <p className="groupe__intro">
          <span className="label">{footer.groupLabel}</span>
          <Logo className="logo--sm" badge="Group" />
        </p>
        <ul className="groupe">
          {footer.group.map((g, i) => (
            <li key={i}>
              <a href="#" className="groupe__card">
                <span className="groupe__tete">
                  <Logo text={g.name} badge={g.badge || undefined} className="logo--md" />
                  <span className="label groupe__kind">{g.kind}</span>
                </span>
                <span className="groupe__txt">{g.text}</span>
                <span className="lnk">
                  {g.link}
                  <Arrow />
                </span>
              </a>
              {i < footer.group.length - 1 ? <span className="groupe__plus" aria-hidden="true">+</span> : null}
            </li>
          ))}
        </ul>

        <div className="pied__cols">
          <div className="pied__col">
            <p className="label pied__k">{footer.cols.services}</p>
            {services.items.map((s) => (
              <a key={s.title} href="#services">
                <Shape kind={s.shape} tone={s.tone} />
                {s.title}
              </a>
            ))}
          </div>
          <div className="pied__col">
            <p className="label pied__k">{footer.cols.company.title}</p>
            {footer.cols.company.links.map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </div>
          <div className="pied__col">
            <p className="label pied__k">{footer.cols.places}</p>
            {locations.map((o) => (
              <a key={o.code} href="#offices">
                {o.name} <Time tz={o.tz} className="pied__t" />
              </a>
            ))}
          </div>
          <div className="pied__col">
            <p className="label pied__k">{footer.cols.contact.title}</p>
            <a href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
            {footer.cols.contact.links.map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </div>
        </div>

        <FallingLogo />

        <div className="pied__bas">
          <p>
            © {brand.year} {brand.name}.
          </p>
          <a href="#">{footer.language}</a>
          <ul className="pied__legal">
            {footer.legal.map((l) => (
              <li key={l}>
                <a href="#">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
