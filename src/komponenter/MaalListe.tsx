import type { Ingrediens, Metode } from '../indhold/typer';
import { visMaal } from '../logik/skalering';

export const MaalListe = ({ ingredienser, antal, metode, store }: { ingredienser: Ingrediens[]; antal: number; metode: Metode; store?: boolean }) => (
  <ul class={store ? 'maal store' : 'maal'}>
    {ingredienser.map((i, nr) => {
      const m = visMaal(i, antal, metode);
      return (
        <li key={nr}>
          <span>
            {m.navn}
            {i.valgfri && <span class="daempet"> (valgfri)</span>}
            {m.besked && <span class="note">{m.besked}</span>}
          </span>
          <span class={i.omtrent ? 'tal loes' : 'tal'}>
            <strong>{m.maal}</strong>
            {m.cl && <span class="daempet lille">{m.cl}</span>}
          </span>
        </li>
      );
    })}
  </ul>
);
