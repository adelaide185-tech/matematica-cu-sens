import type { LectieTeorie } from "@/domeniu/teorie";
import { CAP0 } from "./cap0";
import { CAP1 } from "./cap1";
import { CAP2 } from "./cap2";
import { CAP3 } from "./cap3";
import { CAP4 } from "./cap4";
import { CAP5 } from "./cap5";
import { CAP6 } from "./cap6";
import { CAP7 } from "./cap7";

/** Teoria tuturor lecțiilor clasei a II-a (texte originale Mate cu Sens). */
export const TEORIE_CLASA_2: LectieTeorie[] = [...CAP0, ...CAP1, ...CAP2, ...CAP3, ...CAP4, ...CAP5, ...CAP6, ...CAP7];

export function teorie(lectie: string): LectieTeorie | undefined {
  return TEORIE_CLASA_2.find((t) => t.lectie === lectie);
}
