export type ModelCategorySlug = "metalni" | "sklapanje";

export type ModelAvailability = "available" | "inquiry" | "sold-out";

export type ModelVisualTone =
  | "silver"
  | "ember"
  | "midnight"
  | "champagne"
  | "heritage"
  | "circuit"
  | "studio"
  | "graphite";

export type KitDifficulty = "Pocetni" | "Srednji" | "Napredni";

export interface ModelCategoryDefinition {
  slug: ModelCategorySlug;
  href: `/modeli/${ModelCategorySlug}`;
  label: string;
  navLabel: string;
  heroEyebrow: string;
  heroTitle: string;
  heroBody: string;
  audienceLabel: string;
  audienceValue: string;
  focusLabel: string;
  focusValue: string;
  entryTitle: string;
  entryBody: string;
  entryHighlights: readonly [string, string, string];
  ctaLabel: string;
  standards: readonly [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
  ];
  footerTitle: string;
  footerBody: string;
}

interface BaseModelProduct {
  id: string;
  slug: string;
  name: string;
  category: ModelCategorySlug;
  scale: string;
  story: string;
  availability: ModelAvailability;
  visualTone: ModelVisualTone;
  featured?: boolean;
}

export interface MetalModelProduct extends BaseModelProduct {
  category: "metalni";
  brand: string;
  line: string;
  material: string;
  finishNote: string;
  collectorState: string;
  presentation: string;
}

export interface KitModelProduct extends BaseModelProduct {
  category: "sklapanje";
  manufacturer: string;
  difficulty: KitDifficulty;
  parts: number;
  paintProfile: string;
  buildFocus: string;
}

export type ModelProduct = MetalModelProduct | KitModelProduct;

export interface ModelAvailabilityContent {
  label: string;
  panelTitle: string;
  panelBody: string;
  ctaLabel: string;
  intakeCtaLabel: string;
  inquiryTitle: string;
  inquiryBody: string;
}

export interface ModelInquiryIntentOption {
  value: string;
  label: string;
  description: string;
}

export interface ModelInquiryAutoField {
  label: string;
  value: string;
}

export interface ModelInquiryExperienceOption {
  value: string;
  label: string;
}

export const MODEL_CATEGORY_ORDER = ["metalni", "sklapanje"] as const;

const MODEL_AVAILABILITY_CONTENT: Record<
  ModelAvailability,
  ModelAvailabilityContent
> = {
  available: {
    label: "Dostupno",
    panelTitle: "Komad je trenutno označen kao dostupan.",
    panelBody:
      "Sledeći korak nije checkout nego ručni inquiry za baš ovaj model. Time status ostaje pošten i ne glumimo stock sync koji ne postoji.",
    ctaLabel: "Pošalji upit za ovaj komad",
    intakeCtaLabel: "Pripremi upit za ovaj komad",
    inquiryTitle: "Ručno zatvaramo inquiry za komad koji je trenutno dostupan.",
    inquiryBody:
      "Ovde ostavljaš strukturisan inquiry za baš ovaj model. Posle toga ide pošten handoff ka postojećem Posterium kontakt kanalu, bez checkout glume.",
  },
  inquiry: {
    label: "Na upit",
    panelTitle: "Dostupnost proveravamo ručno.",
    panelBody:
      "Ovaj status znači da komad ne obećavamo automatski. Najpošteniji sledeći korak je proverа dostupnosti za baš taj model i skalu.",
    ctaLabel: "Proveri dostupnost",
    intakeCtaLabel: "Pripremi proveru dostupnosti",
    inquiryTitle: "Ovaj model ide kroz proveru dostupnosti.",
    inquiryBody:
      "Ovde pripremaš jasan brief za proveru dostupnosti. Posle toga inquiry ide ručno kroz postojeći Posterium kontakt kanal, bez instant purchase glume.",
  },
  "sold-out": {
    label: "Bez komada",
    panelTitle: "Trenutno nema aktivan komad.",
    panelBody:
      "Status ostaje vidljiv zato da ne glumimo dostupnost. Sledeći korak je interesovanje za povratak ili pitanje za sličan komad, ne lažni buy button.",
    ctaLabel: "Ostavi interesovanje",
    intakeCtaLabel: "Pripremi interesovanje",
    inquiryTitle: "Za ovaj model trenutno ne vodimo aktivan komad.",
    inquiryBody:
      "I dalje ima smisla da ostaviš interesovanje. Ovde prvo slažemo jasan brief, pa tek onda ide ručni handoff za isti model ili najbliži sledeći komad.",
  },
};

