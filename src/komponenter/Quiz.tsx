import { useEffect, useRef, useState } from 'preact/hooks';
import type { Spoergsmaal } from '../indhold/typer';
import { Ikon } from './tegninger';

/** Ét spørgsmål ad gangen. Efter svaret vises forklaringen på alle svarmuligheder. */
export function Quiz({ spoergsmaal, faerdig }: { spoergsmaal: Spoergsmaal[]; faerdig: (forkerte: number[]) => void }) {
  const [nr, saetNr] = useState(0);
  const [valgt, saetValgt] = useState<number | null>(null);
  const [forkerte, saetForkerte] = useState<number[]>([]);
  const s = spoergsmaal[nr];
  // Knappen, der blev trykket på, forsvinder. Fokus følger med til det nye.
  const nyt = useRef<HTMLElement>(null);
  const roert = useRef(false);
  useEffect(() => {
    if (roert.current) nyt.current?.focus({ preventScroll: true });
    roert.current = true;
  }, [nr, valgt]);
  const maal = (el: HTMLElement | null) => {
    if (el) nyt.current = el;
  };

  if (!s) {
    const rigtige = spoergsmaal.length - forkerte.length;
    return (
      <div class="kort" role="status" tabIndex={-1} ref={maal}>
        <strong>
          {rigtige} af {spoergsmaal.length} rigtige.
        </strong>{' '}
        {forkerte.length === 0 ? 'Det sidder.' : 'Dem, der drillede, kommer igen i en modulprøve.'}
        <button
          class="knap sekundaer"
          onClick={() => {
            saetNr(0);
            saetValgt(null);
            saetForkerte([]);
          }}
        >
          Tag den igen
        </button>
      </div>
    );
  }

  const svar = (i: number) => {
    saetValgt(i);
    if (!s.svar[i]!.rigtigt) saetForkerte([...forkerte, nr]);
  };

  return (
    <div class="quiz">
      <p class="lille daempet">
        Spørgsmål {nr + 1} af {spoergsmaal.length}
      </p>
      <h3 tabIndex={-1} ref={valgt === null ? maal : undefined}>{s.tekst}</h3>
      {s.svar.map((v, i) =>
        valgt === null ? (
          <button key={i} class="svar" onClick={() => svar(i)}>
            {v.tekst}
          </button>
        ) : (
          <div key={i} class={`svar ${v.rigtigt ? 'rigtigt' : ''} ${i === valgt ? 'valgt' : ''}`}>
            <strong>
              {v.rigtigt && <Ikon navn="flueben" str={20} />}
              {v.tekst}
            </strong>
            {i === valgt && <span class="lille daempet"> (dit svar)</span>}
            <span class="opslag">{v.forklaring}</span>
          </div>
        ),
      )}
      {valgt !== null && (
        <>
          <p role="status" tabIndex={-1} ref={maal}>{s.svar[valgt]!.rigtigt ? 'Rigtigt.' : 'Ikke helt. Læs forklaringen, så har du den næste gang.'}</p>
          <button
            class="knap stor"
            onClick={() => {
              if (nr + 1 === spoergsmaal.length) faerdig(forkerte);
              saetNr(nr + 1);
              saetValgt(null);
            }}
          >
            {nr + 1 === spoergsmaal.length ? 'Se resultatet' : 'Næste spørgsmål'}
          </button>
        </>
      )}
    </div>
  );
}
