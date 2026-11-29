/**
 * Interfețele serviciilor „AI”. Versiunea 1 e determinista (reguli + repetiție spațiată),
 * versiunea 2 poate folosi un model de limbaj pe server — aceleași interfețe, deci modulele nu se schimbă.
 */
import type { EvenimentInvatare, StapanireSubiect, TipEroare } from "./progres";

export interface ContextFeedback {
  subiect: string;
  enunt: string;
  raspunsCorect: unknown;
  raspunsDat: unknown;
  incercare: number;
}

export interface Feedback {
  eroare: TipEroare;
  /** mesaj scurt, cald, pentru copil */
  mesaj: string;
  /** indiciu vizual de afișat (index în indiciile exercițiului) */
  indiciu?: number;
}

export interface FeedbackAI {
  explica(ctx: ContextFeedback): Promise<Feedback>;
}

export interface RecomandareExersare {
  subiect: string;
  nivel: "start" | "antrenament" | "campion";
  motiv: string;
}

/** „AI Memory Engine”: ce să exerseze elevul acum (Temele mele, recomandări pentru părinte). */
export interface MemoryEngine {
  actualizeaza(ev: EvenimentInvatare, curent?: StapanireSubiect): StapanireSubiect;
  recomanda(stapaniri: StapanireSubiect[], acum: Date, cate: number): RecomandareExersare[];
}
