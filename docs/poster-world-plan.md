# Poster World — centralni poster sistem

> Frontend logika, struktura sekcija, desktop vs mobile, skeleton.
> Ovaj dokument je priprema — ne finalni kod. Implementacija dolazi posle dogovora.

---

## 1. Jezgro ideje — poster kao protagonista

Posterium nije ecommerce sa "hero → cards → grid → FAQ" šablonom. On je **editorial automotive landing** gde jedan objekat — poster — nosi narativ.

Korisnik se ne kreće kroz proizvode. Korisnik se kreće **kroz jedan poster** dok se on razvija od sirove fotografije do obešene stvari na zidu. Scroll nije navigacija između sekcija — scroll je **kamera** koja vozi priču.

To znači tri nepogrešiva principa:

**(1) Poster je uvek prisutan.** Od prvog do poslednjeg piksela `/posteri`, poster je u vidnom polju. Nikad ne nestane da bi se pojavila "sekcija sa karticama". Sekcija *je* poster.

**(2) Tekst služi posteru, ne obrnuto.** Tekstualni blokovi su kao chapter headings u knjizi — uokviruju ono što poster u tom trenutku radi. Tekst ne takmiči se sa posterom, tekst ga komentariše.

**(3) Evolucija je linearna.** Poster se ne skače kroz stanja. On se *razvija*. Svaka faza gradi na prethodnu: fotografija postaje poster, poster dobija stil, stil dobija materijal, materijal dobija prostor. Nema backtracking-a, nema "verzija A/B/C". Jedan objekat, sedam stanja, u redosledu koji odgovara kako stvari nastaju u realnom procesu.

To je razlika između "sajt koji prodaje postere" i "sajt koji te uvlači u to kako poster postaje poster." Mi gradimo drugo.

---

## 2. Tehnička arhitektura — kako to zapravo radi

### 2.1 State machine

Jedno stanje, jedan source of truth. Deklarisano kao union:

```ts
type PosterPhase =
  | "opening"    // prazan papir, brand obećanje
  | "raw"        // neretuširana fotografija auta
  | "retouched"  // post-produkcija (micro-beat Design faze)
  | "composed"   // tipografija + kompozicija (micro-beat Design faze)
  | "styled"     // isti auto, različiti stilovi (cycling)
  | "material"   // zoom u papir, teksturu, printing
  | "placed"     // u realnom prostoru, na zidu
  | "final";     // fiksiran, uokviren, spreman za narudžbu
```

Osam faza tehnički, **sedam narativnih beatova** kako si ih opisao (Design je jedan narativni beat sa dva micro-sub-beata: retouch pa typography — to je ritam, ne dva odvojena poglavlja).

### 2.2 Šta drajvuje fazu

**IntersectionObserver**. Svako poglavlje (chapter panel) nosi `data-phase` atribut. Observer u parent komponenti sluša koji je panel trenutno "u fokusu" (50%+ u viewport-u), i postavlja globalni phase state na taj panel-ov phase.

```tsx
// Pseudokod — već imaš ovo u PinnedChapters.tsx,
// samo proširujemo sa 5 na 8 faza.
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (active) setPhase(active.target.dataset.phase as PosterPhase);
    },
    { threshold: [0.4, 0.5, 0.6] }
  );
  // observe all chapter panels...
}, []);
```

Ovo je *diskretna* smena faza. Za **intra-phase progress** (sub-progress unutar jedne faze — npr. u Material fazi poster rotira od 0° do 8° kako scrolluješ dalje), koristićemo `scroll-linked animations` preko CSS `animation-timeline: view()` gde je podržano, sa RAF fallback-om.

U prvoj iteraciji ne treba nam intra-phase progress. Samo diskretne faze sa smooth CSS tranzicijama između njih (duration-medium 520ms, expo ease — što je već u tokenima).

### 2.3 Sticky vs. normal scroll

Na desktop-u, dva DOM elementa su sticky:

| Element | Sticky? | Top offset |
|---|---|---|
| PosterHeader | ✅ | `top: 0` |
| Left column (PosterFrame) | ✅ | `top: 72px` (ispod headera) |
| Right column (chapter panels) | ❌ normal scroll | — |
| Pre-pinned hero (Chapter 0) | ❌ normal | — |
| Post-pinned sections (ako ikad dodamo FAQ itd) | ❌ normal | — |

