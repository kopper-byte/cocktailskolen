import { useEffect, useRef, useState } from 'preact/hooks';
import { SMAGE } from '../data/db';
import { find, gem, har, nu, nytId, tilstand, useTilstand } from '../data/tilstand';
import { tilVersion, type OpskriftUdkast } from '../indhold/egne';
import { findOpskrift, opskrifter, standard } from '../indhold/opskrifter';
import { findSkabsvare, tilSkab } from '../indhold/skab';
import { mettesOenske } from '../indhold/mette';
import { MaalListe } from '../komponenter/MaalListe';
import { Felt, Tilbage, kopier, useOnline } from '../komponenter/smaating';
import { glasNavn, metodeNavn } from '../komponenter/tegninger';
import { opremsning, vareNavn } from '../logik/barskab';
import { beregnVersion } from '../logik/beregner';
import { MAX_TEGN, bygBesked, claudeAdresse, findDublet, laesSvar, ledigtNavn, svarIgen, type Fundet, type Laest } from '../logik/claude';
import { tal, visMaal } from '../logik/skalering';
import { glem, useHusket } from '../komponenter/husk';
import type { Rute } from '../rute';
import { saetKladde } from './Egen';

const smage = SMAGE;
type OenskeId = 'skab' | 'variant' | 'alkoholfri' | 'ret' | 'fri';
const oensker: [OenskeId, string][] = [
  ['skab', 'Noget med det, jeg har'],
  ['variant', 'En variant af en drink'],
  ['alkoholfri', 'Noget friskt uden alkohol'],
  ['ret', 'Ret min drink'],
  ['fri', 'Skriv selv'],
];

/** Opskriften som én linje tekst til beskeden. */
function somTekst(id: string): string | undefined {
  const o = findOpskrift(id);
  const e = find(tilstand().opskrifter, id);
  const v = o ? (o.versioner.skole ?? standard(o)) : e && tilVersion(e);
  if (!v) return undefined;
  return `${(o ?? e)!.navn}: ${v.ingredienser.map((i) => { const m = visMaal(i, 1, v.metode); return `${m.maal} ${m.navn}${i.valgfri ? ' (valgfri)' : ''}`; }).join(', ')}. ${metodeNavn[v.metode]}.`;
}

