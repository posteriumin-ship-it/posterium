export function BuyingSteps() {
  return (
    <section className="relative border-y border-line bg-graphite-soft">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="max-w-[620px]">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
            Kako funkcioniše
          </p>
          <h2 className="font-serif text-[28px] leading-[1.08] text-chalk md:text-[36px] lg:text-[40px]">
            Bez lažnog checkout ritma.
          </h2>
          <p className="mt-4 font-serif text-[15px] leading-[1.65] text-chalk-mid">
            Modeli imaju ručno praćenu dostupnost. Zato je tok kratak, jasan i
            pošten prema stvarnom stanju komada.
          </p>
        </div>

        <div className="mt-9 grid gap-3.5 md:grid-cols-3">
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
    <div className="relative flex flex-col rounded-[3px] border border-line bg-graphite p-6 shadow-[0_4px_20px_-8px_rgb(0_0_0_/_0.35)]">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-line-mid bg-graphite-soft text-chalk-mid">
          {icon}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-chalk-dim">
          {number}
        </span>
      </div>
      <h3 className="font-serif text-[20px] leading-tight text-chalk">
        {title}
      </h3>
      <p className="mt-3 font-serif text-[14px] leading-[1.65] text-chalk-mid">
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
