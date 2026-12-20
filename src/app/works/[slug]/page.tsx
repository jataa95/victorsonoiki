import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { allWorks, locate, plateOf, roman, site } from "@/content/site";
import { Page } from "@/components/Page";
import { Loupe } from "@/components/Loupe";
import { Reveal, Words, Curtain } from "@/components/Motion";

export function generateStaticParams() {
  return allWorks.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const at = locate(slug);
  if (!at) return {};
  const { work } = at;
  const description = `${work.title}, ${work.year}. ${work.medium}${work.size ? `, ${work.size}` : ""}. ${work.lede || work.text?.[0] || ""}`.trim();
  return {
    title: `${work.title} (${work.year})`,
    description,
    alternates: { canonical: `/works/${slug}` },
    openGraph: { title: `${work.title} — Victor Sonoiki`, description, images: [{ url: work.views[0].src, width: work.views[0].w, height: work.views[0].h, alt: work.title }] },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const at = locate(slug);
  if (!at) notFound();
  const { work, plate, section, prev, next, total } = at;
  const [main, ...rest] = work.views;
  const subject = `Enquiry — Plate ${plate}, ${work.title}`;
  const enquire = site.email ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : site.instagram.dm;

  return (
    <Page>
      <article className="work grid" data-head={`${section} — Plate ${plate}`}>
        <div className="work-views">
          <figure className="work-main" style={{ "--ar": main.w / main.h } as CSSProperties}>
            <Loupe src={main.src} label={`${work.title} — hover to magnify`}>
              <ViewTransition name={`work-${work.slug}`} share="morph" default="none">
                <Image src={main.src} alt={`${work.title}, ${work.year}, ${work.medium}`} width={main.w} height={main.h} priority sizes="(min-width: 900px) 56vw, 100vw" />
              </ViewTransition>
            </Loupe>
            <figcaption>
              <span>Pl. {plate}</span> {main.label}
            </figcaption>
          </figure>
          {rest.map((v, i) => (
            <Curtain as="figure" key={v.src} className="work-fig">
              <Image src={v.src} alt={`${work.title} — ${v.label}`} width={v.w} height={v.h} sizes="(min-width: 900px) 56vw, 100vw" />
              <figcaption>
                <span>Fig. {i + 2}</span> {v.label}
              </figcaption>
            </Curtain>
          ))}
        </div>

        <aside className="work-label">
          <div className="work-stick">
            <Link href={at.onPaper ? "/#paper" : "/#plates"} transitionTypes={["nav-back"]} className="work-back">
              ← {section}
            </Link>
            <p className="label">
              Plate {plate} <span>of {roman(total)}</span>
            </p>
            <h1 className="work-title">
              <Words text={work.title} step={70} />
            </h1>
            {work.lede ? (
              <Reveal as="p" className="work-lede" delay={150}>
                {work.lede}
              </Reveal>
            ) : null}
            <Reveal as="dl" className="spec spec--rows" delay={220}>
              <div>
                <dt>Artist</dt>
                <dd>Victor Sonoiki</dd>
              </div>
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
                  <dt>Dimensions</dt>
                  <dd>{work.size}</dd>
                </div>
              ) : null}
              {work.series ? (
                <div>
                  <dt>Series</dt>
                  <dd>{work.series}</dd>
                </div>
              ) : null}
              <div>
                <dt>Status</dt>
                <dd>{work.status ?? "Enquire"}</dd>
              </div>
            </Reveal>
            {work.text?.length ? (
              <Reveal className="work-text" delay={280}>
                {work.text.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </Reveal>
            ) : null}
            <Reveal className="work-ctas" delay={320}>
              <a className="btn solid" href={enquire} target={site.email ? undefined : "_blank"} rel="noopener noreferrer">
                Enquire about this work <span>{site.email ? "→" : "↗"}</span>
              </a>
              {!site.email ? <p className="work-note">Mention “Plate {plate} — {work.title}” in your message.</p> : null}
            </Reveal>
          </div>
        </aside>
      </article>

      <nav className="turn grid" aria-label="More plates">
        <Link href={`/works/${prev.slug}`} transitionTypes={["nav-back"]} className="turn-prev">
          <span className="label">← Previous · Pl. {plateOf(prev.slug)}</span>
          <span className="turn-t">{prev.title}</span>
        </Link>
        <Link href={`/works/${next.slug}`} transitionTypes={["nav-forward"]} className="turn-next" data-cursor="Next">
          <span className="turn-img">
            <Image src={next.views[0].src} alt="" width={next.views[0].w} height={next.views[0].h} sizes="(min-width: 900px) 18vw, 40vw" />
          </span>
          <span className="label">Next · Pl. {plateOf(next.slug)} →</span>
          <span className="turn-t big">{next.title}</span>
        </Link>
      </nav>
    </Page>
  );
}
