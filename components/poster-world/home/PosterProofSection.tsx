import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import {
  PROOF_HERO_CARD,
  PROOF_SUPPORTING_CARDS,
  type PosterProofCard,
} from "./content";

const REVISION_STACK_CLASSES = [
  "left-[5%] top-[28%] z-10 w-[38%] -rotate-[10deg] opacity-65",
  "left-[20%] top-[18%] z-20 w-[40%] -rotate-[4deg] opacity-80",
  "left-[36%] top-[10%] z-30 w-[40%] rotate-[3deg] opacity-92",
  "left-[53%] top-[21%] z-40 w-[38%] rotate-[9deg] opacity-100",
] as const;

export function PosterProofSection() {
  return (
    <section
      id="poster-home-proof-section"
      aria-labelledby="poster-proof"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#15181c_0%,#1a1d21_100%)] text-paper-warm md:scroll-mt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_10%,rgb(231_111_81_/_0.2),transparent_24%),radial-gradient(circle_at_14%_12%,rgb(244_162_97_/_0.1),transparent_22%)]"
      />

      <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20 lg:py-24">
        <div className="max-w-[880px]">
          <p className="caption text-accent-soft">Proces / rezultat</p>
          <h2
            id="poster-proof"
            className="poster-home-display-caps mt-4 font-display text-[clamp(34px,10vw,64px)] uppercase md:text-[clamp(42px,5.3vw,82px)]"
          >
            Bez izmišljenih utisaka.
            <br />
            Samo stvarni dokazi.
          </h2>
          <p className="mt-5 max-w-[650px] font-serif text-[16px] leading-[1.6] text-paper-warm/74 md:text-[18px]">
            Ovde poverenje grade ono što je stvarno: proces, pregled pre
            završne pripreme, dorade i rezultat koji ima smisla i van ekrana.
          </p>
        </div>

        <div className="mt-10 md:mt-12">
          <ProofHeroCard card={PROOF_HERO_CARD} />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {PROOF_SUPPORTING_CARDS.map((card) => (
            <ProofSupportingCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofHeroCard({
  card,
}: {
  card: Extract<PosterProofCard, { kind: "image" }>;
}) {
  return (
    <article className="relative min-h-[620px] overflow-hidden rounded-[34px] border border-white/10 bg-[#0d1217] shadow-[0_42px_100px_-72px_rgb(0_0_0_/_0.96)] md:min-h-[600px] lg:min-h-[540px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]">
          <Image
            src={card.asset.src}
            alt={card.asset.alt}
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            priority
            className="select-none object-cover object-[58%_46%] brightness-[0.88] contrast-[1.04] saturate-[0.96] lg:object-[54%_48%]"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#091018_0%,rgb(9_16_24_/_0.99)_20%,rgb(9_16_24_/_0.94)_34%,rgb(9_16_24_/_0.78)_46%,rgb(9_16_24_/_0.46)_58%,rgb(9_16_24_/_0.16)_72%,transparent_100%),radial-gradient(circle_at_18%_24%,rgb(244_162_97_/_0.16),transparent_30%),radial-gradient(circle_at_74%_30%,rgb(231_111_81_/_0.18),transparent_30%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(4_7_11_/_0.48)_0%,transparent_22%,transparent_70%,rgb(4_7_11_/_0.62)_100%),radial-gradient(ellipse_at_74%_52%,transparent_28%,rgb(0_0_0_/_0.14)_62%,rgb(0_0_0_/_0.48)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[28%] hidden w-[32%] bg-[linear-gradient(90deg,rgb(9_16_24)_0%,rgb(9_16_24_/_0.82)_34%,rgb(9_16_24_/_0.22)_72%,transparent_100%)] blur-2xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[40%] bottom-[10%] h-16 rounded-full bg-black/40 blur-3xl"
      />

      <div className="relative z-10 flex min-h-[620px] items-end p-6 md:min-h-[600px] md:p-8 lg:min-h-[540px] lg:items-center lg:p-10 xl:p-12">
        <div className="max-w-[480px] lg:max-w-[450px]">
          <div className="flex items-center gap-4">
            <p className="caption text-accent-soft">{card.eyebrow}</p>
            <span className="h-px w-16 bg-accent-soft/32" />
          </div>
          <h3 className="poster-home-display-serif mt-6 font-serif text-[clamp(36px,10vw,68px)] text-paper-warm md:text-[clamp(46px,6vw,82px)] lg:max-w-[9ch]">
            {card.title}
          </h3>
          <p className="mt-6 max-w-[430px] font-serif text-[16px] leading-[1.62] text-paper-warm/76 md:text-[18px]">
            {card.body}
          </p>
          <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-accent-soft/22 bg-accent-soft/10 px-3.5 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent-soft" />
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-warm/62">
              {card.meta}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProofSupportingCard({ card }: { card: PosterProofCard }) {
  return (
    <article className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.055] p-5 backdrop-blur-sm md:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_14%,rgb(244_162_97_/_0.1),transparent_30%)]"
      />

      <div className="relative flex h-full min-h-[460px] flex-col">
        <p className="caption text-accent-soft">{card.eyebrow}</p>

        <div className="mt-4 flex min-h-[5.25rem] items-start md:min-h-[6rem]">
          <h3 className="font-serif text-[24px] leading-[1.08] text-paper-warm md:text-[28px]">
            {card.title}
          </h3>
        </div>

        <div className="mt-4 flex min-h-[6.5rem] items-start md:min-h-[7.5rem]">
          <p className="font-serif text-[14px] leading-[1.62] text-paper-warm/74 md:text-[15px]">
            {card.body}
          </p>
        </div>

        <div className="mt-7 flex min-h-[13.75rem] flex-1 items-start md:min-h-[14.875rem]">
          {card.kind === "text" ? <ProofPreviewNote /> : null}
          {card.kind === "revisions" ? <ProofRevisionsDeck card={card} /> : null}
          {card.kind === "image" ? <ProofFinalVisual card={card} /> : null}
        </div>

        <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-warm/45">
          {card.meta}
        </p>
      </div>
    </article>
  );
}

function ProofPreviewNote() {
  return (
    <div className="flex h-full w-full flex-col rounded-[22px] border border-accent-soft/18 bg-accent-soft/10 p-4">
      <div className="flex items-center justify-between gap-4 border-b border-paper-warm/10 pb-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-soft/86">
          Pregled
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-warm/42">
          Pre štampe
        </p>
      </div>
      <p className="mt-4 font-serif text-[20px] leading-[1.18] text-paper-warm">
        Dizajn proveravaš pre finalnog koraka, bez slepog poručivanja.
      </p>
      <div className="mt-auto pt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <span className="h-px bg-paper-warm/16" />
        <span className="rounded-full border border-accent-soft/24 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-soft">
          potvrđeno
        </span>
        <span className="h-px bg-paper-warm/16" />
      </div>
    </div>
  );
}

function ProofRevisionsDeck({
  card,
}: {
  card: Extract<PosterProofCard, { kind: "revisions" }>;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(160deg,rgb(255_246_232_/_0.08)_0%,rgb(255_255_255_/_0.03)_100%)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-[14%] bottom-6 h-8 rounded-full bg-black/35 blur-2xl"
      />

      {card.assets.map((asset, index) => (
        <div
          key={asset.id}
          className={cn(
            "absolute aspect-[2/3] rounded-[8px] border border-paper-warm/18 bg-paper-warm p-1 shadow-[0_22px_42px_-24px_rgb(0_0_0_/_0.72)]",
            REVISION_STACK_CLASSES[index] ?? REVISION_STACK_CLASSES[0],
          )}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[5px]">
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="(min-width: 1024px) 150px, (min-width: 768px) 190px, 42vw"
              className="select-none object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProofFinalVisual({
  card,
}: {
  card: Extract<PosterProofCard, { kind: "image" }>;
}) {
  return (
    <div className="flex h-full w-full items-start justify-center">
      <div className="relative w-[min(100%,210px)] rounded-[22px] border border-white/10 bg-[linear-gradient(160deg,rgb(255_246_232_/_0.1)_0%,rgb(255_255_255_/_0.035)_100%)] p-3 shadow-[0_28px_52px_-36px_rgb(0_0_0_/_0.72)]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[14px]">
          <Image
            src={card.asset.src}
            alt={card.asset.alt}
            fill
            sizes="(min-width: 1024px) 210px, (min-width: 768px) 260px, 70vw"
            className="select-none object-cover"
          />
        </div>
      </div>
    </div>
  );
}
