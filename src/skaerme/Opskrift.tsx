import { kildenavn, tider } from '../indhold/tid';
import { useTilstand } from '../data/tilstand';
import { findOpskrift, standardVersion } from '../indhold/opskrifter';
import type { Opskrift as OpskriftType, Version, VersionId } from '../indhold/typer';
import { findLektion } from '../indhold/skole';
import { varer } from '../indhold/varer';
import { MaalListe } from '../komponenter/MaalListe';
import { DrinkScene } from '../komponenter/Scene';
import { Plakatnavn } from '../komponenter/Plakatnavn';
import { Ikon, MetodeTegning, glasNavn, metodeNavn } from '../komponenter/tegninger';
import { beregnVersion } from '../logik/beregner';
import { MAX_DRINKS, holdRaad, maxAntal, taelleord, tal } from '../logik/skalering';
import { erstat, type Rute } from '../rute';

const versionNavn: Record<VersionId, string> = { iba: 'IBA', skole: 'Skolens', alkoholfri: 'Alkoholfri' };
const svaerhedNavn = { 1: 'Let', 2: 'Øvet', 3: 'Kræver ro' } as const;
const smagNavn = { sur: 'Sur', soed: 'Sød', bitter: 'Bitter', staerk: 'Stærk', frisk: 'Frisk' } as const;

export function laesAntal(valg: URLSearchParams) {
  const n = Math.round(Number(valg.get('n')));
  return n >= 1 && n <= MAX_DRINKS ? n : 1;
}

/** Læser version og antal fra adressen og retter ugyldige værdier. */
export function laesValg(o: OpskriftType, valg: URLSearchParams) {
  const oensket = valg.get('v') as VersionId | null;
  const id = oensket && Object.hasOwn(o.versioner, oensket) ? oensket : standardVersion(o);
  return { id, version: o.versioner[id]!, antal: Math.min(laesAntal(valg), maxAntal(o.versioner[id]!)) };
}

export const IkkeFundet = () => (
  <main>
    <h1>Den findes ikke</h1>
    <p>Siden er væk, eller også har den aldrig været her.</p>
    <a class="knap" href="#/opskrifter">
      Til opskrifterne
    </a>
  </main>
);

function Maerke({ id, version, flok }: { id: VersionId; version: Version; flok: boolean }) {
  if (id === 'iba' && version.kilde)
    return (
      <a class="maerke bekraeftet" href={version.kilde} target="_blank" rel="noopener noreferrer">
        <Ikon navn="flueben" str={20} /> Bekræftet: IBA <Ikon navn="link" str={18} />
      </a>
    );
  if (flok && version.kilde) {
    const vaert = new URL(version.kilde).hostname.replace('www.', '');
    return (
      <p class="maerke forslag">
        Målene er fra {vaert}, omregnet til ml. Ikke en officiel opskrift.{' '}
        <a class="kildelink" href={version.kilde} target="_blank" rel="noopener noreferrer">
          Se opskriften hos {vaert}
        </a>
      </p>
    );
  }
  return (
    <p class="maerke forslag">
      {id === 'skole' ? 'Skolens opskrift. Bartenderens eget forslag, ikke en officiel opskrift.' : 'Skolens forslag uden alkohol. Ikke en officiel opskrift.'}
      {version.kilde && (
        <>
          {' '}
          <a class="kildelink" href={version.kilde} target="_blank" rel="noopener noreferrer">
            Sammenlign med {new URL(version.kilde).hostname.replace('www.', '')}
          </a>
        </>
      )}
    </p>
  );
}

