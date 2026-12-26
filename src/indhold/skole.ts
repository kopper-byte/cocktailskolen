import type { Lektion, Modul } from './typer';
import { modul1 } from './moduler/modul1';
import { modul2 } from './moduler/modul2';
import { modul3 } from './moduler/modul3';
import { modul4 } from './moduler/modul4';
import { modul5 } from './moduler/modul5';
import { modul6 } from './moduler/modul6';
import { modul7 } from './moduler/modul7';
import { modul8 } from './moduler/modul8';

export const moduler: Modul[] = [modul1, modul2, modul3, modul4, modul5, modul6, modul7, modul8];

export const lektioner: Lektion[] = moduler.flatMap((m) => m.lektioner);
export const findLektion = (id: string) => lektioner.find((l) => l.id === id);
