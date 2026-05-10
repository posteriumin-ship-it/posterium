import type { Metadata } from "next";
import { PosterOrderPage } from "@/components/poster-world/order/PosterOrderPage";
import {
  POSTER_DESIGN_CHOICES,
  POSTER_DIGITAL_TIER_OPTIONS,
  POSTER_EX_YU_PRINT_OPTIONS,
  type PosterDesignSlug,
  type PosterDigitalTierValue,
  type PosterOfferTypeValue,
  type PosterOrderRegionValue,
  type PosterPrintOptionValue,
} from "@/lib/poster-start";

export const metadata: Metadata = {
  title: "Start your poster request",
  description:
    "Start a Posterium custom car poster request. Digital files worldwide, printed posters across Ex-YU after manual review and preview.",
};

export default async function StartPosterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <PosterOrderPage
      initialValues={{
        orderRegion: readOrderRegion(params.region, params.offer),
        offerType: readOfferType(params.offer, params.type),
        designSlug: readDesignSlug(params.design),
        digitalTier: readDigitalTier(params.tier),
        printOption: readPrintOption(params.printOption, params.material, params.size),
        carMake: readText(params.make),
        carModel: readText(params.model) || readText(params.carModel),
        carYear: readText(params.year),
        posterNotes: readText(params.details),
      }}
    />
  );
}

function readFirst(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function readText(value: string | string[] | undefined) {
  return readFirst(value)?.trim() ?? "";
}

function readDesignSlug(value: string | string[] | undefined): PosterDesignSlug {
  const normalized = readText(value);
  const fallback = POSTER_DESIGN_CHOICES[0]!.slug;
  return POSTER_DESIGN_CHOICES.some((choice) => choice.slug === normalized)
    ? (normalized as PosterDesignSlug)
    : fallback;
}

function readOrderRegion(
  value: string | string[] | undefined,
  offer: string | string[] | undefined,
): PosterOrderRegionValue {
  const normalized = readText(value);
  if (normalized === "outside_ex_yu" || normalized === "ex_yu") {
    return normalized;
  }

  return readText(offer) === "print-ex-yu" ||
    readText(offer) === "print_ex_yu"
    ? "ex_yu"
    : "outside_ex_yu";
}

function readOfferType(
  offer: string | string[] | undefined,
  legacyType: string | string[] | undefined,
): PosterOfferTypeValue {
  const normalized = readText(offer);

  if (normalized === "print-ex-yu" || normalized === "print_ex_yu") {
    return "print_ex_yu";
  }

  if (normalized === "digital" || readText(legacyType) === "digital") {
    return "digital";
  }

  return readText(legacyType) === "physical" ? "print_ex_yu" : "digital";
}

function readDigitalTier(value: string | string[] | undefined): PosterDigitalTierValue {
  const normalized = readText(value);
  const fallback = POSTER_DIGITAL_TIER_OPTIONS[0]!.value;

  return POSTER_DIGITAL_TIER_OPTIONS.some((option) => option.value === normalized)
    ? (normalized as PosterDigitalTierValue)
    : fallback;
}

function readPrintOption(
  value: string | string[] | undefined,
  legacyMaterial: string | string[] | undefined,
  legacySize: string | string[] | undefined,
): PosterPrintOptionValue {
  const normalized = readText(value);
  const fallback = "shallow-frame-40x60";

  if (POSTER_EX_YU_PRINT_OPTIONS.some((option) => option.value === normalized)) {
    return normalized as PosterPrintOptionValue;
  }

  const material = readText(legacyMaterial);
  const size = readText(legacySize);

  if (size === "40x60" && material === "vinyl") return "rolled-40x60";
  if (size === "40x60" && material === "deep-frame") return "deep-frame-40x60";

  return fallback;
}
