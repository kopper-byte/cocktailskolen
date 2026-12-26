import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { Ikon } from './tegninger';

export const Tilbage = ({ til, navn, ved }: { til: string; navn: string; ved?: () => void }) => (
  <a class="tilbage" href={til} onClick={ved}>
    <Ikon navn="tilbage" /> {navn}
  </a>
);

export function Kontakt<T extends string>({ valg, valgt, vaelg, navn }: { valg: readonly (readonly [T, string])[]; valgt: T; vaelg: (v: T) => void; navn: string }) {
  return (
    <div class="kontakt" role="group" aria-label={navn}>
      {valg.map(([id, tekst]) => (
        <button key={id} type="button" aria-pressed={id === valgt} onClick={() => vaelg(id)}>
          {tekst}
        </button>
      ))}
    </div>
  );
}

export const Felt = ({ navn, hjaelp, children }: { navn: string; hjaelp?: string; children: ComponentChildren }) => (
  <label class="felt">
    <span>{navn}</span>
    {children}
    {hjaelp && <span class="lille daempet">{hjaelp}</span>}
  </label>
);

export function useOnline() {
  const [online, saet] = useState(navigator.onLine);
  useEffect(() => {
    const f = () => saet(navigator.onLine);
    addEventListener('online', f);
    addEventListener('offline', f);
    return () => {
      removeEventListener('online', f);
      removeEventListener('offline', f);
    };
  }, []);
  return online;
}

const HJEM = 'hjemmeskaerm-nej';
/** iPhone i browseren: navigator.standalone findes kun hos Apple og er falsk, indtil appen åbnes fra hjemmeskærmen. */
const iBrowserPaaIPhone = () => (navigator as { standalone?: boolean }).standalone === false && navigator.maxTouchPoints > 0;

/** Appen på hjemmeskærmen har sine egne data, så rådet skal komme, før man gemmer noget. */
export function Hjemmeskaerm() {
  const [vis, saet] = useState(() => {
    try {
      return iBrowserPaaIPhone() && !localStorage.getItem(HJEM);
    } catch {
      return iBrowserPaaIPhone();
    }
  });
  if (!vis) return null;
  return (
    <div class="kort hjemmeskaerm">
      <strong>Læg appen på hjemmeskærmen først</strong>
      <p>Tryk på Del, og vælg Føj til hjemmeskærm. Kan du ikke se Del, så kig under de tre prikker.</p>
      <p>Åbn den altid fra ikonet. Det, du gemmer her i browseren, følger ikke med derover.</p>
      <button
        class="knap sekundaer"
        onClick={() => {
          try {
            localStorage.setItem(HJEM, '1');
          } catch {
            // Privat visning: så kommer rådet igen næste gang.
          }
          saet(false);
        }}
      >
        Vis det ikke igen
      </button>
    </div>
  );
}

export async function kopier(tekst: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(tekst);
    return true;
  } catch {
    return false;
  }
}

export const dansk = (iso: string) => new Date(iso.length === 10 ? iso + 'T12:00' : iso).toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' });
/** Datoen på telefonens eget ur, ikke UTC. */
export const iDag = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
/** Læser et tal skrevet med komma eller punktum. Et procenttegn eller "ml" bagefter er i orden. */
export const laesTal = (s: string) => (s.trim() ? Number(s.trim().replace(/\s*(%|ml)$/i, '').replace(',', '.')) : NaN);
