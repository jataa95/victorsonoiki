"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const inout = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The cover. A single pen stroke opens into an arched niche holding A Glance at Dawn;
 * scrolling widens the niche until the painting fills the page. The name is set twice —
 * in ink on the paper, in cream inside the painting — so it reads as one knocked-out line.
 */
export function Cover() {
  const section = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = section.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    let visible = true;
    let last = "";
    let finished = false;
    let started = false;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!started) {
        started = true;
        setReady(true);
      }
      if (!visible) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const t = reduce ? 9999 : now - t0;
      const ih = inout(Math.min(1, t / 900));
      const iw = ease((t - 650) / 900);

      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const s = inout(Math.min(1, p / 0.82));

      const w0 = vw >= 800 ? Math.max(230, vw * 0.19) : vw * 0.54;
      const h0 = vh * (vw >= 800 ? 0.6 : 0.5);
      const w = Math.max(2, lerp(w0 * iw, vw, s));
      const h = lerp(h0 * ih, vh, s);
      const cy = lerp(vh * (vw >= 800 ? 0.57 : 0.6), vh / 2, s);
      const top = Math.max(0, cy - h / 2);
      const bottom = Math.max(0, vh - (cy + h / 2));
      const side = Math.max(0, (vw - w) / 2);
      const rad = (w / 2) * (1 - s);
      const clip = `inset(${top.toFixed(1)}px ${side.toFixed(1)}px ${bottom.toFixed(1)}px ${side.toFixed(1)}px round ${rad.toFixed(1)}px ${rad.toFixed(1)}px 0 0)`;
      if (clip !== last && win.current) {
        win.current.style.clipPath = clip;
        last = clip;
      }
      if (img.current) {
        // Keep her face high in the arch while it is a niche; let it settle as the page opens.
        const k = 1.28 - 0.28 * s;
        const sc = Math.max(vw / 1500, vh / 2000);
        const H = 2000 * sc;
        const top0 = -(H - vh) * 0.03;
        const face = vh / 2 + (top0 + 0.13 * H - vh / 2) * k;
        const imgTop = vh / 2 + (top0 - vh / 2) * k;
        const nicheTop = cy - h0 / 2;
        const shift = Math.max(0, Math.min(nicheTop + h0 * 0.4 - face, nicheTop - imgTop)) * (1 - s);
        img.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${k.toFixed(4)})`;
      }
      el.style.setProperty("--s", s.toFixed(4));
      el.style.setProperty("--p", p.toFixed(4));
      if (iw >= 1 && !finished) {
        finished = true;
        setDone(true);
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const name = (
    <h1 className="cover-name">
      <span className="cn">
        <span>Victor</span>
      </span>{" "}
      <span className="cn">
        <span>Sonoiki</span>
      </span>
    </h1>
  );

  return (
    <section ref={section} className={`cover ${ready ? "is-ready" : ""} ${done ? "is-done" : ""}`} data-head="Cover" aria-label="Victor Sonoiki — Pen & Oil">
      <div className="cover-stick">
        <div className="cover-meta">
          <span>Monograph · Vol. I</span>
          <span>Portraits in pen &amp; oil</span>
          <span>Plates I — XIV</span>
          <span>2022 — 2026</span>
        </div>
        <div className="cover-ink">{name}</div>
        <div ref={win} className="cover-win" style={{ clipPath: "inset(50% 50% 50% 50%)" }}>
          <div ref={img} className="cover-img">
            <Image src="/works/dawn.webp" alt="A Glance at Dawn, 2026 — a woman in a cobalt gown turns at the water's edge at first light" fill priority sizes="100vw" />
          </div>
          <div className="cover-cream" aria-hidden="true">
            {name}
          </div>
        </div>
        <p className="cover-hint" aria-hidden="true">
          <span>Scroll to open the book</span>
        </p>
        <p className="cover-cap">
          <span>Plate I</span>
          <em>A Glance at Dawn</em>
          <span>Pen and oil on canvas · 128 × 170 cm · 2026</span>
        </p>
      </div>
    </section>
  );
}
