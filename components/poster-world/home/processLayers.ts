export type ProcessLayerGroupId =
  | "background"
  | "baseGuide"
  | "bigTitle"
  | "mainCar"
  | "modelMark"
  | "specs"
  | "storyText"
  | "finalPolish";

export interface ProcessLayerGroup {
  id: ProcessLayerGroupId;
  label: string;
  src?: string;
  priority?: boolean;
  kind?: "image" | "guide";
}

export interface ProcessStep {
  id: "input" | "build" | "detail" | "final";
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
  layerOpacity: Partial<Record<ProcessLayerGroupId, number>>;
  activatedLayerIds: readonly ProcessLayerGroupId[];
}

export const PROCESS_LAYER_GROUPS: readonly ProcessLayerGroup[] = [
  {
    id: "background",
    label: "Pozadina",
    src: "/poster/layers/01-background.png",
    priority: true,
  },
  {
    id: "baseGuide",
    label: "Osnovna mreža",
    kind: "guide",
  },
  {
    id: "bigTitle",
    label: "Veliki naslov",
    src: "/poster/layers/02-bg-title.png",
  },
  {
    id: "mainCar",
    label: "Glavni auto",
    src: "/poster/layers/03-car.png",
  },
  {
    id: "modelMark",
    label: "Oznaka modela",
    src: "/poster/layers/04-f40.png",
  },
  {
    id: "specs",
    label: "Specifikacije",
    src: "/poster/layers/05-specs.png",
  },
  {
    id: "storyText",
    label: "Opis",
    src: "/poster/layers/06-description.png",
  },
  {
    id: "finalPolish",
    label: "Završni detalji",
    src: "/poster/layers/07-top-label.png",
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    id: "input",
    eyebrow: "Korak 01",
    title: "Početak postavlja smer.",
    body:
      "Kreće od fotografije, tačnog modela ili reference. U ovoj fazi još ne gledaš gotov poster, nego osnovu: format, energiju auta i materijal od kog dizajn može da se izgradi.",
    meta: "Osnova · fotografija · model",
    activatedLayerIds: ["background", "baseGuide"],
    layerOpacity: {
      background: 1,
      baseGuide: 1,
      bigTitle: 0.18,
      mainCar: 0.22,
    },
  },
  {
    id: "build",
    eyebrow: "Korak 02",
    title: "Gradimo glavni poster.",
    body:
      "Auto ulazi u kompoziciju, dobija odnos prema velikom naslovu i poster počinje da liči na Posterium komad. Fokus je i dalje na vozilu, ne na dekoraciji oko njega.",
    meta: "Kompozicija · auto u fokusu",
    activatedLayerIds: [
      "background",
      "baseGuide",
      "bigTitle",
      "mainCar",
      "modelMark",
    ],
    layerOpacity: {
      background: 1,
      baseGuide: 0.5,
      bigTitle: 1,
      mainCar: 0.82,
      modelMark: 0.88,
    },
  },
  {
    id: "detail",
    eyebrow: "Korak 03",
    title: "Detalji daju ritam.",
    body:
      "Specifikacije, opis i sitni grafički elementi ulaze tek kada osnovni poster drži vodu. Tu se pravi razlika između lepe slike i dizajna koji ima priču.",
    meta: "Detalji · specifikacije · priča",
    activatedLayerIds: [
      "background",
      "baseGuide",
      "bigTitle",
      "mainCar",
      "modelMark",
      "specs",
      "storyText",
    ],
    layerOpacity: {
      background: 1,
      bigTitle: 1,
      mainCar: 1,
      modelMark: 1,
      specs: 1,
      storyText: 0.72,
    },
  },
  {
    id: "final",
    eyebrow: "Korak 04",
    title: "Pregled, dorade, završnica.",
    body:
      "Kada sve legne, dobijaš pregled dizajna. Posle manjih dorada dolaze završni detalji, priprema za štampu i verzija koja stvarno može da ide na zid.",
    meta: "Pregled · dorade · priprema",
    activatedLayerIds: [
      "background",
      "baseGuide",
      "bigTitle",
      "mainCar",
      "modelMark",
      "specs",
      "storyText",
      "finalPolish",
    ],
    layerOpacity: {
      background: 1,
      bigTitle: 1,
      mainCar: 1,
      modelMark: 1,
      specs: 1,
      storyText: 1,
      finalPolish: 1,
    },
  },
] as const;
