import { ordbog } from '../indhold/ordbog';
import { Ikon } from '../komponenter/tegninger';

export const Ordbog = () => (
  <main>
    <a class="tilbage" href="#/vaerktoej">
      <Ikon navn="tilbage" /> Værktøj
    </a>
    <h1>Ordbog</h1>
    <dl class="ordbog">
      {Object.values(ordbog)
        .sort((a, b) => a.navn.localeCompare(b.navn, 'da'))
        .map((o) => (
          <div key={o.navn}>
            <dt>{o.navn}</dt>
            <dd>{o.tekst}</dd>
          </div>
        ))}
    </dl>
  </main>
);
