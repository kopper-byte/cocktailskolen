import { useEffect, useRef, useState } from 'preact/hooks';
import { find, gem, har, nu, nytId, useTilstand } from '../data/tilstand';
import { ENHEDER, tilVersion, type EgenOpskrift, type OpskriftUdkast } from '../indhold/egne';
import { findOpskrift, opskrifter, standard } from '../indhold/opskrifter';
import type { Glas, Metode, Opskrift } from '../indhold/typer';
import { varer } from '../indhold/varer';
import { Felt, Kontakt, Tilbage, laesTal } from '../komponenter/smaating';
import { DrinkScene } from '../komponenter/Scene';
import { Plakatnavn } from '../komponenter/Plakatnavn';
import { Ikon, MetodeTegning, glasNavn, metodeNavn } from '../komponenter/tegninger';
import { opremsning } from '../logik/barskab';
import { findDublet, proevUdkast } from '../logik/claude';
import { tal } from '../logik/skalering';
import { Kladdelinje } from '../komponenter/Kladdelinje';
import { glem, harKladde, laesHusket, saetHusket, useHusket } from '../komponenter/husk';
import { erstat, type Rute } from '../rute';
import { KildeLinje, manglerIndkoeb } from './Claude';
import { IkkeFundet, MaalOgAntal, NaesteGang, laesAntal } from './Opskrift';

/** Udkast, der er på vej ind i formularen fra "Hent fra Claude". */
interface Start {
  udkast: OpskriftUdkast;
  oprindelse: EgenOpskrift['oprindelse'];
}
let kladde: Start | null = null;
/** Det sidste udkast fra Claude. Bliver, til det er gemt eller fortrudt, så mærke og kilde følger med, også hen over en opdatering. */
const CLAUDE = 'claude-start';
/** Slettet i dag. Tilbage-knappen skal ikke ende på en tom side. */
const slettede = new Set<string>();
function Slettet() {
  useEffect(() => erstat('#/opskrifter'), []);
  return <main />;
}
export const saetKladde = (k: Start | null) => (kladde = k);

export const egenMaerke = (e: EgenOpskrift) => (e.oprindelse === 'claude' ? 'Fra Claude - ikke bekræftet' : 'Din egen opskrift');

export function Egen({ rute }: { rute: Rute }) {
  const t = useTilstand();
  const id = rute.dele[1]!;
  if (id === 'ny') return <Rediger af={rute.valg.get('af')} claude={rute.valg.has('claude')} />;
  const e = find(t.opskrifter, id);
  if (!e) return slettede.has(id) ? <Slettet /> : <IkkeFundet />;
  return rute.dele[2] === 'ret' ? <Rediger e={e} /> : <Vis e={e} rute={rute} />;
}

