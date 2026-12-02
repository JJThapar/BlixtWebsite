"use client";

import { Fragment, useState } from "react";
import { services } from "../content";
import { Arrow, Shape, Star } from "./Shape";
import { Media } from "./bits";
import { useReveal } from "./useReveal";

const tones = ["teal", "orange", "lavender", "lime"] as const;

function Viewer({ s, si }: { s: (typeof services.items)[number]; si: number }) {
  const [cur, setCur] = useState(0);
  return (
    <div className="xvit">
      <div className="xvit__scene">
        {s.projects.map((p, i) => (
          <a key={p.name} className={`xvit__projet ${i === cur ? "is-on" : ""}`} href="#work" tabIndex={i === cur ? 0 : -1}>
            <Media src={p.image} label="Project image" tone={tones[(si + i) % tones.length]} />
            <span className="xvit__cap">
              <span className="label">{p.place}</span>
              <b>{p.name}</b>
            </span>
            <span className="xvit__go" aria-hidden="true">
              <Arrow dir="up-right" />
            </span>
          </a>
        ))}
      </div>
      <div className="xvit__ronds">
        {s.projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className={`xvit__rond ${i === cur ? "is-on" : ""}`}
            aria-label={`Show ${p.name}`}
            aria-pressed={i === cur}
            onClick={() => setCur(i)}
          >
            <Media src={p.image} label="" tone={tones[(si + i) % tones.length]} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const [open, setOpen] = useState(0);
  const ref = useReveal<HTMLElement>();
  return (
    <section className="sec" id="services" ref={ref} aria-label="Services">
      <div className="wrap">
        <h2 className="h2" data-reveal>
          {services.title} <span className="nw"><span className="fancy">{services.titleAccent}</span><Star /></span>
        </h2>
        <div className="xep" data-reveal>
          {services.items.map((s, i) => {
            const isOpen = open === i;
            return (
              <div className={`xep__item ${isOpen ? "is-open" : ""}`} key={s.title}>
                <button className="xep__tete" type="button" aria-expanded={isOpen} onClick={() => setOpen(i)}>
                  <Shape kind={s.shape} tone={s.tone} className="xep__forme" />
                  <h3 className="xep__t">{s.title}</h3>
                  <span className="xep__plus" aria-hidden="true" />
                </button>
                <div className="xep__corps">
                  <div className="xep__in">
                    <ul className="xep__p" aria-label="Offerings">
                      {s.tags.map((t, k) => (
                        <Fragment key={t}>
                          <li>{t}</li>
                          {k < s.tags.length - 1 ? <li className="xep__sl" aria-hidden="true">/</li> : null}
                        </Fragment>
                      ))}
                    </ul>
                    <a className="lnk" href="#services">
                      {s.link}
                      <Arrow />
                    </a>
                    <div className="xvit-m">
                      <Viewer s={s} si={i} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="xvit-d">
            <Viewer key={open} s={services.items[open]} si={open} />
          </div>
        </div>
      </div>
    </section>
  );
}
