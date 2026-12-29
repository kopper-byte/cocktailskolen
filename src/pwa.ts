import { useEffect, useState } from 'preact/hooks';
import { gemKladderTilGenstart } from './komponenter/husk';

let ventende: ServiceWorker | null = null;
/** Brugeren har trykket Opdatér i denne fane. */
let trykket = false;
/** En anden fane har skiftet version. Denne venter på et tryk, så ugemt tekst ikke forsvinder. */
let foraeldet = false;
const lyttere = new Set<() => void>();
const sig = () => lyttere.forEach((f) => f());

const genstart = () => {
  gemKladderTilGenstart();
  location.reload();
};

export function startPwa() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  const sw = navigator.serviceWorker;
  let styret = !!sw.controller;
  sw.addEventListener('controllerchange', () => {
    if (trykket) {
      trykket = false;
      genstart();
    } else if (styret) {
      foraeldet = true;
      sig();
    }
    styret = true;
  });
  sw.register('./sw.js')
    .then((reg) => {
      const tjek = () => {
        if (reg.waiting && sw.controller) {
          ventende = reg.waiting;
          sig();
        }
      };
      tjek();
      reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', tjek));
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    })
    .catch((fejl) => console.error('Offline-delen kunne ikke startes', fejl));
}

export function usePwa() {
  const [, tegn] = useState(0);
  useEffect(() => {
    const f = () => tegn((n) => n + 1);
    lyttere.add(f);
    return () => void lyttere.delete(f);
  }, []);
  return {
    nyVersion: ventende !== null || foraeldet,
    opdater: () => {
      if (foraeldet) return genstart();
      trykket = true;
      ventende?.postMessage('opdater');
    },
  };
}
