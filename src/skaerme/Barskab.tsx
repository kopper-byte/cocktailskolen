import { useMemo, useRef, useState } from 'preact/hooks';
import { gem, har, nu, nytId, useTilstand } from '../data/tilstand';
import type { IndkoebPost, SkabPost } from '../data/db';
import { opskrifter } from '../indhold/opskrifter';
import { findSkabsvare, skab, type SkabGruppe, type Skabsvare } from '../indhold/skab';
import { Ark } from '../komponenter/Ark';
import { Kontakt, Tilbage, kopier } from '../komponenter/smaating';
import { Scene } from '../komponenter/Scene';
import { Ikon } from '../komponenter/tegninger';
import { kraever, mangler, opremsning, raad, status, vareNavn, type Status } from '../logik/barskab';
import { manglerTil } from '../logik/plan';
import { ForaeldetListe, Mette, Planlaeg, listeForaeldet } from './Plan';
import { erstat, type Rute } from '../rute';

const kerne = opskrifter.filter((o) => !o.ekstra);
const statusValg = [['har', 'Har'], ['naesten', 'Næsten tom'], ['mangler', 'Har ikke']] as const;

const paaListen = (v: Skabsvare): Record<string, IndkoebPost> => ({
  [v.id]: { navn: v.navn, vare: v.id, gruppe: v.gruppe === 'flaske' || v.gruppe === 'frisk' || v.gruppe === 'basis' ? v.gruppe : 'andet', rettet: nu() },
});

let sidsteFane: 'skab' | 'mangler' | 'kan' = 'skab';

export function Barskab({ rute }: { rute: Rute }) {
  const t = useTilstand();
  if (rute.dele[1] === 'indkoeb') return <Indkoeb />;
  if (rute.dele[1] === 'plan') return <Planlaeg fra={rute.valg.get('fra')} />;
  if (rute.dele[1] === 'mette') return <Mette fra={rute.valg.get('fra')} />;
  if (!t.indstillinger.skabStartet || rute.dele[1] === 'start') return <Start />;
  return <Skabet />;
}

function Start() {
  const t = useTilstand();
  const [valgt, saet] = useState(() => har(t.skab));
  const ret = t.indstillinger.skabStartet;
  const grupper: [string, Skabsvare[]][] = [
    ['Flasker', skab.filter((v) => v.gruppe === 'flaske' && v.trin !== 6)],
    ['Friskvarer', skab.filter((v) => v.gruppe === 'frisk')],
    ['Basisvarer', skab.filter((v) => v.gruppe === 'basis')],
    ['Pynt', skab.filter((v) => v.gruppe === 'pynt')],
    ['Særlige flasker', skab.filter((v) => v.trin === 6)],
    ['Udstyr og glas', skab.filter((v) => v.gruppe === 'udstyr' || v.gruppe === 'glas')],
  ];
  const vis = grupper.flatMap(([, g]) => g);
  const faerdig = (gemValg: boolean) => {
    const aendret = gemValg ? vis.filter((v) => valgt.has(v.id) !== v.id in t.skab) : [];
    void gem({
      indstillinger: { skabStartet: true },
      skab: Object.fromEntries(aendret.map((v) => [v.id, valgt.has(v.id) ? { status: 'har' as const, rettet: nu() } : undefined])),
    });
    erstat('#/barskab');
  };
  return (
    <main class={ret ? 'medbjaelke skabside' : 'medscene medbjaelke skabside'}>
      {ret ? <Tilbage til="#/barskab" navn="Mit barskab" /> : <Scene navn="barskab" />}
      <h1>{ret ? 'Ret barskabet' : 'Hvad har du allerede?'}</h1>
      <p class="intro">{ret ? 'Sort betyder, at du har det. Tryk for at skifte.' : 'Tryk på det, der står derhjemme. Du kan altid rette det bagefter.'}</p>
      {grupper.map(([navn, g]) => (
        <section key={navn}>
          <h2>{navn}</h2>
          <div class="chips">
            {g.map((v) => (
              <button
                key={v.id}
                class="chip"
                aria-pressed={valgt.has(v.id)}
                onClick={() => {
                  const n = new Set(valgt);
                  if (!n.delete(v.id)) n.add(v.id);
                  saet(n);
                }}
              >
                {v.navn}
              </button>
            ))}
          </div>
        </section>
      ))}
      {!ret && (
        <button class="knap stor sekundaer" onClick={() => faerdig(false)}>
          Spring over
        </button>
      )}
      <button class="valgbjaelke" onClick={() => faerdig(true)}>
        Gem barskabet
      </button>
    </main>
  );
}

