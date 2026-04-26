export const POSTERIUM_CONTACT_FORM_URL = "https://posteriumin.com/en/pages/contact";
export const POSTERIUM_INSTAGRAM_URL = "https://www.instagram.com/posterium.in";
export const POSTERIUM_EMAIL = "posterium.in@gmail.com";
export const POSTERIUM_EMAIL_HREF = `mailto:${POSTERIUM_EMAIL}`;
export const POSTERIUM_PHONE = "066072441";
export const POSTERIUM_PHONE_HREF = `tel:${POSTERIUM_PHONE}`;

export const SHARED_HELP_HREF = "/pomoc";
export const SHARED_CONTACT_HREF = "/kontakt";
export const SHARED_POSTER_CONTACT_HREF = "/kontakt#poster";
export const SHARED_MODEL_CONTACT_HREF = "/kontakt#modeli";
export const SHARED_GENERAL_CONTACT_HREF = "/kontakt#opste";

export interface SupportAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface HelpQuickEntry {
  title: string;
  body: string;
  href: string;
  tone: "warm" | "dark";
}

import { POSTER_START_ROUTE } from "@/lib/poster-start";

export interface SupportOverviewItem {
  label: string;
  value: string;
}

export interface SupportStep {
  label: string;
  title: string;
  body: string;
}

export interface SupportFaqItem {
  question: string;
  answer: readonly string[];
  actions?: readonly SupportAction[];
}

export interface ContactIntent {
  id: "poster" | "modeli" | "opste";
  eyebrow: string;
  title: string;
  body: string;
  whenToUse: string;
  sendItems: readonly string[];
  nextStep: string;
  primaryAction: SupportAction;
  secondaryAction?: SupportAction;
}

export interface ContactChannel {
  title: string;
  body: string;
  bestFor: string;
  note: string;
  action: SupportAction;
}

export const HELP_QUICK_ENTRIES = [
  {
    title: "Kako poručiti poster?",
    body: "Na live sajtu tok je jasan: izaberi stil, pošalji model ili fotografiju, pa čekaš preview pre finala.",
    href: "#posteri",
    tone: "warm",
  },
  {
    title: "Fotografija i izbor dizajna.",
    body: "Dnevno svetlo, ceo automobil i čist kadar pomažu najviše. Ako nemaš dobru fotografiju, možemo raditi i iz reference.",
    href: "/posteri/photo-guide",
    tone: "warm",
  },
  {
    title: "Modeli: dostupnost i inquiry.",
    body: "Za modele je sledeći korak ručna provera komada, skale ili build fit-a. Nema checkout glume.",
    href: "#modeli",
    tone: "dark",
  },
  {
    title: "Kontakt i sledeći korak.",
    body: "Ako odgovor nije na strani, kontakt ide kroz email, formu ili Instagram, uz jasan signal šta da pošalješ.",
    href: SHARED_CONTACT_HREF,
    tone: "dark",
  },
] as const satisfies readonly HelpQuickEntry[];

export const HELP_OVERVIEW_ITEMS = [
  {
    label: "1-na-1",
    value: "Posterium na live sajtu stalno ponavlja da radi direktno s tobom, bez automatizacije i skrivenih koraka.",
  },
  {
    label: "Preview",
    value: "Preview dolazi pre finala i štampa ili završna priprema ne kreću bez tvog odobrenja.",
  },
  {
    label: "Ako nemaš sve",
    value: "Dovoljan je tačan model automobila. Ako fotografija nije savršena, Posterium procenjuje, dorađuje ili nalazi referencu.",
  },
] as const satisfies readonly SupportOverviewItem[];

export const HELP_PROCESS_STEPS = [
  {
    label: "01",
    title: "Reci nam koji automobil voziš.",
    body: "Photo Guide i About na live sajtu stalno vraćaju isti signal: dovoljan je tačan model automobila, a specifikacije i reference Posterium može da proveri zajedno sa tobom.",
  },
  {
    label: "02",
    title: "Pošalji fotografiju ili prepusti referencu nama.",
    body: "Dobra fotografija pomaže, ali nije uslov da proces stane. Ako kadar nije dobar, Posterium na live sajtu otvoreno nudi procenu ili pronalazak odgovarajuće reference.",
  },
  {
    label: "03",
    title: "Mi radimo dizajn i šaljemo preview.",
    body: "Na home, help centru i photo guide-u proces je isti: ručna obrada, pažljivo slaganje kompozicije i preview na odobrenje pre završnog koraka.",
  },
  {
    label: "04",
    title: "Posle odobrenja ide završna priprema.",
    body: "Live sajt vezuje ovu fazu za završnu štampu i isporuku, dok help centar pominje i high-res final. Shared trust sloj zato ovde ostaje oprezan i ne zaključava više od onoga što je jasno potvrđeno.",
  },
] as const satisfies readonly SupportStep[];

