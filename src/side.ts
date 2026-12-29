let foerste = true;

/** Sætter titlen og flytter fokus til overskriften, præcis som ved et almindeligt sideskift. Kaldes, når skærmen har sin overskrift. */
export function meldSide() {
  const h1 = document.querySelector<HTMLElement>('main h1');
  document.title = h1 ? `${h1.textContent} - Cocktailskolen` : 'Cocktailskolen';
  if (!h1) return;
  h1.tabIndex = -1;
  if (!foerste) h1.focus({ preventScroll: true });
  foerste = false;
}
