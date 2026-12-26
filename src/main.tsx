import { render } from 'preact';
import { Component, type ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { indlaes, useTilstand } from './data/tilstand';
import { Ikon, type IkonNavn } from './komponenter/tegninger';
import { startPwa, usePwa } from './pwa';
import { useRute } from './rute';
import { Barskab } from './skaerme/Barskab';
import { ClaudeKort, Hent, Spoerg } from './skaerme/Claude';
import { Egen } from './skaerme/Egen';
import { Beregner, RetDrink } from './skaerme/Hjaelp';
import { Lav } from './skaerme/Lav';
import { Logbog } from './skaerme/Logbog';
import { IkkeFundet, Opskrift } from './skaerme/Opskrift';
import { Opskrifter } from './skaerme/Opskrifter';
import { Ordbog } from './skaerme/Ordbog';
import { Slags } from './skaerme/Slags';
import { Smag } from './skaerme/Smag';
import { Skole } from './skaerme/Skole';
import { Vaerktoej } from './skaerme/Vaerktoej';
import './stil.css';

const faner: [string, string, IkonNavn][] = [
  ['opskrifter', 'Opskrifter', 'opskrifter'],
  ['barskab', 'Mit barskab', 'barskab'],
  ['vaerktoej', 'Værktøj', 'vaerktoej'],
  ['logbog', 'Logbog', 'logbog'],
  ['skole', 'Skole', 'skole'],
];

const moerktSystem = matchMedia('(prefers-color-scheme: dark)');

/** Temaet følger altid telefonen. */
function visTema() {
  const moerkt = moerktSystem.matches;
  document.documentElement.dataset.tema = moerkt ? 'moerkt' : 'lyst';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', moerkt ? '#15171d' : '#f4efdf');
}

/** Går én skærm i stykker, skal resten af appen stadig virke. */
class Vaern extends Component<{ children: ComponentChildren }, { fejl: boolean }> {
  state = { fejl: false };
  static getDerivedStateFromError() {
    return { fejl: true };
  }
  componentDidCatch(e: unknown) {
    console.error('Skærmen kunne ikke vises', e);
  }
  render() {
    if (!this.state.fejl) return this.props.children;
    return (
      <main>
        <h1>Den her side gik i stykker</h1>
        <p>Dine data er der stadig. Prøv en anden side i menuen.</p>
      </main>
    );
  }
}

function App() {
  const rute = useRute();
  const { fejl } = useTilstand();
  const { nyVersion, opdater } = usePwa();
  // "Start forfra" på en kladde: skærmen bygges op fra bunden.
  const [forfra, saetForfra] = useState(0);
  useEffect(() => {
    const ved = () => saetForfra((n) => n + 1);
    addEventListener('kladde-glemt', ved);
    return () => removeEventListener('kladde-glemt', ved);
  }, []);
  const [a = 'opskrifter', b, c] = rute.dele;
  const sti = rute.dele.join('/');
  const fane = a === 'claude' || a === 'egen' || a === 'smag' || a === 'shots' || a === 'kander' ? 'opskrifter' : a;

  useEffect(() => {
    moerktSystem.addEventListener('change', visTema);
    return () => moerktSystem.removeEventListener('change', visTema);
  }, []);
  const foerste = useRef(true);
  useEffect(() => {
    scrollTo(0, 0);
    // Skærmlæsere skal høre, at siden er skiftet, præcis som ved et almindeligt sideskift.
    const h1 = document.querySelector<HTMLElement>('main h1');
    document.title = h1 ? `${h1.textContent} - Cocktailskolen` : 'Cocktailskolen';
    if (h1 && !foerste.current) {
      h1.tabIndex = -1;
      h1.focus({ preventScroll: true });
    }
    foerste.current = false;
  }, [sti]);

  if ((a === 'opskrifter' || a === 'egen') && c === 'lav') return <Vaern key={location.hash}><Lav rute={rute} /></Vaern>;

  const skaerm = () => {
    if (a === 'skole') return <Skole rute={rute} />;
    if (a === 'opskrifter') return b ? <Opskrift rute={rute} /> : <Opskrifter />;
    if (a === 'egen' && b) return <Egen key={sti + (rute.valg.get('af') ?? '') + rute.valg.has('claude') + forfra} rute={rute} />;
    if (a === 'shots' || a === 'kander') return <Slags key={a} familie={a === 'shots' ? 'Shot' : 'Kande'} />;
    if (a === 'smag') return <Smag />;
    if (a === 'claude') return b === 'hent' ? <Hent key={location.hash} rute={rute} /> : <Spoerg key={location.hash} rute={rute} />;
    if (a === 'barskab') return <Barskab rute={rute} />;
    if (a === 'logbog') return <Logbog key={forfra} rute={rute} />;
    if (a === 'vaerktoej') {
      if (b === 'ordbog') return <Ordbog />;
      if (b === 'ret') return <RetDrink />;
      if (b === 'beregner') return <Beregner key={location.hash} rute={rute} />;
      return <Vaerktoej />;
    }
    return <IkkeFundet />;
  };

  return (
    <>
      {nyVersion && (
        <div class="besked" role="status">
          <span>Der er en ny version.</span>
          <button class="knap" onClick={opdater}>
            Opdatér
          </button>
        </div>
      )}
      {fejl && (
        <p class="besked" role="alert">
          Dine data kunne ikke læses eller gemmes. Telefonen mangler måske plads. Luk appen, og prøv igen.
        </p>
      )}
      {!(a === 'claude' && b === 'hent') && <ClaudeKort />}
      <Vaern key={sti}>{skaerm()}</Vaern>

      <nav class="bund" aria-label="Hovedmenu">
        {faner.map(([id, navn, ikon]) => (
          <a key={id} href={`#/${id}`} aria-current={fane === id ? 'page' : undefined}>
            <Ikon navn={ikon} />
            <span>{navn}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

startPwa();
// Beder browseren om ikke at rydde brugerens data, når telefonen mangler plads.
navigator.storage?.persist?.().catch(() => {});
indlaes().then(() => {
  visTema();
  render(<App />, document.getElementById('app')!);
});
