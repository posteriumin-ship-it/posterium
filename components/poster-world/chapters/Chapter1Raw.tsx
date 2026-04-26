import { ChapterPanel } from "../ChapterPanel";

/**
 * Chapter 1 — "The raw photograph."
 * The car arrives on paper. No retouching yet, no type — just the image.
 */
export function Chapter1Raw() {
  return (
    <ChapterPanel
      phase="raw"
      mobilePosterPhase="raw"
      eyebrow="Korak 01"
      title="Tvoj kadar ili tačan model."
      body={
        <>
          <p>
            Kreće jednostavno. Pošalješ fotografiju ili nam kažeš tačan model
            auta koji hoćeš na zidu. Tu se hvata silueta, stav i razlog zašto
            baš taj auto ide u poster.
          </p>
          <p>
            Prvi korak nije studio atmosfera, nego tvoj input. Korisnik odmah
            mora da vidi od čega kreće Posterium priča.
          </p>
        </>
      }
      meta="01 / 03 — input, model, kadar"
    />
  );
}
