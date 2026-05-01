import type { ModelVisualTone } from "@/content/models";

// ─── surface gradient map (mirrors ModelStage) ────────────────────────────
export const SURFACE_TONES: Record<ModelVisualTone, string> = {
  silver:
    "bg-[radial-gradient(circle_at_18%_12%,rgb(255_255_255_/_0.18),transparent_24%),linear-gradient(160deg,#2f3740_0%,#1a2027_54%,#101319_100%)]",
  ember:
    "bg-[radial-gradient(circle_at_78%_18%,rgb(255_188_160_/_0.18),transparent_28%),linear-gradient(160deg,#44211b_0%,#271414_48%,#140d10_100%)]",
  midnight:
    "bg-[radial-gradient(circle_at_18%_10%,rgb(203_216_240_/_0.12),transparent_22%),linear-gradient(160deg,#1d2631_0%,#121820_50%,#0d1014_100%)]",
  champagne:
    "bg-[radial-gradient(circle_at_76%_18%,rgb(255_233_191_/_0.14),transparent_28%),linear-gradient(160deg,#4a4031_0%,#2d241d_54%,#171411_100%)]",
  heritage:
    "bg-[radial-gradient(circle_at_22%_16%,rgb(255_214_182_/_0.12),transparent_24%),linear-gradient(160deg,#3f3328_0%,#2a221a_52%,#171310_100%)]",
  circuit:
    "bg-[radial-gradient(circle_at_22%_12%,rgb(185_225_255_/_0.12),transparent_24%),linear-gradient(160deg,#223647_0%,#15212d_52%,#0d1319_100%)]",
  studio:
    "bg-[radial-gradient(circle_at_74%_18%,rgb(255_255_255_/_0.12),transparent_24%),linear-gradient(160deg,#34373b_0%,#23262b_54%,#131417_100%)]",
  graphite:
    "bg-[radial-gradient(circle_at_74%_16%,rgb(255_255_255_/_0.08),transparent_24%),linear-gradient(160deg,#2c3036_0%,#1a1e23_56%,#0f1115_100%)]",
};

// ─── featured products (static landing grid) ──────────────────────────────
export interface FeaturedItem {
  name: string;
  meta: string;
  price: string;
  preorder?: boolean;
  visualTone: ModelVisualTone;
}

export const FEATURED_ITEMS: FeaturedItem[] = [
  {
    name: "BMW M2 M Performance Toronto Red 2023",
    meta: "1:43 · Solido",
    price: "2.990,00 RSD",
    visualTone: "ember",
  },
  {
    name: "BMW Alpina E30 B6 – Brilliant Red – 1990",
    meta: "1:43 · Solido",
    price: "2.990,00 RSD",
    visualTone: "midnight",
  },
  {
    name: "BMW M5 E39 – Silver Water Blue – 2000",
    meta: "1:43 · Solido",
    price: "2.990,00 RSD",
    visualTone: "silver",
  },
  {
    name: "Lamborghini Aventador SVJ 63 – Blue Aegir",
    meta: "1:64 · Mini GT",
    price: "1.590,00 RSD",
    visualTone: "circuit",
  },
  {
    name: "Audi RS6 Black",
    meta: "1:64 · Mini GT",
    price: "3.000,00 RSD",
    preorder: true,
    visualTone: "graphite",
  },
  {
    name: "Nissan Skyline R34",
    meta: "1:64 · Mini GT",
    price: "3.000,00 RSD",
    preorder: true,
    visualTone: "studio",
  },
  {
    name: "Porsche GT3RS – White",
    meta: "1:64 · Mini GT",
    price: "3.000,00 RSD",
    preorder: true,
    visualTone: "silver",
  },
  {
    name: "Porsche GT3RS – Silver",
    meta: "1:64 · Mini GT",
    price: "3.000,00 RSD",
    preorder: true,
    visualTone: "champagne",
  },
];

// ─── scale picker cards ────────────────────────────────────────────────────
export interface ScaleCard {
  scale: string;
  badge: string;
  description: string;
  href: string;
  visualTone: ModelVisualTone;
}