/** Ingredienser med tæller og styrke. Deles af skolens og brugerens opskrifter. */
export function MaalOgAntal({ version, antal, alkoholfri, skift }: { version: Version; antal: number; alkoholfri?: boolean; skift: (n: number) => void }) {
  const r = beregnVersion(version);
  const raad = holdRaad(version, antal);
  const enhed = version.portioner ? 'glas' : version.glas === 'shot' ? 'shot' : 'drink';
  return (
    <section>
      <div class="linje">
        <h2>Ingredienser</h2>
        <div class="taeller" role="group" aria-label={`Antal ${taelleord(version, 2)}`}>
          <button aria-label={`Færre ${taelleord(version, 2)}`} disabled={antal === 1} onClick={() => skift(antal - 1)}>
            <Ikon navn="minus" />
          </button>
          <output>
            {antal} {taelleord(version, antal)}
          </output>
          <button aria-label={`Flere ${taelleord(version, 2)}`} disabled={antal === maxAntal(version)} onClick={() => skift(antal + 1)}>
            <Ikon navn="plus" />
          </button>
        </div>
      </div>
      <MaalListe ingredienser={version.ingredienser} antal={antal} metode={version.metode} />
      {raad && <p class="lille daempet">{version.metode === 'byg' && !version.portioner ? 'Bland hver drink i sit eget glas.' : raad}</p>}
      <p class="lille daempet">
        {version.portioner && `Én kande rækker til cirka ${version.portioner} glas. `}
        {alkoholfri
          ? `Cirka ${tal(r.volumen, 0)} ml pr. ${enhed}.`
          : `Pr. ${enhed}: cirka ${tal(r.genstande)} genstande, ${tal(r.procent, 0)} % alkohol og ${tal(r.volumen, 0)} ml. Regnet med typiske flasker og et skøn over smeltevandet.`}
      </p>
    </section>
  );
}

/** Det seneste "Næste gang vil jeg ..." fra logbogen. */
export function NaesteGang({ id }: { id: string }) {
  const { logbog } = useTilstand();
  const seneste = Object.values(logbog)
    .filter((l) => l.opskrift === id)
    .sort((a, b) => b.dato.localeCompare(a.dato) || b.rettet.localeCompare(a.rettet))[0];
  if (!seneste?.naeste) return null;
  return (
    <p class="kort">
      <strong>Sidst skrev du:</strong> Næste gang vil jeg {seneste.naeste}
    </p>
  );
}

