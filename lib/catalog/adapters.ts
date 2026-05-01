import type {
  KitDifficulty,
  KitModelProduct,
  MetalModelProduct,
  ModelAvailability,
  ModelVisualTone,
  ModelProduct,
} from "@/content/models";
import type {
  BuildableDifficulty,
  CatalogAvailabilityStatus,
  VehicleTheme,
  VehicleType,
} from "./taxonomy";
import type {
  CatalogBuildableModelProduct,
  CatalogDiecastModelProduct,
  CatalogProduct,
  CatalogProductBase,
} from "./types";

interface LegacyVehicleMetadata {
  vehicleType: VehicleType;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleGeneration?: string;
  vehicleYear?: number;
  vehicleColor?: string;
  vehicleThemes?: readonly VehicleTheme[];
  vehicleSeries?: string;
  isRacingVehicle?: boolean;
  isLimitedEdition?: boolean;
}

const LEGACY_VEHICLE_METADATA: Record<string, LegacyVehicleMetadata> = {
  "metalni-porsche-gt3rs-992": {
    // TODO: Add model year only when source data provides a reliable year.
    vehicleType: "car",
    vehicleBrand: "Porsche",
    vehicleModel: "911 GT3 RS",
    vehicleGeneration: "992",
    vehicleColor: "Arctic grey sa crvenim akcentima",
    vehicleSeries: "911",
    vehicleThemes: ["German performance", "supercar"],
  },
  "metalni-bmw-e30-sportevo": {
    // TODO: Add model year only when source data provides a reliable year.
    vehicleType: "car",
    vehicleBrand: "BMW",
    vehicleModel: "M3",
    vehicleGeneration: "E30 Sport Evolution",
    vehicleColor: "Jet black",
    vehicleSeries: "M3",
    vehicleThemes: ["German performance", "European classic", "youngtimer"],
    isLimitedEdition: true,
  },
  "metalni-f40-lm": {
    // TODO: Add model year only when source data provides a reliable year.
    vehicleType: "car",
    vehicleBrand: "Ferrari",
    vehicleModel: "F40 LM",
    vehicleColor: "Rosso corsa",
    vehicleSeries: "F40",
    vehicleThemes: ["supercar", "racing"],
    isRacingVehicle: true,
  },
  "metalni-r34-z-tune": {
    // TODO: Add model year only when source data provides a reliable year.
    vehicleType: "car",
    vehicleBrand: "Nissan",
    vehicleModel: "Skyline GT-R",
    vehicleGeneration: "R34 Z-tune",
    vehicleColor: "Pearl white sa grafitnim točkovima",
    vehicleSeries: "Skyline GT-R",
    vehicleThemes: ["JDM", "tuner"],
    isLimitedEdition: true,
  },
  "kit-tamiya-porsche-rs": {
    // TODO: Add model year/color only when source data provides reliable values.
    vehicleType: "car",
    vehicleBrand: "Porsche",
    vehicleModel: "911 Carrera RS 2.7",
    vehicleSeries: "911",
    vehicleThemes: ["European classic", "German performance"],
  },
  "kit-aoshima-r32-group-a": {
    // TODO: Add model year/color only when source data provides reliable values.
    vehicleType: "car",
    vehicleBrand: "Nissan",
    vehicleModel: "Skyline GT-R",
    vehicleGeneration: "R32 Group A",
    vehicleSeries: "Skyline GT-R",
    vehicleThemes: ["JDM", "racing"],
    isRacingVehicle: true,
  },
  "kit-fujimi-rx7-spirit-r": {
    // TODO: Add model year/color only when source data provides reliable values.
    vehicleType: "car",
    vehicleBrand: "Mazda",
    vehicleModel: "RX-7 Spirit R",
    vehicleSeries: "RX-7",
    vehicleThemes: ["JDM", "tuner"],
  },
  "kit-hasegawa-peugeot-206-wrc": {
    // TODO: Add model year/color only when source data provides reliable values.
    vehicleType: "rally_car",
    vehicleBrand: "Peugeot",
    vehicleModel: "206 WRC",
    vehicleSeries: "206",
    vehicleThemes: ["rally", "racing"],
    isRacingVehicle: true,
  },
};

