/**
 * Lecția de teorie „Mate cu Sens” (pentru elevi, părinți și profesori).
 * Structura urmează metoda Concret → Desen → Simbol:
 *   Ce vei învăța → Hai să descoperim (concret) → Teorie pas cu pas (desen + simbol) →
 *   Exemple rezolvate → Să exersăm (exerciții generate) → De reținut → Greșeli frecvente →
 *   Joc acasă → Pentru profesori și părinți (cum predăm).
 * Conținutul stă în src/continut/clasa-N/teorie/*.ts; textele sunt originale Mate cu Sens.
 */
import type { Mecanica } from "@/antrenament/tipuri";
import type { NivelElev } from "./niveluri";

export interface Vizual {
  m: Mecanica;
  /** treapta de indiciu a desenului (0 = curat; 1–2 = cu ajutoare colorate) */
  indiciu?: number;
  legenda?: string;
}

export interface SectiuneTeorie {
  titlu: string;
  /** paragrafe scurte, pe înțelesul copilului de 8–9 ani */
  text: string[];
  vizual?: Vizual;
  /** pași numerotați („Pasul 1…”) */
  pasi?: string[];
  /** caseta „Regula de aur” */
  regula?: string;
}

export interface ExempluRezolvat {
  enunt: string;
  /** rezolvarea pas cu pas; ultima linie poate fi proba */
  pasi: string[];
  raspuns: string;
  vizual?: Vizual;
}

export interface JocAcasa {
  titlu: string;
  materiale: string;
  cum: string;
}

export interface GhidProfesor {
  /** cum predăm noțiunea (metoda Mate cu Sens, etapele lecției) */
  cumPredam: string[];
  /** întrebări de pus copiilor */
  intrebari: string[];
  /** cum verificăm că au înțeles */
  verificare: string[];
  /** sprijin pentru cei care întâmpină dificultăți și extindere pentru cei rapizi */
  diferentiere: string[];
  /** materiale concrete recomandate */
  materiale: string[];
}

export interface LectieTeorie {
  /** id-ul lecției din curriculum (c2-lNN) */
  lectie: string;
  /** 1–2 propoziții: despre ce e lecția */
  rezumat: string;
  obiective: string[];
  descopera: { text: string[]; vizual?: Vizual };
  sectiuni: SectiuneTeorie[];
  exemple: ExempluRezolvat[];
  /** exerciții generate din subiectele lecției, pe niveluri; dacă lipsește, se folosesc subiectele din curriculum */
  exersam?: { subiect: string; nivel: NivelElev }[];
  deRetinut: string[];
  greseli: { greseala: string; sfat: string }[];
  jocAcasa: JocAcasa[];
  profesori: GhidProfesor;
  intrebari?: { q: string; a: string }[];
  /** lecțiile recapitulate (doar la lecțiile de recapitulare) */
  recapituleaza?: string[];
}
