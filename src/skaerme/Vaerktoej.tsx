import { Scene } from '../komponenter/Scene';

const vaerktoejer = [
  ['#/vaerktoej/ret', 'Ret min drink', 'For sur, for sød eller bare kedelig.'],
  ['#/vaerktoej/beregner', 'Balanceberegner', 'Volumen, styrke og genstande.'],
  ['#/egen/ny', 'Opret egen', 'Skriv din egen opskrift ind.'],
  ['#/claude/spoerg', 'Spørg Claude', 'Få en opskrift, og hent den ind i appen.'],
  ['#/claude/hent', 'Hent fra Claude', 'Sæt et svar ind. Virker også uden net.'],
  ['#/vaerktoej/ordbog', 'Ordbog', 'De ord, bartendere bruger uden at forklare dem.'],
  ['#/vaerktoej/kopi', 'Sikkerhedskopi', 'Gem dine ting i en fil, fx før du skifter telefon.'],
] as const;

export function Vaerktoej() {
  return (
    <main class="medscene">
      <Scene navn="vaerktoej" />
      <h1>Værktøj</h1>
      <ul class="drinks">
        {vaerktoejer.map(([til, navn, tekst]) => (
          <li key={til}>
            <a href={til}>
              <strong>{navn}</strong>
              <span class="lille daempet">{tekst}</span>
            </a>
          </li>
        ))}
      </ul>
      <p class="lille daempet mellemrum">Version {__APP_VERSION__}. Ingen login og ingen sporing. Appen sender ikke noget selv. Claude får kun det, du selv sender.</p>
    </main>
  );
}
