"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { works } from "@/content/site";
import { useRoom } from "./Room";
import { Reveal } from "./Reveal";

const ZOOM = 3;

/** Diamonds and Mud under a loupe: move across the canvas to read the pen work. */
export function CloseReading() {
  const w = works.find((x) => x.slug === "diamonds-and-mud")!;
  const main = w.views[0];
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const { open } = useRoom();

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = box.current!;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const lens = el.querySelector<HTMLElement>(".loupe-lens")!;
    el.style.setProperty("--lx", `${x}px`);
    el.style.setProperty("--ly", `${y}px`);
    lens.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    lens.style.backgroundPosition = `${-(x * ZOOM - 110)}px ${-(y * ZOOM - 110)}px`;
  };

  return (
    <section className="section" id="close-reading">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="kicker">Close reading</span>
            </Reveal>
            <h2 className="h2" style={{ marginTop: 20 }}>
              <Reveal kind="mask">Diamonds</Reveal>
              <Reveal kind="mask" delay={120}>
                <em>and Mud</em>
              </Reveal>
            </h2>
          </div>
          <Reveal className="lede" delay={200}>
            {w.medium} · {w.size} · {w.year}. Hold the glass to the canvas and the hatching comes forward.
          </Reveal>
        </div>
        <div className="close">
          <Reveal kind="wipe">
            <div
              ref={box}
              className={`loupe ${on ? "is-on" : ""}`}
              onPointerEnter={(e) => e.pointerType !== "touch" && setOn(true)}
              onPointerLeave={() => setOn(false)}
              onPointerMove={move}
              onClick={() => open(w.slug)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${w.title} in the viewing room`}
              onKeyDown={(e) => e.key === "Enter" && open(w.slug)}
            >
              <Image src={main.src} alt={`${w.title}, ${w.year}`} width={main.w} height={main.h} sizes="(min-width: 900px) 55vw, 92vw" />
              <span className="loupe-lens" style={{ backgroundImage: `url(${main.src})` } as CSSProperties} aria-hidden="true" />
              <span className="loupe-hint">Move to magnify · click to open</span>
            </div>
          </Reveal>
          <div className="close-text">
            <Reveal as="blockquote">
              “Perhaps what makes something truly beautiful is not the absence of imperfection, but the <em>harmony</em> that emerges when perfection and imperfection are allowed to exist together.”
            </Reveal>
            <Reveal as="p" delay={100}>
              {w.text![0]}
            </Reveal>
            <Reveal className="close-details" delay={200}>
              {w.views.slice(2).map((v) => (
                <Image key={v.src} src={v.src} alt={`${w.title} — ${v.label}`} width={v.w} height={v.h} sizes="(min-width: 900px) 20vw, 45vw" />
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
