/** Forslag bag "Mettes knap", i rækkefølge. Mildt, med bobler eller fløde. */
export const mettesDrinks: { id: string; tekst: string; gaet?: true }[] = [
  { id: 'hugo-spritz', tekst: 'En favorit. Hyldeblomst, mynte og bobler.' },
  { id: 'limoncello-spritz', tekst: 'En favorit. Citronsmag fra skallen, ikke fra saften.' },
  { id: 'mild-mojito', tekst: 'Rom og mynte uden limesaft.' },
  { id: 'rom-hyld', tekst: 'Rom, mynte og hyldeblomst. En Hugo og en Mojito i samme glas.' },
  { id: 'bellini', tekst: 'Fersken og bobler. Ingen citrussaft, men lidt syre fra vinen.', gaet: true },
  { id: 'gin-hyld', tekst: 'Hyldeblomst, agurk og gin. Ingen citrussaft.', gaet: true },
  { id: 'hugo-kande', tekst: 'Hugo til otte. Samme drink, bare flere af dem.' },
  { id: 'hindbaer-spritz', tekst: 'Hindbær, mynte og bobler. Bygget som en Hugo.', gaet: true },
  { id: 'fersken-mynte', tekst: 'Mild, frisk og uden alkohol.', gaet: true },
  { id: 'pina-colada', tekst: 'Sød og cremet. Ananas har en blid syre.', gaet: true },
  { id: 'alexander', tekst: 'Cognac, kakao og fløde. Sød og blød, uden citrussaft.' },
  { id: 'irish-coffee', tekst: 'Varm kaffe, whiskey og kold fløde. Ingen citrussaft, men kaffe har selv lidt syre.' },
  { id: 'mojito', tekst: 'Den almindelige. Der er 20 ml limesaft i, så vælg den milde, hvis syren driller.' },
  { id: 'aperol-spritz', tekst: 'Samme stil og ingen citrussaft, men let bitter.', gaet: true },
  { id: 'hvidvinsspritz', tekst: 'Let og kold. Hvidvin har selv syre, så vælg en rund og mild vin. Den alkoholfri udgave har citronsaft i.', gaet: true },
];

/** Lægges i beskeden til Claude. Navnet sendes ikke med. */
export const mettesOenske = 'Det skal være mildt, friskt og lidt sødt i stil med Hugo Spritz, Limoncello Spritz og Mojito. Det må ikke smage syrligt, og der må ikke være saft fra citron, lime eller andre sure frugter i. Citrusskal er fint.';
