import Link from "next/link";
import { site } from "@/content/site";

/** The end-papers on every page: how to write to the studio, the contents again, the colophon. */
export function Colophon() {
  const year = new Date().getFullYear();
  return (
    <footer id="enquire" className="colo" data-head="Acquisitions & Commissions">
      <div className="colo-top grid">
        <p className="label">Acquisitions &amp; commissions</p>
        <h2 className="colo-title">
          <a href={site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Enquiry — Victor Sonoiki")}` : site.instagram.dm} target={site.email ? undefined : "_blank"} rel="noopener noreferrer" data-cursor="Write">
            <span>Write to</span>
            <span>
              <em>the studio.</em>
            </span>
          </a>
        </h2>
        <div className="colo-lede">
          <p>For available works, private commissions and studio visits. Name the plate, or describe the portrait you have in mind — every enquiry is answered personally.</p>
          <div className="colo-ctas">
            {site.email ? (
              <a className="btn solid" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            ) : null}
            <a className={`btn ${site.email ? "" : "solid"}`} href={site.instagram.dm} target="_blank" rel="noopener noreferrer">
              Message on Instagram <span>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="colo-cols grid">
        <div>
          <p className="label">Contents</p>
          <ul>
            <li><Link href="/#plates">Plates</Link></li>
            <li><Link href="/#making">The Making</Link></li>
            <li><Link href="/#paper">Works on Paper</Link></li>
            <li><Link href="/#index">Index</Link></li>
            <li><Link href="/studio">The Studio</Link></li>
          </ul>
        </div>
        <div>
          <p className="label">Elsewhere</p>
          <ul>
            <li>
              <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">
                Instagram — {site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
        <div className="colo-note">
          <p className="label">Colophon</p>
          <p>
            Set in Bodoni Moda and Instrument Sans on unbleached paper. All works © {year} Victor Sonoiki; reproduced with the artist’s permission.
          </p>
          <p>
            Designed &amp; built by{" "}
            <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="ul">
              {site.credit.name}
            </a>
          </p>
        </div>
      </div>

      <div className="colo-sig" aria-hidden="true">
        <span>Sonoiki</span>
      </div>
    </footer>
  );
}
