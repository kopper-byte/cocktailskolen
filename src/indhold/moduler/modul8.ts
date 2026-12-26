import type { Modul } from '../typer';

export const modul8: Modul = {
  nr: 8,
  titel: 'Din egen drink',
  kort: 'Nu er det dig, der bestemmer. Og dig, der har skylden.',
  drinks: [],
  lektioner: [
    {
      id: '8.1',
      titel: 'Fra idé til skabelon',
      minutter: 9,
      pointen: 'Begynd med én sætning og en familie, ikke med en flaske.',
      hvorfor: [
        'En idé som "noget med hindbær" kan blive til alt. "En frisk, syrlig drink med hindbær til en varm aften" peger på en [[sour|sour]] eller en [[highball|highball]]. Sætningen vælger familien, og familien giver dig målene.',
        'Brug [[skabelonen|skabelon]] som udgangspunkt. En sour begynder ved 60 ml stærkt, 25 ml surt og 20 ml sødt. Sæt så din idé ind på én af pladserne. Hindbærsirup kan stå på det sødes plads. Resten holder du enkelt.',
        'Lad én smag føre. En drink med tre hovedroller har ingen. Og skær ned til sidst: Kan du fjerne en ingrediens, uden at nogen savner den, så skulle den ikke have været der.',
      ],
      proev: {
        brug: 'Papir og blyant. Ingen is, ingen flasker.',
        trin: [
          'Skriv én sætning: Hvordan skal drinken smage, og hvornår skal den drikkes?',
          'Vælg familie ud fra sætningen.',
          'Skriv skabelonens mål op, og sæt din idé ind på én plads.',
          'Vælg resten, så det støtter den ene smag.',
          'Streg én ting ud. Er den stadig din drink?',
          'Opret den som et udkast i appen.',
        ],
        note: 'Drinken må gerne være uden alkohol. Så vælger du te, juice eller urter til det stærkes plads.',
      },
      smag: ['Læs opskriften højt, og forestil dig første tår. Kan du ikke det, er der for meget i.', 'Er der både noget, der løfter, og noget, der holder igen?'],
      fejl: { fejl: 'Du begynder med det, der står bagest i skabet.', ret: 'Begynd med sætningen. Flasken må komme med, hvis den passer på en plads.' },
      handling: { tekst: 'Opret din drink', link: '#/egen/ny' },
      quiz: [
        {
          tekst: 'Hvad er den bedste begyndelse?',
          svar: [
            { tekst: '"Jeg har en likør, der skal bruges"', forklaring: 'Det er et lagerproblem, ikke en idé. Men den kan få en plads senere.' },
            { tekst: '"Noget friskt og bittert før maden"', rigtigt: true, forklaring: 'Smag og anledning på plads. Så er familien næsten valgt.' },
            { tekst: '"Noget helt nyt"', forklaring: 'Det siger ikke, hvordan den skal smage.' },
          ],
        },
        {
          tekst: 'Du vil bruge hindbærsirup i en sour. Hvilken plads skal den have?',
          svar: [
            { tekst: 'Det sødes', rigtigt: true, forklaring: 'Den erstatter den almindelige sirup. Så holder skelettet.' },
            { tekst: 'Det stærkes', forklaring: 'Så mangler der noget at bære drinken, og den bliver meget sød.' },
            { tekst: 'Oven i det hele', forklaring: 'Så er der dobbelt sødme, og balancen vælter.' },
          ],
        },
        {
          tekst: 'Din drink har syv ingredienser og smager rodet. Hvad gør du?',
          svar: [
            { tekst: 'Tilføjer noget, der samler den', forklaring: 'Otte er sjældent svaret, når syv er for mange.' },
            { tekst: 'Giver den mere garniture', forklaring: 'Pynt retter ikke rod.' },
            { tekst: 'Fjerner én ad gangen, til nogen savner noget', rigtigt: true, forklaring: 'Det, der ikke bliver savnet, var i vejen.' },
          ],
        },
      ],
    },
    {
      id: '8.2',
      titel: 'Test i små portioner',
      minutter: 10,
      pointen: 'Lav en tredjedel, ret én ting, og skriv alt ned.',
      hvorfor: [
        'De første udgaver bliver sjældent gode. Det er sådan, det er. Lav dem derfor små. Med 20 ml spiritus i hver kan du sammenligne tre udgaver for prisen på én drink.',
        'I små portioner fylder målefejl mere. Ti ml er lette at måle, men 3 ml er svære. Brug en teske, som er 5 ml, eller en køkkenvægt. Små mængder bliver også hurtigere tynde, så ryst kortere og med færre terninger.',
        'Smag dem ved siden af hinanden, ikke efter hinanden. Hukommelsen er dårlig til smag. Skriv ned med det samme, for den er også dårlig til resten. Og stop efter tre. Trætte smagsløg synes, at alt mangler noget.',
      ],
      proev: {
        brug: 'Din opskrift fra 8.1, tre små glas, teske eller vægt, is, vand og noget at skrive på.',
        trin: [
          'Del dine mål med tre. Lav udgave A præcis efter opskriften.',
          'Smag, og sæt ét ord på det, der mangler.',
          'Lav udgave B med én ændring.',
          'Smag A og B ved siden af hinanden. Vælg den bedste.',
          'Lav C med én ændring mere, eller stop, hvis B er god.',
          'Skriv den endelige opskrift og dit "næste gang" i logbogen.',
        ],
        note: 'Tre udgaver med 20 ml spiritus er omtrent én stærk drink. Smag, og hæld resten ud. Fortsæt en anden dag, hvis den ikke er der endnu.',
      },
      smag: ['Får du lyst til en tår til? Det er en bedre prøve end første indtryk.', 'Lad den stå i fem minutter, og smag igen. En god drink tåler at blive drukket langsomt.'],
      fejl: { fejl: 'Du laver fem udgaver på en aften, og den sidste smager af alt.', ret: 'Højst tre, med vand imellem. De bedste rettelser kommer ofte dagen efter.' },
      handling: { tekst: 'Skriv i logbogen', link: '#/logbog/ny' },
      quiz: [
        {
          tekst: 'Hvorfor smager du udgaverne ved siden af hinanden?',
          svar: [
            { tekst: 'Det er hyggeligere', forklaring: 'Det kan det være. Men det er sammenligningen, du skal bruge.' },
            { tekst: 'Vi husker smag dårligt', rigtigt: true, forklaring: 'Forskelle er lette at finde, når begge glas står foran dig.' },
            { tekst: 'Så går isen ikke til spilde', forklaring: 'Isen er ligeglad. Det handler om at kunne sammenligne.' },
          ],
        },
        {
          tekst: 'Hvad skal du passe på, når portionen er lille?',
          svar: [
            { tekst: 'At den bliver for stærk', forklaring: 'Forholdet er det samme, så styrken er det også, hvis du måler rigtigt.' },
            { tekst: 'At den ikke bliver kold', forklaring: 'Små mængder bliver hurtigt kolde. Det er vandet, du skal holde øje med.' },
            { tekst: 'Målefejl og for meget smeltevand', rigtigt: true, forklaring: '2 ml forkert betyder tre gange så meget her. Mål med teske eller vægt, og ryst kortere.' },
          ],
        },
        {
          tekst: 'Du har smagt tre udgaver, og ingen er helt rigtige. Hvad nu?',
          svar: [
            { tekst: 'Skriver ned, hvad der mangler, og fortsætter en anden dag', rigtigt: true, forklaring: 'Smagsløgene er trætte, og noterne husker for dig.' },
            { tekst: 'Laver tre til', forklaring: 'De bliver sværere at bedømme, og du har drukket mere, end øvelsen er værd.' },
            { tekst: 'Vælger den stærkeste', forklaring: 'Styrke er ikke det samme som smag.' },
          ],
        },
      ],
    },
    {
      id: '8.3',
      titel: 'Batch til gæster',
      minutter: 9,
      pointen: 'Bland før gæsterne kommer, og husk det vand, isen ellers ville have givet.',
      hvorfor: [
        'Et [[batch|batch]] er mange drinks blandet på én gang. Rørte drinks egner sig bedst, for de holder sig. Gang målene op, og hæld dem på en ren flaske.',
        'Du rører ikke hver drink med is, så [[smeltevandet|smeltevand]] mangler. Det må du selv tilsætte: cirka 20-25 % af blandingen. Otte Manhattan er 480 ml rye og 240 ml vermouth. Det er 720 ml, så begynd med 160 ml koldt vand. Stil flasken på køl i nogle timer.',
        'Citrus mister friskhed, så pres og bland samme dag. Bobler skal først i glasset. Bitters skaleres forsigtigt: Begynd med tre fjerdedele, og smag til. Skriv navn, dato, allergener og genstande pr. glas på flasken. Folk vil gerne vide, hvad de får. Hav altid noget godt uden alkohol klar.',
      ],
      proev: {
        brug: 'Stærk, kold te, kirsebærsaft, sirup 2:1, vand, en ren flaske og målebæger.',
        trin: [
          'Åbn Manhattan, vælg Alkoholfri, og skru op til 4 drinks.',
          'Bland det hele i en kande, og mål, hvor meget der er.',
          'Tag 22 % af det i koldt vand. For 340 ml er det cirka 75 ml. Kom to tredjedele i, og smag.',
          'Tilsæt resten lidt ad gangen, til den er rund.',
          'Hæld på flaske, stil den på køl, og skriv en etiket.',
          'Servér i kolde glas uden is.',
        ],
        note: 'Samme metode gælder med spiritus. Regn ud, hvor mange genstande der er i hele flasken, før du stiller den frem.',
      },
      smag: ['Smag den helt kold. En lun blanding virker både sødere og stærkere.', 'Sammenlign med en, du har rørt på is. De skal være svære at skelne.'],
      fejl: { fejl: 'Du glemmer vandet, og alle får en drink, der er stærkere end planlagt.', ret: 'Skriv vandet ind i opskriften som en ingrediens. Så kan du ikke glemme det.' },
      quiz: [
        {
          tekst: 'Hvorfor skal der vand i et batch, der serveres uden is?',
          svar: [
            { tekst: 'For at spare på spiritussen', forklaring: 'Mængden af spiritus er den samme. Vandet hører til i drinken.' },
            { tekst: 'For at erstatte smeltevandet', rigtigt: true, forklaring: 'Normalt kommer det fra isen, når du rører. Nu må du selv hælde det i.' },
            { tekst: 'For at den kan holde sig', forklaring: 'Vand gør ikke holdbarheden bedre. Kulde og ren flaske gør.' },
          ],
        },
        {
          tekst: 'Hvilken drink kan du bedst blande dagen før?',
          svar: [
            { tekst: 'Gin & Tonic', forklaring: 'Boblerne er væk i morgen. Hæld tonic i, når du serverer.' },
            { tekst: 'Daiquiri', forklaring: 'Limen mister friskhed. Bland den samme dag.' },
            { tekst: 'Manhattan', rigtigt: true, forklaring: 'Ingen citrus og ingen bobler. Den har det fint på køl.' },
          ],
        },
        {
          tekst: 'Du laver tolv drinks med 2 stænk bitters i hver. Hvad begynder du med?',
          svar: [
            { tekst: 'Cirka 18 stænk, og så smager du til', rigtigt: true, forklaring: 'Tre fjerdedele af 24. Du kan give mere, men du kan ikke tage det op igen.' },
            { tekst: '24 stænk på én gang', forklaring: 'Det kan være rigtigt, men er det for meget, kan du ikke fortryde.' },
            { tekst: '2 stænk', forklaring: 'Det bliver borte i så stor en mængde.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav din egen drink færdig, og gem den i appen, så en anden kan lave den uden at spørge dig. Med eller uden alkohol.',
    tjek: [
      'Jeg kan beskrive drinken med én sætning.',
      'Jeg ved, hvilken familie den hører til.',
      'Den er testet i mindst to små udgaver med én ændring imellem.',
      'Alle mål, trin og allergener er skrevet ned.',
      'En anden har smagt den, og jeg har lyttet.',
    ],
  },
};
