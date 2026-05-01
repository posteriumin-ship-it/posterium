import { SectionHeader } from "@/components/shared/SectionHeader";

export function BuyingSteps() {
  return (
    <section className="relative border-y border-border/50 bg-carbon-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader
          title="Kako funkcioniše kupovina"
          subtitle="Tri brza koraka do modela u kolekciji."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <StepCard
            number="01"
            icon={<GridIcon />}
            title="Izaberi kategoriju"
            description="Kolekcionarski model ili set za sklapanje."
          />
          <StepCard
            number="02"
            icon={<BookmarkIcon />}
            title="Poruči ili sačuvaj za kasnije"
            description="Ako je rasprodato / preorder — poruči unapred gde je dostupno."
          />
          <StepCard
            number="03"
            icon={<BoxIcon />}
            title="Pakovanje i isporuka"
            description="Bezbedno pakovanje + jasna komunikacija do isporuke."
          />
        </div>
      </div>
    </section>
  );
}

function StepCard({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="relative flex flex-col rounded-[20px] border border-border/70 bg-surface p-7 shadow-[0_16px_40px_-20px_rgb(0_0_0_/_0.6)]">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-carbon text-ivory/70">
          {icon}
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {number}
        </span>
      </div>
      <h3 className="font-serif text-[20px] leading-tight text-ivory">
        {title}
      </h3>
      <p className="mt-3 font-serif text-[14px] leading-[1.65] text-muted">
        {description}
      </p>
    </div>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 2.5A1.5 1.5 0 0 1 4.5 1h7A1.5 1.5 0 0 1 13 2.5v12l-5-3-5 3V2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 5.5 8 2l6 3.5v5L8 14l-6-3.5v-5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8 2v12M2 5.5l6 3.5 6-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
