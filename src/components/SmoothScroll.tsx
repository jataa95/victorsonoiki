"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Inertial scrolling, paused while the menu is open. Re-measures the page on every route. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    lenis = new Lenis({ duration: 1.15, anchors: { offset: -40 }, autoRaf: true });
    const html = document.documentElement;
    const sync = () => (html.classList.contains("locked") ? lenis?.stop() : lenis?.start());
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    lenis?.resize();
  }, [pathname]);

  return null;
}
