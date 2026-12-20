"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { process } from "@/content/site";
import { Reveal, Words } from "./Motion";

/**
 * iii. The Making — the night room. A dark arch rises out of the paper; inside, the studio
 * film of Beautiful Crown plays while the three stages of a portrait scroll past.
 */
export function Making() {
  const video = useRef<HTMLVideoElement>(null);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = video.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce && !v.dataset.userPaused) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    const so = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((s) => s && so.observe(s));
    return () => {
      io.disconnect();
      so.disconnect();
    };
  }, []);

  const toggle = () => {
    const v = video.current!;
    if (v.paused) {
      delete v.dataset.userPaused;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.dataset.userPaused = "1";
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section id="making" className="night" data-head="iii — The Making" aria-labelledby="making-title">
      <div className="night-marquee" aria-hidden="true">
        <div>
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>
              Line <i>—</i> Ground <i>—</i> <em>Light</em> <i>—</i> Line <i>—</i> Ground <i>—</i> <em>Light</em> <i>—</i>&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="night-grid grid">
        <header className="night-head">
          <Reveal as="p" className="label">
            <span className="label-n">iii.</span> The Making
          </Reveal>
          <h2 id="making-title" className="sec-title">
            <Words text="From first line to *last light*" step={70} />
          </h2>
          <Reveal as="p" className="sec-intro" delay={150}>
            A studio film of{" "}
            <Link href="/works/beautiful-crown" transitionTypes={["nav-forward"]} className="ul">
              Beautiful Crown
            </Link>
            , Plate IV — the pen drawing, the oil ground and the final impasto, in one sitting.
          </Reveal>
        </header>

        <div className="night-film">
          <figure className="film" data-cursor={paused ? "Play" : "Pause"} onClick={toggle}>
            <video ref={video} src="/media/crown-process.mp4" poster="/media/crown-poster.webp" muted loop playsInline preload="none" aria-label="Studio film: Beautiful Crown being painted, from pen drawing to finished oil" />
            <button type="button" className="film-btn" onClick={(e) => { e.stopPropagation(); toggle(); }} aria-label={paused ? "Play film" : "Pause film"}>
              {paused ? "Play" : "Pause"}
            </button>
            <figcaption>
              <span>Film</span> The making of Beautiful Crown · 2025
            </figcaption>
          </figure>
          <ol className="film-dots" aria-hidden="true">
            {process.map((p, i) => (
              <li key={p.n} className={i === active ? "is-on" : ""}>
                {p.n}
              </li>
            ))}
          </ol>
        </div>

        <ol className="steps">
          {process.map((p, i) => (
            <li key={p.n} ref={(el) => { steps.current[i] = el; }} data-i={i} className={`step ${i === active ? "is-on" : ""}`}>
              <span className="step-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="step-img">
                <Image src={p.img.src} alt={`Stage ${p.n} — ${p.title}`} width={p.img.w} height={p.img.h} sizes="(min-width: 900px) 14vw, 40vw" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
