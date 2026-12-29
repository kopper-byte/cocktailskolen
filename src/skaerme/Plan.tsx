import type { IndkoebPost } from '../data/db';
import { useState } from 'preact/hooks';
import { gem, har, nu, nytId, tilstand, useTilstand } from '../data/tilstand';
import { mettesDrinks } from '../indhold/mette';
import { findOpskrift, opskrifter, standard, standardVersion } from '../indhold/opskrifter';
import type { Opskrift, VersionId } from '../indhold/typer';
import { findSkabsvare } from '../indhold/skab';
import { Tilbage } from '../komponenter/smaating';
import { DrinkTegning } from '../komponenter/DrinkTegning';
import { laengsteOrd } from '../komponenter/Plakatnavn';
import { MetteScene, Scene } from '../komponenter/Scene';
import { Ikon } from '../komponenter/tegninger';
import { opremsning, status, vareNavn } from '../logik/barskab';
import { maengder } from '../logik/maengder';
import { planlaeg, type Koeb, type Planlagt } from '../logik/plan';

const smaat = (s: string) => s.toLocaleLowerCase('da');
/** Nøglen til en vare, der allerede står på listen. */
const findPost = (k: Koeb, liste: Record<string, IndkoebPost>) =>
  k.vare ? (k.vare in liste ? k.vare : undefined) : Object.keys(liste).find((id) => smaat(liste[id]!.navn) === smaat(k.navn));
const erPaa = (k: Koeb, liste: Record<string, IndkoebPost>) => {
  const id = findPost(k, liste);
  return id !== undefined && (!k.maengde || liste[id]!.maengde === k.maengde);
};
/** Lægger varer på indkøbslisten eller retter mængden, hvis de står der i forvejen. */
const laegPaa = (koeb: Koeb[], liste: Record<string, IndkoebPost>, plan?: boolean) =>
  gem({
    indkoeb: Object.fromEntries(
      koeb
        .filter((k) => !erPaa(k, liste))
        .map((k) => [findPost(k, liste) ?? k.vare ?? nytId(), { navn: k.navn, gruppe: k.gruppe, ...(k.vare && { vare: k.vare }), ...(k.maengde && { maengde: k.maengde }), ...((findPost(k, liste) ? liste[findPost(k, liste)!]!.plan : plan) && { plan: true as const }), rettet: nu() }]),
    ),
    ...(plan && tilstand().indstillinger.planLagt === '' && { indstillinger: { planLagt: aftryk(tilstand()) } }),
  });

const FRI = '~alkoholfri';
/** Vælges den alkoholfri udgave af en drink med alkohol, får den sin egen nøgle, så listen ikke fyldes med spiritus. */
export const planNoegle = (o: Opskrift, v: VersionId) => (v === 'alkoholfri' && standardVersion(o) !== 'alkoholfri' ? o.id + FRI : o.id);
/** Opskriften bag en nøgle i planen. */
export function planOpskrift(id: string): Opskrift | undefined {
  if (!id.endsWith(FRI)) return findOpskrift(id);
  const o = findOpskrift(id.slice(0, -FRI.length));
  return o?.versioner.alkoholfri && { ...o, navn: `${o.navn} uden alkohol`, versioner: { alkoholfri: o.versioner.alkoholfri }, pynt: [], udskiftninger: [] };
}
/** Valgte drinks, der stadig findes. */
export const valgteIds = (plan: Record<string, number>, egne: Record<string, unknown>) => Object.keys(plan).filter((id) => planOpskrift(id) || Object.hasOwn(egne, id));
const saetAntal = (id: string, n: number) => {
  const plan = { ...tilstand().indstillinger.plan };
  if (n > 0) plan[id] = Math.min(n, 24);
  else delete plan[id];
  return gem({ indstillinger: { plan } });
};

export function Valgknap({ id, navn }: { id: string; navn: string }) {
  const valgt = id in useTilstand().indstillinger.plan;
  return (
    <button class="valgknap" aria-pressed={valgt} aria-label={`Vælg ${navn} til indkøb`} onClick={() => saetAntal(id, valgt ? 0 : 1)}>
      <span>{valgt && <Ikon navn="flueben" str={22} />}</span>
    </button>
  );
}

function ListeKnap({ koeb, til, plan }: { koeb: Koeb[]; til: string; plan?: boolean }) {
  const { indkoeb } = useTilstand();
  return koeb.every((k) => erPaa(k, indkoeb)) ? (
    <a class="knap sekundaer" href="#/barskab/indkoeb">
      På listen. Se indkøbslisten
    </a>
  ) : (
    <button class="knap sekundaer" aria-label={`Læg på indkøbsliste: ${til}`} onClick={() => laegPaa(koeb, indkoeb, plan)}>
      Læg på indkøbsliste
    </button>
  );
}

