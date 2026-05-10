import {
  POSTER_HOME_STYLE_ANCHORS,
  type PosterHomeStyleAnchor,
} from "@/components/poster-world/home/assets";

export const POSTER_START_ROUTE = "/get-started";
export const POSTER_START_ALIAS_ROUTE = "/kreni";
export const POSTER_ORDER_ROUTE = "/posteri/napravi";
export const POSTER_PRODUCT_ROUTE_BASE = "/products";

const POSTER_LIVE_START_ROUTE = "https://posteriumin.com/pages/get-started";

export type PosterDesignSlug =
  | "design-01"
  | "design-02"
  | "design-03"
  | "design-04"
  | "design-05"
  | "design-06"
  | "design-07"
  | "custom";

export type PosterProductSlug =
  | "rising-sun"
  | "timeless-legacy-1"
  | "engineering-icon-copy"
  | "engineering-icon"
  | "pure-performance-1"
  | "rally-heritage-1"
  | "urban-street-legend-1";

export type PosterProductTypeValue = "digital" | "physical";
export type PosterDigitalMarketValue = "balkan" | "worldwide";
export type PosterMaterialValue =
  | "vinyl"
  | "vinyl-framed"
  | "shallow-frame"
  | "deep-frame";
export type PosterSizeValue =
  | "20x30"
  | "30x45"
  | "40x60"
  | "50x75"
  | "60x90";
export type PosterCurrencyCode = "RSD" | "USD";
export type PosterOrderRegionValue = "outside_ex_yu" | "ex_yu";
export type PosterOfferTypeValue = "digital" | "print_ex_yu";
export type PosterDigitalTierValue = "standard" | "plus" | "premium";
export type PosterPrintOptionValue =
  | "rolled-40x60"
  | "shallow-frame-40x60"
  | "deep-frame-40x60"
  | "large-format-request";

export interface PosterMoney {
  amount: number;
  currency: PosterCurrencyCode;
}

export interface PosterProductOption<TValue extends string = string> {
  value: TValue;
  label: string;
  note: string;
  enabled?: boolean;
  hidden?: boolean;
}

export interface PosterProductHighlight {
  label: string;
  value: string;
}

export interface PosterProductEducationMedia {
  src: string;
  alt: string;
  format: "mp4" | "webm" | "gif";
  poster?: string;
}

export interface PosterProductConfig {
  id: string;
  productSlug: PosterProductSlug;
  designSlug: Exclude<PosterDesignSlug, "custom">;
  title: string;
  eyebrow: string;
  image: PosterHomeStyleAnchor;
  gridDescription: string;
  shortStory: string;
  price: string;
  priceNote: string;
  highlights: readonly PosterProductHighlight[];
  photoGuideHint: string;
  educationMedia?: PosterProductEducationMedia;
  productTypes: readonly PosterProductOption<PosterProductTypeValue>[];
  materialOptions: readonly PosterProductOption<PosterMaterialValue>[];
  sizeOptions: readonly PosterProductOption<PosterSizeValue>[];
}

export interface PosterDesignChoice {
  title: string;
  slug: PosterDesignSlug;
  image: PosterHomeStyleAnchor | null;
  description: string;
  href: string;
  buttonLabel: string;
  variant?: "custom";
}

export interface PosterDigitalTierOption {
  value: PosterDigitalTierValue;
  label: string;
  shortLabel: string;
  price: PosterMoney;
  features: readonly string[];
}

export interface PosterPrintOption {
  value: PosterPrintOptionValue;
  label: string;
  note: string;
  price: PosterMoney | null;
  material: PosterMaterialValue | null;
  size: PosterSizeValue | null;
}

export interface PosterCountryOption {
  value: string;
  label: string;
  status: "available" | "manual_review";
}

const DEFAULT_PRODUCT_TYPES = [
  {
    value: "digital",
    label: "Digitalni poster",
    note: "Digitalna verzija spremna za isporuku worldwide, bez izbora rama i dimenzije.",
  },
  {
    value: "physical",
    label: "Fizički poster",
    note: "Štampani poster za Balkan, sa dodatnim izborom formata i tipa završne izvedbe.",
  },
] as const satisfies readonly PosterProductOption<PosterProductTypeValue>[];

