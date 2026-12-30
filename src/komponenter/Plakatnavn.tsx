/** Længden af det længste ord. Bruges til at finde en skriftstørrelse, hvor intet navn bliver delt. */
export const laengsteOrd = (navn: string) => Math.max(6, ...navn.split(/\s+/).map((o) => o.length));

/** Navnet på drinken. Skriften tilpasses det længste ord, så intet navn bliver delt. */
export const Plakatnavn = ({ navn }: { navn: string }) => (
  <h1 class="plakatord" style={`--tegn:${laengsteOrd(navn)}`}>
    {navn}
  </h1>
);
