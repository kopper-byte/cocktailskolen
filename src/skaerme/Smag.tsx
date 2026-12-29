import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { har, useTilstand } from '../data/tilstand';
import { opskrifter, standardVersion } from '../indhold/opskrifter';
import { DrinkTegning } from '../komponenter/DrinkTegning';
import { laengsteOrd } from '../komponenter/Plakatnavn';
import { Tilbage } from '../komponenter/smaating';
import { opremsning } from '../logik/barskab';
import { foreslaa, oenskeNavn, styrkeNavn, type Forslag, type Oenske, type Styrke, type Valg } from '../logik/smag';
import { Valgknap, planNoegle, valgteIds } from './Plan';

const smage: Oenske[] = ['frisk', 'soed', 'sur', 'bitter'];
const noter: Oenske[] = ['frugt', 'urter', 'bobler', 'krydret', 'kaffe', 'cremet'];
const styrker: Styrke[] = ['fri', 'let', 'mellem', 'staerk'];
const TOM: Valg = { oensker: [], styrke: null, mild: false, kunMine: false };
const VIS = 8;

// Valget huskes, mens appen er åben, så tilbage-knappen fører til de samme forslag.
let sidst = TOM;

export function Smag() {
  const t = useTilstand();
  const [valg, saetValg] = useState(sidst);
  const [alle, saetAlle] = useState(false);
  const liste = useRef<HTMLHeadingElement>(null);
  const saet = (ny: Partial<Valg>) => {
    sidst = { ...valg, ...ny };
    saetValg(sidst);
    saetAlle(false);
  };
  const mine = useMemo(() => har(t.skab), [t.skab]);
  const fundet = useMemo(() => foreslaa(opskrifter, valg, mine), [valg, mine]);
  const valgtNoget = valg.oensker.length > 0 || valg.styrke !== null || valg.mild || valg.kunMine;
  const n = valg.oensker.length;
  const vist = alle ? fundet : fundet.slice(0, VIS);
  // Bjælken med antallet er kun til hjælp, indtil forslagene er på skærmen.
  const [fremme, saetFremme] = useState(false);
  useEffect(() => {
    const maal = () => saetFremme(!!liste.current && liste.current.getBoundingClientRect().top < innerHeight * 0.55);
    maal();
    addEventListener('scroll', maal, { passive: true });
    return () => removeEventListener('scroll', maal);
  }, [fundet]);
  const ramt = fundet.filter((f) => f.passer.length === n).length;
  const visAntal = valgtNoget && !fremme;
  const antalValgt = valgteIds(t.indstillinger.plan, t.opskrifter).length;
  const chips = ({ navn, valgmuligheder }: { navn: string; valgmuligheder: Oenske[] }) => (
    <div class="chips" role="group" aria-label={navn}>
      {valgmuligheder.map((x) => (
        <button key={x} class="chip" aria-pressed={valg.oensker.includes(x)} onClick={() => saet({ oensker: valg.oensker.includes(x) ? valg.oensker.filter((y) => y !== x) : [...valg.oensker, x] })}>
          {oenskeNavn[x]}
        </button>
      ))}
    </div>
  );
  const linje = (f: Forslag) => (
    <li key={f.opskrift.id} class="medvalg">
      <a href={`#/opskrifter/${f.opskrift.id}${f.id === standardVersion(f.opskrift) ? '' : `?v=${f.id}`}`} class="raekke">
        <DrinkTegning id={f.id === standardVersion(f.opskrift) ? f.opskrift.id : undefined} version={f.version} />
        <span>
          <strong style={`--tegn:${laengsteOrd(f.opskrift.navn)}`}>{f.opskrift.navn}</strong>
          <span class="daempet lille">{f.id === standardVersion(f.opskrift) ? f.opskrift.kort : 'Den alkoholfri udgave.'}</span>
          {n > 0 && <span class="lille maerkelinje">{f.passer.map((x) => oenskeNavn[x]).join(' · ')}</span>}
          <span class="lille">{f.mangler.length ? (f.mangler.length > 3 ? `Du mangler ${f.mangler.length} ting` : `Du mangler ${opremsning(f.mangler)}`) : 'Du har det hele'}</span>
        </span>
      </a>
      <Valgknap id={planNoegle(f.opskrift, f.id)} navn={f.id === standardVersion(f.opskrift) ? f.opskrift.navn : `${f.opskrift.navn} uden alkohol`} />
    </li>
  );
  const bedst = vist.filter((f) => f.passer.length === n);
  const andre = vist.filter((f) => f.passer.length < n);

  return (
    <main class={antalValgt || valgtNoget ? 'skabside medbjaelke' : 'skabside'}>
      <Tilbage til="#/opskrifter" navn="Opskrifter" />
      <h1>Hvad har du lyst til?</h1>
      <p class="intro">Vælg en eller flere. Så finder vi noget.</p>
      <section>
        <h2>Den skal være</h2>
        {chips({ navn: 'Den skal være', valgmuligheder: smage })}
      </section>
      <section>
        <h2>Gerne med</h2>
        {chips({ navn: 'Gerne med', valgmuligheder: noter })}
      </section>
      <section>
        <h2>Styrke</h2>
        <div class="chips" role="group" aria-label="Styrke">
          {styrker.map((s) => (
            <button key={s} class="chip" aria-pressed={valg.styrke === s} onClick={() => saet({ styrke: valg.styrke === s ? null : s })}>
              {styrkeNavn[s]}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2>Og så</h2>
        <div class="chips" role="group" aria-label="Og så">
          <button class="chip" aria-pressed={valg.mild} onClick={() => saet({ mild: !valg.mild })}>
            Uden citrussaft
          </button>
          <button class="chip" aria-pressed={valg.kunMine} onClick={() => saet({ kunMine: !valg.kunMine })}>
            Kun det, jeg har
          </button>
        </div>
      </section>
      {valgtNoget && (
        <>
          <button class="knap stor sekundaer" onClick={() => saet(TOM)}>
            Nulstil
          </button>
          <p class="kun-laeser" role="status">
            {ramt ? `${ramt} passer` : `${fundet.length} kommer tæt på`}
          </p>
        </>
      )}
      {valgtNoget && !fundet.length && (
        <p class="kort">{valg.kunMine ? 'Ingen af dem kan laves med det, du har. Slå "Kun det, jeg har" fra, så ser du, hvad du mangler.' : 'Den kombination har vi ikke bag baren. Fjern et af ønskerne.'}</p>
      )}
      {valgtNoget && fundet.length > 0 && (
        <>
          <h2 ref={liste} class="mellemrum">
            {bedst.length ? 'Det passer' : 'Det kommer tættest på'}
          </h2>
          {valg.styrke === 'fri' && <p class="lille daempet">Smagen er vurderet ud fra udgaven med alkohol, hvis drinken har en. Den alkoholfri kan smage lidt anderledes.</p>}
          {valg.mild && <p class="lille daempet">Vin, frugt og sodavand kan stadig være syrlige. Det gælder især havtorn og passionsfrugt.</p>}
          <ul class="liste snor">{(bedst.length ? bedst : andre).map(linje)}</ul>
          {bedst.length > 0 && andre.length > 0 && (
            <>
              <h2 class="mellemrum">Det kommer tæt på</h2>
              <ul class="liste snor">{andre.map(linje)}</ul>
            </>
          )}
          {vist.length < fundet.length && (
            <button class="knap stor sekundaer" onClick={() => saetAlle(true)}>
              Vis {fundet.length - vist.length} mere
            </button>
          )}
        </>
      )}
      {visAntal && fundet.length > 0 && (
        <button class="valgbjaelke" onClick={() => liste.current?.scrollIntoView({ block: 'start' })}>
          {ramt ? `Se ${ramt}, der passer` : `Se ${fundet.length}, der kommer tæt på`}
        </button>
      )}
      {antalValgt > 0 && !(visAntal && fundet.length > 0) && (
        <a class="valgbjaelke" href="#/barskab/plan?fra=opskrifter">
          {antalValgt} {antalValgt === 1 ? 'drink' : 'drinks'} valgt. Se, hvad du mangler
        </a>
      )}
    </main>
  );
}
