"use client";

import { useEffect, useState } from "react";

/** First visit per session: the name is drawn like a signature, then the page is unveiled. */
export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preloading")) return;
    const t1 = setTimeout(() => setDone(true), 2700);
    const t2 = setTimeout(() => {
      html.classList.remove("preloading");
      try {
        sessionStorage.setItem("vs-intro", "1");
      } catch {}
    }, 3900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return (
    <div className={`preloader ${done ? "is-done" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 900 180">
        <text x="50%" y="62%" textAnchor="middle">
          Victor Sonoiki
        </text>
      </svg>
      <small>Pen &amp; oil — opening the studio</small>
    </div>
  );
}