function Vis({ e, rute }: { e: EgenOpskrift; rute: Rute }) {
  const t = useTilstand();
  const [slet, saetSlet] = useState(false);
  const v = tilVersion(e);
  const antal = laesAntal(rute.valg);
  const mangler = manglerIndkoeb(e, har(t.skab));
  return (
    <main class="medscene">
      <Tilbage til="#/opskrifter" navn="Opskrifter" />
      <DrinkScene version={v} navn={e.navn} />
      <Plakatnavn over="Din egen" navn={e.navn} />
      <p class="maerke">{egenMaerke(e)}</p>
      {e.oprindelse === 'claude' && <KildeLinje kilde={e.kilde} type={e.type} />}
      <div class="tjekliste">
        <label>
          <input type="checkbox" checked={e.afproevet} onChange={() => gem({ opskrifter: { [e.id]: { ...e, afproevet: !e.afproevet, rettet: nu() } } })} />
          <span>Jeg har prøvet den</span>
        </label>
      </div>
      <NaesteGang id={e.id} />
      <MaalOgAntal version={v} antal={antal} skift={(n) => location.replace(`#/egen/${e.id}?n=${n}`)} />
      <a class="knap stor" href={`#/egen/${e.id}/lav?n=${antal}`}>
        Lav drinken
      </a>
      <section class="fakta">
        <div>
          <MetodeTegning metode={e.metode} />
          <span>{metodeNavn[e.metode]}</span>
        </div>
        <dl>
          <dt>Glas</dt>
          <dd>{glasNavn[e.glas]}</dd>
          <dt>Garniture</dt>
          <dd>{e.garniture || 'Ingen'}</dd>
          <dt>I barskabet</dt>
          <dd>{mangler.length ? `Du mangler ${opremsning(mangler)}` : 'Du har det hele'}</dd>
          <dt>Allergener</dt>
          <dd>{e.allergener.length ? opremsning(e.allergener) : 'Ingen angivet'}. Tjek altid etiketten.</dd>
        </dl>
      </section>
      {e.hvorfor && (
        <section>
          <h2>Hvorfor den virker</h2>
          <p>{e.hvorfor}</p>
        </section>
      )}
      <section>
        <h2>Arbejd videre</h2>
        <div class="knapraekke">
          <a class="knap sekundaer" href={`#/logbog/ny?o=${e.id}`}>
            Skriv i logbogen
          </a>
          <a class="knap sekundaer" href={`#/claude/spoerg?o=${e.id}`}>
            Spørg Claude
          </a>
          <a class="knap sekundaer" href={`#/egen/${e.id}/ret`}>
            Ret
          </a>
          <button
            class="knap sekundaer"
            onClick={async () => {
              if (!slet) return saetSlet(true);
              slettede.add(e.id);
              if (await gem({ opskrifter: { [e.id]: undefined } })) location.replace('#/opskrifter');
            }}
          >
            {slet ? 'Ja, slet den' : 'Slet'}
          </button>
        </div>
      </section>
    </main>
  );
}

interface Raekke {
  navn: string;
  maengde: string;
  enhed: (typeof ENHEDER)[number];
  valgfri: boolean;
  procent: string;
  /** Varen bag navnet. Slippes, når navnet rettes. */
  vare?: string;
}
const tomRaekke = (): Raekke => ({ navn: '', maengde: '', enhed: 'ml', valgfri: false, procent: '' });

/** Skolens version som udgangspunkt for en variant. */
function fraSkolen(o: Opskrift): OpskriftUdkast {
  const v = o.versioner.skole ?? standard(o);
  return {
    navn: `Min ${o.navn}`, type: 'eget-forslag', kilde: null, metode: v.metode, glas: v.glas,
    // "Et par dråber" har intet tal. Så bruges skønnet i ml.
    ingredienser: v.ingredienser.map((i) => ({
      vare: i.vare, navn: i.navn ?? varer[i.vare]!.navn, valgfri: !!i.valgfri,
      ...(i.maengde === null && i.enhed !== 'top op' ? { maengde: i.skoenMl ?? 1, enhed: 'ml' as const } : { maengde: i.maengde, enhed: i.enhed as Raekke['enhed'] }),
    })),
    trin: v.trin.map((x) => x.tekst), garniture: v.garniture === 'Ingen' ? '' : v.garniture, allergener: [...new Set(v.ingredienser.flatMap((i) => i.allergener ?? []))], hvorfor: '',
  };
}

