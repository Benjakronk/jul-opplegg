# PLAN – «Jul: fortelling, tradisjon og mangfold»

Undervisningsopplegg i KRLE for 10. trinn (10C og 10D), én uke. Leveres som statisk nettside (HTML + én CSS-fil + litt JS, ingen byggesteg) som publiseres på GitHub Pages.

**Denne planen er arbeidsordre for flere agenter som bygger parallelt.** Les kapittel 0, 5, 6 og 7 uansett hvilken pakke du har. Deretter leser du kapitlene for dine egne sider i kapittel 3.

---

## 0. Felles regler for alle byggere

1. **Språk:** Alt innhold på bokmål. `<html lang="nb">`. Filnavn uten æ/ø/å, små bokstaver, bindestrek.
2. **Tone:** Faglig, nøytral, inkluderende. Ikke forkynnende. Skriv «kristne tror at …», «ifølge Lukasevangeliet …», aldri «Jesus ble født for å frelse oss». Aldri «vi» om en religion eller et livssyn. Ikke anta at eleven feirer jul.
3. **Nivå:** 15-åringer. Korte avsnitt (maks 4–5 linjer), aktive setninger, fagbegreper forklares første gang de brukes (`<dfn>`), og samles i en ordliste nederst på hver temaside.
4. **Omfang per temaside:** ca. 500–800 ord fagtekst + oppgaver. Heller for kort enn for langt.
5. **Ingen personlige utleveringer:** Oppgaver skal aldri kreve at eleven forteller om egen tro, egen familie eller egen økonomi. Bruk formuleringer som «en familie», «noen», «velg et perspektiv».
6. **Kun relative lenker** (`juleevangeliet.html`, `css/style.css`, `img/x.jpg`). Aldri `/` først i en sti – siden ligger i en undermappe på GitHub Pages.
7. **Ingen eksterne avhengigheter:** ingen CDN, ingen Google Fonts, ingen rammeverk, ingen sporingskode. (Personvern: skolebruk.)
8. **Ingen `<style>`-blokker og ingen `style=""`-attributter** på sidene. Alt utseende kommer fra `css/style.css`. Trenger du noe som ikke finnes: bruk nærmeste eksisterende komponent, ikke lag ny CSS. Bare pakke A redigerer `css/style.css` og `js/main.js`.
9. **Eierskap til filer er absolutt** (kapittel 7). Ikke skriv til filer du ikke eier.
10. **Opphavsrett på tekst:**
    - Bibeltekst: Bibelselskapets oversettelse (2011/2024) er vernet. Siter bare korte utdrag (noen få vers) med kilde, og lenk til fulltekst på `https://bibel.no/nettbibelen`. Gjenfortell ellers med egne ord.
    - Sangtekster: Bare tekster av forfattere død før 1956 kan siteres fritt (Ingemann, Brorson, Grundtvig, Wexelsen, Kielland). Ikke siter Prøysen, Hagerup eller moderne poplåter – nevn bare tittel.
11. **Fakta:** Bruk faktapunktene i denne planen. Punkter merket **[VERIFISER]** skal sjekkes mot kilde (SSB, Udir, SNL) før de skrives inn; kan du ikke verifisere, formuler forsiktig («om lag», «rundt») eller utelat tallet.
12. **Oppgavenummer er faste** (f.eks. «Oppgave 3.2»). Ikke endre nummer eller rekkefølge – lærersiden og ukeplanen viser til dem.

---

## 1. Mål og kompetansemål

### Overordnet mål
Elevene skal forstå jula som et sammensatt fenomen: en kristen høytid med rot i bibelfortellinger, en eldre nordisk midtvinterfeiring, en moderne sekulær kultur- og familiehøytid – og noe som mennesker med ulike religioner og livssyn i Norge forholder seg til på ulike måter.

### Læringsmål for uka (elevspråk – skal stå på `index.html`)
Etter denne uka skal du kunne
- gjenfortelle juleevangeliet og forklare forskjellene mellom fortellingene hos Lukas og Matteus
- forklare hva advent, jul og helligtrekongersdag er, og hvor de hører hjemme i kirkeåret
- gi eksempler på juletradisjoner med kristen, førkristen og sekulær bakgrunn, og forklare hvordan de har blandet seg
- sammenligne jul med høytider i andre religioner og livssyn, og beskrive hvordan ulike mennesker i Norge forholder seg til jula
- tolke et julemotiv i kunsten og forklare hva en julesang forteller
- drøfte etiske spørsmål knyttet til jul, som forbruk, fattigdom og ensomhet, med fagbegreper og begrunnelser

### Kompetansemål i KRLE etter 10. trinn (LK20, ordrett fra Udir)
| Kompetansemål | Sider |
|---|---|
| utforske og presentere sentrale trekk ved kristendom og andre religions- og livssynstradisjoner og deres utbredelse i dag | 1, 2, 4 |
| utforske og drøfte hvordan kristendom og andre religioner inngår i historiske endringsprosesser globalt og nasjonalt | 2, 3 |
| undersøke og presentere sentrale ideer fra livssynshumanisme og andre ikke-religiøse livssyn | 4 |
| bruke og drøfte fagbegreper om religioner og livssyn | alle |
| sammenligne og vurdere kritisk ulike kilder til kunnskap om religioner og livssyn | 1, 3 |
| utforske og presentere hvordan elementer fra kristendom og andre religioner og livssyn kommer til uttrykk i medier og populærkultur | 3, 5 |
| utforske og sammenligne etiske ideer fra sentrale skikkelser i religiøse og livssynsbaserte tradisjoner | 6 |
| utforske etiske ideer fra sentrale skikkelser i filosofihistorien og anvende ideene til å drøfte aktuelle etiske spørsmål | 6 |
| utforske andres perspektiv og håndtere uenighet og meningsbrytning | 4, 6 |
| reflektere over eksistensielle spørsmål knyttet til det å vokse opp og leve i et mangfoldig og globalt samfunn | 4, 6 |
| identifisere og drøfte aktuelle etiske problemstillinger knyttet til menneskerettigheter, bærekraft og fattigdom | 6 |

Kjerneelementer: *Kjennskap til religioner og livssyn*, *Utforsking av religioner og livssyn med ulike metoder*, *Kunne ta andres perspektiv*, *Etisk refleksjon*. Tverrfaglige temaer: *Demokrati og medborgerskap* (mangfold, uenighet), *Bærekraftig utvikling* (forbruk), *Folkehelse og livsmestring* (ensomhet, press).