function mapAvailability(
  availability: ModelAvailability,
): CatalogAvailabilityStatus {
  switch (availability) {
    case "available":
      return "available";
    case "inquiry":
      return "inquiry";
    case "sold-out":
      return "sold_out";
  }
}

function mapDifficulty(difficulty: KitDifficulty): BuildableDifficulty {
  switch (difficulty) {
    case "Pocetni":
      return "beginner";
    case "Srednji":
      return "intermediate";
    case "Napredni":
      return "advanced";
  }
}

function mapCatalogAvailability(
  availability: CatalogAvailabilityStatus,
): ModelAvailability {
  switch (availability) {
    case "available":
      return "available";
    case "inquiry":
    case "preorder":
      return "inquiry";
    case "sold_out":
    case "unavailable":
      return "sold-out";
  }
}

function mapCatalogDifficulty(
  difficulty: BuildableDifficulty,
  difficultyLabel: string | null,
): KitDifficulty {
  if (
    difficultyLabel === "Pocetni" ||
    difficultyLabel === "Srednji" ||
    difficultyLabel === "Napredni"
  ) {
    return difficultyLabel;
  }

  switch (difficulty) {
    case "beginner":
      return "Pocetni";
    case "intermediate":
      return "Srednji";
    case "advanced":
    case "other":
      return "Napredni";
  }
}

function getFallbackVehicleMetadata(product: ModelProduct): LegacyVehicleMetadata {
  const [vehicleBrand, ...modelParts] = product.name.split(" ");

  return {
    vehicleType: "car",
    vehicleBrand: vehicleBrand ?? "Other",
    vehicleModel: modelParts.join(" ") || product.name,
    vehicleThemes: [],
  };
}

function getVehicleMetadata(product: ModelProduct) {
  return LEGACY_VEHICLE_METADATA[product.id] ?? getFallbackVehicleMetadata(product);
}

function getSeoTitle(
  product: ModelProduct,
  modelManufacturer: string,
  vehicle: LegacyVehicleMetadata,
) {
  return `${vehicle.vehicleBrand} ${vehicle.vehicleModel} ${product.scale} ${modelManufacturer} | Posterium`;
}

function getSeoDescription(
  product: ModelProduct,
  modelManufacturer: string,
  vehicle: LegacyVehicleMetadata,
) {
  const categoryLabel =
    product.category === "metalni"
      ? "kolekcionarski metalni model"
      : "model za sklapanje";

  return `${vehicle.vehicleBrand} ${vehicle.vehicleModel} ${product.scale}, ${categoryLabel} proizvođača ${modelManufacturer}. ${product.story}`;
}

function getBaseCatalogFields(
  product: ModelProduct,
  modelManufacturer: string,
): Omit<
  CatalogProductBase,
  "productFamily" | "productType" | "modelManufacturer"
> {
  const vehicle = getVehicleMetadata(product);

  return {
    id: product.id,
    title: product.name,
    slug: product.slug,
    handle: product.slug,
    description: product.story,
    status: "active",
    availability: mapAvailability(product.availability),
    price: null,
    compareAtPrice: null,
    costPrice: null,
    currency: "RSD",
    // TODO: Keep SKU fields null until a real supplier or internal SKU exists.
    sku: null,
    originalSupplierSku: null,
    supplierId: null,
    supplierUrl: null,
    supplierStatus: "not_connected",
    adminReviewRequired: false,
    createdAt: null,
    updatedAt: null,
    vehicleType: vehicle.vehicleType,
    vehicleBrand: vehicle.vehicleBrand,
    vehicleModel: vehicle.vehicleModel,
    vehicleGeneration: vehicle.vehicleGeneration ?? null,
    vehicleYear: vehicle.vehicleYear ?? null,
    vehicleColor: vehicle.vehicleColor ?? null,
    vehicleThemes: vehicle.vehicleThemes ?? [],
    vehicleSeries: vehicle.vehicleSeries ?? null,
    isMovieVehicle: false,
    isRacingVehicle: vehicle.isRacingVehicle ?? false,
    isLimitedEdition: vehicle.isLimitedEdition ?? false,
    scale: product.scale,
    seoTitle: getSeoTitle(product, modelManufacturer, vehicle),
    seoDescription: getSeoDescription(product, modelManufacturer, vehicle),
    canonicalUrl: `/modeli/${product.category}/${product.slug}`,
    tags: [
      product.category,
      product.category === "metalni" ? "diecast_model" : "buildable_model",
      modelManufacturer,
      vehicle.vehicleBrand,
      vehicle.vehicleModel,
      vehicle.vehicleGeneration ?? null,
      vehicle.vehicleSeries ?? null,
      product.scale,
      ...((vehicle.vehicleThemes ?? []) as readonly string[]),
    ].filter((tag): tag is string => Boolean(tag)),
    source: {
      source: "content/models.ts",
      legacyCategory: product.category,
      legacyAvailability: product.availability,
      visualTone: product.visualTone,
      featured: Boolean(product.featured),
    },
  };
}

