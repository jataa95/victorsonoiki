"use client";

import { useEffect, useRef, useState, type ReactNode, type ElementType, type CSSProperties } from "react";

export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Fades/lifts children in once visible. `kind` switches to a clip wipe or a line mask. */
export function Reveal({
  as,
  kind = "reveal",
  children,
  className = "",
  delay = 0,
  style,
}: {
  as?: ElementType;
  kind?: "reveal" | "wipe" | "mask";
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  const Tag: ElementType = as ?? (kind === "mask" ? "span" : "div");
  return (
    <Tag ref={ref} className={`${kind} ${inView ? "is-in" : ""} ${className}`} style={{ ...style, "--d": `${delay}ms` } as CSSProperties}>
      {kind === "mask" ? <span>{children}</span> : children}
    </Tag>
  );
}