function Rediger({ e, af, claude }: { e?: EgenOpskrift; af?: string | null; claude?: boolean }) {
  const t = useTilstand();
  const form = `egen:${e?.id ?? (claude ? 'fra-claude' : `ny:${af ?? ''}`)}`;
  const [start] = useState(() => {
    const k = kladde;
    kladde = null;
    if (k) {
      glem(form);
      saetHusket(CLAUDE, 'start', k);
    }
    const skolens = af ? findOpskrift(af) : undefined;
    return e ? { udkast: e as OpskriftUdkast, oprindelse: e.oprindelse } : ((claude ? laesHusket<Start>(CLAUDE, 'start') : null) ?? { udkast: skolens && fraSkolen(skolens), oprindelse: 'egen' as const });
  });
  const [fraKladde] = useState(() => harKladde(form));
  const u = start.udkast;
  const [navn, saetNavn] = useHusket(form, 'navn', u?.navn ?? '');
  const [metode, saetMetode] = useHusket<Metode>(form, 'metode', u?.metode ?? 'ryst');
  const [glas, saetGlas] = useHusket<Glas>(form, 'glas', u?.glas ?? 'coupe');
  const [raekker, saetRaekker] = useHusket<Raekke[]>(form, 'raekker', 
    u?.ingredienser.map((i) => ({ vare: i.vare, navn: i.navn, maengde: i.maengde === null ? '' : tal(i.maengde, 2), enhed: i.enhed, valgfri: i.valgfri, procent: i.procent === undefined ? '' : tal(i.procent) })) ?? [tomRaekke(), tomRaekke(), tomRaekke()],
  );
  const [trin, saetTrin] = useHusket(form, 'trin', u?.trin.join('\n') ?? '');
  const [garniture, saetGarniture] = useHusket(form, 'garniture', u?.garniture ?? '');
  const [allergener, saetAllergener] = useHusket(form, 'allergener', u?.allergener.join(', ') ?? '');
  const [hvorfor, saetHvorfor] = useHusket(form, 'hvorfor', u?.hvorfor ?? '');
  const [fejl, saetFejl] = useState('');
  const ret = (nr: number, d: Partial<Raekke>) => saetRaekker(raekker.map((r, i) => (i === nr ? { ...r, ...d } : r)));

  const gemmer = useRef(false);
  const gemDen = async () => {
    if (gemmer.current) return;
    const daarlig = raekker.find((r) => r.procent.trim() && !(laesTal(r.procent) >= 0 && laesTal(r.procent) <= 96));
    if (daarlig) return saetFejl(`Alkoholprocenten for "${daarlig.navn.trim() || 'en ingrediens'}" kan ikke bruges. Skriv et tal fra 0 til 96.`);
    const p = proevUdkast({
      navn, metode: metode === 'roer' ? 'rør' : metode, glas, garniture, hvorfor, type: u?.type ?? 'eget-forslag', kilde: u?.kilde ?? null,
      ingredienser: raekker.filter((r) => r.navn.trim() || r.maengde.trim()).map((r) => ({
        navn: r.navn, vare: r.vare, enhed: r.enhed, valgfri: r.valgfri, maengde: r.maengde.trim() ? laesTal(r.maengde) : null, ...(r.procent.trim() && { procent: laesTal(r.procent) }),
      })),
      trin: trin.split('\n').map((x) => x.trim()).filter(Boolean),
      allergener: allergener.split(',').map((x) => x.trim()).filter(Boolean),
    });
    if (!p.ok) return saetFejl(p.fejl);
    const d = findDublet(p.fundet.udkast.navn, opskrifter.map((o) => o.navn), Object.values(t.opskrifter).filter((x) => x.id !== e?.id));
    if (d) return saetFejl('Der findes allerede en opskrift med det navn. Giv den et andet.');
    const id = e?.id ?? nytId();
    gemmer.current = true;
    const ok = await gem({
      opskrifter: { [id]: { ...p.fundet.udkast, id, oprindelse: start.oprindelse, verificeret: false, afproevet: e?.afproevet ?? false, oprettet: e?.oprettet ?? nu(), rettet: nu() } },
    });
    gemmer.current = false;
    if (ok) {
      glem(form);
      if (claude) glem(CLAUDE);
      location.replace(`#/egen/${id}`);
    }    else saetFejl('Opskriften kunne ikke gemmes. Telefonen mangler måske plads.');
  };

  return (
    <main>
      <Tilbage til={e ? `#/egen/${e.id}` : '#/opskrifter'} navn="Fortryd" ved={() => {
          glem(form);
          if (claude) glem(CLAUDE);
        }} />
      <h1>{e ? 'Ret opskriften' : 'Ny opskrift'}</h1>
      {fraKladde && <Kladdelinje form={form} />}
      <Felt navn="Navn">
        <input maxLength={80} value={navn} onInput={(x) => saetNavn(x.currentTarget.value)} />
      </Felt>
      <section>
        <h2>Ingredienser</h2>
        <p class="lille daempet">Mål til én drink. Procent skal kun udfyldes, hvis appen ikke kender varen.</p>
        {raekker.map((r, i) => (
          <fieldset key={i} class="raekkefelt">
            <legend class="kun-laeser">Ingrediens {i + 1}</legend>
            <input class="bred" placeholder="Ingrediens" aria-label="Ingrediens" list="varenavne" maxLength={80} value={r.navn} onInput={(x) => ret(i, { navn: x.currentTarget.value, vare: undefined })} />
            <input inputMode="decimal" placeholder="Mængde" aria-label="Mængde" value={r.maengde} onInput={(x) => ret(i, { maengde: x.currentTarget.value })} />
            <select aria-label="Enhed" value={r.enhed} onChange={(x) => ret(i, { enhed: x.currentTarget.value as Raekke['enhed'] })}>
              {ENHEDER.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <input inputMode="decimal" placeholder="% alk." aria-label="Alkoholprocent" value={r.procent} onInput={(x) => ret(i, { procent: x.currentTarget.value })} />
            <label class="valgfri">
              <input type="checkbox" checked={r.valgfri} onChange={() => ret(i, { valgfri: !r.valgfri })} /> Valgfri
            </label>
            <button type="button" class="ikonknap" aria-label={`Fjern ingrediens ${i + 1}`} onClick={() => saetRaekker(raekker.filter((_, n) => n !== i))}>
              <Ikon navn="luk" />
            </button>
          </fieldset>
        ))}
        <datalist id="varenavne">
          {Object.values(varer).map((v) => (
            <option key={v.navn} value={v.navn} />
          ))}
        </datalist>
        <button class="knap sekundaer" disabled={raekker.length >= 15} onClick={() => saetRaekker([...raekker, tomRaekke()])}>
          Tilføj ingrediens
        </button>
      </section>
      <section>
        <h2>Fremgangsmåde</h2>
        <Kontakt navn="Metode" valg={[['ryst', 'Ryst'], ['roer', 'Rør'], ['byg', 'Byg i glas']] as const} valgt={metode} vaelg={saetMetode} />
        <Felt navn="Glas">
          <select value={glas} onChange={(x) => saetGlas(x.currentTarget.value as Glas)}>
            {Object.entries(glasNavn).filter(([g]) => g !== 'kande').map(([g, n]) => (
              <option key={g} value={g}>
                {n}
              </option>
            ))}
          </select>
        </Felt>
        <Felt navn="Trin" hjaelp='Ét trin pr. linje. Skriver du fx "12 sekunder", får trinnet en timer.'>
          <textarea rows={6} value={trin} onInput={(x) => saetTrin(x.currentTarget.value)} />
        </Felt>
        <Felt navn="Garniture">
          <input maxLength={120} value={garniture} onInput={(x) => saetGarniture(x.currentTarget.value)} />
        </Felt>
        <Felt navn="Allergener" hjaelp="Adskil med komma. Appen tilføjer selv dem, den kender.">
          <input maxLength={300} value={allergener} onInput={(x) => saetAllergener(x.currentTarget.value)} />
        </Felt>
        <Felt navn="Hvorfor den virker">
          <textarea rows={3} maxLength={1000} value={hvorfor} onInput={(x) => saetHvorfor(x.currentTarget.value)} />
        </Felt>
      </section>
      {fejl && (
        <p class="kort advarsel" role="alert">
          {fejl}
        </p>
      )}
      <button class="knap stor" onClick={gemDen}>
        Gem opskriften
      </button>
    </main>
  );
}
