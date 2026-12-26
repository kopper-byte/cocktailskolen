import { useState } from 'preact/hooks';

/** Indtastninger, der ikke er gemt endnu. Lever, så længe appen er åben, så et tryk på tilbage ikke sletter dem. */
const kladder = new Map<string, Map<string, unknown>>();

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
