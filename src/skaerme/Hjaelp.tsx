import { useState } from 'preact/hooks';
import { find, useTilstand } from '../data/tilstand';
import { tilVersion } from '../indhold/egne';
import { findOpskrift, standard } from '../indhold/opskrifter';
import { problemer, rettelser, slags, type Problem, type Slags } from '../indhold/ret';
import type { Metode, Version } from '../indhold/typer';
import { varer } from '../indhold/varer';
import { Kontakt, Tilbage, laesTal } from '../komponenter/smaating';
import { Ikon } from '../komponenter/tegninger';
import { STANDARD_VAND, beregn } from '../logik/beregner';
import { tal } from '../logik/skalering';
import type { Rute } from '../rute';

export function RetDrink() {
  const [p, saetP] = useState<Problem | null>(null);
  const [s, saetS] = useState<Slags>('sour');
  const r = p && rettelser[p][s];
  return (
    <main>
      <Tilbage til="#/vaerktoej" navn="Værktøj" />
      <h1>Ret min drink</h1>
      <p class="intro">Tag en tår, mens den er kold. Hvad er der galt?</p>
      <Kontakt navn="Slags drink" valg={slags} valgt={s} vaelg={saetS} />
      <div class="problemer" role="group" aria-label="Vælg problem">
        {problemer.map(([id, navn]) => (
          <button key={id} class="chip" aria-pressed={p === id} onClick={() => saetP(id)}>
            {navn}
          </button>
        ))}
      </div>
      {r && (
        <div role="status">
          <p class="kort rettelse">{r.goer}</p>
          <section>
            <h2>Hvorfor</h2>
            <p>{r.hvorfor}</p>
          </section>
          <section>
            <h2>Næste gang</h2>
            <p>{r.naeste}</p>
          </section>
          <p class="lille daempet mellemrum">Målene gælder én drink. Ret én ting, smag, og ret så igen, hvis der er brug for det.</p>
        </div>
      )}
      <a class="knap sekundaer mellemrum" href="#/claude/spoerg?oenske=ret">
        Spørg Claude i stedet
      </a>
    </main>
  );
}

interface Raekke {
  navn: string;
  ml: string;
  procent: string;
  top: boolean;
}
const fraVersion = (v: Version): Raekke[] =>
  v.ingredienser
    .filter((i) => !i.valgfri)
    .map((i) => ({
      navn: i.navn ?? varer[i.vare]?.navn ?? '',
      ml: tal(i.enhed === 'ml' ? (i.maengde ?? 0) : (i.skoenMl ?? 0)),
      procent: tal(i.procent ?? varer[i.vare]?.procent ?? 0),
      top: !!i.top,
    }));
const navneliste = new Map(Object.values(varer).map((v) => [v.navn, v.procent ?? 0]));

export function Beregner({ rute }: { rute: Rute }) {
  const t = useTilstand();
  const [start] = useState(() => {
    const id = rute.valg.get('o') ?? '';
    const o = findOpskrift(id);
    const egen = find(t.opskrifter, id);
    const v = (o && find(o.versioner as Record<string, Version>, rute.valg.get('v') ?? '')) ?? (o && standard(o)) ?? (egen && tilVersion(egen));
    return { navn: v ? (o?.navn ?? egen?.navn) : undefined, v: v ?? findOpskrift('daiquiri')!.versioner.skole! };
  });
  const [raekker, saet] = useState(() => fraVersion(start.v));
  const [metode, saetMetode] = useState<Metode>(start.v.metode);
  const [vand, saetVand] = useState(STANDARD_VAND[start.v.metode]);
  const ret = (nr: number, d: Partial<Raekke>) => saet(raekker.map((r, i) => (i === nr ? { ...r, ...d } : r)));

  const linjer = raekker.map((r) => ({ ml: r.ml.trim() ? laesTal(r.ml) : 0, procent: r.procent.trim() ? laesTal(r.procent) : 0, top: r.top }));
  const gyldig = linjer.every((l) => l.ml >= 0 && l.ml <= 5000 && l.procent >= 0 && l.procent <= 100);
  const r = beregn(linjer, vand);

  return (
    <main>
      <Tilbage til="#/vaerktoej" navn="Værktøj" />
      <h1>Balanceberegner</h1>
      <p class="intro">{start.navn ? `Udgangspunktet er ${start.navn}.` : 'Udgangspunktet er skolens daiquiri.'} Ret tallene, som du vil.</p>
      <section>
        {raekker.map((x, i) => (
          <fieldset key={i} class="raekkefelt">
            <legend class="kun-laeser">Ingrediens {i + 1}</legend>
            <input
              class="bred"
              list="beregnervarer"
              placeholder="Ingrediens"
              aria-label="Ingrediens"
              value={x.navn}
              onInput={(e) => {
                const navn = e.currentTarget.value;
                const p = navneliste.get(navn);
                ret(i, { navn, ...(p !== undefined && { procent: tal(p) }) });
              }}
            />
            <label>
              <input inputMode="decimal" aria-label="Mængde i ml" value={x.ml} onInput={(e) => ret(i, { ml: e.currentTarget.value })} /> ml
            </label>
            <label>
              <input inputMode="decimal" aria-label="Alkoholprocent" value={x.procent} onInput={(e) => ret(i, { procent: e.currentTarget.value })} /> %
            </label>
            <label class="valgfri">
              <input type="checkbox" checked={x.top} onChange={() => ret(i, { top: !x.top })} /> Bobler på toppen
            </label>
            <button type="button" class="ikonknap" aria-label={`Fjern ingrediens ${i + 1}`} onClick={() => saet(raekker.filter((_, n) => n !== i))}>
              <Ikon navn="luk" />
            </button>
          </fieldset>
        ))}
        <datalist id="beregnervarer">
          {[...navneliste.keys()].map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>
        <button class="knap sekundaer" onClick={() => saet([...raekker, { navn: '', ml: '', procent: '', top: false }])}>
          Tilføj ingrediens
        </button>
      </section>
      <section>
        <h2>Vand fra isen</h2>
        <Kontakt
          navn="Metode"
          valg={[['ryst', 'Rystet'], ['roer', 'Rørt'], ['byg', 'I glasset']] as const}
          valgt={metode}
          vaelg={(m) => {
            saetMetode(m);
            saetVand(STANDARD_VAND[m]);
          }}
        />
        <label class="skyder">
          <span>Cirka {tal(vand)} % ekstra vand</span>
          <input type="range" min={0} max={50} step={0.5} value={vand} onInput={(e) => saetVand(Number(e.currentTarget.value))} />
        </label>
        <p class="lille daempet">Et skøn. Våd is, små terninger og lang tid giver mere vand.</p>
      </section>
      <section aria-live="polite">
        <h2>Resultat</h2>
        {gyldig ? (
          <dl class="resultat">
            <div>
              <dt>Før is</dt>
              <dd>{tal(r.startvolumen, 0)} ml</dd>
            </div>
            <div>
              <dt>I glasset</dt>
              <dd>cirka {tal(r.volumen, 0)} ml</dd>
            </div>
            <div>
              <dt>Alkohol</dt>
              <dd>cirka {tal(r.procent)} %</dd>
            </div>
            <div>
              <dt>Genstande</dt>
              <dd>cirka {tal(r.genstande)}</dd>
            </div>
          </dl>
        ) : (
          <p class="kort advarsel">Et af tallene kan ikke bruges. Skriv fx 25 eller 2,5, og højst 100 %.</p>
        )}
        <p class="lille daempet">En genstand er 12 g alkohol. Procenterne er typiske værdier. Din flaske har det rigtige tal.</p>
      </section>
    </main>
  );
}