export const SCALE_CARDS: ScaleCard[] = [
  {
    scale: "1:18",
    badge: "Najtraženije",
    description: "Veliki format, svaki detalj vidljiv. Idealan za vitrinu.",
    href: "/modeli/metalni",
    visualTone: "silver",
  },
  {
    scale: "1:43",
    badge: "Najtraženije",
    description: "Kompaktni modeli, idealni za kolekciju i poklon.",
    href: "/modeli/metalni",
    visualTone: "midnight",
  },
  {
    scale: "1:64",
    badge: "Najtraženije",
    description: "Mini format, bogat izbor poznatih automobila.",
    href: "/modeli/metalni",
    visualTone: "graphite",
  },
];

// ─── category cards ────────────────────────────────────────────────────────
export interface CategoryCard {
  emoji: string;
  title: string;
  count: number;
  href: string;
  accentFrom: string;
  accentTo: string;
}

export const CATEGORIES: CategoryCard[] = [
  {
    emoji: "🇺🇸",
    title: "Muscle / US Cars",
    count: 1,
    href: "/modeli/metalni",
    accentFrom: "#3a1f0f",
    accentTo: "#1a0e07",
  },
  {
    emoji: "🏎️",
    title: "Supercars",
    count: 3,
    href: "/modeli/metalni",
    accentFrom: "#1f1a30",
    accentTo: "#0e0c1a",
  },
  {
    emoji: "🚙",
    title: "SUV & Off-road",
    count: 2,
    href: "/modeli/metalni",
    accentFrom: "#0f2015",
    accentTo: "#080f0a",
  },
  {
    emoji: "🚚",
    title: "Truck",
    count: 1,
    href: "/modeli/metalni",
    accentFrom: "#1c1c1c",
    accentTo: "#0d0d0d",
  },
];

// ─── FAQ items ────────────────────────────────────────────────────────────
export interface FaqItem {
  question: string;
  answer: string;
}

export const MODELS_FAQ: FaqItem[] = [
  {
    question: "Da li su modeli metalni ili plastični?",
    answer:
      "Svi kolekcionarski die-cast modeli su izrađeni od livenog metala sa plastičnim i metalnim detaljima. Modeli na sklapanje su visokokvalitetni plastični kitovi koji se sklapaju i farbaju po izboru.",
  },
  {
    question: "Koje razmere su dostupne?",
    answer:
      "Za kolekcionarske metalne modele nudimo razmere 1:18, 1:43 i 1:64. Za modele na sklapanje dostupna je uglavnom razmera 1:24. Razmera je uvek navedena direktno na kartici svakog modela.",
  },
  {
    question: "Šta znači \"Poruči unapred\"?",
    answer:
      "Poruči unapred znači da model trenutno nije na stanju, ali možeš da rezervišeš komad. Javljamo se čim model stigne — sa potvrdom dostupnosti i detaljima isporuke, bez automatskog plaćanja.",
  },
  {
    question: "Da li modeli imaju otvaranja?",
    answer:
      "Zavisi od brenda i linije. Kod AUTOart Signature modela otvaraju se vrata, hauba i gepek. Kod 1:64 modela uglavnom nema otvaranja. Svaki model ima navedene detalje u opisu na kartici.",
  },
  {
    question: "Da li je model na sklapanje dobar poklon?",
    answer:
      "Da, uz jednu napomenu: treba imati u vidu nivo iskustva primaoca. Početni kitovi su odlični za neiskusne, dok napredniji kitovi traže više vremena i alata. Nivo je uvek naznačen u opisu.",
  },
  {
    question: "Gde šaljete i koliko traje isporuka?",
    answer:
      "Šaljemo po celoj Srbiji i regionu. Vreme isporuke je obično 2–5 radnih dana. Svaki paket je bezbedno upakovan da model stigne u savršenom stanju. Za sve detalje kontaktirajte nas direktno.",
  },
];
