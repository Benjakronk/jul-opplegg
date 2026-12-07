# Jul – fortelling, tradisjon og mangfold

Undervisningsopplegg i KRLE for 10. trinn (én uke). Statisk nettside: HTML, én CSS-fil og litt JavaScript. Ingen byggesteg, ingen eksterne avhengigheter og ingen sporing.

## Innhold

| Fil | Innhold |
|---|---|
| `index.html` | Forside med læringsmål og oversikt |
| `juleevangeliet.html` … `etikk.html` | Seks temasider med fagtekst og oppgaver |
| `fordypning.html` | Valgfri fordypningsoppgave med vurderingskriterier |
| `for-laereren.html` | Lærerveiledning: ukeplan, oppgaveoversikt, løsningsforslag (ikke i menyen, lenket fra bunnteksten) |
| `css/style.css` | Alt utseende |
| `js/main.js` | Mobilmeny og utskriftsknapp (siden virker også uten) |
| `img/` | Bilder og `CREDITS.md` med kreditering |
| `.nojekyll` | Tom fil som ber GitHub Pages servere filene som de er |

## Publisere på GitHub Pages

1. Logg inn på [github.com](https://github.com) og velg **New repository**. Gi det et navn, for eksempel `jul-krle`, og velg **Public** (GitHub Pages er gratis for offentlige repoer).
2. Last opp filene: Velg **Add file → Upload files**, og dra inn *innholdet* i mappa `jul-opplegg` (ikke selve mappa), inkludert `css/`, `js/`, `img/` og `.nojekyll`. Trykk **Commit changes**.
   - Skjulte filer som `.nojekyll` kan være vanskelige å dra inn. Lag den i så fall med **Add file → Create new file**, kall den `.nojekyll`, og lagre den tom.
3. Gå til **Settings → Pages**. Under *Build and deployment* velger du **Source: Deploy from a branch**, så **Branch: `main`** og mappe **`/ (root)`**. Trykk **Save**.
4. Etter et par minutter vises adressen øverst på samme side, typisk `https://<brukernavn>.github.io/jul-krle/`. Del denne lenken med elevene.

Alle lenker i sidene er relative, så nettstedet virker både i en undermappe på GitHub Pages og når du åpner `index.html` direkte fra egen maskin.

## Endre tekst

- Åpne en HTML-fil på github.com, trykk blyant-ikonet (**Edit**), gjør endringen og trykk **Commit changes**. Siden oppdateres automatisk etter et minutt eller to.
- Lokalt kan du redigere filene i en hvilken som helst teksteditor (for eksempel VS Code) og laste dem opp på nytt.
- Teksten står mellom tagger som `<p>…</p>`. Endre bare teksten, ikke klassenavnene (`class="…"`), så beholder siden utseendet.
- Oppgavenumrene (f.eks. «Oppgave 3.2») brukes i ukeplanen og lærerveiledningen. Endrer du nummer, må du endre det begge steder.
- Header og bunntekst er like på alle sider. Endrer du menyen, må den endres i alle ni HTML-filene.

## Personvern og opphavsrett

- Ingen informasjonskapsler, ingen analyseverktøy, ingen eksterne fonter eller skript.
- Bilder er offentlig eiendom eller har fri lisens; se `img/CREDITS.md`.
- Bibelsitater er korte utdrag med kildehenvisning. Fulltekst: [bibel.no/nettbibelen](https://bibel.no/nettbibelen).
- `for-laereren.html` har `noindex`, men er ikke passordbeskyttet. Alt i et offentlig repo kan leses av alle.
