"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

const ZOOM = 2.6;
const R = 120;

/** A reading glass over a painting: hover to bring the hatching forward. */
export function Loupe({ src, children, label }: { src: string; children: ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = box.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const l = lens.current!;
    l.style.transform = `translate3d(${x - R}px, ${y - R}px, 0)`;
    l.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    l.style.backgroundPosition = `${-(x * ZOOM - R)}px ${-(y * ZOOM - R)}px`;
  };

  return (
    <div
      ref={box}
      className={`loupe ${on ? "is-on" : ""}`}
      onPointerEnter={(e) => e.pointerType !== "touch" && setOn(true)}
      onPointerLeave={() => setOn(false)}
      onPointerMove={move}
      aria-label={label}
    >
      {children}
      <span ref={lens} className="loupe-lens" style={{ backgroundImage: `url(${src})` }} aria-hidden="true" />
      <span className="loupe-hint" aria-hidden="true">
        Hover to read the surface
      </span>
    </div>
  );
}
