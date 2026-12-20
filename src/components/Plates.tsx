import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { works, plateOf, type Work, type View } from "@/content/site";
import { Reveal, Words, Curtain, Drift } from "./Motion";

type Variant = "center" | "left" | "right";

const layout: Record<string, { variant: Variant; inset?: number[] }> = {
  "a-glance-at-dawn": { variant: "center", inset: [1, 2] },
  "rockefellers-portrait": { variant: "left", inset: [2] },
  "diamonds-and-mud": { variant: "right", inset: [2] },
  "beautiful-crown": { variant: "left", inset: [1] },
};

/** The plate image: lifts its curtain, drifts against the scroll, and morphs into the plate page. */
export function PlateImage({ work, sizes, speed = 0.06, priority }: { work: Work; sizes: string; speed?: number; priority?: boolean }) {
  const v = work.views[0];
  return (
    <Link href={`/works/${work.slug}`} transitionTypes={["nav-forward"]} className="plate-img" data-cursor="View" aria-label={`${work.title}, ${work.year} — read the plate`}>
      <Drift speed={speed}>
        <Curtain>
          <ViewTransition name={`work-${work.slug}`} share="morph" default="none">
            <Image src={v.src} alt={`${work.title}, ${work.year}`} width={v.w} height={v.h} sizes={sizes} priority={priority} />
          </ViewTransition>
        </Curtain>
      </Drift>
    </Link>
  );
}

function Label({ work, compact }: { work: Work; compact?: boolean }) {
  const n = plateOf(work.slug);
  return (
    <div className="plate-label">
      <Reveal as="p" className="label">
        Plate {n}
        {work.series ? <span> · {work.series}</span> : null}
      </Reveal>
      <h3 className={`plate-title ${compact ? "sm" : ""}`}>
        <Link href={`/works/${work.slug}`} transitionTypes={["nav-forward"]}>
          <Words text={work.title} step={60} />
        </Link>
      </h3>
      {work.lede ? (
        <Reveal as="p" className="plate-lede" delay={120}>
          {work.lede}
        </Reveal>
      ) : null}
      <Reveal as="dl" className="spec" delay={180}>
        <div>
          <dt>Year</dt>
          <dd>{work.year}</dd>
        </div>
        <div>
          <dt>Medium</dt>
          <dd>{work.medium}</dd>
        </div>
        {work.size ? (
          <div>
            <dt>Size</dt>
            <dd>{work.size}</dd>
          </div>
        ) : null}
        {work.status ? (
          <div>
            <dt>Status</dt>
            <dd>{work.status}</dd>
          </div>
        ) : null}
      </Reveal>
      <Reveal delay={240}>
        <Link href={`/works/${work.slug}`} transitionTypes={["nav-forward"]} className="more">
          Read the plate <span>→</span>
        </Link>
      </Reveal>
    </div>
  );
}

function Inset({ v, work, i }: { v: View; work: Work; i: number }) {
  return (
    <figure className={`plate-inset in-${i}`}>
      <Drift speed={0.14 + i * 0.05}>
        <Curtain delay={150 * i}>
          <Image src={v.src} alt={`${work.title} — ${v.label}`} width={v.w} height={v.h} sizes="(min-width: 900px) 20vw, 40vw" />
        </Curtain>
        <figcaption>
          <span>Fig.</span> {v.label}
        </figcaption>
      </Drift>
    </figure>
  );
}

function Plate({ work }: { work: Work }) {
  const { variant, inset = [] } = layout[work.slug];
  const n = plateOf(work.slug);
  return (
    <article className={`plate grid plate--${variant}`} data-head={`ii — Plate ${n}`}>
      <span className="plate-num" aria-hidden="true">
        {n}
      </span>
      <div className="plate-main">
        <PlateImage work={work} sizes={variant === "center" ? "(min-width: 900px) 40vw, 90vw" : "(min-width: 900px) 52vw, 90vw"} />
      </div>
      {inset.map((k, i) => work.views[k] && <Inset key={k} v={work.views[k]} work={work} i={i} />)}
      <Label work={work} />
    </article>
  );
}

function Pair({ a, b }: { a: Work; b: Work }) {
  return (
    <div className="pair grid" data-head={`ii — Plates ${plateOf(a.slug)}–${plateOf(b.slug)}`}>
      {[a, b].map((w, i) => (
        <article key={w.slug} className={`pair-item pair-${i}`} style={{ "--i": i } as CSSProperties}>
          <PlateImage work={w} sizes="(min-width: 900px) 34vw, 90vw" speed={i ? 0.1 : 0.03} />
          <Label work={w} compact />
        </article>
      ))}
    </div>
  );
}

/** ii. Plates — the canvases, each set as a spread with its wall label. */
export function Plates() {
  const big = works.filter((w) => layout[w.slug]);
  const rest = works.filter((w) => !layout[w.slug]);
  return (
    <section id="plates" className="plates" aria-labelledby="plates-title">
      <header className="sec-head grid" data-head="ii — Plates">
        <Reveal as="p" className="label">
          <span className="label-n">ii.</span> Plates
        </Reveal>
        <h2 id="plates-title" className="sec-title">
          <Words text="The *canvases*" step={90} />
        </h2>
        <Reveal as="p" className="sec-intro" delay={200}>
          Eight works in pen and oil, 2022 — 2026: the Regal Sanctuary series, portraits made for private collections, and the leather piece where it began. Select any plate to read it closely.
        </Reveal>
      </header>
      {big.map((w) => (
        <Plate key={w.slug} work={w} />
      ))}
      {Array.from({ length: Math.ceil(rest.length / 2) }, (_, i) => (
        <Pair key={i} a={rest[i * 2]} b={rest[i * 2 + 1] ?? rest[0]} />
      ))}
    </section>
  );
}
