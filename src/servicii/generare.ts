/**
 * Generarea exercițiilor pentru lecțiile de teorie („Să exersăm”) și pentru teste.
 * Determinist: același id + aceeași variantă = aceleași întrebări (toată clasa vede același test).
 */
import { subiect } from "@/antrenament/registru";
import type { Exercitiu, NivelJoc } from "@/antrenament/tipuri";
import { printabil } from "@/motor/generatoare/din-antrenament";
import { Rng } from "@/motor/rng";
import type { Clasa } from "@/motor/tipuri";
import type { NivelElev } from "@/domeniu/niveluri";
import type { ItemTest, Test } from "@/domeniu/test";

const NIVELURI: NivelJoc[] = ["usor", "mediu", "provocare"];
const REL: Record<NivelElev, number> = { start: 0, antrenament: 1, campion: 2 };

/** seed numeric stabil dintr-un text */
export function seedDin(text: string): number {
  let h = 2166136261;
  for (let k = 0; k < text.length; k++) h = Math.imul(h ^ text.charCodeAt(k), 16777619);
  return (h >>> 0) % 2147483647 || 1;
}

export interface ItemGenerat {
  ex: Exercitiu;
  puncte: number;
  nivel: NivelElev;
  capitol?: string;
  sectiune: number;
}

/** Nivelul efectiv al unui item: la testele cu nivel ales, „start” = nivelul ales, apoi +1, +2 (plafonat). */
export function nivelItem(item: ItemTest, baza: number | null): NivelJoc {
  return NIVELURI[Math.min(2, (baza ?? 0) + REL[item.nivel])];
}

export function genereazaTest(test: Test, varianta: number, baza: number | null): ItemGenerat[] {
  const rng = new Rng(seedDin(`${test.id}:${varianta}:${baza ?? "-"}`));
  const chei = new Set<string>();
  const out: ItemGenerat[] = [];
  test.sectiuni.forEach((s, si) => {
    for (const item of s.itemi) {
      const sub = subiect(item.subiect);
      if (!sub) throw new Error(`Subiect inexistent în test ${test.id}: ${item.subiect}`);
      const clasa = (item.clasa ?? test.clasa) as Clasa;
      const nivel = test.cuNivel ? nivelItem(item, baza) : NIVELURI[REL[item.nivel]];
      // Preferăm itemi care se pot rezolva și pe hârtie: aceeași variantă arată la fel în aplicație și pe foaie.
      let ex: Omit<Exercitiu, "subiectId"> | null = null;
      let rezerva: Omit<Exercitiu, "subiectId"> | null = null;
      for (let k = 0; k < 60; k++) {
        const e = sub.exercitiu(rng, nivel, clasa);
        if (chei.has(e.cheie)) continue;
        if (printabil(e)) {
          ex = e;
          break;
        }
        rezerva ??= e;
      }
      ex ??= rezerva ?? sub.exercitiu(rng, nivel, clasa);
      chei.add(ex.cheie);
      out.push({ ex: { ...ex, subiectId: sub.id }, puncte: item.puncte, nivel: item.nivel, capitol: item.capitol, sectiune: si });
    }
  });
  return out;
}

/**
 * „Să exersăm” dintr-o lecție: pentru fiecare subiect, câte un exercițiu Start, Antrenament, Campion
 * (doar exerciții care se pot rezolva și pe hârtie).
 */
export function exercitiiLectie(lectie: string, subiecte: { subiect: string; nivel: NivelElev }[], clasa: Clasa = 2): { ex: Exercitiu; nivel: NivelElev }[] {
  const rng = new Rng(seedDin(`lectie:${lectie}`));
  const chei = new Set<string>();
  const out: { ex: Exercitiu; nivel: NivelElev }[] = [];
  for (const { subiect: id, nivel } of subiecte) {
    const sub = subiect(id);
    if (!sub) continue;
    for (let k = 0; k < 60; k++) {
      const e = sub.exercitiu(rng, NIVELURI[REL[nivel]], clasa);
      if (chei.has(e.cheie) || !printabil(e)) continue;
      chei.add(e.cheie);
      out.push({ ex: { ...e, subiectId: id }, nivel });
      break;
    }
  }
  return out;
}

/** Subiectele implicite pentru „Să exersăm”: primele 3 subiecte ale lecției, pe 3 niveluri (cel mult 9 exerciții). */
export function exersamImplicit(subiecte: string[]): { subiect: string; nivel: NivelElev }[] {
  const s = [...new Set(subiecte)].slice(0, 3);
  return (["start", "antrenament", "campion"] as NivelElev[]).flatMap((nivel) => s.map((subiect) => ({ subiect, nivel })));
}
