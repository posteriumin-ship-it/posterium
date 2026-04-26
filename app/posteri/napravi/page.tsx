import type { Metadata } from "next";
import { PosterSupportPage } from "@/components/poster-world/support/PosterSupportPage";
import {
  POSTER_START_ROUTE,
  buildLivePosterStartHref,
  getPosterDesignChoice,
} from "@/lib/poster-start";

export const metadata: Metadata = {
  title: "Napravi poster",
  description:
    "Pošten MVP start za Posterium poster: šta pripremaš, kako izgleda tok i gde trenutno vodi sledeći korak.",
};

export default async function StartPosterPage({
  searchParams,
}: {
  searchParams: Promise<{ design?: string | string[] }>;
}) {
  const { design } = await searchParams;
  const selectedDesign = getPosterDesignChoice(design);
  const hasSelectedDesign = Boolean(selectedDesign);
  const selectedDesignLabel = selectedDesign?.title ?? null;

  return (
    <PosterSupportPage
      eyebrow={
        hasSelectedDesign
          ? `Posterium · ${selectedDesign?.title}`
          : "Posterium · Start"
      }
      title={
        hasSelectedDesign
          ? `${selectedDesign?.title} je sačuvan kao tvoj pravac.`
          : "Kako započinje tvoj poster."
      }
      intro={
        hasSelectedDesign
          ? `${selectedDesign?.title} je već očitan kao izabrani stil i spreman je za sledeći korak poster toka. Dok custom intake još ne živi direktno u ovom repou, ovde dobijaš jasan pregled šta pripremaš, kako ide proces i gde nastavljaš dalje.`
          : "Ovo je početna stanica za poster tok u custom coded MVP-u. Umesto lažnog buildera, ovde prvo dobijaš jasan pregled šta treba da pripremiš, kako ide proces i koji je sledeći stvarno funkcionalan korak."
      }
      summary={
        hasSelectedDesign
          ? "Izabrani dizajn je sačuvan kroz URL parametar i tretira se kao pre-selected vrednost za nastavak toka. Tako izbor ne nestaje između koraka, iako finalni custom intake još nije implementiran direktno u ovom repou."
          : "Dok custom intake još ne živi u ovom repou, sledeći korak te vodi u postojeći Posterium start tok. Tako funnel ostaje pošten: priprema ovde, aktivan ručni start tamo."
      }
      overviewTitle="MVP contract"
      overviewItems={[
        ...(selectedDesignLabel
          ? [{ label: "Izabrani dizajn", value: selectedDesignLabel }]
          : []),
        { label: "Status", value: "Priprema i vođeni start su aktivni." },
        {
          label: "Potrebno",
          value: "Fotografija auta ili makar tačan model, plus detalji koji su ti bitni.",
        },
        {
          label: "Sledeće",
          value: hasSelectedDesign
            ? "Nastavljaš dalje sa već sačuvanim izborom dizajna dok custom intake ne sleti direktno ovde."
            : "Otvaraš postojeći start tok dok custom intake ne sleti direktno ovde.",
        },
      ]}
      primaryAction={{
        label: hasSelectedDesign
          ? "Nastavi sa izabranim dizajnom"
          : "Otvori trenutni start",
        href: buildLivePosterStartHref(selectedDesign?.slug),
        external: true,
      }}
      secondaryAction={{
        label: hasSelectedDesign ? "Promeni dizajn" : "Izaberi dizajn",
        href: POSTER_START_ROUTE,
      }}
      highlights={[
        {
          eyebrow: hasSelectedDesign ? "Dizajn" : "Korak 01",
          title: hasSelectedDesign ? "Pravac je već izabran." : "Izaberi pravac.",
          body: hasSelectedDesign
            ? `${selectedDesign?.title} trenutno stoji kao izabrani Posterium smer. Ako želiš drugi ton, jedan klik te vraća na grid sa svim dostupnim stilovima i custom opcijom.`
            : "Pre nego što pošalješ bilo šta, treba da znaš kakav poster želiš: čist editorial, heritage ton ili moderniji, oštriji pristup.",
        },
        {
          eyebrow: "Korak 02",
          title: "Spremi osnovu.",
          body: "Najbolji start je dobra fotografija. Ako je nemaš, dovoljan je i tačan model, generacija i nekoliko detalja koje ne želiš da izgubimo.",
        },
        {
          eyebrow: "Korak 03",
          title: "Pređi u aktivan tok.",
          body: hasSelectedDesign
            ? "MVP ne glumi checkout. Sledeći klik vodi na postojeći Posterium start tok, a izbor dizajna ostaje prosleđen kao deo nastavka."
            : "MVP ne glumi checkout. Sledeći klik vodi na postojeći Posterium start tok koji je već upotrebljiv dok se custom intake ne implementira ovde.",
        },
      ]}
      sections={[
        {
          eyebrow: "Šta pripremaš",
          title: "Počni od onoga što auto čini tvojim.",
          body: [
            "Ako imaš fotografiju koju voliš, to je najbolji početak. Ne mora biti studijska, ali treba da zadrži proporcije, boju i stav automobila koji želiš da vidiš na zidu.",
            "Ako nemaš dobru fotografiju, ovaj tok i dalje može da radi. Tačan model, generacija, boja i par referenci često su dovoljno dobra osnova da se priča ne raspadne na početku.",
          ],
          bullets: [
            "Fotografija ili tačan model automobila",
            "Ako želiš, tekst koji treba da stoji na posteru",
            "Napomena o stilu ili detalju koji ne sme da se izgubi",
          ],
          note: "MVP · priprema pre slanja",
        },
        {
          eyebrow: "Kako ide tok",
          title: hasSelectedDesign
            ? "Izbor dizajna je već upisan u sledeći korak."
            : "Start ostaje ručni, ali je jasan.",
          body: [
            hasSelectedDesign
              ? "Ovaj repozitorijum još nema završeni custom builder, upload i order persistence. Zato izabrani dizajn za sada čuvamo kao pre-selected signal umesto da glumimo kompletan checkout."
              : "Ovaj repozitorijum još nema završeni custom builder, upload i order persistence. Zato ne pokušavamo da simuliramo nešto što ne postoji.",
            hasSelectedDesign
              ? "Umesto toga, ovaj korak potvrđuje izbor pravca, priprema te za slanje materijala i vodi do trenutno stvarnog Posterium start toka bez gubitka konteksta."
              : "Umesto toga, start strana radi ono što treba: priprema te, usmerava i vodi do trenutno stvarnog Posterium start toka. Tako korisnik nigde ne upada u slepu ulicu.",
          ],
          note: "Bridge · custom site → postojeći aktivni tok",
        },
        {
          eyebrow: "Posle starta",
          title: "Slede pregled, dorade i potvrda.",
          body: [
            "Posterium pravac i dalje ostaje jedan-na-jedan. Poenta nije instant generisanje, nego da tvoj auto dobije final koji stvarno može da stoji na zidu.",
            "Zato je sledeća prava vrednost u preview-u i doradama, ne u tome da klikneš dvadeset opcija bez ikakvog konteksta.",
          ],
          note: "UX role · conversion bez lažnog checkout-a",
        },
        {
          eyebrow: "Ako nisi spreman",
          title: "Ne kreći na silu.",
          body: [
            "Ako još nisi siguran da li je fotografija dobra, photo guide je bolji sledeći korak od pukog klika na start.",
            "Ako imaš praktične nedoumice oko preview-a, dorada ili toga šta sve može da se personalizuje, help strana skida taj otpor pre nego što uopšte pošalješ osnovu.",
          ],
          note: "Sledeće rute · guide + help",
        },
      ]}
      footerNote="Posterium · start page · honest MVP bridge"
    />
  );
}
