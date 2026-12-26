import 'fake-indexeddb/auto';
import { beforeEach, expect, it } from 'vitest';
import { gem, tilstand } from '../src/data/tilstand';
import { listeForaeldet, opdaterListe } from '../src/skaerme/Plan';

const plan = (p: Record<string, number>) => gem({ indstillinger: { plan: p } });
const liste = () => Object.fromEntries(Object.values(tilstand().indkoeb).map((p) => [p.navn, p.maengde]));
beforeEach(async () => {
  await gem({ indkoeb: Object.fromEntries(Object.keys(tilstand().indkoeb).map((k) => [k, undefined])), skab: Object.fromEntries(Object.keys(tilstand().skab).map((k) => [k, undefined])), indstillinger: { plan: {}, planLagt: '' } });
});

it('følger med, når valget ændres, og siger til indtil da', async () => {
  await plan({ negroni: 3, 'hugo-spritz': 2 });
  await opdaterListe();
  expect(listeForaeldet(tilstand())).toBe(false);
  expect(liste().Gin).toBe('ca. 90 ml');
  await plan({ negroni: 11 });
  expect(listeForaeldet(tilstand())).toBe(true);
  await opdaterListe();
  expect(liste().Gin).toBe('ca. 330 ml');
  expect(liste()).not.toHaveProperty('Prosecco');
  expect(listeForaeldet(tilstand())).toBe(false);
});
it('rører ikke varer, du selv har lagt på', async () => {
  await gem({ indkoeb: { gin: { navn: 'Gin', gruppe: 'flaske', vare: 'gin', rettet: 'x' }, 'a-1': { navn: 'Servietter', gruppe: 'andet', rettet: 'x' } } });
  await plan({ negroni: 2 });
  await opdaterListe();
  expect(liste().Gin).toBe('ca. 60 ml');
  await plan({});
  expect(listeForaeldet(tilstand())).toBe(true);
  await opdaterListe();
  expect(liste()).toEqual({ Gin: undefined, Servietter: undefined });
  expect(listeForaeldet(tilstand())).toBe(false);
});
it('købte varer kommer ikke på listen igen', async () => {
  await plan({ negroni: 1 });
  await opdaterListe();
  await gem({ indkoeb: { gin: undefined }, skab: { gin: { status: 'har', rettet: 'x' } } });
  expect(listeForaeldet(tilstand())).toBe(false);
  await plan({ negroni: 2 });
  await opdaterListe();
  expect(liste()).not.toHaveProperty('Gin');
  expect(liste().Campari).toBe('ca. 60 ml');
});
it('et nyt valg efter en ryddet plan giver ingen falsk advarsel', async () => {
  await plan({ negroni: 1 });
  await opdaterListe();
  await plan({});
  await opdaterListe();
  await plan({ mojito: 1 });
  expect(listeForaeldet(tilstand())).toBe(false);
});