Pinned sekcija je jedan **grid-wrapper** sa dve kolone. Parent je dovoljno visok da poster ostaje sticky kroz svih 6 chapter panel-a (Chapter 1-6). Chapter 7 (CTA) izlazi iz pinned sekcije — poster je tu već "final" i vizuelno se predaje kontekstu CTA bloka.

Na mobile-u, paradigma je drugačija. Detaljno ispod u sekciji 5.

### 2.4 Zašto ne GSAP / WebGL / shader (za sada)

Sve što treba, može se uraditi CSS-only + jedan `useEffect` sa `IntersectionObserver`. Konkretno:

- **Tranzicije između faza** → `transition: opacity, transform, filter` na phase-bound slojevima unutar PosterFrame-a
- **Fade + cross-dissolve između faza** → `opacity` + `mix-blend-mode: multiply` gde treba
- **Style variants (faza 4)** → CSS keyframes koje diskretno "listaju" stilove (kao slideshow sa 3 stanja po 2.5s svako, lupuje dok korisnik ne skrolluje dalje)
- **Material phase tekstura** → statička PNG/JPG sa CSS `filter` i `transform`
- **Placed phase** → SVG ili optimizovana JPG u overlay-u

GSAP je opravdan tek kad sinhronizujemo više elemenata sa scroll progress-om (npr. pored postera, tekst sa desne strane koji "piše se" kako scroll napreduje). Za MVP ne treba.

WebGL/shader je opravdan tek ako posterov tekstura treba da reaguje na svetlost, pokret miša ili 3D prikaz papira. Za MVP ne treba. Apsolutno ne treba za prvi launch.

---

## 3. Sedam narativnih faza — šta radi poster, šta radi tekst

Format: **[broj]** — **[naziv]** — poster radi X, tekst piše Y, prelazi u sledeću fazu preko Z.

### Faza 1 — Opening (phase: `opening`)

**Poster radi:** prazan papir u idle stanju — blago teksturiran, sa suptilno centriranim placeholder-om (npr. mali pravougaonik gde će jednog dana biti auto, sa "×" markerom za kompoziciju). Blago lebdi (slow bob animation, 6s cycle, 4px vertikalno — edge-expo, respektuje `prefers-reduced-motion`).

**Tekst radi:** brand promise. Dva reda serifom:
> *Tvoj auto, na tvom zidu.*
> *Jedan poster. Ručni rad. Printovan u Beogradu.*

Plus suptilna caption ispod: "Pomeri — priča počinje."

**Prelaz u Raw:** kako korisnik skroluje, prazan papir *ostaje papir* (papir je konstanta kroz sve faze — to je fizički objekat priče), ali na njegovu centralnu zonu se ulije sirova fotografija auta (crossfade + lagana skala od 0.96 → 1.0, 820ms expo). Papir se ne menja, samo dobija sadržaj.

**Editorial note:** Opening nije "hero sa CTA dugmetom". Opening je *pauza*. Korisnik koji je upravo došao iz gate-a treba da oseti "ovde se diše polako, ovde se radi pažljivo". Ako CTA stoji u opening-u, ukida priču pre nego što je počela.

### Faza 2 — Raw (phase: `raw`)

**Poster radi:** sirova fotografija auta — neretuširana, sa realnim environment-om (parking, ulica, garaža), neutralnim bojama, bez tipografije, bez kompozicije. Frame je 2:3, fotografija prekriva ~80% frame-a (ostavlja tanku paper margin).

**Tekst radi:** uvod u proces.
> *Sve kreće od jedne fotografije.*
> *Tvoje.*
>
> *Telefonom, kamerom, sa putovanja — nije važno. Važno je da je tvoja.*

Plus: mala caption sa *"01 · Fotografija"* u gornjem levom uglu tekstualnog bloka — editorial chapter marker.

**Prelaz u Retouched:** sirova fotografija prelazi u post-produciranu kroz layered crossfade — teksture, senka, boje se usklađuju. Tranzicija traje 520ms, expo. Korisnik oseti "nešto se dogodilo" ali ne mora da zna *šta* — ta tajna se otvara u Design fazi.

