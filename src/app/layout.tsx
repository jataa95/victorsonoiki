import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import { site, works } from "@/content/site";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = "Victor Sonoiki — Portraits in pen & oil";
const description =
  "The studio of Victor Sonoiki, figurative painter working in pen and oil. Major canvases from the Regal Sanctuary series, small works on paper, process, and private commissions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Victor Sonoiki" },
  description,
  keywords: ["Victor Sonoiki", "pen and oil", "portrait painter", "figurative painting", "Regal Sanctuary", "contemporary African art", "art commission"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "A Glance at Dawn by Victor Sonoiki" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0d0b09" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Painter",
  sameAs: [site.instagram.href],
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, dateCreated: w.year, artMedium: w.medium, ...(w.size ? { size: w.size } : {}) })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("vs-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("preloading")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <div className="grain" aria-hidden="true" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
