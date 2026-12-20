"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#plates", label: "Plates", n: "ii", img: "/works/diamonds.webp" },
  { href: "/#making", label: "The Making", n: "iii", img: "/works/process-line.webp" },
  { href: "/#paper", label: "Works on Paper", n: "iv", img: "/works/paper-red-cap.webp" },
  { href: "/#index", label: "Index", n: "v", img: "/works/scarlet.webp" },
  { href: "/studio", label: "The Studio", n: "vi", img: "/works/untitled-2022.webp" },
];

/**
 * Running head of the book: wordmark, the current chapter (read from [data-head] markers),
 * the contents and a folio that counts screens as pages.
 */
export function Header() {
  const pathname = usePathname();
  const [head, setHead] = useState("");
  const [folio, setFolio] = useState({ page: 1, of: 1 });
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      let current = "";
      document.querySelectorAll<HTMLElement>("[data-head]").forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.45) current = el.dataset.head ?? "";
      });
      setHead(current);
      setFolio({ page: Math.floor((window.scrollY + vh * 0.5) / vh) + 1, of: Math.max(1, Math.round(document.documentElement.scrollHeight / vh)) });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const t = setTimeout(tick, 50);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pad = (n: number) => String(n).padStart(3, "0");

  return (
    <>
      <header className="head">
        <Link href="/" className="head-mark" transitionTypes={pathname === "/" ? undefined : ["nav-back"]} onClick={() => setOpen(false)} aria-label="Victor Sonoiki — home">
          Victor <em>Sonoiki</em>
        </Link>
        <span className="head-run" aria-hidden="true">
          <span key={head}>{head || "Pen & Oil — a monograph"}</span>
        </span>
        <nav className="head-nav" aria-label="Contents">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "is-on" : ""}>
              <sup>{l.n}</sup>
              {l.label}
            </Link>
          ))}
          <a href="#enquire" className="head-cta">
            Enquire
          </a>
        </nav>
        <button className="head-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="contents">
          {open ? "Close" : "Contents"}
        </button>
      </header>

      <div className="folio" aria-hidden="true">
        <span>p.</span> {pad(folio.page)} <i /> {pad(folio.of)}
      </div>

      <div id="contents" className={`contents ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="contents-img">
          {links.map((l, i) => (
            <Image key={l.img} src={l.img} alt="" fill sizes="30vw" className={hover === i ? "is-on" : ""} />
          ))}
        </div>
        <div className="contents-list">
          <span className="label">Contents</span>
          <ol>
            {links.map((l, i) => (
              <li key={l.href} onPointerEnter={() => setHover(i)} style={{ "--i": i } as CSSProperties}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  <span className="contents-n">{l.n}.</span>
                  <span className="contents-t">{l.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <a className="contents-foot" href="#enquire" onClick={() => setOpen(false)}>
            Acquisitions &amp; commissions →
          </a>
        </div>
      </div>
    </>
  );
}
