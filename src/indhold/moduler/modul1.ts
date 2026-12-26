import type { Modul } from '../typer';

export const modul1: Modul = {
  nr: 1,
  titel: 'Fundamentet',
  kort: 'Udstyr, mål og is. Det kedelige, der gør resten let.',
  drinks: ['gin-tonic'],
  lektioner: [
    {
      id: '1.1',
      titel: 'Udstyr, du faktisk skal bruge',
      minutter: 7,
      pointen: 'Du skal kunne måle, køle og si. Resten er møbler.',
      hvorfor: [
        'Alt udstyr løser et af tre problemer: at ramme mængden, at få drinken kold og at holde isen ude af glasset. Et [[målebæger|maalebaeger]] løser det første. En shaker eller et stort glas løser det andet. En [[si|si]] løser det tredje.',
        'Køb målebægeret først. Et syltetøjsglas med tætsluttende låg kan ryste. En lang teske kan røre. Køkkensigten kan si. Men intet i skuffen måler 25 ml uden at gætte.',
        'En citruspresser er det næste køb, fordi frisk saft betyder mere end en pæn shaker. En [[muddler|muddler]] kan vente. Bagenden af en træske har samme uddannelse.',
      ],
      proev: {
        brug: 'Et syltetøjsglas med låg eller en shaker, is, vand, en sigte og et glas.',
        trin: [
          'Fyld glasset halvt med is, og hæld cirka 1 dl koldt vand i.',
          'Luk låget. Vend det på hovedet over vasken i fem sekunder. Drypper det, så find et andet låg.',
          'Hold med begge hænder, én på låget og én i bunden, og ryst i 12 sekunder.',
          'Åbn, og si vandet op i et glas.',
        ],
        note: 'Ryst aldrig noget varmt eller med bobler i et lukket glas. Trykket skal ud et sted, og det er låget.',
      },
      smag: [
        'Mærk på glasset udenpå. Det skal være så koldt, at du har lyst til at slippe.',
        'Se på vandet. Små isstumper betyder, at din si er for grov, eller at isen gik i stykker. Begge dele er i orden i dag.',
      ],
      fejl: {
        fejl: 'Du køber et sæt med 14 dele og bruger de tre.',
        ret: 'Begynd med målebæger og citruspresser. Køb først det næste, når du har savnet det to gange.',
      },
      quiz: [
        {
          tekst: 'Du må kun købe én ting i dag. Hvad er det?',
          svar: [
            { tekst: 'En shaker', forklaring: 'Praktisk, men et syltetøjsglas med tæt låg kan ryste i mellemtiden.' },
            { tekst: 'Et målebæger', rigtigt: true, forklaring: 'Alt andet har en stedfortræder i køkkenet. Præcise mål har ikke.' },
            { tekst: 'En muddler', forklaring: 'Bagenden af en træske gør det samme.' },
          ],
        },
        {
          tekst: 'Hvad er sien til for?',
          svar: [
            { tekst: 'At holde isen ude af glasset', rigtigt: true, forklaring: 'Isen har gjort sit arbejde. Bliver den i drinken, fortynder den bare videre.' },
            { tekst: 'At gøre drinken koldere', forklaring: 'Kulden kommer fra isen, mens du ryster eller rører. Sien køler ingenting.' },
            { tekst: 'At give skum', forklaring: 'Skum kommer af at ryste. En fin si fjerner faktisk lidt af det.' },
          ],
        },
        {
          tekst: 'Hvad må du ikke ryste i et lukket glas?',
          svar: [
            { tekst: 'Citronsaft og sirup', forklaring: 'Det er netop den slags, der har godt af at blive rystet.' },
            { tekst: 'Vand og is', forklaring: 'Helt ufarligt, og en billig måde at øve sig på.' },
            { tekst: 'Danskvand', rigtigt: true, forklaring: 'Boblerne laver tryk, og låget flyver af. Bobler hældes på til sidst.' },
          ],
        },
      ],
    },
    {
      id: '1.2',
      titel: 'Mål præcist',
      minutter: 7,
      pointen: 'Fem ml lyder af ingenting, men i en lille drink er det forskellen på frisk og sur.',
      hvorfor: [
        'En [[daiquiri|daiquiri]] har cirka 20 ml [[sirup|sirup]]. Rammer du 5 ml ved siden af, er sødmen en fjerdedel forkert. Så meget kan alle smage.',
        'Det andet problem er gentagelsen. Hælder du på øjemål, og bliver drinken god, ved du ikke hvorfor. Bliver den dårlig, ved du heller ikke hvorfor. Målte du, kan du ændre én ting og lære noget.',
        'Øjemål er også dårligere, end det føles. Et bredt glas ser tomt ud, og et smalt ser fuldt ud. Bægeret er ligeglad med, hvordan det ser ud.',
      ],
      proev: {
        brug: 'Målebæger, vand, et glas og en køkkenvægt, hvis du har en.',
        trin: [
          'Hæld det, du tror er 25 ml vand, i et glas. Hæld det over i målebægeret, og skriv tallet ned.',
          'Gør det fem gange. Kig ikke på de gamle tal undervejs.',
          'Kontrollér bægeret: 25 ml vand skal veje cirka 25 g.',
          'Hæld til sidst 25 ml med bægeret i øjenhøjde. Læs af ved overfladens laveste punkt.',
        ],
      },
      smag: [
        'Kig på afstanden mellem dit laveste og dit højeste tal. Den siger mere end gennemsnittet.',
        'Læg mærke til, om du hælder mere, når glasset er bredt. Det gør de fleste.',
      ],
      fejl: {
        fejl: 'Du holder bægeret skråt eller måler i forbifarten hen over shakeren.',
        ret: 'Stil det på bordet, eller hold det vandret i øjenhøjde. Hæld ved siden af shakeren, så et spild ikke bliver en ingrediens.',
      },
      quiz: [
        {
          tekst: 'Opskriften siger 20 ml sirup. Du hælder 25. Hvor meget for meget er det?',
          svar: [
            { tekst: 'En fjerdedel', rigtigt: true, forklaring: '5 ud af 20 er 25 %. I en lille drink er små fejl store.' },
            { tekst: 'Cirka 5 %', forklaring: 'Fem ml er ikke fem procent. Det skal ses i forhold til de 20.' },
            { tekst: 'Så lidt, at ingen mærker det', forklaring: 'Sødmen vipper tydeligt. Prøv det i modul 2.' },
          ],
        },
        {
          tekst: 'Hvad er den bedste grund til at måle, også når du er øvet?',
          svar: [
            { tekst: 'Det ser professionelt ud', forklaring: 'Måske, men drinken kan ikke se dig.' },
            { tekst: 'Du kan gentage det gode og rette det dårlige', rigtigt: true, forklaring: 'Uden tal er hver drink et nyt forsøg uden hukommelse.' },
            { tekst: 'Det går hurtigere', forklaring: 'Lidt langsommere, faktisk. Til gengæld skal du sjældnere lave den om.' },
          ],
        },
        {
          tekst: 'Hvordan kontrollerer du dit målebæger?',
          svar: [
            { tekst: 'Sammenligner det med et shotglas', forklaring: 'Shotglas findes i mange størrelser. Så har du to ukendte i stedet for én.' },
            { tekst: 'Stoler på stregerne', forklaring: 'Som regel går det godt. Men det tager ét minut at vide det.' },
            { tekst: 'Vejer 25 ml vand', rigtigt: true, forklaring: 'En ml vand vejer meget tæt på ét gram. Spiritus er lettere, så brug vand.' },
          ],
        },
      ],
    },
    {
      id: '1.3',
      titel: 'Is er en ingrediens',
      minutter: 10,
      pointen: 'Isen køler ved at smelte, så kulde og vand kommer altid sammen.',
      hvorfor: [
        'Når is smelter, trækker den varme ud af drinken. Det er dér, det meste af kulden kommer fra. [[Smeltevandet|smeltevand]] er altså ikke et uheld, men prisen for en kold drink. Uden det ville den smage skarpt og smalt.',
        'Mængden af is er vigtig. To terninger skal smelte næsten helt for at køle et glas, og så er de væk. Et fyldt glas kan køle det samme og stadig have masser af is tilbage til at holde kulden.',
        'Størrelsen tæller også. Knust is har stor overflade og smelter hurtigt. Store terninger smelter langsommere. Og is smager af det, den har stået ved siden af. Ligger den hos fiskefileterne, så får du det at vide.',
      ],
      proev: {
        brug: 'To ens glas, is, 3 dl vand eller tonic i stuetemperatur, sigte og målebæger.',
        trin: [
          'Læg to terninger i det ene glas. Fyld det andet helt op med is.',
          'Hæld 100 ml i hvert glas. Smag efter ét minut.',
          'Vent ti minutter, og smag igen.',
          'Si væsken fra, og mål den. Alt over 100 ml er smeltevand.',
          'Lav så én Gin & Tonic i et glas, der er fyldt helt op med is.',
        ],
        note: 'Øvelsen virker lige så godt med vand. Den alkoholfri Gin & Tonic er også en rigtig drink.',
      },
      smag: [
        'Er glasset med to terninger stadig koldt efter ti minutter, eller er isen væk?',
        'Smag på en bar isterning. Smager den af fryser, så smager din drink også af fryser.',
      ],
      fejl: {
        fejl: 'Du sparer på isen, fordi du vil undgå en tynd drink.',
        ret: 'Fyld glasset helt op. Det er de få, ensomme terninger, der forsvinder og efterlader en lunken drink.',
      },
      quiz: [
        {
          tekst: 'Hvor kommer det meste af kulden fra?',
          svar: [
            { tekst: 'Fra luften mellem terningerne', forklaring: 'Luft køler dårligt. Derfor skal isen røre ved væsken.' },
            { tekst: 'Fra glasset', forklaring: 'Et koldt glas hjælper med at holde kulden, men det skaber ikke ret meget af den.' },
            { tekst: 'Fra isen, der smelter', rigtigt: true, forklaring: 'Smeltningen trækker varme ud af drinken. Derfor får du altid lidt vand med.' },
          ],
        },
        {
          tekst: 'Din Gin & Tonic er lunken og tynd efter ti minutter. Hvad gør du næste gang?',
          svar: [
            { tekst: 'Bruger færre isterninger', forklaring: 'Så smelter de endnu hurtigere væk, og intet holder kulden.' },
            { tekst: 'Fylder glasset helt op med is', rigtigt: true, forklaring: 'Der er is nok til at køle og stadig noget tilbage. Brug også kold tonic.' },
            { tekst: 'Hælder mere gin i', forklaring: 'Så bliver den stærk og lunken. Det løser ingen af de to problemer.' },
          ],
        },
        {
          tekst: 'Hvorfor smelter knust is hurtigere end store terninger?',
          svar: [
            { tekst: 'Den har større overflade', rigtigt: true, forklaring: 'Mere overflade mod væsken betyder hurtigere køling og hurtigere fortynding.' },
            { tekst: 'Den er varmere', forklaring: 'Ikke hvis den kommer fra samme fryser. Det er formen, der gør forskellen.' },
            { tekst: 'Den indeholder mere vand', forklaring: 'Is er vand uanset størrelse. Gram for gram er der lige meget.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én Gin & Tonic, som du kan gentage præcis i morgen. Med eller uden alkohol.',
    opskrift: 'gin-tonic',
    tjek: [
      'Jeg målte ginen eller limen op i stedet for at hælde på øjemål.',
      'Glasset var fyldt helt op med is.',
      'Tonicen var kold, før jeg hældte den i.',
      'Jeg rørte kun én gang, og boblerne prikker stadig.',
      'Efter ti minutter var den stadig kold.',
    ],
  },
};
