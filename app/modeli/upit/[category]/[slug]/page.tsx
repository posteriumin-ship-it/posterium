import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAvailabilityContent,
  type ModelCategorySlug,
} from "@/content/models";
import { ModelInquiryPage } from "@/components/model-world/ModelInquiryPage";
import {
  getModelByCategoryAndSlugFromCatalog,
  getResolvedModelByCategoryAndSlug,
} from "@/lib/owner/products";

function isCategory(value: string): value is ModelCategorySlug {
  return value === "metalni" || value === "sklapanje";
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  if (!isCategory(category)) {
    return {
      title: "Upit nije pronađen",
    };
  }

  const product = getModelByCategoryAndSlugFromCatalog(category, slug);
  if (!product) {
    return {
      title: "Upit nije pronađen",
    };
  }

  const availability = getAvailabilityContent(product.availability);

  return {
    title: `${availability.ctaLabel} · ${product.name}`,
    description: `${availability.inquiryBody} ${product.name} · ${product.scale}.`,
  };
}

export default async function ModelInquiryRoutePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  if (!isCategory(category)) notFound();

  const product = await getResolvedModelByCategoryAndSlug(category, slug);
  if (!product) notFound();

  return <ModelInquiryPage product={product} />;
}