export const AFTER_CLICK_ITEMS = [
  {
    label: "Poster",
    value:
      "Na live sajtu preview za poster dolazi u roku od 2–3 radna dana, a manje izmene su deo procesa pre finalne potvrde.",
  },
  {
    label: "Modeli",
    value:
      "Za modele sledeći korak je ručna provera dostupnosti, statusa komada ili build fit-a. To je bliže inquiry-ju nego klasičnom shop checkout-u.",
  },
  {
    label: "Kontakt",
    value:
      "Ako nisi siguran šta dalje, live help centar vodi ka direktnom kontaktu. Email ima prioritet, a kontakt forma i Instagram ostaju dodatni kanali.",
  },
] as const satisfies readonly SupportOverviewItem[];

export const POSTER_FAQ_ITEMS = [
  {
    question: "Kako da poručim poster?",
    answer: [
      "Help centar na live sajtu kaže vrlo jednostavno: izaberi stil postera koji ti se dopada, pošalji fotografiju automobila i osnovne informacije, a zatim Posterium preuzima dizajn, dorade i komunikaciju.",
      "To znači da support sloj ne treba da glumi builder sa stotinu koraka. Dovoljno je da jasno objasni šta pripremaš i gde ulaziš u pravi tok.",
    ],
    actions: [
      { label: "Poster start", href: POSTER_START_ROUTE },
      { label: "Izbor dizajna", href: POSTER_START_ROUTE },
    ],
  },
  {
    question: "Koje fotografije treba da pošaljem?",
    answer: [
      "Live photo guide traži isto što i help centar: jasnu, dobro osvetljenu fotografiju na kojoj je automobil u potpunosti vidljiv i nije zaklonjen.",
      "Najbezbedniji kadar je onaj u kom se dobro vide linije auta i nema previše tame, sečenih delova ili haosa oko vozila.",
    ],
    actions: [
      { label: "Vodič za fotografije", href: "/posteri/photo-guide" },
      { label: "Poster help", href: "/posteri/help" },
    ],
  },
  {
    question: "Šta ako nemam dobru fotografiju automobila?",
    answer: [
      "I help centar i photo guide kažu da to nije blokada. Ako fotografija nije dovoljno dobra, Posterium može da proceni kadar ili da, uz tvoju saglasnost, koristi referentne slike istog modela.",
      "Važan je tačan model automobila i dovoljno jasan smer. To je dosledno i na About strani: sve ostalo Posterium rešava zajedno s tobom.",
    ],
    actions: [{ label: "Idi na kontakt za poster", href: SHARED_POSTER_CONTACT_HREF }],
  },
  {
    question: "Da li mogu da tražim izmene i da li dobijam preview pre štampe?",
    answer: [
      "Da. Live FAQ otvoreno kaže da su manje korekcije uključene i da je cilj da budeš potpuno zadovoljan finalnim izgledom.",
      "Takođe, preview ide na email pre bilo kakve završne štampe ili finalne pripreme. Štampa ili završni korak kreću tek nakon tvog odobrenja.",
    ],
  },
  {
    question: "Koliko traje pregled dizajna, štampa i isporuka?",
    answer: [
      "Na live home FAQ-u trenutno stoji: preview 2–3 radna dana, štampa i pakovanje 1–2 radna dana nakon odobrenja, a isporuka zavisi od zemlje i ide u proseku 2–21 radni dan.",
      "Pošto se live help i product slojevi delimično razlikuju po detaljima, shared trust sloj treba da komunicira ove rokove kao očekivanje, ali ne i kao apsolutnu garanciju bez potvrde.",
    ],
    actions: [{ label: "Kontakt za potvrdu roka", href: SHARED_POSTER_CONTACT_HREF }],
  },
  {
    question: "Šta ako nisam siguran koji stil da izaberem?",
    answer: [
      "I home FAQ i photo guide rešavaju ovo bez komplikacije: stil menja estetiku, ne nivo pažnje. Ako nisi siguran, ostavi napomenu u startu ili se javi pre nego što kreneš.",
      "Posterium ton na live sajtu nije 'izaberi savršeno unapred', nego 'kreni sa dovoljno dobrim smerom, pa ćemo zajedno izoštriti finalni pravac'.",
    ],
    actions: [{ label: "Kontakt", href: SHARED_POSTER_CONTACT_HREF }],
  },
] as const satisfies readonly SupportFaqItem[];

