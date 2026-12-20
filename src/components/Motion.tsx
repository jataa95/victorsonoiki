"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode, type ElementType, type CSSProperties } from "react";

export function useInView<T extends Element>(threshold = 0.15, margin = "0px 0px -8% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, margin]);
  return [ref, inView] as const;
}

type Base = { as?: ElementType; className?: string; delay?: number; style?: CSSProperties; children: ReactNode };

/** Rises and settles once in view. */
export function Reveal({ as, className = "", delay = 0, style, children }: Base) {
  const [ref, inView] = useInView<HTMLElement>();
  const Tag: ElementType = as ?? "div";
  return (
    <Tag ref={ref} className={`rv ${inView ? "is-in" : ""} ${className}`} style={{ ...style, "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

function parseWords(text: string) {
  let italic = false;
  return text.split(" ").map((raw) => {
    if (raw.startsWith("*")) italic = true;
    const it = italic;
    if (raw.replace(/[.,;:—]+$/, "").endsWith("*")) italic = false;
    return { w: raw.replace(/\*/g, ""), it };
  });
}

/**
 * Sets a line of type word by word, each word rising out of its own mask.
 * Wrap a phrase in *asterisks* to set it in italic.
 */
export function Words({ text, as, className = "", delay = 0, step = 38 }: { text: string; as?: ElementType; className?: string; delay?: number; step?: number }) {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  const Tag: ElementType = as ?? "span";
  const words = parseWords(text);
  return (
    <Tag ref={ref} className={`words ${inView ? "is-in" : ""} ${className}`} aria-label={text.replace(/\*/g, "")}>
      {words.map((x, i) => (
        <Fragment key={i}>
          <span className="wm" aria-hidden="true">
            <span className={x.it ? "wi it" : "wi"} style={{ "--d": `${delay + i * step}ms` } as CSSProperties}>
              {x.w === "—" ? <span className="dash" /> : x.w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** A paper curtain lifts off the image while the image settles from a slight zoom. */
export function Curtain({ as, className = "", delay = 0, style, children }: Base) {
  const [ref, inView] = useInView<HTMLElement>(0.1, "0px 0px -4% 0px");
  const Tag: ElementType = as ?? "div";
  return (
    <Tag ref={ref} className={`curtain ${inView ? "is-in" : ""} ${className}`} style={{ ...style, "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Drifts its child against the scroll by `speed` (fraction of the distance travelled). */
export function Drift({ speed = 0.08, className = "", children }: { speed?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = false;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const d = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-d * speed).toFixed(1)}px, 0)`;
    };
    const on = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      on();
    }, { rootMargin: "20% 0px" });
    io.observe(el);
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, [speed]);
  return (
    <div ref={ref} className={`drift ${className}`}>
      {children}
    </div>
  );
}