### Faza 3 — Design / Refinement (phase: `retouched` → `composed`)

Ovo je **jedna narativna faza sa dva micro-beata**. Ritam koji deluje premium je: retouch (polu-tihi moment — boja se smiri, senke su u redu) → composed (tipografija + layout se "slože"). Dva beat-a daju osećaj rada, ne instant-gratifikacije.

**Poster radi (retouched):** post-producirana fotografija — color-graded, konzistentne senke, izolovan auto od pozadine gde to ima smisla. Pojavljuje se blaga film-grain tekstura. Frame još nema tipografiju.

**Tekst radi (retouched):**
> *Boja se oslušne. Senke se smire. Auto se izdvoji od šuma.*
>
> *To nije filter. To je izbor — kakva svetlost odgovara tvom autu.*

Caption: *"02 · Retuš"*.

**Poster radi (composed):** tipografija ulazi u frame — naslov (model auta) gore, caption sa detaljima (godina, lokacija) dole, suptilne horizontalne linije kao editorial frame. Layout se formira kao da se lepi komad po komad sa crossfade stagger-om (250ms pomak između slojeva).

**Tekst radi (composed):**
> *Slova biraju ritam. Linije biraju težinu.*
>
> *Kompozicija ne pokušava da bude pametna. Ona je tiha.*

Caption: *"03 · Kompozicija"*.

**Prelaz u Styled:** kompletan poster kreće da se "menja stilovima". Ovo je jedina faza gde poster *aktivno pulsira* — jer je poenta da se pokaže **da isti auto može dobiti različite karaktere**.

### Faza 4 — Style (phase: `styled`)

**Poster radi:** cycling kroz 3-4 stila istog postera. Stilovi su diskretno različiti — ne samo boja, nego **karakter**. Na primer:

- **"Editorial"** — čist, magazine-like, serif tipografija, paper-warm pozadina, suptilna paleta
- **"Carbon"** — dark background, JetBrains Mono tipografija, tehnički feel kao za manual
- **"Poster Classic"** — blok boja, Oswald naslov, poster-propagandni utisak
- **"Minimal"** — samo auto, jedan red teksta, maximum belog prostora

Cycling: 2.5s po stilu, crossfade između (520ms). Pauzira se ako korisnik hover-uje posterov stage (ne direktno, nego kad je `.is-interacting` flag aktivan). Na scroll, phase se menja dalje u Material.

Fallback za reduced-motion: prikaži 4 stila kao statični 2x2 grid ispod postera, poster sam zadrži jedan neutralan stil. Pristupačnost iznad animacije.

**Tekst radi:**
> *Isti auto. Različiti glasovi.*
>
> *Posterium nije template. Svaki poster dobije svoj jezik — zato što svaki auto ima svoj.*

Caption: *"04 · Stil"*.

**Prelaz u Material:** kad se cycle završi (ili korisnik skroluje), poster se "fiksira" na jedan stil (najčešće editorial-paper-warm, brand default) i počinje zoom-in na teksturu papira.

### Faza 5 — Material / Presence (phase: `material`)

**Poster radi:** kamera *ulazi* u poster. Frame se skalira na 1.4-1.6x, center se pomeri na deo postera gde je vidljiva papir-tekstura (blago van centra, editorial kadriranje). Tipografija postaje manja u proporciji, papir dominira. Tekstura papira je realna — Hahnemühle 310gsm tekstura (placeholder za sada, kasnije pravi sken).

Dodatni layer: suptilan **paper-edge** sa senkom, koji pokazuje da poster ima fizičku debljinu, nije samo slika. To je prvi momenat gde poster prestaje da bude 2D i postaje 3D objekat.

**Tekst radi:** specifikacija materijala, napisana kao editorial block, ne kao product bullet list.
> *Hahnemühle Photo Rag®, 310 gsm. Matte fine art. Arhivski.*
>
> *Papir koji upija svetlost umesto da je reflektuje. Poster koji osećaš na dodir čim ga izvadiš iz tube.*

Caption: *"05 · Materijal"*.

**Prelaz u Placed:** zoom out se vraća na full-poster view, ali frame se rotira ~4° i počinje da se "udaljava" — kao da gledaš poster koji je već odštampan i držiš ga u ruci pred zidom. Paralelno se u background-u fadeuje scena sobe.

