import { brugerIs } from '../logik/barskab';
import { useEffect, useRef, useState } from 'preact/hooks';
import { find, useTilstand } from '../data/tilstand';
import { tilVersion } from '../indhold/egne';
import { findOpskrift, standardVersion } from '../indhold/opskrifter';
import type { Version } from '../indhold/typer';
import { MaalListe } from '../komponenter/MaalListe';
import { DrinkTegning } from '../komponenter/DrinkTegning';
import { Ikon, glasNavn } from '../komponenter/tegninger';
import { holdRaad } from '../logik/skalering';
import type { Rute } from '../rute';
import { IkkeFundet, laesAntal, laesValg } from './Opskrift';

/** Holder skærmen tændt. Browseren slipper låsen, når appen skjules, så den hentes igen bagefter. */
function useVaagenSkaerm() {
  const [aktiv, saetAktiv] = useState(false);
  useEffect(() => {
    if (!('wakeLock' in navigator)) return;
    let laas: WakeLockSentinel | null = null;
    let lukket = false;
    const hent = async () => {
      if (document.visibilityState !== 'visible' || (laas && !laas.released)) return;
      try {
        const ny = await navigator.wakeLock.request('screen');
        if (lukket) return void ny.release();
        laas = ny;
        saetAktiv(true);
        ny.addEventListener('release', () => saetAktiv(false));
      } catch {
        saetAktiv(false); // fx ved strømsparetilstand
      }
    };
    void hent();
    document.addEventListener('visibilitychange', hent);
    return () => {
      lukket = true;
      document.removeEventListener('visibilitychange', hent);
      void laas?.release();
    };
  }, []);
  return aktiv;
}

/** Hvor langt man er, og hvilke timere der løber. Lever, så længe appen er åben. */
const steder = new Map<string, number>();
const ure = new Map<string, number>();
const glemUre = (hjem: string) => [...ure.keys()].filter((k) => k.startsWith(`${hjem}|`)).forEach((k) => ure.delete(k));

function Timer({ sek, navn, noegle }: { sek: number; navn: string; noegle: string }) {
  const gemt = ure.get(noegle);
  const [slut, saetSlutKun] = useState<number | null>(gemt !== undefined && gemt > Date.now() ? gemt : null);
  const [rest, saetRest] = useState(gemt === undefined ? sek : Math.max(0, Math.ceil((gemt - Date.now()) / 1000)));
  const saetSlut = (s: number | null) => {
    if (s !== null) ure.set(noegle, s);
    saetSlutKun(s);
  };
  const koerer = slut !== null;
  const startet = useRef(0);

  useEffect(() => {
    if (slut === null) return;
    // Regner ud fra klokken, så timeren passer, selv om browseren sover et øjeblik.
    const ur = setInterval(() => {
      const r = Math.max(0, Math.ceil((slut - Date.now()) / 1000));
      saetRest(r);
      if (r === 0) {
        saetSlut(null);
        navigator.vibrate?.([200, 100, 200]);
      }
    }, 100);
    return () => clearInterval(ur);
  }, [slut]);

  const faerdig = !koerer && rest === 0;
  return (
    <div class={`timer ${faerdig ? 'faerdig' : ''}`}>
      <div class="ur" role="timer">
        {faerdig ? 'Færdig' : `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`}
      </div>
      <button
        class="knap sekundaer"
        onClick={() => {
          if (koerer) {
            // Et dobbelttryk skal starte uret, ikke starte og stoppe det.
            if (Date.now() - startet.current < 500) return;
            saetSlut(null);
            ure.delete(noegle);
            saetRest(sek);
          } else {
            saetRest(sek);
            startet.current = Date.now();
            saetSlut(Date.now() + sek * 1000);
          }
        }}
      >
        {koerer ? 'Stop' : faerdig ? 'Én gang til' : navn === 'Start' ? `Start ${sek} sekunder` : `${navn} i ${sek} sekunder`}
      </button>
      <p class="lille daempet">{navn === 'Start' ? 'Tiden står i opskriften. Kulden bestemmer.' : 'Tiden er skolens tommelfingerregel. Kulden bestemmer.'}</p>
      <span class="kun-laeser" aria-live="assertive">
        {faerdig ? 'Tiden er gået' : ''}
      </span>
    </div>
  );
}

interface LavValg {
  /** Drinken, tegningen skal ligne. Udelades, når farven skal gættes. */
  billede?: string;
  id: string;
  navn: string;
  version: Version;
  antal: number;
  hjem: string;
  smag: string;
}

export function Lav({ rute }: { rute: Rute }) {
  const t = useTilstand();
  const id = rute.dele[1] ?? '';
  if (rute.dele[0] === 'egen') {
    const e = find(t.opskrifter, id);
    if (!e) return <IkkeFundet />;
    const antal = laesAntal(rute.valg);
    return (
      <LavTrin id={id} navn={e.navn} version={tilVersion(e)} antal={antal} hjem={`#/egen/${id}?n=${antal}`} smag="Er den for sur, for sød eller for stærk? Sæt ét ord på, og ret kun én ting." />
    );
  }
  const o = findOpskrift(id);
  if (!o) return <IkkeFundet />;
  const v = laesValg(o, rute.valg);
  return (
    <LavTrin
      id={id}
      navn={o.navn}
      version={v.version}
      antal={v.antal}
      billede={v.id === 'alkoholfri' && standardVersion(o) !== 'alkoholfri' ? undefined : id}
      hjem={`#/opskrifter/${id}?v=${v.id}&n=${v.antal}`}
      smag={v.id === 'alkoholfri' ? 'Tag en lille tår. Er den for skarp, så giv den 5 ml sirup. Er den for sød, så giv den et par dråber citron eller lidt vand.' : o.smagEfter}
    />
  );
}

