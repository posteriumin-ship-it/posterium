import { ChapterPanel } from "../ChapterPanel";

/**
 * Chapter 3 — Design choice.
 *
 * The car keeps its identity, but the poster gets the look that suits it
 * best. This beat is about choosing the design direction that should carry
 * through to the approved final poster.
 */
export function Chapter4Morph() {
  return (
    <ChapterPanel
      phase="final"
      mobilePosterPhase="final"
      eyebrow="Korak 03"
      title="Preview, korekcije, pa final."
      body={
        <>
          <p>
            Kada smer legne, dobijaš preview. Tek posle tvoje potvrde i manjih
            korekcija poster ide u završni korak.
          </p>
          <p>
            To je deo zbog kog final ne deluje kao lep sajt render, nego kao
            komad koji stvarno ima smisla na zidu.
          </p>
        </>
      }
      meta="03 / 03 — preview, korekcije, final"
    />
  );
}
