import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans, Fragment_Mono } from "next/font/google";
import { site, works } from "@/content/site";
import { Header } from "@/components/Header";
import { Colophon } from "@/components/Colophon";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const mono = Fragment_Mono({ variable: "--font-mono", subsets: ["latin"], weight: "400", display: "swap" });

const title = "Victor Sonoiki — Portraits in Pen & Oil";
const description =
  "The monograph of Victor Sonoiki, figurative painter working in pen and oil: the large canvases of the Regal Sanctuary series, small works on paper, the making of a portrait, and private commissions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Victor Sonoiki" },
  description,
  keywords: ["Victor Sonoiki", "pen and oil", "portrait painter", "figurative painting", "Regal Sanctuary", "contemporary African art", "art commission"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Victor Sonoiki — Pen & Oil" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ebe4d6" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Painter",
  sameAs: [site.instagram.href],
  subjectOf: works.map((w) => ({
    "@type": "VisualArtwork",
    name: w.title,
    url: `${site.url}/works/${w.slug}`,
    dateCreated: w.year,
    artMedium: w.medium,
    ...(w.size ? { size: w.size } : {}),
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <div id="content">{children}</div>
        <Colophon />
        <Cursor />
        <div className="paper" aria-hidden="true">
          <i />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
