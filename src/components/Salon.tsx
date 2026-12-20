"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { works } from "@/content/site";
import { useRoom } from "./Room";
import { Reveal } from "./Reveal";

/** Major works hung in a row. On wide screens the section pins and scrolls sideways. */
export function Salon() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState<number | undefined>();
  const [p, setP] = useState(0);
  const { open } = useRoom();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) {
      if (track.current) track.current.style.transform = "";
      return;
    }
    const sec = section.current!;
    const tr = track.current!;
    let dist = 0;
    let raf = 0;
    const measure = () => {
      dist = Math.max(0, tr.scrollWidth - window.innerWidth);
      setHeight(window.innerHeight + dist);
    };
    const tick = () => {
      raf = 0;
      const top = sec.getBoundingClientRect().top;
      const prog = dist ? Math.min(1, Math.max(0, -top / dist)) : 0;
      tr.style.transform = `translate3d(${-prog * dist}px,0,0)`;
      setP(prog);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    measure();
    tick();
    const ro = new ResizeObserver(() => {
      measure();
      tick();
    });
    ro.observe(tr);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, [pinned]);

  const current = Math.min(works.length, Math.floor(p * works.length) + 1);

  return (
    <section ref={section} id="salon" className={`salon ${pinned ? "is-pinned" : ""}`} style={{ height: pinned ? height : undefined }}>
      <div className="salon-sticky">
        <div className="salon-head">
          <div>
            <Reveal>
              <span className="kicker">The Salon — major works</span>
            </Reveal>
            <h2 className="h2" style={{ marginTop: 20 }}>
              <Reveal kind="mask">Rooms of</Reveal>
              <Reveal kind="mask" delay={120}>
                <em>quiet splendour</em>
              </Reveal>
            </h2>
          </div>
          <Reveal className="lede" delay={200} style={{ maxWidth: 380 } as CSSProperties}>
            Large canvases from the Regal Sanctuary series and beyond. Open any work to step into its viewing room.
          </Reveal>
        </div>
        <div ref={track} className="salon-track">
          {works.map((w, i) => {
            const v = w.views[0];
            return (
              <button key={w.slug} className="room" onClick={() => open(w.slug)} aria-label={`View ${w.title}, ${w.year}`}>
                <div className="room-frame" style={{ aspectRatio: `${v.w} / ${v.h}` }}>
                  <Image src={v.src} alt={`${w.title}, ${w.year}`} width={v.w} height={v.h} sizes="(min-width: 900px) 40vw, 92vw" />
                </div>
                <div className="room-label">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{w.title}</h3>
                  <p>
                    {w.medium}
                    {w.size ? ` · ${w.size}` : ""} · {w.year}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="salon-progress" aria-hidden="true">
          <span>{String(current).padStart(2, "0")}</span>
          <span className="bar" style={{ "--p": p } as CSSProperties}>
            <i />
          </span>
          <span>{String(works.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
