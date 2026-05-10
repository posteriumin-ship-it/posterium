import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";

export const POSTERIUM_CONTACT_FORM_URL = "https://posteriumin.com/en/pages/contact";
export const POSTERIUM_INSTAGRAM_URL = "https://www.instagram.com/posterium.in";
export const POSTERIUM_EMAIL = "posterium.in@gmail.com";
export const POSTERIUM_EMAIL_HREF = `mailto:${POSTERIUM_EMAIL}`;
export const POSTERIUM_PHONE = "066072441";
export const POSTERIUM_PHONE_HREF = `tel:${POSTERIUM_PHONE}`;

export const SHARED_HELP_HREF = "/pomoc";
export const SHARED_CONTACT_HREF = "/kontakt";
export const SHARED_POSTER_CONTACT_HREF = "/kontakt#poster";
export const SHARED_MODEL_CONTACT_HREF = "/kontakt#poster";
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
  id: "poster" | "porudzbina" | "opste";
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
          "Preview obično stiže za 2–3 radna dana. Digitalni poster isporučujemo emailom bilo gde u svetu. Ako poručuješ Print + Digital u Ex-YU/Balkan regionu, finalna priprema i pakovanje traju još 1–2 radna dana posle odobrenja, a lokalna isporuka zavisi od zemlje i grada.",
        ],
      },
      {
        question: "Kakav je format isporuke — digitalni ili fizički poster?",
        answer: [
          "Digitalni poster je visokorezolucioni fajl koji isporučujemo emailom bilo gde u svetu. Print + Digital je dostupan samo za Ex-YU/Balkan, uz dogovor i potvrdu pre finalne isporuke.",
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
          "Plaćanje trenutno nije automatski checkout. Posle zahteva pregledamo porudžbinu, šaljemo preview, a zatim ručne instrukcije za plaćanje, link, fakturu ili dogovor u zavisnosti od porudžbine.",
        ],
      },
      {
        question: "Da li se plaća unapred ili posle previewa?",
        answer: [
          "Prvo šalješ zahtev, zatim Posterium pregleda detalje, šalje preview i tek onda dolazi ručni dogovor oko plaćanja. Pouzeće je samo zahtev za lokalne Print + Digital porudžbine i potvrđuje se ručno, nije automatska checkout opcija.",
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
    value: "Najbolji kanal za poster pitanja sa više detalja, slanje fotografija i dogovor oko porudžbine.",
  },
  {
    label: "Kontakt forma",
    value: "Dobar izbor kada želiš zvaničan ulaz za opšte pitanje ili duži uvod pre porudžbine.",
  },
  {
    label: "Šta da pošalješ",
    value: "Poster traži tačan model automobila, stil, eventualno fotografiju i osnovni kontekst porudžbine.",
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
      "Ako si već spreman, porudžbina postera ostaje najkraći put. Ako ti treba potvrda ili smer pre toga, koristi kontakt i pošalji ovaj minimum informacija.",
    primaryAction: { label: "Započni porudžbinu", href: POSTER_ORDER_ROUTE },
    secondaryAction: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
  },
  {
    id: "porudzbina",
    eyebrow: "Posterium · Porudžbina",
    title: "Pitanje o plaćanju, isporuci ili detaljima porudžbine.",
    body: "Koristi ovo kada znaš da želiš poster, ali ti treba potvrda oko plaćanja, formata, roka, isporuke ili fotografija.",
    whenToUse:
      "Najbolje radi kada želiš da razjasnimo praktične stvari pre finalne potvrde porudžbine.",
    sendItems: [
      "da li želiš digitalni poster ili Print + Digital za Ex-YU/Balkan",
      "zemlju/grad isporuke ako tražiš Print + Digital",
      "pitanje oko plaćanja, roka ili formata koje želiš da rešimo pre starta",
    ],
    nextStep:
      "Ako je sve jasno, idi direktno na poster porudžbinu. Ako treba dogovor, pošalji email sa osnovnim detaljima.",
    primaryAction: { label: "Započni porudžbinu", href: "/posteri/napravi" },
    secondaryAction: { label: "Pošalji email", href: POSTERIUM_EMAIL_HREF, external: true },
  },
  {
    id: "opste",
    eyebrow: "Posterium · Opšte",
    title: "Opšte pitanje, saradnja ili poseban zahtev.",
    body: "Koristi ovo kada pitanje ne pripada direktno porudžbini postera ili kada ti je potreban mirniji prvi ulaz.",
    whenToUse:
      "Dobar izbor za uvodna pitanja o brendu, saradnji, poklon porudžbinama ili posebnim zahtevima.",
    sendItems: [
      "kratko zašto se javljaš",
      "na koji deo poster toka se pitanje odnosi",
      "jednu jasnu rečenicu šta želiš da dobiješ kao sledeći odgovor",
    ],
    nextStep:
      "Opšti kontakt treba da te skrati do pravog kanala, ne da te vrti između ruta. Zato ovde ostavljaš dovoljno konteksta da odgovor krene konkretno.",
    primaryAction: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
    secondaryAction: { label: "Pošalji Instagram poruku", href: POSTERIUM_INSTAGRAM_URL, external: true },
  },
] as const satisfies readonly ContactIntent[];

export const CONTACT_CHANNELS = [
  {
    title: "Email",
    body: "Najbolji kanal kada pitanje ima više konteksta, fotografije ili detalje koje želiš da ostanu pregledni.",
    bestFor:
      "Poster pitanja sa više konteksta, slanje fotografija, pitanje oko porudžbine ili detaljniji uvod kada želiš da sve stoji jasno iz prve poruke.",
    note: "Najbolje radi kada odmah pošalješ model automobila, stil, fotografiju ili kratak opis pitanja. Tako odgovor ne kreće iz nule.",
    action: { label: POSTERIUM_EMAIL, href: POSTERIUM_EMAIL_HREF, external: true },
  },
  {
    title: "Zvanična kontakt forma",
    body: "Zvanična kontakt forma je validan ulaz kada želiš mirniji kanal za opšta pitanja ili duži uvod.",
    bestFor:
      "Opšta pitanja, duži uvod i situacije kada ne želiš da razgovor krene kroz DM.",
    note: "Najviše pomaže kada odmah napišeš razlog javljanja i osnovni kontekst porudžbine.",
    action: { label: "Otvori kontakt formu", href: POSTERIUM_CONTACT_FORM_URL, external: true },
  },
  {
    title: "Instagram",
    body: "Instagram ostaje direktan fallback kanal za brža pitanja oko fotografija, stila i statusa porudžbine.",
    bestFor:
      "Kraća pitanja, brzi follow-up i situacije kada već znaš kakav poster želiš pa ti treba samo potvrda sledećeg koraka.",
    note: "Ako pitanje nije kratko, i dalje pomaže da odmah pošalješ link proizvoda ili tačan model automobila.",
    action: { label: "Otvori Instagram", href: POSTERIUM_INSTAGRAM_URL, external: true },
  },
  {
    title: "Telefon",
    body: "Telefon je pomoćni kanal za kratak lokalni follow-up kada već postoji kontekst porudžbine.",
    bestFor:
      "Kratak follow-up ili situacije kada ti treba brz lokalni kontakt, ali ne i kao primarni kanal za kompleksan poster brief.",
    note: "Za detaljan poster brief email i forma ostaju pregledniji izbor.",
    action: { label: POSTERIUM_PHONE, href: POSTERIUM_PHONE_HREF, external: true },
  },
] as const satisfies readonly ContactChannel[];
