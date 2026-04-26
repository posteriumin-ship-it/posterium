import type { Metadata } from "next";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { PosterHeader } from "@/components/chrome/PosterHeader";
import { PosterDesignStartPage } from "@/components/poster-world/start/PosterDesignStartPage";

export const metadata: Metadata = {
  title: {
    absolute: "Izaberi dizajn postera | Posterium",
  },
  description:
    "Izaberi jedan od Posterium dizajn stilova za personalizovani poster automobila ili pošalji svoju posebnu ideju.",
};

export default function GetStartedPage() {
  return (
    <>
      <TrackedPageView surface="poster-get-started" />
      <PosterHeader />
      <PosterDesignStartPage />
    </>
  );
}
