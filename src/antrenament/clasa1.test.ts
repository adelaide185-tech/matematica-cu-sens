import { describe, expect, it } from "vitest";
import { Rng } from "@/motor/rng";
import { SUBIECTE_CLASA1 } from "./subiecte/clasa1";
import { subiect } from "./registru";
import type { NivelJoc } from "./tipuri";
import { printabil } from "@/motor/generatoare/din-antrenament";

const NIV: NivelJoc[] = ["usor", "mediu", "provocare"];

/** rezolvă „a ± b (± c) = ?” și „a + ? = s” / „? − b = d” din enunț */
function rezolva(enunt: string): number | null {
  const t = enunt.replace(/−/g, "-");
  let m = t.match(/^(\d+) ([+-]) (\d+)(?: ([+-]) (\d+))? = \?$/);
  if (m) {
    let r = m[2] === "+" ? +m[1] + +m[3] : +m[1] - +m[3];
    if (m[4]) r = m[4] === "+" ? r + +m[5] : r - +m[5];
    return r;
  }
  if ((m = t.match(/^\? \+ (\d+) = (\d+)$/))) return +m[2] - +m[1];
  if ((m = t.match(/^(\d+) \+ \? = (\d+)$/))) return +m[2] - +m[1];
  if ((m = t.match(/^\? - (\d+) = (\d+)$/))) return +m[2] + +m[1];
  if ((m = t.match(/^(\d+) - \? = (\d+)$/))) return +m[1] - +m[2];
  return null;
}
const areTrecere = (a: number, b: number, plus: boolean) => (plus ? (a % 10) + (b % 10) > 9 : a % 10 < b % 10);

describe("subiectele clasei I", () => {
  it("sunt înregistrate", () => {
    for (const s of SUBIECTE_CLASA1) expect(subiect(s.id)?.clase).toContain(1);
  });

  for (const s of SUBIECTE_CLASA1) {
    it(`${s.id}: răspunsuri corecte, în concentru, la toate nivelurile`, () => {
      for (const nivel of NIV) {
        const rng = new Rng(97);
        const chei = new Set<string>();
        let tiparibile = 0;
        for (let k = 0; k < 300; k++) {
          const e = s.exercitiu(rng, nivel, 1);
          expect(e.enunt.length).toBeGreaterThan(3);
          expect(e.indicii.length).toBe(3);
          chei.add(e.cheie);
          if (printabil(e)) tiparibile++;
          const r = e.raspuns;
          if (r.tip === "numar") {
            expect(Number.isInteger(r.valoare)).toBe(true);
            expect(r.valoare).toBeGreaterThanOrEqual(0);
            expect(r.valoare).toBeLessThanOrEqual(100);
            const calc = rezolva(e.enunt);
            if (calc !== null) expect(calc, `${s.id} ${e.enunt}`).toBe(r.valoare);
          }
          if (r.tip === "optiune") {
            expect(r.optiuni).toContain(r.valoare);
            expect(new Set(r.optiuni).size).toBe(r.optiuni.length);
          }
          // numerele din enunț nu depășesc 100 (concentrul clasei I)
          for (const n of e.enunt.match(/\d+/g) ?? []) expect(Number(n), `${s.id} ${e.enunt}`).toBeLessThanOrEqual(100);
          // concentrele
          const m = e.enunt.replace(/−/g, "-").match(/^(\d+) ([+-]) (\d+) = \?$/);
          if (m) {
            const [a, b, plus] = [+m[1], +m[3], m[2] === "+"];
            const rez = plus ? a + b : a - b;
            if (s.id.endsWith("10") && !s.id.includes("peste")) expect(Math.max(a, rez)).toBeLessThanOrEqual(10);
            if (s.id === "c1.plus20" || s.id === "c1.minus20") { expect(Math.max(a, rez)).toBeLessThanOrEqual(20); expect(areTrecere(a, b, plus)).toBe(false); }
            if (s.id.includes("peste10")) { expect(Math.max(a, rez)).toBeGreaterThan(10); expect(Math.max(a, rez)).toBeLessThanOrEqual(18); expect(areTrecere(a, b, plus)).toBe(true); }
            if (s.id === "c1.calc31") { expect(Math.max(a, rez)).toBeLessThanOrEqual(31); expect(areTrecere(a, b, plus)).toBe(nivel !== "usor"); }
            if (s.id === "c1.zu-u" || s.id === "c1.zu-zu") expect(areTrecere(a, b, plus)).toBe(false);
            if (s.id.startsWith("c1.trecere")) expect(areTrecere(a, b, plus)).toBe(true);
            if (s.id === "c1.zeci") { expect(a % 10).toBe(0); expect(b % 10).toBe(0); }
          }
        }
        expect(chei.size, `${s.id} ${nivel}: varietate`).toBeGreaterThan(3);
        expect(tiparibile, `${s.id} ${nivel}: se poate tipări`).toBeGreaterThan(0);
      }
    });
  }
});