export function Spoerg({ rute }: { rute: Rute }) {
  const t = useTilstand();
  const online = useOnline();
  const oensket = rute.valg.get('o') ?? '';
  const fra = findOpskrift(oensket) || find(t.opskrifter, oensket) ? oensket : '';
  const start = rute.valg.get('oenske') as OenskeId | null;
  const [id, saetId] = useState<OenskeId>(start && oensker.some(([o]) => o === start) ? start : fra ? 'variant' : 'skab');
  const [drink, saetDrink] = useState(fra || 'daiquiri');
  const form = `spoerg:${rute.valg.get('stil') ?? ''}:${fra}`;
  const [fri, saetFri] = useHusket(form, 'fri', rute.valg.get('stil') === 'mild' ? mettesOenske : '');
  const [medNoter, saetMedNoter] = useState(false);
  const [medSkab, saetMedSkab] = useState(true);
  const [undgaa, saetUndgaa] = useState(t.indstillinger.undgaa);
  const [sendt, saetSendt] = useState<'kopieret' | 'ikke-kopieret' | null>(null);

  const brugerDrink = id === 'variant' || id === 'ret';
  const navn = findOpskrift(drink)?.navn ?? find(t.opskrifter, drink)?.navn;
  const grund: Record<OenskeId, string> = {
    skab: 'Foreslå noget, jeg kan lave med det, jeg har. Sig tydeligt, hvis der mangler noget.',
    variant: `Lav en variant af ${navn}. Byt helst kun én ting, og forklar hvorfor.`,
    alkoholfri: 'Noget friskt helt uden alkohol. Det må gerne have syre og lidt bid.',
    ret: `Hjælp mig med at rette min ${navn}.`,
    fri: '',
  };
  const besked = bygBesked({
    oensker: [grund[id], fri.trim()].filter(Boolean).join(' '),
    opskrift: brugerDrink ? somTekst(drink) : undefined,
    skab: medSkab ? Object.keys(t.skab).filter((v) => ['flaske', 'frisk', 'basis'].includes(findSkabsvare(v)?.gruppe ?? '')).map(vareNavn) : [],
    smag: t.indstillinger.smag,
    undgaa,
    noter: medNoter
      ? Object.values(t.logbog)
          .sort((a, b) => b.dato.localeCompare(a.dato))
          .slice(0, 8)
          .map((l) => [`${l.navn}, ${l.stjerner} af 5`, l.noter, l.aendringer && `Ændret: ${l.aendringer}`].filter(Boolean).join('. '))
      : [],
  });
  const klar = id !== 'fri' || fri.trim().length > 0;

  // Linket åbner selv Claude. Et vindue, der åbnes efter kopieringen, bliver spærret i Safari.
  const send = async () => {
    const ok = await kopier(besked);
    saetSendt(ok ? 'kopieret' : 'ikke-kopieret');
    void gem({ indstillinger: { ventClaude: Date.now(), undgaa: undgaa.trim() } });
    glem(form);
  };

  return (
    <main>
      <Tilbage til={fra ? `#/${findOpskrift(fra) ? 'opskrifter' : 'egen'}/${fra}` : '#/opskrifter'} navn="Tilbage" />
      <h1>Spørg Claude</h1>
      <p class="intro">Appen skriver beskeden. Du sender den fra din egen Claude-konto.</p>
      <section>
        <h2>Hvad vil du have?</h2>
        <div class="chips">
          {oensker.map(([o, tekst]) => (
            <button key={o} class="chip" aria-pressed={id === o} onClick={() => saetId(o)}>
              {tekst}
            </button>
          ))}
        </div>
        {brugerDrink && (
          <Felt navn="Hvilken drink?">
            <select value={drink} onChange={(e) => saetDrink(e.currentTarget.value)}>
              {opskrifter.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.navn}
                </option>
              ))}
              {Object.values(t.opskrifter).map((o) => (
                <option key={o.id} value={o.id}>
                  {o.navn} (din egen)
                </option>
              ))}
            </select>
          </Felt>
        )}
        <Felt navn={id === 'ret' ? 'Hvad er der galt?' : id === 'fri' ? 'Dit ønske' : 'Vil du tilføje noget?'}>
          <textarea rows={3} maxLength={500} value={fri} onInput={(e) => saetFri(e.currentTarget.value)} />
        </Felt>
        <Felt navn="Må ikke være i" hjaelp="Fx nødder, æg eller citrus. Claude kan tage fejl. Ved allergi skal du selv kontrollere hver ingrediens.">
          <input maxLength={200} value={undgaa} onInput={(e) => saetUndgaa(e.currentTarget.value)} onBlur={() => gem({ indstillinger: { undgaa: undgaa.trim() } })} />
        </Felt>
      </section>
      <section>
        <h2>Jeg kan lide</h2>
        <div class="chips">
          {smage.map((s) => {
            const til = t.indstillinger.smag.includes(s);
            return (
              <button key={s} class="chip" aria-pressed={til} onClick={() => gem({ indstillinger: { smag: til ? t.indstillinger.smag.filter((x) => x !== s) : [...t.indstillinger.smag, s] } })}>
                {s}
              </button>
            );
          })}
        </div>
        <div class="tjekliste">
          <label>
            <input type="checkbox" checked={medSkab} onChange={() => saetMedSkab(!medSkab)} />
            <span>Fortæl, hvad jeg har i barskabet</span>
          </label>
          <label>
            <input type="checkbox" checked={medNoter} onChange={() => saetMedNoter(!medNoter)} />
            <span>Tag mine seneste noter fra logbogen med</span>
          </label>
        </div>
      </section>
      <section>
        <h2>Det bliver sendt</h2>
        <textarea class="besked-tekst" readOnly rows={8} value={besked} aria-label="Beskeden til Claude" onFocus={(e) => e.currentTarget.select()} />
        <p class="lille daempet">
          {besked.length} af højst {MAX_TEGN} tegn.
        </p>
      </section>
      {online && klar ? (
        <a class="knap stor" href={claudeAdresse(besked)} target="_blank" rel="noopener noreferrer" onClick={() => void send()}>
          Kopiér og åbn Claude
        </a>
      ) : (
        <button class="knap stor" disabled>
          Kopiér og åbn Claude
        </button>
      )}
      {!online && <p class="mellemrum">Du er offline, og Claude kræver net. Du kan stadig hente en opskrift, du allerede har kopieret.</p>}
      {online && !klar && <p class="mellemrum daempet">Skriv først, hvad du ønsker.</p>}
      <p class="mellemrum">Er feltet tomt? Hold fingeren nede, og sæt ind.</p>
      {sendt === 'ikke-kopieret' && <p class="kort" role="alert">Browseren ville ikke kopiere beskeden. Tryk i feltet ovenfor, og kopiér den selv.</p>}
      <p class="lille daempet">Når Claude har svaret: Tryk på kopiér ved kodeblokken, og kom tilbage hertil.</p>
      <a class="knap sekundaer mellemrum" href="#/claude/hent">
        Hent fra Claude
      </a>
    </main>
  );
}