### Faza 6 — Emotional proof / Placed (phase: `placed`)

**Poster radi:** poster je **obešen na zidu** realnog prostora. Tri moguće scene (dnevna soba, garaža, radna soba — već postoje u Chapter6OnWall.tsx sa placeholder gradijentima). Kamera je blago koso, ambient light pada na poster, papir oseti prostor.

Ovo je faza **dokaza**. Korisnik prvi put vidi poster kao objekat koji postoji u stvarnom životu. Ne kao mockup na webu.

Subtle motion: **suptilan parallax** — kako skrolluje, kamera se lagano pomera (8px vertikalno preko trajanja fazne vidljivosti). Soba je "kadar" u pokretu.

**Tekst radi:** emotional copy, ne spec copy. Ne govori *šta* je, nego *kako se oseća*.
> *Ne stoji u arhivi. Ne stoji u albumu. Stoji na tvom zidu, svako jutro, dok kafa kuva.*
>
> *To je svrha.*

Caption: *"06 · Na zidu"*.

**Prelaz u Final:** sticky poster frame se postepeno "predaje" iz sticky mode-a u normalni scroll. Tehnički: parent grid se završava, dalji content skroluje normalno. Vizuelno: poster se poslednji put prikaže u idealnoj, uramljenoj formi, fiksiran, neprimerno čist — i ispod njega korisnik dobija CTA.

### Faza 7 — Final CTA (phase: `final`)

**Poster radi:** fiksiran, centriran, uokviren suptilnim hairline-om, sa minimalnim drop shadow-om da oseti težinu. Ovo je **commitment frame** — poster koji je spreman da postane tvoj.

**Tekst radi:** CTA se konačno pojavljuje. Do sada je bio skriven — to je razlog zašto je snažan kad dođe.
> *Spreman?*
> *Tvoj auto postaje tvoj poster za 3 minuta.*
>
> **[Započni custom poster →]**

Plus dve tihe sekundarne opcije ispod (već postoje u Chapter7CTA.tsx):
- Digital (worldwide, Stripe)
- Physical (regional, Shopify)

**Šta se dešava posle:** kada korisnik klikne CTA, ide u builder (izvan current scope-a). Do tada, ako scrolluje dalje, dobija suptilan footer — ali footer nije tema ovog dokumenta.

---

## 4. Šta je sticky, šta je normal scroll

### Desktop (md+)

```
[PosterHeader] ──────── sticky top-0 ─────────── 72px ─
                                                       │
[Chapter 0 — Opening hero]                             │  normal scroll
                                                       │  (hero ima svoj layout,
                                                       │   poster je part hero-a)
                                                       │
                                                       ▼
┌─────────────────────────────────────────────────────────┐
│ PINNED SECTION (parent grid, dovoljno visok)            │
│                                                         │
│  ┌─────────────────┐  ┌────────────────────┐           │
│  │                 │  │ Chapter 1 — Raw    │           │
│  │   PosterFrame   │  │                    │           │
│  │   (sticky,      │  │  text panel 100vh  │           │
│  │    top-72px,    │  └────────────────────┘           │
│  │    h-calc(      │  ┌────────────────────┐           │
│  │    100vh-72px)) │  │ Chapter 2 — Retouch│           │
│  │                 │  │  text panel 100vh  │           │
│  │   updates phase │  └────────────────────┘           │
│  │   via IO of     │  ┌────────────────────┐           │
│  │   right column  │  │ Chapter 3 — Composed│          │
│  │                 │  │  text panel 100vh  │           │
│  │                 │  └────────────────────┘           │
│  │                 │  ┌────────────────────┐           │
│  │                 │  │ Chapter 4 — Styled │           │
│  │                 │  │  text panel 100vh  │           │
│  │                 │  └────────────────────┘           │
│  │                 │  ┌────────────────────┐           │
│  │                 │  │ Chapter 5 — Material│          │
│  │                 │  │  text panel 100vh  │           │
│  │                 │  └────────────────────┘           │
│  │                 │  ┌────────────────────┐           │
│  │                 │  │ Chapter 6 — Placed │           │
│  │                 │  │  text panel 100vh  │           │
│  │                 │  └────────────────────┘           │
│  └─────────────────┘                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
                                                       │
[Chapter 7 — Final CTA]                                │  normal scroll
                                                       │  (poster se vraća u
                                                       │   layout-bound frame)
                                                       ▼
```

