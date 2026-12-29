import { useEffect, useRef, useState } from 'preact/hooks';
import { hent, type LogPost } from '../data/db';
import { find, gem, nu, nytId, useTilstand } from '../data/tilstand';
import { findOpskrift, opskrifter } from '../indhold/opskrifter';
import { Scene } from '../komponenter/Scene';
import { Felt, Tilbage, dansk, iDag } from '../komponenter/smaating';
import { Kladdelinje } from '../komponenter/Kladdelinje';
import { glem, harKladde, useHusket } from '../komponenter/husk';
import type { Rute } from '../rute';
import { IkkeFundet } from './Opskrift';

const stjerner = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

export function Logbog({ rute }: { rute: Rute }) {
  const t = useTilstand();
  const id = rute.dele[1];
  if (id === 'ny') return <Skriv key={rute.valg.get('o')} o={rute.valg.get('o') ?? undefined} />;
  const valgt = id ? find(t.logbog, id) : undefined;
  if (id) return valgt ? <Skriv key={id} id={id} post={valgt} /> : <IkkeFundet />;
  const poster = Object.entries(t.logbog).sort(([, a], [, b]) => b.dato.localeCompare(a.dato) || b.rettet.localeCompare(a.rettet));
  return (
    <main class="medscene">
      <Scene navn="logbog" />
      <h1>Logbog</h1>
      <p class="intro">{poster.length ? 'Det, du smagte, og det, du vil ændre.' : 'Skriv ned, hvad du smagte, og hvad du ændrede. Du kan ikke huske det i morgen.'}</p>
      <a class="knap stor" href="#/logbog/ny">
        Skriv et notat
      </a>
      <ul class="drinks mellemrum">
        {poster.map(([k, p]) => (
          <li key={k}>
            <a href={`#/logbog/${k}`}>
              <strong>{p.navn}</strong>
              <span class="lille daempet">
                {dansk(p.dato)}
                {p.stjerner > 0 && <span aria-label={`${p.stjerner} af 5 stjerner`}> · {stjerner(p.stjerner)}</span>}
                {p.foto && ' · med foto'}
              </span>
              {p.noter && <span class="lille">{p.noter.length > 120 ? p.noter.slice(0, 120) + '…' : p.noter}</span>}
              {p.naeste && <span class="lille accent">Næste gang vil jeg {p.naeste}</span>}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

/** Gør billedet mindre, så det ikke fylder telefonen op. Oplysninger om sted og kamera følger ikke med. */
async function formindsk(fil: File): Promise<string> {
  // Et almindeligt billede vender rigtigt i alle browsere. createImageBitmap gør det ikke nødvendigvis i Safari.
  const b = new Image();
  const adresse = URL.createObjectURL(fil);
  const c = document.createElement('canvas');
  try {
    b.src = adresse;
    await b.decode();
    const k = Math.min(1, 1280 / Math.max(b.naturalWidth, b.naturalHeight));
    c.width = Math.round(b.naturalWidth * k);
    c.height = Math.round(b.naturalHeight * k);
    c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height);
  } finally {
    URL.revokeObjectURL(adresse);
  }
  const url = c.toDataURL('image/jpeg', 0.8);
  if (!url.startsWith('data:image/jpeg')) throw new Error('Billedet kunne ikke omdannes');
  return url;
}

function Skriv({ id, post, o }: { id?: string; post?: LogPost; o?: string }) {
  const t = useTilstand();
  const kendt = (x?: string) => (x ? (findOpskrift(x)?.navn ?? find(t.opskrifter, x)?.navn) : undefined);
  const form = `log:${id ?? `ny:${o ?? ''}`}`;
  const [fraKladde] = useState(() => harKladde(form));
  const [drink, saetDrink] = useHusket(form, 'drink', post ? (kendt(post.opskrift) ? post.opskrift! : '') : kendt(o) ? o! : '');
  const [navn, saetNavn] = useHusket(form, 'navn', post?.navn ?? '');
  const [dato, saetDato] = useHusket(form, 'dato', post?.dato ?? iDag());
  const [antal, saetAntal] = useHusket(form, 'antal', post?.stjerner ?? 0);
  const [noter, saetNoter] = useHusket(form, 'noter', post?.noter ?? '');
  const [aendringer, saetAendringer] = useHusket(form, 'aendringer', post?.aendringer ?? '');
  const [naeste, saetNaeste] = useHusket(form, 'naeste', post?.naeste ?? '');
  const [nytFoto, saetFoto] = useHusket<string | null>(form, 'foto', null);
  const [gemtFoto, saetFotoStille] = useState<string | null>(null);
  const [fotoRettet, saetFotoRettet] = useHusket(form, 'fotoRettet', false);
  const foto = fotoRettet ? nytFoto : gemtFoto;
  const [fejl, saetFejl] = useState('');
  const [slet, saetSlet] = useState(false);
  useEffect(() => {
    if (id && post?.foto && !fotoRettet) hent('fotos', id).then((f) => saetFotoStille(f ?? null), () => saetFejl('Fotoet kunne ikke hentes.'));
  }, []);

  const [fotoVej, saetFotoVej] = useState(false);
  const aaben = useRef(true);
  useEffect(() => () => void (aaben.current = false), []);
  const gemmer = useRef(false);
  const gemDen = async () => {
    if (gemmer.current || fotoVej) return;
    const visNavn = kendt(drink) ?? navn.trim();
    if (!visNavn) return saetFejl('Vælg en drink, eller skriv et navn.');
    if (!dato) return saetFejl('Vælg en dato.');
    const k = id ?? nytId();
    gemmer.current = true;
    const ok = await gem({
      logbog: { [k]: { ...(drink && { opskrift: drink }), navn: visNavn, dato, stjerner: antal, noter: noter.trim(), aendringer: aendringer.trim(), naeste: naeste.trim(), foto: fotoRettet ? !!foto : !!post?.foto, rettet: nu() } },
      ...(fotoRettet && { fotos: { [k]: foto ?? undefined } }),
    });
    gemmer.current = false;
    if (ok) {
      glem(form);
      location.replace('#/logbog');
    }
    else saetFejl('Notatet kunne ikke gemmes. Telefonen mangler måske plads. Prøv uden foto.');
  };

  return (
    <main>
      <Tilbage til="#/logbog" navn="Logbog" />
      <h1>{id ? 'Ret notatet' : 'Nyt notat'}</h1>
      {fraKladde && <Kladdelinje form={form} />}
      <Felt navn="Drink">
        <select value={drink} onChange={(e) => saetDrink(e.currentTarget.value)}>
          <option value="">En anden drink</option>
          {opskrifter.map((x) => (
            <option key={x.id} value={x.id}>
              {x.navn}
            </option>
          ))}
          {Object.values(t.opskrifter).map((x) => (
            <option key={x.id} value={x.id}>
              {x.navn} (din egen)
            </option>
          ))}
        </select>
      </Felt>
      {!drink && (
        <Felt navn="Navn">
          <input maxLength={80} value={navn} onInput={(e) => saetNavn(e.currentTarget.value)} />
        </Felt>
      )}
      <Felt navn="Dato">
        <input type="date" value={dato} onInput={(e) => saetDato(e.currentTarget.value)} />
      </Felt>
      <div class="felt">
        <span>Stjerner</span>
        <div class="stjerner" role="group" aria-label="Stjerner">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" aria-label={`${n} af 5`} aria-pressed={antal === n} onClick={() => saetAntal(antal === n ? 0 : n)}>
              {n <= antal ? '★' : '☆'}
            </button>
          ))}
        </div>
      </div>
      <Felt navn="Smagsnoter">
        <textarea rows={3} maxLength={2000} value={noter} onInput={(e) => saetNoter(e.currentTarget.value)} />
      </Felt>
      <Felt navn="Det ændrede jeg">
        <textarea rows={2} maxLength={2000} placeholder="Fx 5 ml mere lime" value={aendringer} onInput={(e) => saetAendringer(e.currentTarget.value)} />
      </Felt>
      <Felt navn="Næste gang vil jeg ..." hjaelp="Vises, næste gang du åbner opskriften.">
        <textarea rows={2} maxLength={1000} placeholder="bruge mindre sirup" value={naeste} onInput={(e) => saetNaeste(e.currentTarget.value)} />
      </Felt>
      <Felt navn="Foto (valgfrit)" hjaelp="Bliver på telefonen.">
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const f = e.currentTarget.files?.[0];
            if (!f) return;
            saetFotoVej(true);
            try {
              const lille = await formindsk(f);
              if (!aaben.current) return;
              saetFoto(lille);
              saetFotoRettet(true);
              saetFejl('');
            } catch {
              saetFejl('Billedet kunne ikke læses. Prøv et andet.');
            } finally {
              saetFotoVej(false);
            }
          }}
        />
      </Felt>
      {foto && (
        <div class="foto">
          <img src={foto} alt="Dit foto af drinken" />
          <button
            class="knap sekundaer"
            onClick={() => {
              saetFoto(null);
              saetFotoRettet(true);
            }}
          >
            Fjern foto
          </button>
        </div>
      )}
      {fejl && (
        <p class="kort advarsel" role="alert">
          {fejl}
        </p>
      )}
      <button class="knap stor" disabled={fotoVej} onClick={gemDen}>
        {fotoVej ? 'Gør fotoet klar' : 'Gem notatet'}
      </button>
      {id && (
        <button
          class="knap stor sekundaer"
          onClick={async () => {
            if (!slet) return saetSlet(true);
            if (await gem({ logbog: { [id]: undefined }, fotos: { [id]: undefined } })) {
              glem(form);
              location.replace('#/logbog');
            }
          }}
        >
          {slet ? 'Ja, slet notatet' : 'Slet notatet'}
        </button>
      )}
    </main>
  );
}