export const MODEL_FAQ_ITEMS = [
  {
    question: "Kako da znam da li mi treba metalni model ili model na sklapanje?",
    answer: [
      "Live navigacija za modele već pravi jasnu razliku: kolekcionarski metalni modeli idu kroz skale i gotove komade, dok modeli na sklapanje idu kroz build kategorije i hobi logiku.",
      "Zato support sloj ne treba da ih tretira kao isti proizvod. Metalni model biraš kao gotov collector predmet, a build model kao proces i iskustvo sklapanja.",
    ],
    actions: [{ label: "Otvori modele", href: "/modeli" }],
  },
  {
    question: "Šta znače dostupno, na upit, bez komada ili pre-order?",
    answer: [
      "Na live model proizvodima vidi se da dostupnost nije uvek jednostavna: postoje aktivni komadi, out-of-stock stanja i pre-order oznake, uz poziv da se dostupnost proveri email-om ili Instagramom.",
      "U custom coded sajtu zato statusi `dostupno`, `na upit` i `bez komada` treba da ostanu pošten prevod te logike, ne lažni stock sync.",
    ],
    actions: [{ label: "Kontakt za modele", href: SHARED_MODEL_CONTACT_HREF }],
  },
  {
    question: "Kako proveravam model koji nije na stanju?",
    answer: [
      "Najdirektniji signal sa live model strana je: proveri dostupnost preko email-a ili Instagrama. To važi i za out-of-stock kit modele i za komade koji nisu odmah aktivni.",
      "Na custom coded sajtu taj trenutak treba da vodi kroz inquiry, pa zatim u jasan kontakt korak sa imenom modela, statusom i pitanjem koje proveravaš.",
    ],
    actions: [{ label: "Idi na kontakt za model", href: SHARED_MODEL_CONTACT_HREF }],
  },
  {
    question: "Koliko traje slanje modela i šta je sledeći korak posle pitanja?",
    answer: [
      "Live model product stranice pominju 2–3 dana za aktivne modele i duži rok za one koji nisu na stanju, dok shipping policy na sajtu navodi da proizvod koji nije na stanju može trajati i duže. To je trenutno jedna od stvari koje nisu potpuno usklađene na live sajtu.",
      "Zato shared help sloj za modele treba da obećava samo ono što je sigurno: prvo ide potvrda dostupnosti, pa tek onda precizan rok i sledeći operativni korak.",
    ],
  },
  {
    question: "Šta je najbolje da pošaljem uz model pitanje?",
    answer: [
      "Ako imaš konkretan model, pošalji ime ili link proizvoda. Dodaj da li pitaš za metalni ili build pravac i da li proveravaš dostupnost, skalu, status komada ili fit za svoj nivo.",
      "To je najbliže načinu na koji live sajt danas vodi model komunikaciju: kratko, direktno i uz dovoljno konteksta da odgovor ne kreće iz nule.",
    ],
  },
] as const satisfies readonly SupportFaqItem[];

export const CONTACT_OVERVIEW_ITEMS = [
  {
    label: "Email",
    value: "Na live `contact-information` policy strani email ima prioritet. To treba da bude glavna činjenica i na custom kontakt sloju.",
  },
  {
    label: "Kontakt forma",
    value: "Live kontakt forma postoji, ali sama po sebi ne razdvaja poster od model pitanja. Zato custom `/kontakt` prvo razdvaja razlog javljanja.",
  },
  {
    label: "Šta da pošalješ",
    value: "Poster traži model, stil i eventualno fotografiju. Model traži link ili ime komada, status pitanja i da li je metalni ili build pravac.",
  },
] as const satisfies readonly SupportOverviewItem[];

