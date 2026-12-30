import { useRef, useState } from 'preact/hooks';
import { eksporter, importer } from '../data/kopi';
import { fortaelAndre, indlaes } from '../data/tilstand';
import { Tilbage, iDag } from '../komponenter/smaating';
import { opremsning } from '../logik/barskab';

const MAX_BYTES = 200_000_000;

/** Gemmer filen. På iPhone åbnes delingen, for en app på hjemmeskærmen kan ikke altid hente filer. */
async function gemFil(fil: File): Promise<'gemt' | 'fortrudt'> {
  if ('standalone' in navigator && navigator.canShare?.({ files: [fil] })) {
    try {
      await navigator.share({ files: [fil] });
      return 'gemt';
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return 'fortrudt';
    }
  }
  const url = URL.createObjectURL(fil);
  const a = document.createElement('a');
  a.href = url;
  a.download = fil.name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return 'gemt';
}

export function Kopi() {
  const [svar, saetSvar] = useState<{ tekst: string; fejl?: true } | null>(null);
  const [travlt, saetTravlt] = useState(false);
  const vaelger = useRef<HTMLInputElement>(null);

  const arbejd = async (goer: () => Promise<{ tekst: string; fejl?: true } | null>, fejl: string) => {
    if (travlt) return;
    saetTravlt(true);
    saetSvar(null);
    try {
      saetSvar(await goer());
    } catch (e) {
      console.error(fejl, e);
      saetSvar({ tekst: fejl, fejl: true });
    }
    saetTravlt(false);
  };

  const gem = () =>
    arbejd(async () => {
      const fil = new File([await eksporter()], `cocktailskolen-${iDag()}.json`, { type: 'application/json' });
      return (await gemFil(fil)) === 'gemt' ? { tekst: `Kopien hedder ${fil.name}. Læg den et sted uden for telefonen.` } : null;
    }, 'Kopien kunne ikke laves. Prøv igen.');

  const hent = (fil: File) =>
    arbejd(async () => {
      if (fil.size > MAX_BYTES) return { tekst: 'Filen er for stor til at være en kopi fra appen.', fejl: true };
      const r = await importer(await fil.text());
      if (!r.ok) return { tekst: r.fejl, fejl: true };
      await indlaes();
      fortaelAndre();
      const dele = [
        `${r.nye} ting er hentet ind`,
        ...(r.sprunget ? [`${r.sprunget} var her i forvejen`] : []),
        ...(r.afvist ? [`${r.afvist} kunne ikke læses`] : []),
      ];
      return { tekst: `${opremsning(dele)}.` };
    }, 'Kopien kunne ikke hentes ind. Telefonen mangler måske plads.');

  return (
    <main>
      <Tilbage til="#/vaerktoej" navn="Værktøj" />
      <h1>Sikkerhedskopi</h1>
      <p class="intro">Barskab, logbog, fotos og egne opskrifter ligger kun på denne telefon. En kopi er en fil, du selv gemmer.</p>
      <button class="knap stor" disabled={travlt} onClick={gem}>
        Gem en kopi
      </button>
      <button class="knap stor sekundaer" disabled={travlt} onClick={() => vaelger.current?.click()}>
        Hent en kopi ind
      </button>
      <input
        ref={vaelger}
        type="file"
        hidden
        aria-label="Vælg en kopi"
        onChange={(e) => {
          const felt = e.currentTarget;
          const fil = felt.files?.[0];
          if (fil) void hent(fil);
          felt.value = ''; // Så den samme fil kan vælges igen.
        }}
      />
      <div role={svar?.fejl ? 'alert' : 'status'}>{svar && <p class={svar.fejl ? 'kort advarsel' : 'kort'}>{svar.tekst}</p>}</div>
      <p class="lille daempet mellemrum">Intet bliver slettet, når du henter en kopi ind. Findes en ting begge steder, gælder den nyeste. Filen er ikke låst, så alle, der får den, kan læse dine noter.</p>
    </main>
  );
}
