"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { process } from "@/content/site";
import { Reveal } from "./Reveal";

export function Process() {
  const video = useRef<HTMLVideoElement>(null);

  // Only play the film while it is on screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="kicker">Process</span>
            </Reveal>
            <h2 className="h2" style={{ marginTop: 20 }}>
              <Reveal kind="mask">From line</Reveal>
              <Reveal kind="mask" delay={120}>
                <em>to light</em>
              </Reveal>
            </h2>
          </div>
          <Reveal className="lede" delay={200}>
            Beautiful Crown, filmed in the studio from the first pen drawing on bare canvas to the last stroke of gold.
          </Reveal>
        </div>
        <div className="process">
          <div className="film-col">
            <Reveal kind="wipe">
              <div className="film">
                <video ref={video} src="/media/crown-process.mp4" poster="/media/crown-poster.webp" muted loop playsInline preload="metadata" aria-label="Studio film: Beautiful Crown being painted, from pen drawing to finished canvas" />
              </div>
            </Reveal>
            <p className="film-cap">Beautiful Crown · pen and oil on canvas · 2025</p>
          </div>
          <ol className="steps">
            {process.map((s, i) => (
              <Reveal as="li" key={s.n} className="step" delay={i * 100}>
                <div className="step-img">
                  <Image src={s.img.src} alt={`${s.title} — Beautiful Crown in progress`} width={s.img.w} height={s.img.h} sizes="140px" />
                </div>
                <div>
                  <h3>
                    <span className="num">{s.n}</span>
                    {s.title}
                  </h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
