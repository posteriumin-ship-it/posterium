import type { Metadata } from "next";
import { PosterHelpPage } from "@/components/poster-world/support/PosterHelpPage";
import { POSTERIUM_EMAIL, POSTERIUM_EMAIL_HREF, SHARED_CONTACT_HREF } from "@/content/support";

export const metadata: Metadata = {
  title: "Pomoć za postere",
  description:
    "Odgovori na najčešća pitanja o Posterium posterima: kako poručiti, fotografije, pregled dizajna, izmene i isporuka.",
};

export default function HelpPage() {
  return (
    <PosterHelpPage
      hero={{
        title: "Treba ti pomoć?",
        paragraphs: [
          "Tu smo da ceo proces izrade tvog postera bude jednostavan, jasan i bez stresa.",
          "Ovde možeš pronaći odgovore na najčešća pitanja — od poručivanja i fotografija, do pregleda dizajna, izmena i isporuke.",
          "Ako ne vidiš odgovor koji tražiš, slobodno nam se javi. Radimo direktno sa tobom, bez automatizovanih i skrivenih koraka.",
        ],
        boldLine: "Tvoj poster. Tvoj automobil. Kako treba.",
        cta: { label: "Kontaktiraj nas", href: SHARED_CONTACT_HREF },
      }}
      groups={[
        {
          title: "Kako poručiti poster?",
          items: [
            {
              question: "Kako da poručim poster?",
              answer: [
                "Poručivanje počinje izborom stila postera i slanjem osnovnih informacija o automobilu. Potrebno je da nam napišeš tačan model, godinu ako je znaš, i sve detalje koje želiš da budu prikazani na posteru. Nakon toga krećemo u pripremu dizajna i javljamo ti se ako je potrebno još nešto da razjasnimo.",
              ],
            },
            {
              question: "Koje fotografije treba da pošaljem?",
              answer: [
                "Najbolje je da pošalješ jasne fotografije na kojima se automobil vidi u celini, bez velikih prepreka ispred njega. Dnevno svetlo, čist kadar i vidljive linije automobila mnogo pomažu da poster izgleda precizno i profesionalno. Ako imaš više fotografija, slobodno ih pošalji — izabraćemo onu koja najviše odgovara za dizajn.",
              ],
            },
            {
              question: "Šta ako nemam dobru fotografiju automobila?",
              answer: [
                "Nije problem. Možeš nam poslati ono što imaš, a mi ćemo proceniti da li fotografija može da se iskoristi. Ako nije dovoljno dobra, možemo pomoći da pronađemo odgovarajuću referencu za isti model automobila, kako bi poster i dalje izgledao čisto i kvalitetno.",
              ],
            },
            {
              question: "Mogu li poručiti više postera?",
              answer: [
                "Da. Možeš poručiti više postera za isti automobil ili različite automobile. Ako želiš nekoliko stilova, više dimenzija ili poklon varijantu, napiši nam to pri poručivanju kako bismo sve pripremili na vreme.",
              ],
            },
            {
              question: "Mogu li tražiti izmene nakon porudžbine?",
              answer: [
                "Da, manje izmene su deo procesa. Pre finalne isporuke dobijaš pregled dizajna i tada možeš reći ako želiš korekciju teksta, rasporeda, detalja ili određenog elementa. Cilj je da finalni poster izgleda kako treba pre nego što bude završen.",
              ],
            },
          ],
        },
        {
          title: "Fotografije i prilagođavanje",
          items: [
            {
              question: "Koji uglovi su najbolji za fotografije?",
              answer: [
                "Najbolje rade kadrovi gde se automobil vidi jasno, najčešće iz prednjeg bočnog ugla ili zadnjeg bočnog ugla. Važno je da auto nije previše isečen, zaklonjen ili u mraku. Ako nisi siguran koji kadar je najbolji, pošalji više fotografija i mi ćemo ti pomoći da izaberemo najpogodniju.",
              ],
            },
            {
              question: "Mogu li poslati više fotografija za jedan poster?",
              answer: [
                "Da. Više fotografija često pomaže jer možemo bolje videti oblik, boju, detalje i karakter automobila. Čak i ako jedna fotografija bude glavna, ostale mogu pomoći kao referenca za detalje.",
              ],
            },
            {
              question: "Šta ako je fotografija blago mutna?",
              answer: [
                "Ako je fotografija samo blago mutna, možda i dalje može da posluži kao referenca. Ako su linije automobila, oblik i osnovni detalji vidljivi, često možemo nastaviti. Ako fotografija ne daje dovoljno informacija, predložićemo drugu opciju.",
              ],
            },
            {
              question: "Mogu li da biram gde će se tekst nalaziti na posteru?",
              answer: [
                "Možeš napisati svoje želje za raspored teksta, specifikacije i detalje koje želiš da budu istaknuti. Dizajn ipak prilagođavamo izabranom stilu i proporcijama automobila, kako bi krajnji rezultat bio vizuelno uravnotežen.",
              ],
            },
          ],
        },
        {
          title: "Isporuka i pregled dizajna",
          items: [
            {
              question: "Kada mogu da očekujem svoj poster?",
              answer: [
                "Vreme izrade zavisi od složenosti postera i trenutnog broja porudžbina, ali cilj je da prvi pregled dizajna dobiješ u dogovorenom roku. Digitalni poster se isporučuje emailom bilo gde u svetu posle odobrenja i potvrđenog plaćanja. Print + Digital je dostupan samo za Ex-YU/Balkan i potvrđuje se pre finalne isporuke.",
              ],
            },
            {
              question: "Da li dobijam pregled dizajna pre štampe?",
              answer: [
                "Da. Pre finalne isporuke dobijaš pregled dizajna. Tek nakon tvoje potvrde nastavljamo sa finalnom pripremom i ručnim dogovorom oko plaćanja. To je važan deo procesa jer želimo da budeš siguran u izgled postera pre završnog koraka.",
              ],
            },
            {
              question: "U kom formatu dobijam poster?",
              answer: [
                "Digitalni poster dobijaš kao visokorezolucioni fajl, spreman za lično čuvanje ili lokalnu štampu. Digitalna isporuka je dostupna worldwide. Štampani poster uz digitalni fajl dostupan je samo za Ex-YU/Balkan; ne postoji worldwide fizička isporuka.",
              ],
            },
          ],
        },
        {
          title: "Plaćanje",
          items: [
            {
              question: "Koje metode plaćanja su dostupne?",
              answer: [
                "Plaćanje ne ide pre pregleda zahteva i preview-a. Prvo pošalješ zahtev, Posterium pregleda detalje i fotografije, šalje preview ili dodatne instrukcije, a zatim dobijaš ručne instrukcije za plaćanje, link, fakturu ili dogovor u zavisnosti od porudžbine.",
              ],
            },
            {
              question: "Da li je pouzeće automatski dostupno?",
              answer: [
                "Ne. Pouzeće je samo zahtev za lokalne Print + Digital porudžbine i potvrđuje se ručno. Ako adresa, zemlja ili način isporuke traže dodatnu proveru, dogovor potvrđujemo pre bilo kakvog plaćanja.",
              ],
            },
          ],
        },
        {
          title: "Izmene i zadovoljstvo kupaca",
          items: [
            {
              question: "Šta ako mi se dizajn ne dopadne?",
              answer: [
                "Zato i postoji pregled pre finalne isporuke. Ako nešto ne izgleda kako si zamislio, možemo uraditi razumnu korekciju i uskladiti poster pre završnog fajla. Važno je da nam jasno napišeš šta želiš da promenimo.",
              ],
            },
            {
              question: "Da li je moguć povraćaj novca?",
              answer: [
                "Pošto je poster personalizovan i izrađuje se posebno za tvoj automobil, povraćaj zavisi od faze u kojoj se porudžbina nalazi. Ako rad još nije započet, dogovor je jednostavniji. Ako je dizajn već izrađen, gledamo da problem rešimo korekcijom i dogovorom.",
              ],
            },
          ],
        },
      ]}
      contact={{
        title: "I dalje imaš pitanja?",
        body: "Ako ne pronalaziš odgovor koji tražiš, slobodno nam se javi. Najbrže ćemo ti pomoći ako nam odmah napišeš koji automobil želiš na posteru i šta ti nije jasno oko procesa.",
        ctaLabel: "Kontaktiraj nas",
        ctaHref: SHARED_CONTACT_HREF,
        email: POSTERIUM_EMAIL,
        emailHref: POSTERIUM_EMAIL_HREF,
      }}
    />
  );
}
