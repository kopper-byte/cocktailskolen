import { meldSide } from '../side';
import { useEffect, useMemo, useState } from 'preact/hooks';
import { gemFremskridt, hentFremskridt, type Fremskridt } from '../data/db';
import { findOpskrift } from '../indhold/opskrifter';
import { findLektion, lektioner, moduler } from '../indhold/skole';
import type { Lektion as LektionType, Modul } from '../indhold/typer';
import { Quiz } from '../komponenter/Quiz';
import { iDag } from '../komponenter/smaating';
import { Tekst } from '../komponenter/Tekst';
import { Scene } from '../komponenter/Scene';
import { Ikon } from '../komponenter/tegninger';
import { vaelgRepetition } from '../logik/quiz';
import type { Rute } from '../rute';
import { IkkeFundet } from './Opskrift';

type Alle = Record<string, Fremskridt>;
type Gem = (id: string, f: Fremskridt) => void;

export function Skole({ rute }: { rute: Rute }) {
  const [alle, saetAlle] = useState<Alle | null>(null);
  const [fejl, saetFejl] = useState(false);
  useEffect(() => {
    hentFremskridt().then(saetAlle, () => {
      saetFejl(true);
      saetAlle({});
    });
  }, []);
  useEffect(() => {
    if (alle) meldSide();
  }, [!alle]);
  if (!alle) return <main />;

  const gem: Gem = (id, f) => {
    saetAlle((a) => ({ ...a, [id]: f }));
    gemFremskridt(id, f).then(() => saetFejl(false), () => saetFejl(true));
  };
  const [, a, b] = rute.dele;
  const lektion = a && findLektion(a);
  const modul = a === 'proeve' ? moduler.find((m) => String(m.nr) === b) : undefined;
  return (
    <main>
      {fejl && <p class="kort" role="alert">Dit fremskridt kunne ikke gemmes eller hentes. Du kan godt læse videre, men det bliver måske ikke husket.</p>}
      {lektion ? (
        <Lektion key={lektion.id} l={lektion} f={alle[lektion.id]} gem={gem} />
      ) : modul ? (
        <Proeve key={modul.nr} m={modul} alle={alle} gem={gem} />
      ) : a ? (
        <IkkeFundet />
      ) : (
        <Oversigt alle={alle} />
      )}
    </main>
  );
}

function Oversigt({ alle }: { alle: Alle }) {
  const naeste = lektioner.find((l) => !alle[l.id]);
  const taget = lektioner.filter((l) => alle[l.id]).length;
  return (
    <>
      <Scene navn="skole" />
      <h1>Skole</h1>
      <p class="intro">
        {taget === lektioner.length
          ? 'Du har taget alle lektionerne. Resten lærer du ved baren.'
          : taget === 0
          ? 'Begynd fra toppen. Læs kort, brug hænderne, og smag. Du behøver ikke skynde dig.'
          : `Du har taget ${taget} af ${lektioner.length} lektioner.`}
      </p>
      {naeste && (
        <a class="knap stor" href={`#/skole/${naeste.id}`}>
          {taget === 0 ? 'Begynd med lektion 1.1' : `Fortsæt med ${naeste.id}`}
        </a>
      )}
      {moduler.map((m) => {
        const p = alle[`modul-${m.nr}`];
        return (
          <section key={m.nr}>
            <h2>
              {m.nr}. {m.titel}
            </h2>
            <p class="daempet">{m.kort}</p>
            <ul class="lektionsliste">
              {m.lektioner.map((l) => (
                <Punkt key={l.id} href={`#/skole/${l.id}`} titel={`${l.id} ${l.titel}`} under={alle[l.id] ? `Quiz: ${alle[l.id]!.rigtige} af 3` : `Cirka ${l.minutter} minutter`} taget={!!alle[l.id]} />
              ))}
              <Punkt
                href={`#/skole/proeve/${m.nr}`}
                titel="Praktisk prøve"
                under={p ? `Tjekliste: ${p.tjek?.length ?? 0} af ${m.proeve.tjek.length}` : m.proeve.opskrift ? findOpskrift(m.proeve.opskrift)!.navn : 'Din egen drink'}
                taget={!!p && ((p.tjek?.length ?? 0) > 0 || p.rigtige + p.forkerte.length > 0)}
              />
            </ul>
          </section>
        );
      })}
    </>
  );
}

const Punkt = ({ href, titel, under, taget }: { href: string; titel: string; under: string; taget: boolean }) => (
  <li>
    <a href={href}>
      <span class={taget ? 'cirkel taget' : 'cirkel'}>
        {taget && <Ikon navn="flueben" str={20} />}
        {taget && <span class="kun-laeser">Gennemført: </span>}
      </span>
      <span>
        <strong>{titel}</strong>
        <span class="lille daempet">{under}</span>
      </span>
    </a>
  </li>
);

const Hjem = () => (
  <a class="tilbage" href="#/skole">
    <Ikon navn="tilbage" /> Skole
  </a>
);

