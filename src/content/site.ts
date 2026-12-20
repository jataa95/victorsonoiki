/**
 * All copy, works and media for the site live here.
 * Titles, sizes and statements are taken from the artist's own captions.
 */

export const site = {
  name: "Victor Sonoiki",
  url: "https://victorsonoiki.vercel.app",
  instagram: { handle: "@victor.sonoiki", href: "https://www.instagram.com/victor.sonoiki/", dm: "https://ig.me/m/victor.sonoiki" },
  /** Set an address here to switch on the enquiry form (it opens the visitor's mail app). */
  email: "",
  credit: { name: "oj.dzn", href: "https://ojdzn.vercel.app/?ref=victorsonoiki" },
};

export type View = { src: string; w: number; h: number; label: string };

export type Work = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size?: string;
  series?: string;
  status?: string;
  lede: string;
  text?: string[];
  views: View[];
};

/** Major works — shown in the Salon, the viewing room and the index. */
export const works: Work[] = [
  {
    slug: "a-glance-at-dawn",
    title: "A Glance at Dawn",
    year: "2026",
    medium: "Pen and oil on canvas",
    size: "128 × 170 cm",
    series: "Regal Sanctuary",
    lede: "Caught between departure and reflection.",
    text: [
      "A Glance at Dawn examines the quiet threshold where memory meets a new beginning — a moment of stillness, grace, and finding sanctuary within oneself.",
      "She turns at the water's edge as the light breaks, the cobalt of her gown pooling into the grass like the last of the night.",
    ],
    views: [
      { src: "/works/dawn.webp", w: 1500, h: 2000, label: "The canvas" },
      { src: "/works/dawn-gallery.webp", w: 1500, h: 2000, label: "Hung, gilt frame" },
      { src: "/works/dawn-detail.webp", w: 2000, h: 1336, label: "Detail" },
    ],
  },
  {
    slug: "rockefellers-portrait",
    title: "Rockefeller’s Portrait",
    year: "2026",
    medium: "Pen and oil on canvas",
    size: "130 × 190 cm",
    series: "Regal Sanctuary",
    status: "Private collection · Commission",
    lede: "Dignity, nobility, companionship and legacy.",
    text: [
      "Created for a private collection to commemorate the first official portrait of an English bulldog named Rockefeller.",
      "The young puppy is placed alongside a distinguished lady of Nigerian high society, in a composition exploring dignity, nobility, companionship and legacy.",
    ],
    views: [
      { src: "/works/rockefeller.webp", w: 1500, h: 2000, label: "The canvas" },
      { src: "/works/rockefeller-wall.webp", w: 1500, h: 2000, label: "Framed, in situ" },
      { src: "/works/rockefeller-detail.webp", w: 2000, h: 1628, label: "Detail — the drapery" },
    ],
  },
  {
    slug: "diamonds-and-mud",
    title: "Diamonds and Mud",
    year: "2026",
    medium: "Pen and oil on canvas",
    size: "128 × 165 cm",
    lede: "Beauty is not a singular or fixed condition.",
    text: [
      "An exploration of beauty, perfection, imperfection and transformation. The refined diamonds adorning her represent conventional ideals of beauty, luxury and refinement, while the deliberately unfinished leaves behind her embrace the rawness and imperfection of nature. Yet diamonds themselves come from deep within the earth — from mud — just as other beautiful things emerge from what we often consider ordinary.",
      "Beauty exists in the refined as much as in the raw, in the completed as much as in the unfinished, and in the transformation of things as much as in their origins.",
      "Perhaps what makes something truly beautiful is not the absence of imperfection, but the harmony that emerges when perfection and imperfection are allowed to exist together.",
    ],
    views: [
      { src: "/works/diamonds.webp", w: 1536, h: 1968, label: "The canvas" },
      { src: "/works/diamonds-wall.webp", w: 2000, h: 2000, label: "In situ" },
      { src: "/works/diamonds-face.webp", w: 2000, h: 1944, label: "Detail — the face" },
      { src: "/works/diamonds-detail.webp", w: 2000, h: 1499, label: "Detail — the diamonds" },
    ],
  },
  {
    slug: "beautiful-crown",
    title: "Beautiful Crown",
    year: "2025",
    medium: "Pen and oil on canvas",
    lede: "A crown of gold, a collar of cobalt.",
    text: [
      "Hatched pen gives the face its weight and stillness; thick, swirling oil burns around her in gold. Cowrie earrings catch the light at either side.",
      "The making of this canvas — from first pen line to final impasto — is shown in the process film below.",
    ],
    views: [
      { src: "/works/crown.webp", w: 1889, h: 2000, label: "The canvas" },
      { src: "/works/process-line.webp", w: 720, h: 1280, label: "In progress — the pen drawing" },
    ],
  },
  {
    slug: "scarlet-silk",
    title: "Scarlet Silk",
    year: "2024",
    medium: "Pen and oil on canvas",
    lede: "Two sitters, one cloth.",
    text: ["A double portrait in matching scarlet pinstripe, held between a monstera and a fall of gold curtain."],
    views: [{ src: "/works/scarlet.webp", w: 768, h: 1074, label: "The canvas" }],
  },
  {
    slug: "grounded-in-splendor",
    title: "Grounded in Splendor",
    year: "2024",
    medium: "Pen and oil on canvas",
    lede: "Standing in a field of daisies, entirely at rest.",
    views: [{ src: "/works/splendor.webp", w: 772, h: 1074, label: "The canvas" }],
  },
  {
    slug: "hakeems-portrait",
    title: "Hakeem’s Portrait",
    year: "2024",
    medium: "Pen and oil on canvas",
    lede: "A direct gaze, a bucket hat, a striped shirt.",
    views: [{ src: "/works/hakeem.webp", w: 898, h: 1262, label: "The canvas" }],
  },
  {
    slug: "untitled-2022",
    title: "Untitled",
    year: "2022",
    medium: "Pen, acrylics and oil on leather",
    lede: "Before the canvas, there was leather.",
    text: [
      "Created in 2022, this piece came from one of my earliest explorations on leather — a period when I was still searching, experimenting, and learning what my own visual language could become.",
      "Looking at it now, four years later, I see more than an early work. I see the beginning of a journey that would eventually lead me to the language I continue to develop today.",
    ],
    views: [{ src: "/works/untitled-2022.webp", w: 1389, h: 2000, label: "The work" }],
  },
];

