"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";

const text =
  "Every face begins as a line. Thousands of hatched pen strokes build the skin — then oil arrives with *cloth,* *light* and *air.* The work lives between drawing and painting, between the raw and the refined.";

const words = text.split(" ").map((w) => ({ w: w.replace(/\*/g, ""), it: w.includes("*") }));

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: CSS shows every word at full strength.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="statement wrap" aria-label="On the work">
      <Reveal kind="wipe" as="figure" className="statement-fig">
        <Image src="/works/dawn-detail.webp" alt="Detail of A Glance at Dawn: hatched pen lines across her shoulder" width={2000} height={1336} sizes="(min-width: 1100px) 26vw, 0px" />
        <figcaption>Detail — A Glance at Dawn</figcaption>
      </Reveal>
      <span className="kicker" style={{ marginBottom: 40 }}>
        On the work
      </span>
      <p ref={ref} aria-label={text.replace(/\*/g, "")}>
        {words.map((x, i) => (
          <span key={i} aria-hidden="true" className={`w ${x.it ? "it" : ""} ${i < lit ? "on" : ""}`}>
            {x.w}{" "}
          </span>
        ))}
      </p>
      <div className="statement-meta">
        <div>
          <b>Pen</b>
          <span>The drawing: skin, weight, gaze</span>
        </div>
        <div>
          <b>Oil</b>
          <span>The painting: ground, cloth, light</span>
        </div>
        <div>
          <b>12+</b>
          <span>Years sharing the work publicly</span>
        </div>
      </div>
    </section>
  );
}
