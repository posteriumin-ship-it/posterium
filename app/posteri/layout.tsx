import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { PosterHeader } from "@/components/chrome/PosterHeader";

/**
 * Layout for every /posteri route.
 * Wraps the PosterHeader around the route's content so chrome stays
 * consistent across landing, photo guide, help, about, etc.
 */
export default function PosterWorldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TrackedPageView surface="poster-layout" />
      <PosterHeader />
      {children}
    </>
  );
}
