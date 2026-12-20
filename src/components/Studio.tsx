import Image from "next/image";
import { site, works } from "@/content/site";
import { Reveal } from "./Reveal";

export function Studio() {
  const early = works.find((w) => w.slug === "untitled-2022")!;
  const v = early.views[0];
  return (
    <section className="section" id="studio">
      <div className="wrap studio">
        <Reveal kind="wipe" as="figure" className="studio-img">
          <Image src={v.src} alt={`${early.title}, ${early.year}, ${early.medium}`} width={v.w} height={v.h} sizes="(min-width: 900px) 40vw, 92vw" />
          <figcaption>
            {early.title} · {early.medium} · {early.year}
          </figcaption>
        </Reveal>
        <div className="studio-copy">
          <Reveal>
            <span className="kicker">The studio</span>
          </Reveal>
          <h2 className="h2">
            <Reveal kind="mask">The language,</Reveal>
            <Reveal kind="mask" delay={120}>
              <em>still unfolding</em>
            </Reveal>
          </h2>
          <Reveal as="p" delay={100}>
            Victor Sonoiki is a figurative painter working in pen and oil. His portraits begin as dense, hatched pen drawings — skin rendered line by line — and are carried into colour with oil: saturated cloth, open landscapes, gilded light.
          </Reveal>
          <Reveal as="p" delay={160}>
            The work moves between the intimate and the ceremonial, from small heads on paper to the large canvases of the Regal Sanctuary series, and to private commissions made for collectors. It began on leather, years before the canvas.
          </Reveal>
          <Reveal className="pull" delay={220}>
            <blockquote>Before the canvas, there was leather — and before a bit of clarity, there was curiosity.</blockquote>
            <cite>Victor Sonoiki</cite>
          </Reveal>
          <Reveal delay={260}>
            <a className="link" href={site.instagram.href} target="_blank" rel="noopener noreferrer">
              Follow the studio — {site.instagram.handle} <span className="arrow">↗</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
