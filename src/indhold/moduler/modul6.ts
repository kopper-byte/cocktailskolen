import type { Modul } from '../typer';

export const modul6: Modul = {
  nr: 6,
  titel: 'Lange drinks',
  kort: 'Bobler, urter og meget is. Lette at drikke, lette at ødelægge.',
  drinks: ['john-collins', 'mojito'],
  lektioner: [
    {
      id: '6.1',
      titel: 'Kulsyre og rækkefølge',
      minutter: 7,
      pointen: 'Boblerne skal i til sidst, være kolde og helst have fred.',
      hvorfor: [
        'Kulsyre er gas, der er presset ned i vand. Den vil gerne ud igen. Varme, omrøring og ru overflader hjælper den på vej. Derfor bruser lun danskvand over og er flad bagefter, mens kold bliver ved med at prikke.',
        'Rækkefølgen er: is, spiritus, citrus og sirup. Rør det sammen, mens der ikke er bobler at ødelægge. Hæld så det kolde danskvand i langs kanten, og løft én gang fra bunden med skeen. Færdig.',
        'Boblerne gør også noget ved smagen. De får syre til at virke skarpere og løfter duften op til næsen. Derfor har en [[highball|highball]] brug for lidt mere sødme, end du tror, når du smager på bunden alene.',
      ],
      proev: {
        brug: 'To høje glas, is, kold danskvand, lun danskvand, citron og sirup.',
        trin: [
          'Fyld begge glas med is. Kom 25 ml citron og 20 ml sirup i hvert, og rør.',
          'Hæld 100 ml kold danskvand langs kanten i glas 1. Løft én gang.',
          'Hæld 100 ml lun danskvand midt i glas 2. Rør rundt ti gange.',
          'Smag med det samme og igen efter fem minutter.',
        ],
        note: 'Det er citronvand. Kom gin i glas 1, så er det næsten en John Collins.',
      },
      smag: ['Glas 1 prikker på tungen. Glas 2 er mest sødt og surt vand.', 'Citronen virker skarpere i glasset med bobler, selv om målene er ens.'],
      fejl: { fejl: 'Du ryster det hele, også danskvandet.', ret: 'Ryst eller rør kun det, der ikke bobler. Bobler i en lukket shaker ender på loftet.' },
      quiz: [
        {
          tekst: 'Hvornår hælder du danskvandet i?',
          svar: [
            { tekst: 'Først, så resten kan blande sig i det', forklaring: 'Så skal du røre med boblerne i, og de forsvinder.' },
            { tekst: 'Til sidst', rigtigt: true, forklaring: 'Alt det, der kræver omrøring, er klaret. Boblerne får lov at være i fred.' },
            { tekst: 'Sammen med isen', forklaring: 'Isen skal i først, men danskvandet skal vente.' },
          ],
        },
        {
          tekst: 'Hvorfor skal danskvandet være koldt?',
          svar: [
            { tekst: 'Kold væske holder bedre på kulsyren', rigtigt: true, forklaring: 'Og så smelter der mindre is. To fordele for prisen af lidt plads i køleskabet.' },
            { tekst: 'Kold danskvand har mere smag', forklaring: 'Det smager af det samme. Det er boblerne, der overlever.' },
            { tekst: 'Det er kun for gæsternes skyld', forklaring: 'De får glæde af det, men grunden er fysisk: Lun væske slipper gassen hurtigere.' },
          ],
        },
        {
          tekst: 'Din John Collins virker sur, selv om bunden smagte fint, før danskvandet kom i. Hvorfor?',
          svar: [
            { tekst: 'Danskvand indeholder citron', forklaring: 'Ikke almindelig danskvand. Målene er de samme som før.' },
            { tekst: 'Isen er blevet sur', forklaring: 'Is er vand. Den kan smage af fryser, men ikke af citron.' },
            { tekst: 'Bobler får syre til at virke skarpere', rigtigt: true, forklaring: 'Giv den 5 ml sirup, og løft forsigtigt.' },
          ],
        },
      ],
    },
    {
      id: '6.2',
      titel: 'Urter uden bitterhed',
      minutter: 8,
      pointen: 'Tryk på urterne, til de dufter, og stop så.',
      hvorfor: [
        'Myntens duft sidder i små olielommer på overfladen af bladet. De går i stykker ved et let tryk. Inde i bladet sidder det grønne og bitre. Det kommer først ud, når du maser.',
        'Derfor skal [[muddleren|muddler]] presses ned og drejes lidt, fire-fem gange. Bladene skal være mørke og bløde, men hele. Er de blevet til pesto, er du gået for langt.',
        'Læg mynten i sammen med sirup og lime, så olien har noget at blande sig med. Med sukker i stedet for sirup skurer kornene mere på bladene, så tryk endnu lettere. Sæt til sidst en frisk kvist ved kanten. En god del af mynten i en Mojito drikker du med næsen.',
      ],
      proev: {
        brug: '16 mynteblade, lime, sirup, danskvand, is, to glas og en muddler eller træske.',
        trin: [
          'Kom 8 blade, 25 ml lime og 20 ml sirup i hvert glas.',
          'Glas 1: Tryk let fire gange. Bladene skal blive hele.',
          'Glas 2: Mas løs i 20 sekunder.',
          'Lad begge stå i to minutter. Fyld op med is og 100 ml danskvand.',
          'Smag glas 1 først. Tag en slurk vand, og smag så glas 2.',
        ],
        note: 'Glas 1 er en alkoholfri Mojito. Glas 2 er en påmindelse.',
      },
      smag: ['Glas 1 dufter grønt og friskt.', 'Glas 2 har en tør, græsagtig bitterhed bag på tungen, og du har blade mellem tænderne.'],
      fejl: { fejl: 'Du maser mynten, fordi du vil have mere smag.', ret: 'Brug flere blade i stedet for flere kræfter. To ekstra blade gør mere end 20 sekunders vold.' },
      quiz: [
        {
          tekst: 'Hvor sidder duften i et mynteblad?',
          svar: [
            { tekst: 'I stilken', forklaring: 'Stilken smager mest af stilk. Duften sidder på bladene.' },
            { tekst: 'Dybt inde i bladet', forklaring: 'Derinde sidder det grønne og bitre.' },
            { tekst: 'På overfladen', rigtigt: true, forklaring: 'Derfor er et let tryk eller et klap nok.' },
          ],
        },
        {
          tekst: 'Du vil have mere mynte i din Mojito. Hvad gør du?',
          svar: [
            { tekst: 'Bruger flere blade', rigtigt: true, forklaring: 'Så får du mere duft uden mere bitterhed.' },
            { tekst: 'Trykker hårdere', forklaring: 'Så får du bitterhed med i købet.' },
            { tekst: 'Lader den stå en time', forklaring: 'Isen smelter, og bladene bliver brune. Ingen af delene hjælper.' },
          ],
        },
        {
          tekst: 'Hvordan ser bladene ud, når du skal stoppe?',
          svar: [
            { tekst: 'Som pesto', forklaring: 'Så er du gået for langt.' },
            { tekst: 'Mørkere og bløde, men hele', rigtigt: true, forklaring: 'Olien er ude, og det bitre er stadig inde.' },
            { tekst: 'Helt uændrede', forklaring: 'Så er der ikke sket noget endnu. Et par tryk mere.' },
          ],
        },
      ],
    },
    {
      id: '6.3',
      titel: 'Highball-is',
      minutter: 8,
      pointen: 'Fyld glasset helt op med is, der ikke er våd, så smelter der mindst.',
      hvorfor: [
        'En lang drink skal holde længe, så her er isen vigtigere end i nogen anden. Du vil have stor masse og lille overflade: store terninger eller én lang stang, der fylder glasset.',
        'Isen skal være tør. Har den stået i en skål, er den dækket af vand, og det vand ryger direkte i drinken. Hæld det fra, eller tag isen fra fryseren i sidste øjeblik.',
        'Køl alt det andet også: glas, danskvand og gerne spiritus. Jo mindre isen skal køle, jo mindre smelter den. Knust is er noget andet. Den køler hurtigt og fortynder hurtigt. Det kan være meningen i en kraftig, sød drink, men sjældent i en Gin & Tonic.',
      ],
      proev: {
        brug: 'To høje glas, isterninger fra fryseren, kold danskvand, målebæger og sigte.',
        trin: [
          'Fyld glas 1 med is direkte fra fryseren.',
          'Skyl den samme mængde is under hanen, og kom den våd i glas 2.',
          'Hæld 150 ml kold danskvand i hvert glas.',
          'Vent fem minutter, og si væsken over i målebægeret, et glas ad gangen.',
          'Sammenlign. Alt over 150 ml er vand, du ikke bad om.',
        ],
      },
      smag: ['Glas 2 er fladere. Vandet på isen har tyndet det ud fra første sekund.', 'Kig på terningerne. De tørre er næsten hele.'],
      fejl: { fejl: 'Du lægger tre terninger i og kalder det en highball.', ret: 'Fyld op til kanten. Er der plads til en terning mere, så er der ikke is nok.' },
      quiz: [
        {
          tekst: 'Hvilken is smelter langsomst i en lang drink?',
          svar: [
            { tekst: 'Store terninger fra fryseren', rigtigt: true, forklaring: 'Meget masse, lille overflade og ikke noget vand udenpå.' },
            { tekst: 'Knust is', forklaring: 'Den har størst overflade og smelter hurtigst.' },
            { tekst: 'Terninger, der har stået fremme', forklaring: 'De er våde og på vej til at blive vand.' },
          ],
        },
        {
          tekst: 'Hvad gør du med vandet i bunden af isskålen?',
          svar: [
            { tekst: 'Hælder det med i, så intet går til spilde', forklaring: 'Så har du fortyndet drinken, før den er begyndt.' },
            { tekst: 'Ingenting, det er koldt', forklaring: 'Koldt vand er stadig vand.' },
            { tekst: 'Hælder det fra', rigtigt: true, forklaring: 'Så er det kun is, du køler med.' },
          ],
        },
        {
          tekst: 'Hvorfor skal gin og danskvand gerne være kolde i forvejen?',
          svar: [
            { tekst: 'Så smager ginen af mindre', forklaring: 'Kulde dæmper lidt duft, men det er ikke pointen.' },
            { tekst: 'Så skal isen køle mindre og smelter mindre', rigtigt: true, forklaring: 'Hver grad, du klarer i køleskabet, slipper isen for.' },
            { tekst: 'Så fryser drinken', forklaring: 'Det gør den ikke. Den holder sig bare kold længere.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én John Collins eller Mojito, som stadig er kold og prikkende efter ti minutter. Med eller uden alkohol.',
    opskrift: 'john-collins',
    tjek: [
      'Danskvandet var koldt og kom i til sidst.',
      'Glasset var fyldt til kanten med is, der ikke var våd.',
      'Jeg løftede kun én gang, efter at boblerne kom i.',
      'Brugte jeg mynte, var bladene hele.',
      'Den prikkede stadig efter ti minutter.',
    ],
  },
};