function Skabet() {
  const t = useTilstand();
  const [fane, saetFane] = useState(sidsteFane);
  const [info, saetInfo] = useState<Skabsvare | null>(null);
  sidsteFane = fane;
  const mine = useMemo(() => har(t.skab), [t.skab]);
  const alle = useMemo(() => opskrifter.map((o) => status(o, mine)), [mine]);
  const kan = alle.filter((s) => !s.opskrift.ekstra && !s.mangler.length);
  const r = useMemo(() => raad(kerne, mine), [mine]);
  const antalIndkoeb = Object.keys(t.indkoeb).length;

  return (
    <main class="medscene skabside">
      <Scene navn="barskab" />
      <h1>Mit barskab</h1>
      <div class="kort overblik">
        <strong>
          Du kan lave {kan.length} af {kerne.length} drinks
        </strong>
        <p>
          {r
            ? `Køb ${opremsning(r.varer.map(vareNavn))}. Så kan du også lave ${opremsning(r.nye.map((o) => o.navn))}.`
            : 'Du har til det hele. Nu mangler du kun øvelsen.'}
        </p>
      </div>
      <div class="knapraekke tre">
        <a class="knap" href="#/barskab/plan">
          Vælg drinks
        </a>
        <a class="knap sekundaer" href="#/barskab/indkoeb">
          Indkøbsliste{antalIndkoeb > 0 && ` (${antalIndkoeb})`}
        </a>
        <a class="knap sekundaer" href="#/barskab/mette">
          Mettes knap
        </a>
      </div>
      <Kontakt navn="Vælg visning" valg={[['skab', 'Jeg har'], ['mangler', 'Mangler'], ['kan', 'Kan laves']] as const} valgt={fane} vaelg={saetFane} />
      {fane === 'skab' && <JegHar skabet={t.skab} vis={saetInfo} />}
      {fane === 'mangler' && <Mangler vis={saetInfo} />}
      {fane === 'kan' && <KanLaves alle={alle} harShaker={mine.has('shaker')} />}
      {info && <VareInfo v={info} luk={() => saetInfo(null)} />}
    </main>
  );
}

const hylder: [string, SkabGruppe[]][] = [
  ['Flasker', ['flaske']],
  ['Frisk og basis', ['frisk', 'basis']],
  ['Pynt, udstyr og glas', ['pynt', 'udstyr', 'glas']],
];

/** Kun det, der står i skabet. Resten vælges på den hurtige liste. */
function JegHar({ skabet, vis }: { skabet: Record<string, SkabPost>; vis: (v: Skabsvare) => void }) {
  const mine = skab.filter((v) => v.id in skabet);
  return (
    <>
      {!mine.length && <p class="mellemrum">Skabet er tomt. Det er de fleste, første gang.</p>}
      {hylder.map(([navn, grupper]) => {
        const g = mine.filter((v) => grupper.includes(v.gruppe));
        return (
          g.length > 0 && (
            <section key={navn} class="harhylde">
              <h2>{navn}</h2>
              <div class="chips">
                {g.map((v) => (
                  <button key={v.id} class={skabet[v.id]!.status === 'naesten' ? 'chip naesten' : 'chip'} aria-haspopup="dialog" onClick={() => vis(v)}>
                    {v.navn}
                    {skabet[v.id]!.status === 'naesten' && <span class="lille"> · næsten tom</span>}
                  </button>
                ))}
              </div>
            </section>
          )
        );
      })}
      {mine.length > 0 && <p class="lille daempet">Tryk på en vare for at læse om den, eller når den er ved at være tom.</p>}
      <a class="knap sekundaer stor" href="#/barskab/start">
        {mine.length ? 'Tilføj eller fjern varer' : 'Fyld barskabet'}
      </a>
    </>
  );
}

