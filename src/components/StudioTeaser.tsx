import Image from "next/image";
import Link from "next/link";
import { Reveal, Words, Curtain, Drift } from "./Motion";

/** A turn of the page toward the studio: commissions, with Rockefeller’s Portrait in situ. */
export function StudioTeaser() {
  return (
    <section className="teaser grid" data-head="The Studio" aria-labelledby="teaser-title">
      <figure className="teaser-fig">
        <Drift speed={0.08}>
          <Curtain>
            <Image src="/works/rockefeller-wall.webp" alt="Rockefeller’s Portrait, framed and hung in a private collection" width={1500} height={2000} sizes="(min-width: 900px) 30vw, 80vw" />
          </Curtain>
        </Drift>
        <figcaption>
          <span>Fig.</span> Rockefeller’s Portrait, in situ — a private commission
        </figcaption>
      </figure>
      <div className="teaser-copy">
        <Reveal as="p" className="label">
          Private commissions
        </Reveal>
        <h2 id="teaser-title" className="teaser-title">
          <Words text="A portrait, made for *one house.*" step={60} />
        </h2>
        <Reveal as="p" className="sec-intro" delay={150}>
          A limited number of private portraits are taken on — sitters, families and companions. Scale, timing and fees are discussed with each collector.
        </Reveal>
        <Reveal delay={220}>
          <Link href="/studio" transitionTypes={["nav-forward"]} className="more big">
            Visit the studio <span>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
