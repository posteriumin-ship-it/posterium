import type { Metadata } from "next";
import { PosterSupportPage } from "@/components/poster-world/support/PosterSupportPage";
import { POSTER_START_ROUTE } from "@/lib/poster-start";

export const metadata: Metadata = {
  title: "About",
  description:
    "Posterium priča u MVP obliku: zašto postoji, kako radi i zašto poster nije generički template nego lična automobilska priča.",
};

export default function PosterAboutPage() {
  return (
    <PosterSupportPage
      eyebrow="Posterium · About"
      title="Automobil kao lična priča."
      intro="Posterium nema smisla kao generičan katalog dekoracije. Vrednost je u tome da automobil koji nekome nešto znači dobije mesto na zidu bez osećaja masovne proizvodnje, šablona i slučajnog dizajna."
      summary="About strana nije tu da popuni footer. U conversion toku ona radi posao poverenja: objašnjava zašto ovaj projekat postoji, kako radi i zašto custom poster nije tretiran kao običan proizvod sa police."
      overviewTitle="Zašto postoji"
      overviewItems={[
        { label: "Pristup", value: "Jedan-na-jedan, ne katalog bez lica." },
        {
          label: "Bez",
          value: "Šablona, automatizacije i generičke dekoracije.",
        },
        {
          label: "Cilj",
          value: "Poster koji deluje dovoljno lično da ostane na zidu godinama.",
        },
      ]}
      primaryAction={{
        label: "Idi na start",
        href: POSTER_START_ROUTE,
      }}
      secondaryAction={{
        label: "Proveri photo guide",
        href: "/posteri/photo-guide",
      }}
      highlights={[
        {
          eyebrow: "Poreklo",
          title: "Nastalo iz potrebe, ne iz šablona.",
          body: "Posterium pravac je najjači kada deluje kao posledica stvarne ljubavi prema automobilima, a ne kao još jedan lifestyle template sa generičkim printovima.",
        },
        {
          eyebrow: "Rad",
          title: "Ručno, pažljivo i bez viška buke.",
          body: "Ton brenda ne treba da bude glamurozan bez pokrića. Jači je kada mirno objasni da svaka linija, tipografija i proporcija služe autu koji je u centru priče.",
        },
        {
          eyebrow: "Poverenje",
          title: "Znaš zašto bi kliknuo dalje.",
          body: "Kada about strana radi svoj posao, korisnik iz nje izlazi sa više poverenja i jasnijim razlogom da krene ka startu, ne sa još više pitanja.",
        },
      ]}
      sections={[
        {
          eyebrow: "Kako je počelo",
          title: "Prvo je trebalo da postoji samo jedan poster.",
          body: [
            "Posterium pravac ima smisla samo ako ostane blizu toj početnoj logici: želji da automobil koji nekome nešto znači dobije dostojan, miran i trajan oblik na zidu.",
            "To je dobar temelj i za custom coded sajt, jer sprečava da iskustvo sklizne u generički ecommerce dekor rečnik.",
          ],
          note: "Brand role · poreklo objašnjava ton",
        },
        {
          eyebrow: "Kako radimo",
          title: "Auto je centralni lik, ne dekorativni rekvizit.",
          body: [
            "Dobar Posterium MVP treba da objasni da rad ne polazi od slučajnog predloška, već od konkretnog auta, njegovih proporcija, detalja i načina na koji vlasnik želi da ga pamti.",
            "Zbog toga je i ceo editorial poster world na sajtu smislen: ne vodi te kroz kartice, nego kroz proces u kome auto postaje poster.",
          ],
          note: "System fit · brend i UX govore isti jezik",
        },
        {
          eyebrow: "Šta nije",
          title: "Nije masovna proizvodnja sa drugim imenom.",
          body: [
            "Ako ovu stranu ne kažemo jasno, ceo sajt lako sklizne u utisak da je sve samo lepše upakovan katalog. To ne bi bilo pošteno ni prema brendu ni prema korisniku.",
            "Zato about mora da ostane tih, precizan i jasan: ovo nije template sa logom auta, nego poster koji treba da izdrži lično značenje.",
          ],
          note: "Trust · jasno odvaja brend od generičke ponude",
        },
        {
          eyebrow: "Zašto sad",
          title: "Zdrav foundation počinje od iskrenog objašnjenja.",
          body: [
            "Kada route contract još nije kompletan, about strana pomaže da se korisnik ipak ne oseća izgubljeno. Ona vraća smisao između landing priče i start stranice.",
            "To je posebno važno dok gradimo custom coded MVP: dizajn može da bude premium, ali poverenje dolazi tek kada svaka stranica radi tačno ono što obećava.",
          ],
          note: "MVP role · trust layer pre conversion-a",
        },
      ]}
      footerNote="Posterium · about page · trust before the click"
    />
  );
}
