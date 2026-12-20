"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { allWorks } from "@/content/site";
import { useRoom } from "./Room";
import { Reveal } from "./Reveal";

/** The catalogue: every work in a list, with the image floating at the cursor. */
export function IndexList() {
  const { open } = useRoom();
  const prev = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = prev.current;
    if (!el) return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      el.style.setProperty("--x", `${cx}px`);
      el.style.setProperty("--y", `${cy}px`);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="section" id="index">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="kicker">Index</span>
            </Reveal>
            <h2 className="h2" style={{ marginTop: 20 }}>
              <Reveal kind="mask">The</Reveal>
              <Reveal kind="mask" delay={120}>
                <em>catalogue</em>
              </Reveal>
            </h2>
          </div>
          <Reveal className="lede" delay={200}>
            Every work on this site, in one list. Select a title to open it.
          </Reveal>
        </div>
        <ul className="index-list" onPointerLeave={() => setHover(null)}>
          {allWorks.map((w, i) => (
            <li key={w.slug}>
              <button className="index-row" onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} onClick={() => open(w.slug)}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <span className="t">{w.title}</span>
                <span className="m">{w.medium}</span>
                <span className="s">{w.size ?? "—"}</span>
                <span className="y">{w.year}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div ref={prev} className={`preview ${hover !== null ? "is-on" : ""}`} aria-hidden="true">
        {allWorks.map((w, i) => (
          <Image
            key={w.slug}
            src={w.views[0].src}
            alt=""
            width={w.views[0].w}
            height={w.views[0].h}
            sizes="260px"
            style={{ display: hover === i ? "block" : "none" }}
          />
        ))}
      </div>
    </section>
  );
}