Pinned section vezuje Chapter 1-6. Chapter 0 (opening hero) je **pre** pinned — ima svoj full-height layout bez sticky. Chapter 7 (CTA) je **posle** pinned — parent grid tu završava, poster je u layout-bound frame-u unutar CTA bloka.

To rešava najčešći zamor editorial sticky paradigme: ako sve drži posjetioca pinovanim bez izlaza, sajt postaje "kavez". Naš ima jasan ulazak (opening skrola normalno), jezgro (pinned teaser od Raw do Placed), i izlazak (CTA skrola normalno). Ritam.

### Mobile (<md)

Drugačiji paradigma — detaljnije u sekciji 5.

---

## 5. Mobilni paradigma — ne isti koncept skraćen

Na mobile-u, 2-column sticky nema smisla. Nemaš horizontalan prostor da jedan stupac drži poster a drugi drži tekst. Najgora moguća odluka je "desktop skraćen" — to ubija utisak.

Tri moguća mobile pristupa, sa argumentima:

### A) Per-chapter hero (preporučujem — najbolji)

Svako poglavlje je 100dvh sekcija. U svakoj sekciji:

```
┌────────────────────────┐
│                        │
│   Editorial chapter    │
│      marker            │  (~8vh)
│   "01 · Fotografija"   │
│                        │
├────────────────────────┤
│                        │
│                        │
│      POSTER            │  (~55dvh, centriran)
│      (phase = chapter) │
│                        │
│                        │
├────────────────────────┤
│                        │
│   Naslov + tekst       │  (~30dvh)
│                        │
│   ───────────          │
│                        │
└────────────────────────┘
```

Poster je **u svakom chapter-u isti React element (`<PosterFrame phase={...} />`)**, ali nije sticky. On nestaje na granici sekcija i ponovo se pojavljuje u sledećoj sa drugačijom fazom.

Tranzicija između chapter-a: kako se novi chapter približava (IO sa margin), poster u starom chapter-u počinje da gubi opacity, a poster u novom chapter-u postaje vidljiv. Dakle: **poster ima "persistentan vizuelni kontinuitet"** između sekcija iako tehnički to nije isti DOM element. Korisnik to ne oseti kao prekid — oseti kao prirodnu evoluciju.

**Zašto je ovo bolje od sticky-na-mobile:**

1. Native-feel: svaka sekcija je samostalna, scroll je prirodan, bez paradoksa "scroll a ništa se ne pomera" koji sticky paradigma nekad izaziva
2. Touch-first: palac skroluje, novi chapter dolazi sa 100% fokusa — nema kompeticije između pin-ovanog objekta i sadržaja
3. Performance: nema forced reflows od sticky, nema IO koji pritiska glavni thread
4. Text ima prostor: svaki chapter ima punih 30dvh za tekst koji se čita pristojno, bez tesnaća

### B) Sticky top strip + scroll below

Poster je sticky na vrhu (55dvh), chapter text scroll-uje ispod njega. Poster phase update preko IO.

**Problemi:**
- Top strip zauzima pola ekrana trajno — tesno za tekst
- Kad korisnik čita tekst, poster ga gleda — postaje prisutan na način koji umara
- Na manjim ekranima (iPhone SE, ~667px visine) postaje neupotrebljivo

Ne preporučujem. Radi, ali nije bolje od A.

### C) Mini floating poster PiP

Full-screen chapter sa tekstom, plus mali "picture-in-picture" poster u uglu (80x120px) koji phase-updata.

**Problemi:**
- PiP na mobile-u čita kao "video poziv je u toku" — pogrešan vibe
- Prelazi između faza u PiP-u su premali da ih osetiš vizuelno
- Odvlači pažnju sa glavnog teksta bez dodavanja vrednosti

Ne preporučujem.

### Preporuka: A

**Per-chapter hero** paradigma. Implementaciono:

- Chapter 0 (opening) → standalone 100dvh, već postoji tako
- Chapter 1-6 → svaki 100dvh sa poster centriran, tekst ispod
- Chapter 7 → CTA sa posterom u layout-bound frame-u, isto kao desktop

