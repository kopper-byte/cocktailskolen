import { useState } from 'preact/hooks';
import { ordbog } from '../indhold/ordbog';
import { Ark } from './Ark';

/** Deler "en [[si|si]] til" op i ren tekst og ordbogsord. */
export function delTekst(tekst: string): (string | { vist: string; ord: string })[] {
  return tekst
    .split(/(\[\[[^\]]+\]\])/)
    .filter(Boolean)
    .map((d) => {
      if (!d.startsWith('[[')) return d;
      const [vist = '', ord = vist] = d.slice(2, -2).split('|');
      return { vist, ord };
    });
}

export function Tekst({ children }: { children: string }) {
  const [ord, saetOrd] = useState<string | null>(null);
  const opslag = ord ? ordbog[ord] : undefined;
  return (
    <>
      {delTekst(children).map((d, i) =>
        typeof d === 'string' ? (
          d
        ) : (
          <button key={i} class="ord" onClick={() => saetOrd(d.ord)}>
            {d.vist}
          </button>
        ),
      )}
      {opslag && (
        <Ark titel={opslag.navn} luk={() => saetOrd(null)}>
          <span class="opslag">{opslag.tekst}</span>
        </Ark>
      )}
    </>
  );
}
