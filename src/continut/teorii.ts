/** Teoria pe clase (doar pentru paginile server: textele sunt lungi). */
import type { LectieTeorie } from "@/domeniu/teorie";
import type { ClasaInvata } from "./clase";
import { TEORIE_CLASA_1 } from "./clasa-1/teorie";
import { TEORIE_CLASA_2 } from "./clasa-2/teorie";

const T: Record<ClasaInvata, LectieTeorie[]> = { 1: TEORIE_CLASA_1, 2: TEORIE_CLASA_2 };

export const teoriiClasa = (c: ClasaInvata) => T[c];
export const teorieLectie = (c: ClasaInvata, lectie: string) => T[c].find((t) => t.lectie === lectie);
