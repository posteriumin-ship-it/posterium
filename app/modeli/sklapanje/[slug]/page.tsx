import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModelProductPage } from "@/components/model-world/ModelProductPage";
import {
  getModelByCategoryAndSlugFromCatalog,
  getResolvedModelByCategoryAndSlug,
} from "@/lib/owner/products";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getModelByCategoryAndSlugFromCatalog("sklapanje", slug);

  if (!product) {
    return {
      title: "Model za sklapanje nije pronađen",
    };
  }

  return {
    title: `${product.name}`,
    description: `${product.story} ${product.manufacturer} · ${product.scale} · ${product.difficulty}.`,
  };
}

export default async function KitModelProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getResolvedModelByCategoryAndSlug("sklapanje", slug);

  if (!product) notFound();

  return <ModelProductPage product={product} />;
}