const DEFAULT_MATERIAL_OPTIONS = [
  {
    value: "vinyl",
    label: "Vinil (bez rama)",
    note: "Najčistiji ulaz za fizički poster kada želiš samostalno kačenje ili sopstveni ram.",
  },
  {
    value: "vinyl-framed",
    label: "Vinil sa ramom",
    note: "Opcija je privremeno sakrivena dok ne potvrdimo tačnu cenu sa dobavljačem.",
    hidden: true,
    enabled: false,
  },
  {
    value: "shallow-frame",
    label: "Plitki ram",
    note: "Mirniji, tanji zidni izgled koji drži fokus na samom posteru.",
  },
  {
    value: "deep-frame",
    label: "Duboki ram",
    note: "Naglašeniji zidni komad sa jačim prisustvom i punijim okvirom.",
  },
] as const satisfies readonly PosterProductOption<PosterMaterialValue>[];

const DEFAULT_SIZE_OPTIONS = [
  {
    value: "20x30",
    label: "20 × 30 cm",
    note: "Najmanji fizički format za kompaktniji zid ili policu.",
  },
  {
    value: "30x45",
    label: "30 × 45 cm",
    note: "Uravnotežen format za manji, ali i dalje jasan zidni komad.",
  },
  {
    value: "40x60",
    label: "40 × 60 cm",
    note: "Klasična srednja mera koja lako nosi detalje i prisustvo na zidu.",
  },
  {
    value: "50x75",
    label: "50 × 75 cm",
    note: "Veći format za izraženiji Posterium utisak u enterijeru.",
  },
  {
    value: "60x90",
    label: "60 × 90 cm",
    note: "Najveći fizički format za jači statement i punu prisutnost.",
  },
] as const satisfies readonly PosterProductOption<PosterSizeValue>[];

export const POSTER_DIGITAL_PRICES = {
  balkan: {
    amount: 1000,
    currency: "RSD",
  },
  worldwide: {
    amount: 10,
    currency: "USD",
  },
} as const satisfies Record<PosterDigitalMarketValue, PosterMoney>;

export const POSTER_DIGITAL_TIER_OPTIONS = [
  {
    value: "standard",
    label: "Standard Digital",
    shortLabel: "Standard",
    price: { amount: 29, currency: "USD" },
    features: [
      "1 custom poster design",
      "1 print-ready PDF",
      "1 size version",
      "1 free minor revision",
    ],
  },
  {
    value: "plus",
    label: "Plus Digital / Print-ready Kit",
    shortLabel: "Plus",
    price: { amount: 49, currency: "USD" },
    features: [
      "Everything in Standard",
      "PDF + PNG",
      "3 size versions",
      "Basic print guide",
      "Social media version",
      "2 free minor revisions",
    ],
  },
  {
    value: "premium",
    label: "Premium Digital",
    shortLabel: "Premium",
    price: { amount: 89, currency: "USD" },
    features: [
      "Everything in Plus",
      "PDF + PNG + TIFF",
      "Multiple size versions",
      "Advanced print kit",
      "2 style directions",
      "Priority preview",
      "3 revisions",
    ],
  },
] as const satisfies readonly PosterDigitalTierOption[];

export const POSTER_EX_YU_COUNTRY_OPTIONS = [
  { value: "serbia", label: "Serbia", status: "available" },
  {
    value: "bosnia-and-herzegovina",
    label: "Bosnia and Herzegovina",
    status: "available",
  },
  { value: "croatia", label: "Croatia", status: "available" },
  { value: "montenegro", label: "Montenegro", status: "available" },
  { value: "slovenia", label: "Slovenia", status: "available" },
  {
    value: "north-macedonia",
    label: "North Macedonia",
    status: "available",
  },
  { value: "kosovo", label: "Kosovo (manual review)", status: "manual_review" },
] as const satisfies readonly PosterCountryOption[];

