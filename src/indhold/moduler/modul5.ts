import type { Modul } from '../typer';

export const modul5: Modul = {
  nr: 5,
  titel: 'Bitter og aroma',
  kort: 'Det, der fylder mindst og betyder mest.',
  drinks: ['old-fashioned', 'negroni'],
  lektioner: [
    {
      id: '5.1',
      titel: 'Bitters som krydderi',
      minutter: 8,
      pointen: 'Bitters er drinkens salt og peber: Du savner dem først, når de mangler.',
      hvorfor: [
        '[[Bitters|bitters]] er bark, rødder og krydderier trukket ud i spiritus. Smagen er så kraftig, at den måles i stænk. Et par stænk gør ikke drinken bitter. De binder de andre smage sammen og giver dybde.',
        'Bitterhed er også en modvægt til sødme, ligesom syre er det. Derfor kan en Old Fashioned være sød uden en dråbe citron. I en Negroni er bitterheden ikke krydderi, men en af de tre bærende dele.',
        'Et stænk er ikke et præcist mål. Det afhænger af flasken, og hvor hårdt du ryster den. Brug den samme flaske på den samme måde, så ved du, hvad dit stænk er. Og husk, at bitters er spiritus. Selv få stænk hører ikke hjemme i en drink helt uden alkohol.',
      ],
      proev: {
        brug: 'Bitters, danskvand, sirup og tre glas.',
        trin: [
          'Hæld 100 ml danskvand og 5 ml sirup i hvert glas.',
          'Glas 1 får ingen bitters. Glas 2 får ét stænk. Glas 3 får fire.',
          'Smag dem i rækkefølge.',
          'Find det glas, hvor det smager af mere, uden at du kan sige, at det smager af bitters.',
        ],
        note: 'Der er meget lidt alkohol i øvelsen, men ikke nul. Undgår du alkohol helt, så brug stærk, kold te i stigende mængde: 0, 5 og 20 ml.',
      },
      smag: ['Glas 1 er bare sødt vand.', 'Glas 2 smager af mere, men det er svært at sige hvorfor. Det er meningen.', 'Glas 3 smager af bitters.'],
      fejl: { fejl: 'Du springer bitters over, fordi to stænk ikke kan gøre en forskel.', ret: 'Lav øvelsen. Smag så en Old Fashioned før og efter bitters.' },
      quiz: [
        {
          tekst: 'Hvad gør to stænk bitters i en Old Fashioned?',
          svar: [
            { tekst: 'Gør den bitter', forklaring: 'To stænk er for lidt til det. Så skulle du bruge meget mere.' },
            { tekst: 'Gør den stærkere', forklaring: 'Bitters er stærk, men to stænk flytter næsten ingenting.' },
            { tekst: 'Binder smagene sammen og giver modvægt til sukkeret', rigtigt: true, forklaring: 'Som krydderi i mad. Du smager helheden, ikke krydderiet.' },
          ],
        },
        {
          tekst: 'Hvad er forskellen på bitterheden i en Negroni og i en Manhattan?',
          svar: [
            { tekst: 'I Negroni er den en bærende del, i Manhattan er den krydderi', rigtigt: true, forklaring: 'Campari fylder en tredjedel. Angostura fylder et stænk eller to.' },
            { tekst: 'Der er ingen forskel', forklaring: 'Smag dem ved siden af hinanden. Eller kig bare på målene.' },
            { tekst: 'Manhattan er mest bitter', forklaring: 'Den er mest sød og krydret. Bitterheden ligger i baggrunden.' },
          ],
        },
        {
          tekst: 'En gæst drikker slet ikke alkohol. Må du bruge et stænk bitters?',
          svar: [
            { tekst: 'Ja, det er så lidt', forklaring: 'Det er ikke din beslutning. Bitters er spiritus, også i små mængder.' },
            { tekst: 'Nej, brug noget andet', rigtigt: true, forklaring: 'Stærk te eller citrusskal giver også dybde. Er du i tvivl, så spørg.' },
            { tekst: 'Ja, alkoholen forsvinder i isen', forklaring: 'Is fjerner ikke alkohol. Den fortynder den.' },
          ],
        },
      ],
    },
    {
      id: '5.2',
      titel: 'Citrusskal og olier',
      minutter: 9,
      pointen: 'Saften smages på tungen, men olien i skallen smages med næsen.',
      hvorfor: [
        'Det farvede yderste af skallen er fuldt af små lommer med [[olie|citrusolie]]. Klemmer du skallen, sprøjter olien ud som en fin tåge. Den lægger sig på overfladen, og du møder den, hver gang du løfter glasset.',
        'Det meste af det, vi kalder smag, er duft. Derfor kan en skal ændre en hel drink uden at gøre den sur eller sød.',
        'Det hvide under skallen er bittert og dufter ikke af ret meget. Skær derfor tyndt. Vælg en fast frugt, og vask den i varmt vand, for skallen kan have voks på. Skær den først, når drinken er klar. Efter få minutter er en god del af duften væk.',
      ],
      proev: {
        brug: 'En vasket appelsin, en skræller, og én Old Fashioned med eller uden alkohol.',
        trin: [
          'Skær et stykke skal på cirka 2 × 5 cm. Hold den op, og se, om der er meget hvidt på.',
          'Smag på drinken uden skal. Læg mærke til duften.',
          'Hold skallen over glasset med den farvede side nedad, og klem den på langs.',
          'Kig på overfladen fra siden. Den tynde film er olien.',
          'Smag igen. Gnid så skallen på kanten, og smag en sidste gang.',
        ],
        note: 'Det er den samme drink hele vejen. Kun næsen har fået noget nyt.',
      },
      smag: ['Før: whiskey, sukker og krydderi. Efter: appelsin, før glasset når munden.', 'Hold dig for næsen, og tag en tår. Appelsinen forsvinder. Så ved du, hvor den sad.'],
      fejl: { fejl: 'Du lægger skallen i uden at klemme den.', ret: 'Så ligger duften stadig i lommerne. Klem den over glasset først, og læg den i bagefter.' },
      drinks: ['old-fashioned'],
      quiz: [
        {
          tekst: 'Hvilken side vender nedad, når du klemmer skallen?',
          svar: [
            { tekst: 'Den hvide', forklaring: 'Så rammer olien dig i ansigtet i stedet for drinken.' },
            { tekst: 'Den farvede', rigtigt: true, forklaring: 'Olien sidder yderst og sprøjter væk fra den side.' },
            { tekst: 'Det er lige meget', forklaring: 'Prøv begge veje mod lyset. Du kan se, hvor tågen kommer fra.' },
          ],
        },
        {
          tekst: 'Hvorfor skal du undgå for meget af det hvide?',
          svar: [
            { tekst: 'Det er bittert', rigtigt: true, forklaring: 'Det giver bitterhed uden duft. Skær tyndt.' },
            { tekst: 'Det er giftigt', forklaring: 'Det er ufarligt. Det smager bare ikke godt.' },
            { tekst: 'Det gør drinken sur', forklaring: 'Syren sidder i saften. Det hvide er bittert.' },
          ],
        },
        {
          tekst: 'Hvad ændrer olien fra skallen mest?',
          svar: [
            { tekst: 'Styrken', forklaring: 'Der er ingen alkohol i en appelsinskal.' },
            { tekst: 'Syren', forklaring: 'Der er næsten ingen syre i skallen. Den sidder i saften.' },
            { tekst: 'Duften', rigtigt: true, forklaring: 'Og duft er det meste af det, vi kalder smag.' },
          ],
        },
      ],
    },
    {
      id: '5.3',
      titel: 'Garniture med et formål',
      minutter: 6,
      pointen: 'Kan du ikke sige, hvad garnituren gør, så lad den ligge.',
      hvorfor: [
        'En god [[garniture|garniture]] gør mindst én af tre ting. Den dufter, som en myntekvist gør. Den smager, som en oliven eller en saltkant gør. Eller den kan bruges til at rette med, som en limebåd ved siden af en Gin & Tonic.',
        'Placeringen betyder noget. Mynte skal stå tæt på sugerøret eller kanten, så næsen når den. Klap den let mellem hænderne først, så dufter den mere.',
        'Salt på hele kanten tvinger alle til at smage det hver gang. Salt på den halve kant giver gæsten et valg. Og en Daiquiri skal ikke have noget. Det er også en beslutning, og den er gratis.',
      ],
      proev: {
        brug: 'Danskvand, is, tre glas, lime, mynte og lidt salt.',
        trin: [
          'Fyld tre glas med is og 100 ml danskvand.',
          'Glas 1 får en limebåd, du klemmer og lægger i.',
          'Glas 2 får en klappet myntekvist helt ude ved kanten.',
          'Glas 3 får lime på den halve kant og salt på det samme stykke.',
          'Drik af alle tre, og sæt ord på, hvad garnituren gjorde.',
        ],
      },
      smag: ['Lime ændrer smagen. Mynte ændrer næsten kun duften.', 'Salt får limen til at virke tydeligere og danskvandet mindre bittert.'],
      fejl: { fejl: 'Du pynter med noget, der ikke er i drinken og ikke passer til den.', ret: 'Vælg noget, der gentager eller løfter en smag, der allerede er i glasset. Ellers er ingenting et godt valg.' },
      quiz: [
        {
          tekst: 'Hvorfor klapper du mynten, før du sætter den i?',
          svar: [
            { tekst: 'For at få den til at dufte', rigtigt: true, forklaring: 'Klappet åbner lidt af bladenes olie uden at mase dem.' },
            { tekst: 'For at ryste vandet af', forklaring: 'Det sker også, men det er duften, vi er ude efter.' },
            { tekst: 'For at vække gæsterne', forklaring: 'Bivirkning. Formålet er duften.' },
          ],
        },
        {
          tekst: 'Hvorfor kun salt på den halve kant?',
          svar: [
            { tekst: 'For at spare salt', forklaring: 'Salt er billigt. Det handler om at give et valg.' },
            { tekst: 'Fordi salt smelter isen', forklaring: 'Saltet på ydersiden rører ikke isen.' },
            { tekst: 'Så man kan vælge med eller uden', rigtigt: true, forklaring: 'Og så kan du sammenligne. Det er to forskellige drinks.' },
          ],
        },
        {
          tekst: 'Din drink er god, men du synes, den ser bar ud. Hvad gør du?',
          svar: [
            { tekst: 'Finder på et eller andet', forklaring: 'Noget, der ikke gør noget, er i vejen.' },
            { tekst: 'Spørger, om duften mangler noget', rigtigt: true, forklaring: 'Er svaret ja, så giv den skal eller urt. Er svaret nej, så server den.' },
            { tekst: 'Sætter en paraply i', forklaring: 'Den dufter ikke, smager ikke og retter ingenting. Men den holder regnen ude.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én Old Fashioned eller Negroni, og smag den før og efter hvert lille tillæg: bitters, skal og tid. Den alkoholfri udgave kan det samme.',
    opskrift: 'old-fashioned',
    tjek: [
      'Jeg smagte, før skallen kom til, og igen bagefter.',
      'Jeg klemte skallen med den farvede side mod drinken.',
      'Der var kun lidt hvidt på skallen.',
      'Jeg kan sige, hvad garnituren gør i min drink.',
      'Jeg smagte igen efter ti minutter og lagde mærke til forskellen.',
    ],
  },
};
