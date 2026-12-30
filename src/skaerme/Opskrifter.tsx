import { useState } from 'preact/hooks';
import { useTilstand } from '../data/tilstand';
import { tilVersion } from '../indhold/egne';
import { opskrifter, standard, standardVersion, udenCitrussaft } from '../indhold/opskrifter';
import { UDEN, efterTid, tidMaerke, tider } from '../indhold/tid';
import type { Familie, Opskrift } from '../indhold/typer';
import { DrinkTegning } from '../komponenter/DrinkTegning';
import { laengsteOrd } from '../komponenter/Plakatnavn';
import { Scene } from '../komponenter/Scene';
import { Hjemmeskaerm } from '../komponenter/smaating';
import { Ikon } from '../komponenter/tegninger';
import { Valgknap, valgteIds } from './Plan';
import { egenMaerke } from './Egen';

const familier: Familie[] = ['Sour', 'Old Fashioned', 'Martini', 'Highball', 'Spritz'];

// Filteret huskes, mens appen er åben, så tilbage-knappen fører til samme liste.
let sidsteSoeg = '';
let sidsteFamilie: Familie | null = null;
let sidsteMild = false;
let sidsteFri = false;
let sidsteTid = false;

const hopTil = (navn: string) => {
  const e = document.getElementById(`tid-${navn.slice(0, 4)}`);
  e?.scrollIntoView();
  e?.focus({ preventScroll: true });
};

