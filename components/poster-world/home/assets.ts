export interface PosterHomeHeroMedia {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}

export interface PosterHomeStyleAnchor {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PosterHomeProofAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const POSTER_HOME_HERO_MEDIA: PosterHomeHeroMedia = {
  src: "/posteri/home/hero/posterium-home-hero.mp4",
  poster: "/posteri/home/hero/posterium-home-hero-poster.png",
  alt: "Posterium prikaz pretvaranja fotografije automobila u gotov poster po meri.",
  width: 3000,
  height: 1500,
};

export const POSTER_HOME_STYLE_ANCHORS = {
  bmwM3: {
    id: "bmw-m3",
    src: "/posteri/home/styles/bmw-m3-design.png",
    alt: "Posterium BMW M3 poster po meri.",
    width: 1200,
    height: 1600,
  },
  ferrariF40: {
    id: "ferrari-f40",
    src: "/posteri/home/styles/ferrari-f40-design.png",
    alt: "Posterium Ferrari F40 poster primer sa naglašenim specifikacijama.",
    width: 1200,
    height: 1600,
  },
  bmwE36: {
    id: "bmw-e36",
    src: "/posteri/home/styles/bmw-e36-design.png",
    alt: "Posterium BMW E36 poster primer sa više slojeva i dodatnih fotografija.",
    width: 1200,
    height: 1600,
  },
  audiRs6: {
    id: "audi-rs6",
    src: "/posteri/home/styles/audi-rs6-design.png",
    alt: "Posterium Audi RS6 poster po meri.",
    width: 1200,
    height: 1600,
  },
  toyotaSupra: {
    id: "toyota-supra",
    src: "/posteri/home/styles/toyota-supra-design.png",
    alt: "Posterium Toyota Supra poster primer sa čistim centralnim fokusom.",
    width: 1200,
    height: 1600,
  },
  nissanSkyline: {
    id: "nissan-skyline",
    src: "/posteri/home/styles/nissan-skyline-design.png",
    alt: "Posterium Nissan Skyline poster primer.",
    width: 1200,
    height: 1600,
  },
  volkswagenGolf: {
    id: "volkswagen-golf",
    src: "/posteri/home/styles/volkswagen-golf-design.png",
    alt: "Posterium Volkswagen Golf poster primer.",
    width: 1200,
    height: 1600,
  },
} as const satisfies Record<string, PosterHomeStyleAnchor>;

export const POSTER_HOME_PROOF_ASSETS = {
  behindScenes: {
    id: "proof-behind-scenes",
    src: "/posteri/home/proof/proof-behind-scenes.png",
    alt: "Posterium prikaz stvarnog procesa izrade postera.",
    width: 1448,
    height: 1086,
  },
  revisions: [
    {
      id: "proof-revision-01",
      src: "/posteri/home/proof/revisions/proof-revision-01.png",
      alt: "Posterium revision verzija 1 tokom dorade postera.",
      width: 4724,
      height: 7087,
    },
    {
      id: "proof-revision-02",
      src: "/posteri/home/proof/revisions/proof-revision-02.png",
      alt: "Posterium revision verzija 2 tokom dorade postera.",
      width: 4724,
      height: 7087,
    },
    {
      id: "proof-revision-03",
      src: "/posteri/home/proof/revisions/proof-revision-03.png",
      alt: "Posterium revision verzija 3 tokom dorade postera.",
      width: 4724,
      height: 7087,
    },
    {
      id: "proof-revision-04",
      src: "/posteri/home/proof/revisions/proof-revision-04.png",
      alt: "Posterium revision verzija 4 tokom dorade postera.",
      width: 4724,
      height: 7087,
    },
  ],
  finalCanvas: {
    id: "proof-final-canvas",
    src: "/posteri/home/proof/proof-final-canvas.png",
    alt: "Posterium finalni poster prikazan kao rezultat spreman za zid.",
    width: 960,
    height: 1280,
  },
} as const satisfies {
  behindScenes: PosterHomeProofAsset;
  revisions: readonly PosterHomeProofAsset[];
  finalCanvas: PosterHomeProofAsset;
};
