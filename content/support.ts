import { POSTER_START_ROUTE } from "@/lib/poster-start";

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

export interface SupportOverviewItem {
  label: string;
  value: string;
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

export interface HelpFaqItem {
  question: string;
  answer: readonly string[];
}

export interface HelpFaqGroup {
  id: string;
  title: string;
  items: readonly HelpFaqItem[];
}

export const HELP_FAQ_GROUPS: readonly HelpFaqGroup[] = [
  {
    id: "porudzbina",
    title: "Kako poručiti poster?",
    items: [
      {
        question: "Kako naručujem poster?",
        answer: [
          "Proces je direktan: odabereš stil, pošalješ fotografiju svog automobila ili nam kažeš koji model voziš, i mi preuzimamo sve ostalo. Dizajniramo poster, šaljemo preview pre nego što krenemo dalje, i tek onda dolazimo do finalnog koraka. Nije potrebno da imaš sve unapred — razgovor je deo procesa.",
        ],
      },
      {
        question: "Šta mi je potrebno za početak?",
        answer: [
          "Dovoljno je da znaš koji automobil voziš i koji stil postera ti se dopada. Fotografija pomaže, ali nije obavezna od prvog koraka. Možeš nas kontaktirati i sa samo jednom rečenicom, a mi ćemo te voditi od tamo.",
        ],
      },
      {
        question: "Radite li samo sa određenim tipovima automobila?",
        answer: [
          "Ne. Posterium radi postere za sve automobile — od klasika i youngtimera do savremenih modela. Važno je da poster liči na tebe i tvoj automobil, bez obzira na marku ili godište.",
        ],
      },
    ],
  },
  {
    id: "fotografije",
    title: "Fotografije i prilagođavanje",
    items: [
      {
        question: "Kakvu fotografiju treba da pošaljem?",
        answer: [
          "Najkorisnija je fotografija snimljena na dnevnoj svetlosti, gde je ceo automobil vidljiv u kadru bez zaklanjanja. Što je pozadina neutralnija, to bolje — ali nemoj da te to sputava. Čak i fotografija snimljena telefonom može biti dovoljna ako je kadar jasan.",
        ],
      },
      {
        question: "Šta ako nemam dobru fotografiju automobila?",
        answer: [
          "Nije problem. Javimo se i bez savršenog materijala. Ako fotografija nije dovoljno dobra, možemo proceniti šta je upotrebljivo ili, uz tvoju saglasnost, potražiti referentnu sliku za isti model i generaciju. Potreban nam je samo tačan naziv automobila.",
        ],
      },
      {
        question: "Mogu li da personalizujem poster — tekst, boje, raspored?",
        answer: [
          "Da. Svaki poster je personalizovan, a ti biraš smer — stil, osećaj, ono što je za tebe bitno na autu. Ako imaš konkretne želje oko teksta, rasporeda ili detalja, to možeš navesti pri samom poručivanju ili tokom komunikacije pre finala.",
        ],
      },
    ],
  },
  {
    id: "isporuka",
    title: "Isporuka i pregled dizajna",
    items: [
      {
        question: "Da li dobijam preview pre isporuke?",
        answer: [
          "Da, svakako. Pre nego što poster krene u finalnu pripremu, šaljemo ti preview na email. Ako nešto nije onako kako si zamišljao, tu smo za korekciju. Niko ne prelazi na sledeći korak bez tvog odobrenja.",
        ],
      },
      {
        question: "Koliko traje izrada postera?",
        answer: [
          "Preview obično stiže za 2–3 radna dana. Finalna priprema i pakovanje traju još 1–2 radna dana od trenutka kada odobriš dizajn. Isporuka potom zavisi od lokacije — u proseku između 2 i 21 radnog dana.",
        ],
      },
      {
        question: "Kakav je format isporuke — digitalni ili fizički poster?",
        answer: [
          "Posterium nudi oboje. Digitalni poster je visokorezolucionalni fajl koji možeš štampati gde i kako ti odgovara. Fizički poster dolazi uredno upakovan i spreman za okačenje.",
        ],
      },
    ],
  },
  {
    id: "placanje",
    title: "Plaćanje",
    items: [
      {
        question: "Kako funkcioniše plaćanje?",
        answer: [
          "Plaćanje ide direktno kroz Posterium. Standardne opcije plaćanja su dostupne, uključujući kartice i bankarski transfer. Ako imaš pitanje o konkretnom načinu pre porudžbine — slobodno nam se javi.",
        ],
      },
      {
        question: "Da li se plaća unapred ili posle previewa?",
        answer: [
          "Detalji plaćanja se dogovaraju u komunikaciji. Ako imaš pitanje vezano za iznos, redosled koraka ili uslove — navedi to pri kontaktu i sve ćemo razjasniti pre nego što proces krene.",
        ],
      },
    ],
  },
  {
    id: "izmene",
    title: "Izmene i zadovoljstvo kupaca",
    items: [
      {
        question: "Mogu li da tražim izmene posle previewa?",
        answer: [
          "Da. Manje korekcije su deo procesa — ako preview nije tačno onako kako si zamislio, javiš nam šta treba izmeniti i mi to radimo pre finalnog koraka. Cilj je da dobiješ poster koji zaista želiš da okačiš.",
        ],
      },
      {
        question: "Šta ako final poster ne ispuni moja očekivanja?",
        answer: [
          "Razgovor je uvek moguć. Ako imaš konkretan komentar ili nezadovoljstvo, javi nam se direktno i zajedno ćemo naći rešenje. Posterium radi sa malim brojem porudžbina i svaku tretiramo lično.",
        ],
      },
    ],
  },
] as const satisfies readonly HelpFaqGroup[];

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
