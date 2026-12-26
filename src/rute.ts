import { useEffect, useState } from 'preact/hooks';

export interface Rute {
  dele: string[];
  valg: URLSearchParams;
}

function laes(): Rute {
  const [sti = '', valg = ''] = location.hash.replace(/^#\/?/, '').split('?');
  return { dele: sti.split('/').filter(Boolean), valg: new URLSearchParams(valg) };
}

export function useRute(): Rute {
  const [rute, saet] = useState(laes);
  useEffect(() => {
    const ved = () => saet(laes());
    addEventListener('hashchange', ved);
    return () => removeEventListener('hashchange', ved);
  }, []);
  return rute;
}

/** Skifter adresse uden at lægge et nyt trin i tilbage-knappen. */
export const erstat = (hash: string) => location.replace(hash);
