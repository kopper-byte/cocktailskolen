import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';

/** Et ark, der kommer op fra bunden. Lukkes med knappen, tilbage-tasten eller et tryk udenfor. */
export function Ark({ titel, luk, children }: { titel: string; luk: () => void; children: ComponentChildren }) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => d.current?.showModal(), []);
  return (
    <dialog ref={d} aria-label={titel} onClose={() => {
        luk();
        // Er knappen, der åbnede arket, væk, skal tastatur og skærmlæser ikke ende i ingenting.
        setTimeout(() => document.activeElement === document.body && document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }));
      }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div>
        <strong class="arktitel">{titel}</strong>
        {children}
        <button class="knap" onClick={() => d.current?.close()}>
          Luk
        </button>
      </div>
    </dialog>
  );
}