### Kobling til høstens arbeid (skal brukes aktivt i tekst og oppgaver)
- **Jesus og evangeliene:** de fire evangeliene, synoptikerne, ulike forfattere med ulike mottakere og formål → side 1.
- **Paulus:** de eldste kristne tekstene (Paulus' brev) nevner ikke fødselsfortellingene; Gal 4,4 sier bare «født av en kvinne» → side 1 (faktaboks).
- **De fem verdensreligionene:** høytider og kalendere → side 4.
- **Livssynshumanisme og mangfold:** jul uten religiøs tro, skolegudstjeneste-debatten → side 4 og 6.

---

## 2. Sidestruktur og navigasjon

```
jul-opplegg/
├── index.html              Forside                         (pakke A)
├── juleevangeliet.html     1 Juleevangeliet                (pakke B)
├── kirkearet.html          2 Jul i kirkeåret               (pakke B)
├── tradisjoner.html        3 Juletradisjoner               (pakke C)
├── mangfold.html           4 Jul i et flerreligiøst Norge  (pakke C)
├── kunst-og-musikk.html    5 Jul i kunst og musikk         (pakke B)
├── etikk.html              6 Jul og etikk                  (pakke C)
├── fordypning.html         Fordypningsoppgave              (pakke A)
├── for-laereren.html       For læreren (ukeplan m.m.)      (pakke A)
├── css/style.css                                           (pakke A)
├── js/main.js                                              (pakke A)
├── img/                    bilder + CREDITS.md             (pakke D)
├── README.md               publisering på GitHub Pages     (pakke A)
├── .nojekyll               tom fil                         (pakke A)
└── PLAN.md                 denne fila (ikke rør)
```

**Kjernestoff og valgstoff:** Side 1–4 og 6 er kjernestoff. Side 5 er valgstoff/stasjon og egner seg som lekse eller for elever som blir tidlig ferdige.

**Navigasjon:**
- Hovedmeny i header på alle sider (identisk markup, se 5.3). Gjeldende side merkes med `aria-current="page"`.
- «For læreren» ligger ikke i hovedmenyen, men som lenke i footer.
- Nederst på hver temaside: forrige/neste-navigasjon (`.sidenav`) i rekkefølgen 1 → 2 → 3 → 4 → 5 → 6 → Fordypning.
- Øverst på hver temaside: brødsmule er unødvendig; bruk i stedet «Tema X av 6» i `.side-topp`.

**Fast oppbygning av en temaside (side 1–6):**
1. `.side-topp`: temanummer, `<h1>`, ingress (2–3 setninger), ev. toppbilde
2. `.maal`-boks: «Dette skal du lære» (2–4 punkter)
3. `.forst`-boks: «Før du leser» – ett aktiverende spørsmål (førforståelse)
4. Fagtekst i 3–5 seksjoner (`<section>` med `<h2>`), med figurer, faktabokser og ev. tabell/tidslinje
5. `<section id="oppgaver">` med oppgavene (faste nummer)
6. `<section id="ordliste">` med `<dl class="ordliste">`
7. `.kilder`: 3–6 kilder/lenker (SNL, bibel.no, Udir, SSB, museer)
8. `.sidenav` forrige/neste

---

## 3. Innhold side for side

Nivåmerking på oppgaver: **G** = grunnleggende, **M** = middels, **U** = utfordrende.
Arbeidsform: *alene*, *par*, *gruppe*, *klasse*.

---

### 3.0 `index.html` – Forside (pakke A)

**Tittel:** «Jul – fortelling, tradisjon og mangfold». Undertittel: «KRLE 10. trinn · ukeopplegg».

**Innhold:**
- Hero (`.hero`) med `img/hero-stjerne.svg`, tittel, ingress: Hvorfor feirer så mange jul – og feirer alle det samme? Denne uka undersøker dere jula som religiøs høytid, som gammel tradisjon og som en del av et mangfoldig Norge.
- «Dette skal du lære» – læringsmålene fra kapittel 1.
- Kortgitter (`.kortgitter`) med seks kort, ett per temaside: nummer, tittel, én setning, miniatyrbilde (bruk bildene i 6.2 merket «kort»).
- «Slik jobber du» – kort elevrettet ukeplan (Økt 1, Økt 2, Økt 3, lekse), forklaring av nivåmerkene G/M/U, og at oppgaver leveres slik læreren bestemmer.
- Eget kort/lenke til Fordypningsoppgaven.
- Liten oppvarmingsoppgave (`.oppgave`, nivå G, par): **Oppgave 0.1 – «Hva er jul?»** Lag et raskt tankekart: Skriv ordet JUL i midten. Sorter alt dere kommer på i tre grener: *religion*, *tradisjon*, *handel/underholdning*. Hva havnet i flere grener? (Tankekartet tas fram igjen i siste økt.)

---

### 3.1 `juleevangeliet.html` – 1 Juleevangeliet (pakke B)

**Ingress:** Fortellingen om Jesu fødsel er en av verdens mest kjente fortellinger. Men visste du at det egentlig er to ganske forskjellige fortellinger – og at mye av det vi «vet» om julenatta ikke står i Bibelen?

**Før du leser:** Skriv ned fem ting du mener skjer i juleevangeliet. Sjekk lista når du har lest.

**Fagtekst – seksjoner og faktapunkter**

*1. To evangelier, to fortellinger*
- Bare to av de fire evangeliene forteller om Jesu fødsel: Lukas (kap. 1–2) og Matteus (kap. 1–2). Markus begynner med Jesus som voksen. Johannes begynner med en poetisk tekst om «Ordet» som «ble menneske» (Joh 1,1–14).
- «Juleevangeliet» brukes vanligvis om Luk 2,1–20, teksten som leses i kirkene på julaften.
- Evangeliene ble skrevet ned ca. 70–100 e.Kr., flere tiår etter Jesu død; Matteus og Lukas regnes vanligvis til 80–90-tallet. Forfatterne ville formidle hvem de mente Jesus var, ikke skrive biografi i moderne forstand.

*2. Lukas' fortelling (Luk 2,1–20)* – gjenfortell:
- Keiser Augustus befaler at «hele verden» skal innskrives i manntall (mens Kvirinius er landshøvding i Syria).
- Josef og Maria, som venter barn, reiser fra Nasaret i Galilea til Betlehem i Judea, «Davids by».
- Maria føder og legger barnet i en krybbe, «for det var ikke husrom for dem».
- Gjetere på marken får besøk av en engel: «I dag er det født dere en frelser i Davids by.» En englehær lovpriser Gud.
- Gjeterne finner barnet og forteller hva de har hørt. Maria «tok vare på alt som ble sagt, og grunnet på det i sitt hjerte».
- Kort sitat (maks 2–3 vers, f.eks. Luk 2,10–11) i `<blockquote class="sitat">` med kilde.

*3. Matteus' fortelling (Matt 1,18–2,23)* – gjenfortell:
- Josef får vite i en drøm at Marias barn er «av Den hellige ånd», og at han skal gi barnet navnet Jesus.
- Vismenn fra Østen (gresk *magoi* – stjernetydere/lærde) følger en stjerne til Jerusalem og spør etter «jødenes konge som nå er født».
- Kong Herodes blir urolig og ber dem melde fra når de finner barnet.
- Vismennene finner barnet i et *hus* i Betlehem og gir gull, røkelse og myrra. De advares i en drøm og drar hjem en annen vei.
- Josef advares i en drøm; familien flykter til Egypt. Herodes lar guttebarn i Betlehem drepe. Etter Herodes' død bosetter familien seg i Nasaret.

*4. Likt og ulikt* – **tabell** (`.tabell`) Lukas | Matteus:
| | Lukas | Matteus |
|---|---|---|
| Hovedperson i fortellingen | Maria | Josef |
| Hvem får budskapet? | Gjetere (fattige, lav status) | Vismenn (lærde utlendinger) |
| Hvordan kommer budskapet? | Engler | Stjerne og drømmer |
| Sted for fødselen | Krybbe, «ikke husrom» | Et hus i Betlehem |
| Hjemsted før fødselen | Nasaret – reiser til Betlehem | Ser ut til å bo i Betlehem |
| Trussel | Ingen nevnt | Kong Herodes, flukt til Egypt |
| Felles | Maria og Josef, Betlehem, Jesus vokser opp i Nasaret, Herodes den stores tid, jomfrufødsel | |
- Forklar *hvorfor* de er ulike: ulike forfattere, mottakere og poeng. Lukas løfter ofte fram fattige og utstøtte; Matteus skriver for lesere med jødisk bakgrunn og viser stadig til profetier («dette skjedde for at det skulle oppfylles …»), f.eks. Mika 5,1 om Betlehem og Jes 7,14 om Immanuel.
- De fleste julespill og julekrybber slår de to fortellingene sammen til én.

*5. Hva står ikke i Bibelen?* – faktaboks (`.fakta`), «Visste du at …»:
- Det står ikke at vismennene var tre, at de var konger, eller hva de het. Tallet tre kommer fra de tre gavene; navnene Kaspar, Melkior og Baltasar er fra senere tradisjon.
- Stall, okse og esel nevnes ikke – bare en krybbe. Oksen og eselet kom inn i kunsten tidlig, inspirert av Jes 1,3.
- Ingen vertshusvert sier «det er ikke plass».
- Datoen 25. desember står ikke i Bibelen (mer om det på side 2).

*6. Historie og tro* – kort, nøkternt:
- Historikere er ganske enige om at Jesus var en historisk person, trolig født rundt 6–4 f.Kr. (Herodes den store døde i 4 f.Kr.). Vår tidsregning ble beregnet på 500-tallet og bommet med noen år.
- Detaljene i fødselsfortellingene er vanskelige å undersøke historisk. Eksempel: manntallet under Kvirinius dateres vanligvis til 6 e.Kr., ti år etter Herodes' død. Forskere har ulike syn på hvordan dette skal forstås.
- For kristne er hovedpoenget ikke detaljene, men budskapet: at Gud ble menneske (**inkarnasjon**) og at Jesus er **Messias**.
- Faktaboks «Kobling til Paulus»: Paulus' brev er eldre enn evangeliene, men forteller ikke om fødselen. Han skriver bare at Jesus ble «født av en kvinne» (Gal 4,4).
- Faktaboks «Jesu fødsel i Koranen»: Også Koranen forteller om Jesu (Isa) fødsel, i sure 19 (Maryam). Der føder Maria alene ved en palme. I islam er Jesus en viktig profet, men ikke Guds sønn. (Mer på side 4.)

**Bilder:** `juleevangeliet-honthorst.jpg` (toppbilde/Lukas), `juleevangeliet-gentile.jpg` (Matteus). Se 6.2.

**Oppgaver**
- **1.1 (G, alene) Sjekk hva du husker.** 6 korte spørsmål med svar skjult i `<details>`: Hvilke evangelier forteller om fødselen? Hvorfor reiste Josef og Maria til Betlehem ifølge Lukas? Hvem får først høre om fødselen hos Lukas? Hvilke gaver har vismennene med? Hvorfor flykter familien til Egypt? Hva betyr inkarnasjon?
- **1.2 (G, par) Bibel eller tradisjon?** Sorter ti påstander i «står i Lukas», «står i Matteus», «står ikke i Bibelen» (stall, tre konger, krybbe, stjerne, gjetere, esel, engler, flukt til Egypt, 25. desember, gull/røkelse/myrra). Fasit i `<details>`.
- **1.3 (M, par) Sammenlign kildene.** Les Luk 2,1–20 og Matt 2,1–12 (lenke til bibel.no). Finn tre likheter og tre forskjeller som *ikke* står i tabellen. Hvorfor tror dere forfatterne valgte gjetere og vismenn?
- **1.4 (M, alene) Sjekk lista di.** Gå tilbake til de fem tingene du skrev før du leste. Hva stemte? Hvor tror du de andre forestillingene kommer fra?
- **1.5 (U, alene/par) Kildekritikk.** Evangeliene er skrevet 80–90 år etter hendelsene de forteller om, av forfattere som trodde på Jesus. Hva kan slike kilder fortelle oss, og hva kan de ikke fortelle oss? Skriv 8–10 setninger. Bruk begrepene *kilde*, *troverdighet*, *formål*.
- **1.6 (M, kreativ, alene) Bytt synsvinkel.** Skriv en kort tekst (ca. 150 ord) der én person forteller om natta: en gjeter, en av vismennene, Josef eller en soldat hos Herodes. Hold deg til det som står i ett av evangeliene.

**Ordliste:** evangelium, juleevangeliet, Messias, inkarnasjon, vismenn/magere, profeti, manntall, synoptiske evangelier.

---

### 3.2 `kirkearet.html` – 2 Jul i kirkeåret (pakke B)

**Ingress:** For kirken starter ikke året 1. januar, men første søndag i advent. Jula er ikke én kveld, men en hel periode med ventetid, feiring og avslutning.

**Før du leser:** Når begynner og slutter jula, egentlig? Bli enig med sidemannen om en dato for start og slutt.

**Fagtekst**

*1. Kirkeåret*
- Kirkeåret er kirkens kalender. Det følger Jesu liv gjennom tre store høytider: jul (fødsel), påske (død og oppstandelse) og pinse (Den hellige ånd). Påsken regnes som den viktigste høytiden i kristendommen, selv om jula er den mest feirede i Norge.
- Kirkeåret begynner 1. søndag i advent.
- Hver tid har en **liturgisk farge**: fiolett i advent (forberedelse og ettertanke), hvit i jula (glede og fest).
- Figur: `kirkearet-hjul.svg` (egenlaget kirkeårshjul).

*2. Advent – ventetid*
- Av latin *adventus Domini*, «Herrens komme». De fire siste søndagene før jul.
- Opprinnelig en fastetid, slik fasten kommer før påske. Derfor fargen fiolett – mange adventslys er lilla.
- Tradisjoner: adventskrans/-stake med fire lys, adventskalender (tysk tradisjon fra 1800-/tidlig 1900-tallet), adventsstjerne.
- Luciadagen 13. desember: til minne om helgenen Lucia fra Sicilia (død ca. 304). Lucia-tog kom til Norge fra Sverige, særlig etter andre verdenskrig. I den gamle kalenderen ble natta regnet som årets lengste.

*3. Julaften og juledagene*
- 24. desember, julaften: I Norge feires jula kvelden før selve høytidsdagen. Bakgrunn: i eldre tid begynte døgnet ved solnedgang, så høytiden startet kvelden før. Kirkeklokkene «ringer jula inn» kl. 17.
- Julaftengudstjenesten er årets best besøkte gudstjeneste i Den norske kirke. Juleevangeliet leses, og «Deilig er jorden» synges ofte til slutt.
- 25. desember, første juledag: selve festdagen for Jesu fødsel. Den katolske kirke har tradisjon for midnattsmesse natt til juledag.
- 26. desember, andre juledag: Stefanusdagen, til minne om den første kristne martyren (Apg 7).
- Ordet: Engelsk *Christmas* = «Kristi messe». Norsk *jul* er et førkristent ord (side 3).

*4. Hvorfor 25. desember?*
- Bibelen oppgir ingen dato. Den eldste sikre kilden til feiring 25. desember er fra Roma på 300-tallet.
- To hovedforklaringer som forskere diskuterer: (a) Kirken la feiringen til samme tid som romerske midtvinter- og solfester (vintersolverv, *Sol Invictus* – «den ubeseirede sol»). (b) Datoen ble regnet ut: Man mente at Jesus ble unnfanget 25. mars, og ni måneder senere er 25. desember.
- Uansett forklaring passet symbolikken: lyset som vender tilbake i den mørkeste tida.

*5. Jula slutter – og ikke alle feirer samme dag*
- 6. januar, helligtrekongersdag (også kalt Kristi åpenbaringsdag / epifania): til minne om vismennene. «Trettendedag jul». I mange land (f.eks. Spania) er dette dagen for gaver.
- I norsk folketradisjon varte jula til 13. januar, «tjuendedag jul» (Knuts dag).
- Mange ortodokse kirker (bl.a. den russiske og den serbiske) følger den julianske kalenderen i kirkeåret. Deres 25. desember faller på 7. januar i vår kalender. Den armenske kirken feirer jul 6. januar.
- Faktaboks: Det finnes ortodokse, katolske, lutherske og mange andre kirkesamfunn i Norge – kristen jul feires altså på flere måter og datoer også her.

**Tidslinje-komponent** (`.tidslinje`): 1. s. i advent → 13. des Lucia → 4. s. i advent → 24. des julaften → 25. des første juledag → 26. des Stefanusdagen → 6. jan helligtrekongersdag → 7. jan ortodoks jul → 13. jan tjuendedag jul.

**Bilder:** `kirkearet-hjul.svg`, `kirkearet-adventskrans.jpg`, ev. `kirkearet-lucia.jpg` (valgfritt).

**Oppgaver**
- **2.1 (G, alene) Sett i rekkefølge.** Sorter seks dager kronologisk og skriv én setning om hver (1. søndag i advent, Lucia, julaften, første juledag, Stefanusdagen, helligtrekongersdag). Fasit i `<details>`.
- **2.2 (G, par) Begrepsjakt.** Forklar for hverandre uten å se i teksten: advent, liturgisk farge, kirkeår, epifania. Den andre sjekker mot ordlista.
- **2.3 (M, par) Hvorfor 25. desember?** Forklar de to teoriene med egne ord. Hvilken synes dere virker mest sannsynlig, og hvorfor? Kan begge være litt riktige?
- **2.4 (M, alene) Kalendere.** Hvorfor feirer mange ortodokse kristne jul 7. januar? Forklar med begrepene *juliansk* og *gregoriansk kalender*. Finn ut om det finnes en ortodoks menighet i ditt fylke.
- **2.5 (U, par/gruppe) Fra faste til førjulsstress.** Advent var opprinnelig en stille fastetid. I dag er desember ofte årets travleste måned med julebord, handel og avslutninger. Drøft: Hva har endret seg, og hvorfor? Har noe gått tapt eller noe blitt vunnet? Skriv fem argumenter og en konklusjon.
- **2.6 (M, kreativ, alene/par) Lag ditt eget årshjul.** Tegn et hjul som viser kirkeårets julesyklus fra 1. søndag i advent til helligtrekongersdag med farger, dager og ett symbol for hver.

**Ordliste:** kirkeår, advent, liturgisk farge, høytid, epifania/helligtrekongersdag, martyr, juliansk og gregoriansk kalender, vintersolverv.

---

### 3.3 `tradisjoner.html` – 3 Juletradisjoner: kristent, førkristent og sekulært (pakke C)

**Ingress:** Juletre, nisse, ribbe, gaver, julegudstjeneste og «Grevinnen og hovmesteren». Jula i Norge er et lappeteppe av tradisjoner fra helt ulike tider og steder. Hvor kommer de fra?

**Før du leser:** Hvilken juletradisjon tror du er eldst? Hvilken tror du er yngst?

**Fagtekst**

*1. Jól – midtvinterfesten før kristendommen*
- Ordet *jul* (norrønt *jól*) er eldre enn kristendommen i Norden. Opprinnelsen til ordet er usikker.
- I norrøn tid feiret man en midtvinterfest. Man «drakk jol» – øl og felles måltid var sentralt, og det ble trolig blotet (ofret) for «godt år og fred».
- **Kildekritisk poeng:** Vi vet lite sikkert. Kildene er få og skrevet ned av kristne forfattere et par hundre år senere (f.eks. Snorre på 1200-tallet). Nøyaktig tidspunkt for festen er usikkert.
- Ifølge Snorre bestemte kong Håkon den gode (900-tallet) at jola skulle feires samtidig med den kristne høytiden. Gulatingsloven påla senere bøndene å brygge øl til jul og signe det til Kristus og Maria «til godt år og fred» – en gammel skikk fikk kristent innhold.
- Kirken kalte høytiden *Kristmesse*, men ordet *jul* overlevde.

*2. Folketro og gamle skikker*
- Nissen (gardvorden/fjøsnissen): et vesen i folketroen som passet på gården. Fikk grøt julekvelden for å holdes blid.
- Julenek til fuglene, julebukk (å gå utkledd fra gård til gård), juleøl, julelys som skulle brenne hele natta.
- Forestillinger om at de døde og overnaturlige vesener var ute i jula (oskoreia/åsgårdsreia).
- Tidemands maleri «Norsk juleskik» (1846) som eksempel på hvordan 1800-tallet framstilte bondens jul.

*3. Kristne tradisjoner*
- Julegudstjeneste, juleevangeliet, julekrybbe (tradisjonen knyttes til Frans av Assisi, 1223), julesalmer, stjerna i toppen av treet (Betlehemsstjerna), engler.
- Gaver knyttes både til vismennenes gaver og til helgenen Nikolas.

*4. Nyere tradisjoner – 1800-tallet og framover*
- Juletreet: tysk skikk kjent fra 1500-tallet. Kom til Norge på 1800-tallet, først i byer og hos embetsfamilier (tidlig 1820-tall), og ble vanlig i de fleste hjem først rundt 1900. Å gå rundt juletreet er en nordisk skikk.
- Julekort: første trykte julekort i England 1843. Samme år ga Charles Dickens ut *A Christmas Carol*.
- Julenissen – en blanding av tre figurer: (1) biskop Nikolas av Myra (300-tallet, dagens Tyrkia), helgen kjent for gavmildhet; (2) nederlandske *Sinterklaas*, som ble *Santa Claus* i USA på 1800-tallet (dikt 1823, Thomas Nasts tegninger fra 1860-tallet); (3) den norske fjøsnissen. Coca-Colas reklamer fra 1930-tallet gjorde den røde, runde nissen enda mer kjent, men fant ham ikke opp.
- Julemat: ribbe, pinnekjøtt, lutefisk, torsk, risgrøt med mandel – varierer med landsdel og bygger på gammel konservering (salting, tørking, luting).

*5. Sekulær jul*
- **Sekulær** = ikke-religiøs. Mange tradisjoner har ingenting med religion å gjøre: julebord, julehandel, adventskalender på TV, «Tre nøtter til Askepott» og «Grevinnen og hovmesteren» på NRK, julegenser, julemusikk på radio.
- For mange i Norge er jula først og fremst en familie- og kulturhøytid.

*6. Når tradisjoner blandes*
- Begrep: **synkretisme** / kulturblanding – når elementer fra ulike religioner og kulturer smelter sammen. Jula er et tydelig eksempel.
- Tradisjoner endrer seg hele tida, og nye kommer til. «Tradisjon» betyr ikke «uforandret».

**Tidslinje-komponent** (`.tidslinje`): før år 1000 jól · 300-tallet Nikolas av Myra / jul 25. des i Roma · 900–1000-tallet kristningen av Norge · 1223 julekrybbe · 1500-tallet juletre i Tyskland · 1820-tallet juletre i Norge · 1843 julekort og *A Christmas Carol* · 1860–80-tallet Santa Claus tegnes · 1900-tallet julehandel, radio og TV.

**Tabell «Hvor kommer det fra?»** (3 kolonner: kristen / førkristen-folkelig / nyere-sekulær) med 4–5 eksempler i hver – men noter at flere hører hjemme i mer enn én kolonne.

**Bilder:** `tradisjoner-tidemand.jpg` (toppbilde), `tradisjoner-nisse.jpg`, `tradisjoner-nikolas.jpg`, `tradisjoner-nast.jpg`, ev. `tradisjoner-julenek.jpg`.

**Oppgaver**
- **3.1 (G, alene) Sant eller usant?** 8 påstander med fasit i `<details>` (f.eks. «Ordet jul kommer fra Bibelen» – usant; «Coca-Cola fant opp julenissen» – usant; «Juletreet har vært vanlig i Norge siden vikingtida» – usant; «Nikolas var biskop i dagens Tyrkia» – sant).
- **3.2 (G, par) Sorter tradisjonene.** Plasser 12 tradisjoner i et venndiagram med tre sirkler: kristen, førkristen/folkelig, nyere/sekulær (juletre, nisse, julegudstjeneste, julenek, julebord, gaver, stjerne i treet, juleøl, julekrybbe, adventskalender, julebukk, ribbe). Hvilke var vanskelige å plassere – og hvorfor?
- **3.3 (M, par) Nissens tre forfedre.** Forklar hvordan biskop Nikolas, Santa Claus og fjøsnissen ble til dagens julenisse. Sammenlign bildene av Nikolas-ikonet og Nasts tegning: Hva er likt, hva er borte?
- **3.4 (M, alene) Kildekritikk: Hva vet vi om jól?** Hvorfor er det vanskelig å vite hvordan norrøn jul ble feiret? Hva slags kilder har vi, hvem skrev dem, og når? Skriv 6–8 setninger.
- **3.5 (U, gruppe) Hvem «eier» jula?** Påstand: «Jula er en kristen høytid, og de som ikke er kristne, låner den.» Motpåstand: «Jula var her før kristendommen, så det er kirken som har lånt den.» Drøft begge påstandene. Finn minst to argumenter for og mot hver, og lag deres egen, mer presise påstand.
- **3.6 (M, kreativ/utforskende, alene – egner seg som lekse) Intervju.** Intervju en voksen (gjerne en eldre) om hvordan høytider ble feiret da de var unge – jul eller en annen høytid. Hva har endret seg? Skriv et kort sammendrag (ca. 150 ord). *Alternativ uten intervju:* velg én tradisjon og undersøk historien i SNL.

**Ordliste:** jól, blot, folketro, nisse/gardvord, helgen, sekulær, synkretisme, tradisjon.

---

### 3.4 `mangfold.html` – 4 Jul i et flerreligiøst Norge (pakke C)

**Ingress:** I Norge bor det kristne, muslimer, humanister, jøder, hinduer, buddhister, sikher og mange uten noe bestemt livssyn. Hvordan er desember for dem – og hvilke høytider er like viktige for andre som jula er for kristne?

**Før du leser:** Hva tror du er grunnen til at noen som ikke er kristne, likevel feirer jul? Og hvorfor velger noen å la være?

**Fagtekst**

*1. Hvem feirer jul i Norge?*
- Rundt 6 av 10 innbyggere er medlem av Den norske kirke **[VERIFISER mot SSB]**, og andelen synker. Samtidig feirer et stort flertall jul på en eller annen måte.
- Jula har blitt en høytid mange feirer av ulike grunner: tro, tradisjon, familie, fellesskap, fri.
- Det finnes ikke én måte å forholde seg til jula på innenfor en religion eller et livssyn. **Viktig for hele siden:** skriv «mange», «noen», «det er vanlig at» – ikke «muslimer gjør …».

*2. Livssynshumanisme og jul*
- Mange humanister feirer jul som en kultur- og familiehøytid uten religiøst innhold, og kan vise til at midtvinterfeiring er eldre enn kristendommen.
- Noen markerer **vintersolverv** (21. eller 22. desember): årets korteste dag på den nordlige halvkule – «sola snur».
- Verdier som ofte løftes fram: fellesskap, omsorg, medmenneskelighet – uten henvisning til noe guddommelig.
- Kobling: det klassen nylig lærte om livssynshumanisme og Human-Etisk Forbund.

*3. Lys i mørket – høytider i andre religioner*
Bruk `.kortgitter` eller seksjoner med faktaboks for hver:

- **Hanukka (jødedom):** Lysfest i åtte dager, starter 25. kislev (november/desember). Til minne om at tempelet i Jerusalem ble gjeninnviet i 164 f.Kr. etter makkabeeropprøret. Ifølge tradisjonen varte en liten krukke olje i åtte dager. Man tenner ett lys mer for hver kveld i en **hanukkia** (ni armer: åtte lys + tjenerlyset *sjamasj*). Mat stekt i olje (potetkaker, smultringer), spill med snurrebass (*dreidel*). Viktig presisering: hanukka er *ikke* «jødisk jul» og er religiøst sett en mindre høytid enn f.eks. pesach og jom kippur.
- **Divali (hinduisme):** Lysfest over fem dager i oktober/november. Feirer lysets seier over mørket og det godes seier over det onde. Knyttes blant annet til fortellingen om Rama og Sitas hjemkomst og til gudinnen Lakshmi. Oljelamper (*diya*), fargerike mønstre (*rangoli*), gaver, søtsaker, fyrverkeri. Feires også av sikher og jainer, med egne begrunnelser.
- **Id (islam):** To store høytider: *id al-fitr* (avslutter fastemåneden ramadan) og *id al-adha* (offerhøytiden, i pilegrimsmåneden). Bønn i moskeen, nye klær, familiebesøk, gaver til barn, mat – og å gi til fattige (*zakat al-fitr*). Islam følger en månekalender, så høytidene flytter seg 10–11 dager tidligere hvert år og er ikke knyttet til en årstid.
- **Vesak (buddhisme):** Feires vanligvis ved fullmåne i mai. I theravada-tradisjonen markerer dagen Buddhas fødsel, oppvåkning og død. Lykter, besøk i tempelet, gode gjerninger og gavmildhet.

*4. Jesus og jul i islam*
- Jesus (Isa) er en av de store profetene i islam, og Maria (Maryam) har en egen sure i Koranen (sure 19). Muslimer tror ikke at Jesus er Guds sønn.
- Jul er ikke en islamsk høytid. Muslimer i Norge forholder seg ulikt: noen deltar i juleavslutninger, julebord og gaveutveksling som en sosial tradisjon, andre velger å la være av religiøse grunner. Begge deler er vanlig.

*5. Jul på skolen – hva er lov, og hva er lurt?*
- Skolen skal ikke forkynne, men skal lære bort om religion, kultur og tradisjon.
- Skolegudstjeneste før jul er tillatt som del av skolens kultur- og tradisjonsformidling, men: deltakelse er frivillig, det skal finnes et likeverdig alternativ, og foreldre/elever kan be om fritak **[VERIFISER formuleringer mot Udirs veiledning om skolegudstjenester]**.
- Temaet debatteres hvert år. Presenter 2–3 hovedargumenter på hver side nøytralt (kulturarv og felles tradisjon / religionsfrihet og at ingen skal måtte velge seg bort fra fellesskapet).

*6. Likheter på tvers*
- Lys i en mørk tid, fellesskap og familie, spesiell mat, gaver, gavmildhet mot dem som har lite, fortellinger som gjenfortelles.
- Men: høytidene betyr ulike ting og har ulike begrunnelser. Likhet i form er ikke likhet i innhold.

**Figur:** `mangfold-aarshjul.svg` – årshjul som viser omtrent når jul, hanukka, divali, vesak og vintersolverv faller, og en pil som viser at id flytter seg gjennom året.

**Tabell:** Høytid | Religion/livssyn | Når | Hva markeres | Typiske skikker (jul, hanukka, divali, id al-fitr, vesak, vintersolverv).

**Bilder:** `mangfold-hanukka.jpg`, `mangfold-divali.jpg`, `mangfold-id.jpg`, `mangfold-solverv.jpg`, `mangfold-aarshjul.svg`.

**Oppgaver**
- **4.1 (G, alene) Koble sammen.** Koble høytid, religion og kjennetegn (tabell med rader i feil rekkefølge; fasit i `<details>`).
- **4.2 (G, par) Forklar forskjellen.** Hvorfor er det feil å kalle hanukka «jødenes jul»? Hvorfor kan id være om sommeren ett år og om vinteren noen år senere?
- **4.3 (M, par) Likt og ulikt.** Velg jul og én annen høytid fra siden. Lag et venndiagram med minst fire punkter i hvert felt. Skriv to setninger om den viktigste forskjellen.
- **4.4 (M, gruppe) Perspektivbytte.** Gruppa får fire rollekort (på siden): en kristen som går i kirken julaften, en humanist som feirer jul uten gudstro, en muslim som ikke feirer jul, en som er ny i Norge og møter norsk jul for første gang. Skriv for hver: Hva kan være fint med desember? Hva kan være vanskelig? *Rollekortene er fiktive typer, ikke elever i klassen.*
- **4.5 (U, gruppe/klasse) Drøft: Skolegudstjeneste.** «Skolen bør ha juleavslutning i kirken.» Del gruppa i to som forbereder argumenter for og mot (uavhengig av egen mening). Gjennomfør en kort debatt, bytt deretter side. Avslutt med: Finnes det en løsning de fleste kunne levd godt med? Regler for samtalen: lytt ferdig, gjengi motpartens beste argument før du svarer.
- **4.6 (U, alene) Refleksjonstekst.** «Kan man feire jul uten å være kristen – og er det da den samme høytiden?» Skriv 150–200 ord. Bruk minst to fagbegreper (sekulær, tradisjon, høytid, livssyn, mangfold).

**Ordliste:** livssyn, sekulær, mangfold, hanukka, hanukkia, divali, id al-fitr, id al-adha, vesak, vintersolverv, månekalender, fritak.

---

### 3.5 `kunst-og-musikk.html` – 5 Jul i kunst og musikk (pakke B)

**Ingress:** I nesten to tusen år har kunstnere og musikere fortalt om jula – hver på sin måte og i sin tid. Bildene og sangene sier like mye om menneskene som laget dem som om selve fortellingen.

**Før du leser:** Hvilken julesang kan du best? Handler den om Jesus, om nissen, om snø – eller om noe helt annet?

**Fagtekst**

*1. Slik leser du et bilde* – faktaboks med fire trinn: (1) Hva ser du? (2) Hvem er med, og hvor er lyset? (3) Hvilke symboler finner du? (4) Hva vil kunstneren si – og hvem var bildet laget for?

*2. Julenatta gjennom 1000 år* – galleri (`.galleri`) med 5–6 verk, 2–3 setninger om hvert:
- **Mosaikk, Ravenna (500-tallet):** vismennene i persiske klær med navn over hodene – tradisjonen har alt lagt til noe Bibelen ikke sier.
- **Giotto, «Jesu fødsel» (ca. 1305):** freske i Padova; Maria som en virkelig mor, okse og esel, gjetere med ryggen til.
- **Gentile da Fabriano, «Kongenes tilbedelse» (1423):** gull og prakt; vismennene som rike konger i tre aldre – bestilt av en rik bankier i Firenze.
- **Geertgen tot Sint Jans, «Fødselen ved natt» (ca. 1490):** lyset kommer fra barnet selv.
- **Pieter Bruegel d.e., «Folketellingen i Betlehem» (1566):** Betlehem er blitt en flamsk landsby i snø; Maria på eselet er nesten ikke til å finne.
- **Gerard van Honthorst, «Hyrdenes tilbedelse» (1622):** barokk, sterk kontrast mellom lys og mørke.
- (Valgfritt) **Russisk ikon av Jesu fødsel (1400-tallet):** ortodoks tradisjon; fødselen i en hule, flere scener i samme bilde.

*3. Symboler i julebilder* – liste: glorie (hellighet), lys fra barnet («verdens lys»), okse og esel (Jes 1,3), Marias blå kappe, stjerna, de tre gavene (gull = konge, røkelse = guddom, myrra = død/lidelse – en vanlig kristen tolkning), ruiner (den gamle verden).
- Poeng: Kunstnerne maler fortellingen inn i sin egen tid og sitt eget landskap. Ingen av dem prøver å vise Betlehem år 0.

*4. Norsk og nordisk jul på lerretet*
- Adolph Tidemand, «Norsk juleskik» (1846): nasjonalromantikk, bondens jul.
- Viggo Johansen, «Glade jul» (1891, dansk): den borgerlige jula med juletre og ringdans – bildet mange forbinder med «tradisjonell» jul er altså av en ganske ny tradisjon.

*5. Julesanger – fra salme til pop* – tabell eller kort:
- «Et barn er født i Betlehem»: bygger på en latinsk hymne fra middelalderen.
- «Mitt hjerte alltid vanker»: tekst av H.A. Brorson, 1732.
- «Glade jul» / «Stille Nacht»: skrevet i Oberndorf i Østerrike i 1818, tekst Joseph Mohr, melodi Franz Xaver Gruber. Norsk/dansk tekst av B.S. Ingemann (1850). Oversatt til flere hundre språk.
- «Deilig er jorden»: tekst av B.S. Ingemann (1850) til en schlesisk folketone. Synges ofte også i begravelser – handler om slekter som følger slekters gang.
- «Jeg er så glad hver julekveld»: tekst Marie Wexelsen (1859), melodi Peder Knudsen.
- Klassisk: Bachs *Juleoratorium* (1734), Händels *Messias* (1741).
- Sekulære sanger (bare titler, ingen tekstsitat): «På låven sitter nissen», «Musevisa», moderne julepop.
- Kort sitat fra én salme i det fri (f.eks. første vers av «Deilig er jorden») i `.sitat`.

*6. Jul i populærkulturen*
- Julefilmer og -serier forteller sjelden juleevangeliet, men ofte en fortelling om forandring, tilgivelse og fellesskap (Dickens' *A Christmas Carol* som mønster: den gjerrige som blir gavmild).
- Spørsmål å ta med: Hvilke verdier «selger» julefilmer og julereklamer?

**Bilder:** `kunst-ravenna.jpg`, `kunst-giotto.jpg`, `juleevangeliet-gentile.jpg` (gjenbruk), `kunst-geertgen.jpg`, `kunst-bruegel.jpg`, `juleevangeliet-honthorst.jpg` (gjenbruk), `kunst-ikon.jpg` (valgfritt), `tradisjoner-tidemand.jpg` (gjenbruk), `kunst-gladejul.jpg`, `kunst-stillenacht.jpg`.

**Oppgaver**
- **5.1 (G, alene) Finn symbolene.** Velg ett bilde i galleriet. List opp alt du ser, og forklar minst tre symboler.
- **5.2 (M, par) Sammenlign to bilder.** Velg to bilder fra ulike århundrer. Hva er likt og ulikt i lys, personer, omgivelser og stemning? Hva forteller forskjellene om tida de ble laget i?
- **5.3 (M, par) Bibel eller kunstner?** Se på Giotto eller Gentile da Fabriano. Hva i bildet kommer fra Lukas, hva fra Matteus, og hva har kunstneren (eller tradisjonen) lagt til?
- **5.4 (M, alene) Analyser en julesang.** Velg en julesang (religiøs eller sekulær). Hva handler den om? Hvilket syn på jula formidler den? Hvem er «vi» eller «jeg» i teksten?
- **5.5 (U, par/gruppe) Jul i populærkulturen.** Velg en julefilm, -serie eller -reklame. Hvilke elementer fra kristendommen eller andre tradisjoner finner dere? Hvilke verdier løftes fram? Presenter funnene i tre punkter.
- **5.6 (M, kreativ, alene) Juleevangeliet 2026.** Tegn eller beskriv hvordan en kunstner i dag ville plassert fortellingen i *din* by eller bygd, slik Bruegel gjorde med sin landsby. Hvem ville vært gjeterne? Hvor ville «krybba» stått? Skriv 5 setninger som forklarer valgene.

**Ordliste:** symbol, motiv, ikon, freske, glorie, salme, nasjonalromantikk, populærkultur.

---

### 3.6 `etikk.html` – 6 Jul og etikk (pakke C)

**Ingress:** Jula kalles «gledens høytid» og «hjertenes fest». Men den er også høysesong for kjøpepress, dårlig samvittighet og ensomhet. Hva er egentlig en god jul – og for hvem?

**Før du leser:** Hva er viktigst for at en høytid skal bli god? Ranger: gaver, mat, fri, familie, venner, tradisjoner, ro.

**Tone-krav for denne siden:** Skånsom. Noen elever har en vanskelig jul. Skriv i tredjeperson og om samfunnet. Avslutt siden med en rolig «Trenger du noen å snakke med?»-boks (`.fakta .fakta--stotte`): helsesykepleier, kontaktlærer, Alarmtelefonen for barn og unge 116 111, Kors på halsen (Røde Kors) 800 333 21 **[VERIFISER numre]**.

**Fagtekst**

*1. Nestekjærlighet – en idé i mange tradisjoner*
- Kristendom: det dobbelte kjærlighetsbudet og lignelsen om den barmhjertige samaritan (Luk 10). Den gylne regel (Matt 7,12). I juleevangeliet er det fattige gjetere som først får budskapet.
- Jødedom: *tsedaka* – rettferdighet/plikten til å gi. Islam: *zakat* (en av de fem søylene) og *sadaqa* (frivillig gave). Hinduisme og buddhisme: *dana* – gavmildhet. Livssynshumanisme: menneskeverd, solidaritet og ansvar for hverandre uten religiøs begrunnelse.
- Varianter av den gylne regel finnes i mange religioner og livssyn (kobling til høstens arbeid).

*2. Forbruk og bærekraft*
- Julehandelen er årets største; nordmenn bruker i snitt flere tusen kroner per person på julegaver **[VERIFISER – oppgi tall bare med kilde, f.eks. Virke/SSB, ellers skriv uten tall]**.
- Problemstillinger: gaver ingen trenger, bytting og retur, emballasje, matsvinn, «Black Week».
- Motstemmer: gaver uttrykker omtanke og bygger relasjoner; handel gir arbeidsplasser; tradisjoner har verdi i seg selv.
- Alternativer: opplevelsesgaver, brukt, hjemmelaget, «gi en geit»-gaver, å gi tid.

*3. Jul og penger – ikke alle har råd*
- Om lag ett av ti barn i Norge vokser opp i en familie med vedvarende lav inntekt **[VERIFISER mot SSB]**.
- Jula kan forsterke forskjeller: gaver, klær, ferier, «hva fikk du til jul?»-spørsmålet i januar.
- Organisasjoner som Frelsesarmeen, Kirkens Bymisjon, Blå Kors og Røde Kors deler ut mat og gaver og arrangerer åpne julefeiringer («alternativ jul»).

*4. Ensomhet og utenforskap*
- Forventningen om at alle skal ha det hyggelig, kan gjøre det tyngre for dem som er alene, har mistet noen, eller har det vanskelig hjemme.
- For noen barn er jula preget av voksnes alkoholbruk eller konflikter.
- Eksempler på tiltak: åpne julefeiringer, besøksvenner, hjelpetelefoner. Små ting: en melding, en invitasjon.

*5. Verktøykasse: tre måter å tenke etisk på* – tre kort (`.kortgitter`):
- **Pliktetikk** (Immanuel Kant): Noen handlinger er riktige eller gale i seg selv. Spør: Kunne jeg ønske at alle gjorde slik? Behandler jeg andre som mål, ikke bare som middel?
- **Konsekvensetikk** (utilitarismen – Jeremy Bentham, John Stuart Mill): Den rette handlingen er den som gir mest mulig godt for flest mulig. Spør: Hva blir følgene, for hvem?
- **Dydsetikk** (Aristoteles): Spør ikke bare «hva bør jeg gjøre?», men «hva slags menneske vil jeg være?». Gavmildhet er en dyd – midt mellom gjerrighet og sløseri (den gylne middelvei).

*6. Tre dilemmaer* – tre `.dilemma`-bokser (brukes i oppgave 6.3):
- **A – Gaven:** Du har 500 kr til julegave til en venn. Vennen ønsker seg en ting hen egentlig ikke trenger. For samme sum kan du gi en gave i vennens navn til en hjelpeorganisasjon. Hva gjør du?
- **B – Den ærlige takken:** Du får en gave du absolutt ikke liker av bestemor, som spør om du ble glad. Er det riktig å lyve?
- **C – Invitasjonen:** Klassen planlegger en juleavslutning med «secret Santa» til 200 kr. Du vet at det er mye penger for noen, og at et par i klassen ikke feirer jul. Hva bør klassen gjøre?

**Bilder:** `etikk-illustrasjon.svg` (toppbilde, egenlaget), ev. `etikk-scrooge.jpg` (John Leech-illustrasjon fra *A Christmas Carol*, 1843 – valgfritt).

**Oppgaver**
- **6.1 (G, alene) Begreper.** Forklar med egne ord: nestekjærlighet, den gylne regel, pliktetikk, konsekvensetikk, dydsetikk. Fasit/eksempelsvar i `<details>`.
- **6.2 (G, par) Samme idé, ulike ord.** Finn i teksten hvordan fire religioner/livssyn begrunner at man bør hjelpe andre. Hva er likt? Hva er forskjellig i *begrunnelsen*?
- **6.3 (M, gruppe) Løs et dilemma med tre briller.** Velg dilemma A, B eller C. Hva ville en pliktetiker, en konsekvensetiker og en dydsetiker lagt vekt på? Kommer de til samme svar? Hva mener gruppa – og hvorfor?
- **6.4 (M, par) Forbruk for og imot.** Lag en tokolonnetabell med argumenter for og mot påstanden «Julegavepresset har gått for langt». Minst fire argumenter på hver side. Marker det sterkeste på hver side.
- **6.5 (U, alene) Drøftingstekst.** Velg én: (a) «Er det umoralsk å bruke mye penger på julegaver når andre mangler det mest nødvendige?» (b) «Har vi et ansvar for at andre ikke er ensomme i jula?» Skriv 200–300 ord med innledning, argumenter for og mot, minst én etisk modell, og konklusjon.
- **6.6 (M, kreativ/handling, gruppe) En bedre desember.** Planlegg ett konkret, gjennomførbart tiltak klassen eller skolen kunne gjort for at flere får en god desember (f.eks. inkluderende juleavslutning, byttedag, hilsen til et sykehjem). Beskriv: hva, for hvem, hvordan, hva det koster, og hvilke verdier som ligger bak.

**Ordliste:** etikk, dilemma, nestekjærlighet, den gylne regel, pliktetikk, konsekvensetikk, dydsetikk, bærekraft, utenforskap, solidaritet.

---

### 3.7 `fordypning.html` – Fordypningsoppgave (pakke A)

Én større, valgfri oppgave. Kan gjøres alene eller i par. Omfang: ca. 1–2 skoletimer + lekse. Kan brukes som vurderingsgrunnlag.

**Innhold på siden:**
- Kort innledning: «Velg én oppgave. Du bestemmer selv formen.»
- **Valgmeny** (`.kortgitter`, seks kort):
  1. **To evangelier, én julekrybbe (M):** Undersøk hvordan Lukas og Matteus forteller om Jesu fødsel, og hvordan fortellingene er smeltet sammen i tradisjonen. Hva sier det om hvordan religiøse fortellinger lever videre?
  2. **En tradisjon under lupen (G–M):** Velg én juletradisjon (juletreet, nissen, julekrybba, Lucia, julemat, adventskalender …). Hvor kommer den fra, hvordan har den endret seg, og hva betyr den i dag?
  3. **To høytider (M):** Sammenlign jul med hanukka, divali, id al-fitr eller vesak: bakgrunn, fortelling, skikker, betydning for dem som feirer. Hva er likt i form, og ulikt i innhold?
  4. **Bildet forteller (M–U):** Velg ett kunstverk med julemotiv. Analyser det grundig, og sammenlign med bibelteksten det bygger på.
  5. **Jul for alle? (U):** Drøft hvordan en skole i et flerreligiøst samfunn bør markere jul. Bruk argumenter fra flere perspektiver og fagbegreper fra side 4.
  6. **Den gode gaven (U):** Drøft et etisk spørsmål om jul og forbruk, fattigdom eller ensomhet ved hjelp av minst to etiske modeller.
- **Velg form:** fagtekst (400–600 ord) · presentasjon (5–7 lysbilder + manus) · podkast/lydopptak (3–5 min) · plakat/infografikk med forklarende tekst · kreativ tekst + fagkommentar (150 ord).
- **Krav uansett form** (sjekkliste, `.sjekkliste`): tydelig problemstilling · minst tre fagbegreper brukt riktig · minst to kilder, oppgitt · både beskrivelse og egen refleksjon/drøfting · respektfull og saklig omtale av religioner og livssyn.
- **Vurderingskriterier** (`.tabell`, tre nivåer: *på vei* / *god* / *svært god*) for: fagkunnskap, fagbegreper, kildebruk, refleksjon/drøfting, formidling.
- **Kildetips:** snl.no, bibel.no, religioner.no, nasjonalmuseet.no, ssb.no, udir.no. Minn om kildekritikk og om å oppgi KI-bruk etter skolens regler.

---

### 3.8 `for-laereren.html` – For læreren (pakke A)

Se kapittel 4 for ukeplanen som skal inn her. Siden skal ellers inneholde:
- Kort om opplegget, målgruppe, tidsbruk.
- Kompetansemåltabellen fra kapittel 1 og kobling til høstens temaer.
- Ukeplan (kapittel 4), både 3-økters og 2-økters variant.
- Oversikt over alle oppgaver (nummer, nivå, arbeidsform, tidsanslag) i én tabell – bygg den fra kapittel 3.
- Differensiering: G-oppgaver som minstekrav, M som hovedløp, U som utfordring. Forslag til tilpasning.
- Didaktiske merknader: ikke-forkynnende undervisning og fritaksretten; ikke be elever representere «sin» religion; følsomhet rundt økonomi og vanskelige hjem (side 6); rammer for debatt (oppgave 4.5).
- Vurdering: forslag til underveisvurdering (oppgave 1.5, 4.6 eller 6.5 som innlevering; fordypningsoppgaven som større vurdering) + kriteriene fra `fordypning.html`.
- Korte løsningsforslag/momentlister til U-oppgavene (1.5, 2.5, 3.5, 4.5, 6.5), 3–5 punkter hver, bygd på faktapunktene i kapittel 3.
- Utskriftsvennlig (`@media print` i CSS: skjul nav, footer, sidenav).
- Bildekreditering: lenke til `img/CREDITS.md`.
- `<meta name="robots" content="noindex">` på denne siden.

---

## 4. Ukeplan for læreren

Forutsetning: 3 økter à 45–60 min + lekse. Tidene er for 60 min; kort ned gruppedelen ved 45 min.

### Økt 1 – Fortellingen og høytiden (side 1 og 2)
| Tid | Aktivitet | Ressurs |
|---|---|---|
| 0–10 | Oppstart: tankekart «Hva er jul?» i par, kort oppsummering på tavla. Presenter ukas mål. | Forside, oppgave 0.1 |
| 10–25 | «Før du leser» + lesing av side 1. Lærer kan lese Luk 2,1–20 høyt. | Side 1 |
| 25–40 | Paroppgaver 1.2 og 1.3. Raske elever: 1.5. | Side 1 |
| 40–55 | Side 2: felles gjennomgang av kirkeårshjulet og tidslinja, deretter 2.1 og 2.3 i par. | Side 2 |
| 55–60 | Utgangsbillett: «Én ting som overrasket meg.» | – |

**Lekse til økt 2:** Oppgave 3.6 (intervju om høytidsfeiring) *eller* oppgave 1.6 (bytt synsvinkel). Les side 3.

### Økt 2 – Tradisjoner og mangfold (side 3 og 4)
| Tid | Aktivitet | Ressurs |
|---|---|---|
| 0–10 | Del funn fra intervjuleksa i grupper på 3–4. Hva har endret seg? | Oppgave 3.6 |
| 10–25 | Side 3: oppgave 3.1 (alene), deretter 3.2 venndiagram i par. | Side 3 |
| 25–40 | Side 4: les seksjon 1–4. Oppgave 4.1 og 4.3 i par. | Side 4 |
| 40–57 | Gruppe: 4.4 perspektivbytte *eller* 4.5 debatt om skolegudstjeneste (lærer velger ut fra klassen). | Side 4 |
| 57–60 | Oppsummering: Hva er likt på tvers av høytidene? | – |

**Lekse til økt 3:** Velg fordypningsoppgave og form (fordypning.html) + utforsk side 5 (oppgave 5.1 eller 5.4).

### Økt 3 – Etikk og fordypning (side 6, 5 og fordypning)
| Tid | Aktivitet | Ressurs |
|---|---|---|
| 0–8 | «Før du leser»-rangering, kort klassesamtale. | Side 6 |
| 8–20 | Les side 6, seksjon 1–5. Oppgave 6.2 i par. | Side 6 |
| 20–40 | Grupper: 6.3 – ett dilemma, tre etiske briller. Kort framlegg (1 min per gruppe). | Side 6 |
| 40–55 | Arbeid med fordypningsoppgaven, eller 6.5 (drøftingstekst) for dem som ikke tar fordypning. | Fordypning |
| 55–60 | Tilbake til tankekartet fra økt 1: Hva vil dere legge til eller flytte? | Oppgave 0.1 |

**Etterarbeid/lekse:** Fullfør fordypningsoppgaven eller 6.5. Innlevering etter avtale.

### Variant med 2 økter
- **Økt 1:** Side 1 (1.2, 1.3) + side 3 (3.1, 3.2). Side 2 gis som leselekse med oppgave 2.1.
- **Økt 2:** Side 4 (4.3, 4.4) + side 6 (6.3). Side 5 og fordypning blir frivillig/lekse.

### Ekstra / stasjonsarbeid
Side 5 fungerer som selvstendig stasjon (5.2, 5.6). Oppgave 6.6 kan bli et lite klasseprosjekt før juleferien.

---

## 5. Felles designsystem

**Eier: pakke A.** A skriver `css/style.css` og `js/main.js` nøyaktig etter denne spesifikasjonen. Pakke B og C bruker bare klassene som er listet her – de trenger ikke vente på at CSS-en er ferdig.

### 5.1 Uttrykk
Rolig, varmt og litt «bokaktig»: vinternatt og levende lys heller enn rødt-og-grønt julepapir. Mye luft, god lesbarhet, bildene (gamle mestere) får være det fargerike.

### 5.2 Designtokens (CSS-variabler i `:root`)
```css
:root {
  /* Farger */
  --natt:        #14213d;  /* dyp nattblå – header, hero, footer */
  --natt-lys:    #24375f;  /* hover/variant */
  --papir:       #faf6ee;  /* sidebakgrunn, varm off-white */
  --flate:       #ffffff;  /* kort og bokser */
  --blekk:       #1f2430;  /* brødtekst (kontrast mot papir ca. 14:1) */
  --dempet:      #55606f;  /* bildetekst, metadata (ca. 6:1 mot papir) */
  --linje:       #e2dccf;  /* kantlinjer */
  --lys:         #f2b84b;  /* stearinlysgul – aksent på mørk bakgrunn, ALDRI som tekst på lys bakgrunn */
  --lys-blek:    #fdf3d7;  /* bakgrunn i mål-/førlesingsbokser */
  --baer:        #a4243b;  /* tyttebærrød – oppgavebokser, lenke-hover (ca. 7:1 mot hvit) */
  --baer-blek:   #fbecee;
  --gran:        #2d5a4a;  /* grangrønn – faktabokser (ca. 7.5:1 mot hvit) */
  --gran-blek:   #e9f2ee;
  --lenke:       #1d4e89;  /* lenker i brødtekst (ca. 8:1 mot papir) */

  /* Typografi – kun systemfonter */
  --font-tittel: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --font-tekst:  system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  /* Mål */
  --bredde-tekst: 68ch;
  --bredde-side:  72rem;
  --radius:       10px;
  --skygge:       0 1px 2px rgba(20,33,61,.06), 0 4px 14px rgba(20,33,61,.06);
  --luft-1: .5rem; --luft-2: 1rem; --luft-3: 1.5rem; --luft-4: 2.5rem; --luft-5: 4rem;
}
```

**Typografi:** brødtekst 1.0625rem–1.125rem (`clamp`), linjehøyde 1.65. `h1` clamp(2rem, 5vw, 3rem), `h2` 1.6rem, `h3` 1.25rem – alle i `--font-tittel`, vekt 600. Brødtekstkolonne maks `--bredde-tekst`.

**Krav til CSS:**
- Mobil først. Brytpunkter: 40rem (meny, 2 kolonner i kortgitter) og 64rem (3 kolonner).
- `img { max-width: 100%; height: auto; }`. Tabeller i `.tabell-wrap` med `overflow-x: auto`.
- Synlig fokusmarkering (`:focus-visible` med 3px `--lys` outline + offset) på alt interaktivt.
- `@media (prefers-reduced-motion: reduce)` slår av overganger.
- `@media print`: skjul `.topp nav`, `.meny-knapp`, `.sidenav`, `.bunn`; svart tekst på hvitt; åpne `<details>` kan ikke tvinges – la stå.
- Ingen mørk modus (unødvendig kompleksitet).
- Alle fargekombinasjoner minst WCAG AA (4.5:1 for tekst).

### 5.3 Sideskall – eksakt markup (alle sider)

Bytt ut `SIDETITTEL`, `BESKRIVELSE` og flytt `aria-current="page"` til riktig menypunkt. Ellers skal header og footer være **bokstavelig identiske** på alle sider.

```html
<!DOCTYPE html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SIDETITTEL – Jul i KRLE</title>
  <meta name="description" content="BESKRIVELSE">
  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <a class="hopp" href="#innhold">Hopp til innholdet</a>

  <header class="topp">
    <div class="topp__inner">
      <a class="logo" href="index.html">
        <span class="logo__stjerne" aria-hidden="true">✦</span>
        <span class="logo__tekst">Jul <span class="logo__under">KRLE 10. trinn</span></span>
      </a>
      <button class="meny-knapp" type="button" aria-expanded="false" aria-controls="hovedmeny">Meny</button>
      <nav id="hovedmeny" class="meny" aria-label="Hovedmeny">
        <ul>
          <li><a href="index.html">Forside</a></li>
          <li><a href="juleevangeliet.html">1 Juleevangeliet</a></li>
          <li><a href="kirkearet.html">2 Kirkeåret</a></li>
          <li><a href="tradisjoner.html">3 Tradisjoner</a></li>
          <li><a href="mangfold.html">4 Mangfold</a></li>
          <li><a href="kunst-og-musikk.html">5 Kunst og musikk</a></li>
          <li><a href="etikk.html">6 Etikk</a></li>
          <li><a href="fordypning.html">Fordypning</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="innhold">
    <!-- SIDEINNHOLD -->
  </main>

  <footer class="bunn">
    <div class="bunn__inner">
      <p>Undervisningsopplegg i KRLE for 10. trinn. Laget til bruk i klasse 10C og 10D.</p>
      <p><a href="for-laereren.html">For læreren</a> · <a href="img/CREDITS.md">Bildekreditering</a></p>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>
```

Eksempel på aktiv side: `<li><a href="tradisjoner.html" aria-current="page">3 Tradisjoner</a></li>`.

### 5.4 Komponenter – eksakt markup

**Sidetopp (temasider)**
```html
<div class="side-topp">
  <p class="side-topp__nr">Tema 1 av 6</p>
  <h1>Juleevangeliet</h1>
  <p class="ingress">Ingress på 2–3 setninger.</p>
</div>
```

**Innholdsbeholder** – all fagtekst ligger i `.innhold` (smal tekstkolonne). Brede elementer (galleri, kortgitter, brede figurer) får `.bred`.
```html
<div class="innhold">
  <section aria-labelledby="s1">
    <h2 id="s1">Overskrift</h2>
    <p>Tekst …</p>
  </section>
</div>
```

**Hero (bare forsiden)**
```html
<section class="hero">
  <div class="hero__inner">
    <p class="hero__merke">KRLE 10. trinn · ukeopplegg</p>
    <h1>Jul – fortelling, tradisjon og mangfold</h1>
    <p class="hero__ingress">…</p>
    <a class="knapp" href="juleevangeliet.html">Start med tema 1</a>
  </div>
  <img class="hero__bilde" src="img/hero-stjerne.svg" alt="">
</section>
```

**Læringsmål-boks**
```html
<aside class="maal" aria-labelledby="maal-t">
  <h2 id="maal-t" class="boks-tittel">Dette skal du lære</h2>
  <ul>
    <li>…</li>
  </ul>
</aside>
```

**Før du leser-boks**
```html
<aside class="forst" aria-labelledby="forst-t">
  <h2 id="forst-t" class="boks-tittel">Før du leser</h2>
  <p>…</p>
</aside>
```

**Faktaboks** (varianter: `.fakta--visste` for «Visste du at …», `.fakta--kobling` for kobling til tidligere tema, `.fakta--stotte` for hjelpeinfo)
```html
<aside class="fakta fakta--visste" aria-labelledby="f1">
  <h3 id="f1" class="boks-tittel">Visste du at …</h3>
  <p>…</p>
</aside>
```

**Oppgaveboks** – `id` = `oppg-` + nummer med bindestrek. Nivåklasse: `nivaa--g`, `nivaa--m`, `nivaa--u`. Nivå skal alltid stå som tekst, aldri bare som farge.
```html
<article class="oppgave" id="oppg-1-3" aria-labelledby="oppg-1-3-t">
  <header class="oppgave__topp">
    <span class="oppgave__nr">Oppgave 1.3</span>
    <span class="nivaa nivaa--m">Middels</span>
    <span class="form">Par</span>
  </header>
  <h3 id="oppg-1-3-t" class="oppgave__tittel">Sammenlign kildene</h3>
  <p>Oppgavetekst …</p>
  <ol>
    <li>Delspørsmål …</li>
  </ol>
  <details class="fasit">
    <summary>Vis svar</summary>
    <p>…</p>
  </details>
</article>
```
Tekst i nivåmerket: «Grunnleggende», «Middels», «Utfordrende». Tekst i `.form`: «Alene», «Par», «Gruppe», «Klasse» (ev. «Alene eller par»). `<details class="fasit">` bare der planen sier fasit. For hint: `<details class="fasit fasit--hint"><summary>Trenger du et hint?</summary>…</details>`.

Oppgaveseksjonen pakkes slik:
```html
<section id="oppgaver" class="oppgaver" aria-labelledby="oppg-t">
  <h2 id="oppg-t">Oppgaver</h2>
  <!-- .oppgave × n -->
</section>
```

**Dilemma-boks** (side 6)
```html
<div class="dilemma" id="dilemma-a">
  <h3 class="boks-tittel">Dilemma A – Gaven</h3>
  <p>…</p>
</div>
```

**Bildefigur med bildetekst og kreditering** – kreditering er obligatorisk for alle bilder som ikke er rent dekorative. Varianter: `.figur--bred` (bryter ut av tekstkolonnen), `.figur--liten` (maks ca. 22rem, flyter til høyre fra 40rem).
```html
<figure class="figur">
  <img src="img/juleevangeliet-honthorst.jpg"
       alt="Maleri: Maria løfter et klede fra det nyfødte barnet i krybben. Lyset stråler fra barnet og lyser opp ansiktene til gjeterne som bøyer seg fram."
       loading="lazy">
  <figcaption>
    Gerard van Honthorst: «Hyrdenes tilbedelse» (1622).
    <span class="kreditt">Wallraf-Richartz-Museum, Köln. Offentlig eiendom, via Wikimedia Commons.</span>
  </figcaption>
</figure>
```
Regler for bilder på sidene:
- `alt` beskriver hva man ser (1–2 setninger), ikke «bilde av …». Rent dekorative SVG-er: `alt=""`.
- `loading="lazy"` på alle bilder unntatt det første på siden.
- Ikke sett `width`/`height` (D leverer bildene parallelt; CSS håndterer størrelse).
- Krediteringstekst hentes fra tabellen i 6.2. Integrasjonssteget (7.5) retter mot endelig `img/CREDITS.md`.

**Galleri** (side 5)
```html
<div class="galleri bred">
  <figure class="figur"> … </figure>
  <figure class="figur"> … </figure>
</div>
```

**Sitat**
```html
<blockquote class="sitat">
  <p>«…»</p>
  <footer>Lukas 2,10–11 (Bibelselskapet 2011)</footer>
</blockquote>
```

**Tabell**
```html
<div class="tabell-wrap">
  <table class="tabell">
    <caption>Fødselsfortellingene hos Lukas og Matteus</caption>
    <thead><tr><th scope="col"></th><th scope="col">Lukas</th><th scope="col">Matteus</th></tr></thead>
    <tbody><tr><th scope="row">Hovedperson</th><td>Maria</td><td>Josef</td></tr></tbody>
  </table>
</div>
```

**Tidslinje**
```html
<ol class="tidslinje">
  <li><span class="tidslinje__naar">24. desember</span>
      <span class="tidslinje__hva"><strong>Julaften.</strong> Kirkeklokkene ringer jula inn kl. 17.</span></li>
</ol>
```

**Kortgitter og kort** (forside, fordypning, etiske modeller, høytider)
```html
<ul class="kortgitter bred">
  <li class="kort">
    <img class="kort__bilde" src="img/…" alt="" loading="lazy">
    <div class="kort__kropp">
      <p class="kort__nr">Tema 1</p>
      <h3 class="kort__tittel"><a href="juleevangeliet.html">Juleevangeliet</a></h3>
      <p>Én setning.</p>
    </div>
  </li>
</ul>
```
Kort uten bilde: utelat `<img>`. Kort uten lenke: `<h3 class="kort__tittel">` uten `<a>`. Der kortet har lenke, gjør CSS hele kortet klikkbart via `.kort__tittel a::after`.

**Ordliste**
```html
<section id="ordliste" aria-labelledby="ord-t">
  <h2 id="ord-t">Ordliste</h2>
  <dl class="ordliste">
    <dt>inkarnasjon</dt>
    <dd>At Gud blir menneske. Sentral tanke i kristendommen.</dd>
  </dl>
</section>
```
I brødteksten merkes første forekomst slik: `<dfn>inkarnasjon</dfn>`.

**Sjekkliste**
```html
<ul class="sjekkliste">
  <li>…</li>
</ul>
```

**Kilder**
```html
<section class="kilder" aria-labelledby="kilder-t">
  <h2 id="kilder-t">Kilder og videre lesing</h2>
  <ul>
    <li><a href="https://snl.no/jul">Store norske leksikon: jul</a></li>
  </ul>
</section>
```
Eksterne lenker åpnes i samme fane (ingen `target="_blank"`).

**Forrige/neste**
```html
<nav class="sidenav" aria-label="Forrige og neste side">
  <a class="sidenav__forrige" href="juleevangeliet.html"><span>Forrige</span> 1 Juleevangeliet</a>
  <a class="sidenav__neste" href="tradisjoner.html"><span>Neste</span> 3 Tradisjoner</a>
</nav>
```
Side 1 har bare «neste» (forrige = `index.html`, «Forside»). Side 6 har neste = `fordypning.html`.

**Knapp:** `<a class="knapp" href="…">Tekst</a>`, sekundær: `class="knapp knapp--lys"`.

**Hjelpeklasser:** `.bred` (bryter ut til `--bredde-side`), `.sentrert`, `.skjult-visuelt` (kun for skjermleser), `.ingress`, `.boks-tittel`, `.kreditt`.

### 5.5 `js/main.js` (pakke A) – lite og valgfritt for funksjon
Siden skal fungere fullt ut uten JavaScript (menyen vises da alltid utbrettet). Skriptet gjør bare:
1. Mobilmeny: `.meny-knapp` veksler `aria-expanded` og klassen `meny--aapen` på `#hovedmeny`. Lukk med Escape.
2. Legger klassen `js` på `<html>` slik at CSS bare skjuler menyen på mobil når JS er aktivt.
3. (Valgfritt) «Skriv ut»-knapp på lærersiden: `<button class="knapp" data-skriv-ut>` → `window.print()`.
Ingen lagring, ingen nettverkskall, ingen biblioteker.

---

## 6. Bildestrategi (pakke D)

### 6.1 Regler
- Alle bilder lagres lokalt i `img/` med **nøyaktig de filnavnene som står i 6.2**. Sidene lenker til disse navnene uten å vente på D.
- Kilde: Wikimedia Commons. Foretrekk verk i offentlig eiendom (kunstner død for mer enn 70 år siden + trofast gjengivelse av todimensjonalt verk). Foto av nyere dato må ha fri lisens (CC0, CC BY, CC BY-SA) og krediteres med fotograf og lisens.
- **Sjekk lisens for hver fil** via API før nedlasting:
  `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&titles=File:<FILNAVN>`
  (`extmetadata` gir `Artist`, `LicenseShortName`, `Credit`; `thumburl` gir ferdig nedskalert bilde.)
- Last ned i passe størrelse (ikke original): bredde 1600 px for toppbilder/galleri, 1000 px for øvrige. Mål: under ca. 400 kB per fil, JPEG. Alternativ nedlastingsadresse: `https://commons.wikimedia.org/wiki/Special:FilePath/<FILNAVN>?width=1600`.
- Send en nøytral `User-Agent` og **vent 5–10 sekunder mellom hvert kall** – Commons struper raske forespørsler (ble observert under planleggingen). Ved feil: vent og prøv én gang til, så alternativ fil, så fallback.
- Filnavnene merket ✔ nedenfor ble bekreftet å eksistere på Commons 7.12.2026 via søk. Lisens er *ikke* sjekket – det gjør D. Filnavn merket «søk» er ikke bekreftet.
- **Fallback:** Hvis et bilde ikke lar seg laste ned eller lisensen ikke holder, lager D en enkel, stilren SVG-illustrasjon med **samme basenavn, men `.svg`** (f.eks. `mangfold-hanukka.svg`), i designsystemets farger (`--natt`, `--lys`, `--baer`, `--gran`, `--papir`), flat stil uten tekst, `viewBox="0 0 1200 800"`, med `<title>`. Avviket føres i `img/CREDITS.md` under «Avvik». Integrasjonssteget (7.5) oppdaterer `src` og bildetekst på sidene.
- Ikke bruk bilder av gjenkjennelige barn. Unngå bilder der enkeltpersoner i bønn er tydelig gjenkjennelige i nærbilde.
- Ingen hotlinking. Ingen KI-genererte «malerier».

### 6.2 Bildeliste

**A. Kunstverk og historiske bilder (Commons)**

| Lokalt filnavn | Motiv | Foreslått Commons-fil | Brukes på | Fallback-SVG |
|---|---|---|---|---|
| `juleevangeliet-honthorst.jpg` | Gerard van Honthorst: «Hyrdenes tilbedelse» (1622) | ✔ `Gerard van Honthorst - Adoration of the Shepherds (1622).jpg` | 1 (topp), 5, forside-kort 1 | Krybbe med lys som stråler ut, tre gjeterskikkelser i silhuett |
| `juleevangeliet-gentile.jpg` | Gentile da Fabriano: «Kongenes tilbedelse» (1423) | ✔ `Gentile da fabriano, adorazione dei magi.jpg` | 1, 5 | Tre vismenn i silhuett på rekke under en stjerne |
| `kunst-ravenna.jpg` | Mosaikk av de tre vismenn, Sant'Apollinare Nuovo, Ravenna (500-tallet) | ✔ `Three Magi mosaic - Sant'Apollinare Nuovo - Ravenna 2016.jpg` (foto – sjekk fotolisens) | 5 | Ingen – utelat bildet |
| `kunst-giotto.jpg` | Giotto: «Jesu fødsel», Scrovegni-kapellet (ca. 1305) | ✔ `Giotto - Scrovegni - -17- - Nativity, Birth of Jesus.jpg` | 5, forside-kort 5 | Ingen – utelat bildet |
| `kunst-geertgen.jpg` | Geertgen tot Sint Jans: «Fødselen ved natt» (ca. 1490) | ✔ `Geertgen tot Sint Jans, The Nativity at Night, c 1490.jpg` | 5 | Ingen – utelat bildet |
| `kunst-bruegel.jpg` | Pieter Bruegel d.e.: «Folketellingen i Betlehem» (1566) | ✔ `Pieter Bruegel the Elder - The Census at Bethlehem - WGA03379.jpg` | 5 | Ingen – utelat bildet |
| `kunst-ikon.jpg` *(valgfritt)* | Russisk ikon av Jesu fødsel, 1400-tallet | ✔ `Nativity (15th c., GTG).jpg` – kontroller at motivet er Jesu fødsel; alternativ `RozdestvoHristovo Rublev (detail).jpg` | 5 | Ingen – utelat bildet |
| `kunst-gladejul.jpg` | Viggo Johansen: «Glade jul» (1891) | ✔ `Viggo Johansen - Glade jul - 1891.jpg` | 5 | Juletre med lys og ring av skikkelser som holder hender |
| `kunst-stillenacht.jpg` | Håndskrevet note til «Stille Nacht» (Gruber) | ✔ `Autograph Gruber VII Stille Nacht.jpg` (alt. `Stille Nacht Autograph Mohr a.jpg`) | 5 | Notelinjer med stjerne |
| `tradisjoner-tidemand.jpg` | Adolph Tidemand: «Norsk juleskik» (1846) | ✔ `Adolph Tidemand Norsk juleskik.jpg` (alt. `Adolph Tidemand - Norwegian Christmas Tradition - Norsk juleskik - TKM-1-1867 - Trondheim kunstmuseum.jpg`) | 3 (topp), 5, forside-kort 3 | Laftet stue med julenek og lys i vinduet |
| `tradisjoner-nisse.jpg` | Nisse i eldre nordisk julekort/tegning | ✔ `Julemotiv tegnet av Jenny Nyström (24207693358).jpg` (Nyström d. 1946). Alternativ: søk «Kittelsen nisse» – *ikke bekreftet* | 3 | Fjøsnisse med grøtfat |
| `tradisjoner-nikolas.jpg` | Ikon av den hellige Nikolas | ✔ `St Nicholas Icon Sinai 13th century.jpg` | 3 | Biskop med bispelue og stav |
| `tradisjoner-nast.jpg` | Thomas Nast: «Merry Old Santa Claus» (1881) | ✔ `Merry Old Santa Claus by Thomas Nast.jpg` | 3 | Ingen – utelat bildet |
| `tradisjoner-julenek.jpg` *(valgfritt)* | Julenek, gjerne eldre foto | ✔ `Kone med julenek OB.Y1853.jpg` (Oslo Museum – sjekk lisens) eller `Julenek.jpg` | 3 | Julenek på stang med to fugler |
| `etikk-scrooge.jpg` *(valgfritt)* | John Leech: illustrasjon til *A Christmas Carol* (1843) | søk «John Leech Christmas Carol 1843 Marley's Ghost» | 6 | Ingen – utelat bildet |

**B. Fotografier (Commons, fri lisens – krediter fotograf + lisens)**

| Lokalt filnavn | Motiv | Foreslått Commons-fil | Brukes på | Fallback-SVG |
|---|---|---|---|---|
| `kirkearet-adventskrans.jpg` | Adventskrans/-stake med fire lys | ✔ `Advent wreath.jpg` | 2, forside-kort 2 | Fire lilla lys, to tent |
| `kirkearet-lucia.jpg` *(valgfritt)* | Lucia-tog (ingen gjenkjennelige barn i nærbilde) | ✔ `Lucia procession.jpg` – vurder motivet | 2 | Ingen – utelat bildet |
| `mangfold-hanukka.jpg` | Tent hanukkia | ✔ `A Hanukkah menorah (Chanukiah).jpg` | 4, forside-kort 4 | Hanukkia med ni lys |
| `mangfold-divali.jpg` | Oljelamper (diya) | ✔ `Diwali Diyas 1.jpg` | 4 | Tre leirlamper med flamme, rangoli-mønster |
| `mangfold-id.jpg` | Id-feiring/id-bønn (vidvinkel, ikke nærbilde) | ✔ `Eid Prayer at Lakemba Mosque.jpg` – vurder motivet | 4 | Halvmåne, lykt og moské-silhuett |
| `mangfold-solverv.jpg` | Lav vintersol / soloppgang ved vintersolverv | ✔ `Stonehenge Winter Solstice 2011.jpg`; helst et norsk vinterlandskap med lav sol hvis D finner et godt | 4 | Lav sol over fjellhorisont med solbane |

**C. Egenlagde SVG-er (D lager alle, ingen nedlasting)**

| Filnavn | Innhold |
|---|---|
| `favicon.svg` | Firetagget stjerne i `--lys` på `--natt`, 64×64 |
| `hero-stjerne.svg` | Forsidens hero: nattehimmel, stor stjerne, lav horisont med en liten by/landsby i silhuett. Dekorativ, ingen tekst. `viewBox="0 0 800 600"` |
| `kirkearet-hjul.svg` | Kirkeårshjul: sirkel delt i advent (fiolett), jul (hvit/gull), åpenbaringstid, faste (fiolett), påske (hvit), pinse (rød), treenighetstid (grønn). Norsk tekst som ekte `<text>`. Jul-sektoren framhevet. `<title>` + `<desc>` |
| `mangfold-aarshjul.svg` | Årshjul med 12 måneder; markører for jul (25. des), hanukka (nov/des), divali (okt/nov), vesak (mai), vintersolverv (21./22. des), og en stiplet pil rundt hele hjulet merket «id flytter seg». Norsk tekst. `<title>` + `<desc>` |
| `etikk-illustrasjon.svg` | To hender som rekker en gave/et lys mellom seg. Dekorativ |

SVG-krav: håndskrevet, ren kode, ingen innebygde rasterbilder eller eksterne fonter (`font-family="system-ui, sans-serif"`), tekst minst 14 px ved 800 px bredde, god kontrast.

**Forsidekortene** bruker: kort 1 `juleevangeliet-honthorst.jpg`, kort 2 `kirkearet-adventskrans.jpg`, kort 3 `tradisjoner-tidemand.jpg`, kort 4 `mangfold-hanukka.jpg`, kort 5 `kunst-giotto.jpg`, kort 6 `etikk-illustrasjon.svg`.

### 6.3 Mal for `img/CREDITS.md`

```markdown
# Bildekreditering

Alle bilder er hentet fra Wikimedia Commons eller laget for dette opplegget.
Sist kontrollert: ÅÅÅÅ-MM-DD.

## Kunstverk og historiske bilder

| Fil | Verk / motiv | Kunstner (levetid) | År | Samling | Lisens | Kilde |
|---|---|---|---|---|---|---|
| juleevangeliet-honthorst.jpg | Hyrdenes tilbedelse | Gerard van Honthorst (1592–1656) | 1622 | Wallraf-Richartz-Museum, Köln | Offentlig eiendom | https://commons.wikimedia.org/wiki/File:… |

## Fotografier

| Fil | Motiv | Fotograf | Lisens | Endringer | Kilde |
|---|---|---|---|---|---|
| mangfold-hanukka.jpg | Tent hanukkia | Navn Navnesen | CC BY-SA 4.0 | Nedskalert | https://commons.wikimedia.org/wiki/File:… |

## Egne illustrasjoner

| Fil | Beskrivelse | Lisens |
|---|---|---|
| hero-stjerne.svg | Stjerne over landsby | Laget for opplegget, CC0 |

## Avvik fra planen

| Planlagt fil | Levert fil | Årsak | Ny bildetekst/kreditering til siden |
|---|---|---|---|
| mangfold-id.jpg | mangfold-id.svg | Lisens uklar | «Illustrasjon: halvmåne og lykt.» (egen illustrasjon) |

## Forslag til bildetekst per fil

For hver fil: ferdig formulert `figcaption`-tekst og `.kreditt`-tekst på bokmål,
slik at integrasjonssteget kan lime rett inn.
```

---

## 7. Arbeidsdeling

Fire parallelle pakker + ett kort integrasjonssteg til slutt. **Ingen fil har mer enn én eier.**

### 7.1 Pakke A – Rammeverk, forside og lærerstoff
**Eier:** `css/style.css`, `js/main.js`, `index.html`, `fordypning.html`, `for-laereren.html`, `README.md`, `.nojekyll`
- Implementer hele designsystemet i kapittel 5 – *alle* klassene som er nevnt i 5.3–5.4, også de A selv ikke bruker (galleri, tidslinje, dilemma, ordliste, sitat, tabell, fasit …).
- Bygg forsiden (3.0), fordypningssiden (3.7) og lærersiden (3.8 + kapittel 4).
- `README.md`: kort beskrivelse + trinnvis publisering på GitHub Pages (opprett repo, last opp, Settings → Pages → Deploy from branch → `main` / root) og hvordan læreren endrer tekst.
- `.nojekyll`: tom fil.
- A er eneste som får endre CSS/JS. Oppdager B/C en mangel, noterer de det i sluttrapporten sin i stedet for å lage egen CSS.

### 7.2 Pakke B – Fortelling, kirkeår og kunst
**Eier:** `juleevangeliet.html`, `kirkearet.html`, `kunst-og-musikk.html`
- Følg 3.1, 3.2, 3.5, sideskallet i 5.3 og komponentene i 5.4.
- Bruk bildefilnavnene i 6.2. Skriv foreløpig bildetekst/kreditering ut fra 6.2.

### 7.3 Pakke C – Tradisjoner, mangfold og etikk
**Eier:** `tradisjoner.html`, `mangfold.html`, `etikk.html`
- Følg 3.3, 3.4, 3.6, sideskallet i 5.3 og komponentene i 5.4.
- Verifiser punktene merket [VERIFISER] (SSB-tall, Udir om skolegudstjeneste, hjelpetelefoner).
- Ekstra oppmerksomhet på nøytral og ikke-generaliserende omtale av religioner og livssyn.

### 7.4 Pakke D – Bilder
**Eier:** alt i `img/` (bilder, SVG-er, `img/CREDITS.md`)
- Følg kapittel 6. Lever alle filer i 6.2 A–C (valgfrie kan utelates og føres som avvik).
- Fyll ut `img/CREDITS.md` etter malen, inkludert «Avvik» og «Forslag til bildetekst per fil».
- D rører ingen HTML-filer.

### 7.5 Integrasjon og kvalitetssikring (etter at A–D er ferdige, én agent)
Får lov til å redigere alle filer, men bare for å rette:
1. Alle `img src` peker på filer som finnes (bytt til `.svg` der CREDITS.md har avvik; fjern figurer for utelatte bilder).
2. Bildetekst og kreditering på sidene stemmer med `img/CREDITS.md`.
3. Header, meny og footer er identiske på alle ni sider; riktig `aria-current`; forrige/neste-lenker stemmer.
4. Ingen `style=""`, ingen `<style>`, ingen absolutte stier, ingen eksterne skript/fonter.
5. Alle klasser brukt i HTML finnes i `css/style.css` (grep), og omvendt at ingen komponent mangler stil.
6. Oppgavenummer og `id`-er stemmer med planen; oppgaveoversikten på lærersiden stemmer med sidene.
7. Alle bilder har meningsfull `alt` (eller `alt=""` for dekor). Én `<h1>` per side, overskriftsnivåer uten hopp.
8. Åpne sidene lokalt i nettleser på 375 px og 1280 px bredde; sjekk meny, tabeller og galleri.
9. Språkvask: bokmål, konsekvent terminologi (se under), ingen forkynnende formuleringer, ingen generaliseringer om trosgrupper.
10. Alle [VERIFISER]-punkter er enten verifisert med kilde eller omformulert uten tall.

### 7.6 Felles terminologi (bruk disse formene)
- *juleevangeliet*, *Lukasevangeliet*, *Matteusevangeliet* · bibelhenvisning: «Luk 2,1–20»
- *f.Kr.* og *e.Kr.*
- *vismennene* (ikke «de hellige tre konger» annet enn når tradisjonen omtales)
- *helligtrekongersdag* · *første juledag* · *julaften*
- *hanukka*, *hanukkia* · *divali* · *id al-fitr*, *id al-adha* · *vesak* · *Koranen*, *sure*
- *Den norske kirke* · *livssynshumanisme*, *Human-Etisk Forbund*
- *førkristen* (ikke «hedensk») · *norrøn*
- «kristne tror», «ifølge tradisjonen», «mange muslimer», «noen humanister» – aldri bestemt form om alle.

### 7.7 Sluttrapport fra hver pakke
Hver agent avslutter med: filer levert · avvik fra planen · klasser/komponenter som manglet · fakta som ikke lot seg verifisere.