const METAL_INQUIRY_INTENT_OPTIONS: Record<
  ModelAvailability,
  readonly ModelInquiryIntentOption[]
> = {
  available: [
    {
      value: "exact-piece",
      label: "Zanima me baš ovaj komad.",
      description:
        "Želim potvrdu za konkretan model koji je trenutno označen kao dostupan.",
    },
    {
      value: "finish-check",
      label: "Treba mi potvrda stanja i finish-a.",
      description:
        "Važni su mi završna obrada, stanje komada i kako tačno izgleda finalni predmet.",
    },
    {
      value: "collector-fit",
      label: "Treba mi pomoć oko skale ili display fit-a.",
      description:
        "Pre slanja želim da proverim da li ovaj komad odgovara kolekciji ili prostoru.",
    },
  ],
  inquiry: [
    {
      value: "availability-check",
      label: "Proverite da li je komad aktivan.",
      description:
        "Treba mi ručna potvrda da li je ovaj model trenutno stvarno dostupan.",
    },
    {
      value: "finish-check",
      label: "Treba mi potvrda stanja i finish-a.",
      description:
        "Važni su mi detalj, završna obrada i ukupan utisak komada pre odluke.",
    },
    {
      value: "alternative-piece",
      label: "Ako nije aktivan, pošaljite sličan komad.",
      description:
        "Otvoren sam za najbliži sličan model u istom collector tonu ili skali.",
    },
  ],
  "sold-out": [
    {
      value: "same-model-return",
      label: "Javite mi ako se pojavi isti model.",
      description:
        "Najviše me zanima baš ovaj komad i želim signal ako se vrati u tok.",
    },
    {
      value: "alternative-piece",
      label: "Pošaljite sličan gotov model.",
      description:
        "Ako isti model nije realan, otvoren sam za najbliži sličan collector komad.",
    },
    {
      value: "collector-fit",
      label: "Treba mi pomoć oko slične skale ili pravca.",
      description:
        "Važan mi je karakter modela, pa želim dobar sledeći predlog umesto generičnog grida.",
    },
  ],
};

const KIT_INQUIRY_INTENT_OPTIONS: Record<
  ModelAvailability,
  readonly ModelInquiryIntentOption[]
> = {
  available: [
    {
      value: "exact-kit",
      label: "Zanima me baš ovaj kit.",
      description:
        "Želim da nastavim sa ovim konkretnim modelom za sklapanje, bez dodatnog lutanja.",
    },
    {
      value: "skill-fit",
      label: "Treba mi potvrda da li odgovara mom nivou.",
      description:
        "Važno mi je da li su težina, broj delova i ritam build-a dobar fit za mene.",
    },
    {
      value: "build-question",
      label: "Imam pitanje oko build-a ili farbanja.",
      description:
        "Pre odluke želim jasniji signal oko procesa, završne obrade ili potrebnog pristupa.",
    },
  ],
  inquiry: [
    {
      value: "availability-check",
      label: "Proverite da li je kit aktivan.",
      description:
        "Treba mi ručna potvrda da li je ovaj kit trenutno u realnom toku dostupnosti.",
    },
    {
      value: "skill-fit",
      label: "Treba mi potvrda da li odgovara mom nivou.",
      description:
        "Želim da proverim da li ovaj kit traži više iskustva nego što trenutno imam.",
    },
    {
      value: "build-question",
      label: "Imam pitanje oko build-a ili farbanja.",
      description:
        "Treba mi malo više konteksta oko procesa pre nego što nastavim dalje.",
    },
  ],
  "sold-out": [
    {
      value: "same-kit-return",
      label: "Javite mi ako se pojavi isti kit.",
      description:
        "Najviše me zanima baš ovaj kit i želim signal ako se vrati u tok.",
    },
    {
      value: "alternative-kit",
      label: "Pošaljite sličan kit za moj nivo.",
      description:
        "Ako ovaj nije realan, otvoren sam za sličan build koji bolje odgovara mom iskustvu.",
    },
    {
      value: "build-direction",
      label: "Treba mi sličan build pravac.",
      description:
        "Važan mi je tip build-a i želim sledeći dobar predlog, ne nasumičan kit.",
    },
  ],
};