Postoji **jedna globalna phase vrednost** koju deli cela stranica (state u `PosterWorldLanding`). Svaki chapter prosleđuje fazu u svoj `<PosterFrame phase={...} />`. Kako korisnik skroluje, phase se menja preko IO, i svi instance PosterFrame-a na trenutno-vidljivom chapter-u se zajednički ažuriraju.

Simplifikacije u odnosu na desktop:

- **Style cycling (faza 4)** na mobile-u je **statičan 2x2 grid** umesto cycling-a. Mobile korisnik ne ceka da slideshow prođe — on hoće da vidi i skroluje dalje.
- **Material zoom-in (faza 5)** na mobile-u je **statičan close-up** umesto skaliranja. Manji ekran ionako čita teksturu papira čisto.
- **Placed parallax (faza 6)** na mobile-u je **isključen** (ili sveden na 4px), pošto mobile-scroll je već pun native momentum-a — dodavati parallax preko njega stvara "seasick" efekat.

### Mobile layout šema

```
mobile (<768px)
─────────────────────────────────
[PosterHeader 64px]              sticky top-0

──────────────────────────────── normal scroll ────

[Chapter 0 — Opening hero]       100dvh
  brand promise + paper poster centriran

[Chapter 1 — Raw]                100dvh
  eyebrow · poster · tekst

[Chapter 2 — Retouch]            100dvh
  eyebrow · poster · tekst

[Chapter 3 — Composed]           100dvh
  eyebrow · poster · tekst

[Chapter 4 — Styled]             100dvh
  eyebrow · 2x2 style grid · tekst
  (poster postaje grid na mobile)

[Chapter 5 — Material]           100dvh
  eyebrow · close-up paper · tekst

[Chapter 6 — Placed]             100dvh
  eyebrow · poster in room · tekst

[Chapter 7 — Final CTA]          auto
  eyebrow · final poster · copy · CTA button
```

Svaki chapter zasebna 100dvh scroll sekcija. Phase state se propagira globalno. Poster persistira vizuelno ali ne tehnički (renderuje se unutar svakog chapter-a).

---

## 6. Tranzicije i motion — šta, kako, zašto

### Kroz cele Poster World, tri vrste motion-a:

**(a) Phase-diskretne tranzicije** — između faza. CSS `transition: opacity, transform, filter` na phase-driven slojevima unutar PosterFrame-a. Duration: `--duration-medium` (520ms). Ease: `--ease-expo`. Ne bržje — editorial mora da se oseti namerno, ne automatski.

**(b) Continuous idle micro-motion** — dok je faza stabilna. Blagi bob (4px vertikalno, 6s cycle), blaga film-grain (Grain.tsx već postoji), suptilan noise. Ovo daje posteru "život" između faza — da ne izgleda kao static screenshot.

**(c) Scroll-linked intra-phase progress** — samo gde dodaje vrednost. Na primer, u Material fazi tekstura "puni" kako se skrola dublje (0% → 100% tekstura otkrivena). Implementirano sa `animation-timeline: view()` gde je podržano, RAF fallback gde nije. **Za MVP preskačemo ovo.** Može kasnije.

### `prefers-reduced-motion: reduce`

Svaki motion block respektuje ovo. Konkretno:

- Bob animation → isključi
- Style cycling → stani na prvom stilu, prikaži 2x2 grid kao alternativu
- Crossfade između faza → instant (duration 1ms)
- Parallax → isključi
- Grain animation → isključi (static grain PNG ostaje, samo ne animira)

Globalno CSS već postoji u `globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Plus ručni fallback-ovi gde globalna pravila nisu dovoljna (style cycling treba eksplicitno "stop + grid" umesto samo da se ubrza).

---

## 7. Skeleton file structure — kako pretvoriti plan u kod

Postojeća struktura (već izgrađena u Step 2):

```
app/posteri/
  layout.tsx                         (PosterHeader wrap)
  page.tsx                           (exports PosterWorldLanding)

