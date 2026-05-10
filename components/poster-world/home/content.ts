import {
  POSTER_HOME_PROOF_ASSETS,
  POSTER_HOME_STYLE_ANCHORS,
  type PosterHomeProofAsset,
  type PosterHomeStyleAnchor,
} from "./assets";
import { POSTER_ORDER_ROUTE, POSTER_START_ROUTE } from "@/lib/poster-start";

interface PosterStyleDirectionBase {
  eyebrow: string;
  tag: string;
  title: string;
  body: string;
  meta: string;
  tone: "warm" | "cool" | "dark";
  featured?: boolean;
}

export type PosterStyleDirection =
  | (PosterStyleDirectionBase & {
      kind: "asset";
      asset: PosterHomeStyleAnchor;
    })
  | (PosterStyleDirectionBase & {
      kind: "concept";
    });

interface PosterProofCardBase {
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
}

export type PosterProofCard =
  | (PosterProofCardBase & {
      kind: "image";
      asset: PosterHomeProofAsset;
    })
  | (PosterProofCardBase & {
      kind: "text";
    })
  | (PosterProofCardBase & {
      kind: "revisions";
      assets: readonly PosterHomeProofAsset[];
    });

export interface PosterFaqItem {
  question: string;
  answer: string;
  note: string;
}

export interface PosterBrandPoint {
  eyebrow: string;
  title: string;
  body: string;
}

export const HERO_PROOF_ITEMS = [
  "Jedna fotografija ili tačan model auta",
  "Pregled pre završne štampe",
  "Ručne dorade pre finala",
] as const;

export const STYLE_DIRECTIONS: readonly PosterStyleDirection[] = [
  {
    kind: "asset",
    eyebrow: "Pravac 01",
    tag: "Auto u prvom planu",
    title: "Poster sa čistim fokusom.",
    body:
      "Kada želiš da auto nosi prvi pogled: čist kadar, jak stav i Posterium rezultat koji odmah ima težinu na zidu.",
    meta: "Auto u fokusu · čist udar",
    asset: POSTER_HOME_STYLE_ANCHORS.bmwM3,
    tone: "cool",
  },
  {
    kind: "concept",
    eyebrow: "Pravac 02",
    tag: "Po želji",
    title: "Pravac po meri.",
    body:
      "Ne vidiš svoj pravac ovde? Možemo da napravimo i potpuno prilagođen dizajn prema tvojoj ideji, automobilu i fotografiji.",
    meta: "Po meri · tvoj ukus · tvoj auto",
    tone: "cool",
    featured: true,
  },
  {
    kind: "asset",
    eyebrow: "Pravac 03",
    tag: "Specifikacije",
    title: "Poster sa detaljima.",
    body:
      "Za zid koji traži i auto i detalje. Model, brojke i ritam dobijaju veću težinu, ali auto ostaje glavni fokus.",
    meta: "Detalji · model · ritam",
    asset: POSTER_HOME_STYLE_ANCHORS.ferrariF40,
    tone: "dark",
  },
  {
    kind: "asset",
    eyebrow: "Pravac 04",
    tag: "Više slojeva",
    title: "Poster sa pričom.",
    body:
      "Kada hoćeš više priče u jednom posteru: dodatni kadar, više elemenata i gotov komad koji ima jače prisustvo u prostoru.",
    meta: "Više slojeva · gotov komad",
    asset: POSTER_HOME_STYLE_ANCHORS.bmwE36,
    tone: "warm",
  },
  {
    kind: "asset",
    eyebrow: "Pravac 05",
    tag: "Mirniji ton",
    title: "Poster premium tona.",
    body:
      "Za automobile koji traže mirniji, skuplji ton: više vazduha, čist kontrast i poster koji deluje zrelo bez gubitka snage.",
    meta: "Mirniji ton · čist fokus",
    asset: POSTER_HOME_STYLE_ANCHORS.audiRs6,
    tone: "cool",
  },
  {
    kind: "asset",
    eyebrow: "Pravac 06",
    tag: "Čist pravac",
    title: "Poster čistog rasporeda.",
    body:
      "Mirniji raspored, manje buke i poster koji deluje uredno, ali i dalje sa autom u prvom planu i dovoljno karaktera za pravi Posterium zid.",
    meta: "Čist raspored · mirniji ton",
    asset: POSTER_HOME_STYLE_ANCHORS.toyotaSupra,
    tone: "warm",
  },
  {
    kind: "asset",
    eyebrow: "Pravac 07",
    tag: "Noćni ritam",
    title: "Poster noćnog naboja.",
    body:
      "Tamniji pravac za auto sa više tenzije: snažniji kontrasti, ulični osećaj i poster koji nosi energiju večernog kadra.",
    meta: "Tamni ton · ulična energija",
    asset: POSTER_HOME_STYLE_ANCHORS.nissanSkyline,
    tone: "dark",
  },
  {
    kind: "asset",
    eyebrow: "Pravac 08",
    tag: "Ikona",
    title: "Poster lične ikone.",
    body:
      "Za auto koji ne mora da bude egzotika da bi imao priču. Čist, topao raspored koji svakodnevni model pretvara u lični komad.",
    meta: "Lična ikona · topao raspored",
    asset: POSTER_HOME_STYLE_ANCHORS.volkswagenGolf,
    tone: "warm",
  },
] as const;

export const STYLES_SHOWCASE_CTA = {
  eyebrow: "Sledeći korak",
  title: "Spreman da pretvorimo tvoj auto u poster?",
  body: "Pošalji fotografiju ili model auta, a mi pravac dizajna prilagođavamo tvom ukusu.",
  action: {
    label: "Započni porudžbinu",
    href: POSTER_ORDER_ROUTE,
  },
} as const;