export function adaptMetalModelProduct(
  product: MetalModelProduct,
): CatalogDiecastModelProduct {
  const modelManufacturer = product.brand;

  return {
    ...getBaseCatalogFields(product, modelManufacturer),
    productFamily: "diecast_model",
    productType: "diecast_car",
    modelManufacturer,
    diecast: {
      material: product.material,
      // TODO: Opening parts are not encoded in current product seed data.
      openingParts: null,
      hasRotatingWheels: null,
      hasSteerableWheels: null,
      packagingType: null,
      line: product.line,
      finishNote: product.finishNote,
      collectorState: product.collectorState,
      presentation: product.presentation,
    },
  };
}

export function adaptKitModelProduct(
  product: KitModelProduct,
): CatalogBuildableModelProduct {
  const modelManufacturer = product.manufacturer;

  return {
    ...getBaseCatalogFields(product, modelManufacturer),
    productFamily: "buildable_model",
    productType: "buildable_car_kit",
    modelManufacturer,
    buildable: {
      pieceCount: product.parts,
      recommendedAge: null,
      difficulty: mapDifficulty(product.difficulty),
      difficultyLabel: product.difficulty,
      assembledLengthCm: null,
      assembledWidthCm: null,
      assembledHeightCm: null,
      hasMovingParts: null,
      hasPullback: null,
      hasStickers: null,
      boxIncluded: null,
      compatibleWithLegoStyle: null,
      paintProfile: product.paintProfile,
      buildFocus: product.buildFocus,
    },
  };
}

export function adaptModelProductToCatalog(
  product: ModelProduct,
): CatalogProduct {
  if (product.category === "metalni") {
    return adaptMetalModelProduct(product);
  }

  return adaptKitModelProduct(product);
}

export function adaptModelProductsToCatalog(
  products: readonly ModelProduct[],
): readonly CatalogProduct[] {
  return products.map((product) => adaptModelProductToCatalog(product));
}

export function adaptCatalogProductToModelProduct(
  product: CatalogProduct,
): ModelProduct {
  const base = {
    id: product.id,
    slug: product.slug,
    name: product.title,
    scale: product.scale,
    story: product.description,
    availability: mapCatalogAvailability(product.availability),
    visualTone: product.source.visualTone as ModelVisualTone,
    featured: product.source.featured || undefined,
  };

  if (product.productFamily === "diecast_model") {
    return {
      ...base,
      category: "metalni",
      brand: product.modelManufacturer,
      line: product.diecast.line ?? "",
      material: product.diecast.material ?? "",
      finishNote: product.diecast.finishNote ?? "",
      collectorState: product.diecast.collectorState ?? "",
      presentation: product.diecast.presentation ?? "",
    };
  }

  return {
    ...base,
    category: "sklapanje",
    manufacturer: product.modelManufacturer,
    difficulty: mapCatalogDifficulty(
      product.buildable.difficulty,
      product.buildable.difficultyLabel,
    ),
    parts: product.buildable.pieceCount ?? 0,
    paintProfile: product.buildable.paintProfile ?? "",
    buildFocus: product.buildable.buildFocus ?? "",
  };
}

export function adaptCatalogProductsToModelProducts(
  products: readonly CatalogProduct[],
): readonly ModelProduct[] {
  return products.map((product) => adaptCatalogProductToModelProduct(product));
}
