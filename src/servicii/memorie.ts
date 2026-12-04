/**
 * AI Memory Engine, v1 (determinist): stăpânirea pe noțiune + repetiție spațiată.
 *  - fiecare răspuns mută scorul (0–100) spre o „observație”: din prima = 100, a doua încercare = 55,
 *    mai multe = 35, cu rezolvarea arătată = 15; pasul scade odată cu experiența (dar nu sub 0,15);
 *  - după fiecare sesiune, noțiunea primește o dată de repetare: cu cât e mai stăpânită, cu atât mai târziu;
 *  - „Temele mele” = noțiunile scadente sau slabe, ordonate după prioritate, cu nivelul potrivit
 *    (dificultatea se adaptează: Start / Antrenament / Campion).
 * Implementează contractul `MemoryEngine` din src/domeniu/ai.ts.
 */
import type { MemoryEngine, RecomandareExersare } from "@/domeniu/ai";
import type { EvenimentInvatare, StapanireSubiect } from "@/domeniu/progres";
import type { NivelElev } from "@/domeniu/niveluri";

export const SCOR_INITIAL = 30;
const ZI = 24 * 3600 * 1000;

export interface Observatie {
  corect: boolean;
  incercari: number;
  cuAjutor: boolean;
}

export function valoareObservatie(o: Observatie): number {
  if (o.cuAjutor) return 15;
  if (o.corect || o.incercari <= 1) return 100;
  return o.incercari === 2 ? 55 : 35;
}

/** Intervalul până la următoarea repetare, în zile, după scor. */
export function intervalZile(scor: number): number {
  return scor < 40 ? 1 : scor < 60 ? 2 : scor < 80 ? 4 : scor < 90 ? 7 : 14;
}

export function actualizeazaScor(scor: number, incercariAnterioare: number, o: Observatie): number {
  const alfa = Math.max(0.15, 1 / (incercariAnterioare + 2));
  return Math.round((scor + alfa * (valoareObservatie(o) - scor)) * 10) / 10;
}

/** Aplică o serie de observații (ex. o sesiune întreagă) pe o noțiune. */
export function actualizeazaStapanire(
  curent: { scor: number; incercari: number } | null | undefined,
  obs: Observatie[],
  acum: Date,
): { scor: number; incercari: number; repetaLa: Date } {
  let scor = curent?.scor ?? SCOR_INITIAL;
  let n = curent?.incercari ?? 0;
  for (const o of obs) {
    scor = actualizeazaScor(scor, n, o);
    n++;
  }
  return { scor, incercari: n, repetaLa: new Date(acum.getTime() + intervalZile(scor) * ZI) };
}

export function nivelDinScor(scor: number): NivelElev {
  return scor < 45 ? "start" : scor < 80 ? "antrenament" : "campion";
}

export interface StapanireDb {
  competenta: string;
  scor: number;
  incercari: number;
  repetaLa: Date | null;
  actualizat?: Date;
}

export interface Recomandare extends RecomandareExersare {
  prioritate: number;
  scor: number;
}

/**
 * Ce să exerseze elevul acum. `eroriFrecvente` (subiect → nr. greșeli recente) ridică prioritatea.
 * `subiecteClasa` (opțional) limitează la noțiunile clasei; dacă elevul n-a lucrat nimic, recomandăm primele noțiuni ale clasei.
 */
export function recomanda(
  stapaniri: StapanireDb[],
  acum: Date,
  cate: number,
  eroriFrecvente: Record<string, number> = {},
  subiecteClasa?: string[],
): Recomandare[] {
  const permise = subiecteClasa ? new Set(subiecteClasa) : null;
  const lista = stapaniri
    .filter((s) => !permise || permise.has(s.competenta))
    .map((s) => {
      const scadent = !s.repetaLa || s.repetaLa.getTime() <= acum.getTime();
      const intarziere = s.repetaLa ? Math.max(0, (acum.getTime() - s.repetaLa.getTime()) / ZI) : 0;
      const erori = eroriFrecvente[s.competenta] ?? 0;
      const prioritate = (100 - s.scor) + (scadent ? 30 : -40) + Math.min(20, intarziere * 2) + Math.min(25, erori * 5);
      const nivel = nivelDinScor(s.scor);
      const motiv =
        erori >= 3 ? `Ai avut ${erori} greșeli aici în ultima vreme — le reparăm împreună.`
        : s.scor < 45 ? "Noțiune nouă sau încă grea: lucrăm cu desene, la nivelul Start."
        : scadent && s.scor >= 80 ? "O știi bine! E timpul unei repetări scurte, ca să nu se uite."
        : scadent ? "E momentul să o repeți: aproape stăpânită."
        : "Încă puțin exercițiu și e stăpânită.";
      return { subiect: s.competenta, nivel, motiv, prioritate, scor: s.scor };
    })
    .filter((r) => r.prioritate > 20)
    .sort((a, b) => b.prioritate - a.prioritate);
  if (lista.length < cate && permise) {
    const lucrate = new Set(stapaniri.map((s) => s.competenta));
    for (const id of subiecteClasa!) {
      if (lista.length >= cate) break;
      if (!lucrate.has(id)) lista.push({ subiect: id, nivel: "start", motiv: "Noțiune pe care n-ai exersat-o încă.", prioritate: 10, scor: SCOR_INITIAL });
    }
  }
  return lista.slice(0, cate);
}

/** Adaptor pentru contractul din domeniu (evenimente cu date ISO). */
export const memoryEngine: MemoryEngine = {
  actualizeaza(ev: EvenimentInvatare, curent?: StapanireSubiect): StapanireSubiect {
    const r = actualizeazaStapanire(curent, [{ corect: ev.corect, incercari: ev.corect ? 1 : 2, cuAjutor: false }], new Date(ev.la));
    return { subiect: ev.subiect, scor: r.scor, incercari: r.incercari, repetaLa: r.repetaLa.toISOString() };
  },
  recomanda(stapaniri: StapanireSubiect[], acum: Date, cate: number): RecomandareExersare[] {
    return recomanda(
      stapaniri.map((s) => ({ competenta: s.subiect, scor: s.scor, incercari: s.incercari, repetaLa: s.repetaLa ? new Date(s.repetaLa) : null })),
      acum,
      cate,
    ).map(({ subiect, nivel, motiv }) => ({ subiect, nivel, motiv }));
  },
};
