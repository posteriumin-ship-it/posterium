import type { Metadata } from "next";
import { PosterSupportPage } from "@/components/poster-world/support/PosterSupportPage";
import { POSTER_START_ROUTE } from "@/lib/poster-start";

export const metadata: Metadata = {
  title: "Photo Guide",
  description:
    "Posterium vodič za fotografije: kakav kadar pomaže, koje greške najviše kvare rezultat i kako proces izgleda ako nemaš idealnu fotografiju pri ruci.",
};

export default function PosterPhotoGuidePage() {
  return (
    <PosterSupportPage
      eyebrow="Posterium · Photo Guide"
      title="Tvoj automobil. Tvoj stil. Tvoj poster."
      intro="Live photo guide već daje zdrav okvir: pošalji svoju fotografiju ili prepusti nama da pronađemo referencu. Poster se radi 1-na-1, bez šablona, i dobar kadar pomaže da final odmah krene iz pravog pravca."
      summary="Ova strana ne traži savršenu reklamu za auto. Njena uloga je da objasni šta stvarno pomaže, šta najčešće kvari rezultat i kako proces i dalje može da krene i kada fotografija nije idealna."
      overviewTitle="Najviše pomaže"
      overviewItems={[
        { label: "Svetlo", value: "Dnevno svetlo i čitljive linije auta rade bolje od dramatičnih senki." },
        { label: "Ceo auto", value: "Live photo guide posebno upozorava na kadar u kom auto nije potpuno vidljiv." },
        {
          label: "Fallback",
          value: "Ako nisi siguran koju fotografiju da izabereš, Posterium može pomoći ili pronaći referencu online.",
        },
      ]}
      primaryAction={{
        label: "Idi na start",
        href: POSTER_START_ROUTE,
      }}
      secondaryAction={{
        label: "Otvori help",
        href: "/posteri/help",
      }}
      highlights={[
        {
          eyebrow: "Izbor stila",
          title: "Stil menja estetiku, ne pažnju prema detaljima.",
          body: "Live photo guide naglašava da svaki stil predstavlja drugačiji vizuelni pristup, ali da proces ostaje isti: pažljiv rad, čist dizajn i poster prilagođen baš tvom automobilu.",
        },
        {
          eyebrow: "Loš rezultat",
          title: "Najčešće greške su iste iznova.",
          body: "Previše taman kadar, zaklonjen automobil i sečeni delovi auta najčešće kvare rezultat jer Posterium tada nema čistu osnovu za proporciju i kompoziciju.",
        },
        {
          eyebrow: "Ako nisi siguran",
          title: "To nije blokada za start.",
          body: "Photo guide otvoreno kaže da možeš poslati kadar na procenu ili prepustiti Posterium timu da pronađe odgovarajuću referencu za isti model.",
        },
      ]}
      sections={[
        {
          eyebrow: "Korak 01",
          title: "Reci nam koji automobil voziš.",
          body: [
            "Photo guide prvo traži tačan model automobila. Ako nisi siguran oko motora ili specifikacija, live copy direktno kaže da ne brineš i da Posterium to proverava zajedno sa tobom.",
            "To je važan trust signal: proces ne staje na tehničkoj nedoumici ako je smer auta jasan.",
          ],
          note: "Live photo guide · model first",
        },
        {
          eyebrow: "Korak 02",
          title: "Pošalji fotografiju, ali samo ako je imaš.",
          body: [
            "Na live sajtu fotografija je opcionalna. Možeš poslati svoj kadar ili izabrati opciju da Posterium pronađe odgovarajuću referencu za tebe.",
            "To znači da photo guide treba da bude podrška za bolji input, a ne prepreka za ulazak u poster tok.",
          ],
          bullets: [
            "Izbegni previše taman kadar",
            "Izbegni zaklonjen automobil",
            "Pokušaj da ceo auto bude vidljiv",
          ],
          note: "Live bad examples · too dark / blocked / cropped",
        },
        {
          eyebrow: "Korak 03",
          title: "Mi dizajniramo poster u editorial tonu.",
          body: [
            "Live photo guide taj korak opisuje vrlo konkretno: čist, moderan poster u editorial stilu, prilagođen tvom automobilu i izabranom dizajnu.",
            "Tu je suština Posterium procesa: nije poenta samo da je slika 'dobra', nego da daje dovoljno dobru osnovu za precizan vizuelni identitet.",
          ],
          note: "Editorial direction · from live page",
        },
        {
          eyebrow: "Korak 04",
          title: "Pregled i završni korak.",
          body: [
            "Na live photo guide-u posle dizajna dobijaš preview pre finalne isporuke. Na drugim live poster stranicama taj isti momenat je vezan za odobrenje pre štampe i bezbedne isporuke.",
            "Zato photo guide ovde ne obećava više nego što je sigurno: preview dolazi pre finala, a zatim ide sledeći potvrđeni korak.",
          ],
          note: "Preview before final",
        },
      ]}
      footerNote="Posterium · photo guide · live teme bez generičnog stock copy-ja"
    />
  );
}
