import 'fake-indexeddb/auto';
import { expect, it, vi } from 'vitest';
import { hentAlle, skriv } from '../src/data/db';
import { importer } from '../src/data/kopi';
import { gem, indlaes, tilstand } from '../src/data/tilstand';

it('en mislykket gem står ikke på skærmen, som om den var gemt', async () => {
  await gem({ skab: { gin: { status: 'har', rettet: 'a' } } });
  const stille = vi.spyOn(console, 'error').mockImplementation(() => {});
  const rigtig = IDBObjectStore.prototype.put;
  const put = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (this: IDBObjectStore, ...a) {
    queueMicrotask(() => { try { this.transaction.abort(); } catch { /* allerede afbrudt */ } });
    return rigtig.apply(this, a);
  });
  const ok = await gem({ skab: { gin: { status: 'naesten', rettet: 'b' }, rye: { status: 'har', rettet: 'b' } }, indstillinger: { undgaa: 'nødder' } });
  put.mockRestore();
  stille.mockRestore();
  expect(ok).toBe(false);
  expect(tilstand().skab).toEqual({ gin: { status: 'har', rettet: 'a' } });
  expect(tilstand().indstillinger.undgaa).toBe('');
  expect(tilstand().fejl).toBe(true);
  expect(await gem({ skab: { rye: { status: 'har', rettet: 'c' } } })).toBe(true);
  expect(tilstand().fejl).toBe(false);
});

it('en gammel kopi henter ikke et slettet foto tilbage', async () => {
  const post = (foto: boolean, rettet: string) => ({ navn: 'X', dato: '2026-12-01', stjerner: 0, noter: '', aendringer: '', naeste: '', foto, rettet });
  await skriv({ logbog: { l9: post(false, '2026-12-20') } });
  await importer(JSON.stringify({ format: 'cocktailskolen-data', version: 1, data: { logbog: { l9: post(true, '2026-12-01') }, fotos: { l9: 'data:image/jpeg;base64,AAAA' } } }));
  expect(await hentAlle('fotos')).toEqual({});
});

it('skriver ikke oven i data, der ikke kunne læses', async () => {
  await gem({ indstillinger: { plan: { negroni: 3 } } });
  const stille = vi.spyOn(console, 'error').mockImplementation(() => {});
  const laes = vi.spyOn(IDBObjectStore.prototype, 'getAll').mockImplementation(() => {
    throw new DOMException('væk', 'UnknownError');
  });
  await indlaes();
  laes.mockRestore();
  stille.mockRestore();
  expect(tilstand().fejl).toBe(true);
  expect(await gem({ indstillinger: { plan: { mojito: 1 } } })).toBe(false);
  expect(tilstand().indstillinger.plan).toEqual({ negroni: 3 });
  expect(tilstand().fejl).toBe(false);
});
