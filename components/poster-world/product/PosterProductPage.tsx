import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import type { PosterProductConfig } from "@/lib/poster-start";
import { PosterFaqSection } from "../home/PosterFaqSection";
import { PosterProcessSection } from "../home/PosterProcessSection";
import { PosterBrandStorySection } from "./PosterBrandStorySection";
import { PosterProductConfigurator } from "./PosterProductConfigurator";
import { PosterProductPhotoGuideSection } from "./PosterProductPhotoGuideSection";
import { PromoSection } from "./PromoSection";

export function PosterProductPage({
  product,
}: {
  product: PosterProductConfig;
}) {
  return (
    <main className="min-h-screen bg-paper-warm text-ink-soft">
      <TrackedPageView
        eventName="product_view"
        surface="poster-product"
        productId={product.id}
        productSlug={product.productSlug}
      />

      <section className="relative border-b border-ink-soft/8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#fff5ea_0%,#f3ebe0_56%,#efe7dc_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgb(231_111_81_/_0.13),transparent_24%),radial-gradient(circle_at_84%_18%,rgb(38_70_83_/_0.08),transparent_24%)]"
        />

        <div className="relative">
          <PosterProductConfigurator product={product} />
        </div>
      </section>

      <PromoSection />
      <PosterProcessSection />
      <PosterProductPhotoGuideSection product={product} />
      <PosterBrandStorySection />
      <PosterFaqSection />
    </main>
  );
}
