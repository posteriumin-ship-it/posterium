import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PosterProductPage } from "@/components/poster-world/product/PosterProductPage";
import {
  POSTER_PRODUCT_PAGES,
  getPosterProductBySlug,
} from "@/lib/poster-start";

export const dynamicParams = false;

export async function generateStaticParams() {
  return POSTER_PRODUCT_PAGES.map((product) => ({
    slug: product.productSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getPosterProductBySlug(slug);

  if (!product) {
    return {
      title: "Poster dizajn nije pronađen",
    };
  }

  return {
    title: `${product.title} | Posterium`,
    description: `${product.shortStory} ${product.price}.`,
  };
}

export default async function PosterDesignProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getPosterProductBySlug(slug);

  if (!product) notFound();

  return <PosterProductPage product={product} />;
}
