import { ChapterPanel } from "../ChapterPanel";

/**
 * Chapter 2 — Craft.
 *
 * One beat, two quiet jobs:
 * - the photograph is cleaned and balanced,
 * - the poster gets its title and meta without overpowering the car.
 */
export function Chapter2Craft() {
  return (
    <ChapterPanel
      phase="specs"
      mobilePosterPhase="specs"
      eyebrow="Korak 02"
      title="Od toga slažemo poster."
      body={
        <>
          <p>
            Tek ovde ulaze dorada, kompozicija, naziv i specifikacije. Poenta
            je da poster dobije ritam, ali da auto i dalje ostane glavni fokus.
          </p>
          <p>
            Build ne treba da izgleda generički i “premium-studio”, nego kao
            pravi Posterium rezultat za automobilskog entuzijastu.
          </p>
        </>
      }
      meta="02 / 03 — build, dorada, detalji"
    />
  );
}