function LavTrin({ billede, id, navn, version, antal, hjem, smag }: LavValg) {
  const [nr, saetTrin] = useState(() => Math.min(steder.get(hjem) ?? 0, version.trin.length + 1));
  const [genoptaget] = useState(nr > 0);
  const saetNr = (n: number) => {
    if (n === 0) glemUre(hjem);
    steder.set(hjem, n);
    saetTrin(n);
  };
  useEffect(() => {
    if (nr === 0) glemUre(hjem);
  }, []);
  const forfra = () => {
    steder.delete(hjem);
    glemUre(hjem);
  };
  const overskrift = useRef<HTMLHeadingElement>(null);
  const vaagen = useVaagenSkaerm();
  useEffect(() => {
    scrollTo(0, 0);
    overskrift.current?.focus({ preventScroll: true });
  }, [nr]);
  // Egne opskrifter ved ikke, hvilke mål der hører til hvilket trin. Så vises alle mål ved hvert trin.
  const udenKobling = !version.trin.some((t) => t.brug);
  const raad = holdRaad(version, antal);
  const prGlas = version.metode === 'byg' && antal > 1;
  const ialt = version.trin.length;
  const forberedelse = nr === 0;
  const slut = nr > ialt;
  const trin = version.trin[nr - 1];

  return (
    <main class="lav">
      <header>
        <a class="ikonknap" href={hjem} aria-label="Luk">
          <Ikon navn="luk" />
        </a>
        <span>
          {navn}
          {antal > 1 && ` × ${antal}`}
        </span>
        <span class="daempet">{trin ? `${nr} af ${ialt}` : ''}</span>
      </header>
      <progress max={ialt + 1} value={nr} aria-label="Hvor langt du er" />

      {genoptaget && nr > 0 && (
        <button class="knap sekundaer forfra" onClick={() => { forfra(); saetTrin(0); }}>
          Begynd forfra
        </button>
      )}
      <div class="trin" key={nr}>
        {forberedelse && (
          <>
            <h1 ref={overskrift} tabIndex={-1}>
              Stil det frem
            </h1>
            <MaalListe ingredienser={version.ingredienser} antal={antal} metode={version.metode} />
            <p>
              {glasNavn[version.glas]}
              {antal > 1 && ` × ${antal}`}{brugerIs(version) ? ', is' : ''} og {version.garniture === 'Ingen' ? 'ingen pynt' : `pynt: ${version.garniture.toLocaleLowerCase('da')}`}.
            </p>
            {raad && <p class="kort">{raad}</p>}
            <p class="lille daempet">
              {vaagen ? 'Skærmen bliver tændt, mens du arbejder.' : 'Skærmen kan slukke undervejs. Din browser holder den ikke tændt lige nu.'}
            </p>
          </>
        )}
        {trin && (
          <>
            <h1 ref={overskrift} tabIndex={-1} class="trintekst">
              {trin.tekst}
            </h1>
            {trin.brug && (
              <MaalListe store ingredienser={version.ingredienser.filter((i) => trin.brug!.includes(i.vare))} antal={prGlas ? 1 : antal} metode={version.metode} />
            )}
            {udenKobling && (
              <details>
                <summary>Vis målene</summary>
                <MaalListe ingredienser={version.ingredienser} antal={prGlas ? 1 : antal} metode={version.metode} />
              </details>
            )}
            {(trin.brug || udenKobling) && prGlas && <p class="kort">{version.portioner ? `I hver af de ${antal} kander.` : `I hvert af de ${antal} glas.`}</p>}
            {trin.timer && <Timer {...trin.timer} noegle={`${hjem}|${nr}`} />}
            {trin.timer && !prGlas && raad && <p class="kort">{raad}</p>}
          </>
        )}
        {slut && (
          <div class="slut">
            <DrinkTegning id={billede} version={version} />
            <h1 ref={overskrift} tabIndex={-1}>
              Smag, før du gør mere
            </h1>
            <p>{smag}</p>
            <div class="knapraekke">
              <a class="knap sekundaer" href="#/vaerktoej/ret" onClick={forfra}>
                Ret min drink
              </a>
              <a class="knap sekundaer" href={`#/logbog/ny?o=${id}`} onClick={forfra}>
                Skriv i logbogen
              </a>
            </div>
          </div>
        )}
      </div>

      <footer>
        {nr > 0 && (
          <button class="knap sekundaer" onClick={() => saetNr(nr - 1)}>
            Tilbage
          </button>
        )}
        {slut ? (
          <a class="knap" href={hjem} onClick={forfra}>
            Færdig
          </a>
        ) : (
          <button class="knap" onClick={() => saetNr(nr + 1)}>
            {forberedelse ? 'Begynd' : 'Næste'}
          </button>
        )}
      </footer>
    </main>
  );
}