// Tekst, der er læst, før skærmen "Hent fra Claude" vises.
let medbragt: string | null = null;

async function laesUdklip(): Promise<string | null> {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return null; // afvist eller ikke understøttet: vis et tekstfelt i stedet
  }
}

/** Kortet, der dukker op, når brugeren kommer tilbage fra Claude. */
export function ClaudeKort() {
  const t = useTilstand();
  const [, tegn] = useState(0);
  useEffect(() => {
    const f = () => tegn((n) => n + 1);
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);
  const vent = t.indstillinger.ventClaude;
  const siden = Date.now() - vent;
  // Vis det først efter et par sekunder, så det ikke blinker frem, mens Claude åbner, og aldrig efter et døgn.
  if (!vent || siden < 3000 || siden > 86_400_000 || document.visibilityState !== 'visible') return null;
  const luk = () => gem({ indstillinger: { ventClaude: 0 } });
  return (
    <div class="besked claudekort" role="status">
      <span>Har du en opskrift med?</span>
      <span>
        <button
          class="knap"
          onClick={async () => {
            medbragt = await laesUdklip();
            void luk();
            location.hash = `#/claude/hent?t=${Date.now()}`;
          }}
        >
          Sæt ind
        </button>
        <button class="knap sekundaer" onClick={luk}>
          Nej
        </button>
      </span>
    </div>
  );
}

/** Henter tekst, som service workeren tog imod fra telefonens delefunktion. */
async function hentDelt(): Promise<string | null> {
  if (!('caches' in window)) return null;
  const c = await caches.open('delt-tekst');
  const svar = await c.match('./delt');
  await c.delete('./delt');
  return svar ? svar.text() : null;
}

export function Hent({ rute }: { rute: Rute }) {
  const [tekst, saetTekst] = useState('');
  const [felt, saetFelt] = useState(false);
  const [laest, saetLaest] = useState<Laest | null>(null);
  const [kopieret, saetKopieret] = useState(false);
  const [ikkeKopieret, saetIkkeKopieret] = useState(false);
  const [behandlet, saetBehandlet] = useState<Record<number, string>>({});

  const laes = (t: string) => {
    saetTekst(t);
    saetBehandlet({});
    saetKopieret(false);
    const r = laesSvar(t);
    saetLaest(r);
    if (!r.ok) saetFelt(true);
  };
  useEffect(() => {
    if (rute.valg.has('delt')) {
      hentDelt().then((d) => (d === null ? saetFelt(true) : laes(d)), () => saetFelt(true));
    } else if (rute.valg.has('t')) {
      if (medbragt === null) saetFelt(true);
      else laes(medbragt);
      medbragt = null;
    }
  }, []);

  const tomt = laest && !laest.ok && !tekst.trim();
  return (
    <main>
      <Tilbage til="#/opskrifter" navn="Opskrifter" />
      <h1>Hent fra Claude</h1>
      {!laest?.ok && (
        <>
          <p class="intro">Tryk på kopiér ved kodeblokken i Claudes svar. Kom så tilbage, og sæt den ind her. Virker også uden net.</p>
          <button
            class="knap stor"
            onClick={async () => {
              const t = await laesUdklip();
              if (t === null) saetFelt(true);
              else laes(t);
            }}
          >
            Sæt ind fra udklipsholderen
          </button>
        </>
      )}
      {laest && !laest.ok && (
        <div class="kort" role="alert">
          <strong>Det gik ikke.</strong>
          <p>{laest.fejl}</p>
          {!tomt && !laest.egenBesked && (
            <button class="knap sekundaer" onClick={async () => { const ok = await kopier(svarIgen(laest.fejl)); saetKopieret(ok); saetIkkeKopieret(!ok); }}>
              {kopieret ? 'Kopieret. Sæt den ind i Claude' : 'Kopiér: "Svar igen i det aftalte format"'}
            </button>
          )}
          {ikkeKopieret && (
            <>
              <p role="status">Telefonen lod ikke appen kopiere. Kopiér teksten her selv:</p>
              <textarea class="besked-tekst" readOnly rows={5} value={svarIgen(laest.fejl)} aria-label="Besked til Claude" onFocus={(e) => e.currentTarget.select()} />
            </>
          )}
        </div>
      )}
      {!laest?.ok &&
        (felt ? (
          <>
            <Felt navn="Eller sæt teksten ind her" hjaelp="Hold fingeren nede i feltet, og vælg Sæt ind.">
              <textarea rows={7} value={tekst} onInput={(e) => saetTekst(e.currentTarget.value)} />
            </Felt>
            <button class="knap" disabled={!tekst.trim()} onClick={() => laes(tekst)}>
              Læs teksten
            </button>
          </>
        ) : (
          <button class="knap sekundaer mellemrum" onClick={() => saetFelt(true)}>
            Vis et tekstfelt i stedet
          </button>
        ))}
      {laest?.ok && (
        <>
          <p class="intro">Intet er gemt endnu. Kig den igennem først.</p>
          {laest.opskrifter.map((f, i) =>
            behandlet[i] !== undefined ? (
              <p key={i} class="kort" role="status">
                {behandlet[i]}
              </p>
            ) : (
              <Forhaandsvisning key={i} f={f} faerdig={(b) => saetBehandlet({ ...behandlet, [i]: b })} />
            ),
          )}
          <a class="knap sekundaer mellemrum" href="#/opskrifter">
            Til opskrifterne
          </a>
        </>
      )}
    </main>
  );
}

export function KildeLinje({ kilde, type }: { kilde: string | null; type: OpskriftUdkast['type'] }) {
  return (
    <p class="lille">
      {type === 'kendt' ? 'Claude kalder den en kendt opskrift.' : 'Claudes eget forslag.'}{' '}
      {kilde ? (
        <a href={kilde} target="_blank" rel="noopener noreferrer nofollow" class="kildelink">
          Kilde, som Claude angiver: {new URL(kilde).hostname}
        </a>
      ) : (
        'Ingen kilde angivet.'
      )}
    </p>
  );
}

export function manglerIndkoeb(u: OpskriftUdkast, mine: ReadonlySet<string>): string[] {
  const m = u.ingredienser.filter((i) => !i.valgfri).flatMap((i) => {
    if (!i.vare) return [i.navn];
    const s = tilSkab(i.vare);
    return s === null || mine.has(s) ? [] : [findSkabsvare(s) ? vareNavn(s) : i.navn];
  });
  return [...new Set(m)];
}

function Forhaandsvisning({ f, faerdig }: { f: Fundet; faerdig: (besked: string) => void }) {
  const t = useTilstand();
  const u = f.udkast;
  const v = tilVersion(u);
  const r = beregnVersion(v);
  const egne = Object.values(t.opskrifter);
  const dublet = findDublet(u.navn, opskrifter.map((o) => o.navn), egne);
  const mangler = manglerIndkoeb(u, har(t.skab));

  const [fejl, saetFejl] = useState('');
  const gemmer = useRef(false);
  const gemSom = async (navn: string, id = nytId()) => {
    if (gemmer.current) return;
    gemmer.current = true;
    const gammel = find(t.opskrifter, id);
    const ok = await gem({
      opskrifter: { [id]: { ...u, navn, id, oprindelse: 'claude', verificeret: false, afproevet: false, oprettet: gammel?.oprettet ?? nu(), rettet: nu() } },
    });
    gemmer.current = false;
    if (ok) faerdig(`${navn} er gemt under Opskrifter.`);
    else saetFejl(`${navn} kunne ikke gemmes. Telefonen mangler måske plads. Udkastet er her stadig.`);
  };
  const variant = ledigtNavn(u.navn, [...opskrifter.map((o) => o.navn), ...egne.map((e) => e.navn)]);

  return (
    <article class="forhaand">
      <h2>{u.navn}</h2>
      {fejl && (
        <p class="kort advarsel" role="alert">
          {fejl}
        </p>
      )}
      <p class="maerke">Fra Claude - ikke bekræftet</p>
      <KildeLinje kilde={u.kilde} type={u.type} />
      <MaalListe ingredienser={v.ingredienser} antal={1} metode={v.metode} />
      <ol class="forhaandstrin">
        {u.trin.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ol>
      {u.garniture && <p>Garniture: {u.garniture}.</p>}
      <p>
        {metodeNavn[v.metode]}. {glasNavn[v.glas]}.{u.garniture && ` Pynt: ${u.garniture}.`}
      </p>
      <p>
        <strong>I barskabet:</strong> {mangler.length ? `Du mangler ${opremsning(mangler)}.` : 'Du har det hele.'}
      </p>
      <p>
        <strong>Styrke:</strong> cirka {tal(r.genstande)} genstande og {tal(r.procent, 0)} % alkohol.
      </p>
      <p>
        <strong>Allergener:</strong> {u.allergener.length ? opremsning(u.allergener) : 'Claude har ikke angivet nogen'}. Kontrollér selv etiketterne.
      </p>
      {f.advarsler.map((a) => (
        <p key={a} class="kort advarsel">
          {a}
        </p>
      ))}
      {u.hvorfor && <p>{u.hvorfor}</p>}
      {dublet && (
        <p class="kort">
          {dublet.slags === 'fast' ? 'Skolen har allerede en drink med det navn, og den kan ikke overskrives.' : 'Du har allerede en opskrift med det navn.'}
        </p>
      )}
      <div class="knapraekke">
        {dublet ? (
          <button class="knap" onClick={() => gemSom(variant)}>
            Gem som variant
          </button>
        ) : (
          <button class="knap" onClick={() => gemSom(u.navn)}>
            Gem
          </button>
        )}
        {dublet?.slags === 'egen' && (
          <button class="knap sekundaer" onClick={() => gemSom(u.navn, dublet.id)}>
            Erstat
          </button>
        )}
        <button
          class="knap sekundaer"
          onClick={() => {
            saetKladde({ udkast: dublet ? { ...u, navn: variant } : u, oprindelse: 'claude' });
            location.hash = '#/egen/ny?claude=1';
          }}
        >
          Ret
        </button>
        <button class="knap sekundaer" onClick={() => faerdig(`${u.navn} er kasseret.`)}>
          Kassér
        </button>
      </div>
    </article>
  );
}