export const PROOF_HERO_CARD = {
    kind: "image",
    eyebrow: "POSTERIUM",
    title: "Iza svakog postera stoji proces.",
    body:
      "Svaki poster prolazi kroz pravi proces: od ideje i pregleda dizajna do dorada i finalnog komada za zid.",
    meta: "STVARAN RAD · STVARAN PROCES",
    asset: POSTER_HOME_PROOF_ASSETS.behindScenes,
} as const satisfies Extract<PosterProofCard, { kind: "image" }>;

export const PROOF_SUPPORTING_CARDS: readonly PosterProofCard[] = [
  {
    kind: "text",
    eyebrow: "DOKAZ 01",
    title: "Pregled dolazi pre završne štampe.",
    body:
      "Prvo vidiš kako dizajn stoji na tvom autu. Tek kada pravac ima smisla, ide završna priprema.",
    meta: "PREGLED PRE ŠTAMPE · BEZ SLEPOG PORUČIVANJA",
  },
  {
    kind: "revisions",
    eyebrow: "DOKAZ 02",
    title: "Korekcije su deo procesa.",
    body:
      "Jedan poster često prođe kroz više dorada. Manje izmene postoje zato da rezultat izgleda kao tvoj komad, ne kao zaključan šablon.",
    meta: "DORADE · ITERACIJA · PO TVOJOJ MERI",
    assets: POSTER_HOME_PROOF_ASSETS.revisions,
  },
  {
    kind: "image",
    eyebrow: "DOKAZ 03",
    title: "Final izgleda kao stvaran komad za prostor.",
    body:
      "Kada sve legne, rezultat više nije samo slika na ekranu. To je poster koji ima format, prisustvo i mesto na zidu.",
    meta: "SPREMNO ZA ZID · FINALNI REZULTAT · STVARAN PREDMET",
    asset: POSTER_HOME_PROOF_ASSETS.finalCanvas,
  },
] as const satisfies readonly PosterProofCard[];

export const PROOF_CARDS: readonly PosterProofCard[] = [
  PROOF_HERO_CARD,
  ...PROOF_SUPPORTING_CARDS,
] as const;

export const FAQ_ITEMS: readonly PosterFaqItem[] = [
  {
    question: "Kako uopšte kreće poster?",
    answer:
      "Izabereš pravac koji ti najviše leži, pošalješ fotografiju ili tačan model automobila, a Posterium zatim vodi doradu, pregled dizajna i sledeći ručni korak.",
    note: "Start · stil + fotografija",
  },
  {
    question: "Da li moram da imam savršenu fotografiju?",
    answer:
      "Ne. Dobra fotografija pomaže, ali nije uslov da bi priča počela. Ako nemaš idealan kadar, tačan model automobila i par referenci često su dovoljna osnova.",
    note: "Vodič za fotografije · bez blokade",
  },
  {
    question: "Da li dobijam pregled pre štampe?",
    answer:
      "Da. Pregled dolazi pre završne štampe i to je centralni trenutak poverenja u celom toku. Završni korak kreće tek kada si zadovoljan smerom.",
    note: "Pregled pre finala",
  },
  {
    question: "Šta ako želim manju izmenu?",
    answer:
      "Manje korekcije su deo procesa. Cilj je da poster legne kako treba, ne da sve bude zaključano posle prvog klika.",
    note: "Dorade · deo procesa",
  },
  {
    question: "Kako biram plaćanje?",
    answer:
      "Prvo šalješ zahtev. Posterium pregleda detalje, šalje preview, a zatim ručne instrukcije za plaćanje, link, fakturu ili dogovor u zavisnosti od porudžbine. Finalna digitalna isporuka ili lokalna Print + Digital isporuka dolazi posle odobrenja i potvrđenog plaćanja.",
    note: "Plaćanje · posle preview-a",
  },
] as const;

export const BRAND_POINTS: readonly PosterBrandPoint[] = [
  {
    eyebrow: "Zašto postoji",
    title: "Posterium nema smisla kao generičan katalog dekoracije.",
    body:
      "Vrednost je u tome da auto koji nekome nešto znači dobije svoje mesto na zidu bez utiska šablona, masovne proizvodnje i praznog reklamnog rečnika.",
  },
  {
    eyebrow: "Kako radi",
    title: "Auto ostaje glavni lik cele stranice.",
    body:
      "Zato `/posteri` ne treba da liči na običan katalog proizvoda. Najjači je kada stalno pokazuje isti automobil kako prelazi iz početne osnove u gotov Posterium komad.",
  },
  {
    eyebrow: "Šta ostaje isto",
    title: "Ručni rad, pregled i jasan sledeći korak.",
    body:
      "Početna strana treba da izgleda modernije i zdravije, ali brend ostaje isti: direktan, entuzijastički i pošten u tome kako poster nastaje.",
  },
] as const;

export const FOOTER_LINK_GROUPS = [
  {
    title: "Posteri",
    links: [
      { label: "Početna", href: "/" },
      { label: "Napravi poster", href: POSTER_ORDER_ROUTE },
      { label: "Digital posters", href: "/posteri/digital" },
      { label: "Printed Ex-YU posters", href: "/posteri/printed-ex-yu" },
      { label: "Izaberi dizajn", href: POSTER_START_ROUTE },
      { label: "Vodič za fotografije", href: "/posteri/photo-guide" },
    ],
  },
  {
    title: "Pomoć",
    links: [
      { label: "FAQ / pomoć", href: "/posteri/help" },
      { label: "O nama", href: "/posteri/about" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Digital License", href: "/digital-license" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Copyright / DMCA", href: "/copyright-dmca" },
    ],
  },
] as const;
