/**
 * Registrul claselor din „Lecții, teste, formule” (/invata/N): curriculum, teste, formule.
 * Fără teorie (texte lungi), ca să poată fi folosit și în componentele client (testele).
 */
import type { CurriculumClasa } from "@/domeniu/curriculum";
import type { GrupFormule } from "@/domeniu/formule";
import type { Test } from "@/domeniu/test";
import { CURRICULUM_CLASA_1, CURRICULUM_CLASA_2 } from "./index";
import { TESTE_CLASA_1, SUBIECTE_CAPITOL_1 } from "./clasa-1/teste";
import { TESTE_CLASA_2, SUBIECTE_CAPITOL } from "./clasa-2/teste";
import { FORMULE_CLASA_1 } from "./clasa-1/formule";
import { FORMULE_CLASA_2 } from "./clasa-2/formule";

export type ClasaInvata = 1 | 2;
export const CLASE_INVATA: ClasaInvata[] = [1, 2];

export interface ContinutClasa {
  clasa: ClasaInvata;
  /** „Clasa I”, „Clasa a II-a” */
  nume: string;
  /** „clasa I” (în propoziție) */
  numeMic: string;
  /** ce s-a învățat înainte (pentru evaluarea inițială) */
  anterior: string;
  curriculum: CurriculumClasa;
  formule: GrupFormule[];
  teste: Test[];
  subiecteCapitol: Record<string, { titlu: string; subiecte: [string, string, string] }>;
}

const CLASE: Record<ClasaInvata, ContinutClasa> = {
  1: { clasa: 1, nume: "Clasa I", numeMic: "clasa I", anterior: "clasa pregătitoare", curriculum: CURRICULUM_CLASA_1, formule: FORMULE_CLASA_1, teste: TESTE_CLASA_1, subiecteCapitol: SUBIECTE_CAPITOL_1 },
  2: { clasa: 2, nume: "Clasa a II-a", numeMic: "clasa a II-a", anterior: "clasa I", curriculum: CURRICULUM_CLASA_2, formule: FORMULE_CLASA_2, teste: TESTE_CLASA_2, subiecteCapitol: SUBIECTE_CAPITOL },
};

export function continutClasa(clasa: ClasaInvata): ContinutClasa {
  return CLASE[clasa];
}

/** „1” / „2” din URL → conținutul clasei (sau null pentru o clasă fără modul /invata). */
export function clasaDinParam(p: string): ContinutClasa | null {
  return p === "1" || p === "2" ? CLASE[Number(p) as ClasaInvata] : null;
}

export function lectiiClasa(c: ContinutClasa) {
  return c.curriculum.capitole.flatMap((cap) => cap.lectii.map((l) => ({ ...l, capitol: cap.id })));
}

export function testDin(c: ContinutClasa, id: string): Test | undefined {
  return c.teste.find((t) => t.id === id);
}