export const KIT_INQUIRY_EXPERIENCE_OPTIONS = [
  { value: "first-kit", label: "Prvi kit ili tek ulazim." },
  { value: "some-builds", label: "Imam nekoliko buildova iza sebe." },
  { value: "experienced-builder", label: "Iskusniji sam i tražim ozbiljniji kit." },
] as const satisfies readonly ModelInquiryExperienceOption[];

export const MODEL_CATEGORIES: Record<ModelCategorySlug, ModelCategoryDefinition> =
  {
    metalni: {
      slug: "metalni",
      href: "/modeli/metalni",
      label: "Metalni modeli",
      navLabel: "Metalni",
      heroEyebrow: "Posterium · Metalni modeli",
      heroTitle: "Gotovi kolekcionarski modeli, spremni za vitrinu.",
      heroBody:
        "Ovde ulaziš kada tražiš finalni objekat: proporciju, završnu obradu i prisustvo na polici ili radnom stolu. Fokus je na gotovom komadu, ne na procesu sastavljanja.",
      audienceLabel: "Za koga je",
      audienceValue:
        "Za kolekcionara koji želi završen model sa jakim display karakterom.",
      focusLabel: "Kako se čita",
      focusValue:
        "Skala, obrada, stanje modela i ukupni utisak kada stoji sam u prostoru.",
      entryTitle: "Kada želiš gotov komad, krećeš ovde.",
      entryBody:
        "Metalni modeli nose finalnu siluetu odmah. Ne traže radni sto ni alat, nego dobru policu, mirno svetlo i oko za proporciju.",
      entryHighlights: [
        "Gotov model bez sklapanja",
        "Naglasak na završnoj obradi i prisustvu",
        "Prirodno mesto su vitrina, polica ili desk display",
      ],
      ctaLabel: "Otvori metalne modele",
      standards: [
        {
          label: "Skala",
          value: "Na karticama odmah stoji skala, jer ona menja osećaj prisustva.",
        },
        {
          label: "Obrada",
          value: "Završna boja, detalj i linija karoserije imaju prednost nad količinom teksta.",
        },
        {
          label: "Status",
          value: "Ručno zabeleženo stanje: dostupno, na upit ili privremeno bez komada.",
        },
      ],
      footerTitle: "Collector showroom, ne katalog bez lica.",
      footerBody:
        "Metalni modeli u Posterium tonu moraju da deluju kao pažljivo odabrani komadi, ne kao beskrajna lista SKU-ova. Zato je ritam tih, a objekat uvek u prvom planu.",
    },
    sklapanje: {
      slug: "sklapanje",
      href: "/modeli/sklapanje",
      label: "Modeli za sklapanje",
      navLabel: "Sklapanje",
      heroEyebrow: "Posterium · Modeli za sklapanje",
      heroTitle: "Kit modeli za one kojima je bitan i proces.",
      heroBody:
        "Ovde ne biraš samo finalni izgled, već i iskustvo rada: delove, složenost, farbanje i tempo sastavljanja. Ovo je proizvod za sto, alat i miran vikend.",
      audienceLabel: "Za koga je",
      audienceValue:
        "Za entuzijastu kome je važan put od sprue rama do finalnog modela.",
      focusLabel: "Kako se čita",
      focusValue:
        "Težina sklapanja, broj delova, potreba za farbanjem i karakter gradnje.",
      entryTitle: "Kada želiš da model prođe kroz tvoje ruke, krećeš ovde.",
      entryBody:
        "Kit modeli imaju drugačiji ritam. Kupovina nije kraj, nego početak rada: priprema, sklapanje, obrada i završni detalji koji daju lični pečat.",
      entryHighlights: [
        "Proces sklapanja je deo vrednosti",
        "Težina i broj delova menjaju izbor",
        "Farbanje i finalni finish nisu sporedna stvar",
      ],
      ctaLabel: "Otvori modele za sklapanje",
      standards: [
        {
          label: "Težina",
          value: "Pocetni, srednji i napredni nivo nisu dekoracija nego pravi signal pre izbora.",
        },
        {
          label: "Delovi",
          value: "Broj delova pomaže da odmah znaš da li model traži kratak ili ozbiljniji build.",
        },
        {
          label: "Farbanje",
          value: "Kartica jasno kaže da li komplet traži pun finishing pristup ili lakši ulaz.",
        },
      ],
      footerTitle: "Više studio sto nego shop polica.",
      footerBody:
        "Modeli za sklapanje ne smeju da deluju kao da su ista roba kao gotovi metalni komadi. Ovde je proces deo identiteta proizvoda i zato listing mora to da pokaže odmah.",
    },
  };