export const POSTER_EX_YU_PRINT_OPTIONS = [
  {
    value: "rolled-40x60",
    label: "Rolled poster 40x60",
    note: "Rolled/vinyl poster without frame.",
    price: { amount: 4740, currency: "RSD" },
    material: "vinyl",
    size: "40x60",
  },
  {
    value: "shallow-frame-40x60",
    label: "Shallow frame 40x60",
    note: "Framed 40x60 poster with a clean, ready-to-hang finish.",
    price: { amount: 4990, currency: "RSD" },
    material: "shallow-frame",
    size: "40x60",
  },
  {
    value: "deep-frame-40x60",
    label: "Deep frame 40x60",
    note: "Premium framed option.",
    price: { amount: 6910, currency: "RSD" },
    material: "deep-frame",
    size: "40x60",
  },
  {
    value: "large-format-request",
    label: "Large format",
    note: "60x90 and larger formats are quoted after production cost review.",
    price: null,
    material: null,
    size: null,
  },
] as const satisfies readonly PosterPrintOption[];

export const POSTER_PHYSICAL_PRICE_MATRIX = {
  vinyl: {
    enabled: true,
    hidden: false,
    prices: {
      "20x30": 2000,
      "30x45": 3010,
      "40x60": 4740,
      "50x75": 5670,
      "60x90": 7300,
    },
  },
  "vinyl-framed": {
    enabled: false,
    hidden: true,
    prices: {
      "20x30": null,
      "30x45": null,
      "40x60": null,
      "50x75": null,
      "60x90": null,
    },
  },
  "shallow-frame": {
    enabled: true,
    hidden: false,
    prices: {
      "20x30": 2390,
      "30x45": 3590,
      "40x60": 4990,
      "50x75": 6690,
      "60x90": 8590,
    },
  },
  "deep-frame": {
    enabled: true,
    hidden: false,
    prices: {
      "20x30": 2990,
      "30x45": 4490,
      "40x60": 6990,
      "50x75": 8290,
      "60x90": 10490,
    },
  },
} as const satisfies Record<
  PosterMaterialValue,
  {
    enabled: boolean;
    hidden: boolean;
    prices: Record<PosterSizeValue, number | null>;
  }
>;

