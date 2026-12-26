# Cocktailskolen

Dansk webapp (PWA), der lærer dig at lave cocktails. Virker offline. Ingen login, ingen server, ingen sporing.

Version 2.6.0. 8 moduler med 24 lektioner, 96 opskrifter (13 kernedrinks, 59 ekstra drinks, 16 shots og 8 kander), en smagsvælger, en farvetegning af hver, barskab, Spørg Claude, egne opskrifter, ret min drink, beregner, indkøbsliste ud fra valgte drinks og logbog.

## Læg appen på Cloudflare

Brug `cocktailskolen-app-<version>.zip`. Den indeholder den færdige app, og zip-filen skal ikke pakkes ud.

Første gang:

1. Gå til **Workers & Pages** i Cloudflares kontrolpanel.
2. Vælg **Create application** > **Get started** > **Drag and drop your files**.
3. Skriv projektnavnet. Det bliver til adressen `<navn>.pages.dev`. Vælg det med omhu, se nedenfor.
4. Læg zip-filen i feltet, og vælg **Deploy site**.

Ny version:

1. Åbn **det samme projekt**, og vælg **Create a new deployment**.
2. Vælg **Production**, og læg den nye zip-fil i.
3. Åbn appen på telefonen, og tryk **Opdatér**, når beskeden vises.

Installér på telefonen: Åbn adressen i Chrome på Android, og føj siden til startskærmen fra Chromes menu.

På iPhone (iOS 16 eller nyere): Åbn adressen i Safari, tryk på Del, og vælg **Føj til hjemmeskærm**. Åbn den altid fra ikonet, for appen på hjemmeskærmen har sine egne data.

**Skift ikke adresse.** Det, du gemmer i appen, hører til adressen. Et nyt projektnavn giver en tom app.

Fra 2.1 er der ingen knapper til sikkerhedskopi. Rydder du Chromes data for siden, eller skifter du telefon, er barskab, logbog og egne opskrifter væk. Koden ligger stadig i `src/data/kopi.ts`, hvis knapperne skal tilbage.

Trinene er fra Cloudflares dokumentation "Direct Upload", læst 23. december 2026:
https://developers.cloudflare.com/pages/get-started/direct-upload/

Byg selv zip-filen: kør `npm run build`, og pak **indholdet** af `dist/`, så `index.html` ligger øverst i filen.

Cloudflare anbefaler Workers til nye sider. Pages er valgt her, fordi en zip-fil kan lægges op direkte i browseren.
Et projekt med direkte upload kan ikke senere kobles til Git. Det kræver et nyt projekt og dermed en ny adresse.

## Udvikling

    npm install
    npm run dev      # lokal udvikling
    npm test         # automatiske tests
    npm run build    # færdig app i dist/

`node scripts/tjek.cjs <mappe>` prøver den byggede app i en browser og gemmer skærmbilleder i mappen. Kræver Playwright.
`node scripts/tjek-data.cjs <mappe>` prøver barskab, import fra Claude, og logbog. Den gemmer også `kopi.json` i mappen.
`node scripts/tjek-tilgang.cjs <mappe> <kopi.json> <axe.min.js>` prøver tilgængelighed, stor skrift og små skærme. Hent axe med `npm pack axe-core`.

## Ny version

1. Hæv `version` i `package.json`.
2. Kør `npm test`, `npm run build` og de tre tjek-scripts.
3. Læg zip-filen på Cloudflare som ovenfor.

## Prøv på en rigtig telefon

Det kan de automatiske prøver ikke afgøre:

- Installation og åbning i flytilstand
- "Kopiér og åbn Claude" og "Hent fra Claude" med telefonens udklipsholder
- Deling af tekst til appen (`share_target`)
- Foto fra kameraet i logbogen, tændt skærm i lav-tilstand og læsbarhed i dæmpet lys

`claude.ai/new?q=` er kun dokumenteret for Claude Desktop. Derfor kopieres beskeden altid til udklipsholderen først.

## Hvad er kontrolleret

- De 12 IBA-opskrifter: målene er sammenlignet med iba-world.com den 23. december 2026.
- Skolens versioner, rettelser, tider og fortynding er forslag og tommelfingerregler, ikke officielle tal.
- De 20 ekstra drinks tæller ikke med i barskabets 13. De ti nye med IBA-mærke er kontrolleret mod iba-world.com den 24. december 2026. Resten er skolens forslag og ikke bekræftet (`verificeret: false`).
- Piña Colada har IBA's mål, men rystes i stedet for at blendes. Derfor står den ikke som bekræftet.
- Scenerne med gæster og gravhund ligger i `src/komponenter/Scene.tsx`. Stilen er inspireret af nordiske plakater fra 1950'erne, men motiverne er appens egne.
- Skrifttyperne Marcellus og Alegreya Sans ligger i `src/skrifter` og følger med appen under SIL Open Font License (`public/skrifter-licens.txt`).
- Tegningerne laves i `src/komponenter/DrinkTegning.tsx`. En ny drink skal have en linje i `udseende`.
- Lektionerne har ikke kildehenvisninger. Tjek råd om æg og allergi hos Fødevarestyrelsen.

## Data

Alt ligger i IndexedDB på telefonen. Nye butikker tilføjes i `src/data/db.ts` ved at hæve `DB_VERSION`. Slet aldrig en butik.
Tekst fra Claude og sikkerhedskopier er utroværdige data. De kontrolleres i `src/logik/claude.ts` og `src/data/kopi.ts` og vises kun som tekst.

Delt tekst (`share_target` i manifestet) skal prøves på en rigtig telefon. Virker den ikke, så fjern den fra manifestet og `sw/sw.js`.

## Ret indholdet

| Fil | Indhold |
|---|---|
| `src/indhold/opskrifter.ts` | Opskrifter, trin og forklaringer |
| `src/indhold/moduler/` | Lektioner, quiz og praktiske prøver |
| `src/indhold/ordbog.ts` | Ordbogen. Link fra pointe og forklaring med `[[ord]]` eller `[[vist tekst\|ord]]` |
| `src/indhold/skab.ts` | Det anbefalede barskab med brug, erstatning og opbevaring |
| `src/indhold/mette.ts` | Forslagene bag "Mettes knap" |
| `src/indhold/ret.ts` | Rettelser i "Ret min drink" |
| `src/indhold/varer.ts` | Varer, typiske alkoholprocenter og allergener |

`tests/opskrifter.test.ts` indeholder målene fra kravene som facit. Ændrer du et mål med vilje, skal det rettes begge steder.

## Pakker

| Pakke | Hvorfor |
|---|---|
| preact | Lille UI-bibliotek uden underafhængigheder |
| idb | Enklere og sikrere brug af IndexedDB. Ingen underafhængigheder |
| vite, typescript | Bygning og typer |
| vitest, fake-indexeddb | Tests |

Offline-delen er skrevet selv (`sw/sw.js` og `vite.config.ts`).