const sorteret = [...opskrifter].sort((a, b) => a.navn.localeCompare(b.navn, 'da'));

/** Alt, planen kan regne ud af det valgte og barskabet. */
function beregnPlan(t: ReturnType<typeof tilstand>) {
  const { plan } = t.indstillinger;
  const mine = har(t.skab);
  const alle: Planlagt[] = [
    ...sorteret.map((o) => ({ id: o.id, navn: o.navn, opskrift: o })),
    ...Object.keys(plan).filter((id) => id.endsWith(FRI)).flatMap((id) => planOpskrift(id) ?? []).map((o) => ({ id: o.id + FRI, navn: o.navn, opskrift: o })),
    ...Object.values(t.opskrifter).map((e) => ({ id: e.id, navn: e.navn, egen: e })),
  ];
  const valgte = alle.filter((d) => d.id in plan);
  const raa = planlaeg(valgte, mine);
  const efter = new Set([...mine, ...raa.flatMap((k) => k.vare ?? [])]);
  const maal = maengder(valgte.map((drink) => ({ drink, antal: plan[drink.id]! })), efter);
  const koeb: Koeb[] = raa.map((k) => ({ ...k, maengde: maal.get(k.vare ?? smaat(k.navn)) }));
  const haves = [...maal].filter(([id]) => mine.has(id));
  const pynt: Koeb[] = [...new Set(valgte.flatMap((d) => (d.opskrift ? status(d.opskrift, efter).undvaeres : [])))]
    .map((id) => findSkabsvare(id)!)
    .filter((v) => (v.gruppe === 'pynt' || v.gruppe === 'frisk') && !efter.has(v.id))
    .map((v) => ({ vare: v.id, navn: v.navn.replace(' (valgfrit)', ''), gruppe: v.gruppe === 'frisk' ? 'frisk' : 'andet', til: [] }));
  return { alle, valgte, koeb, haves, pynt, efter };
}

const aftryk = (t: ReturnType<typeof tilstand>) => JSON.stringify(valgteIds(t.indstillinger.plan, t.opskrifter).sort().map((id) => [id, t.indstillinger.plan[id]]));
/** Er valget ændret, siden listen blev lavet? */
export const listeForaeldet = (t: ReturnType<typeof tilstand>) =>
  t.indstillinger.planLagt !== '' && t.indstillinger.planLagt !== aftryk(t) && (valgteIds(t.indstillinger.plan, t.opskrifter).length > 0 || Object.values(t.indkoeb).some((p) => p.plan));

/** Får indkøbslisten til at passe med planen. Varer, brugeren selv har lagt på, bliver stående. */
export function opdaterListe() {
  const t = tilstand();
  const { koeb, haves, pynt } = beregnPlan(t);
  const ud: Record<string, IndkoebPost | undefined> = {};
  const brugt = new Set<string>();
  for (const k of koeb) {
    const id = findPost(k, t.indkoeb) ?? k.vare ?? nytId();
    brugt.add(id);
    const foer = t.indkoeb[id];
    if (!foer || foer.maengde !== k.maengde) ud[id] = { navn: k.navn, gruppe: k.gruppe, ...(k.vare && { vare: k.vare }), ...(k.maengde && { maengde: k.maengde }), ...((!foer || foer.plan) && { plan: true as const }), rettet: nu() };
  }
  const maalHaves = new Map(haves);
  const erPynt = new Set(pynt.map((k) => k.vare));
  for (const [id, p] of Object.entries(t.indkoeb)) {
    if (brugt.has(id) || !(p.plan || p.maengde)) continue;
    const m = maalHaves.get(id);
    if (m) ud[id] = { ...p, maengde: m, rettet: nu() };
    else if (p.plan && !erPynt.has(id)) ud[id] = undefined;
    else if (p.maengde) {
      const { maengde: _, ...rest } = p;
      ud[id] = { ...rest, rettet: nu() };
    }
  }
  return gem({ indkoeb: ud, indstillinger: { planLagt: valgteIds(t.indstillinger.plan, t.opskrifter).length ? aftryk(t) : '' } });
}