export function Opskrifter() {
  const [soeg, saetSoeg] = useState(sidsteSoeg);
  const [familie, saetFamilie] = useState(sidsteFamilie);
  const [mild, saetMild] = useState(sidsteMild);
  const [fri, saetFri] = useState(sidsteFri);
  const [tid, saetTid] = useState(sidsteTid);
  const [aaben, saetAaben] = useState<'vis' | 'sorter' | null>(null);
  const vist = [familie, mild && 'Uden citrussaft', fri && 'Uden alkohol'].filter(Boolean);
  sidsteTid = tid;
  sidsteFri = fri;
  sidsteMild = mild;
  sidsteSoeg = soeg;
  sidsteFamilie = familie;

  const ord = soeg.trim().toLocaleLowerCase('da');
  const fundne = opskrifter
    // Shots og kander har deres egne sider, men kan stadig søges frem. Efter årgang er shots med, når vi kender deres.
    .filter((o) => ord || (tid && Object.hasOwn(tider, o.id)) || (o.familie !== 'Shot' && o.familie !== 'Kande'))
    .filter((o) => !familie || o.familie === familie)
    .filter((o) => !fri || standardVersion(o) === 'alkoholfri')
    .filter((o) => !mild || udenCitrussaft(standard(o)))
    .filter((o) => [o.navn, ...(o.ogsaa ?? [])].some((n) => n.toLocaleLowerCase('da').includes(ord)))
    .sort((a, b) => a.navn.localeCompare(b.navn, 'da'));

  const egne = Object.values(useTilstand().opskrifter)
    .filter((e) => !familie && !fri && (!mild || udenCitrussaft(tilVersion(e))) && e.navn.toLocaleLowerCase('da').includes(ord))
    .sort((a, b) => a.navn.localeCompare(b.navn, 'da'));

  const grupper = tid ? efterTid(fundne) : [];
  const raekke = (o: Opskrift) => {
          const v = standard(o);
          return (
            <li key={o.id} class="medvalg">
              <a href={`#/opskrifter/${o.id}`} class="raekke">
                <DrinkTegning id={o.id} version={v} />
                <span>
                  <strong style={`--tegn:${laengsteOrd(o.navn)}`}>{o.navn}</strong>
                  <span class="daempet lille">{o.kort}</span>
                  {tid && tidMaerke(o.id) && <span class="lille maerkelinje">{tidMaerke(o.id)}</span>}
                </span>
              </a>
              <Valgknap id={o.id} navn={o.navn} />
            </li>
          );
  };

  const { plan } = useTilstand().indstillinger;
  const antalValgt = valgteIds(plan, useTilstand().opskrifter).length;

  return (
    <main class={antalValgt ? 'medscene forside medbjaelke' : 'medscene forside'}>
      <Scene navn="forside" />
      <p class="plakatord" aria-hidden="true">Cocktailskolen</p>
      <h1 class="kun-laeser">Opskrifter</h1>
      <Hjemmeskaerm />
      <div class="genveje" role="group" aria-label="Genveje">
        <a href="#/smag">Efter smag</a>
        <a href="#/shots">Shots</a>
        <a href="#/kander">Kander</a>
        <a href="#/barskab/mette?fra=opskrifter">Mette</a>
      </div>
      <label class="soeg">
        <Ikon navn="soeg" />
        <input
          type="search"
          placeholder="Søg efter en drink"
          aria-label="Søg efter en drink"
          value={soeg}
          onInput={(e) => saetSoeg(e.currentTarget.value)}
        />
      </label>
      <div class="visning">
        <button aria-expanded={aaben === 'vis'} onClick={() => saetAaben(aaben === 'vis' ? null : 'vis')}>
          Vis: <strong>{vist.join(', ') || 'Alle'}</strong> <Ikon navn="ned" />
        </button>
        <button aria-expanded={aaben === 'sorter'} onClick={() => saetAaben(aaben === 'sorter' ? null : 'sorter')}>
          Sortér: <strong>{tid ? 'Årgang' : 'Navn'}</strong> <Ikon navn="ned" />
        </button>
      </div>
      {aaben === 'vis' && (
        <div class="chips" role="group" aria-label="Vælg familie">
          <button class="chip" aria-pressed={!familie && !mild && !fri} onClick={() => { saetFamilie(null); saetMild(false); saetFri(false); }}>
            Alle
          </button>
          {familier.map((f) => (
            <button key={f} class="chip" aria-pressed={familie === f} onClick={() => saetFamilie(familie === f ? null : f)}>
              {f}
            </button>
          ))}
          <button class="chip" aria-pressed={mild} onClick={() => saetMild(!mild)}>
            Uden citrussaft
          </button>
          <button class="chip" aria-pressed={fri} onClick={() => saetFri(!fri)}>
            Uden alkohol
          </button>
        </div>
      )}
      {aaben === 'sorter' && (
        <div class="chips" role="group" aria-label="Sortér efter">
          <button class="chip" aria-pressed={!tid} onClick={() => saetTid(false)}>
            Navn
          </button>
          <button class="chip" aria-pressed={tid} onClick={() => saetTid(true)}>
            Årgang
          </button>
        </div>
      )}
      {tid && (
        <>
          <p class="lille daempet">Efter hvornår de blev opfundet, ældste først. Årstallene er fra Difford's Guide og er holdt op mod Wikipedia. Mange er cirka, for bartendere skrev sjældent noget ned.</p>
          {grupper.length > 1 && (
            <div class="aarstal" role="group" aria-label="Hop til et årti">
              {grupper.map((g) => (
                <button key={g.navn} class="chip" aria-label={g.navn} onClick={() => hopTil(g.navn)}>
                  {g.navn === UDEN ? g.navn : g.navn.slice(0, 4)}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      {mild && <p class="lille daempet">Ingen saft af citron, lime eller appelsin i den udgave, der vises først. Vin, kaffe og bobler har stadig lidt syre.</p>}
      {fri && <p class="lille daempet">De her er lavet uden alkohol fra starten. Alle andre drinks har også en alkoholfri udgave. Åbn opskriften, og vælg den øverst.</p>}
      {fundne.length + egne.length === 0 && (
        <p class="daempet">Den har vi ikke bag baren. Prøv et kortere ord, eller vælg "Alle".</p>
      )}
      {egne.length > 0 && (
        <section class="egne">
          <h2>Dine egne</h2>
          <ul class="liste">
            {egne.map((e) => (
              <li key={e.id} class="medvalg">
                <a href={`#/egen/${e.id}`} class="raekke">
                  <DrinkTegning version={tilVersion(e)} />
                  <span>
                    <strong style={`--tegn:${laengsteOrd(e.navn)}`}>{e.navn}</strong>
                    <span class="lille maerkelinje">
                      {egenMaerke(e)}
                      {e.afproevet && ' · prøvet'}
                    </span>
                  </span>
                </a>
                <Valgknap id={e.id} navn={e.navn} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {egne.length > 0 && fundne.length > 0 && <h2 class="mellemrum">Skolens</h2>}
      {!tid ? (
        <ul class="liste">{fundne.map(raekke)}</ul>
      ) : (
        grupper.map((g) => (
          <section key={g.navn} class="tidsgruppe">
            <h2 id={`tid-${g.navn.slice(0, 4)}`} tabIndex={-1}>{g.navn}</h2>
            {g.navn === UDEN && <p class="lille daempet">Skolens egne drinks, og dem, hvor vi ikke har fundet et sikkert årstal.</p>}
            <ul class="liste">{g.drinks.map(raekke)}</ul>
          </section>
        ))
      )}
      {antalValgt > 0 && (
        <a class="valgbjaelke" href="#/barskab/plan?fra=opskrifter">
          {antalValgt} {antalValgt === 1 ? 'drink' : 'drinks'} valgt. Se, hvad du mangler
        </a>
      )}
    </main>
  );
}
