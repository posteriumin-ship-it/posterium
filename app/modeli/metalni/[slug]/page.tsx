import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getModelByCategoryAndSlug } from "@/content/models";
import { ModelProductPage } from "@/components/model-world/ModelProductPage";
import { getResolvedModelByCategoryAndSlug } from "@/lib/owner/products";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getModelByCategoryAndSlug("metalni", slug);

  if (!product) {
    return {
      title: "Metalni model nije pronađen",
    };
  }

  return {
    title: `${product.name}`,
    description: `${product.story} ${product.brand} · ${product.scale} · ${product.finishNote}.`,
  };
}

export default async function MetalModelProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getResolvedModelByCategoryAndSlug("metalni", slug);

  if (!product) notFound();

  return <ModelProductPage product={product} />;
}
