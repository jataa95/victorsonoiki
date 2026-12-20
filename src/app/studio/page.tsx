import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { faqs, process, site } from "@/content/site";
import { Page } from "@/components/Page";
import { Reveal, Words, Curtain, Drift } from "@/components/Motion";

export const metadata: Metadata = {
  title: "The Studio",
  description: "Victor Sonoiki’s practice in pen and oil — how a portrait is made, private commissions, and notes for collectors.",
  alternates: { canonical: "/studio" },
};

export default function Studio() {
  return (
    <Page>
      <section className="st-hero grid" data-head="The Studio">
        <Reveal as="p" className="label">
          <span className="label-n">vi.</span> The Studio
        </Reveal>
        <h1 className="st-title">
          <Words text="The language, *still unfolding*" step={80} />
        </h1>
        <figure className="st-hero-fig">
          <Drift speed={0.06}>
            <Curtain>
              <Image src="/works/diamonds-wall.webp" alt="Diamonds and Mud hung in the studio" width={2000} height={2000} priority sizes="(min-width: 900px) 46vw, 100vw" />
            </Curtain>
          </Drift>
          <figcaption>
            <span>Fig.</span> Diamonds and Mud, in situ
          </figcaption>
        </figure>
        <div className="st-intro">
          <Reveal as="p" className="st-lead">
            Victor Sonoiki is a figurative painter working in pen and oil. His portraits begin as dense, hatched pen drawings — skin rendered line by line — and are carried into colour with oil: saturated cloth, open landscapes, gilded light.
          </Reveal>
          <Reveal as="p" delay={120}>
            The work moves between the intimate and the ceremonial, from small heads on paper to the large canvases of the Regal Sanctuary series, and to private commissions made for collectors.
          </Reveal>
        </div>
      </section>

      <section className="st-origin grid" data-head="The Studio — Origins">
        <Curtain as="figure" className="st-origin-fig">
          <Image src="/works/untitled-2022.webp" alt="Untitled, 2022 — pen, acrylics and oil on leather" width={1389} height={2000} sizes="(min-width: 900px) 28vw, 80vw" />
          <figcaption>
            <span>Pl. VIII</span> Untitled, 2022 — pen, acrylics and oil on leather
          </figcaption>
        </Curtain>
        <div className="st-origin-copy">
          <Reveal as="p" className="label">
            Origins
          </Reveal>
          <Reveal as="blockquote" className="st-quote">
            “Looking at it now, four years later, I see more than an early work. I see the beginning of a journey that would eventually lead me to the language I continue to develop today.”
          </Reveal>
          <Reveal as="p" delay={120}>
            Before the canvas, there was leather. The earliest pieces were made on hide in 2022 — a period of searching and experimenting, of learning what a visual language could become. The hatched line that builds every face today was found there.
          </Reveal>
          <Reveal delay={180}>
            <Link href="/works/untitled-2022" transitionTypes={["nav-forward"]} className="more">
              Read Plate VIII <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="st-method" data-head="The Studio — Method">
        <header className="sec-head grid">
          <Reveal as="p" className="label">
            Method
          </Reveal>
          <h2 className="sec-title">
            <Words text="Three *sittings*" step={90} />
          </h2>
        </header>
        <ol className="triptych grid">
          {process.map((p, i) => (
            <li key={p.n} style={{ "--i": i } as CSSProperties}>
              <Curtain className="tri-img" delay={i * 120}>
                <Image src={p.img.src} alt={`Stage ${p.n} — ${p.title}`} width={p.img.w} height={p.img.h} sizes="(min-width: 900px) 28vw, 90vw" />
              </Curtain>
              <Reveal delay={i * 120 + 100}>
                <span className="tri-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="st-notes grid" data-head="The Studio — Notes for Collectors">
        <div className="st-notes-head">
          <Reveal as="p" className="label">
            Notes for collectors
          </Reveal>
          <h2 className="sec-title">
            <Words text="Before you *enquire*" step={90} />
          </h2>
          <Reveal as="p" className="sec-intro" delay={150}>
            Questions not covered here are welcome — write to the studio on{" "}
            <a href={site.instagram.href} target="_blank" rel="noopener noreferrer" className="ul">
              Instagram
            </a>
            .
          </Reveal>
        </div>
        <div className="faq">
          {faqs.map((f, i) => (
            <Reveal as="details" key={f.q} delay={i * 80} className="faq-item">
              <summary>
                <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-q">{f.q}</span>
                <span className="faq-x" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  );
}