export function Opskrift({ rute }: { rute: Rute }) {
  const o = findOpskrift(rute.dele[1] ?? '');
  if (!o) return <IkkeFundet />;

  const { id, version, antal } = laesValg(o, rute.valg);
  const skift = (v: VersionId, n: number) => erstat(`#/opskrifter/${o.id}?v=${v}&n=${n}`);
  /** Født uden alkohol: der er ikke nogen klassisk udgave at henvise til. */
  const kunFri = !o.versioner.iba && !o.versioner.skole;
  const allergener = new Map<string, boolean>();
  for (const i of version.ingredienser)
    for (const a of [...(varer[i.vare]!.allergener ?? []), ...(i.allergener ?? [])]) allergener.set(a, (allergener.get(a) ?? true) && !!i.valgfri);
  const lektion = findLektion(o.lektion);
  const tid = Object.hasOwn(tider, o.id) ? tider[o.id] : undefined;

  return (
    <main class="medscene">
      <a class="tilbage" href={o.familie === 'Shot' ? '#/shots' : o.familie === 'Kande' ? '#/kander' : '#/opskrifter'}>
        <Ikon navn="tilbage" /> {o.familie === 'Shot' ? 'Shots' : o.familie === 'Kande' ? 'Kander' : 'Opskrifter'}
      </a>
      <DrinkScene id={id === 'alkoholfri' && !kunFri ? undefined : o.id} version={version} navn={o.navn} />
      <Plakatnavn over={/-kande$/i.test(o.navn) || o.familie !== 'Kande' ? 'Lav en' : 'Lav en kande'} navn={o.navn} />
      <p class="intro">{o.kort}</p>

      {!kunFri && <div class="kontakt" role="group" aria-label="Vælg udgave">
        {(Object.keys(versionNavn) as VersionId[])
          .filter((v) => o.versioner[v])
          .map((v) => (
            <button key={v} aria-pressed={v === id} onClick={() => skift(v, antal)}>
              {versionNavn[v]}
            </button>
          ))}
      </div>}
      <Maerke id={id} version={version} flok={o.familie === 'Shot' || o.familie === 'Kande'} />

      <NaesteGang id={o.id} />
      <MaalOgAntal version={version} antal={antal} alkoholfri={id === 'alkoholfri'} skift={(n) => skift(id, n)} />

      <a class="knap stor" href={`#/opskrifter/${o.id}/lav?v=${id}&n=${antal}`}>
        {version.portioner ? 'Lav kanden' : version.glas === 'shot' ? 'Lav shottet' : 'Lav drinken'}
      </a>

      <section class="fakta">
        <div>
          <MetodeTegning metode={version.metode} />
          <span>{version.portioner ? 'Blandes i kanden' : metodeNavn[version.metode]}</span>
        </div>
        <dl>
          <dt>Glas</dt>
          <dd>{glasNavn[version.glas]}{version.portioner && ' og glas med is'}</dd>
          <dt>Garniture</dt>
          <dd>{version.garniture}</dd>
          <dt>{o.familie === 'Shot' || o.familie === 'Kande' ? 'Slags' : 'Familie'}</dt>
          <dd>{o.familie}</dd>
          <dt>Niveau</dt>
          <dd>{svaerhedNavn[o.svaerhed]}</dd>
          <dt>Allergener</dt>
          <dd>
            {allergener.size
              ? storForbogstav([...allergener].map(([a, valgfri]) => a + (valgfri ? ' (kun hvis du bruger det)' : '')).join(', '))
              : 'Ingen kendte'}
            . Tjek altid etiketten.
          </dd>
        </dl>
      </section>

      {version.noter && (
        <section>
          <h2>Værd at vide</h2>
          {version.noter.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </section>
      )}

      <section>
        <h2>Hvorfor den virker</h2>
        {id === 'alkoholfri' && !kunFri && <p class="lille daempet">Gælder den klassiske udgave, som denne er bygget over.</p>}
        <p>{o.hvorfor}</p>
      </section>

      {tid && (
        <section>
          <h2>Årgang</h2>
          <p>
            {tid.maerke && <strong>{tid.maerke}. </strong>}
            {tid.tekst}
            {tid.enige === false && ' Kilderne er ikke enige.'}
          </p>
          {[tid.kilde, tid.ogsaa].map((k) => k && (
            <a key={k} class="kildelink tidskilde" href={k} target="_blank" rel="noopener noreferrer">
              Kilde: {kildenavn(k)}
            </a>
          ))}
        </section>
      )}

      {lektion && (
        <section>
          <h2>Lær det i skolen</h2>
          <a class="knap sekundaer" href={`#/skole/${lektion.id}`}>
            {lektion.id} {lektion.titel}
          </a>
        </section>
      )}

      <section>
        <h2>Smagsprofil</h2>
        {id === 'alkoholfri' && !kunFri && <p class="lille daempet">Profilen gælder den klassiske udgave.</p>}
        <dl class="smag">
          {(Object.keys(smagNavn) as (keyof typeof smagNavn)[]).map((k) => (
            <div key={k}>
              <dt>{smagNavn[k]}</dt>
              <dd>
                <span class="kun-laeser">{o.smag[k]} af 5</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <i key={n} class={n <= o.smag[k] ? 'fuld' : ''} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {id !== 'alkoholfri' && o.udskiftninger.length > 0 && <section>
        <h2>Byt ud</h2>
        {o.udskiftninger.map((u) => (
          <p key={u.fra + u.til}>
            <strong>
              {storForbogstav(varer[u.fra]!.navn)} → {u.til}.
            </strong>{' '}
            {u.tekst}
          </p>
        ))}
      </section>}

      {id !== 'alkoholfri' && o.varianter?.map((v) => (
        <section key={v.navn}>
          <h2>Variant: {v.navn}</h2>
          <p>{v.tekst}</p>
        </section>
      ))}
      <section>
        <h2>Arbejd videre</h2>
        <div class="knapraekke">
          <a class="knap sekundaer" href={`#/logbog/ny?o=${o.id}`}>
            Skriv i logbogen
          </a>
          <a class="knap sekundaer" href={`#/claude/spoerg?o=${o.id}`}>
            Spørg Claude
          </a>
          {!version.portioner && (
            <>
              <a class="knap sekundaer" href={`#/egen/ny?af=${o.id}`}>
                Lav din egen variant
              </a>
              <a class="knap sekundaer" href={`#/vaerktoej/beregner?o=${o.id}&v=${id}`}>
                Åbn i beregneren
              </a>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

const storForbogstav = (s: string) => s.charAt(0).toLocaleUpperCase('da') + s.slice(1);