components/poster-world/
  PosterWorldLanding.tsx             (server orchestrator)
  PinnedChapters.tsx                 (client, IO + RAF, sticky column)
  poster/
    PosterFrame.tsx                  (phase-driven poster, CSS-only)
  chapters/
    Chapter0Opening.tsx
    Chapter1Raw.tsx
    Chapter2Retouch.tsx
    Chapter3Typography.tsx           → rename to Chapter3Composed.tsx
    Chapter4Morph.tsx                → rename to Chapter4Styled.tsx
    Chapter5Material.tsx
    Chapter6OnWall.tsx               → Chapter6Placed (rename)
    Chapter7CTA.tsx
  ChapterPanel.tsx                   (shared panel wrapper)
```

### Šta treba dodati / promeniti

**PosterFrame.tsx** — proširiti phase enum sa 6 na 8 faza:

```ts
export type PosterPhase =
  | "opening" | "raw" | "retouched" | "composed"
  | "styled" | "material" | "placed" | "final";
```

I dodati phase-specific layer rendering. Svaki phase = njegov set slojeva, svi ostali layer-i imaju `opacity: 0`. CSS kontroliše koji je aktivan preko `data-phase` atributa na root elementu.

```tsx
<div data-phase={phase} className="poster-frame relative aspect-[2/3]">
  <Layer phase="opening">  ... </Layer>
  <Layer phase="raw">       ... </Layer>
  <Layer phase="retouched"> ... </Layer>
  <Layer phase="composed">  ... </Layer>
  <Layer phase="styled">    ... </Layer>
  <Layer phase="material">  ... </Layer>
  <Layer phase="placed">    ... </Layer>
  <Layer phase="final">     ... </Layer>
