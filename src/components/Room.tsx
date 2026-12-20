"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { allWorks, type Work } from "@/content/site";

type Ctx = {
  open: (slug: string) => void;
  interest: string;
  setInterest: (v: string) => void;
};
const RoomCtx = createContext<Ctx | null>(null);

export function useRoom() {
  const c = useContext(RoomCtx);
  if (!c) throw new Error("useRoom outside RoomProvider");
  return c;
}

/** Holds the viewing-room state and the enquiry interest shared across sections. */
export function RoomProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const [interest, setInterest] = useState("");
  const open = useCallback((s: string) => setSlug(s), []);
  const value = useMemo(() => ({ open, interest, setInterest }), [open, interest]);
  return (
    <RoomCtx.Provider value={value}>
      {children}
      <ViewingRoom slug={slug} onClose={() => setSlug(null)} onGo={setSlug} onEnquire={(t) => setInterest(t)} />
    </RoomCtx.Provider>
  );
}

function ViewingRoom({ slug, onClose, onGo, onEnquire }: { slug: string | null; onClose: () => void; onGo: (s: string) => void; onEnquire: (title: string) => void }) {
  const idx = slug ? allWorks.findIndex((w) => w.slug === slug) : -1;
  const work: Work | undefined = idx >= 0 ? allWorks[idx] : undefined;
  const [view, setView] = useState(0);
  const [shown, setShown] = useState<Work | undefined>(work);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  // Keep the last work rendered while the overlay fades out.
  if (work && work !== shown) {
    setShown(work);
    setView(0);
  }

  useEffect(() => {
    const html = document.documentElement;
    if (work) {
      lastFocus.current = document.activeElement;
      html.classList.add("locked");
      closeRef.current?.focus();
    } else {
      html.classList.remove("locked");
      (lastFocus.current as HTMLElement | null)?.focus?.();
    }
  }, [work]);

  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onGo(allWorks[(idx + 1) % allWorks.length].slug);
      if (e.key === "ArrowLeft") onGo(allWorks[(idx - 1 + allWorks.length) % allWorks.length].slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [work, idx, onClose, onGo]);

  const w = shown;
  const v = w?.views[Math.min(view, (w?.views.length ?? 1) - 1)];

  return (
    <div className={`vr ${work ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label={w ? `${w.title}, ${w.year}` : "Viewing room"} aria-hidden={!work}>
      <div className="vr-top">
        <span className="kicker">Viewing room</span>
        <button ref={closeRef} className="vr-close" onClick={onClose}>
          Close <i aria-hidden="true" />
        </button>
      </div>
      {w && v && (
        <div className="vr-body">
          <div className="vr-stage">
            <Image key={v.src} src={v.src} alt={`${w.title} — ${v.label}`} width={v.w} height={v.h} sizes="(min-width: 1000px) 60vw, 92vw" />
            {w.views.length > 1 && (
              <div className="vr-thumbs">
                {w.views.map((t, i) => (
                  <button key={t.src} aria-pressed={i === view} aria-label={t.label} onClick={() => setView(i)}>
                    <Image src={t.src} alt="" width={64} height={64} sizes="64px" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="vr-text">
            <span className="num">N° {String(idx + 1).padStart(2, "0")}</span>
            <h2>{w.title}</h2>
            {w.lede && <p className="lede">{w.lede}</p>}
            {w.text?.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
            <dl className="specs">
              <div>
                <dt>Year</dt>
                <dd>{w.year}</dd>
              </div>
              <div>
                <dt>Medium</dt>
                <dd>{w.medium}</dd>
              </div>
              {w.size && (
                <div>
                  <dt>Size</dt>
                  <dd>{w.size}</dd>
                </div>
              )}
              {w.series && (
                <div>
                  <dt>Series</dt>
                  <dd>{w.series}</dd>
                </div>
              )}
              {w.status && (
                <div>
                  <dt>Status</dt>
                  <dd>{w.status}</dd>
                </div>
              )}
              <div>
                <dt>Showing</dt>
                <dd>{v.label}</dd>
              </div>
            </dl>
            <a
              href="#enquire"
              className="btn solid"
              style={{ justifySelf: "start" }}
              onClick={() => {
                onEnquire(w.title);
                onClose();
              }}
            >
              Enquire about this work <span className="arrow">→</span>
            </a>
            <div className="vr-nav">
              <button onClick={() => onGo(allWorks[(idx - 1 + allWorks.length) % allWorks.length].slug)}>← Previous</button>
              <button onClick={() => onGo(allWorks[(idx + 1) % allWorks.length].slug)}>Next →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