export const METAL_MODELS = [
  {
    id: "metalni-porsche-gt3rs-992",
    slug: "porsche-911-gt3-rs-992",
    category: "metalni",
    name: "Porsche 911 GT3 RS (992)",
    brand: "AUTOart",
    line: "Signature",
    scale: "1:18",
    material: "Die-cast metal body",
    finishNote: "Arctic grey sa crvenim akcentima",
    collectorState: "Fokus na stance-u, panel liniji i čistom display utisku",
    presentation: "Mirno studio postavljanje sa naglašenom siluetom",
    story:
      "Komad koji nosi preciznu siluetu i jasno prisustvo. Više vitrina i radni sto nego impulsna kupovina sa grid-a.",
    availability: "available",
    visualTone: "silver",
    featured: true,
  },
  {
    id: "metalni-bmw-e30-sportevo",
    slug: "bmw-m3-e30-sport-evolution",
    category: "metalni",
    name: "BMW M3 E30 Sport Evolution",
    brand: "Minichamps",
    line: "Collector Series",
    scale: "1:18",
    material: "Die-cast metal with painted trim",
    finishNote: "Jet black sa tanjim motorsport detaljima",
    collectorState: "Klasična proporcija i čista stance geometrija",
    presentation: "Tamniji desk display sa heritage tonom",
    story:
      "Za kolekciju koja traži prepoznatljivu siluetu bez viška buke. Model radi kada želiš miran, ozbiljan komad na polici.",
    availability: "inquiry",
    visualTone: "midnight",
    featured: true,
  },
  {
    id: "metalni-f40-lm",
    slug: "ferrari-f40-lm",
    category: "metalni",
    name: "Ferrari F40 LM",
    brand: "BBR",
    line: "Atelier",
    scale: "1:43",
    material: "High-density die-cast metal",
    finishNote: "Rosso corsa sa čistim motorsport kontrastom",
    collectorState: "Mala skala, visok display intenzitet",
    presentation: "Vitrina sa fokusom na boju i bočni profil",
    story:
      "Manja skala, ali jak karakter. Više komad za precizan pogled i dobru vitrinu nego za širok lifestyle set dressing.",
    availability: "sold-out",
    visualTone: "ember",
  },
  {
    id: "metalni-r34-z-tune",
    slug: "nissan-skyline-gtr-r34-z-tune",
    category: "metalni",
    name: "Nissan Skyline GT-R R34 Z-tune",
    brand: "Ignition Model",
    line: "Resin + Metal Detail",
    scale: "1:18",
    material: "Metal chassis sa finim trim detaljima",
    finishNote: "Pearl white sa grafitnim točkovima",
    collectorState: "Detalj i stance ispred agresivne prezentacije",
    presentation: "Čist policni kadar sa dosta negativnog prostora",
    story:
      "Moderniji japanski pravac u kom dominiraju stance i finish. U kolekciji radi kada želiš oštar, tih komad bez promo teatralnosti.",
    availability: "available",
    visualTone: "graphite",
  },
] as const satisfies readonly MetalModelProduct[];