export function Planlaeg({ fra }: { fra: string | null }) {
  const t = useTilstand();
  const { plan } = t.indstillinger;
  const [ryddet, saetRyddet] = useState<Record<string, number> | null>(null);
  const { alle, valgte, koeb, haves, pynt, efter } = beregnPlan(t);
  const foraeldet = listeForaeldet(t);
  const erstattet = valgte.flatMap((d) => (d.opskrift ? status(d.opskrift, efter).erstattet.map((e) => `${d.navn} laves med ${vareNavn(e.til)} i stedet for ${vareNavn(e.fra)}.`) : []));
  const grupper = ([['flaske', 'Flasker'], ['frisk', 'Friskvarer'], ['basis', 'Basisvarer'], ['andet', 'Andet']] as const)
    .map(([g, navn]) => [navn, koeb.filter((k) => k.gruppe === g)] as const)
    .filter(([, k]) => k.length);

  return (
    <main>
      {fra === 'opskrifter' ? <Tilbage til="#/opskrifter" navn="Opskrifter" /> : <Tilbage til="#/barskab" navn="Mit barskab" />}
      <Scene navn="hund" />
      <h1>Hvad vil du lave?</h1>
      <p class="intro">Vælg så mange drinks, du vil. Indkøbslisten kommer nedenunder.</p>
      {!t.indstillinger.skabStartet && !Object.keys(t.skab).length && (
        <p class="kort">
          Barskabet er tomt, så alt står som manglende. <a class="knap sekundaer mellemrum" href="#/barskab/start">Fortæl, hvad du har</a>
        </p>
      )}
      {ryddet && !valgte.length && (
        <div class="kort fortryd" role="status">
          <span>Valget er ryddet.</span>
          <button class="knap sekundaer" onClick={() => { void gem({ indstillinger: { plan: ryddet } }); saetRyddet(null); }}>
            Fortryd
          </button>
        </div>
      )}
      {foraeldet && !valgte.length && <ForaeldetListe />}
      <div class="chips" role="group" aria-label="Vælg drinks">
        {alle.map((d) => (
          <button key={d.id} class="chip" aria-pressed={d.id in plan} onClick={() => saetAntal(d.id, d.id in plan ? 0 : 1)}>
            {d.navn}
          </button>
        ))}
      </div>
      {valgte.length > 0 && (
        <>
          <section class="hylde">
            <h2>Hvor mange?</h2>
            <p class="lille daempet">Tryk på navnet ovenfor for at fjerne en drink.</p>
            <ul>
              {valgte.map((d) => {
                const n = plan[d.id]!;
                return (
                  <li key={d.id}>
                    <span class="plannavn">
                      {d.navn}
                      {d.opskrift?.familie === 'Kande' && <span class="lille daempet"> · hele kander</span>}
                    </span>
                    <span class="taeller" role="group" aria-label={`Antal ${d.navn}`}>
                      <button aria-label={`Færre ${d.navn}`} disabled={n <= 1} onClick={() => saetAntal(d.id, n - 1)}>
                        <Ikon navn="minus" />
                      </button>
                      <output>{n}</output>
                      <button aria-label={`Flere ${d.navn}`} disabled={n >= 24} onClick={() => saetAntal(d.id, n + 1)}>
                        <Ikon navn="plus" />
                      </button>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
          <section>
            <h2>{koeb.length ? `Du mangler ${koeb.length} ting` : 'Du mangler ingenting'}</h2>
            {!koeb.length && <p>Alt til de valgte drinks står i barskabet. Se mængderne nedenfor.</p>}
            {grupper.map(([navn, g]) => (
              <div key={navn} class="hylde planhylde">
                <h3>{navn}</h3>
                <ul>
                  {g.map((k) => (
                    <li key={k.vare ?? k.navn}>
                      <span>
                        <strong>{k.navn}</strong>
                        {k.maengde && <span>{k.maengde}</span>}
                        <span class="lille daempet">Til {opremsning(k.til)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {erstattet.map((e) => (
              <p key={e} class="lille accent mellemrum">
                {e}
              </p>
            ))}
            {foraeldet ? (
              <ForaeldetListe />
            ) : (
              koeb.length > 0 &&
              (koeb.every((k) => erPaa(k, t.indkoeb)) ? (
                <a class="knap stor" href="#/barskab/indkoeb">
                  På listen. Se indkøbslisten
                </a>
              ) : (
                <button class="knap stor" onClick={opdaterListe}>
                  Læg det hele på indkøbslisten
                </button>
              ))
            )}
          </section>
          {haves.length > 0 && (
            <section class="hylde planhylde">
              <h2>Har du nok af det her?</h2>
              <p class="lille daempet">Det står i barskabet, men appen ved ikke, hvor meget der er tilbage.</p>
              <ul>
                {haves.map(([id, m]) => (
                  <li key={id}>
                    <span>
                      <strong>{findSkabsvare(id)!.navn}</strong>
                      <span>
                        {m}
                        {t.skab[id]?.status === 'naesten' && ' (næsten tom)'}
                      </span>
                    </span>
                    {t.skab[id]?.status === 'naesten' && <ListeKnap plan til={findSkabsvare(id)!.navn} koeb={[somKoeb(id, m)]} />}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {pynt.length > 0 && (
            <section>
              <h2>Rart at have</h2>
              <p>{opremsning(pynt.map((k) => (k.vare ? vareNavn(k.vare).replace(' (valgfrit)', '') : k.navn))).replace(/^./, (c) => c.toLocaleUpperCase('da'))}. Det er pynt eller valgfrit og kan undværes.</p>
              <ListeKnap plan koeb={pynt} til="pynt" />
            </section>
          )}
          <p class="lille daempet mellemrum">Mængderne er cirka og følger den udgave, der vises først på opskriften. Køb lidt ekstra citrus og rigeligt med is.</p>
          <button class="knap sekundaer mellemrum" onClick={() => { saetRyddet(plan); void gem({ indstillinger: { plan: {} } }); }}>
            Ryd valget
          </button>
        </>
      )}
    </main>
  );
}

export function ForaeldetListe() {
  return (
    <div class="kort advarsel" role="status">
      <p>Du har ændret, hvad du vil lave. Indkøbslisten følger stadig det gamle valg.</p>
      <button class="knap stor" onClick={opdaterListe}>
        Opdatér indkøbslisten
      </button>
    </div>
  );
}

function somKoeb(id: string, maengde: string): Koeb {
  const v = findSkabsvare(id)!;
  return { vare: id, navn: v.navn, gruppe: v.gruppe === 'flaske' || v.gruppe === 'frisk' || v.gruppe === 'basis' ? v.gruppe : 'andet', til: [], maengde };
}

export function Mette({ fra }: { fra: string | null }) {
  const t = useTilstand();
  const mine = har(t.skab);
  const alle = mettesDrinks.map((m) => {
    const o = findOpskrift(m.id)!;
    return { ...m, o, s: status(o, mine) };
  });
  const kan = alle.filter((x) => !x.s.mangler.length);
  const ikke = alle.filter((x) => x.s.mangler.length).sort((a, b) => Number(!!a.gaet) - Number(!!b.gaet) || a.s.mangler.length - b.s.mangler.length);
  const kort = (x: (typeof alle)[number]) => (
    <li key={x.id}>
      <a href={`#/opskrifter/${x.id}`} class="raekke">
        <DrinkTegning id={x.o.id} version={standard(x.o)} />
        <span>
          <strong style={`--tegn:${laengsteOrd(x.o.navn)}`}>{x.o.navn}</strong>
          <span class="lille">{x.tekst}</span>
          {x.gaet && <span class="lille daempet">Et gæt ud fra resten. Smag en lille tår først.</span>}
          {x.s.mangler.length > 0 && <span class="lille accent">Mangler {opremsning(x.s.mangler.map(vareNavn))}</span>}
        </span>
      </a>
      {x.s.mangler.length > 0 && <ListeKnap koeb={planlaeg([{ id: x.id, navn: x.o.navn, opskrift: x.o }], mine)} til={`varer til ${x.o.navn}`} />}
    </li>
  );
  return (
    <main>
      {fra === 'opskrifter' ? <Tilbage til="#/opskrifter" navn="Opskrifter" /> : <Tilbage til="#/barskab" navn="Mit barskab" />}
      <MetteScene id="hugo-spritz" version={standard(findOpskrift('hugo-spritz')!)} />
      <h1>Til Mette</h1>
      <p class="intro">Mildt og sødt, med bobler, sodavand eller fløde.</p>
      {kan.length > 0 ? (
        <div class="kort overblik">
          <strong>Lav en {kan[0]!.o.navn}</strong>
          <p>Du har det, der skal til.</p>
          <a class="knap" href={`#/opskrifter/${kan[0]!.id}`}>
            Se opskriften
          </a>
        </div>
      ) : (
        <p class="kort">Der er ikke til nogen af dem endnu. Begynd med {ikke[0]!.o.navn}.</p>
      )}
      {kan.length > 1 && (
        <section>
          <h2>Kan også laves nu</h2>
          <ul class="liste mettes">{kan.slice(1).map(kort)}</ul>
        </section>
      )}
      {ikke.length > 0 && (
        <section>
          <h2>Mangler lidt</h2>
          <ul class="liste mettes">{ikke.map(kort)}</ul>
        </section>
      )}
      <section>
        <h2>Noget nyt</h2>
        <p>Claude kan foreslå noget i samme stil ud fra det, du har i skabet. Navnet bliver ikke sendt med.</p>
        <a class="knap sekundaer" href="#/claude/spoerg?oenske=skab&stil=mild">
          Spørg Claude
        </a>
      </section>
    </main>
  );
}
