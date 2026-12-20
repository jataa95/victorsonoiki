"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { works } from "@/content/site";
import { useRoom } from "./Room";

export function Hero() {
  const arch = useRef<HTMLButtonElement>(null);
  const { open } = useRoom();
  const w = works[0];

  useEffect(() => {
    const el = arch.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -22;
      const y = (e.clientY / window.innerHeight - 0.5) * -22;
      el.style.setProperty("--px", `${x}px`);
      el.style.setProperty("--py", `${y}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="hero" id="top">
      <span className="hero-side">Selected works · 2022 — 2026</span>
      <h1 className="hero-name display">
        <span className="mask is-in" style={{ "--d": "200ms" } as React.CSSProperties}>
          <span className="row">Victor</span>
        </span>
        <span className="mask is-in" style={{ "--d": "380ms" } as React.CSSProperties}>
          <span className="row">
            Sonoiki<b>.</b>
          </span>
        </span>
      </h1>
      <button ref={arch} className="hero-arch" onClick={() => open(w.slug)} aria-label={`View ${w.title}`}>
        <Image src={w.views[0].src} alt={`${w.title}, ${w.year}, ${w.medium}`} fill priority sizes="(min-width: 900px) 30vw, 80vw" />
      </button>
      <div className="hero-foot">
        <p className="hero-tag">
          Portraits drawn in pen, <em>breathed into</em> with oil — figures of dignity, stillness and quiet splendour.
        </p>
        <div className="plaque">
          <span className="num">N° 01 — Now showing</span>
          <strong>{w.title}</strong>
          <span>
            {w.medium} · {w.size} · {w.year}
          </span>
        </div>
        <a href="#salon" className="scroll-cue">
          <span /> Enter the salon
        </a>
      </div>
    </section>
  );
}
