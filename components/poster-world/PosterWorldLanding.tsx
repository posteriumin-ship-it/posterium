import { PosterBrandStorySection } from "./home/PosterBrandStorySection";
import { PosterFaqSection } from "./home/PosterFaqSection";
import { PosterFinalCtaSection } from "./home/PosterFinalCtaSection";
import { PosterHomeFooter } from "./home/PosterHomeFooter";
import { PosterHomeFloatingNav } from "./home/PosterHomeFloatingNav";
import { PosterHomeHero } from "./home/PosterHomeHero";
import { PosterProcessSection } from "./home/PosterProcessSection";
import { PosterProofSection } from "./home/PosterProofSection";
import { PosterStylesSection } from "./home/PosterStylesSection";

/**
 * Poster World landing — server orchestrator.
 *
 * Layout grammar:
 *   0  Opening hero (static, full-height)
 *   0.5  Quick start / trust strip
 *   1–3  Pinned section — single poster, three build beats
 *   4  Material + format
 *   5  On the wall
 *   6  CTA
 *
 * Everything is server-rendered except PinnedChapters, which needs
 * IntersectionObserver for phase tracking. Server children are passed
 * into that client boundary — this keeps the bundle small and ensures
 * copy is indexable.
 */
export function PosterWorldLanding() {
  return (
    <main className="w-full bg-paper-warm text-ink-soft">
      <PosterHomeFloatingNav />
      <PosterHomeHero />
      <PosterStylesSection />
      <PosterProcessSection />
      <PosterProofSection />
      <PosterFaqSection />
      <PosterBrandStorySection />
      <PosterFinalCtaSection />
      <PosterHomeFooter />
    </main>
  );
}
