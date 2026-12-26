import { useTilstand } from '../data/tilstand';
import { opskrifter, standard, standardVersion } from '../indhold/opskrifter';
import type { Opskrift } from '../indhold/typer';
import { DrinkTegning } from '../komponenter/DrinkTegning';
import { laengsteOrd } from '../komponenter/Plakatnavn';
import { Tilbage } from '../komponenter/smaating';
import { Valgknap, valgteIds } from './Plan';

const tekst = {
  Shot: { titel: 'Shots', intro: 'Små glas, store meninger. Målene gælder ét shot, og du kan skrue op til tolv.' },
  Kande: { titel: 'Kander', intro: 'Til flere på én gang. Isen skal i glassene, ikke i kanden. Så bliver det sidste glas lige så godt som det første.' },
};

/** Shots eller kander på deres egen side. */
export function Slags({ familie }: { familie: 'Shot' | 'Kande' }) {
  const t = useTilstand();
  const antalValgt = valgteIds(t.indstillinger.plan, t.opskrifter).length;
  const alle = opskrifter.filter((o) => o.familie === familie).sort((a, b) => a.navn.localeCompare(b.navn, 'da'));
  const fri = (o: Opskrift) => standardVersion(o) === 'alkoholfri';
  const Liste = ({ os }: { os: Opskrift[] }) => (
    <ul class="liste snor">
      {os.map((o) => {
        const v = standard(o);
        return (
          <li key={o.id} class="medvalg">
            <a href={`#/opskrifter/${o.id}`} class="raekke">
              <DrinkTegning id={o.id} version={v} navn={o.navn} />
              <span>
                <strong style={`--tegn:${laengsteOrd(o.navn)}`}>{o.navn}</strong>
                <span class="daempet lille">{o.kort}</span>
                {v.portioner && <span class="lille maerkelinje">Cirka {v.portioner} glas</span>}
              </span>
            </a>
            <Valgknap id={o.id} navn={o.navn} />
          </li>
        );
      })}
    </ul>
  );
  return (
    <main class={antalValgt ? 'skabside medbjaelke' : 'skabside'}>
      <Tilbage til="#/opskrifter" navn="Opskrifter" />
      <h1>{tekst[familie].titel}</h1>
      <p class="intro">{tekst[familie].intro}</p>
      <Liste os={alle.filter((o) => !fri(o))} />
      <h2 class="mellemrum">Uden alkohol</h2>
      <p class="lille daempet">De andre har også en alkoholfri udgave. Åbn opskriften, og vælg den øverst.</p>
      <Liste os={alle.filter(fri)} />
      {antalValgt > 0 && (
        <a class="valgbjaelke" href="#/barskab/plan?fra=opskrifter">
          {antalValgt} {antalValgt === 1 ? 'drink' : 'drinks'} valgt. Se, hvad du mangler
        </a>
      )}
    </main>
  );
}
