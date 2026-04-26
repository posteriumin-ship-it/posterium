import type { Metadata } from "next";
import { PosterSupportPage } from "@/components/poster-world/support/PosterSupportPage";
import { POSTER_START_ROUTE } from "@/lib/poster-start";

export const metadata: Metadata = {
  title: "Help",
  description:
    "Posterium help centar za postere: kako poručuješ, kakvu fotografiju šalješ, kako ide preview, koje izmene postoje i šta možeš da očekuješ pre završne štampe i isporuke.",
};

export default function PosterHelpPage() {
  return (
    <PosterSupportPage
      eyebrow="Posterium · Help"
      title="Odgovori pre nego što kreneš."
      intro="Live help centar za postere već jasno pokriva ono što najčešće stoji između korisnika i starta: kako poručuješ, kakvu fotografiju šalješ, da li dobijaš preview, koliko ima izmena i kako izgleda završna priprema."
      summary="Ako ne vidiš odgovor koji tražiš, slobodno nam se javi. Posterium ton ovde ne glumi helpdesk, nego direktan razgovor o fotografiji, dizajnu, preview-u i onome što sledi pre nego što poster postane gotova stvar."
      overviewTitle="Najčešća pitanja"
      overviewItems={[
        {
          label: "Preview",
          value: "Preview ide pre završne štampe i na live sajtu stiže u roku od 2–3 radna dana.",
        },
        {
          label: "Fotografija",
          value: "Fotografija ne mora biti savršena. Ako kadar nije dobar, možemo proceniti ili koristiti referentni materijal.",
        },
        {
          label: "Dorade",
          value: "Manje korekcije su deo procesa dok ne budeš zadovoljan finalnim izgledom.",
        },
      ]}
      primaryAction={{
        label: "Idi na poster start",
        href: POSTER_START_ROUTE,
      }}
      secondaryAction={{
        label: "Otvori photo guide",
        href: "/posteri/photo-guide",
      }}
      highlights={[
        {
          eyebrow: "Kako poručiti",
          title: "Izaberi stil, pošalji osnovu, mi preuzimamo dalje.",
          body: "Live help centar to objašnjava bez komplikacije: izaberi stil postera, pošalji fotografiju automobila i osnovne informacije, a zatim Posterium vodi dizajn, dorade i komunikaciju.",
        },
        {
          eyebrow: "Fotografija",
          title: "Dobar kadar pomaže, ali nije uslov da staneš.",
          body: "Najbolji su jasni, dobro osvetljeni kadrovi, ali ako fotografija nije idealna, i dalje krećemo iz procene, reference i tačnog modela automobila.",
        },
        {
          eyebrow: "Preview i izmene",
          title: "Final ne ide naslepo.",
          body: "Preview i manje korekcije su deo procesa. Cilj je da dobiješ poster koji zaista želiš da okačiš, ne nešto što je zaključano posle prvog klika.",
        },
      ]}
      sections={[
        {
          eyebrow: "FAQ 01",
          title: "Kako da poručim poster?",
          body: [
            "Na live sajtu start je jednostavan: izabereš stil, pošalješ fotografiju i osnovne informacije, a zatim Posterium preuzima ručni rad na dizajnu i komunikaciji.",
            "To znači da ovaj help sloj ne treba da izmišlja dodatne korake. Njegov posao je da te pripremi za pravi start i da skine dilemu pre prvog slanja.",
          ],
          note: "Live help-centar · ordering logic",
        },
        {
          eyebrow: "FAQ 02",
          title: "Koje fotografije treba da pošaljem?",
          body: [
            "Najbolji rezultat daju jasne, dobro osvetljene fotografije na kojima se auto vidi u celini i nije zaklonjen. Photo Guide na live sajtu posebno upozorava na previše taman kadar, zaklonjen automobil i isečene delove karoserije.",
            "Ako imaš više fotografija, možeš ih poslati. Posterium zatim bira ili kombinuje ono što najviše čuva identitet auta.",
          ],
          note: "Live photo guide · good input",
        },
        {
          eyebrow: "FAQ 03",
          title: "Šta ako nemam dobru fotografiju?",
          body: [
            "Help centar i About strana na live sajtu ponavljaju istu stvar: to nije blokada. Dovoljan je tačan model automobila, a po potrebi Posterium može da proceni kadar ili pronađe odgovarajuću referencu.",
            "Ako je fotografija blago mutna ili nije idealna, često i dalje ima smisla da je pošalješ. Najpoštenije je da procenu dobiješ odavde, a ne da odustaneš unapred.",
          ],
          note: "Live help-centar · fallback reference",
        },
        {
          eyebrow: "FAQ 04",
          title: "Mogu li da tražim izmene i da biram raspored teksta?",
          body: [
            "Da. Live help centar jasno kaže da su manje korekcije deo procesa i da se uzimaju u obzir želje oko teksta, rasporeda i ključnih detalja.",
            "To je važan trust signal za poster tok: ne dobijaš zaključan final bez prostora da kažeš da nešto treba da legne bolje.",
          ],
          note: "Preview + corrections",
        },
        {
          eyebrow: "FAQ 05",
          title: "Da li dobijam preview dizajna pre štampe?",
          body: [
            "Da. To je jedna od najkonkretnijih i najdoslednijih stvari na live sajtu: preview ide na email pre bilo kakvog završnog koraka.",
            "Štampa ili finalna priprema kreću tek nakon tvog odobrenja, što je i centralni trust signal poster pravca.",
          ],
          note: "Live FAQ · preview before print",
        },
        {
          eyebrow: "FAQ 06",
          title: "Koliko traje izrada i isporuka?",
          body: [
            "Na live home FAQ-u trenutno stoji da preview traje 2–3 radna dana, štampa i pakovanje 1–2 radna dana nakon odobrenja, a isporuka zavisi od zemlje i ide u proseku 2–21 radni dan.",
            "Zato support sloj treba da govori o rokovima kao realnom očekivanju, ali i da ostavi prostor za potvrdu kroz kontakt kada korisnik želi precizniji signal za svoj slučaj.",
          ],
          note: "Preview + printing + delivery",
        },
      ]}
      footerNote="Posterium · help centar · poster pitanja sa live sajta"
    />
  );
}
