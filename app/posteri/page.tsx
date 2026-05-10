import type { Metadata } from "next";
import { PosterWorldLanding } from "@/components/poster-world/PosterWorldLanding";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Car Posters from Your Photo | Posterium",
  },
  description:
    "Turn your car photo into a custom poster. Designed in Europe. Digital download worldwide, printed posters across Ex-YU. Free preview before final delivery.",
};

export default function PosterWorldPage() {
  return <PosterWorldLanding />;
}
