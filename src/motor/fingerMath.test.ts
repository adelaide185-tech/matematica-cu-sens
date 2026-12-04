import { describe, expect, test } from "vitest";
import { atingeDeget, atingeMare, descriereMaini, descriereNumar, dinMaini, inMaini } from "./fingerMath";
import { FM_DEGETE } from "@/antrenament/subiecte/fingerMath";
import { verificaRaspuns } from "@/antrenament/tipuri";
import { Rng } from "./rng";

describe("Finger Math: dreapta = unități (mare = 5), stânga = zeci (mare = 50)", () => {
  test("exemple din convenție", () => {
    expect(inMaini(7)).toEqual({ stanga: { mare: false, degete: 0 }, dreapta: { mare: true, degete: 2 } });
    expect(inMaini(50)).toEqual({ stanga: { mare: true, degete: 0 }, dreapta: { mare: false, degete: 0 } });
    expect(inMaini(99)).toEqual({ stanga: { mare: true, degete: 4 }, dreapta: { mare: true, degete: 4 } });
    expect(inMaini(23)).toEqual({ stanga: { mare: false, degete: 2 }, dreapta: { mare: false, degete: 3 } });
  });

  test("dus-întors pentru toate numerele 0–99", () => {
    for (let n = 0; n <= 99; n++) expect(dinMaini(inMaini(n))).toBe(n);
  });

  test("în afara intervalului 0–99 → eroare", () => {
    expect(() => inMaini(100)).toThrow();
    expect(() => inMaini(-1)).toThrow();
  });

  test("degetele se ridică în ordine, ca la mâna reală", () => {
    const m = { mare: false, degete: 0 as const };
    expect(atingeDeget(m, 3).degete).toBe(3);
    expect(atingeDeget({ mare: false, degete: 3 }, 3).degete).toBe(2);
    expect(atingeDeget({ mare: false, degete: 3 }, 1).degete).toBe(1);
    expect(atingeMare(m).mare).toBe(true);
  });

  test("descrierea pentru copil", () => {
    expect(descriereMaini(8)).toBe("dreapta: degetul mare și 3 degete (8)");
    expect(descriereNumar(345)).toBe("3 jetoane de 100 (300); stânga: 4 degete (40); dreapta: degetul mare (5)");
    expect(descriereMaini(60)).toBe("stânga: degetul mare și un deget (60); dreapta: niciun deget (0)");
  });

  for (const clasa of [1, 2] as const) {
    test(`subiectul fm.degete, clasa ${clasa}: răspunsuri corecte pe toate nivelurile`, () => {
      for (const nivel of ["usor", "mediu", "provocare"] as const) {
        for (let seed = 1; seed <= 150; seed++) {
          const e = FM_DEGETE.exercitiu(new Rng(seed), nivel, clasa);
          const m = e.mecanica;
          expect(m.tip).toBe("degete");
          if (m.tip !== "degete") continue;
          const arata = e.raspuns.tip === "construit" ? e.raspuns.valoare : m.valoare;
          if (clasa === 1 && nivel === "usor") expect(arata).toBeLessThan(10);
          if (clasa === 2) {
            // clasa a II-a: doar concentrul 10–1000 (sutele pe jetoane), niciodată 0–9 pe o mână
            expect(arata).toBeGreaterThanOrEqual(10);
            expect(arata).toBeLessThan(1000);
            expect(m.doarDreapta).toBeFalsy();
            if (nivel === "mediu") expect(arata).toBeGreaterThanOrEqual(100);
            if (m.interactiv && nivel === "mediu") expect(m.cuSute).toBe(true);
          }
          if (e.raspuns.tip === "numar" && nivel !== "provocare") expect(e.raspuns.valoare).toBe(m.valoare);
          if (nivel === "provocare") {
            const [, a, op, b] = /(\d+)([+−-])(\d+)/.exec(e.fapt)!;
            expect(m.valoare).toBe(Number(a));
            expect(verificaRaspuns(e.raspuns, op === "+" ? Number(a) + Number(b) : Number(a) - Number(b))).toBe(true);
          }
          if (e.raspuns.tip === "construit") expect(e.raspuns.valoare).toBeGreaterThan(0);
          const v = e.raspuns.tip === "construit" || e.raspuns.tip === "numar" ? e.raspuns.valoare : -1;
          expect(v).toBeGreaterThanOrEqual(0);
          expect(v).toBeLessThanOrEqual(clasa === 1 ? 99 : 1000);
        }
      }
    });
  }
});