export const CONTACT_INTENTS = [
  {
    id: "poster",
    eyebrow: "Posterium · Posteri",
    title: "Poster pitanje, izbor stila ili start pre porudžbine.",
    body: "Koristi ovo kada ti treba smer pre starta, potvrda oko fotografije, preview-a, dorada ili roka izrade.",
    whenToUse:
      "Najbolje radi kada još nisi siguran da li je materijal dobar ili kada želiš da skineš dilemu pre nego što uđeš u poster start.",
    sendItems: [
      "tačan model automobila ili generaciju",
      "fotografiju ako je već imaš, ili napomenu da treba referenca",
      "stil koji ti je najbliži ili kratak opis osećaja koji želiš",
    ],
    nextStep:
      "Ako si već spreman, poster start ostaje najkraći put. Ako ti treba potvrda ili smer pre toga, koristi kontakt i pošalji ovaj minimum informacija.",
    primaryAction: { label: "Idi na poster start", href: POSTER_START_ROUTE },
    secondaryAction: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
  },
  {
    id: "modeli",
    eyebrow: "Posterium · Modeli",
    title: "Dostupnost modela, status komada ili build pitanje.",
    body: "Koristi ovo kada još nisi na jednom inquiry toku ili kada hoćeš šire model pitanje pre konkretnog proizvoda.",
    whenToUse:
      "Pravo mesto je za proveru statusa, pitanje o skali, build fit-u ili traženje sličnog komada kada konkretan model nije aktivan.",
    sendItems: [
      "ime modela ili link ako ga već imaš",
      "da li pitaš za metalni model ili model na sklapanje",
      "da li proveravaš dostupnost, fit za nivo, rok ili sličan pravac",
    ],
    nextStep:
      "Ako već znaš tačan model, product inquiry ostaje najbolji put. Za širi model kontekst ili fallback koristi ovaj kontakt korak.",
    primaryAction: { label: "Otvori modele", href: "/modeli" },
    secondaryAction: { label: "Pošalji email", href: POSTERIUM_EMAIL_HREF, external: true },
  },
  {
    id: "opste",
    eyebrow: "Posterium · Opšte",
    title: "Opšte pitanje, saradnja ili nešto između postera i modela.",
    body: "Koristi ovo kada pitanje ne pripada čisto jednom product toku ili kada ti je potreban najmirniji prvi ulaz.",
    whenToUse:
      "Dobar izbor za uvodna pitanja o brendu, saradnji, posebnim zahtevima ili situacije u kojima još ne želiš da ulaziš u detaljan product tok.",
    sendItems: [
      "kratko zašto se javljaš",
      "na koji deo sajta ili proizvoda se pitanje odnosi",
      "jednu jasnu rečenicu šta želiš da dobiješ kao sledeći odgovor",
    ],
    nextStep:
      "Opšti kontakt treba da te skrati do pravog kanala, a ne da te vrti između ruta. Zato ovde ostavljaš dovoljno konteksta da odgovor krene konkretno.",
    primaryAction: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
    secondaryAction: { label: "Pošalji Instagram poruku", href: POSTERIUM_INSTAGRAM_URL, external: true },
  },
] as const satisfies readonly ContactIntent[];

export const CONTACT_CHANNELS = [
  {
    title: "Email",
    body: "Najčistiji i najpošteniji kanal prema live sajtu. `contact-information` policy eksplicitno kaže da email komunikacija ima prioritet.",
    bestFor:
      "Poster pitanja sa više konteksta, model dostupnost, slanje linka ili detaljniji uvod kada želiš da sve stoji jasno iz prve poruke.",
    note: "Najbolje radi kada odmah pošalješ model, stil, link ili kratak opis pitanja. Tako odgovor ne kreće iz nule.",
    action: { label: POSTERIUM_EMAIL, href: POSTERIUM_EMAIL_HREF, external: true },
  },
  {
    title: "Zvanična kontakt forma",
    body: "Live sajt već ima kontakt stranu i to je i dalje validan ulaz kada želiš zvanični kanal na kom poruka ostaje pregledna.",
    bestFor:
      "Opšta pitanja, duži uvod i situacije kada ne želiš da razgovor krene kroz DM.",
    note: "Forma na live sajtu ne razdvaja sama poster i model tok, pa je dobro da joj pošalješ jasan razlog javljanja i proizvodni kontekst.",
    action: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
  },
  {
    title: "Instagram",
    body: "Na live poster i model stranicama Instagram se stalno pojavljuje kao direktan fallback kanal za brža pitanja i proveru dostupnosti.",
    bestFor:
      "Kraća pitanja, brzi follow-up i situacije kada već znaš proizvod pa ti treba samo potvrda ili signal da li ima smisla nastaviti dalje.",
    note: "Ako pitanje nije kratko, i dalje pomaže da odmah pošalješ link proizvoda ili tačan model automobila.",
    action: { label: "Otvori Instagram", href: POSTERIUM_INSTAGRAM_URL, external: true },
  },
  {
    title: "Telefon",
    body: "Live `contact-information` policy navodi i telefon, ali uz jasan signal da email ima prioritet.",
    bestFor:
      "Kratak follow-up ili situacije kada ti treba brz lokalni kontakt, ali ne i kao primarni kanal za kompleksan poster ili model brief.",
    note: "U custom sloju telefon treba da bude pomoćni kanal, ne glavni poziv na akciju.",
    action: { label: POSTERIUM_PHONE, href: POSTERIUM_PHONE_HREF, external: true },
  },
] as const satisfies readonly ContactChannel[];
