import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { BUTIKKER, hentAlle, skriv } from '../src/data/db';
import { eksporter, importer } from '../src/data/kopi';

const ryd = async () => {
  for (const b of BUTIKKER) await skriv({ [b]: Object.fromEntries(Object.keys(await hentAlle(b)).map((k) => [k, undefined])) });
};
const log = (noter: string, rettet: string) => ({ navn: 'Daiquiri', opskrift: 'daiquiri', dato: '2026-12-23', stjerner: 4, noter, aendringer: '', naeste: 'mere lime', foto: true, rettet });
const fyld = () =>
  skriv({
    indstillinger: { tema: 'moerkt', undgaa: 'nødder' },
    fremskridt: { '1.1': { rigtige: 3, forkerte: [], dato: '2026-12-23' } },
    skab: { gin: { status: 'naesten', rettet: '2026-12-01' } },
    indkoeb: { a: { navn: 'Servietter', gruppe: 'andet', rettet: '2026-12-01' } },
    logbog: { l1: log('god', '2026-12-10') },
    fotos: { l1: 'data:image/jpeg;base64,AAAA' },
    opskrifter: {
      e1: {
        id: 'e1', navn: 'Min', oprindelse: 'egen', type: 'eget-forslag', kilde: null, verificeret: false, afproevet: true, metode: 'byg', glas: 'vin',
        ingredienser: [{ navn: 'gin', maengde: 40, enhed: 'ml', valgfri: false, vare: 'gin' }, { navn: 'pebermynte', maengde: 5, enhed: 'ml', valgfri: false, procent: 24 }],
        trin: ['Rør.'], garniture: '', allergener: [], hvorfor: '', oprettet: '2026-12-01', rettet: '2026-12-01',
      },
    },
  });
const alt = async () => Object.fromEntries(await Promise.all(BUTIKKER.map(async (b) => [b, await hentAlle(b)])));

beforeEach(ryd);

describe('sikkerhedskopi', () => {
  it('kommer helt og uændret tilbage', async () => {
    await fyld();
    const foer = await alt();
    const fil = await eksporter();
    await ryd();
    expect(await importer(fil)).toEqual({ ok: true, nye: 8, sprunget: 0, afvist: 0 });
    expect(await alt()).toEqual(foer);
  });
  it('lader den nyeste vinde og sletter intet', async () => {
    await fyld();
    const fil = await eksporter();
    await skriv({ logbog: { l1: log('nyere', '2026-12-20'), l2: log('kun her', '2026-12-20') }, skab: { gin: { status: 'har', rettet: '2026-11-01' } } });
    await importer(fil);
    const { logbog, skab } = await alt();
    expect(logbog.l1.noter).toBe('nyere');
    expect(logbog.l2.noter).toBe('kun her');
    expect(skab.gin.status).toBe('naesten');
  });
  it('afviser forkerte filer uden at røre data', async () => {
    await fyld();
    const foer = await alt();
    for (const f of ['ikke json', '{}', '[]', '{"format":"cocktailskolen-data","version":9,"data":{}}']) expect((await importer(f)).ok).toBe(false);
    expect(await alt()).toEqual(foer);
  });
  it('springer ødelagte poster over', async () => {
    const r = await importer(
      JSON.stringify({
        format: 'cocktailskolen-data', version: 1,
        data: {
          skab: { gin: { status: 'har', rettet: '2026-01-01' }, findesikke: { status: 'har', rettet: '' }, rye: { status: 'måske', rettet: '' } },
          fotos: { x: 'https://ond.dk/spor.gif', y: 'data:text/html;base64,AAAA' }, logbog: { z: { navn: 3 } }, opskrifter: { q: { navn: 'halv' } }, indstillinger: { tema: 'pink' },
        },
      }),
    );
    expect(r).toEqual({ ok: true, nye: 1, sprunget: 0, afvist: 7 });
  });
});
