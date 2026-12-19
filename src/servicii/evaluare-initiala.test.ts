import { describe, expect, it } from "vitest";
import { HARTI } from "@/continut/evaluare-initiala/harta";
import { subiect } from "@/antrenament/registru";
import { analizeaza, culoareDin, genereazaEvaluare, type Punctaj } from "./evaluare-initiala";

const CLASE = [1, 2, 3, 4, 5] as const;

describe("harta evaluării inițiale", () => {
  it.each(CLASE)("clasa %i: fiecare subiect există și acceptă clasa cerută", (c) => {
    for (const ab of HARTI[c].abilitati) {
      expect(ab.itemi.length).toBeGreaterThanOrEqual(2);
      expect(ab.cod.startsWith(["I", "II", "III", "IV", "V"][c - 1] + "-")).toBe(true);
      for (const it of ab.itemi) {
        const s = subiect(it.subiect);
        expect(s, `${ab.cod}: ${it.subiect}`).toBeDefined();
        expect(s!.clase, `${ab.cod}: ${it.subiect}`).toContain(it.clasa ?? c);
      }
    }
  });

  it.each(CLASE)("clasa %i: codurile sunt unice și fiecare abilitate are un singur item pe nivel", (c) => {
    const coduri = HARTI[c].abilitati.map((x) => x.cod);
    expect(new Set(coduri).size).toBe(coduri.length);
    for (const ab of HARTI[c].abilitati) {
      const niveluri = ab.itemi.map((x) => x.nivel);
      expect(new Set(niveluri).size).toBe(niveluri.length);
    }
  });
});

describe("generarea testului", () => {
  it.each(CLASE)("clasa %i: 3 variante se generează, reproductibil, fără itemi dubli", (c) => {
    const h = HARTI[c];
    const total = h.abilitati.reduce((s, x) => s + x.itemi.length, 0);
    for (const v of [1, 2, 3]) {
      const t = genereazaEvaluare(h, v);
      expect(t).toHaveLength(total);
      expect(t.map((x) => x.nr)).toEqual(t.map((_, i) => i + 1));
      expect(new Set(t.map((x) => x.ex.cheie)).size).toBe(t.length);
      expect(genereazaEvaluare(h, v).map((x) => x.ex.cheie)).toEqual(t.map((x) => x.ex.cheie));
    }
  });
});

describe("analiza", () => {
  it("praguri de culoare", () => {
    expect(culoareDin(0)).toBe("rosu");
    expect(culoareDin(49)).toBe("rosu");
    expect(culoareDin(50)).toBe("galben");
    expect(culoareDin(79)).toBe("galben");
    expect(culoareDin(80)).toBe("verde");
  });

  it("calculează procentul, nivelul atins și punctajul parțial", () => {
    const h = HARTI[3];
    const t = genereazaEvaluare(h, 1);
    const p: Record<number, Punctaj> = {};
    for (const x of t) p[x.nr] = 1;
    const c2 = t.filter((x) => x.cod === "III-C2");
    p[c2[1].nr] = 0; // C greșit
    p[c2[2].nr] = 0.5; // A parțial
    const r = analizeaza(h, t, p);
    const a = r.domenii.flatMap((d) => d.abilitati).find((x) => x.abil.cod === "III-C2")!;
    expect(a.procent).toBe(50);
    expect(a.culoare).toBe("galben");
    expect(a.nivelAtins).toBe("B");
    expect(r.prioritati[0].abil.cod).toBe("III-C2");
    expect(r.maxim).toBe(t.filter((x) => !x.bonus).length);
  });

  it("abilitatea bonus nu intră în scor", () => {
    const h = HARTI[2];
    const t = genereazaEvaluare(h, 1);
    const p: Record<number, Punctaj> = {};
    for (const x of t) p[x.nr] = x.bonus ? 0 : 1;
    const r = analizeaza(h, t, p);
    expect(r.procent).toBe(100);
    expect(r.bonus).toHaveLength(1);
    expect(r.bonus[0].procent).toBe(0);
  });

  it("totul greșit: plan de recuperare, toate abilitățile roșii", () => {
    const h = HARTI[1];
    const t = genereazaEvaluare(h, 2);
    const r = analizeaza(h, t, {});
    expect(r.procent).toBe(0);
    expect(r.numar.rosu).toBe(h.abilitati.length);
    expect(r.plan[0].ce).toMatch(/^Recuperăm/);
    expect(r.prioritati).toHaveLength(4);
  });
});
