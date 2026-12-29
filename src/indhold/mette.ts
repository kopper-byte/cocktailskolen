/** Forslag bag "Mettes knap", i rækkefølge. Mildt og sødt, med bobler, sodavand eller fløde. */
export const mettesDrinks: { id: string; tekst: string; gaet?: true }[] = [
  { id: 'hugo-spritz', tekst: 'En favorit. Hyldeblomst, mynte og bobler.' },
  { id: 'limoncello-spritz', tekst: 'En favorit. Citronsmag fra skallen, ikke fra saften.' },
  { id: 'mild-mojito', tekst: 'Rom og mynte uden limesaft.' },
  { id: 'kongen-af-danmark', tekst: 'En favorit. Pernod og rød sodavand. Smager som bolsjet.' },
  { id: 'astronaut', tekst: 'En favorit. Vodka, grenadine og citronsodavand. Her uden limesaft.' },
  { id: 'rom-cola', tekst: 'En favorit. Rom og cola uden lime.' },
  { id: 'rom-hyld', tekst: 'Rom, mynte og hyldeblomst. En Hugo og en Mojito i samme glas.' },
  { id: 'bellini', tekst: 'Fersken og bobler. Ingen citrussaft, men lidt syre fra vinen.', gaet: true },
  { id: 'gin-hyld', tekst: 'Hyldeblomst, agurk og gin. Ingen citrussaft.', gaet: true },
  { id: 'hugo-kande', tekst: 'Hugo til otte. Samme drink, bare flere af dem.' },
  { id: 'hindbaer-spritz', tekst: 'Hindbær, mynte og bobler. Bygget som en Hugo.', gaet: true },
  { id: 'rom-hindbaer', tekst: 'Rom, mynte og rød sodavand. Lidt fra to favoritter.', gaet: true },
  { id: 'brandbil', tekst: 'Jägermeister og rød sodavand. Fætter til Kongen af Danmark.', gaet: true },
  { id: 'mild-gin-hass', tekst: 'Gin, mango og citronsodavand. Uden limesaft.', gaet: true },
  { id: 'isbjoern', tekst: 'Vodka, blå curaçao og citronsodavand. En Astronaut i blåt.', gaet: true },
  { id: 'limoncello-hindbaer', tekst: 'Limoncello og rød sodavand. To ting, hun kan lide.', gaet: true },
  { id: 'fersken-hindbaer', tekst: 'Ferskenlikør og rød sodavand. Sød og let.', gaet: true },
  { id: 'vanilje-cola', tekst: 'Vaniljevodka og cola. Rundere end Rom & Cola.', gaet: true },
  { id: 'pernod-citron', tekst: 'Pernod igen, men med citronsodavand.', gaet: true },
  { id: 'fersken-mynte', tekst: 'Mild, frisk og uden alkohol.', gaet: true },
  { id: 'pina-colada', tekst: 'Sød og cremet. Ananas har en blid syre.', gaet: true },
  { id: 'alexander', tekst: 'Cognac, kakao og fløde. Sød og blød, uden citrussaft.' },
  { id: 'white-russian', tekst: 'Vodka, kaffelikør og fløde. Sød og blød som en Alexander.', gaet: true },
  { id: 'slippery-nipple', tekst: 'Et shot med anis og fløde. Pernod møder Alexander.', gaet: true },
  { id: 'baby-guinness', tekst: 'Et shot med kaffelikør og flødelikør. Meget sødt.', gaet: true },
  { id: 'irish-coffee', tekst: 'Varm kaffe, whiskey og kold fløde. Ingen citrussaft, men kaffe har selv lidt syre.' },
  { id: 'mojito', tekst: 'Den almindelige. Der er 20 ml limesaft i, så vælg den milde, hvis syren driller.' },
];

/** Lægges i beskeden til Claude. Navnet sendes ikke med. */
export const mettesOenske = 'Det skal være mildt, friskt og sødt i stil med Hugo Spritz, Limoncello Spritz, Mojito, Pernod med rød sodavand, rom og cola og en Astronaut (vodka, grenadine og citronsodavand). Det må ikke smage syrligt, og der må ikke være saft fra citron, lime eller andre sure frugter i. Citrusskal er fint.';
