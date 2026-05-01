export const PRODUCT_FAMILIES = [
  "poster",
  "diecast_model",
  "buildable_model",
  "accessory",
  "other",
] as const;

export type ProductFamily = (typeof PRODUCT_FAMILIES)[number];

export const MODEL_PRODUCT_FAMILIES = [
  "diecast_model",
  "buildable_model",
] as const satisfies readonly ProductFamily[];

export const PRODUCT_TYPES = [
  "custom_poster",
  "diecast_car",
  "buildable_car_kit",
  "accessory",
  "other",
] as const;

export type CatalogProductType = (typeof PRODUCT_TYPES)[number];

export const VEHICLE_TYPES = [
  "car",
  "motorcycle",
  "truck",
  "van",
  "tractor",
  "bus",
  "trailer",
  "formula_car",
  "rally_car",
  "emergency_vehicle",
  "movie_vehicle",
  "other",
] as const;

export type VehicleType = (typeof VEHICLE_TYPES)[number];

export const VEHICLE_BRANDS = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Porsche",
  "Volkswagen",
  "Ferrari",
  "Lamborghini",
  "Toyota",
  "Nissan",
  "Honda",
  "Ford",
  "Chevrolet",
  "Dodge",
  "Subaru",
  "Mitsubishi",
  "Peugeot",
  "Renault",
  "Citroen",
  "Alfa Romeo",
  "Lancia",
  "Fiat",
  "Opel",
] as const;

export const MODEL_MANUFACTURERS = [
  "Solido",
  "Norev",
  "Mini GT",
  "Welly",
  "Bburago",
  "Maisto",
  "AutoArt",
  "Kyosho",
  "IXO",
  "Greenlight",
  "GT Spirit",
  "Minichamps",
  "Tarmac Works",
  "Hot Wheels",
  "Jada",
  "Motormax",
] as const;

export const SCALE_VALUES = [
  "1:12",
  "1:18",
  "1:24",
  "1:32",
  "1:43",
  "1:64",
  "other",
] as const;

export type CatalogScale = (typeof SCALE_VALUES)[number] | (string & {});

export const VEHICLE_THEMES = [
  "JDM",
  "American muscle",
  "European classic",
  "German performance",
  "supercar",
  "hypercar",
  "rally",
  "racing",
  "Formula",
  "movie car",
  "police",
  "emergency",
  "luxury",
  "off-road",
  "vintage",
  "youngtimer",
  "drift",
  "tuner",
] as const;

export type VehicleTheme = (typeof VEHICLE_THEMES)[number] | (string & {});

export const DIECAST_OPENING_PARTS = [
  "none",
  "doors",
  "hood",
  "trunk",
  "doors_and_hood",
  "doors_hood_trunk",
  "other",
] as const;

export type DiecastOpeningParts = (typeof DIECAST_OPENING_PARTS)[number];

export const BUILDABLE_DIFFICULTIES = [
  "beginner",
  "intermediate",
  "advanced",
  "other",
] as const;

export type BuildableDifficulty = (typeof BUILDABLE_DIFFICULTIES)[number];

export const CATALOG_PRODUCT_STATUSES = [
  "active",
  "draft",
  "archived",
  "unavailable",
  "missing_from_supplier",
  "supplier_review_required",
] as const;

export type CatalogProductStatus = (typeof CATALOG_PRODUCT_STATUSES)[number];

export const CATALOG_AVAILABILITY_STATUSES = [
  "available",
  "inquiry",
  "sold_out",
  "preorder",
  "unavailable",
] as const;

export type CatalogAvailabilityStatus =
  (typeof CATALOG_AVAILABILITY_STATUSES)[number];

export const SUPPLIER_STATUSES = [
  "not_connected",
  "active",
  "missing_from_supplier",
  "supplier_review_required",
  "unavailable",
] as const;

export type SupplierStatus = (typeof SUPPLIER_STATUSES)[number];
