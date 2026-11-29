/**
 * Teste de evaluare (inițial, formative pe capitol, sumativ final).
 * Itemii nu sunt scriși de mână: fiecare item indică un subiect + nivel, iar motorul îl generează.
 */
import type { NivelElev } from "./niveluri";

export type TipTest = "initial" | "formativ" | "sumativ";

export interface ItemTest {
  subiect: string;
  nivel: NivelElev;
  puncte: number;
  /** câte exerciții se generează din subiect (implicit 1) */
  cate?: number;
}

export interface SectiuneTest {
  titlu: string;
  itemi: ItemTest[];
}

export interface Test {
  id: string;
  clasa: number;
  tip: TipTest;
  /** capitolul evaluat (lipsește la inițial / sumativ) */
  capitol?: string;
  nivel: NivelElev;
  titlu: string;
  sectiuni: SectiuneTest[];
  /** praguri în procente pentru calificative (clasele I–IV) */
  praguri: { FB: number; B: number; S: number };
  limitaMinute?: number;
}
