"use client";

import Image from "next/image";
import { papers } from "@/content/site";
import { useRoom } from "./Room";
import { Reveal } from "./Reveal";

export function Papers() {
  const { open } = useRoom();
  return (
    <section className="section" id="paper">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="kicker">Works on paper · 31 × 38 cm</span>
            </Reveal>
            <h2 className="h2" style={{ marginTop: 20 }}>
              <Reveal kind="mask">Small rooms,</Reveal>
              <Reveal kind="mask" delay={120}>
                <em>whole people</em>
              </Reveal>
            </h2>
          </div>
          <Reveal className="lede" delay={200}>
            A selected collection of original, small-scale works on paper — each exploring form, emotion and human expression through its own visual narrative. <span className="dot">Available for acquisition</span>
          </Reveal>
        </div>
        <div className="papers">
          {papers.map((w, i) => {
            const v = w.views[0];
            return (
              <Reveal key={w.slug} delay={(i % 3) * 120}>
                <button className="paper" onClick={() => open(w.slug)} aria-label={`View ${w.title}`}>
                  <div className="paper-img">
                    <Image src={v.src} alt={`${w.title}, ${w.medium}, ${w.year}`} width={v.w} height={v.h} sizes="(min-width: 900px) 30vw, 46vw" />
                  </div>
                  <div className="paper-meta">
                    <b>{w.title}</b>
                    <span>{w.year}</span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
