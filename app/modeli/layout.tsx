import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { ModelHeader } from "@/components/model-world/ModelHeader";

export default function ModelWorldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TrackedPageView surface="model-layout" />
      <ModelHeader />
      {children}
    </>
  );
}