</div>
```

Gde `<Layer phase="X">` renderuje svoj sadržaj sa:

```css
.poster-frame > [data-layer]              { opacity: 0; transition: opacity 520ms var(--ease-expo); }
.poster-frame[data-phase="opening"] > [data-layer="opening"] { opacity: 1; }
.poster-frame[data-phase="raw"] > [data-layer="raw"]         { opacity: 1; }
/* ... itd */
```

CSS-driven. Clean. Bez JS re-render-a na svakoj promeni faze.

**PinnedChapters.tsx** — proširiti listu chapter-a na 6 (trenutno verovatno ima 4), sa novim phase mapping-om.

**ChapterPanel.tsx** — prop `phase: PosterPhase` već postoji, samo proširiti TS union.

**Novi chapter-i / restrukturiranje:**

Opcija (1) — držati postojećih 8 chapter-a, renameovati Chapter3Typography → Chapter3Composed i Chapter4Morph → Chapter4Styled.

Opcija (2) — konsolidovati Chapter2Retouch + Chapter3Composed u jedan Chapter2Design sa dva internal sub-beat-a.

Preporučujem (1) — više chaptera = više scroll breathing room = premium editorial tempo. Konsolidacija bi napravila mobile chapter-e od 200dvh što nije dobro za čitljivost na telefonu.

### Mobile specific file

Ako odlučimo da mobile-per-chapter paradigma treba posebnu komponentu (jer nije dovoljno `md:hidden` u PinnedChapters), novi fajl:

```
components/poster-world/MobileChapters.tsx
```

Radi isto što i PinnedChapters, ali renderuje `<Chapter>` sekvencijalno, svaki sa svojim `<PosterFrame phase={chapter.phase} />` unutar. Globalni phase state deli sa roditeljem — ali renderovanje nije sticky.

U `PinnedChapters.tsx` samo:

```tsx
<div className="hidden md:block"><DesktopPinned /></div>
<div className="md:hidden"><MobileChapters /></div>
```

Ili cleanije: razbij PinnedChapters u dva fajla, obojica child-a novog wrappera `PosterNarrative.tsx`.

To je refactoring za kasnije. U prvoj iteraciji dovoljno je extendovati PinnedChapters sa boljom mobile granom.

---

## 8. Šta *ne* graditi još

Za narednih 1-2 iteracija, držati se dalje od:

| Stvar | Zašto ne još |
|---|---|
| Builder (upload fotografije, izbor stila, live preview) | To je samostalan MVP — poseban scope, poseban state machine, poseban UI. Dodaje se posle kada Poster World landing posreduje utisak. |
| Stripe / payment | Vezano za builder completion flow. Ne treba dok builder ne radi. |
| Admin / dashboard | Out of scope do MVP-a. |
| Authentication | Ne treba dok nemamo builder sa order persistence. |
| CMS za chapter copy | Svaki chapter je za sada hardkodiran TSX. CMS (Sanity, Payload) se dodaje tek kada tekstovi počnu da se menjaju nedeljno. |
| Stvarna WebGL implementacija | CSS + IO nosi sve faze, probano. WebGL dodaje nam težinu od ~40kb + kompleksnost shadera — nepotrebno za editorial poster. |
| GSAP ScrollTrigger | Sticky + IO radi. GSAP se uvodi samo ako treba sinhronizovana tipografska animacija vezana za scroll progress (npr. "naslov se piše kako skrolluješ"). |
| i18n | SR jezik za MVP. EN dolazi sa `next-intl` u fazi 2. |
| A/B testing framework | Ne dok nemamo trafik. |

---

## 9. Implementaciona sekvenca — šta raditi sledeće

Kad počnemo kod, ovaj redosled minimizuje rework:

**Step 3 — PosterFrame proširenje.** Proširiti phase enum sa 6 na 8. Dodati layer-e za `retouched`, `composed` (ako nisu već), `styled`, `placed` (ako nisu već). Na postojećem CSS-only pristupu, samo nove klase.

**Step 4 — Chapter rename + content polish.** Renameovati Chapter3Typography → Chapter3Composed, Chapter4Morph → Chapter4Styled. Ispolirati tekstove po narativnim beatovima iz sekcije 3.

**Step 5 — Mobile grana u PinnedChapters.** Prebaciti mobile sa trenutnog "single non-sticky hero" pristupa na per-chapter hero paradigm. Svaki chapter 100dvh sa svojim `<PosterFrame />`.

**Step 6 — Style variants cycling (samo desktop).** CSS-only cycling kroz 3-4 stila u Chapter4Styled. Mobile dobija 2x2 statički grid.

**Step 7 — Placeholder → stvarne slike.** Zameniti gradient-placeholder-e sa stvarnim fotografijama auta (tvoj stari park? stock for now?). Ovo je moment kada Poster World postaje *stvaran*.

**Step 8 — Polish + accessibility.** Reduced-motion branching, keyboard nav, focus management, skip-to-content, ARIA roles na chapter landmark-ima.

**Step 9 — Builder (posebno MVP).** Tek sada. Poster World landing već prodaje priču — builder samo izvršava konverziju.

---

## 10. Šta ovo NIJE — pogrešna čitanja koja treba izbeći

Da bude jasno šta ne radimo:

**NIJE "interaktivna galerija".** Korisnik ne klikće kroz slike. Scroll je vozač. Klikovi su rezervisani za jedan trenutak: CTA na kraju.

**NIJE "animirani hero sa proizvodima".** Poster nije marketinški reklamni video. Poster je tvoj budući zid.

**NIJE "tutorial kako kupiti poster".** Mi ne učimo korisnika kako da klikne. Mi mu pokazujemo šta će dobiti i zašto je to njegovo.

**NIJE "parallax sa efektima".** Parallax je sluga priče, ne zvezda. Ako se oseti parallax pre nego što se oseti priča, nešto smo pogrešno složili.

**NIJE "jedan od poster sajtova".** Ne takmičimo se sa dežermpo generičnim print-on-demand sajtom. Mi gradimo brand koji se zove Posterium i prodaje jedinstvena iskustva, ne SKU-ove.

---

## Zaključak

Poster World je **editorial narrative u scroll formatu**. Protagonist je poster. Kamera je scroll. Glas (tekst) je komentar uz kadar, nikad iznad njega.

Na desktop-u: sticky levi stupac sa posterom, skrolujući desni sa chapter-ima, čistim prelazima između 8 faza.

Na mobile-u: per-chapter hero, poster persistira vizuelno ali ne tehnički, mobile dobija nativan scroll feel bez gubitka utiska da je poster centar priče.

Bez GSAP-a. Bez WebGL-a. Bez shader-a. Sve se drži CSS-om, IntersectionObserver-om i tranzicijama — jer je editorial premium definisan **odlukama**, ne **efektima**.

Kad kreneš sa Step 3, vraćamo se na ovaj dokument za mapping faza i ton copy-a.