export const POSTER_PRODUCT_PAGES = [
  {
    id: "poster-rising-sun",
    productSlug: "rising-sun",
    designSlug: "design-01",
    title: "Rising Sun",
    eyebrow: "Posterium dizajn 01",
    image: POSTER_HOME_STYLE_ANCHORS.bmwM3,
    gridDescription:
      "Za kadar u kom auto nosi prvi pogled. Čist raspored i snažan prvi utisak daju posteru uredan, premium ton.",
    shortStory:
      "Rising Sun je čist editorial pravac koji auto drži u centru i ostavlja dovoljno vazduha da linije, proporcije i detalji deluju skupo i jasno na zidu.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "moderne siluete i kadar u kom auto odmah nosi prvi utisak",
      },
      {
        label: "Utisak",
        value: "čist, premium i fokusiran poster bez viška buke",
      },
      {
        label: "Preporuka",
        value: "ako želiš da automobil ostane glavni junak kompozicije",
      },
    ],
    photoGuideHint:
      "Najlepše legne kada pošalješ kadar sa jasnim profilom auta i dovoljno prostora oko karoserije.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-timeless-legacy-1",
    productSlug: "timeless-legacy-1",
    designSlug: "design-02",
    title: "Timeless Legacy",
    eyebrow: "Posterium dizajn 02",
    image: POSTER_HOME_STYLE_ANCHORS.ferrariF40,
    gridDescription:
      "Za zid koji traži i auto i detalje. Model, brojke i ritam dobijaju više prostora, a auto ostaje glavni fokus.",
    shortStory:
      "Timeless Legacy daje više mesta specifikacijama, tekstu i ritmu rasporeda, ali auto i dalje ostaje centralna tačka celog printa.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "ikonične automobile sa jakom pričom i detaljima koje želiš da sačuvaš",
      },
      {
        label: "Utisak",
        value: "heritage editorial sloj sa više informacija u kadru",
      },
      {
        label: "Preporuka",
        value: "ako želiš da poster nosi i emociju i konkretne podatke o autu",
      },
    ],
    photoGuideHint:
      "Dobro radi i sa jačim front ili tri-četvrt kadrom, posebno kada želiš da sačuvamo više detalja i teksta.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-engineering-icon-copy",
    productSlug: "engineering-icon-copy",
    designSlug: "design-03",
    title: "New Age Perfectionists",
    eyebrow: "Posterium dizajn 03",
    image: POSTER_HOME_STYLE_ANCHORS.bmwE36,
    gridDescription:
      "Za poster sa više priče u jednom kadru. Dodatni vizuali i slojevi daju radu jače prisustvo u prostoru.",
    shortStory:
      "New Age Perfectionists je slojevitiji pravac za one koji žele više vizuala, jači ritam i osećaj da poster priča širu priču oko automobila.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "buildove, project aute i priče koje traže više jednog vizuelnog sloja",
      },
      {
        label: "Utisak",
        value: "dinamičan, slojevit i prisutniji poster na zidu",
      },
      {
        label: "Preporuka",
        value: "ako želiš više energije i više grafičke priče u finalu",
      },
    ],
    photoGuideHint:
      "Pomaže kada imaš više od jedne reference, jer ovaj pravac prirodno nosi dodatne slojeve i vizuale.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-engineering-icon",
    productSlug: "engineering-icon",
    designSlug: "design-04",
    title: "Engineering Icon",
    eyebrow: "Posterium dizajn 04",
    image: POSTER_HOME_STYLE_ANCHORS.audiRs6,
    gridDescription:
      "Za automobile koji traže mirniji, skuplji ton. Više vazduha, čist kontrast i zreliji editorial utisak.",
    shortStory:
      "Engineering Icon spušta tenziju i diže osećaj preciznosti, vazduha i skupljeg editorial tona koji odlično radi za ozbiljnije automobile.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "mirnije, snažne automobile koji nose autoritet bez viška grafike",
      },
      {
        label: "Utisak",
        value: "zreliji, smireniji i skuplji editorial final",
      },
      {
        label: "Preporuka",
        value: "ako želiš čist luksuzniji ton umesto agresivnijeg street izraza",
      },
    ],
    photoGuideHint:
      "Najviše dobija iz čiste, dobro osvetljene fotografije sa jasnim konturama i bez previše distrakcija oko auta.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-pure-performance-1",
    productSlug: "pure-performance-1",
    designSlug: "design-05",
    title: "Pure Performance",
    eyebrow: "Posterium dizajn 05",
    image: POSTER_HOME_STYLE_ANCHORS.toyotaSupra,
    gridDescription:
      "Za uredan, moderan poster sa manje buke. Auto ostaje u prvom planu, a kompozicija deluje precizno i smireno.",
    shortStory:
      "Pure Performance je moderan, uredan i vrlo fokusiran pravac u kom poster deluje precizno, brzo i bez suvišnog dekorativnog sloja.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "sportske aute i kadrove koji već imaju prirodnu energiju",
      },
      {
        label: "Utisak",
        value: "moderan, precizan i čist poster koji lako ulazi u savremen prostor",
      },
      {
        label: "Preporuka",
        value: "ako želiš manje buke, a više jasnog vizuelnog fokusa",
      },
    ],
    photoGuideHint:
      "Odlično prima bočne i tri-četvrt kadrove sa dobrim svetlom i čitljivim kontrastom između auta i pozadine.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-rally-heritage-1",
    productSlug: "rally-heritage-1",
    designSlug: "design-06",
    title: "Rally Heritage",
    eyebrow: "Posterium dizajn 06",
    image: POSTER_HOME_STYLE_ANCHORS.nissanSkyline,
    gridDescription:
      "Za tamniji, energičniji pravac. Jači kontrasti i noćni ton daju posteru više tenzije i uličnog naboja.",
    shortStory:
      "Rally Heritage nosi tamniji, življi i napetiji ton sa više kontrasta, pa prostor odmah dobija osećaj energije, brzine i ulične priče.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "auta sa karakterom, jačim stavom i kadrove koji već imaju energiju",
      },
      {
        label: "Utisak",
        value: "tamni street ton, više tenzije i jači kontrast na zidu",
      },
      {
        label: "Preporuka",
        value: "ako želiš da poster bude izraženiji i manje tih u prostoru",
      },
    ],
    photoGuideHint:
      "Dobro trpi i tamnije reference, ali najbolji rezultat daje kadar gde su auto i ključne linije ipak jasno čitljivi.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
  {
    id: "poster-urban-street-legend-1",
    productSlug: "urban-street-legend-1",
    designSlug: "design-07",
    title: "Urban Street Legend",
    eyebrow: "Posterium dizajn 07",
    image: POSTER_HOME_STYLE_ANCHORS.volkswagenGolf,
    gridDescription:
      "Za auto koji želiš da pretvoriš u lični komad. Topliji raspored i jasna hijerarhija daju posteru karakter.",
    shortStory:
      "Urban Street Legend je topliji i ličniji pravac koji lako pretvara automobil u komad sa stavom, sećanjem i urbanim identitetom.",
    price: "Od 4.990 RSD",
    priceNote:
      "Finalna cena zavisi od tipa proizvoda, materijala i dimenzije koje izabereš.",
    highlights: [
      {
        label: "Najbolje radi za",
        value: "lične projekte, daily aute i buildove sa puno karaktera",
      },
      {
        label: "Utisak",
        value: "topliji, ličniji i urbaniji poster sa jasnim identitetom",
      },
      {
        label: "Preporuka",
        value: "ako želiš da poster deluje više kao tvoj komad nego kao generički print",
      },
    ],
    photoGuideHint:
      "Najlepše radi kada kadar zadrži i stav automobila i deo atmosfere oko njega, bez gušenja glavnog subjekta.",
    productTypes: DEFAULT_PRODUCT_TYPES,
    materialOptions: DEFAULT_MATERIAL_OPTIONS,
    sizeOptions: DEFAULT_SIZE_OPTIONS,
  },
] as const satisfies readonly PosterProductConfig[];

