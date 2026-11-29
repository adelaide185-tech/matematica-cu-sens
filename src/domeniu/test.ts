/**
 * Teste de evaluare: inițial, diagnostic („Află-ți nivelul”), formative pe capitol, sumativ final.
 * Itemii nu sunt scriși de mână: fiecare item indică un subiect + nivel, iar motorul îl generează
 * dintr-un seed (aceeași variantă = aceleași întrebări, pentru toată clasa).
 */
import type { Clasa } from "@/motor/tipuri";
import type { NivelElev } from "./niveluri";

export type TipTest = "initial" | "diagnostic" | "formativ" | "sumativ";

export interface ItemTest {
  subiect: string;
  puncte: number;
  /**
   * nivelul itemului. La testele cu nivel ales de elev (formative, final), „start” înseamnă
   * „nivelul ales”, „antrenament” = un nivel mai sus, „campion” = două niveluri mai sus (plafonat).
   */
  nivel: NivelElev;
  /** clasa pentru care se generează itemul (ex. 1 la testul inițial = recapitularea clasei I) */
  clasa?: Clasa;
  /** capitolul evaluat (pentru raportul pe capitole) */
  capitol?: string;
}

export interface SectiuneTest {
  titlu: string;
  itemi: ItemTest[];
}

export interface Test {
  id: string;
  clasa: Clasa;
  tip: TipTest;
  titlu: string;
  descriere: string;
  /** capitolul evaluat (testele formative) */
  capitol?: string;
  /** elevul își alege nivelul Start / Antrenament / Campion */
  cuNivel: boolean;
  sectiuni: SectiuneTest[];
  /** praguri în procente pentru calificative (clasele I–IV) */
  praguri: { FB: number; B: number; S: number };
  minute: number;
}