function VareInfo({ v, luk }: { v: Skabsvare; luk: () => void }) {
  const nuv = useTilstand().skab[v.id]?.status ?? 'mangler';
  const drinks = opskrifter.filter((o) => kraever(o).includes(v.id));
  const pynt = opskrifter.filter((o) => o.pynt?.includes(v.id));
  return (
    <Ark titel={v.navn} luk={luk}>
      <Kontakt navn={`Har du ${v.navn}?`} valg={statusValg} valgt={nuv} vaelg={(s) => gem({ skab: { [v.id]: s === 'mangler' ? undefined : { status: s, rettet: nu() } } })} />
      <span class="opslag">{v.brug}</span>
      {v.id !== 'is' && drinks.length > 0 && (
        <span class="opslag">
          <b>Indgår i:</b> {opremsning(drinks.map((o) => o.navn))}.
        </span>
      )}
      {pynt.length > 0 && (
        <span class="opslag">
          <b>Pynt til:</b> {opremsning(pynt.map((o) => o.navn))}.
        </span>
      )}
      <span class="opslag">
        <b>I stedet:</b> {v.erstat}
      </span>
      <span class="opslag">
        <b>Opbevaring:</b> {v.opbevar}
      </span>
    </Ark>
  );
}

function Mangler({ vis }: { vis: (v: Skabsvare) => void }) {
  const t = useTilstand();
  const liste = useMemo(() => mangler(opskrifter, har(t.skab)), [t.skab]);
  const aabner = liste.filter((x) => x.nye.length);
  const resten = liste.filter((x) => !x.nye.length);
  const naesten = skab.filter((v) => t.skab[v.id]?.status === 'naesten');
  const linje = (v: Skabsvare, under: string) => (
    <li key={v.id}>
      <button class="varenavn" onClick={() => vis(v)}>
        {v.navn}
        <span class="lille daempet">{under}</span>
      </button>
      {v.id in t.indkoeb ? (
        <span class="lille paaliste">
          <Ikon navn="flueben" str={18} /> På listen
        </span>
      ) : (
        <button class="status" aria-label={`Læg på liste: ${v.navn}`} onClick={(e) => {
            // Knappen bliver til "På listen". Fokus går til varen på samme linje.
            e.currentTarget.closest('li')?.querySelector('button')?.focus();
            void gem({ indkoeb: paaListen(v) });
          }}>
          Læg på liste
        </button>
      )}
    </li>
  );
  if (!liste.length && !naesten.length) return <p class="mellemrum">Der mangler ingenting. Det er sjældent.</p>;
  return (
    <>
      {aabner.length > 0 && (
        <section class="hylde">
          <h2>Giver nye drinks</h2>
          <ul>
            {aabner.map(({ vare, nye }) => (
              linje(vare, `Åbner for ${opremsning(nye.map((o) => o.navn))}`)
            ))}
          </ul>
        </section>
      )}
      {naesten.length > 0 && (
        <section class="hylde">
          <h2>Næsten tom</h2>
          <ul>
            {naesten.map((v) => (
              linje(v, 'Du har stadig lidt')
            ))}
          </ul>
        </section>
      )}
      {hylder.map(([navn, grupper]) => {
        const g = resten.filter((x) => grupper.includes(x.vare.gruppe));
        return (
          g.length > 0 && (
            <details key={navn} class="hylde">
              <summary>
                {navn} ({g.length})
              </summary>
              <ul>
                {g.map(({ vare }) => {
                  const n = opskrifter.filter((o) => kraever(o).includes(vare.id)).length;
                  return (
                    linje(vare, vare.id === 'rye' ? 'Giver Manhattan i original udgave' : n ? `Bruges i ${n} ${n === 1 ? 'drink' : 'drinks'}, men åbner ingen alene lige nu` : vare.brug)
                  );
                })}
              </ul>
            </details>
          )
        );
      })}
    </>
  );
}

