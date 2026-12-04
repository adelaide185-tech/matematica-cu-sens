/**
 * Conținutul curricular, încărcat din JSON. Validarea (generatoare și subiecte existente,
 * id-uri unice, aliasuri) se face în src/continut/continut.test.ts.
 */
import type { CurriculumClasa } from "@/domeniu/curriculum";
import clasa1 from "./clasa-1/curriculum.json";
import clasa2 from "./clasa-2/curriculum.json";

export const CURRICULUM_CLASA_1 = clasa1 as CurriculumClasa;
export const CURRICULUM_CLASA_2 = clasa2 as CurriculumClasa;

/** Toate lecțiile clasei I, în ordine. */
export function lectiiClasa1() {
  return CURRICULUM_CLASA_1.capitole.flatMap((c) => c.lectii.map((l) => ({ ...l, capitol: c.id })));
}

/** Toate lecțiile clasei a II-a, în ordine. */
export function lectiiClasa2() {
  return CURRICULUM_CLASA_2.capitole.flatMap((c) => c.lectii.map((l) => ({ ...l, capitol: c.id })));
}
