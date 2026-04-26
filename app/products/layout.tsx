import { PosterHeader } from "@/components/chrome/PosterHeader";

export default function PosterProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PosterHeader />
      {children}
    </>
  );
}
