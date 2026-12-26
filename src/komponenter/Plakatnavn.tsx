/** Længden af det længste ord. Bruges til at finde en skriftstørrelse, hvor intet navn bliver delt. */
export const laengsteOrd = (navn: string) => Math.max(6, ...navn.split(/\s+/).map((o) => o.length));

/** Et skråt rødt ord over drinkens navn i store bogstaver. Skriften tilpasses det længste ord, så intet navn bliver delt. */
export function Plakatnavn({ over, navn }: { over: string; navn: string }) {
  return (
    <div class="skilt">
      <span class="overord" aria-hidden="true">
        {over}
      </span>
      <h1 class="plakatord" style={`--tegn:${laengsteOrd(navn)}`}>
        {navn}
      </h1>
    </div>
  );
}
