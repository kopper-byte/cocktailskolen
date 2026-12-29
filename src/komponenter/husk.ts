import { useState } from 'preact/hooks';

/** Indtastninger, der ikke er gemt endnu. Lever, så længe appen er åben, så et tryk på tilbage ikke sletter dem. */
const kladder = new Map<string, Map<string, unknown>>();

/** Når appen selv genindlæser for at opdatere, ligger kladderne i fanen imens. Ellers forsvinder ugemt tekst. */
const NOEGLE = 'kladder';
export function gemKladderTilGenstart() {
  try {
    if (kladder.size) sessionStorage.setItem(NOEGLE, JSON.stringify([...kladder].map(([f, m]) => [f, [...m]])));
  } catch {
    // Ingen plads eller adgang. Så genindlæses uden.
  }
}
try {
  const gemt = sessionStorage.getItem(NOEGLE);
  sessionStorage.removeItem(NOEGLE);
  if (gemt) for (const [f, felter] of JSON.parse(gemt) as [string, [string, unknown][]][]) kladder.set(f, new Map(felter));
} catch {
  // Kan ikke læses. Så starter felterne tomme.
}
/** En værdi, der hører til en kladde, men ikke er et felt på skærmen. */
export const laesHusket = <T,>(form: string, felt: string) => kladder.get(form)?.get(felt) as T | undefined;
export const saetHusket = (form: string, felt: string, v: unknown) => void kladder.set(form, new Map([...(kladder.get(form) ?? []), [felt, v]]));

/** Som useState, men værdien findes stadig, hvis skærmen forlades og åbnes igen. */
export function useHusket<T>(form: string, felt: string, start: T): [T, (v: T) => void] {
  const [v, saet] = useState<T>(() => (kladder.get(form)?.has(felt) ? (kladder.get(form)!.get(felt) as T) : start));
  return [
    v,
    (ny) => {
      if (!kladder.has(form)) kladder.set(form, new Map());
      kladder.get(form)!.set(felt, ny);
      saet(ny);
    },
  ];
}
export const harKladde = (form: string) => kladder.has(form);
export const glem = (form: string) => void kladder.delete(form);
