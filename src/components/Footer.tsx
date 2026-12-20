import { site, works } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="lede" style={{ maxWidth: 360 }}>
              Portraits in pen and oil — on canvas, paper and leather.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#salon">The Salon</a></li>
              <li><a href="#paper">Works on paper</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#index">Index</a></li>
            </ul>
          </div>
          <div>
            <h4>Works</h4>
            <ul>
              {works.slice(0, 4).map((w) => (
                <li key={w.slug}>
                  <a href="#salon">{w.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li>
                <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li><a href="#enquire">Enquire</a></li>
            </ul>
          </div>
        </div>
        <a href="#top" className="signature" aria-label="Back to top">
          Victor Sonoiki<span>.</span>
        </a>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Victor Sonoiki. All works and images © the artist.</span>
          <a href="#top">Back to top ↑</a>
          <a href={site.credit.href} target="_blank" rel="noopener">
            Built by {site.credit.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