/** Small works on paper, 31 × 38 cm. */
export const papers: Work[] = [
  { slug: "paper-i", title: "Untitled I", year: "2026", medium: "Pen and oil on paper", size: "31 × 38 cm", status: "Available", lede: "", views: [{ src: "/works/paper-afro.webp", w: 1730, h: 2000, label: "The work" }] },
  { slug: "paper-ii", title: "Untitled II", year: "2025", medium: "Pen and oil on paper", size: "31 × 38 cm", status: "Available", lede: "", views: [{ src: "/works/paper-red-cap.webp", w: 1729, h: 2000, label: "The work" }] },
  { slug: "paper-iii", title: "Untitled III", year: "2026", medium: "Pen and oil on paper", size: "31 × 38 cm", status: "Available", lede: "", views: [{ src: "/works/paper-textured.webp", w: 1729, h: 2000, label: "The work" }] },
  { slug: "paper-iv", title: "Untitled IV", year: "2025", medium: "Pen and oil on paper", size: "31 × 38 cm", status: "Available", lede: "", views: [{ src: "/works/paper-red-jacket.webp", w: 1623, h: 2000, label: "The work" }] },
  { slug: "paper-v", title: "Untitled V", year: "2026", medium: "Pen and oil on paper", size: "31 × 38 cm", status: "Available", lede: "", views: [{ src: "/works/paper-shaved.webp", w: 1692, h: 2000, label: "The work" }] },
  {
    slug: "paper-vi",
    title: "Untitled VI",
    year: "2026",
    medium: "Pen and oil on paper",
    size: "31 × 38 cm",
    status: "Available",
    lede: "",
    views: [
      { src: "/works/paper-collar.webp", w: 1729, h: 2000, label: "The work" },
      { src: "/works/paper-pair.webp", w: 1729, h: 2000, label: "Framed, as a pair" },
    ],
  },
];

export const allWorks = [...works, ...papers];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
export const roman = (n: number) => ROMAN[n - 1] ?? String(n);

/** Where a work sits in the book: its plate number, its section and its neighbours. */
export function locate(slug: string) {
  const i = allWorks.findIndex((w) => w.slug === slug);
  if (i < 0) return null;
  const work = allWorks[i];
  const onPaper = i >= works.length;
  return {
    work,
    plate: roman(i + 1),
    onPaper,
    section: onPaper ? "Works on Paper" : "Plates",
    prev: allWorks[(i - 1 + allWorks.length) % allWorks.length],
    next: allWorks[(i + 1) % allWorks.length],
    total: allWorks.length,
  };
}

export const plateOf = (slug: string) => roman(allWorks.findIndex((w) => w.slug === slug) + 1);

export const process = [
  {
    n: "01",
    title: "The line",
    text: "Every portrait begins in pen. Thousands of hatched strokes build the head — the skin, the weight, the stillness — before any colour arrives.",
    img: { src: "/works/process-line.webp", w: 720, h: 1280 },
  },
  {
    n: "02",
    title: "The ground",
    text: "Oil comes in around the figure: flat fields, heavy impasto, cloth and light. The drawn skin is left to breathe against it.",
    img: { src: "/works/process-ground.webp", w: 720, h: 1280 },
  },
  {
    n: "03",
    title: "The finish",
    text: "Jewellery, highlights and the last turns of drapery. Drawing and painting settle into one surface.",
    img: { src: "/works/process-finish.webp", w: 720, h: 766 },
  },
];

export const faqs = [
  {
    q: "Are the works available to acquire?",
    a: "Selected canvases and the small works on paper are available. Send an enquiry naming the work and the studio will reply with availability and details.",
  },
  {
    q: "Do you take commissions?",
    a: "Yes — a limited number of private portrait commissions, including companions and family. Rockefeller’s Portrait was one. Share who or what you would like painted and the studio will discuss scale, timing and fees.",
  },
  {
    q: "What is the medium?",
    a: "Pen and oil — a hatched pen drawing for the skin and figure, built up with oil paint for the ground, cloth and light — on canvas, paper and, in earlier work, leather.",
  },
  {
    q: "Do you ship internationally?",
    a: "Works can be shipped. Packing and delivery are quoted separately, based on the size of the work and the destination.",
  },
];
