/**
 * Progresul elevului: o singură sursă de adevăr — evenimentele de învățare.
 * Din ele se calculează stăpânirea pe noțiune, rapoartele pe capitol (elev, profesor, părinte)
 * și recomandările „AI Memory Engine”.
 */

export type SursaEveniment = "antrenament" | "joc" | "tema" | "test" | "lectie" | "atelier";

/** Tipuri de greșeli recunoscute determinist (feedback personalizat v1). */
export type TipEroare =
  | "fara-transport" // a uitat „ține minte 1”
  | "fara-imprumut" // a scăzut cifra mică din cea mare
  | "operatie-gresita" // a adunat în loc să scadă etc.
  | "ordin-inversat" // 47 în loc de 74
  | "fapt-tabla" // greșeală la tabla înmulțirii
  | "aproape" // diferență de 1
  | "necunoscut";

export interface EvenimentInvatare {
  elevId: string;
  subiect: string;
  /** lecția din curriculum, când e cunoscută */
  lectie?: string;
  sursa: SursaEveniment;
  corect: boolean;
  timpMs: number;
  dificultate: number;
  eroare?: TipEroare;
  la: string; // ISO
}

/** Stăpânirea unei noțiuni (0–100), actualizată după fiecare eveniment. */
export interface StapanireSubiect {
  subiect: string;
  scor: number;
  incercari: number;
  /** când trebuie repetat (repetiție spațiată) */
  repetaLa?: string;
}

export interface RaportCapitol {
  capitol: string;
  /** media stăpânirii pe subiectele capitolului */
  scor: number;
  puncteForte: string[];
  dificultati: string[];
}
