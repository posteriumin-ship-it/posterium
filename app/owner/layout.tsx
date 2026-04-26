import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Owner",
  description:
    "Posterium owner systems: pregled upita, statusi proizvoda i osnovna analitika.",
};

export const dynamic = "force-dynamic";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
