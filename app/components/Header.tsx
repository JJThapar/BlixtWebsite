"use client";

import { useEffect, useState } from "react";
import { nav, brand, locations } from "../content";
import { Arrow, Chevron, Shape, Star } from "./Shape";
import { Logo, Time } from "./bits";
import type { ShapeKind, Tone } from "../content";

type SubItem = { label: string; desc?: string; shape?: string; tone?: string };

export default function Header() {
  const [pill, setPill] = useState(false);
  const [openSub, setOpenSub] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [menuSub, setMenuSub] = useState<number | null>(null);

  useEffect(() => {
    const on = () => setPill(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", menu);
  }, [menu]);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className={`nav ${pill ? "is-pill" : ""} ${openSub !== null ? "is-sub" : ""}`} onMouseLeave={() => setOpenSub(null)}>
        <div className="nav__bar">
          <a className="nav__logo" href="#" aria-label={`${brand.name}, back to home`}>
            <Logo />
          </a>
          <div className="nav__right">
            <nav className="nav__links" aria-label="Main navigation">
              {nav.links.map((l, i) =>
                l.sub ? (
                  <div className={`nav__item ${openSub === i ? "is-open" : ""}`} key={l.label} onMouseEnter={() => setOpenSub(i)}>
                    <a href={l.href}>
                      {l.label}
                      <span className="nav__mark" aria-hidden="true">
                        <Shape kind="burst" />
                      </span>
                    </a>
                    <button
                      className="nav__sub-btn"
                      type="button"
                      aria-expanded={openSub === i}
                      aria-label={`${l.label} submenu`}
                      onClick={() => setOpenSub(openSub === i ? null : i)}
                    >
                      <Chevron />
                    </button>
                    <div className="sub">
                      <div className="sub__aside">
                        <p className="sub__lead">
                          {l.sub.lead} <span className="nw">{l.sub.leadAccent}<Star /></span>
                        </p>
                        <a className="lnk" href={l.href}>
                          {l.sub.allLabel}
                          <Arrow />
                        </a>
                      </div>
                      <ul className={`sub__list ${l.sub.items.some((x: SubItem) => x.desc) ? "" : "sub__list--short"}`}>
                        {l.sub.items.map((s: SubItem) => (
                          <li key={s.label}>
                            <a href={l.href}>
                              <span className="sub__txt">
                                <span className="sub__t">
                                  {s.shape ? <Shape kind={s.shape as ShapeKind} tone={s.tone as Tone} /> : null}
                                  {s.label}
                                </span>
                                {s.desc ? <span className="sub__s">{s.desc}</span> : null}
                              </span>
                              <Arrow />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <a key={l.label} href={l.href} className="nav__plain">
                    {l.label}
                  </a>
                ),
              )}
            </nav>
            <a className="btn btn--papaye btn--sm nav__cta" href={nav.cta.href}>
              {nav.cta.label}
              <span className="btn__arrow" aria-hidden="true">
                <Arrow />
              </span>
            </a>
            <button className="nav__burger" type="button" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
              <span>{menu ? "Close" : "Menu"}</span>
              <span className="nav__burger-ico" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div className={`nav__veil ${openSub !== null ? "is-on" : ""}`} aria-hidden="true" />

      <div className={`menu ${menu ? "is-open" : ""}`} id="menu" aria-hidden={!menu}>
        <ul className="menu__links">
          {nav.links.map((l, i) => (
            <li key={l.label}>
              <div className="menu__row">
                <a href={l.href} onClick={() => setMenu(false)}>
                  {l.label}
                </a>
                {l.sub ? (
                  <button
                    className={`menu__plus ${menuSub === i ? "is-open" : ""}`}
                    type="button"
                    aria-expanded={menuSub === i}
                    aria-label={`${l.label} submenu`}
                    onClick={() => setMenuSub(menuSub === i ? null : i)}
                  />
                ) : null}
              </div>
              {l.sub ? (
                <ul className="menu__sub" hidden={menuSub !== i}>
                  {l.sub.items.map((s: SubItem) => (
                    <li key={s.label}>
                      <a href={l.href} onClick={() => setMenu(false)}>
                        {s.shape ? <Shape kind={s.shape as ShapeKind} tone={s.tone as Tone} /> : null}
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <div className="menu__call">
            <p className="menu__contact">
              <span className="label menu__k">Phone</span>
              <a href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
            </p>
            <a className="btn btn--papaye btn--sm" href={nav.cta.href} onClick={() => setMenu(false)}>
              {nav.cta.label}
              <span className="btn__arrow" aria-hidden="true">
                <Arrow />
              </span>
            </a>
          </div>
          <div className="menu__clocks">
            {locations.map((c) => (
              <span className="menu__clock" key={c.code}>
                <span className="label menu__k">{c.code}</span>
                <Time tz={c.tz} className="label" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
