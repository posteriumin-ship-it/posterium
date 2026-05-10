import type { Metadata } from "next";
import { PhotoGuidePage } from "@/components/poster-world/support/PhotoGuidePage";

export const metadata: Metadata = {
  title: "Vodič za fotografije",
  description:
    "Posterium vodič za fotografije: kakav kadar pomaže, koje greške najviše kvare rezultat i kako proces izgleda ako nemaš idealnu fotografiju pri ruci.",
};

export default function PosterPhotoGuidePage() {
  return <PhotoGuidePage />;
}