function createDesignChoice(product: PosterProductConfig): PosterDesignChoice {
  return {
    title: product.title,
    slug: product.designSlug,
    image: product.image,
    description: product.gridDescription,
    href: buildPosterProductHref(product.productSlug),
    buttonLabel: "Izaberi ovaj dizajn",
  };
}

const posterDesignChoices = POSTER_PRODUCT_PAGES.map(createDesignChoice);

export const POSTER_DESIGN_CHOICES: readonly PosterDesignChoice[] = [
  posterDesignChoices[0]!,
  {
    title: "Želim nešto drugačije",
    slug: "custom",
    image: null,
    description:
      "Ako nijedan prikazani stil nije ono što tražiš, pošalji nam svoju ideju, primer dizajna ili slike inspiracije.",
    href: buildPosterOrderHref("custom"),
    buttonLabel: "Pošalji ideju",
    variant: "custom",
  },
  ...posterDesignChoices.slice(1),
] as const;

export function buildPosterProductHref(slug: PosterProductSlug) {
  return `${POSTER_PRODUCT_ROUTE_BASE}/${slug}`;
}

export function getPosterProductBySlug(
  value: string | string[] | null | undefined,
) {
  const normalized = Array.isArray(value) ? value[0] : value;

  if (!normalized) return null;

  return (
    POSTER_PRODUCT_PAGES.find((product) => product.productSlug === normalized) ??
    null
  );
}

export function getPosterProductByDesignSlug(
  value: string | string[] | null | undefined,
) {
  const normalized = Array.isArray(value) ? value[0] : value;

  if (!normalized) return null;

  return (
    POSTER_PRODUCT_PAGES.find((product) => product.designSlug === normalized) ??
    null
  );
}

export function getPosterDesignChoice(
  value: string | string[] | null | undefined,
) {
  const normalized = Array.isArray(value) ? value[0] : value;

  if (!normalized) return null;

  return (
    POSTER_DESIGN_CHOICES.find((choice) => choice.slug === normalized) ?? null
  );
}

export function buildPosterOrderHref(
  slug: PosterDesignSlug,
  extraParams?: Record<string, string | number | null | undefined>,
) {
  const params = new URLSearchParams({ design: slug });

  if (extraParams) {
    Object.entries(extraParams).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") return;
      params.set(key, String(value));
    });
  }

  return `${POSTER_ORDER_ROUTE}?${params.toString()}`;
}

export function buildLivePosterStartHref(slug?: PosterDesignSlug | null) {
  if (!slug) return POSTER_LIVE_START_ROUTE;

  const params = new URLSearchParams({ design: slug });
  return `${POSTER_LIVE_START_ROUTE}?${params.toString()}`;
}