function Lektion({ l, f, gem }: { l: LektionType; f?: Fremskridt; gem: Gem }) {
  const m = moduler.find((x) => x.lektioner.includes(l))!;
  const naeste = m.lektioner[m.lektioner.indexOf(l) + 1];
  return (
    <>
      <Hjem />
      <p class="lille daempet">
        Modul {m.nr}: {m.titel} · cirka {l.minutter} minutter
      </p>
      <h1>{l.titel}</h1>
      <p class="pointe">
        <Tekst>{l.pointen}</Tekst>
      </p>
      <section>
        <h2>Hvorfor det virker</h2>
        {l.hvorfor.map((t) => (
          <p key={t}>
            <Tekst>{t}</Tekst>
          </p>
        ))}
      </section>
      <section>
        <h2>Prøv selv</h2>
        <p class="kort">Du skal bruge: {l.proev.brug}</p>
        <ol>
          {l.proev.trin.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        {l.proev.note && <p class="daempet">{l.proev.note}</p>}
        {(l.drinks ?? m.drinks.filter((d) => findOpskrift(d)!.lektion === l.id))
          .map((d) => (
            <a key={d} class="knap sekundaer" href={`#/opskrifter/${d}?v=skole&n=1`}>
              Se opskriften: {findOpskrift(d)!.navn}
            </a>
          ))}
        {l.handling && (
          <a class="knap sekundaer" href={l.handling.link}>
            {l.handling.tekst}
          </a>
        )}
      </section>
      <section>
        <h2>Smag efter</h2>
        <ul class="punkter">
          {l.smag.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Typisk fejl</h2>
        <p>
          <strong>{l.fejl.fejl}</strong>
        </p>
        <p>{l.fejl.ret}</p>
      </section>
      <section>
        <h2>Quiz</h2>
        <Quiz spoergsmaal={l.quiz} faerdig={(forkerte) => gem(l.id, { rigtige: l.quiz.length - forkerte.length, forkerte, dato: iDag() })} />
      </section>
      {f && (
        <a class="knap stor" href={naeste ? `#/skole/${naeste.id}` : `#/skole/proeve/${m.nr}`}>
          {naeste ? `Videre til ${naeste.id}` : 'Videre til den praktiske prøve'}
        </a>
      )}
    </>
  );
}

function Proeve({ m, alle, gem }: { m: Modul; alle: Alle; gem: Gem }) {
  const id = `modul-${m.nr}`;
  const gemt = alle[id];
  const [tjek, saetTjek] = useState<number[]>(gemt?.tjek ?? []);
  const [quiz, saetQuiz] = useState<{ rigtige: number; forkerte: number[] } | null>(null);
  // Spørgsmålene vælges én gang, når prøven åbnes, så de ikke skifter undervejs.
  const repetition = useMemo(() => vaelgRepetition(moduler, m.nr, alle), []);
  const naeste = moduler.find((x) => x.nr === m.nr + 1);
  const gemProeve = (t: number[], q: { rigtige: number; forkerte: number[] }, drillede = gemt?.drillede) => gem(id, { ...q, tjek: t, dato: iDag(), ...(drillede && { drillede }) });

  const kryds = (i: number) => {
    const ny = tjek.includes(i) ? tjek.filter((x) => x !== i) : [...tjek, i];
    saetTjek(ny);
    gemProeve(ny, quiz ?? { rigtige: gemt?.rigtige ?? 0, forkerte: gemt?.forkerte ?? [] });
  };

  return (
    <>
      <Hjem />
      <p class="lille daempet">
        Modul {m.nr}: {m.titel}
      </p>
      <h1>Praktisk prøve</h1>
      <p class="pointe">{m.proeve.opgave}</p>
      <a class="knap sekundaer" href={m.proeve.opskrift ? `#/opskrifter/${m.proeve.opskrift}?v=skole&n=1` : '#/egen/ny'}>
        {m.proeve.opskrift ? 'Åbn opskriften' : 'Opret din drink'}
      </a>
      <section>
        <h2>Vurder dig selv</h2>
        <p class="daempet">Vær ærlig. Der er ingen andre, der kigger.</p>
        <div class="tjekliste">
          {m.proeve.tjek.map((t, i) => (
            <label key={t}>
              <input type="checkbox" checked={tjek.includes(i)} onChange={() => kryds(i)} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </section>
      <section>
        <h2>{m.nr === 1 ? 'Husk det, du lærte' : 'Fra de tidligere moduler'}</h2>
        <Quiz
          spoergsmaal={repetition.map((r) => r.spoergsmaal)}
          faerdig={(forkerte) => {
            const q = { rigtige: repetition.length - forkerte.length, forkerte };
            saetQuiz(q);
            gemProeve(tjek, q, forkerte.map((i) => `${repetition[i]!.lektion}#${repetition[i]!.nr}`));
          }}
        />
      </section>
      {quiz && (
        <a class="knap stor" href={naeste ? `#/skole/${naeste.lektioner[0]!.id}` : '#/skole'}>
          {naeste ? `Videre til modul ${naeste.nr}` : 'Tilbage til skolen'}
        </a>
      )}
    </>
  );
}
