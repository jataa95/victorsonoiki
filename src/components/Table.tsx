"use client";

import { useRef, useState, ViewTransition, type CSSProperties, type PointerEvent, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { papers, plateOf } from "@/content/site";
import { Reveal, Words } from "./Motion";

const spots = [
  { x: 4, y: 6, r: -6 },
  { x: 25, y: 0, r: 3.5 },
  { x: 47, y: 9, r: -2.5 },
  { x: 70, y: 2, r: 5 },
  { x: 14, y: 50, r: 4 },
  { x: 58, y: 52, r: -4.5 },
];

/**
 * iv. Works on Paper — the sheets lie loose on the studio table. Pick one up and move it;
 * click to read it. "Tidy" squares them into a row.
 */
export function Table() {
  const [tidy, setTidy] = useState(false);
  const [order, setOrder] = useState(papers.map((_, i) => i));
  const offsets = useRef(papers.map(() => ({ x: 0, y: 0 })));
  const els = useRef<(HTMLElement | null)[]>([]);
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);
  const moved = useRef(false);

  const down = (i: number) => (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || tidy || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const o = offsets.current[i];
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, moved: false };
    moved.current = false;
    setOrder((prev) => [...prev.filter((k) => k !== i), i]);
    els.current[i]?.classList.add("is-lifted");
  };
  const move = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    offsets.current[d.i] = { x: d.ox + dx, y: d.oy + dy };
    els.current[d.i]?.style.setProperty("--dx", `${d.ox + dx}px`);
    els.current[d.i]?.style.setProperty("--dy", `${d.oy + dy}px`);
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    moved.current = d.moved;
    els.current[d.i]?.classList.remove("is-lifted");
    drag.current = null;
  };
  const click = (e: MouseEvent) => {
    if (moved.current) {
      e.preventDefault();
      moved.current = false;
    }
  };
  const toggleTidy = () => {
    offsets.current = papers.map(() => ({ x: 0, y: 0 }));
    els.current.forEach((el) => {
      el?.style.setProperty("--dx", "0px");
      el?.style.setProperty("--dy", "0px");
    });
    setTidy((t) => !t);
  };

  return (
    <section id="paper" className="table-sec" data-head="iv — Works on Paper" aria-labelledby="paper-title">
      <header className="sec-head grid">
        <Reveal as="p" className="label">
          <span className="label-n">iv.</span> Works on Paper
        </Reveal>
        <h2 id="paper-title" className="sec-title">
          <Words text="Loose *sheets*" step={90} />
        </h2>
        <Reveal as="p" className="sec-intro" delay={200}>
          Six small heads in pen and oil on paper, 31 × 38 cm — each exploring form, emotion and expression through its own visual narrative. All six are available.
        </Reveal>
        <Reveal className="table-tools" delay={260}>
          <span className="dot" /> Available for acquisition
          <button type="button" onClick={toggleTidy} className="pill">
            {tidy ? "Scatter the sheets" : "Tidy the table"}
          </button>
        </Reveal>
      </header>

      <div className={`table ${tidy ? "is-tidy" : ""}`} data-cursor={tidy ? "View" : "Drag"}>
        {papers.map((p, i) => {
          const v = p.views[0];
          const s = spots[i];
          return (
            <article
              key={p.slug}
              ref={(el) => { els.current[i] = el; }}
              className="sheet"
              style={{ "--x": `${s.x}%`, "--y": `${s.y}%`, "--r": `${s.r}deg`, "--i": i, zIndex: order.indexOf(i) + 1 } as CSSProperties}
              onPointerDown={down(i)}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
            >
              <Link href={`/works/${p.slug}`} transitionTypes={["nav-forward"]} onClick={click} draggable={false} aria-label={`${p.title}, ${p.year} — read the plate`}>
                <span className="tape" aria-hidden="true" />
                <ViewTransition name={`work-${p.slug}`} share="morph" default="none">
                  <Image src={v.src} alt={`${p.title}, ${p.year}, ${p.medium}`} width={v.w} height={v.h} sizes="(min-width: 900px) 18vw, 62vw" draggable={false} />
                </ViewTransition>
                <span className="sheet-cap">
                  <em>{p.title}</em>
                  <span>
                    Pl. {plateOf(p.slug)} · {p.year}
                  </span>
                </span>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
