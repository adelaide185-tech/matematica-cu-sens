/**
 * „Lecții cu materiale”: explicații pas cu pas pe structura Concret → Desen → Simbol.
 * Conținutul stă în `src/continut/clasa-N/lectii/*.json` (pasul 3 din plan).
 */
import type { Mecanica } from "@/antrenament/tipuri";
import type { NivelElev } from "./niveluri";

export type TipEtapa = "descopera" | "pas-cu-pas" | "incearca" | "tine-minte";

export interface Ecran {
  /** text scurt, pe înțelesul unui copil de 8–9 ani */
  text: string;
  /** reprezentarea vizuală (aceleași componente ca în antrenament) */
  vizual?: Mecanica;
  /** exercițiu ghidat, generat dintr-un subiect de antrenament */
  exercitiu?: { subiect: string; nivel: NivelElev };
}

export interface LectieMateriale {
  id: string;
  /** lecția din curriculum căreia îi aparține */
  lectie: string;
  titlu: string;
  etape: { tip: TipEtapa; ecrane: Ecran[] }[];
}
