"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#salon", label: "The Salon" },
  { href: "#paper", label: "On paper" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
  { href: "#index", label: "Index" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
        <a href="#top" className="mark" aria-label="Victor Sonoiki — home" onClick={() => setOpen(false)}>
          V<i>.</i>S<i>.</i>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l, i) => (
            <a key={l.href} href={l.href}>
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a href="#enquire" className="btn">
            Enquire
          </a>
          <button className={`burger ${open ? "is-open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <ol>
          {[...links, { href: "#enquire", label: "Enquire" }].map((l, i) => (
            <li key={l.href}>
              <a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                <sup>{String(i + 1).padStart(2, "0")}</sup>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="kicker plain">Pen &amp; oil on canvas, paper and leather</p>
      </div>
    </>
  );
}
