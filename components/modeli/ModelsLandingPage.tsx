import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { ModelsHero } from "./ModelsHero";
import { ChoosePath } from "./ChoosePath";
import { ScalePicker } from "./ScalePicker";
import { FeaturedModels } from "./FeaturedModels";
import { BuyingSteps } from "./BuyingSteps";
import { AboutPosteriumModels } from "./AboutPosteriumModels";
import { ModelsFaq } from "./ModelsFaq";
import { ModelsNewsletter } from "./ModelsNewsletter";

export function ModelsLandingPage() {
  return (
    <main className="min-h-screen bg-graphite text-chalk">
      <TrackedPageView surface="model-hub" />
      <ModelsHero />
      <FeaturedModels />
      <ChoosePath />
      <ScalePicker />
      <BuyingSteps />
      <AboutPosteriumModels />
      <ModelsFaq />
      <ModelsNewsletter />
    </main>
  );
}
