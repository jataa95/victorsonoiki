"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { allWorks, works, plateOf } from "@/content/site";
import { Reveal, Words } from "./Motion";

const filters = [
  { key: "all", label: "All" },
  { key: "canvas", label: "Canvas & leather" },
  { key: "paper", label: "Paper" },
] as const;

/** v. Index — the catalogue list. A print of each work follows the pointer. */
export function IndexTable() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [hover, setHover] = useState<string | null>(null);
  const prev = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      const rot = Math.max(-8, Math.min(8, (x - cx) * 0.06));
      if (prev.current) prev.current.style.transform = `translate3d(${cx + 28}px, ${cy - 120}px, 0) rotate(${rot}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const canvasSlugs = new Set(works.map((w) => w.slug));
  const list = allWorks.filter((w) => filter === "all" || (filter === "canvas") === canvasSlugs.has(w.slug));

  return (
    <section id="index" className="idx" data-head="v — Index" aria-labelledby="idx-title">
      <header className="sec-head grid">
        <Reveal as="p" className="label">
          <span className="label-n">v.</span> Index
        </Reveal>
        <h2 id="idx-title" className="sec-title">
          <Words text="List of *plates*" step={90} />
        </h2>
        <Reveal className="idx-filters" delay={200}>
          {filters.map((f) => (
            <button key={f.key} type="button" className={`pill ${filter === f.key ? "is-on" : ""}`} onClick={() => setFilter(f.key)} aria-pressed={filter === f.key}>
              {f.label}
            </button>
          ))}
        </Reveal>
      </header>

      <div className="idx-wrap" onPointerLeave={() => setHover(null)}>
        <div className="idx-row idx-th" aria-hidden="true">
          <span>Pl.</span>
          <span>Title</span>
          <span>Medium</span>
          <span>Size</span>
          <span>Year</span>
        </div>
        <ul>
          {list.map((w) => (
            <li key={w.slug}>
              <Link href={`/works/${w.slug}`} transitionTypes={["nav-forward"]} className="idx-row" onPointerEnter={() => setHover(w.slug)} onFocus={() => setHover(w.slug)}>
                <span className="idx-n">{plateOf(w.slug)}</span>
                <span className="idx-t">{w.title}</span>
                <span className="idx-m">{w.medium}</span>
                <span className="idx-s">{w.size ?? "—"}</span>
                <span className="idx-y">{w.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div ref={prev} className={`idx-prev ${hover ? "is-on" : ""}`} aria-hidden="true">
        {allWorks.map((w) => (
          <Image key={w.slug} src={w.views[0].src} alt="" width={w.views[0].w} height={w.views[0].h} sizes="220px" className={hover === w.slug ? "is-on" : ""} />
        ))}
      </div>
    </section>
  );
}
