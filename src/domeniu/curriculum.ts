/**
 * Contractul conținutului curricular, comun modulelor ELEV, PROFESOR și PĂRINTE.
 * Datele stau în `src/continut/clasa-N/curriculum.json`; codul doar le citește și le validează.
 */
import type { Clasa } from "@/motor/tipuri";

export interface LectieCurriculum {
  /** id stabil, ex. „c2-l07” — nu se schimbă la reordonări */
  id: string;
  titlu: string;
  /** generatoarele de fișe (src/motor/registru) folosite la lecție */
  generatoare: string[];
  /** subiectele de antrenament (src/antrenament/registru) pentru elev */
  subiecte: string[];
  /** subiecte încă neimplementate, planificate pentru lecție (apar în rapoartele de acoperire) */
  planificate?: string[];
  /** conținut peste programa obligatorie („Nivel 2”) — de confirmat cu programa */
  nivel2?: boolean;
  /** id-uri vechi ale lecției (linkuri și fișe salvate înainte de restructurare) */
  aliasuri?: string[];
  /** coduri de competențe specifice — completate după confruntarea cu textul oficial al programei */
  cs?: string[];
  /** id-ul lecției cu materiale (Lecții cu materiale), când există */
  materiale?: string;
  /** notă pentru profesor (ex. „introducere pentru capitolul Fracții”) */
  nota?: string;
}

export interface CapitolCurriculum {
  id: string;
  /** numărul afișat (0 = recapitulare) */
  numar: number;
  titlu: string;
  icon: string;
  culoare: string;
  lectii: LectieCurriculum[];
  nota?: string;
}

export interface CurriculumClasa {
  clasa: Clasa;
  versiune: string;
  /** de unde vine structura (programa, curriculumul propriu) */
  surse: string[];
  capitole: CapitolCurriculum[];
}
