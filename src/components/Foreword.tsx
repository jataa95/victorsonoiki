import Image from "next/image";
import { Reveal, Words, Curtain } from "./Motion";

/** i. Foreword — the method in one breath, with marginal notes like a printed essay. */
export function Foreword() {
  return (
    <section className="fw grid" data-head="i — Foreword" aria-labelledby="fw-title">
      <div className="fw-side">
        <Reveal as="p" className="label">
          <span className="label-n">i.</span> Foreword
        </Reveal>
        <Curtain as="figure" className="fw-fig">
          <Image src="/works/dawn-detail.webp" alt="Detail of A Glance at Dawn: hatched pen lines across her shoulder" width={2000} height={1336} sizes="(min-width: 900px) 22vw, 60vw" />
          <figcaption>
            <span>Fig. 1</span> The hatching, close — A Glance at Dawn
          </figcaption>
        </Curtain>
      </div>

      <div className="fw-main">
        <h2 id="fw-title" className="fw-lead">
          <Words text="Every face begins as a line. Thousands of hatched pen strokes build the skin — then oil arrives with *cloth, light and air.*" />
        </h2>

        <div className="fw-cols">
          <Reveal as="p" className="fw-drop">
            Victor Sonoiki is a figurative painter working in pen and oil. His portraits begin as dense, hatched pen drawings — skin rendered line by line — and are carried into colour with oil: saturated cloth, open landscapes, gilded light.<sup>1</sup>
          </Reveal>
          <Reveal as="p" delay={120}>
            The work moves between the intimate and the ceremonial, from small heads on paper to the large canvases of the Regal Sanctuary series,<sup>2</sup> and to private commissions made for collectors. It began on leather, years before the canvas.<sup>3</sup>
          </Reveal>
        </div>

        <Reveal className="fw-quote" delay={80}>
          <blockquote>“Before the canvas, there was leather — and before a bit of clarity, there was curiosity.”</blockquote>
          <cite>— Victor Sonoiki</cite>
        </Reveal>
      </div>

      <ol className="fw-notes" aria-label="Notes">
        <Reveal as="li">
          <sup>1</sup> Pen carries the drawing: skin, weight, gaze. Oil carries the painting: ground, cloth, light.
        </Reveal>
        <Reveal as="li" delay={100}>
          <sup>2</sup> Regal Sanctuary, 2026 — Plates I and II.
        </Reveal>
        <Reveal as="li" delay={200}>
          <sup>3</sup> Untitled, 2022. Pen, acrylics and oil on leather — Plate VIII.
        </Reveal>
      </ol>
    </section>
  );
}