function manglerTekst(s: Status) {
  const flasker = s.mangler.filter((m) => findSkabsvare(m)?.gruppe === 'flaske');
  const andet = s.mangler.filter((m) => !flasker.includes(m));
  const navn = (m: string) => {
    const alt = s.opskrift.udskiftninger.find((u) => u.fra === m && u.skab);
    return vareNavn(m) + (alt ? ` (eller ${vareNavn(alt.skab!)})` : '');
  };
  if (s.mangler.length === 1) return flasker.length ? `Du mangler en flaske: ${navn(flasker[0]!)}` : `Du mangler kun ${navn(andet[0]!)}`;
  return [flasker.length && `Flasker: ${opremsning(flasker.map(navn))}`, andet.length && `Frisk og basis: ${opremsning(andet.map(navn))}`].filter(Boolean).join('. ');
}

/** Udstyr og glas kan altid erstattes. Det skal ikke stå ved hver eneste drink. */
const pyntMangler = (s: Status) => s.undvaeres.filter((u) => !['udstyr', 'glas'].includes(findSkabsvare(u)?.gruppe ?? ''));

function KanLaves({ alle, harShaker }: { alle: Status[]; harShaker: boolean }) {
  const t = useTilstand();
  const mine = har(t.skab);
  const egne = Object.values(t.opskrifter).sort((a, b) => a.navn.localeCompare(b.navn, 'da'));
  const dele: [string, Status[], string][] = [
    ['Kan laves nu', alle.filter((s) => !s.mangler.length), 'Ingen endnu. Se rådet øverst.'],
    ['Mangler én ting', alle.filter((s) => s.mangler.length === 1), 'Ingen lige nu.'],
  ];
  const flere = alle.filter((s) => s.mangler.length > 1);
  const Linje = (s: Status) => (
    <li key={s.opskrift.id}>
      <a href={`#/opskrifter/${s.opskrift.id}`}>
        <strong>{s.opskrift.navn}</strong>
        {s.opskrift.ekstra && <span class="lille daempet">Ekstra</span>}
        {s.mangler.length > 0 && <span class="lille">{manglerTekst(s)}</span>}
        {s.erstattet.map((e) => (
          <span key={e.fra} class="lille accent">
            Kan laves med {vareNavn(e.til)} i stedet for {vareNavn(e.fra)}
          </span>
        ))}
        {!s.mangler.length && pyntMangler(s).length > 0 && (
          <span class="lille daempet">Mangler, men kan undværes: {opremsning(pyntMangler(s).map((u) => vareNavn(u).replace(' (valgfrit)', '')))}</span>
        )}
      </a>
    </li>
  );
  return (
    <>
      {dele.map(([navn, g, tom]) => (
        <section key={navn}>
          <h2>{navn}</h2>
          {!g.length && <p class="daempet">{tom}</p>}
          <ul class="drinks">{g.map(Linje)}</ul>
        </section>
      ))}
      {flere.length > 0 && (
        <details>
          <summary>Mangler flere ting ({flere.length})</summary>
          <ul class="drinks">{flere.map(Linje)}</ul>
        </details>
      )}
      {egne.length > 0 && (
        <section>
          <h2>Dine egne</h2>
          <ul class="drinks">
            {egne.map((e) => {
              const m = manglerTil({ id: e.id, navn: e.navn, egen: e }, mine);
              const navne = [...m.kendte.map(vareNavn), ...m.ukendte];
              return (
                <li key={e.id}>
                  <a href={`#/egen/${e.id}`}>
                    <strong>{e.navn}</strong>
                    <span class="lille">{navne.length ? `Du mangler ${opremsning(navne)}` : 'Kan laves nu'}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p class="lille daempet mellemrum">Varer, der ikke findes i barskabet, står altid som manglende.</p>
        </section>
      )}
      <a class="knap sekundaer stor" href="#/claude/spoerg?oenske=skab">
        Spørg Claude, hvad du ellers kan lave
      </a>
      {!harShaker && <p class="kort">Ingen shaker? Et syltetøjsglas med tætsluttende låg kan det samme, bare ikke med varm kaffe.</p>}
    </>
  );
}

function Indkoeb() {
  const t = useTilstand();
  const [egen, saetEgen] = useState('');
  const [koebte, saetKoebte] = useState<{ id: string; post: IndkoebPost; foer?: SkabPost }[]>([]);
  const sidst = koebte.at(-1);
  const sidsteTryk = useRef(0);
  const [besked, saetBesked] = useState('');
  const poster = Object.entries(t.indkoeb).sort((a, b) => a[1].navn.localeCompare(b[1].navn, 'da'));
  const grupper = ([['flaske', 'Flasker'], ['frisk', 'Friskvarer'], ['basis', 'Basisvarer'], ['andet', 'Andet']] as const)
    .map(([g, navn]) => [navn, poster.filter(([, p]) => p.gruppe === g)] as const)
    .filter(([, p]) => p.length);

  const koebt = (id: string, post: IndkoebPost) => {
    // Listen rykker op, når en vare forsvinder. Et dobbelttryk må ikke købe den næste.
    if (Date.now() - sidsteTryk.current < 350) return;
    sidsteTryk.current = Date.now();
    saetKoebte([...koebte, { id, post, foer: post.vare ? t.skab[post.vare] : undefined }]);
    void gem({ indkoeb: { [id]: undefined }, ...(post.vare && { skab: { [post.vare]: { status: 'har', rettet: nu() } }, indstillinger: { skabStartet: true } }) });
  };
  const del = async () => {
    const text = grupper.map(([navn, p]) => `${navn}\n${p.map(([, x]) => `- ${x.navn}${x.maengde ? ` (${x.maengde})` : ''}`).join('\n')}`).join('\n\n');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Indkøbsliste', text });
        return;
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    saetBesked((await kopier(text)) ? 'Listen er kopieret.' : 'Listen kunne ikke deles fra denne browser.');
  };

  return (
    <main class={sidst && 'medbjaelke'}>
      <Tilbage til="#/barskab" navn="Mit barskab" />
      <Scene navn="hund" />
      <h1>Indkøbsliste</h1>
      {listeForaeldet(t) && <ForaeldetListe />}
      {!poster.length && <p class="intro">Listen er tom. Vælg, hvad du vil lave, eller skriv varerne selv.</p>}
      {!poster.length && (
        <a class="knap stor" href="#/barskab/plan">
          Vælg drinks
        </a>
      )}
      {sidst && (
        <div class="kort fortryd fastfortryd" role="status">
          <span>{sidst.post.vare ? `${sidst.post.navn} er flyttet til barskabet.` : `${sidst.post.navn} er købt.`}</span>
          <button
            class="knap sekundaer"
            onClick={() => {
              if (Date.now() - sidsteTryk.current < 350) return;
              sidsteTryk.current = Date.now();
              void gem({ indkoeb: { [sidst.id]: sidst.post }, ...(sidst.post.vare && { skab: { [sidst.post.vare]: sidst.foer } }) });
              saetKoebte(koebte.slice(0, -1));
            }}
          >
            Fortryd
          </button>
        </div>
      )}
      {grupper.map(([navn, p]) => (
        <section key={navn}>
          <h2>{navn}</h2>
          <div class="tjekliste">
            {p.map(([id, x]) => (
              <label key={id}>
                <input type="checkbox" checked={false} onChange={(e) => {
                    e.currentTarget.checked = false;
                    koebt(id, x);
                  }} />
                <span>
                  {x.navn}
                  {x.maengde && <span class="lille daempet maengde">{x.maengde}</span>}
                </span>
              </label>
            ))}
          </div>
        </section>
      ))}
      <form
        class="tilfoej"
        onSubmit={(e) => {
          e.preventDefault();
          const navn = egen.trim();
          if (!navn) return;
          void gem({ indkoeb: { [nytId()]: { navn, gruppe: 'andet', rettet: nu() } } });
          saetEgen('');
        }}
      >
        <input aria-label="Tilføj egen vare" placeholder="Tilføj egen vare" maxLength={80} value={egen} onInput={(e) => saetEgen(e.currentTarget.value)} />
        <button class="knap sekundaer">Tilføj</button>
      </form>
      {poster.length > 0 && (
        <button class="knap stor" onClick={del}>
          Del listen
        </button>
      )}
      {besked && <p role="status">{besked}</p>}
    </main>
  );
}
