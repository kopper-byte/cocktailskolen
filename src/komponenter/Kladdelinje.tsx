import { glem } from './husk';

/** Vises, når en skærm åbnes med tekst, der ikke blev gemt sidst. */
export function Kladdelinje({ form }: { form: string }) {
  return (
    <div class="kort fortryd" role="status">
      <span>Det, du ikke nåede at gemme, står her endnu.</span>
      <button
        class="knap sekundaer"
        onClick={() => {
          glem(form);
          dispatchEvent(new Event('kladde-glemt'));
        }}
      >
        Start forfra
      </button>
    </div>
  );
}