export const KIT_MODELS = [
  {
    id: "kit-tamiya-porsche-rs",
    slug: "tamiya-porsche-911-carrera-rs",
    category: "sklapanje",
    name: "Porsche 911 Carrera RS 2.7",
    manufacturer: "Tamiya",
    difficulty: "Srednji",
    parts: 132,
    scale: "1:24",
    paintProfile: "Trazi farbanje karoserije i finu završnu obradu",
    buildFocus: "Čist body fit, dekali i tanji završni detalji",
    story:
      "Kit za build koji traži mirnu ruku i dobar osećaj za završni ton. Dovoljno pristupačan da ne odbije, ali dovoljno precizan da ostane zanimljiv.",
    availability: "available",
    visualTone: "champagne",
    featured: true,
  },
  {
    id: "kit-aoshima-r32-group-a",
    slug: "aoshima-r32-group-a",
    category: "sklapanje",
    name: "Nissan Skyline GT-R R32 Group A",
    manufacturer: "Aoshima",
    difficulty: "Napredni",
    parts: 184,
    scale: "1:24",
    paintProfile: "Pun finishing pristup sa više maskiranja i dekala",
    buildFocus: "Motorsport detalj, stance i precizan livery tempo",
    story:
      "Ozbiljniji kit za one koji žele ceo build ritual, ne samo brzi final. Više studio sto i alat, manje instant satisfakcija.",
    availability: "inquiry",
    visualTone: "circuit",
    featured: true,
  },
  {
    id: "kit-fujimi-rx7-spirit-r",
    slug: "fujimi-rx7-spirit-r",
    category: "sklapanje",
    name: "Mazda RX-7 Spirit R",
    manufacturer: "Fujimi",
    difficulty: "Srednji",
    parts: 118,
    scale: "1:24",
    paintProfile: "Lagani ulaz u farbanje sa čistom površinom karoserije",
    buildFocus: "Silueta, točkovi i finalni finishing linija",
    story:
      "Dobar izbor kada želiš japanski coupe build koji ostaje elegantan i bez previše haosa na stolu. Naglasak je na proporciji i finalnoj površini.",
    availability: "available",
    visualTone: "studio",
  },
  {
    id: "kit-hasegawa-peugeot-206-wrc",
    slug: "hasegawa-peugeot-206-wrc",
    category: "sklapanje",
    name: "Peugeot 206 WRC",
    manufacturer: "Hasegawa",
    difficulty: "Pocetni",
    parts: 96,
    scale: "1:24",
    paintProfile: "Lakši ulaz sa manjim brojem kritičnih koraka",
    buildFocus: "Osnovni rally build sa čistim napretkom kroz faze",
    story:
      "Za ulaz u kit pravac bez osećaja da odmah moraš na duboki kraj. Dobar tempo za prvi ili opušteniji weekend build.",
    availability: "available",
    visualTone: "heritage",
  },
] as const satisfies readonly KitModelProduct[];

const CATEGORY_PRODUCTS = {
  metalni: METAL_MODELS,
  sklapanje: KIT_MODELS,
} as const;

export function getModelsByCategory(category: ModelCategorySlug) {
  return CATEGORY_PRODUCTS[category];
}

export function getAllModelProducts(): readonly ModelProduct[] {
  return [...CATEGORY_PRODUCTS.metalni, ...CATEGORY_PRODUCTS.sklapanje];
}

export function getFeaturedModelsByCategory(category: ModelCategorySlug) {
  return getModelsByCategory(category).filter(
    (product) => "featured" in product && product.featured,
  );
}

export function getModelByCategoryAndSlug(
  category: "metalni",
  slug: string,
): MetalModelProduct | undefined;
export function getModelByCategoryAndSlug(
  category: "sklapanje",
  slug: string,
): KitModelProduct | undefined;
export function getModelByCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string,
): ModelProduct | undefined;
export function getModelByCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string,
): ModelProduct | undefined {
  return getModelsByCategory(category).find((product) => product.slug === slug);
}

export function getModelHref(product: ModelProduct) {
  return `/modeli/${product.category}/${product.slug}` as const;
}

export function getModelInquiryHref(product: ModelProduct) {
  return `/modeli/upit/${product.category}/${product.slug}` as const;
}

export function getAvailabilityContent(availability: ModelAvailability) {
  return MODEL_AVAILABILITY_CONTENT[availability];
}

export function getModelInquiryIntentOptions(product: ModelProduct) {
  if (product.category === "metalni") {
    return METAL_INQUIRY_INTENT_OPTIONS[product.availability];
  }

  return KIT_INQUIRY_INTENT_OPTIONS[product.availability];
}

export function getModelInquiryAutoFields(
  product: ModelProduct,
): readonly ModelInquiryAutoField[] {
  const sharedFields = [
    { label: "Model", value: product.name },
    { label: "Kategorija", value: MODEL_CATEGORIES[product.category].label },
    { label: "Status", value: getAvailabilityContent(product.availability).label },
    { label: "Skala", value: product.scale },
  ];

  if (product.category === "metalni") {
    return [
      ...sharedFields,
      { label: "Brand", value: product.brand },
      { label: "Line", value: product.line },
      { label: "Materijal", value: product.material },
      { label: "Finish", value: product.finishNote },
    ] as const;
  }

  return [
    ...sharedFields,
    { label: "Proizvođač", value: product.manufacturer },
    { label: "Težina", value: product.difficulty },
    { label: "Delovi", value: `${product.parts} komada` },
    { label: "Farbanje", value: product.paintProfile },
  ] as const;
}
