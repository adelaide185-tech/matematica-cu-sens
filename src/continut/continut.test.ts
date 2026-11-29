import { describe, expect, test } from "vitest";
import { CURRICULUM_CLASA_2, lectiiClasa2 } from "@/continut";
import { CURRICULUM, cautaLectie } from "@/curriculum";
import { exista, generator } from "@/motor/registru";
import { subiect } from "@/antrenament/registru";
import { Rng } from "@/motor/rng";

describe("curriculumul clasei a II-a (src/continut/clasa-2)", () => {
  const lectii = lectiiClasa2();

  test("8 capitole, în ordinea programei, cu Fracții capitol separat", () => {
    expect(CURRICULUM_CLASA_2.capitole.map((c) => c.numar)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(CURRICULUM_CLASA_2.capitole[4].titlu).toMatch(/Fracții/);
  });

  test("introducerea fracțiilor se face la capitolul de împărțire", () => {
    const cap3 = CURRICULUM_CLASA_2.capitole.find((c) => c.numar === 3)!;
    expect(cap3.lectii.some((l) => l.subiecte.includes("fr.din-obiecte") && /fracții/i.test(l.titlu))).toBe(true);
  });

  test("id-uri unice și stabile", () => {
    const ids = lectii.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^c2-l\d{2}$/);
  });

  test("fiecare generator de fișă există și acceptă clasa a II-a", () => {
    for (const l of lectii) {
      expect(l.generatoare.length, l.titlu).toBeGreaterThan(0);
      for (const g of l.generatoare) {
        expect(exista(g), `${l.id}: ${g}`).toBe(true);
        expect(generator(g).clase, `${l.id}: ${g}`).toContain(2);
      }
    }
  });

  test("fiecare subiect de antrenament există și e activ la clasa a II-a", () => {
    for (const l of lectii) {
      expect(l.subiecte.length, l.titlu).toBeGreaterThan(0);
      for (const s of l.subiecte) expect(subiect(s)?.clase, `${l.id}: ${s}`).toContain(2);
      // subiectele planificate nu trebuie să existe încă (altfel trec la `subiecte`)
      for (const s of l.planificate ?? []) expect(subiect(s), `${l.id}: ${s} există deja`).toBeUndefined();
    }
  });

  test("linkurile vechi (l24–l55) găsesc în continuare o lecție", () => {
    const aliasuri = lectii.flatMap((l) => l.aliasuri ?? []);
    expect(new Set(aliasuri).size).toBe(aliasuri.length);
    for (let i = 24; i <= 55; i++) expect(cautaLectie(2, `l${i}`), `l${i}`).toBeDefined();
  });

  test("id-urile claselor I și III–V nu s-au schimbat", () => {
    expect(CURRICULUM[1].flatMap((c) => c.lectii).at(-1)?.id).toBe("l23");
    expect(CURRICULUM[3][0].lectii[0]).toMatchObject({ id: "l56", titlu: "Numere naturale 0–10 000" });
  });

  test("fiecare lecție produce o fișă", () => {
    for (const l of lectii) {
      for (const g of l.generatoare) {
        const item = generator(g).generate(new Rng(7), "consolidare", 2);
        expect(item.cerinte?.length ?? 1, `${l.id}: ${g}`).toBeGreaterThan(0);
      }
    }
  });
});

describe("Finger Math (0–99) stă unde se potrivește concentrul", () => {
  test("clasa a II-a: doar în Cap. 0 Recapitulare, nu în capitolele 0–1000", () => {
    for (const c of CURRICULUM_CLASA_2.capitole)
      for (const l of c.lectii)
        if (l.subiecte.includes("fm.degete") || l.generatoare.includes("antr.fm.degete")) expect(c.numar, l.titlu).toBe(0);
  });
  test("clasa I: apare în lecțiile de numerație și calcul", () => {
    const n = CURRICULUM[1].flatMap((c) => c.lectii).filter((l) => l.generatoare.includes("antr.fm.degete")).length;
    expect(n).toBeGreaterThanOrEqual(3);
  });
});
