import { describe, expect, it } from "vitest";
import { Rng } from "@/motor/rng";
import type { Clasa } from "@/motor/tipuri";
import { areSens, construiesteProvocare, estimareDinExpresie, evalueazaEstimare, genereazaProvocare, HARTA_ESTIMARE, mesajSens, type NivelEstimare } from "./estimare";
import { subiect } from "@/antrenament/registru";
import { verificaRaspuns } from "@/antrenament/tipuri";
import { curata } from "@/motor/calcul/config";

describe("estimare: exemplele din specificație", () => {
  it("împărțire cu numere compatibile: 252 : 6 ≈ 240 : 6 = 40", () => {
    const p = construiesteProvocare(4, ":", 252, 6);
    expect(p.exact).toBe(42);
    expect(p.estimat).toBe(40);
    expect(p.aRot).toBe(240);
    expect(areSens(42, p)).toBe(true);
    expect(areSens(420, p)).toBe(false);
    expect(areSens(4, p)).toBe(false);
  });

  it("adunare la clasa a II-a: 47 + 38 ≈ 50 + 40 = 90", () => {
    const p = construiesteProvocare(2, "+", 47, 38, 10);
    expect([p.aRot, p.bRot, p.estimat, p.exact]).toEqual([50, 40, 90, 85]);
    expect(p.variante.filter((v) => v.corecta).map((v) => v.valoare)).toEqual([90]);
    expect(areSens(85, p)).toBe(true);
    expect(areSens(815, p)).toBe(false); // „ține minte” scris greșit pe locul sutelor
  });

  it("înmulțire: 56 × 7 ≈ 60 × 7 = 420 și prinde zeroul în plus", () => {
    const p = construiesteProvocare(3, "×", 56, 7);
    expect(p.estimat).toBe(420);
    expect(p.variante.map((v) => v.valoare)).toEqual([42, 420, 4200]);
    expect(areSens(392, p)).toBe(true);
    expect(areSens(3920, p)).toBe(false);
    expect(mesajSens(3920, p).mesaj).toContain("zerourile");
  });

  it("clasa I: comparăm cu 10 și facem proba prin operația inversă", () => {
    const p = construiesteProvocare(1, "+", 7, 6);
    expect(p.prag).toBe(10);
    expect(p.variante.find((v) => v.corecta)?.eticheta).toBe("mai mult de 10");
    expect(p.intrebareSens).toBe("Fă proba prin scădere: 13 − 6 = 7.");
    expect(areSens(13, p)).toBe(true);
    expect(areSens(9, p)).toBe(false);
    expect(mesajSens(9, p).mesaj).not.toContain("13"); // nu dezvăluie rezultatul
    expect(p.proba).toBe("Fă proba: rezultatul tău − 6 trebuie să dea 7.");
    const q = construiesteProvocare(1, "-", 14, 7);
    expect(q.variante.find((v) => v.corecta)?.eticheta).toBe("mai puțin de 10");
  });

  it("feedbackul la estimare: încurajează și arată strategia", () => {
    const p = construiesteProvocare(2, "+", 47, 38, 10);
    const bun = evalueazaEstimare(p.variante.find((v) => v.corecta)!, p);
    const rau = evalueazaEstimare(p.variante.find((v) => !v.corecta)!, p);
    expect(bun.bine).toBe(true);
    expect(rau.bine).toBe(false);
    expect(rau.mesaj).toContain("47 ≈ 50");
  });
});

describe("estimare: generatorul pe clase și niveluri", () => {
  const NIVELURI: NivelEstimare[] = ["usor", "mediu", "provocare"];
  const MAX: Record<Clasa, number> = { 1: 20, 2: 1000, 3: 10000, 4: 100000, 5: 1000000 };

  for (const clasa of [1, 2, 3, 4, 5] as Clasa[])
    for (const nivel of NIVELURI)
      it(`clasa ${clasa}, ${nivel}: 400 de provocări corecte și plauzibile`, () => {
        const rng = new Rng(1000 * clasa + nivel.length);
        for (let k = 0; k < 400; k++) {
          const p = genereazaProvocare(rng, clasa, nivel);
          expect(HARTA_ESTIMARE[clasa].operatii).toContain(p.op);
          const exact = p.op === "+" ? p.a + p.b : p.op === "-" ? p.a - p.b : p.op === "×" ? p.a * p.b : p.a / p.b;
          expect(p.exact).toBe(exact);
          expect(Number.isInteger(p.exact) && p.exact > 0).toBe(true);
          expect(Math.max(p.a, p.b, p.exact)).toBeLessThanOrEqual(MAX[clasa]);
          // exact o variantă corectă, valori diferite, rezultatul exact „are sens”
          expect(p.variante.filter((v) => v.corecta)).toHaveLength(1);
          expect(new Set(p.variante.map((v) => v.valoare)).size).toBe(p.variante.length);
          expect(areSens(p.exact, p)).toBe(true);
          if (clasa >= 2 && (p.op === "+" || p.op === "-")) expect(p.b).toBeGreaterThanOrEqual(11); // termeni de cel puțin 2 cifre
          if (clasa === 1) {
            expect(p.exact).not.toBe(10);
            continue;
          }
          expect(p.variante.find((v) => v.corecta)!.valoare).toBe(p.estimat);
          // variantele greșite chiar nu au sens (altfel copilul ar fi pedepsit pe nedrept)
          for (const v of p.variante.filter((x) => !x.corecta)) expect(areSens(v.valoare, p)).toBe(false);
          // eroarea de 10× e prinsă mereu
          expect(areSens(p.exact * 10, p)).toBe(false);
        }
      });

  it("subiectul de antrenament „Estimez, apoi calculez” există pentru clasele I–V și se verifică", () => {
    const s = subiect("est.inainte")!;
    expect(s.clase).toEqual([1, 2, 3, 4, 5]);
    for (const clasa of [1, 2, 3, 4, 5] as Clasa[]) {
      const ex = s.exercitiu(new Rng(7 + clasa), "mediu", clasa);
      expect(ex.mecanica.tip).toBe("estimare");
      if (ex.mecanica.tip !== "estimare") continue;
      expect(verificaRaspuns(ex.raspuns, ex.mecanica.p.exact)).toBe(true);
      expect(verificaRaspuns(ex.raspuns, ex.mecanica.p.exact + 1)).toBe(false);
      expect(ex.indicii.at(-1)).toContain(String(ex.mecanica.p.exact));
    }
  });
});

describe("estimare pe fișa de calcul", () => {
  it("citește calculele simple și ignoră restul", () => {
    expect(estimareDinExpresie("347 + 128")?.estimat).toBe(480);
    expect(estimareDinExpresie("252 / 6")?.estimat).toBe(40);
    expect(estimareDinExpresie("3 + 4")).toBeNull(); // o cifră: nu are rost
    expect(estimareDinExpresie("12 + 5 * 3")).toBeNull(); // operații combinate
    expect(estimareDinExpresie("x + 25 = 73")).toBeNull(); // ecuații
    expect(estimareDinExpresie("25 / 7")).toBeNull(); // împărțire cu rest
  });

  it("opțiunea se păstrează în configurația fișei (link, PDF)", () => {
    expect(curata({ estimare: true }).estimare).toBe(true);
    expect(curata({}).estimare).toBeUndefined();
  });
});
